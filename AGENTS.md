# STUDY SPACE 저장소 작업 지침

이 지침은 이 저장소의 모든 파일에 적용한다. 문제와 화면 문구를 변경할 때 docs/QUESTION_AUTHORING.md의 품질 기준을 따른다.

## 새 세션의 첫 작업: 원격 저장소와 버전 비교

새 세션에서 이 저장소의 작업을 시작할 때 새 작업보다 먼저 로컬과 원격 GitHub 저장소(`origin`)의 버전을 비교한다.

1. `git fetch origin`을 실행하고 `git status -sb`, `git log --oneline HEAD..origin/main`, `git log --oneline origin/main..HEAD`로 현재 브랜치와 `origin/main`의 앞서거나 뒤처진 커밋을 확인한다.
2. 커밋하지 않은 변경(`git status`)과 원격에만 있는 파일을 함께 확인한다. 로컬이 뒤처져 있으면 새 작업 전에 `origin/main`을 반영하고, 작업 브랜치는 최신 `origin/main`에서 만든다.
3. `.git/config`가 깨졌거나 fetch가 실패하는 등 비교할 수 없으면 새 작업을 시작하지 않는다. 미커밋 작업을 별도 폴더에 백업한 뒤 원격을 새로 clone해 그 폴더에서 진행하고, 사용자에게 상태를 알린다.
4. 비교 결과(뒤처진 커밋 수, 미커밋 변경, 충돌 가능성)를 사용자에게 먼저 보고한 뒤 요청한 작업을 시작한다.

## Git 규칙

### 브랜치와 커밋 메시지

1. 브랜치 이름은 `<유형>/<설명>`으로 짓는다. 예: `feat/mock-exam`, `content/frontend-04`. 항상 최신 `origin/main`에서 만든다.
2. 커밋 제목은 `<유형>: <한 일 요약>` 형식의 한국어로 쓰고 마침표를 붙이지 않는다. 제목은 50자 안팎으로 한다. 이유가 제목만으로 드러나지 않으면 한 줄을 비우고 본문에 왜 바꿨는지 적는다.
3. 유형은 다음 중 하나를 쓴다.

| 유형 | 용도 |
| --- | --- |
| `feat` | 화면이나 기능 추가·변경 |
| `fix` | 버그 수정 |
| `content` | 문제, 해설, 개념 노트 등 `source/` 원고 추가·수정 |
| `docs` | 지침과 README 등 문서 |
| `test` | 테스트와 검증 스크립트 |
| `refactor` | 동작을 바꾸지 않는 코드 정리 |
| `ci` | `.github/` 워크플로와 설정 |
| `chore` | 빌드 설정, 의존성 등 기타 |

### 커밋

4. 작업을 끝내도 에이전트가 먼저 커밋하지 않는다. 변경 내용을 사용자에게 보고하고, 사용자가 확인한 뒤 커밋하라고 요청할 때만 커밋한다. 작업 하나는 커밋 하나다.
5. 보고할 때 실행한 검증 명령과 결과, 바뀐 파일 목록을 함께 알린다. 검증이 실패했으면 실패 내용을 알리고 커밋을 제안하지 않는다.
6. 커밋을 요청받으면 그 작업으로 바뀐 파일만 담는다. 파일을 하나씩 지정해 스테이징하고 `git add -A`나 `git add .`는 쓰지 않는다. 작업과 무관한 미커밋 파일은 건드리지 않는다.
7. 원고(`source/`), `revision` 변경, `build_data.py`로 재생성한 `data/`, 필요한 `authoring-reviews.json` 기록은 같은 커밋에 넣는다. 모든 커밋이 빌드와 검증을 통과하는 상태여야 한다.
8. 커밋한 뒤 무엇을 커밋했는지(해시, 제목, 파일 목록)를 사용자에게 알린다.

### 하지 않는 것

9. 사용자가 요청하기 전에는 `commit`, `push`, PR 생성을 하지 않는다. PR은 README의 `open-pr` 워크플로로 만든다.
10. `--force` push, `--no-verify`, `reset --hard`, 이미 공유한 커밋의 `amend`·`rebase`는 사용자가 명시적으로 요청하지 않으면 쓰지 않는다. 되돌릴 때는 `git revert`를 쓴다.

