import importlib.util
import json
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "scripts"))

class PipelineTests(unittest.TestCase):
    def load(self, name):
        self.assertTrue((ROOT / "scripts" / f"{name}.py").exists(), f"{name} not implemented")
        return __import__(name)

    def fixture(self, path):
        (path / "exam.json").write_text(json.dumps({"id":"demo","title":"테스트","kind":"subject","revision":1}), encoding="utf-8")
        blocks, answers = [], []
        for kind in ["mc","short","essay","code"]:
            meta = {"type":kind,"title":kind,"revision":1,"topics":["queue"],"group":"structures","difficulty":1,"sourceRefs":["scope"]}
            if kind == "mc":
                meta["correctChoiceId"] = "b"
            if kind == "short":
                meta.update(acceptedAnswers=["peek"],normalization="trim")
            if kind in ("essay","code"):
                meta.update(rubric=[{"id":"r","criterion":"근거","points":1}], modelAnswer="모범답안")
            if kind == "code":
                meta.update(language="java",constraints="1 ≤ N ≤ 10",examples=[{"input":"1","output":"1"}],reviewCases=[{"input":"2","output":"2"}],complexity="O(N)")
            choices = "\n".join(f"### choice: {c}\n선택 {c}" for c in "abcd") if kind == "mc" else ""
            blocks.append(f'## question: {kind}\n\x60\x60\x60json\n{json.dumps(meta)}\n\x60\x60\x60\n### stem\n문제\n\x60\x60\x60java\n## question: in-code\n\x60\x60\x60\n{choices}')
            extra = "\n".join(f"### choice-explanation: {c}\n이유 {c}" for c in "abcd") if kind == "mc" else ""
            answers.append(f"## question: {kind}\n### solution\n근거\n{extra}")
        (path/"questions.md").write_text("\n".join(blocks),encoding="utf-8")
        (path/"solutions.md").write_text("\n".join(answers),encoding="utf-8")

    def test_parse_four_types_and_fenced_heading(self):
        m=self.load("build_data")
        with tempfile.TemporaryDirectory() as tmp:
            p=Path(tmp); self.fixture(p); exam=m.parse_exam(p)
            self.assertEqual({q["type"] for q in exam["questions"]},{"mc","short","essay","code"})
            self.assertIn("## question: in-code",exam["questions"][0]["stem"])
            self.assertEqual(exam["questions"][0]["correctChoiceId"],"b")

    def test_duplicate_and_missing_solution_are_rejected(self):
        m=self.load("build_data")
        with tempfile.TemporaryDirectory() as tmp:
            p=Path(tmp); self.fixture(p)
            with (p/"questions.md").open("a",encoding="utf-8") as f: f.write("\n## question: mc\n")
            with self.assertRaises(m.ContentError): m.parse_exam(p)
            self.fixture(p); (p/"solutions.md").write_text("",encoding="utf-8")
            with self.assertRaises(m.ContentError): m.parse_exam(p)

    def test_pattern_and_distribution_failures(self):
        m=self.load("audit_bias")
        for values in [[0,0,0],[0,1,0,1,0,1],[0,1,2,0,1,2],[0,1,2,3,0,1,2,3]]:
            self.assertFalse(m.valid_sequence(values))
        self.assertTrue(m.valid_sequence([0,0,1,2,3,1]))
        self.assertFalse(m.valid_sequence([0]*8+[1]*5+[2]*4+[3]*4))

    def test_ties_and_small_samples(self):
        m=self.load("audit_bias")
        q={"id":"q","revision":1,"choices":[{"id":c,"text":"같은 길이"} for c in "abcd"],"correctChoiceId":"a"}
        self.assertEqual(m.length_metrics(q)["longestWeight"],0.25)
        q["choices"][0]["text"]="훨씬 더 길어진 선택지"
        self.assertEqual(m.length_metrics(q)["longestWeight"],1)
        self.assertEqual(m.aggregate_metrics([q]*19)["sampleStatus"],"small")

    def test_text_quality_preserves_code_and_flags_broken_prose(self):
        m=self.load("validate_questions")
        self.assertTrue(m.text_issues("글자\ufffd 손상"))
        self.assertTrue(m.text_issues("큐 · 스택 · 힙 · 트리"))
        self.assertFalse(m.text_issues("\x60\x60\x60java\nint[] a = {1,2,3,4,5};\n\x60\x60\x60"))

    def test_frontend_snippets_need_two_space_indent_and_short_lines(self):
        m=self.load("validate_questions")
        fence="\x60\x60\x60"
        def block(lang,body): return f"{fence}{lang}\n{body}\n{fence}"
        self.assertEqual(m.frontend_code_issues(block("js","if (a) {\n  run();\n}")),[])
        self.assertIn("indent",m.frontend_code_issues(block("js","if (a) {\n   run();\n}")))
        self.assertIn("indent",m.frontend_code_issues(block("js","if (a) {\n\trun();\n}")))
        self.assertIn("line-length",m.frontend_code_issues(block("css","a"*(m.MAX_FRONTEND_LINE+1))))
        self.assertEqual(m.frontend_code_issues(block("java","a"*80)),[])

    def audit_exam(self,exam_id,position,track=None,topic="same"):
        q={"id":exam_id+"-q1","revision":1,"type":"mc","topics":[topic],"correctChoiceId":"abcd"[position],
           "choices":[{"id":c,"text":"선택지 "+c} for c in "abcd"]}
        exam={"id":exam_id,"kind":"subject","questions":[q]}
        if track: exam["track"]=track
        return exam

    def test_topic_practice_sequence_is_audited(self):
        m=self.load("audit_bias")
        report=m.audit_bias([self.audit_exam(f"e{i}",1) for i in (1,2,3)],[])
        self.assertIn("topic-sequence",[i["code"] for i in report["issues"] if i["severity"]=="error"])
        report=m.audit_bias([self.audit_exam("e1",1),self.audit_exam("e2",2),self.audit_exam("e3",1)],[])
        self.assertNotIn("topic-sequence",[i["code"] for i in report["issues"]])

    def test_tracks_are_audited_separately(self):
        m=self.load("audit_bias")
        report=m.audit_bias([self.audit_exam("a",0),self.audit_exam("f",1,"frontend")],[])
        self.assertIn("bank",report["metrics"])
        self.assertIn("bank:frontend",report["metrics"])
        self.assertEqual(report["metrics"]["bank"]["n"],1)
        self.assertEqual(report["metrics"]["bank:frontend"]["n"],1)

    def test_python_snippets_need_four_space_indent_and_short_lines(self):
        m=self.load("validate_questions")
        fence="\x60\x60\x60"
        def block(lang,body): return f"{fence}{lang}\n{body}\n{fence}"
        self.assertEqual(m.python_code_issues(block("python","if a:\n    run()")),[])
        self.assertIn("indent",m.python_code_issues(block("python","if a:\n  run()")))
        self.assertIn("line-length",m.python_code_issues(block("python","a = "+"b"*m.MAX_FRONTEND_LINE)))
        self.assertEqual(m.python_code_issues(block("java","a"*80)),[])

    def test_every_track_keeps_its_manuscripts_in_its_own_folder(self):
        m=self.load("build_data")
        for track,info in m.TRACKS.items():
            folder=ROOT/"source"/info["dir"]
            self.assertTrue((folder/info["scope"]).exists(),track)
            # A track may start with a note only, but it must then own a published note.
            if track in ("algorithm","frontend","ai","adsp","backend","sqld"): self.assertTrue(list(folder.glob("*/exam.json")),track)
            # Vue is switched off while its manuscripts are written, so it may not have an exam folder yet.
            elif track=="vue": self.assertIs(info.get("enabled"),False,track)
            else: self.assertTrue(list(folder.glob("*/exam.json")) or any(n[3]==track and n[2] for n in m.NOTES),track)
        self.assertEqual(set(m.TRACKS),{"algorithm","frontend","ai","adsp","backend","sqld","spring","vue"})
        self.assertEqual(m.TRACKS["backend"]["label"],"백엔드 · DB")

    def test_ai_scope_defines_both_exam_kinds_and_every_tag_group(self):
        m=self.load("build_data")
        scope=m.load_scope(ROOT/"source","ai")
        self.assertEqual(scope["composition"]["written"]["mc"],100)
        self.assertEqual(scope["composition"]["practical"]["code"],8)
        self.assertEqual(set(scope["tags"]),set(scope["topics"]))
        self.assertEqual(sum(g["mc"] for g in scope["groups"].values()),100)

    def test_adsp_scope_is_fifty_choice_questions_split_by_subject(self):
        m=self.load("build_data")
        scope=m.load_scope(ROOT/"source","adsp")
        self.assertEqual(scope["composition"]["subject"],{"mc":50,"short":0,"essay":0,"code":0})
        self.assertEqual(set(scope["tags"]),set(scope["topics"]))
        self.assertEqual(sum(g["mc"] for g in scope["groups"].values()),50)
        by_subject={name:sum(scope["groups"][t]["mc"] for t in topics) for name,topics in scope["subjects"].items()}
        self.assertEqual(sorted(by_subject.values()),[10,10,30])
        self.assertEqual(sorted(t for topics in scope["subjects"].values() for t in topics),sorted(scope["topics"]))

    def test_backend_scope_is_one_integrated_subject_exam_with_area_split(self):
        m=self.load("build_data")
        scope=m.load_scope(ROOT/"source","backend")
        self.assertEqual(scope["composition"]["subject"],{"mc":21,"short":9,"essay":2,"code":0})
        self.assertEqual(len(scope["topics"]),9)
        self.assertEqual(set(scope["tags"]),set(scope["topics"]))
        self.assertEqual(set(scope["groups"]),set(scope["topics"]))
        for kind in ("mc","short"):
            self.assertEqual(sum(g.get(kind,0) for g in scope["groups"].values()),scope["composition"]["subject"][kind])
        self.assertEqual(scope["areaComposition"]["subject"],{
            "backend":{"mc":9,"short":4,"essay":1,"code":0},
            "db":{"mc":10,"short":4,"essay":1,"code":0},
            "integration":{"mc":2,"short":1,"essay":0,"code":0}})
        self.assertEqual(sorted(t for ts in scope["topicAreas"].values() for t in ts),sorted(scope["topics"]))
        for area,counts in scope["areaComposition"]["subject"].items():
            for kind in ("mc","short"):
                self.assertEqual(sum(scope["groups"][t][kind] for t in scope["topicAreas"][area]),counts[kind],(area,kind))
        self.assertEqual(scope["topicAreas"]["integration"],["jdbc"])

    def test_area_blueprint_flags_a_wrong_area_total(self):
        m=self.load("validate_questions")
        scope={"topics":{"a":"x","b":"y"},"tags":{"a":["t"],"b":["t"]},"groups":{"a":{"mc":1},"b":{"mc":1}},
               "composition":{"subject":{"mc":2,"short":0,"essay":0,"code":0}},
               "topicAreas":{"one":["a"],"two":["b"]},
               "areaComposition":{"subject":{"one":{"mc":1,"short":0,"essay":0,"code":0},"two":{"mc":1,"short":0,"essay":0,"code":0}}}}
        def q(i,group): return {"id":f"x-q{i}","title":"t","stem":"s","solution":"s","revision":1,"difficulty":1,"sourceRefs":["r"],
                "topics":[group],"group":group,"tags":["t"],"type":"mc","choices":[{"id":c,"text":c} for c in "abcd"],"choiceExplanations":{}}
        exam=lambda groups:{"id":"x","kind":"subject","track":"backend","counts":{"mc":2,"short":0,"essay":0,"code":0},"questions":[q(i,g) for i,g in enumerate(groups)]}
        codes=lambda e:[i["code"] for i in m.validate_bank([e],scope,{"backend":scope})]
        self.assertNotIn("area-blueprint",codes(exam(["a","b"])))
        self.assertIn("area-blueprint",codes(exam(["a","a"])))

    def test_practical_points_must_add_up(self):
        m=self.load("validate_questions")
        scope={"topics":{"ml":"x"},"tags":{"ml":["t"]},"groups":{},"composition":{"practical":{"mc":0,"short":0,"essay":0,"code":1}},"practicalPoints":100}
        q={"id":"p-q1","title":"t","stem":"s","solution":"s","revision":1,"difficulty":1,"sourceRefs":["r"],"topics":["ml"],"group":"ml",
           "tags":["t"],"type":"code","language":"python","checks":["assert True"],"choices":[],"choiceExplanations":{},
           "rubric":[{"id":"r0","criterion":"c","points":90}],"modelAnswer":"m"}
        exam={"id":"p","kind":"practical","track":"ai","counts":{"mc":0,"short":0,"essay":0,"code":1},"questions":[q]}
        codes=[i["code"] for i in m.validate_bank([exam],scope,{"ai":scope})]
        self.assertIn("points",codes)
        q["rubric"][0]["points"]=100
        self.assertNotIn("points",[i["code"] for i in m.validate_bank([exam],scope,{"ai":scope})])

if __name__ == "__main__":
    unittest.main()
