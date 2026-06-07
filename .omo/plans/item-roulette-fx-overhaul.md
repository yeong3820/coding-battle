# Item Roulette & Battle FX Overhaul

## TL;DR

> **Quick Summary**: 로비 아이템 룰렛 중복 제거(1개씩), 배틀 아이템 룰렛 제거, 콤보 표시 이전, 골드 제거, 번개/아이템/효과음 모션 개선
> **Deliverables**: lobby.html 수정, battle.html 대규모 수정
> **Estimated Effort**: Large
> **Parallel Execution**: lobby.html과 battle.html 병렬 가능

## Context

### 사용자 요청
1. 로비: 비레어 아이템 룰렛 2개씩 → 1개로
2. 배틀: 아이템 룰렛 제거
3. 배틀: 상대 콤보를 상대 코딩창 프로필 옆에 표시
4. 배틀: 내 골드 보유량 제거
5. 배틀: 번개 아이템 진짜 번개 치는 것처럼 변경
6. 배틀: 아이템 사용자별 모션 추가
7. 배틀: 상대 코드창에 당한 아이템에 따른 모션
8. 배틀: 아이템 공격 시 효과음

### 현재 코드 위치
- **lobby.html**: `rouletteItems` 배열에 비레어 5종이 2번씩 중복 (10개 + 레어 2개 = 12개)
- **battle.html** (2402줄):
  - gold state: 534-537행
  - gold localStorage: 1487-1488행
  - gold display: 1955행
  - roulette state: 551-568행
  - handleRouletteSpin: 1297-1325행
  - roulette modal: 2361-2395행
  - roulette button: 2111행
  - combo display: 1978행 (현재 내 문제 kicker에 있음)
  - opponent panel mini-header: 2086-2114행 (콤보 추가 위치)
  - lightning CSS: 162, 165행
  - opponent code area: 2116행 (lightning/paint-marked)

## Work Objectives

### 1. lobby.html: 아이템 룰렛 중복 제거
- `rouletteItems` 배열에서 중복된 비레어 5종 제거
- 12개 → 7개 (비레어 5종 + 레어 2종)

### 2. battle.html: 아이템 룰렛 제거
- `gold` state 제거 (534-537)
- `gold` localStorage 동기화 useEffect 제거 (1487-1488)
- `showRoulette`, `rouletteSpinning`, `rouletteHighlight`, `rouletteResult`, `rouletteItems` state 제거 (551-568)
- `handleRouletteSpin` 함수 제거 (1297-1325)
- 룰렛 모달 UI 제거 (2361-2395)
- 상대방 패널의 룰렛 버튼 제거 (2111행)

### 3. battle.html: 골드 표시 제거
- 1955행의 `💰{gold.toLocaleString()}G` 제거
- 2366행의 `보유 골드: {gold.toLocaleString()} G` 제거

### 4. battle.html: 콤보 표시 이전
- 1978행의 콤보 표시를 내 코드창에서 상대 프로필 옆으로 이동
- 2091행의 `bot.name` 옆에 `🔥 {comboCount} COMBO` 추가
- comboCount 참조는 `props.bot.combo`를 통해 전달되도록 변경 또는 context로 접근

### 5. battle.html: 번개 애니메이션 개선
- `@keyframes lightningFlash` 대신 실제 번개 효과:
  - `@keyframes lightningStrike`: 화면 전체 번쩍 + 지그재그 번개 줄기
  - CSS: `filter: brightness(2)`, `background: repeating-linear-gradient`로 번개 패턴
  - `.mini-code-area.lightning-struck` 클래스로 적용
- 기존 `lightningFlash`와 `lightning-marked`를 새 애니메이션으로 교체

### 6. battle.html: 아이템 사용자 모션
- 아이템 사용 시 내 프로필/아바타 영역에 모션 추가
- CSS keyframes: `@keyframes itemCast` - 아바타 주변에 파티클/글리치 효과
- `itemCastState` state 추가 (아이템 타입 추적)
- 각 아이템 타입별 다른 모션:
  - ⚡ 번개: 전기 스파크
  - 🎨 페인트: 물감 튀김
  - ⏱️ 시간감소: 시계 회전
  - 📏 글자수: 숫자 퍼짐
  - 🔍 앞글자: 돋보기 확대

### 7. battle.html: 상대 코드창 피격 모션
- 각 아이템 타입에 맞는 상대방 코드창 애니메이션:
  - ⚡ 번개: 화면 번쩍 + 떨림 (shake keyframe)
  - 🎨 페인트: 페인트 번짐 (기존 paint-marked 개선)
  - ⏱️ 시간감소: 모래시계 회전 오버레이
  - 📏 글자수: 글자 하이라이트
  - 🔍 앞글자: 돋보기 오버레이
  - 🔨 빈칸깨기: 망치 타격

### 8. battle.html: 효과음
- Web Audio API 또는 `<audio>` 요소 사용
- 각 아이템 타입별 사운드:
  - ⚡: thunder.mp3 (번개)
  - 🎨: splash.mp3 (페인트)
  - ⏱️: tick.mp3 (시간)
  - 📏: reveal.mp3 (글자수)
  - 🔍: glass.mp3 (앞글자)
  - 🔨: hammer.mp3 (망치)
