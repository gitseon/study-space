# STUDY SPACE

여러 주제의 문제와 개념을 다시 풀고 정리하는 학습 내용 복습실입니다. 공개 범위 목록을 바탕으로 직접 만든 연습 문제이며 실제 시험의 출제나 배점을 보장하지 않습니다.

- 주소: <a href="https://gitseon.github.io/study-space/" target="_blank" rel="noopener noreferrer">https://gitseon.github.io/study-space/</a>
- 답안과 진행 기록은 사용하는 브라우저에만 저장됩니다.

## 수록 주제

| 주제 | 구성 |
| --- | --- |
| 자료구조와 알고리즘 | 과목평가 3회(회차마다 객관식 21, 단답형 9, 서술형 2)와 월말평가 3회(회차마다 구현형 3, 서술형 1) |
| 프론트엔드 | 과목평가 3회(회차마다 객관식 21, 단답형 9, 서술형 2) |
| AI 역량검사 | 필기 검정 1회(객관식 100)와 실기 검정 1회(코드형 8문항, 100점) |
| ADsP | 객관식 50문항(1과목 10, 2과목 10, 3과목 30) 모의평가 3회 |
| SQLD | **비활성화(사이트에 표시하지 않음)**. 원고(개념 노트와 객관식 50문항 1회)는 `source/sqld/`에 남아 있고 검증도 계속한다. 다시 켜는 방법은 아래 「비활성화한 항목」 |
| Spring | 개념 요약 노트 14 Part(Spring 개념), 과목평가 3회(회차마다 객관식 21, 단답형 9, 서술형 2, 연습용 60분), 월말평가 프로젝트 2개(스터디실 예약 관리 MVC·JSP·MyBatis, 장비 대여 API REST·Security) |
| 백엔드 · DB | 개념 노트 2개(Backend, DB)와 과목평가 3회(회차마다 객관식 21, 단답형 9, 서술형 2, 실전 60분) |
| Vue | 핵심 요약 노트(Vue 핵심 요약)와 과목평가 3회(회차마다 객관식 21, 단답형 9, 서술형 2, 연습용 60분). 범위는 `source/vue/keyword.md`의 8개 키워드이다. 코드 실행 결과는 `tests/vue-runtime`에서 확인한다. 구현 계획은 `docs/plans/vue.md` |
| SW역량테스트 | **비활성화(사이트에 표시하지 않음)**. A형 대비 11문제의 원고와 Java 풀이는 `source/SW역량테스트/`에 남아 있고 검증도 계속한다 |

새 주제를 추가하면 이 표에 한 줄을 더합니다.

## 로컬 실행

Python 3.12 이상, Node.js 24, Java 17 이상이 필요합니다(Spring 실행 검증은 JDK 21 이상, Maven 3.9, MySQL 8.4). AI 역량검사 답안을 검증하려면 `pip install -r requirements-ai.txt`도 실행합니다.

```text
npm ci
npm ci --prefix tests/vue-runtime
npx playwright install chromium
python scripts/build_data.py
npm run serve
```

브라우저에서 `http://127.0.0.1:4173/study-space/`을 엽니다. GitHub Pages와 같은 하위 경로로 동작을 확인하기 위해서입니다.

## 검증 명령

배포 전에 모두 통과해야 합니다. CI도 같은 순서로 실행합니다.

```text
python scripts/build_data.py
python scripts/validate_questions.py
python scripts/check_public_sources.py --public-only
python scripts/author_backend_projects.py --check
python scripts/validate_projects.py --track backend
python scripts/author_spring_projects.py --check
python scripts/validate_projects.py --track spring --release
python scripts/audit_bias.py --strict --report reports/bias.json
python scripts/verify_code_answers.py
node scripts/verify_frontend_answers.mjs
node scripts/verify_vue_answers.mjs
python scripts/verify_ai_answers.py
python scripts/verify_adsp_answers.py
python scripts/verify_backend_answers.py
python -m unittest discover -s tests/content
python -m unittest discover -s tests/sw_test
npm test
python scripts/build_site.py
SITE_DIR=dist npm run test:e2e
```

