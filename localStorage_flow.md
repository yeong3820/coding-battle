# Rocky Build Server - localStorage 흐름 및 데이터 구조 (React 마이그레이션 대비 완전판)

## 1. 개요

이 프로젝트는 **서버측 DB 없이 브라우저 localStorage로 전역 상태를 관리**한다. React 마이그레이션 시 **파일 시스템(JSON)** → **DB** 순으로 전환한다.

### 1.1 전환 로드맵

```
localStorage (현재) → 파일 시스템 JSON (React 초기) → DB API (React 후기)
```

React 프로젝트 초기에는 Spring Boot의 `FileService`를 활용한 파일 시스템 저장으로 통일한다. 모든 키는 JSON 파일로 매핑된다.

---

## 2. localStorage 키 완전 맵

### 2.1 유저 영속 데이터 (모든 페이지)

| localStorage Key | JSON 구조 | 파일 시스템 경로 | 용도 |
|---|---|---|---|
| `rocky_gold` | `number` (누적 골드) | `user/profile.json#gold` | 보유 골드. 배틀 종료 시 `Math.floor(score/10)` 적립. 룰렛 사용 시 300G 차감. |
| `rocky_items` | `{ paint, lightning, timeReduce, revealLength, revealPrev, scribble, blankBreak: number }` (7종, 각 0~99) | `user/profile.json#items` | 아이템 인벤토리. 룰렛으로 획득, 배틀에서 사용. 게임당 각 2회 사용 제한. |
| `rocky_titles` | `{ owned: string[], equipped: string|null, stats: { totalWins, consecutiveWins, totalGames, perfectGame, avgSpeed, langWins: { JAVA?, PYTHON?, CPP? } } }` | `user/profile.json#titles` | 칭호 시스템. TITLE_DEFS 10종, 레어도 4단계(common/uncommon/rare/legendary). 획득 시 owned 추가, 장착 시 equipped 설정. |
| `codeHistory_rocky_user` | `[{ historyId, roomId, submittedAt, lang, problems: [], codes: [], code }]` (최대 50개) | `user/code-history.json` | 매치 스토리. PRACTICE 모드 제외. 로비 "매치 스토리"에서 조회. |

### 2.2 방(Room) 관리

| localStorage Key | JSON 구조 | 파일 시스템 경로 | 용도 |
|---|---|---|---|
| `dynamicRooms` | `[{ id, title, status, players, mode, diff, lang, time, pwd, isDynamic }]` | `rooms/dynamic-rooms.json` | 사용자 생성 방 목록. 방 생성 시 추가, 방 폭파(나가기) 시 filter 제거. status: WAITING→STARTED. |
| `roomUsers` | `[{ id, name, avatar, problem, solvedCount, solvedProblems, ingameScore, totalSolveTime }]` | `rooms/{roomId}/users.json` | 현재 방 접속자. 배틀 중 실시간 점수/순위 계산. 게임 종료 시 result.html에 전달. |
| `battleSettings` | `{ difficulty, timeLimit, problemCount, lang, mode, maxPlayers }` | `rooms/{roomId}/settings.json` | 방 생성 시 설정값. battle.html 초기화에 사용. |

### 2.3 배틀 세션 데이터

| localStorage Key | JSON 구조 | 파일 시스템 경로 | 용도 |
|---|---|---|---|
| `battleProblems` | `Problem[]` (problems.js 샘플) | `sessions/{sessionId}/problems.json` | 배틀에 할당된 문제 목록. 방 생성 시 선택. |
| `battleProblemData` | `{ title, question, explanation, options, answer, type, correctIndex }` | `sessions/{sessionId}/current-problem.json` | 현재 문제 메타데이터. 결과창 코드 리뷰에 사용. |
| `battleSubmission` | `{ historyId, roomId, problems, answers, lang, submittedAt, codes, code, mode, maxPlayers, currentIndex, ingameScore, solveTimes, myRatingScore }` | `sessions/{sessionId}/submission.json` | 최종 제출 데이터. result.html에서 결과 계산 + codeHistory 저장. |
| `battleDemoState_{sessionId}` | `{ battleBots, remaining, currentIndex, answers, lang, mode, problems, solveTimes, ingameScore, demoSpectating, spectatorLocked, roundSeconds, elapsedSec }` | `sessions/{sessionId}/demo-state.json` | 배틀 상태 스냅샷. 매초 저장. result.html에서 복원. |
| `battleDraft_{sessionId}` | `string[]` (answers 배열) | `sessions/{sessionId}/draft.json` | 작성 중인 코드 임시 저장. 30초 간격 자동 저장. |
| `battleDraftCode_{sessionId}` | `string` (현재 코드) | `sessions/{sessionId}/draft-code.json` | 드래프트 코드 원본. |
| `battleDraftMeta_{sessionId}` | `{ problemIndex, timestamp }` | `sessions/{sessionId}/draft-meta.json` | 드래프트 메타 정보. |
| `battleSubmittedProblems_{sessionId}` | `number[]` (제출 완료 문제 인덱스) | `sessions/{sessionId}/submitted-problems.json` | 문제별 제출 체크 리스트. 스코어보드 체크박스에 사용. |
| `myBattleCode` | `string` | `sessions/{sessionId}/my-code.json` | 내가 작성한 마지막 코드. 결과창 비교용. |
| `opponentBattleCode` | `string` | `sessions/{sessionId}/opponent-code.json` | 상대방 코드. 결과창 비교용. |