## 모든 문제·해설 작업의 필수 기준

1. 작업 전 `docs/QUESTION_AUTHORING.md`와 해당 트랙의 범위 파일을 읽는다. 문제 추가·수정·번역·선지 재배치·해설 변경에도 같은 기준을 적용한다.
2. 출제 범위는 트랙별 원본을 기준으로 한다. 자료구조·알고리즘은 노션 「과평 월평 소스」에서 정리한 공개용 주제 목록(`source/dsAlgo/scope.json`)이고 프론트엔드는 `source/frontend/frontend.md`와 복습 노트 `source/frontend/Web_복습노트.md`를 정리한 `source/frontend/scope-frontend.json`이다. AI 역량검사는 `source/AI역량검사/md`의 강의 자료를 정리한 `source/AI역량검사/scope-ai.json`이다. 과평은 21/9/2, 월평은 구현 3/서술 1을 유지한다. 프론트엔드는 과평형 3회(21/9/2)만 둔다. AI 역량검사는 필기형(객관식 100)과 실기형(코드형 8문항 100점)을 둔다. ADsP는 개인 소장 요약 노트의 개념을 정리한 `source/adsp/scope-adsp.json`이 범위이고 회차마다 객관식 50문항(1과목 10, 2과목 10, 3과목 30)만 둔다. 백엔드 · DB는 Servlet·JSP와 MySQL·JDBC를 한 시험으로 묶은 `backend` 트랙이고 범위는 `source/backend/scope-backend.json`, 노트 연결은 `source/backend/coverage-backend.json`이다. 회차는 과평형(21/9/2, 실전 60분)이며 영역별 배분은 scope의 `areaComposition`이 정한다. SQLD는 객관식 50문항(1과목 10, 2과목 40)이며 범위는 `source/sqld/scope-sqld.json`이다(현재 사이트에서 비활성화했고 원고 검증은 계속한다). Spring은 `source/Spring/`이 원고 폴더이고 범위는 `scope-spring.json`, 노트와 문항의 연결은 `coverage-spring.json`, 검증 환경은 `environment-spring.json`이다. 과목평가는 3회(회차마다 객관식 21, 단답 9, 서술 2, 실전 60분 연습값)이며 실행 결과를 묻는 문항은 `tests/spring-runtime`과 `scripts/verify_spring_answers.py`로 확인한다. 수업 환경과 같은지 확인하지 못한 연습용 버전 조합이며 문항 지문에 버전 의존 전제를 밝힌다. Spring 월말 프로젝트(`source/Spring/projects/`)는 문항이 아니라 직접 구현하는 연습이며 `docs/plans/spring.md`를 따른다. 원고는 `_master/<프로젝트 ID>/`에서 `scripts/author_spring_projects.py`로 생성하고 검증은 `scripts/verify_spring_projects.py`로 실행하며 STS 확인은 사용자가 하기 전까지 미검증으로 둔다. 새 Spring 문항과 프로젝트의 `sourceRefs`는 `source/provenance.json`에 등록된 자료 ID와 절·쪽(`SPR-L02 의존성과 IoC p.10`), 공개 노트 Part, 공식 주소만 쓰고 `scripts/check_public_sources.py --public-only`가 검사한다. SQL 문항은 방언(Oracle, SQL Server, 공통)을 지문에 밝히고 수업의 MySQL 규칙을 섞지 않는다. Vue는 `source/vue/keyword.md`의 8개 키워드가 범위이고 `scope-vue.json`과 노트 `Vue핵심 요약.md`, 문항 연결 `coverage-vue.json`이 이를 따르며 키워드 밖의 Axios, composable, 환경 변수는 출제하지 않는다. 문항은 `scripts/verify_vue_answers.mjs`로 실행 확인한다. 회차는 과목평가 3회(21/9/2, 연습용 60분)다. 구현 계획은 `docs/plans/frontend.md`, `docs/plans/ai-competency.md`, `docs/plans/adsp.md`, `docs/plans/backend-db.md`, `docs/plans/sqld.md`를 따른다. 백엔드 · DB 월말평가 Web 프로젝트(`source/backend/projects/`)는 문항이 아니라 직접 구현하는 연습이며 `docs/plans/backend-monthtest.md`를 따른다. 원고는 `_master`에서 `scripts/author_backend_projects.py`로 생성하고, 사이트는 코드를 실행하거나 점수를 매기지 않으며 체크리스트로 자기점검한다. 사용자가 STS에서 실행을 확인하기 전까지 `review.json`의 실행 항목은 미검증으로 둔다.
3. 정답 번호 분포, 동일 번호 연속, 반복 패턴, 선지 길이·구체성·표현에 따른 정답 단서를 검사한다. 구체적인 수치와 경고 처리 방식은 docs/QUESTION_AUTHORING.md를 따른다.
4. 정답 번호만 섞거나 선지 상자 높이만 맞추는 것으로 길이 편향 문제가 해결됐다고 판단하지 않는다.
5. 정답은 하나로 결정되어야 하며 모든 오답에 명확한 근거가 있어야 한다. 지표를 맞추려고 정답을 바꾸거나 오답을 모호하게 만들지 않는다.
6. 정답/오답 해설은 choiceId로 연결한다. 선택지를 옮긴 뒤 기존 번호가 해설에 남지 않아야 한다.
7. 문제 ID와 revision을 관리한다. 생성된 `data/`를 직접 수정하지 않고 `source/` 원고를 고친 후 재생성한다.
8. 알고리즘 추적·출력·경계 사례는 실제 실행 또는 독립적인 풀이로 확인하고 검수 기록을 남긴다. 해설에는 전제·풀이 과정·오답 근거·주의점을 넣는다. AI 역량검사의 코드 결과와 수치 계산은 `requirements-ai.txt`의 Python 환경에서 실행하고 ADsP의 수치 계산은 `scripts/verify_adsp_answers.py`로 확인한다.
9. 단답형 허용 표기는 문항별로 지정한다. 서술·구현형의 모범답안 열람을 정답 판정으로 처리하지 않는다.
10. 참고 문제의 문구·해설을 그대로 복사하지 않는다. 새 문제의 출처와 참고한 개념을 sourceRefs에 기록하고, 실제 기출/출제 확정이라고 표현하지 않는다. 강의 슬라이드의 문장과 확인문제를 옮기지 않고 sourceRefs에 강의 파일과 해당 절을 적는다. 백엔드 · DB와 SQLD 문항은 `docs/plans/source-publication.md`에 따라 원본 파일명 대신 공개 자료 ID와 절·쪽을 적는다. 기출 복원 사이트는 회차 구성과 주제 분포를 참고하는 데만 쓰고 문제 문구·선지·해설을 옮기지 않으며 복원 문제를 실제 기출이라고 표현하지 않는다.
11. 답안·진행 기록은 사용자의 브라우저에 저장한다. 내용 버전이나 선지 순서가 바뀌어도 답을 다른 선택지로 잘못 매핑하지 않는다.
12. 필수 검증 오류나 미검토 경고가 있으면 배포하지 않는다. 품질 기준을 낮추거나 CI를 우회해서 작업을 완료하지 않는다.
13. 강의 원본(PDF, 슬라이드 이미지, 강의 전사본, 실기 예시 노트북)과 `private/`의 개인 자료는 저장소에 커밋하지 않는다. `.gitignore`의 제외 목록을 유지한다.

## 완료 시 필요한 증거

원고 빌드와 스키마 검증, 편향 검사 보고서, 변경에 해당하는 기능 검증을 확인한다. 콘텐츠 변경 PR에는 범위/문항 수, 정답 분포, 최대 연속 길이, 길이 편향 검토, 정답·해설 검수 결과를 적는다. 예외는 문항 ID·revision·근거·검토 내용을 기록하고 원고가 변경되면 다시 검토한다.

한국어 글자 깨짐, 어색한 강제 줄바꿈, 불필요한 쉼표와 가운뎃점 나열을 허용하지 않는다. docs/QUESTION_AUTHORING.md의 표시 기준을 준수한다.