로컬에서만 실행하는 검증은 `python scripts/verify_spring_answers.py`(Spring, MySQL과 Maven 필요)와 `python scripts/verify_backend_answers.py`(백엔드 · DB, MySQL 필요)입니다.

`check_public_sources.py --public-only`는 문항과 프로젝트의 `sourceRefs`가 `source/provenance.json`에 등록된 공개 자료 ID와 절·쪽, 공개 노트, 공식 주소인지 검사하고 `docs/`, `data/`, `dist/`, `reports/`와 ZIP 안의 절대 경로, `private/` 링크, 설정 파일의 평문 비밀번호를 찾는다. 로컬 원본 대응표가 있으면 `--private-index private/spring/source-index.json`으로 해시와 원본 이름 누출까지 확인한다. 값은 출력하지 않고 파일 위치와 코드만 보고한다.

`verify_code_answers.py`는 월평 구현형의 Java 모범답안을 컴파일한 뒤 예제와 검수 케이스로 실행합니다. 결과는 `reports/code-verification.json`에 남습니다.

`verify_vue_answers.mjs`는 `source/vue/` 문항의 `verification` 값에 따라 확인합니다. `run` 문항은 `source/vue/vue-checks.json`의 실행 사례(`source/vue/checks/`의 모듈)를 `tests/vue-runtime`의 Vue 3.5, Router 4.6, Pinia 3.0, Axios 1.22, jsdom에서 실행해 관찰한 값을 별도로 쓴 기대값과 비교하고, `review` 문항은 `source/vue/vue-reviews.json`의 재풀이 기록을 요구합니다. 검사 대상이 빠졌거나 revision이 다르면 실패합니다. 실행 환경은 `npm ci --prefix tests/vue-runtime`으로 설치하며 사이트 배포물에는 들어가지 않습니다. 결과는 `reports/vue-verification.json`에 남습니다.

`verify_frontend_answers.mjs`는 프론트엔드 문항에 나온 코드를 실제로 실행해 정답과 비교합니다. JavaScript는 Node로, DOM과 CSS는 Chromium으로 실행합니다. 실행할 수 없는 개념 문항은 `source/frontend/frontend-reviews.json`의 재풀이 기록으로 대신하며 문항 revision이 바뀌면 기록이 만료됩니다. 결과는 `reports/frontend-verification.json`에 남습니다.

## 문제 작성과 수정

문제를 추가하거나 고치기 전에 [AGENTS.md](AGENTS.md)와 [QUESTION_AUTHORING.md](docs/QUESTION_AUTHORING.md)를 읽습니다. 편향 기준의 단일 원본은 QUESTION_AUTHORING.md입니다.

- 원고는 `source/<트랙 폴더>/<회차 ID>/`의 `exam.json`, `questions.md`, `solutions.md`입니다. 트랙 폴더는 자료구조와 알고리즘이 `dsAlgo`, 프론트엔드가 `frontend`, AI 역량검사가 `AI역량검사`, ADsP가 `adsp`, 백엔드 · DB가 `backend`, SQLD가 `sqld`입니다.
- `data/`는 생성물입니다. 직접 고치지 않고 원고를 수정한 뒤 `python scripts/build_data.py`로 다시 만듭니다.
- 문항을 고치면 해당 문항 메타데이터의 `revision`을 올립니다. 기존 응시 기록은 당시 스냅샷으로 복습되며 새 답으로 다시 해석되지 않습니다.
- 정답과 해설은 `choiceId`로 연결합니다. 선택지 순서를 바꿔도 해설에 번호가 남지 않게 합니다.
- 수식은 `$...$` 안에 LaTeX로 씁니다. 화면에서는 저장소에 포함된 KaTeX(`assets/vendor/katex`)로 렌더링하며 `npm test`가 모든 수식을 엄격 모드로 검사합니다.
- 코드 블록은 4칸 들여쓰기와 중괄호를 갖춘 표준 Java 형식으로 씁니다.
- 트리와 그래프 도식은 ` ```tree `와 ` ```graph ` 블록으로 씁니다. 형식은 QUESTION_AUTHORING.md 6절에 있으며 잘못된 도식은 `validate_questions.py`가 오류로 잡습니다.
- 개념 문항의 제목은 풀이 중에는 숨겨지고 해설에서 "주제"로 표시됩니다.
- 길이 편향 경고를 수식 구조 등의 이유로 유지할 때는 트랙 폴더의 `authoring-reviews.json`에 문항 ID, revision, 검사 코드, contentHash, 이유, 검토자, 검토일을 기록합니다. 문항이 바뀌면 기록이 만료되어 다시 검토해야 합니다.

