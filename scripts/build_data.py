"""UTF-8 Markdown manuscripts are the only source of published questions."""
import hashlib
import json
import re
from pathlib import Path

from build_projects import ProjectError, build_projects
from project_catalog import PROJECT_TRACKS, projects_root

ROOT = Path(__file__).resolve().parents[1]

# Each track keeps its manuscripts, scope file and review records in its own folder under source/.
TRACKS={"algorithm":{"label":"자료구조와 알고리즘","dir":"dsAlgo","scope":"scope.json"},
        "frontend":{"label":"프론트엔드","dir":"frontend","scope":"scope-frontend.json"},
        "ai":{"label":"AI 역량검사","dir":"AI역량검사","scope":"scope-ai.json"},
        "adsp":{"label":"ADsP","dir":"adsp","scope":"scope-adsp.json"},
        "backend":{"label":"백엔드 · DB","dir":"backend","scope":"scope-backend.json","coverage":"coverage-backend.json"},
        # enabled False keeps the manuscripts and their checks but publishes nothing: no data files, no manifest entry, no home button.
        "sqld":{"label":"SQLD","dir":"sqld","scope":"scope-sqld.json","enabled":False},
        "spring":{"label":"Spring","dir":"Spring","scope":"scope-spring.json","coverage":"coverage-spring.json"},
        # Vue stays disabled while its manuscripts are written and checked. Remove enabled to publish it.
        "vue":{"label":"Vue","dir":"vue","scope":"scope-vue.json","enabled":False}}
# Exam kinds that are answered mostly with multiple choice and feed the topic practice sets.
CHOICE_KINDS=("subject","written")

# Concept notes shown on the site: (id, button label, manuscript file in source/)
# A note without a manuscript file (None) shows a disabled placeholder button until its link is added.
NOTES=[("web-concepts","Web 개념","frontend/web개념 요약노트.md","frontend"),
       ("algorithm-concepts","자료구조 알고리즘 개념",None,"algorithm"),
       ("ai-concepts","AI 개념","AI역량검사/AI역량 개념 요약노트.md","ai"),
       ("backend-concepts","Backend 개념","backend/backend개념 요약노트.md","backend"),
       ("db-concepts","DB 개념","DB/DB개념 요약노트.md","backend"),
       ("sqld-concepts","SQLD 개념","sqld/SQLD개념 요약노트.md","sqld"),
       ("spring-concepts","Spring 개념","Spring/Spring개념 요약노트.md","spring"),
       ("spring-cheatsheet","Spring 핵심 요약","Spring/Spring핵심 요약.md","spring")]

class ContentError(ValueError):
    pass

def enabled_tracks():
    return [track for track,info in TRACKS.items() if info.get("enabled",True)]

def is_published(track):
    return TRACKS[track].get("enabled",True)

# The SW역량테스트 page is not an exam track. It lists solved problems in prediction order,
# each with an idea note and the Java solution, all read from source/SW역량테스트/.
SW_TEST_DIR="SW역량테스트"
# False keeps the manuscripts, their validation and the Java tests but publishes no data, page or home link.
SW_TEST_PUBLISHED=False

def build_sw_test(source_root):
    base=source_root/SW_TEST_DIR
    config=json.loads((base/"problems.json").read_text(encoding="utf-8-sig"))
    tiers={t["id"] for t in config["tiers"]}
    problems, seen = [], set()
    for rank,item in enumerate(config["problems"],start=1):
        pid=item["id"]
        if pid in seen: raise ContentError(f"sw-test: duplicate {pid}")
        seen.add(pid)
        if item["tier"] not in tiers: raise ContentError(f"sw-test {pid}: unknown tier {item['tier']}")
        folder=base/pid
        # A problem may list several solutions under "variants"; otherwise idea.md and "file" are its one solution.
        variants=item.get("variants") or [{"id":"main","label":"풀이","idea":"idea.md","file":item["file"]}]
        if len({v["id"] for v in variants})!=len(variants): raise ContentError(f"sw-test {pid}: duplicate variant id")
        solved=[{"id":v["id"],"label":v["label"],
                 "idea":(folder/v["idea"]).read_text(encoding="utf-8-sig").strip()+"\n",
                 "code":(folder/v["file"]).read_text(encoding="utf-8-sig").rstrip("\n")+"\n"} for v in variants]
        problems.append({**{k:v for k,v in item.items() if k!="variants"},"rank":rank,"variants":solved})
    stray=sorted(p.name for p in base.iterdir() if p.is_dir() and p.name not in seen)
    if stray: raise ContentError(f"sw-test: folders without an entry in problems.json: {stray}")
    return {"title":config["title"],"description":config["description"],"disclaimer":config["disclaimer"],
            "tiers":config["tiers"],"problems":problems}