- `playSound(type)` 함수 구현
- soundEnabled state 추가 (기본값 true, localStorage 저장)

## TODOs

- [ ] 1. lobby.html: rouletteItems에서 중복 비레어 항목 5개 제거

  **What to do**:
  - `lobby.html`의 `rouletteItems` 배열에서 중복된 `paint`, `lightning`, `timeReduce`, `revealLength`, `revealPrev` 항목 삭제
  - 결과: 12개 항목 → 7개 항목 (비레어 5종 + 레어 2종)

  **Must NOT do**: 레어 아이템(scribble, blankBreak) 삭제 금지

- [ ] 2. battle.html: gold state 및 관련 코드 제거

  **What to do**:
  - 534-537행 gold state 제거
  - 1487-1488행 localStorage.setItem('rocky_gold', ...) 제거
  - 1955행 gold display 텍스트 제거
  - gold 관련 변수 참조 모두 정리

- [ ] 3. battle.html: 아이템 룰렛 완전 제거

  **What to do**:
  - showRoulette, rouletteSpinning, rouletteHighlight, rouletteResult, rouletteItems state 제거 (551-568)
  - handleRouletteSpin 함수 제거 (1297-1325)
  - 룰렛 모달 UI div 제거 (2361-2395)
  - 상대방 패널 룰렛 버튼 제거 (2111행 `<button className="item-btn" onClick=...>🎰</button>`)
  - gold 조건 검사 제거 (gold < 300 조건)

- [ ] 4. battle.html: 콤보 표시 상대방 프로필로 이전

  **What to do**:
  - 1978행 내 코드창에서 콤보 텍스트 제거
  - 2091행 `bot.name` 오른쪽에 `{comboCount > 0 ? <span style={{color:'var(--px-warning)', fontSize:'12px', marginLeft:'4px'}}>🔥{comboCount} COMBO</span> : null}` 추가

- [ ] 5. battle.html: 번개 애니메이션 전면 개편

  **What to do**:
  - 기존 `@keyframes lightningFlash` 제거
  - 새 keyframes 추가:
    - `@keyframes lightningStrike`: 번개 번쩍임 (brightness 변동 + 배경 흰색 전환)
    - `@keyframes lightningBolt`: 지그재그 번개 줄기 (transform skew + clip-path)
  - `.mini-code-area.lightning-marked::after` → `.mini-code-area.lightning-struck::after`로 변경
  - 번개 줄기 시각화를 위한 `::before` 가상요소 추가 (clip-path로 지그재그)

- [ ] 6. battle.html: 아이템 사용자 모션 추가

  **What to do**:
  - `itemCastState` state 추가 (castingItemType 추적)
  - CSS keyframes 추가:
    - `@keyframes itemCastGlow`: 사용자 주변 반짝임
    - `@keyframes itemCastParticles`: 파티클 효과
  - 아이템 사용 함수(handleUseSelfItem 등)에서 아이템 타입에 따라 `setItemCastState` 설정
  - 2초 후 자동 reset
  - 각 아이템별 다른 아이콘/색상의 모션 오버레이 표시

- [ ] 7. battle.html: 상대 코드창 피격 애니메이션

  **What to do**:
  - `opponentEffects` 확장: 각 봇/문제별 `panelEffect`에 애니메이션 타입 포함
  - CSS keyframes 추가:
    - `@keyframes panelShake`: 상대 코드창 흔들림
    - `@keyframes panelFlash`: 순간 백색 플래시
    - `@keyframes paintSplash`: 페인트 번짐 개선
  - `renderOpponentPanel`에서 `panelEffect.type`에 따라 적절한 CSS 클래스 적용
  - `mini-code-area` div에 동적 className 추가

- [ ] 8. battle.html: 효과음 시스템 추가

  **What to do**:
  - Web Audio API 기반 `playSound(type)` 함수 구현
  - 각 아이템 타입별 사운드 생성 (OscillatorNode + GainNode로 합성)
  - 실제 mp3 없이 프로그래밍적 사운드 합성:
    - 번개: white noise burst + low frequency rumble
    - 페인트: water splash (filtered noise)
    - 시간: tick-tock rhythm
    - 글자수: typewriter key
    - 앞글자: magnifying glass "whoosh"
    - 망치: impact thud
  - `soundEnabled` state 추가 (localStorage 저장)

## Verification

- [ ] lobby.html: rouletteItems 배열 7개 확인
- [ ] battle.html: gold state 참조 없음 확인
- [ ] battle.html: showRoulette 참조 없음 확인
- [ ] battle.html: 콤보가 상대방 패널에 표시되는지 확인
- [ ] battle.html: div balance 체크
- [ ] battle.html: lsp_diagnostics 에러 없음
- [ ] practice.html: div balance 체크 (참고: 이미 변경됨)

## Commit Strategy

2개 커밋:
1. `lobby.html: reduce item roulette duplicates from 2→1 each`
2. `battle.html: remove roulette/gold, add combo to opponent, overhaul lightning/item FX/sounds`