### 새 트랙과 회차 추가

1. 트랙의 범위 파일을 확인합니다. `source/dsAlgo/scope.json`, `source/frontend/scope-frontend.json`, `source/AI역량검사/scope-ai.json`, `source/adsp/scope-adsp.json`, `source/backend/scope-backend.json`, `source/sqld/scope-sqld.json`이 있습니다. 새 트랙은 `scripts/build_data.py`의 `TRACKS`에 폴더와 범위 파일을 등록합니다.
2. 기존 회차 폴더를 참고해 `source/dsAlgo/subject-04/`나 `source/frontend/frontend-04/` 같은 새 폴더를 만듭니다. 프론트엔드 회차는 `exam.json`에 `"track": "frontend"`를 씁니다. 숫자만 바꾼 문제로 회차를 채우지 않습니다.
3. 위의 검증 명령을 실행하고 PR 템플릿의 콘텐츠 기록 항목을 채웁니다.

## 개념 노트

홈 화면의 `Web 개념` 버튼은 개념 요약 노트(`pages/concepts.html`)를 엽니다. 원고는 `source/frontend/web개념 요약노트.md`이고 `python scripts/build_data.py`가 `data/web-concepts.md`로 복사합니다. 노트 목록은 `scripts/build_data.py`의 `NOTES`에 있으며 새 노트는 한 줄을 더하면 홈에 버튼이 생깁니다. 제목과 구획 수와 깨진 글자와 코드 형식은 `validate_questions.py`가 검사합니다.

복습 질문 아래에 답을 접어 두려면 질문 줄 바로 아래에 세 칸 들여쓴 `   답: 내용` 줄을 씁니다. 렌더러가 `답 보기` 토글로 바꾸고 기본은 닫힌 상태입니다. 답 줄이 없는 목록은 그대로 표시됩니다.

`Backend 개념`과 `DB 개념` 카드는 백엔드 · DB 트랙의 개념 요약 노트를 엽니다. 원고는 `source/backend/backend개념 요약노트.md`와 `source/DB/DB개념 요약노트.md`이고 시험 회차가 아직 없어 트랙 버튼 없이 홈의 카드로만 열립니다. 시험을 추가하면 다른 트랙처럼 트랙 안의 노트 버튼으로 바뀝니다. `source/backend/coverage-backend.json`은 범위표의 각 행을 노트의 절과 문항에 연결하며 `validate_questions.py`가 존재하는 절과 문항만 가리키는지 검사합니다. 강의 원본 PDF와 참고 자료는 `.gitignore`로 제외합니다.

`SQLD 개념` 카드는 `source/sqld/SQLD개념 요약노트.md`를 엽니다. 범위 파일의 `studyLinks`는 주제 그룹을 개념 노트의 `##` 제목에 연결합니다. 연결된 제목이 없거나 중복되면 `validate_questions.py`가 오류로 잡고, 홈의 `주제별 개념 노트 읽기`와 학습 모드·복습 화면의 `관련 개념 노트`가 이 연결로 `concepts.html?note=...&section=...`을 엽니다. 시간제한이 있는 시험 풀이 중에는 링크를 보이지 않습니다.