### 2.4 연습 모드

| localStorage Key | JSON 구조 | 파일 시스템 경로 | 용도 |
|---|---|---|---|
| `practiceState_rocky_user` | `{ diff, lang, type, count, currentIndex, exercises, answers, checked, blankAnswers }` | `user/practice-state.json` | 연습 모드 진행 상태. 코드 히스토리와 무관. EXIT 시 정리. |

### 2.5 임시/플래그 키

| localStorage Key | 용도 |
|---|---|
| `rocky_new_titles` | 새로 획득한 칭호 ID 배열. result.html 팝업 표시 후 일회성. |
| `battleProblemTitle` | 현재 문제 제목. battle→result 전달용. |
| `room_kicked_{roomId}` | 강퇴 플래그. 방에서 강퇴된 유저 식별. |

---

## 3. 파일 시스템 전환 상세

React 마이그레이션 시 모든 localStorage 접근을 `FileService` API 호출로 대체한다. Spring Boot 백엔드는 유지하므로 기존 `POST /api/v1/build/run`에 더해 아래 REST API를 추가한다.

### 3.1 필요 API 엔드포인트

| Method | Endpoint | 매핑 대상 | 설명 |
|---|---|---|---|
| `GET` | `/api/v1/user/profile` | `rocky_gold`, `rocky_items`, `rocky_titles` | 유저 프로필 조회 |
| `PUT` | `/api/v1/user/profile` | `rocky_gold`, `rocky_items`, `rocky_titles` | 유저 프로필 저장 |
| `GET` | `/api/v1/user/code-history` | `codeHistory_rocky_user` | 매치 스토리 조회 |
| `POST` | `/api/v1/user/code-history` | `codeHistory_rocky_user` | 매치 스토리 추가 |
| `DELETE` | `/api/v1/user/code-history?ids=...` | `codeHistory_rocky_user` | 매치 스토리 삭제 |
| `GET` | `/api/v1/rooms` | `dynamicRooms` | 방 목록 조회 |
| `POST` | `/api/v1/rooms` | `dynamicRooms` | 방 생성 |
| `PUT` | `/api/v1/rooms/{roomId}` | `dynamicRooms` | 방 정보 수정 |
| `DELETE` | `/api/v1/rooms/{roomId}` | `dynamicRooms` | 방 삭제 |
| `GET` | `/api/v1/rooms/{roomId}/users` | `roomUsers` | 방 접속자 조회 |
| `PUT` | `/api/v1/rooms/{roomId}/users` | `roomUsers` | 방 접속자 갱신 |
| `GET` | `/api/v1/rooms/{roomId}/settings` | `battleSettings` | 방 설정 조회 |
| `GET` | `/api/v1/sessions/{sessionId}` | `battleDemoState_*` | 세션 상태 조회 |
| `PUT` | `/api/v1/sessions/{sessionId}` | `battleDemoState_*`, `battleDraft_*`, `battleSubmittedProblems_*` | 세션 상태 저장 |
| `POST` | `/api/v1/sessions/{sessionId}/submission` | `battleSubmission` | 최종 제출 |
| `DELETE` | `/api/v1/sessions/{sessionId}` | 모든 세션 키 | 세션 정리 |
| `GET` | `/api/v1/user/practice-state` | `practiceState_rocky_user` | 연습 상태 조회 |
| `PUT` | `/api/v1/user/practice-state` | `practiceState_rocky_user` | 연습 상태 저장 |