def track_of(exam):
    return exam.get("track","algorithm")

def load_scope(source_root,track):
    return json.loads((source_root/TRACKS[track]["dir"]/TRACKS[track]["scope"]).read_text(encoding="utf-8"))

def blocks(path):
    result, current, section, fenced = {}, None, None, False
    for line in path.read_text(encoding="utf-8-sig").splitlines():
        if line.startswith("```"):
            fenced = not fenced
        if not fenced and line.startswith("## question: "):
            key = line.removeprefix("## question: ").strip()
            if key in result:
                raise ContentError(f"{path.name}: duplicate {key}")
            current = result[key] = {"meta": []}
            section = "meta"
        elif not fenced and line.startswith("### "):
            section = line[4:].strip()
            if current is None or section in current:
                raise ContentError(f"{path.name}: invalid section {section}")
            current[section] = []
        elif current is not None:
            current[section].append(line)
    if fenced:
        raise ContentError(f"{path}: unclosed code fence")
    return {key: {s: "\n".join(lines).strip() for s, lines in value.items()} for key,value in result.items()}

def attach_result_tables(source_dir, exam, questions):
    """Adds `resultTables` to the questions whose SQL check has `show` steps.

    The rows come from the same checks that verify_backend_answers.py runs on MySQL, so the table in an explanation is the
    verified result. A step shows its table when it carries `show`: {title, columns, note?}.
    """
    path = source_dir.parent / f"{exam.get('track')}-checks.json"
    if not path.is_file():
        return
    by_id = {q["id"]: q for q in questions}
    for check in json.loads(path.read_text(encoding="utf-8-sig")):
        if check.get("kind") != "sql" or check["questionId"] not in by_id:
            continue
        q = by_id[check["questionId"]]
        for number, step in enumerate(check["steps"], start=1):
            show = step.get("show")
            if show is None:
                continue
            where = f"{q['id']} step {number}"
            expect = step.get("expect", {})
            rows, columns = expect.get("rows"), show.get("columns")
            if check.get("revision") != q.get("revision"):
                raise ContentError(f"{where}: check is for revision {check.get('revision')} but the question is at {q.get('revision')}")
            if not str(show.get("title", "")).strip() or not isinstance(columns, list) or not columns or not all(isinstance(c, str) and c for c in columns):
                raise ContentError(f"{where}: show needs a title and column names")
            if not isinstance(rows, list) or not all(isinstance(r, list) and len(r) == len(columns) and all(isinstance(v, str) for v in r) for r in rows):
                raise ContentError(f"{where}: show needs expected rows of text cells with one cell per column")
            table = {"title": show["title"], "columns": columns, "rows": rows}
            note = show.get("note") or ("ORDER BY가 없어 행 순서는 달라질 수 있습니다." if len(rows) > 1 and not expect.get("ordered") else None)
            if note:
                table["note"] = note
            q.setdefault("resultTables", []).append(table)

def parse_exam(source_dir):
    exam = json.loads((source_dir/"exam.json").read_text(encoding="utf-8-sig"))
    raw, solutions = blocks(source_dir/"questions.md"), blocks(source_dir/"solutions.md")
    if set(raw) != set(solutions):
        raise ContentError(f"{exam['id']}: question/solution IDs differ")
    questions = []
    for qid, parts in raw.items():
        match = re.fullmatch(r"```json\s*([\s\S]+?)\s*```", parts["meta"])
        if not match:
            raise ContentError(f"{qid}: missing JSON metadata")
        q = json.loads(match[1])
        q.update(id=qid, stem=parts.get("stem",""), solution=solutions[qid].get("solution",""))
        q["choices"] = [{"id":key.split(": ",1)[1],"text":value} for key,value in parts.items() if key.startswith("choice: ")]
        q["choiceExplanations"] = {key.split(": ",1)[1]:value for key,value in solutions[qid].items() if key.startswith("choice-explanation: ")}
        if q.get("type") not in ("mc","short","essay","code") or not q["stem"] or not q["solution"]:
            raise ContentError(f"{qid}: missing type, stem or solution")
        if q["type"]=="mc":
            ids=[c["id"] for c in q["choices"]]
            if len(ids)!=4 or len(set(ids))!=4 or q.get("correctChoiceId") not in ids or set(ids)!=set(q["choiceExplanations"]):
                raise ContentError(f"{qid}: invalid choice/answer/explanation IDs")
        questions.append(q)
    attach_result_tables(source_dir, exam, questions)
    exam["questions"]=questions
    exam["questionIds"]=[q["id"] for q in questions]
    exam["counts"]={t:sum(q["type"]==t for q in questions) for t in ("mc","short","essay","code")}
    exam["defaultChoiceOrders"]={q["id"]:[c["id"] for c in q["choices"]] for q in questions if q["type"]=="mc"}
    exam["contentVersion"]=hashlib.sha256(json.dumps(exam,ensure_ascii=False,sort_keys=True).encode()).hexdigest()[:16]
    return exam