`AI 개념` 버튼은 AI 역량검사의 개념 요약 노트를 엽니다. 원고는 `source/AI역량검사/AI역량 개념 요약노트.md`입니다. AI 역량검사의 강의 원본(PDF, 슬라이드 이미지, 전사본)은 용량과 저작권 때문에 저장소에서 제외하며 `.gitignore`에 들어 있습니다.

`verify_backend_answers.py`는 백엔드 · DB 문항의 SQL을 MySQL 8.4에서, JDBC 코드를 Java와 Connector/J 8.4.0으로 실제 실행해 정답과 비교하고, 쿠키 경로와 HttpOnly처럼 브라우저가 판단하는 동작은 Chromium으로 확인합니다. 접속 정보는 환경 변수 `MYSQL_HOST`, `MYSQL_USER`, `MYSQL_PASSWORD`, `MYSQL_DATABASE`나 git에서 제외된 `private/backend-db/mysql-verify.env`에서 읽으며 저장소에는 넣지 않습니다. 검증 계정은 전용 스키마만 쓸 수 있는 계정을 만들어 씁니다. 실행할 수 없는 문항은 `source/backend/backend-reviews.json`의 재풀이 기록(작성자 검토는 `independent: false`)으로 확인하고, 문항 revision이 바뀌면 기록이 만료됩니다. 접속 정보가 없거나 서버에 닿지 않으면 검증을 건너뛰지 않고 실패합니다. 결과는 `reports/backend-verification.json`에 서버 버전과 `sql_mode` 같은 환경 정보와 함께 남습니다. 이 검증은 MySQL이 필요해 현재 CI에는 넣지 않았고 로컬에서 실행합니다. 해설의 SELECT 결과 표는 이 검증 기록의 `show` 단계에서 만들어지며, MySQL 없이 `python scripts/crosscheck_result_tables.py`로 SQLite에서 먼저 교차 확인할 수 있습니다(MySQL 전용 구문은 건너뜁니다).

`verify_adsp_answers.py`는 ADsP 계산 문항의 코드를 표준 라이브러리로 실행해 정답 선지와 비교하고, 계산하지 않는 문항은 `source/adsp/adsp-reviews.json`의 재풀이 기록으로 확인합니다. 결과는 `reports/adsp-verification.json`에 남습니다.

`verify_ai_answers.py`는 필기 문항의 계산과 코드를 실행해 정답과 비교하고, 실기 문항은 모범답안이 숨은 검사를 통과하고 빈 템플릿이 실패하는지 확인합니다. 결과는 `reports/ai-verification.json`에 남습니다.

## Spring

- [공지사항 API 구현 연습](examples/spring-notice-practice/README.md)은 STS에서 가져올 수 있는 Maven 프로젝트입니다. TODO 네 곳을 구현하고 연습 테스트 8건으로 확인합니다. 풀이 비교용 코드도 함께 제공합니다.

`source/Spring/`이 원고 폴더입니다(대소문자가 다른 `spring` 폴더를 따로 만들지 않습니다). 개념 노트는 `Spring개념 요약노트.md`(`Spring 개념` 카드)이고 시험 직전에 훑는 1~2쪽 정리는 `Spring핵심 요약.md`(`Spring 핵심 요약` 버튼)이며 범위는 `scope-spring.json`, 노트와 문항과 프로젝트 작성 대상의 연결은 `coverage-spring.json`, 검증 환경은 `environment-spring.json`입니다. 과목평가 `spring-01`~`spring-03`은 필수 태그 44개를 3회가 모두 채웁니다. 구현 계획은 `docs/plans/spring.md`와 `docs/plans/spring-refactoring.md`입니다.

