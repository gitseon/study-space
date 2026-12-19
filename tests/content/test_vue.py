import json
import re
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "scripts"))

import build_data
import check_public_sources as cps
import validate_questions as vq

SCOPE = build_data.load_scope(ROOT / "source", "vue")
PROVENANCE = cps.load_provenance(ROOT / "source" / "provenance.json")
FIXTURE = ROOT / "tests" / "content" / "fixtures" / "vue" / "vue-sample"


def make_exam(exam_id="vue-01", distribution=None, tags_from=None):
    """A full-size exam that follows the scope blueprint. `distribution` replaces a group's counts, `tags_from` picks the tags."""
    distribution = distribution or {g: dict(c) for g, c in SCOPE["groups"].items()}
    questions, number = [], 0
    for group, counts in distribution.items():
        for kind, amount in counts.items():
            for _ in range(amount):
                number += 1
                tags = SCOPE["tags"][group]
                q = {"id": f"{exam_id}-q{number:02d}", "title": "t", "stem": "s", "solution": "x", "revision": 1, "difficulty": 1,
                     "sourceRefs": ["VUE-L01 SPA와 Vite p.1"], "topics": [group], "group": group, "type": kind,
                     "tags": [tags[number % len(tags)]] if tags_from is None else tags_from(group, number)}
                if kind == "short":
                    q.update(acceptedAnswers=["a"], normalization="trim")
                if kind == "essay":
                    q.update(modelAnswer="m", rubric=[{"id": "r1", "points": 1}])
                questions.append(q)
    counts = {t: sum(q["type"] == t for q in questions) for t in ("mc", "short", "essay", "code")}
    return {"id": exam_id, "track": "vue", "kind": "subject", "counts": counts, "questions": questions}


def codes(*exams):
    return [i["code"] for i in vq.validate_bank(list(exams), SCOPE, {"vue": SCOPE})]


class VueScopeTests(unittest.TestCase):
    def test_scope_describes_one_exam_of_thirty_two_questions(self):
        totals = {t: sum(g.get(t, 0) for g in SCOPE["groups"].values()) for t in ("mc", "short", "essay")}
        self.assertEqual(totals, {"mc": 21, "short": 9, "essay": 2})
        self.assertEqual(SCOPE["composition"]["subject"], {**totals, "code": 0})
        self.assertEqual(set(SCOPE["groups"]), set(SCOPE["topics"]))
        self.assertEqual(set(SCOPE["tags"]), set(SCOPE["topics"]))

    def test_every_group_lists_all_three_question_types(self):
        for group, counts in SCOPE["groups"].items():
            self.assertEqual(set(counts), {"mc", "short", "essay"}, group)

    def test_the_track_is_registered_and_published(self):
        self.assertIn("vue", build_data.TRACKS)
        self.assertTrue(build_data.is_published("vue"))
        self.assertIn("vue", build_data.enabled_tracks())


class VueBankTests(unittest.TestCase):
    def three_exams(self):
        """Three exams that together use every required tag."""
        exams = []
        for index in range(3):
            exams.append(make_exam(f"vue-0{index + 1}", tags_from=lambda g, n, i=index: [SCOPE["tags"][g][(n + i) % len(SCOPE["tags"][g])]]))
        return exams

    def test_a_correct_set_of_three_exams_passes(self):
        self.assertEqual(codes(*self.three_exams()), [])

    def test_right_total_with_wrong_group_split_is_a_blueprint_error(self):
        moved = {g: dict(c) for g, c in SCOPE["groups"].items()}
        moved["template"]["mc"] -= 1
        moved["foundation"]["mc"] += 1
        exam = make_exam(distribution=moved)
        self.assertEqual(exam["counts"], {"mc": 21, "short": 9, "essay": 2, "code": 0})
        self.assertIn("blueprint", codes(exam))

    def test_wrong_total_is_a_counts_error(self):
        short = {g: dict(c) for g, c in SCOPE["groups"].items()}
        short["router"]["mc"] -= 1
        self.assertIn("counts", codes(make_exam(distribution=short)))

    def test_a_required_tag_that_no_exam_uses_is_reported(self):
        only_first = lambda g, n: [SCOPE["tags"][g][0]]
        exams = [make_exam(f"vue-0{i}", tags_from=only_first) for i in (1, 2, 3)]
        self.assertIn("tag-coverage", codes(*exams))

    def test_a_single_exam_is_checked_for_tag_coverage_now_that_the_track_is_published(self):
        only_first = lambda g, n: [SCOPE["tags"][g][0]]
        self.assertIn("tag-coverage", codes(make_exam("vue-01", tags_from=only_first)))

    def test_a_tag_outside_the_group_is_rejected(self):
        wrong = lambda g, n: [SCOPE["tags"]["router"][0]] if g == "template" else [SCOPE["tags"][g][0]]
        self.assertIn("tags", codes(make_exam(tags_from=wrong)))

    def test_duplicate_question_ids_across_exams_are_rejected(self):
        self.assertIn("duplicate", codes(make_exam("vue-01"), make_exam("vue-01")))

    def test_code_lines_of_vue_snippets_stay_within_the_phone_width(self):
        long_line = "```vue\n<template><p>" + "x" * 60 + "</p></template>\n```"
        self.assertIn("line-length", vq.frontend_code_issues(long_line))
        self.assertEqual(vq.frontend_code_issues("```vue\n<template>\n  <p>{{ count }}</p>\n</template>\n```"), [])