### 3.2 파일 시스템 디렉토리 구조

```text
/opt/rocky-build/
├── user/
│   └── {userId}/
│       ├── profile.json          # gold + items + titles (rocky_gold, rocky_items, rocky_titles)
│       ├── code-history.json      # codeHistory_rocky_user (매치 스토리, 최대 50개)
│       └── practice-state.json    # practiceState_rocky_user
├── rooms/
│   ├── dynamic-rooms.json         # dynamicRooms (전체 방 목록)
│   └── {roomId}/
│       ├── users.json             # roomUsers
│       └── settings.json          # battleSettings
└── sessions/
    └── {sessionId}/
        ├── problems.json          # battleProblems
        ├── current-problem.json   # battleProblemData
        ├── submission.json        # battleSubmission
        ├── demo-state.json        # battleDemoState_*
        ├── draft.json             # battleDraft_* + battleDraftMeta_*
        ├── draft-code.json        # battleDraftCode_*
        ├── submitted-problems.json # battleSubmittedProblems_*
        ├── my-code.json           # myBattleCode
        └── opponent-code.json     # opponentBattleCode
```

### 3.3 React 서비스 레이어 설계

```typescript
// src/services/storageService.js
// localStorage → 파일 시스템 API 호출로 전환

class StorageService {
  // 유저 프로필
  async getUserProfile(userId): Profile
  async saveUserProfile(userId, data): void
  async addGold(userId, amount): void
  async deductGold(userId, amount): void
  async updateItems(userId, items): void
  async updateTitles(userId, titles): void

  // 코드 히스토리
  async getCodeHistory(userId): CodeHistoryEntry[]
  async addCodeHistory(userId, entry): void
  async deleteCodeHistory(userId, ids): void

  // 방 관리
  async getRooms(): Room[]
  async createRoom(room): void
  async deleteRoom(roomId): void

  // 세션
  async getSessionState(sessionId): SessionState
  async saveSessionState(sessionId, state): void
  async submitBattle(sessionId, submission): void
  async clearSession(sessionId): void

  // 연습 모드
  async getPracticeState(userId): PracticeState
  async savePracticeState(userId, state): void
}
```

---

## 4. 페이지별 데이터 흐름

### 4.1 로비 (lobby.html)

**진입 시 읽기:**
- `rocky_gold` → 골드 표시
- `rocky_items` → 인벤토리 패널 (7종 아이템)
- `rocky_titles` → 프로필 칭호 배지, 유저목록 칭호
- `codeHistory_rocky_user` → 매치 스토리 모달
- `dynamicRooms` → 방 목록 (고정방 + 동적방 합산)

**액션 시 쓰기:**
- 방 생성 → `dynamicRooms` push
- 룰렛 사용 → `rocky_gold` 300G 차감, `rocky_items` 해당 아이템 +1
- 칭호 장착/해제 → `rocky_titles.equipped` 변경
- 매치 스토리 삭제 → `codeHistory_rocky_user` filter

### 4.2 방 (room.html)

**진입 시 읽기:**
- `dynamicRooms` → 현재 방 정보
- `battleSettings` → 설정 표시
- `rocky_titles` → 내 칭호 표시

**액션 시 쓰기:**
- 설정 변경 → `battleSettings` 갱신
- START → `dynamicRooms[room].status = 'STARTED'`, `battleProblems` 저장 후 battle.html 이동
- EXIT → `dynamicRooms`에서 방 삭제

### 4.3 배틀 (battle.html)

**진입 시 읽기:**
- `battleProblems` → 문제 목록
- `battleSettings` → 타이머/언어/모드 설정
- `rocky_items` → 인게임 아이템 인벤토리 초기화 (각 2회)
- `battleDemoState_{sessionId}` → 이전 세션 복원 (있는 경우)

**진행 중 쓰기 (주기적):**
- 30초 간격 → `battleDraft_*` 자동 저장 (commit: false)
- 5초 간격 → `battleDemoState_*` 스냅샷 저장
- 매초 → `battleDemoState_*` 경과시간 갱신, `botSolves` 기록

**액션 시 쓰기:**
- 문제 전환 → `battleSubmittedProblems_*` 체크, `battleDraft_*` commit
- 제출(SUBMIT) → `battleSubmission`, `myBattleCode`, `battleProblemData` 저장
- 게임 종료 → `roomUsers` (점수/순위) 저장, 3초 후 result.html 이동
- 아이템 사용 → `rocky_items` 갱신 (차감)