- 실행 검증: `tests/spring-runtime`은 Spring Boot 4.1, Spring Framework 7.0, Security 7.1, MyBatis 3.5, MySQL 8.4에서 문항의 코드를 실제로 실행하는 Maven 프로젝트입니다. `python scripts/verify_spring_answers.py`가 이를 실행해 관찰한 값을 `spring-checks.json`과 비교하고 실행할 수 없는 문항은 `spring-reviews.json`의 재풀이 기록(작성자는 `independent: false`)을 요구합니다. 접속 정보는 환경 변수 `SPRING_VERIFY_DB_URL`, `SPRING_VERIFY_DB_USER`, `SPRING_VERIFY_DB_PASSWORD`로 받고 없으면 건너뛰지 않고 실패합니다. 백엔드 · DB의 MySQL 검증처럼 DB가 필요해 현재 CI에는 넣지 않았고 로컬에서 실행합니다. 환경은 수업 환경과 같은지 확인하지 못한 연습용 조합입니다.
- 비공개 시범: `python scripts/verify_spring_answers.py --source-root <폴더> --report <파일>`은 `<폴더>/Spring/`의 회차를 검증하므로 공개 `data/`를 건드리지 않습니다.
- 월말 프로젝트 원고: `source/Spring/projects/_master/<프로젝트 ID>/`가 단일 원본입니다(`meta.json`, `targets.json`, `structure.json`, `docs/`, 표식이 든 `files/`). `python scripts/author_spring_projects.py`가 같은 폴더 옆에 `starter/`, `stages/1~3/`, `reference/`, `project.json`, `review.json` 등을 만들고 `--check`가 최신 여부를 검사합니다. 생성된 폴더는 직접 고치지 않습니다. 기본 CRUD 연습은 공식 평가 범위가 아니라 제안입니다.
- 월말 프로젝트 검증: `python scripts/verify_spring_projects.py`는 `reference/`를 임시 Maven 프로젝트로 복사하고 `tests/spring-projects/`의 검사 소스를 더해 컴파일, 단위, MySQL 통합, MockMvc, 내장 Tomcat의 JSP 렌더링을 실행합니다. 결과는 각 프로젝트의 `review.json`에 현재 reference와 환경 해시와 함께 기록되어 코드나 환경이 바뀌면 만료됩니다. `--templates`는 미완성 템플릿(1~3단계)이 검사를 통과하지 못하는지 확인합니다. DB가 필요해 로컬에서 실행합니다.
- 월말 프로젝트 공개 조건: `validate_projects.py --track spring --release`와 `build_site.py`는 compile, unit, dbIntegration, httpIntegration(JSP가 있으면 jspRender)이 현재 reference와 환경에 대해 통과하지 못한 프로젝트를 거부합니다. STS 실행 확인은 별도이며 사용자가 직접 확인하기 전까지 `stsManual`은 미검증이고 화면에는 `자동 검증 완료 · STS 미검증`으로 표시합니다.
- 월말 프로젝트 화면: `scripts/project_catalog.py`의 `PROJECT_TRACKS`에 트랙을 등록하면 `validate_projects.py --track <트랙>`, `build_projects.py`, 홈과 `pages/project.html?track=<트랙>&project=<ID>`가 같은 규칙으로 동작합니다. 필수 실행 검증(compile, unit, dbIntegration, httpIntegration, JSP가 있으면 jspRender)이 현재 reference와 환경에 대해 통과하지 못한 프로젝트는 `validate_projects.py --release`와 `build_site.py`가 거부합니다. STS 확인은 별도 항목이며 확인하지 않은 상태는 `자동 검증 완료 · STS 미검증`으로 표시합니다.

## 비활성화한 항목

SQLD 트랙과 SW역량테스트 페이지는 사이트에서 내렸습니다. 원고와 검증은 그대로 남기고 게시만 막았습니다.