def build_data(source_root=ROOT/"source", output_root=ROOT/"data", include_disabled=False):
    """Writes the published data. include_disabled only widens the returned exams, so checks can still read the manuscripts of a switched-off track."""
    output_root.mkdir(parents=True,exist_ok=True)
    every=[parse_exam(p.parent) for info in TRACKS.values() for p in sorted((source_root/info["dir"]).glob("*/exam.json"))]
    exams=[e for e in every if is_published(track_of(e))]
    if not exams:
        raise ContentError("No exam manuscripts found")
    for exam in exams:
        (output_root/f"{exam['id']}.json").write_text(json.dumps(exam,ensure_ascii=False,indent=2)+"\n",encoding="utf-8",newline="\n")
    notes=[]
    for note_id,title,filename,note_track in NOTES:
        if not is_published(note_track):
            continue
        if filename is None:
            notes.append({"id":note_id,"title":title,"track":note_track,"file":None})
            continue
        text=(source_root/filename).read_text(encoding="utf-8-sig")
        (output_root/f"{note_id}.md").write_text(text,encoding="utf-8",newline="\n")
        notes.append({"id":note_id,"title":title,"track":note_track,"file":f"{note_id}.md"})
    for e in exams:
        if track_of(e) not in TRACKS: raise ContentError(f"{e['id']}: unknown track {track_of(e)}")
    summary=[{**{k:v for k,v in e.items() if k not in ("questions","defaultChoiceOrders","questionIds")},"track":track_of(e)} for e in exams]
    scope=load_scope(source_root,"algorithm")
    def topic_counts(t): return {k:sum(k in q.get("topics",[]) for e in exams if track_of(e)==t and e["kind"] in CHOICE_KINDS for q in e["questions"]) for k in load_scope(source_root,t)["topics"]}
    tracks={t:{"label":info["label"],"topics":load_scope(source_root,t)["topics"],"topicCounts":topic_counts(t),"studyLinks":load_scope(source_root,t).get("studyLinks",{}),**({"subjects":load_scope(source_root,t)["subjects"]} if "subjects" in load_scope(source_root,t) else {})} for t,info in TRACKS.items() if any(track_of(e)==t for e in exams)}
    manifest={"exams":summary,"topics":scope["topics"],"tracks":tracks,"notes":notes}
    if (source_root/SW_TEST_DIR/"problems.json").exists():
        sw=build_sw_test(source_root)
    if SW_TEST_PUBLISHED and (source_root/SW_TEST_DIR/"problems.json").exists():
        (output_root/"sw-test.json").write_text(json.dumps(sw,ensure_ascii=False,indent=2)+"\n",encoding="utf-8",newline="\n")
        manifest["swTest"]={"title":sw["title"],"file":"sw-test.json","count":len(sw["problems"])}
    # Month-end projects per track. webProjects stays as the backend entry for pages and links made before projectTracks.
    for project_track in PROJECT_TRACKS:
        base=projects_root(source_root,project_track)
        if not base.is_dir() or not any(p.is_dir() and not p.name.startswith("_") for p in base.iterdir()): continue
        try:
            manifest.setdefault("projectTracks",{})[project_track]=build_projects(source_root,output_root,project_track)
        except ProjectError as error:
            raise ContentError(str(error)) from error
    if "backend" in manifest.get("projectTracks",{}): manifest["webProjects"]=manifest["projectTracks"]["backend"]
    (output_root/"manifest.json").write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n",encoding="utf-8",newline="\n")
    return every if include_disabled else exams

if __name__=="__main__":
    exams=build_data()
    print(f"Built {len(exams)} exams / {sum(len(e['questions']) for e in exams)} questions")