**순위 계산 로직:**
```javascript
// roomUsers 정렬 기준
rankedUsers.sort((a, b) => {
  if (b.ingameScore !== a.ingameScore) return b.ingameScore - a.ingameScore;
  return a.totalSolveTime - b.totalSolveTime; // 동점 시 빠른 풀이가 높은 순위
});
```

**게임 종료 조건:**
```javascript
// 마지막 문제에서
if (timeUp || allBotsSolved) {
  setBattleFinished(true);
  setShowGameOver(true);  // 3초 후 result.html로 이동
}
```

### 4.4 결과 (result.html)

**진입 시 읽기:**
- `battleSubmission` → 제출 데이터 (problems, codes, lang, score)
- `battleDemoState_{sessionId}` → 배틀 상태 (battleBots, remaining)
- `roomUsers` → 접속자 목록 + 점수
- `rocky_new_titles` → 신규 획득 칭호 팝업

**처리 로직:**
```javascript
// 점수 계산 후 골드 적립
earnedGold = Math.floor(myScore / 10);
rocky_gold = storedGold + earnedGold;

// 칭호 체크
newTitles = TITLE_DEFS.filter(td => 
  !data.owned.includes(td.id) && td.check(matchStats)
);

// 코드 히스토리 저장
codeHistory_rocky_user = [entry, ...existing].slice(0, 50);
```

**액션 시 쓰기:**
- 다시하기 → `battleSubmittedProblems_*` 초기화 후 room.html 이동
- 나가기(EXIT) → 모든 세션 키 정리, `dynamicRooms`에서 방 삭제, lobby.html 이동

### 4.5 연습 모드 (practice.html)

**진입 시 읽기:**
- URL params (`lang`, `diff`, `type`, `count`)
- `practiceState_rocky_user` → 이전 세션 복원 (있는 경우)
- `problems.js` → 문제 풀 (전역 변수, 파일에서 로드)

**진행 중 쓰기:**
- 문제 풀이 → `practiceState_rocky_user` 갱신 (answers, checked)

**액션 시 쓰기:**
- 설정 변경 → `startPractice()`로 새 문제풀 생성, 기존 상태 초기화
- EXIT → `practiceState_rocky_user` 정리, lobby.html 이동

**중요: 연습 모드는 코드 히스토리에 저장되지 않음.**

---

## 5. React 마이그레이션: 옮길 파일 / 옮기지 않을 파일

### 5.1 반드시 옮겨야 할 파일

| 파일 | 용도 | 마이그레이션 방식 |
|---|---|---|
| `js/problems.js` | 문제 데이터베이스 (E01~H50, 150+ 문제) | `src/data/problems.js`로 복사. answer 객체 구조 유지. |
| `js/problems-answers.md` | 문제 정답 문서 | `docs/problems-answers.md`로 복사 |
| `AGENTS.md` | 프로젝트 코딩 가이드라인 | React 프로젝트 루트에 복사 |
| `project_summary.md` | 프로젝트 요약 | `docs/project-summary.md`로 복사 |
| `localStorage_flow.md` | 상태 관리 완전판 (본 문서) | `docs/localStorage-flow.md`로 복사 |
| `architecture_and_react_migration.md` | React 전환 구조 | `docs/architecture-and-react-migration.md`로 복사 |

### 5.2 옮기지 않을 파일

| 파일 | 이유 |
|---|---|
| `*.html` (모든 HTML) | React 컴포넌트로 재작성. 구조/로직만 참고. |
| `src/main/java/**` (Java 백엔드) | Spring Boot 백엔드는 독립 실행. API만 호출. |
| `build.gradle`, `settings.gradle` | Java 빌드 설정. React 프로젝트는 별도 빌드 도구 사용. |
| `gradlew`, `gradle/` | Gradle 래퍼. Java 전용. |
| `bin/`, `build/` | 빌드 출력물. |
| `electron/` | 별도 Electron 프로젝트로 분리. |

### 5.3 HTML → React 컴포넌트 매핑 참고사항

각 HTML 파일에서 React로 가져와야 할 핵심 로직:

| HTML 파일 | 핵심 로직 | React 이전 위치 |
|---|---|---|
| `lobby.html` | 방 CRUD, 룰렛, 칭호, 인벤토리, 매치스토리, 유저목록 | `pages/lobby/` + `components/lobby/` |
| `room.html` | 플레이어 슬롯, 설정, 온라인유저, Ready/Start | `pages/room/` + `components/room/` |
| `battle.html` | 문제풀이 흐름, 타이머, 제출, 저장, 봇 시뮬레이션, 아이템, 순위 | `pages/battle/` + `components/battle/` |
| `result.html` | 결과팝업, 순위패널, 칭호획득, 매치스토리 저장, 코드리뷰 | `pages/result/` + `components/result/` |
| `practice.html` | 문제풀 생성, 설정, 객관식/빈칸/주관식 풀이, 해설 | `pages/practice/` + `components/practice/` |

### 5.4 OpenCode 세션 마이그레이션

`.omo/` 디렉토리는 이 프로젝트의 OpenCode 작업 이력을 담고 있다. React 프로젝트로 옮길 가치가 있는 파일:

| 파일/디렉토리 | 용도 | 이전 여부 |
|---|---|---|
| `.omo/plans/*.md` | 설계 계획 문서 (practice-mode-overhaul, item-roulette-fx-overhaul 등) | **옮김** — 설계 결정 이력 참고 |
| `.omo/drafts/*.md` | 작업 초안 | **옮김** — 맥락 유지 |
| `.omo/notepads/*/` | 작업 중 메모 (decisions, issues, learnings) | **옮김** — 문제 해결 이력 |
| `.omo/run-continuation/*.json` | 세션 연속성 데이터 | **옮기지 않음** — 새 프로젝트에서 새로 시작 |
| `.omo/boulder.json` | Boulder 작업 추적 | **옮기지 않음** — 프로젝트 특정 |
| `.omo/lobby-changes-log.md` | 로비 변경 로그 | **옮김** — 변경 이력 참고 |

---

## 6. 중요 상수 및 설정값

### 6.1 문제 유형

```javascript
const PROBLEM_TYPES = {
  multiple_choice: '객관식',  // options[], correctIndex
  fill_blank: '빈칸채우기',    // question의 _____ 개수만큼 answer[]
  short_answer: '주관식',     // answer[0]과 문자열 비교
};
```

### 6.2 칭호 레어도 색상

```css
/* Rarity color map */
.rarity-common    { color: #aaa; border-color: #aaa; }           /* rookie */
.rarity-uncommon  { color: var(--px-success); border-color: var(--px-success); }  /* streak3, lang masters */
.rarity-rare      { color: var(--px-primary); border-color: var(--px-primary); }  /* streak5, veteran, speedster */
.rarity-legendary { color: var(--px-warning); border-color: var(--px-warning); }  /* perfect, all_rounder */
```

### 6.3 아이템 종류

```javascript
const ITEM_TYPES = {
  paint:       { icon: '🎨', name: '페인트' },
  lightning:   { icon: '⚡', name: '번개' },
  timeReduce:  { icon: '⏱️', name: '시간감소' },
  revealLength:{ icon: '📏', name: '글자수' },
  revealPrev:  { icon: '🔍', name: '앞글자' },
  scribble:    { icon: '✏️', name: '낙서' },
  blankBreak:  { icon: '🔨', name: '빈칸깨기' },
};
// 게임당 사용 제한: 각 2회
// 객관식(multiple_choice): 모든 아이템 사용 불가
// 주관식(short_answer): blankBreak만 사용 불가
// 빈칸(fill_blank): 모든 아이템 사용 가능
```

---

## 7. 데이터 정리 생명주기

```
[로비] → 방 생성 → [룸] → START → [배틀] → 종료 → [결과] → EXIT → [로비]
         │                │              │                │
         ▼                ▼              ▼                ▼
    dynamicRooms    battleSettings   battleDraft_*    세션 전체 삭제
    push             저장             battleDemoState_*  dynamicRooms
                                     battleSubmission   filter 제거
                                     codeHistory_*
                                     rocky_gold (+)
                                     rocky_titles
```

---

## 8. 요약

```
localStorage 읽기  → JSON.parse(localStorage.getItem(key))
localStorage 쓰기  → localStorage.setItem(key, JSON.stringify(data))
localStorage 삭제  → localStorage.removeItem(key) 또는 배열 filter()

파일시스템 전환 시  → fetch(`/api/v1/${endpoint}`, { method, body: JSON.stringify(data) })
DB 전환 시         → fetch(`/api/v1/${endpoint}`, { method, body: JSON.stringify(data) })
                      (백엔드에서 FileService → JPA/MyBatis Repository로 교체)
```