- SQLD: `scripts/build_data.py`의 `TRACKS["sqld"]`에 `"enabled": False`가 있습니다. 이 값이면 `data/`에 회차와 노트 파일을 쓰지 않고 매니페스트와 홈 버튼에서도 빠집니다. `validate_questions.py`와 `audit_bias.py`는 계속 SQLD 원고를 검사합니다. 다시 켜려면 이 값을 지우고 `python scripts/build_data.py`를 실행합니다.
- SW역량테스트: `scripts/build_data.py`의 `SW_TEST_PUBLISHED = False`입니다. `data/sw-test.json`, `pages/sw-test.html`, `assets/sw-test.js`를 게시하지 않고 홈 링크도 없습니다. `validate_questions.py`와 `tests/sw_test`는 계속 원고를 검사합니다. 다시 켜려면 `True`로 바꿉니다.
- 사이트를 내려도 사용자의 브라우저에 저장된 기록은 지우지 않습니다. 다시 켜면 이전 기록이 그대로 열립니다.
- E2E는 매니페스트를 읽어 꺼진 기능의 검사를 건너뛰며(`tests/e2e/site-features.js`) `disabled-tracks.spec.js`가 숨김 상태를 검사합니다.

## SW역량테스트(비활성화 중)

`pages/sw-test.html`은 지금 게시하지 않습니다. 켜면 홈 화면의 `SW역량테스트` 버튼이 이 페이지를 엽니다. 문제 목차에서 문제를 고르면 발상과 Java 코드를 볼 수 있습니다.

- 원고는 `source/SW역량테스트/`에 있습니다. `problems.json`이 문제 순서와 예측 근거를 정하고 문제 폴더마다 `idea.md`와 Java 풀이가 있습니다.
- 순서를 바꾸려면 `problems.json`의 `problems` 배열 순서를 고칩니다. 같은 구분 안에서만 옮길 수 있고 `validate_questions.py`가 순서를 검사합니다.
- `data/sw-test.json`은 생성물입니다. 원고를 고친 뒤 `python scripts/build_data.py`로 다시 만듭니다.
- Java 풀이는 `tests/sw_test/`가 실제로 컴파일하고 실행해 확인합니다. 풀이를 고치면 이 테스트도 함께 통과해야 합니다.
- 강의 복기 PDF와 원본 자료는 저장소에 넣지 않습니다.

## 화면 테마와 색상

- 머리글의 테마 선택에서 시스템, 라이트, 다크를 고릅니다. 선택은 브라우저의 `study-space:theme`에 저장되고 시스템을 고르면 기기 설정을 따릅니다.
- `assets/theme.js`가 페이지를 그리기 전에 `html`의 `data-theme`를 정합니다. 테마를 바꿔도 풀이 기록과 기존 저장 키는 그대로입니다.
- 사이트의 모든 색은 `assets/style.css` 맨 위의 색상 변수에서 읽습니다. 라이트 값은 원래 디자인 그대로이고 다크 테마는 `:root[data-theme="dark"]`에서 변수만 덮어씁니다.
- 색상 테마를 더하려면 같은 방식으로 변수 블록을 하나 만들고 `theme.js`의 `MODES`에 항목을 추가합니다. 강조색 배경 위 글자는 `--on-accent`를 씁니다.

## 풀이 방식

- 회차 카드에서 채점 방식과 제한 시간을 고른 뒤 시작합니다. 채점 방식은 풀이 화면 위쪽에서 언제든 바꿀 수 있으며 답은 그대로 유지됩니다. 이미 정답을 확인한 문제는 방식을 바꿔도 공개된 채로 잠겨 있습니다.
- **모두 풀고 한 번에 채점**: 제출 전에는 정답과 해설이 보이지 않습니다.
- **한 문제씩 정답 확인**: 답을 고르고 `정답 확인`을 누르면 바로 채점됩니다. 확인한 문제의 답은 바꿀 수 없고 진행 중 정답과 오답 수가 표시됩니다.
- 결과 화면에서 정답, 오답, 미응답, 채점 대기 수를 보여 줍니다. `틀린 문제만` 필터로 오답과 미응답 문제만 복습할 수 있고, 홈의 기록에서도 바로 열 수 있습니다.

## 학습 기록 백업

