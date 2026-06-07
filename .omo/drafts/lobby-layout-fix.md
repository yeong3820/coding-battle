# Draft: Lobby Layout Fix

## Requirements
1. 채팅창 가로 = 방목록 가로 (col-lg-8) 유지
2. 우측 col-lg-4에 PROFILE + 아이템&골드 + 유저목록 3개 세로 배치, 동일 높이 (flex:1 1 0)
3. 제목 테두리는 글씨 부분만 (width:fit-content 적용 확인)

## Current State (broken)
- top row: col-lg-8(rooms) + col-lg-4(profile+inventory+userlist) ✓
- bottom row: col-12(chat) ✗ — should be col-lg-8

## Target Layout
```
┌──────────────────┬──────────┐
│   방 목록 (1/2)   │ PROFILE  │ flex:1
│                  │          │
│                  ├──────────┤
│                  │ 아이템   │ flex:1
├──────────────────┤ & 골드   │
│   채팅 (1/2)     ├──────────┤
│                  │ 유저목록 │ flex:1
└──────────────────┴──────────┘
```

## Changes Needed
1. Merge top+bottom rows into single row with col-lg-8 + col-lg-4
2. Left col-lg-8: rooms(1/2) + chat(1/2) stacked vertically
3. Right col-lg-4: profile + inventory + userlist stacked with flex:1
4. Chat wrapper: change col-12 back to col-lg-8 pattern (nested in left column)
5. Remove the separate bottom row container