class VueSourceRefTests(unittest.TestCase):
    def issue(self, ref):
        return cps.source_ref_issue(ref, PROVENANCE, set())

    def test_registered_lecture_and_supplement_refs_pass(self):
        self.assertIsNone(self.issue("VUE-L02 템플릿 문법 p.10"))
        self.assertIsNone(self.issue("VUE-S07 Pinia p.44"))

    def test_unregistered_section_or_page_is_rejected(self):
        self.assertEqual(self.issue("VUE-L10 템플릿 문법 p.1"), "source-unregistered")
        self.assertEqual(self.issue("VUE-L02 없는 절 p.1"), "source-section")
        self.assertEqual(self.issue("VUE-L05 슬롯 p.26"), "source-page")

    def test_original_file_names_are_not_a_valid_ref(self):
        self.assertEqual(self.issue("16기_자바전공_06_router.pdf p.3"), "source-format")


class VueSamplePipelineTests(unittest.TestCase):
    def setUp(self):
        self.exam = build_data.parse_exam(FIXTURE)
        self.by_id = {q["id"]: q for q in self.exam["questions"]}

    def test_one_question_of_each_type_is_parsed(self):
        self.assertEqual(self.exam["counts"], {"mc": 1, "short": 1, "essay": 1, "code": 0})
        self.assertEqual(self.by_id["vue-sample-q01"]["correctChoiceId"], "b")
        self.assertEqual(self.by_id["vue-sample-q01"]["choiceExplanations"].keys(), {"a", "b", "c", "d"})

    def test_template_syntax_survives_parsing_unchanged(self):
        stem = self.by_id["vue-sample-q01"]["stem"]
        for fragment in ("<template>", "{{ count }}", '@click="count++"', "<script setup>"):
            self.assertIn(fragment, stem)

    def test_sample_text_passes_the_text_checks(self):
        for q in self.exam["questions"]:
            for text in (q["stem"], q["solution"]):
                self.assertEqual(vq.text_issues(text), [], q["id"])
                self.assertEqual(vq.frontend_code_issues(text), [], q["id"])


class VueKeywordAlignmentTests(unittest.TestCase):
    """The question bank follows source/vue/keyword.md: eight keyword lines, each with a section in the cheat sheet."""

    @classmethod
    def setUpClass(cls):
        cls.keyword_lines = [l for l in (ROOT / "source" / "vue" / "keyword.md").read_text(encoding="utf-8-sig").splitlines() if l.strip()]
        cls.note = (ROOT / "source" / "vue" / "Vue핵심 요약.md").read_text(encoding="utf-8-sig")
        cls.titles = re.findall(r"(?m)^## (.+?)\s*$", cls.note)
        cls.coverage = json.loads((ROOT / "source" / "vue" / "coverage-vue.json").read_text(encoding="utf-8-sig"))
        with tempfile.TemporaryDirectory() as tmp:
            cls.exams = [e for e in build_data.build_data(ROOT / "source", Path(tmp)) if build_data.track_of(e) == "vue"]

    def test_keyword_file_has_eight_lines(self):
        self.assertEqual(len(self.keyword_lines), 8)

    def test_every_keyword_line_has_a_section_in_the_cheat_sheet(self):
        self.assertEqual(len(self.titles), 8)
        for number, (line, title) in enumerate(zip(self.keyword_lines, self.titles), start=1):
            self.assertTrue(title.startswith(f"{number}. "), title)
            # The heading is the part of the keyword line before the colon or the parenthesis.
            heading = re.split(r"\s*[:(]", line, maxsplit=1)[0].strip()
            plain = lambda t: re.sub(r"\s|및|와|과", "", t)
            self.assertEqual(plain(heading), plain(title), line)

    def test_the_coverage_sections_are_exactly_the_cheat_sheet_sections(self):
        self.assertEqual({r["section"] for r in self.coverage["requirements"]}, set(self.titles))

    def test_every_question_belongs_to_a_keyword(self):
        listed = {q for r in self.coverage["requirements"] for k in r["keywords"] for q in k["questionIds"]}
        every = {q["id"] for e in self.exams for q in e["questions"]}
        self.assertEqual(len(every), 96)
        self.assertEqual(every - listed, set())

    def test_topics_outside_the_keywords_are_not_examined(self):
        banned = {"axios-request", "composable-reuse", "env-variable", "spa-vite", "list-detail-flow", "request-failure-flow"}
        used = {t for e in self.exams for q in e["questions"] for t in q.get("tags", [])}
        self.assertEqual(used & banned, set())
        text = " ".join(q["stem"] for e in self.exams for q in e["questions"])
        self.assertNotIn("axios", text.lower())

    def test_the_two_comparison_keywords_have_questions_in_two_exams(self):
        kinds = {k["id"]: {q.split("-q")[0] for q in k["questionIds"]} for r in self.coverage["requirements"] for k in r["keywords"]}
        self.assertGreaterEqual(len(kinds["props-vs-emit"]), 2)
        self.assertGreaterEqual(len(kinds["computed-vs-watch"]), 2)


if __name__ == "__main__":
    unittest.main()