답안과 진행 기록은 사용하는 브라우저에만 저장됩니다. 홈 화면의 `내려받기`로 JSON 백업을 받고 다른 브라우저에서 `가져오기`로 복원합니다. 가져오기 전에 파일 형식을 검사하며 잘못된 파일은 기존 기록을 바꾸지 않습니다.

## 풀 리퀘스트 만들기

이 저장소는 push로 워크플로 실행이 만들어지지 않습니다. GitHub의 Actions 탭에서 `open-pr`을 고르고 `Run workflow`로 브랜치를 선택해 실행합니다. 전체 검사를 돌린 뒤 보고서의 수치로 PR 본문을 만들어 PR을 엽니다. 이미 열린 PR이 있으면 본문만 갱신합니다. 저장소 설정의 Actions 권한에서 `Allow GitHub Actions to create and approve pull requests`를 켜 두어야 합니다. `check`도 같은 방식으로 단독 실행할 수 있습니다.

## 배포와 되돌리기

`deploy` 워크플로는 `check`를 먼저 실행하고, 같은 커밋에서 검증된 `dist/`만 GitHub Pages에 올립니다. 저장소 설정의 Pages 소스는 GitHub Actions로 둡니다. 배포는 세 경로로 시작됩니다.

- `npm run deploy`: `main`을 push하고 바로 배포 워크플로를 실행합니다. 평소에는 이 명령을 씁니다.
- `main` push: push 트리거입니다. 이 저장소에서는 아직 push로 실행이 생성되지 않아 확인 중입니다.
- 정기 실행: 매시 17분과 47분에 `main`의 최신 커밋이 배포된 커밋과 다르면 배포합니다. 같으면 검사 없이 끝납니다.

이전 정상 버전으로 되돌릴 때는 문제 커밋을 `git revert`해 `main`에 push합니다. 급한 경우 Actions 탭에서 이전 정상 커밋의 `deploy` 실행을 골라 다시 실행할 수 있습니다.

### 월말평가 Web 프로젝트

`pages/project.html`은 백엔드 · DB 월말평가를 위한 Servlet, JSP, MySQL 프로젝트 구현 연습입니다. 홈에서 백엔드 · DB를 고르고 `월말평가` 탭을 누르면 열립니다. 코드는 브라우저 IndexedDB에만 저장하며 사이트는 코드를 실행하거나 점수를 매기지 않습니다.

- 원고: `source/backend/projects/_master/`가 단일 원본입니다. `python scripts/author_backend_projects.py`가 도메인(`web-01` 캠핑 용품, `web-02` 도서)과 3단계 파일(`starter/`, `stages/`, `reference/`)을 만들고 `--check`가 최신 여부를 검사합니다. 생성된 폴더는 직접 고치지 않습니다.
- 검증: `python scripts/validate_backend_projects.py`가 표식, 경로, 힌트와 체크리스트 연결, 검증 기록의 최신 여부를 검사합니다. `python scripts/build_data.py`는 `data/backend-projects.json`과 단계별 시작 ZIP을 만듭니다.
- 실행 검증: 모범답안(`reference/`)은 `javac`와 Jasper 번역까지 확인했습니다. Tomcat과 MySQL에서 실행하는 절차는 프로젝트별 `verification.md`에 있고 결과는 `review.json`에 기록합니다.
- 새 도메인 추가: `scripts/author_backend_projects.py`의 `DOMAINS`에 대치표를 더하고 필요하면 `_master/domains/<id>/files/`에 덮어쓸 파일(예: SQL)을 둡니다.
- 구조 도식: `_master/structure.json`이 상자(클래스, 서블릿, JSP), 화살표(호출, forward, redirect), 기능별 경로, 뼈대 코드의 단일 원본입니다. 뼈대에 작성 대상의 본문을 넣으면 `validate_backend_projects.py`가 오류로 잡습니다.
- ZIP 라이브러리: `assets/vendor/fflate`(fflate 0.8.3, MIT)를 `package.json`에 버전 고정해 사용합니다.
