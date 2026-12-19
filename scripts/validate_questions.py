import json
import re
from collections import Counter
from build_data import ROOT, build_data, track_of, load_scope, TRACKS, NOTES, CHOICE_KINDS, SW_TEST_DIR

SQLD_DIALECTS=("common","oracle","sqlserver")
MAX_FRONTEND_LINE=38
FRONTEND_LANGS=("html","css","js","vue")
PYTHON_LANGS=("python",)

def text_issues(text):
    prose=re.sub(r"```[\s\S]*?```|`[^`]*`","",text)
    issues=[]
    if prose.count("$")%2 or "$$" in prose:
        issues.append("math")
    prose=re.sub(r"\$[^$]*\$","",prose)
    if "\ufffd" in text or re.search(r"[\ud800-\udfff]",text):
        issues.append("encoding")
    for line in prose.splitlines():
        if re.search(r"[·,]{2,}|\.{3,}",line) or line.count("·")>2 or line.count(",")>4:
            issues.append("punctuation")
    return issues

def diagram_issues(text):
    """Mirror of assets/diagram.js parsing rules so broken diagrams fail the build."""
    issues=[]
    for kind,body in re.findall(r"```(tree|graph)\n([\s\S]*?)```",text):
        lines=[l.strip() for l in body.strip().splitlines() if l.strip()]
        if kind=="tree":
            tokens=" ".join(lines[1:] if lines and lines[0]=="indexed" else lines).split()
            if not tokens or tokens[0]=="-" or any(t!="-" and i>0 and tokens[(i+1)//2-1]=="-" for i,t in enumerate(tokens)):
                issues.append("diagram")
        else:
            edges=[re.fullmatch(r"(\S+)\s*(->|-)\s*(\S+)",l) for l in (lines[1:] if lines and lines[0]=="direction: up" else lines)]
            kinds={m.group(2) for m in edges if m}
            if not lines or len(kinds)>1 or any(m is None and " " in l for m,l in zip(edges,lines)):
                issues.append("diagram")
    return issues

def frontend_code_issues(text):
    """Frontend snippets use 2-space indentation and short lines so they fit a 360px screen."""
    issues=[]
    for lang,body in re.findall(r"```(\w*)\n([\s\S]*?)```",text):
        if lang not in FRONTEND_LANGS: continue
        for line in body.splitlines():
            indent=len(line)-len(line.lstrip(" "))
            if "\t" in line or indent%2: issues.append("indent")
            if len(line)>MAX_FRONTEND_LINE: issues.append("line-length")
    return issues

def python_code_issues(text):
    """Python snippets use 4-space indentation and the same 38-column limit as the frontend snippets."""
    issues=[]
    for lang,body in re.findall(r"```(\w*)\n([\s\S]*?)```",text):
        if lang not in PYTHON_LANGS: continue
        for line in body.splitlines():
            indent=len(line)-len(line.lstrip(" "))
            if "\t" in line or indent%4: issues.append("indent")
            if len(line)>MAX_FRONTEND_LINE: issues.append("line-length")
    return issues

def validate_bank(exams, scope, scopes=None):
    scopes=scopes or {"algorithm":scope}
    issues=[]; seen=set(); tag_seen={}
    def add(code,qid,message): issues.append({"code":code,"questionId":qid,"message":message,"severity":"error"})
    for exam in exams:
        track=track_of(exam); scope=scopes[track]
        composition=scope.get("composition",{}).get(exam["kind"])
        expected=composition or ({"mc":21,"short":9,"essay":2,"code":0} if exam["kind"]=="subject" else {"mc":0,"short":0,"essay":1,"code":3})
        if exam["counts"]!=expected: add("counts",exam["id"],str(exam["counts"]))
        if exam["kind"]=="practical":
            total=sum(r["points"] for q in exam["questions"] for r in q.get("rubric",[]))
            if total!=scope.get("practicalPoints",100): add("points",exam["id"],f"rubric points sum to {total}")
        covered=set()
        for q in exam["questions"]:
            qid=q["id"]
            if qid in seen: add("duplicate",qid,"duplicate bank ID")
            seen.add(qid); covered.update(q.get("topics",[]))
            for field in ("title","stem","solution"):
                if not isinstance(q.get(field),str) or not q[field].strip(): add("required",qid,field)
            for field in ("revision","difficulty"):
                if not isinstance(q.get(field),int) or q[field]<1: add("required",qid,field)
            if not q.get("sourceRefs") or not q.get("topics"): add("required",qid,"sourceRefs/topics")
            if set(q.get("topics",[]))-set(scope["topics"]): add("topic",qid,"unknown topic")
            if "tags" in scope:
                allowed=set(scope["tags"].get(q.get("group"),[]))
                if q.get("topics")!=[q.get("group")]: add("topic",qid,"topics must be the single group ID")
                if not q.get("tags") or set(q["tags"])-allowed: add("tags",qid,"tags missing or outside the group")
                tag_seen.setdefault(track,set()).update(q.get("tags",[]))
                for text in [q.get("stem",""),q.get("solution","")]+[c["text"] for c in q.get("choices",[])]+list(q.get("choiceExplanations",{}).values()):
                    for issue in frontend_code_issues(text)+python_code_issues(text): add(issue,qid,"Code snippet format")
            prose=[q.get("stem",""),q.get("solution",""),q.get("title","")]
            prose += [c["text"] for c in q.get("choices",[])] + list(q.get("choiceExplanations",{}).values())
            for text in prose:
                for issue in text_issues(text): add(issue,qid,"Invalid text quality")
            for issue in diagram_issues(q.get("stem","")): add(issue,qid,"Invalid tree or graph diagram")
            if track=="sqld" and q.get("sqlDialect") not in SQLD_DIALECTS: add("dialect",qid,"sqlDialect must be common, oracle or sqlserver")
            if q["type"]=="short" and (not q.get("acceptedAnswers") or q.get("normalization") not in ("none","trim","caseFold")):
                add("short",qid,"answer normalization missing")
            if q["type"] in ("essay","code"):
                rubric=q.get("rubric",[])
                if not rubric or not q.get("modelAnswer") or len({r["id"] for r in rubric})!=len(rubric) or any(r.get("points",0)<=0 for r in rubric):
                    add("rubric",qid,"missing model/rubric")
            if q["type"]=="code":
                needed=("language","checks") if q.get("language")=="python" else ("constraints","examples","reviewCases","language","complexity")
                for field in needed:
                    if not q.get(field): add("code",qid,field)
        if exam["kind"] in CHOICE_KINDS:
            if set(scope["topics"])-covered: add("coverage",exam["id"],str(set(scope["topics"])-covered))
            for group,counts in scope["groups"].items():
                actual=Counter(q["type"] for q in exam["questions"] if q.get("group")==group)
                if any(actual[t]!=n for t,n in counts.items()): add("blueprint",exam["id"],group)
            # Areas group topics (backend / db / integration) and carry the essay split, which groups do not list.
            area_counts=scope.get("areaComposition",{}).get(exam["kind"])
            if area_counts:
                area_of={t:a for a,topics in scope["topicAreas"].items() for t in topics}
                found={a:Counter() for a in area_counts}
                for q in exam["questions"]:
                    if area_of.get(q.get("group")) in found: found[area_of[q["group"]]][q["type"]]+=1
                for area,counts in area_counts.items():
                    if any(found[area][t]!=counts.get(t,0) for t in ("mc","short","essay","code")): add("area-blueprint",exam["id"],area)
    for track,found in tag_seen.items():
        # A track switched off while it is written checks its tags once every planned exam exists.
        planned=len(scopes[track].get("essayPlan",{})); written=len({e["id"] for e in exams if track_of(e)==track})
        if written<planned and TRACKS[track].get("enabled",True) is False: continue
        needed={t for tags in scopes[track]["tags"].values() for t in tags}
        if needed-found: add("tag-coverage",track,str(sorted(needed-found)))
    return issues

def validate_notes(source_root=ROOT/"source"):
    """Concept notes must be readable UTF-8 prose with a title, headings and no stray punctuation runs."""
    issues=[]
    for note_id,_,filename,_ in NOTES:
        if filename is None:
            continue
        text=(source_root/filename).read_text(encoding="utf-8-sig")
        prose=re.sub(r"```[\s\S]*?```|`[^`]*`","",text)
        if not text.startswith("# "): issues.append({"code":"note-title","questionId":note_id,"message":"missing title","severity":"error"})
        if len(re.findall(r"(?m)^## ",text))<3: issues.append({"code":"note-structure","questionId":note_id,"message":"too few sections","severity":"error"})
        if chr(0xFFFD) in text: issues.append({"code":"encoding","questionId":note_id,"message":"broken characters","severity":"error"})
        if re.search(r"[·,]{2,}|\.{3,}",prose): issues.append({"code":"punctuation","questionId":note_id,"message":"punctuation run","severity":"error"})
        for code in set(frontend_code_issues(text)+python_code_issues(text)): issues.append({"code":code,"questionId":note_id,"message":"note code format","severity":"error"})
        fences=re.findall(r"(?m)^```",text)
        if len(fences)%2: issues.append({"code":"fence","questionId":note_id,"message":"unclosed code fence","severity":"error"})
    return issues

COVERAGE_PROFILES=("pilot","full")

def note_texts_for_track(source_root=ROOT/"source", track="backend"):
    """Manuscripts of the notes owned by one track, keyed by note ID."""
    return {note_id:(source_root/filename).read_text(encoding="utf-8-sig") for note_id,_,filename,note_track in NOTES if note_track==track and filename}

def backend_note_texts(source_root=ROOT/"source"):
    return note_texts_for_track(source_root,"backend")

def validate_coverage(coverage, exams, note_texts, track="backend"):
    """Every scope row must point at real note sections and, once the track has exams, at real questions of that track.
    A pilot needs one question per row, a full bank needs one per keyword. A noteOnly row is an advanced note section
    that is not examined, so it lists no question. Project targets live in projectTargets and are checked with the projects."""
    issues=[]
    def add(code,item,message): issues.append({"code":code,"questionId":item,"message":message,"severity":"error"})
    profile=coverage.get("coverageProfile")
    if profile not in COVERAGE_PROFILES: add("coverage-profile","coverage",str(profile))
    track_of_question={q["id"]:track_of(e) for e in exams for q in e["questions"]}
    has_exams=any(found==track for found in track_of_question.values())
    def check_section(where,note_id,section):
        if note_id not in note_texts: add("coverage-note",where,f"unknown {track} note {note_id}"); return
        if not re.search(r"(?m)^## "+re.escape(str(section))+r"\s*$",note_texts[note_id]): add("coverage-section",where,f"{note_id}: {section}")
    def check_questions(where,ids):
        for qid in ids:
            if qid not in track_of_question: add("coverage-unknown",where,qid)
            elif track_of_question[qid]!=track: add("coverage-track",where,qid)
    seen=set()
    for req in coverage.get("requirements",[]):
        rid=req.get("requirementId","?")
        if rid in seen: add("coverage-duplicate",rid,"duplicate requirement")
        seen.add(rid)
        check_section(rid,req.get("noteId"),req.get("section"))
        for extra in req.get("alsoSee",[]): check_section(rid,extra.get("noteId"),extra.get("section"))
        listed=req.get("questionIds",[])
        check_questions(rid,listed)
        keywords=req.get("keywords",[])
        if not keywords or len({k["id"] for k in keywords})!=len(keywords): add("coverage-duplicate",rid,"keywords missing or duplicated")
        note_only=req.get("noteOnly") is True
        if note_only and (listed or any(k.get("questionIds") for k in keywords)): add("coverage-note-only",rid,"a note-only row lists no question")
        for keyword in keywords:
            check_questions(f"{rid}/{keyword['id']}",keyword.get("questionIds",[]))
            if set(keyword.get("questionIds",[]))-set(listed): add("coverage-listed",f"{rid}/{keyword['id']}","keyword question missing from the requirement")
            if has_exams and profile=="full" and not note_only and not keyword.get("questionIds"): add("coverage-keyword",f"{rid}/{keyword['id']}","keyword without a question")
        if has_exams and not note_only and not listed: add("coverage-question",rid,"requirement without a question")
    return issues

def all_note_texts(source_root=ROOT/"source"):
    """Manuscripts of every published note, keyed by note ID. Study links may point at a note owned by another track."""
    return {note_id:(source_root/filename).read_text(encoding="utf-8-sig") for note_id,_,filename,_ in NOTES if filename}

def validate_study_links(links, topics, note_texts):
    """Every study link names a topic group of the track and an existing, unambiguous ## heading of a note."""
    issues=[]
    def add(code,where,message): issues.append({"code":code,"questionId":where,"message":message,"severity":"error"})
    for group,entries in links.items():
        if group not in topics: add("study-group",group,"not a topic group of this track")
        if not isinstance(entries,list): add("study-entry",group,"entries must be a list"); continue
        for entry in entries:
            note_id,section=(entry.get("noteId"),entry.get("section")) if isinstance(entry,dict) else (None,None)
            if not note_id or not section: add("study-entry",group,"entry needs noteId and section"); continue
            if note_id not in note_texts: add("study-note",group,f"unknown note {note_id}"); continue
            found=len(re.findall(r"(?m)^## "+re.escape(str(section))+r"\s*$",note_texts[note_id]))
            if found!=1: add("study-section",group,f"{note_id}: {section} found {found} times")
    return issues

SW_IDEA_SECTIONS=("## 문제 요약","## 발상","## 놓치기 쉬운 점","## 복잡도와 검증")

def validate_sw_test(source_root=ROOT/"source"):
    """SW역량테스트 problems need every idea section, a runnable Java class, readable text and no private links."""
    base=source_root/SW_TEST_DIR
    if not (base/"problems.json").exists():
        return []
    issues=[]
    def add(code,item,message): issues.append({"code":code,"questionId":item,"message":message,"severity":"error"})
    config=json.loads((base/"problems.json").read_text(encoding="utf-8-sig"))
    tier_order=[t["id"] for t in config["tiers"]]
    last_tier=-1
    for item in config["problems"]:
        pid=item["id"]
        tier=tier_order.index(item["tier"]) if item["tier"] in tier_order else -1
        if tier<0: add("sw-tier",pid,"unknown tier")
        elif tier<last_tier: add("sw-order",pid,"problems must follow the tier order")
        last_tier=max(last_tier,tier)
        for field in ("title","type","summary","basis","file"):
            if not str(item.get(field,"")).strip(): add("sw-field",pid,f"missing {field}")
        variants=item.get("variants") or [{"id":"main","label":"풀이","idea":"idea.md","file":item.get("file","")}]
        for variant in variants:
            where=pid if len(variants)==1 else f"{pid}/{variant.get('id')}"
            if not str(variant.get("label","")).strip(): add("sw-field",where,"missing variant label")
            idea_path,code_path=base/pid/variant.get("idea",""),base/pid/variant.get("file","")
            if not idea_path.is_file() or not code_path.is_file():
                add("sw-file",where,"missing idea or code file"); continue
            idea=idea_path.read_text(encoding="utf-8-sig"); code=code_path.read_text(encoding="utf-8-sig")
            for heading in SW_IDEA_SECTIONS:
                if not re.search(r"(?m)^"+re.escape(heading)+r"\s*$",idea): add("sw-section",where,f"missing {heading}")
            if len(re.findall(r"(?m)^```",idea))%2: add("fence",where,"unclosed code fence")
            prose=re.sub(r"```[\s\S]*?```|`[^`]*`","",idea+" "+item.get("summary","")+" "+item.get("basis",""))
            if re.search(r"[·,]{2,}|\.{3,}",prose): add("punctuation",where,"punctuation run")
            for text in (idea,code,json.dumps(item,ensure_ascii=False)):
                if chr(0xFFFD) in text: add("encoding",where,"broken characters")
                if re.search(r"notion|\.pdf",text,re.I): add("sw-private",where,"private link or course file name")
            if not re.search(r"public\s+class\s+"+re.escape(code_path.stem)+r"\b",code) or "static void main" not in code:
                add("sw-code",where,"code must declare the public class and main")
    return issues

if __name__=="__main__":
    exams=build_data(include_disabled=True); scopes={t:load_scope(ROOT/"source",t) for t in TRACKS if any(track_of(e)==t for e in exams)}
    issues=validate_bank(exams,scopes["algorithm"],scopes)+validate_notes()+validate_sw_test()
    notes_text=all_note_texts()
    # A track that only has a note so far still gets its scope links checked.
    for track in TRACKS:
        scope=scopes.get(track) or load_scope(ROOT/"source",track)
        issues+=validate_study_links(scope.get("studyLinks",{}),scope["topics"],notes_text)
    for track,info in TRACKS.items():
        if "coverage" not in info: continue
        coverage_path=ROOT/"source"/info["dir"]/info["coverage"]
        issues+=validate_coverage(json.loads(coverage_path.read_text(encoding="utf-8-sig")),exams,note_texts_for_track(ROOT/"source",track),track)
    for item in issues: print(json.dumps(item,ensure_ascii=True))
    print(f"Content validation: {len(issues)} errors")
    raise SystemExit(bool(issues))
