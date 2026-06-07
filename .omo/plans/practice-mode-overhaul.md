# Practice Mode Overhaul + Problem Expansion + BlankBreak Fix

## TL;DR

> **Quick Summary**: 30문제 → 90문제로 확장, 연습모드를 배틀과 동일한 문제풀로 통합, 빈칸깨기를 주관식(short_answer)까지 확장
> **Deliverables**: problems.js 확장, practice.html 수정, battle.html blankBreak 수정
> **Estimated Effort**: Medium
> **Parallel Execution**: YES - problems.js 독립, battle.html/practice.html 병렬

## Context

### 현재 문제 현황 (30문제)
| 난이도 | fill_blank | multiple_choice | short_answer |
|--------|-----------|-----------------|-------------|
| easy   | 4         | 3               | 3           |
| medium | 4         | 3               | 3           |
| hard   | 2         | 4               | 4           |

### 문제점
1. **연습모드**: 유형×난이도 7문제 선택해도 easy fill_blank는 4문제뿐 → 부족
2. **blankBreak**: `problem.question`의 `_____` 패턴만 처리 → fill_blank 전용. short_answer/multiple_choice는 작동 안 함
3. **연습모드 코드**: 예전 practice-exercises.js 사용 → 배틀과 불일치

## Work Objectives

### 목표 문제 수 (90문제)
| 난이도 | fill_blank | multiple_choice | short_answer |
|--------|-----------|-----------------|-------------|
| easy   | 10        | 10              | 10          |
| medium | 10        | 10              | 10          |
| hard   | 10        | 10              | 10          |

## TODOs

- [x] 1. problems.js 확장: 각 유형×난이도당 10문제씩, 총 90문제로 생성

  **What to do**:
  - 기존 30문제 유지 + 새 60문제 추가
  - easy: fill_blank 6개, multiple_choice 7개, short_answer 7개 추가
  - medium: fill_blank 6개, multiple_choice 7개, short_answer 7개 추가
  - hard: fill_blank 8개, multiple_choice 6개, short_answer 6개 추가
  - 모든 새 문제는 fill_blank에 `_____` 패턴 포함, multiple_choice는 options[4]+correctIndex, short_answer는 간단한 정답 문자열

  **Must NOT do**: 기존 30문제 삭제 금지, ID 체계 깨지 않게 (E01-E10, M01-M10, H01-H10 → E11-E20, M11-M20, H11-H20 확장)

  **QA Scenarios**:
  - [ ] problems.js 90문제 확인
  - [ ] 각 유형×난이도 10문제씩 확인

- [x] 2. battle.html blankBreak 수정: short_answer에도 적용

  **What to do**:
  - handleUseSelfItem/handleSelectItemType의 blankBreak에서 `problem.type === 'multiple_choice'`면 return
  - short_answer일 때: `correct[0]`을 `blankAnswers[currentIndex][0]`에 바로 채우고 `correctBlanks` 마킹
  - fill_blank는 기존 로직 유지 (안 푼 빈칸 중 랜덤 선택)

  **Must NOT do**: multiple_choice에는 blankBreak 적용하지 않기

  **QA Scenarios**:
  - [ ] fill_blank에서 깨기 → 랜덤 빈칸 채워짐
  - [ ] short_answer에서 깨기 → 정답 자동 입력
  - [ ] multiple_choice에서 깨기 → 작동 안 함 (의도)

- [x] 3. practice.html 연습모드 수정: 배틀과 동일한 문제풀 사용

  **What to do**:
  - 기존 practice-exercises.js 참조 제거하고 problems.js 사용
  - 유형(type) + 난이도(difficulty) 필터로 문제 선택
  - 선택된 문제들로 연습 라운드 구성
  - 객관식/주관식/빈칸채우기 모두 UI 지원

  **Must NOT do**: practice.html의 기타 기능(타이머, 결과 등) 깨지 않게

  **QA Scenarios**:
  - [x] easy + fill_blank + 7문제 선택 → 10문제 중 7문제 랜덤 출제
  - [x] 모든 유형 + 모든 난이도 선택 → 90문제 중 랜덤 n문제

## Final Verification

- [ ] `battle.html` div balance: `balanced`
- [ ] `practice.html` div balance: `balanced`
- [ ] problems.js 문법 오류 없음

## Commit Strategy

3개 커밋:
1. `problems.js: expand from 30 to 90 problems (10 per type × difficulty)`
2. `battle.html: extend blankBreak to short_answer type`
3. `practice.html: use shared problems.js pool with type/difficulty filters`
