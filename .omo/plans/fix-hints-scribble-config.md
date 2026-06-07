# Fix Hints, Scribble, and Config

## TL;DR

> **Quick Summary**: Fix hint doubling (show 1 random blank), fix scribble (reveal panel on item use), fix config (add empty agent/category model overrides to block plugin defaults)
> **Deliverables**: 3 file edits across battle.html and oh-my-openagent.json
> **Estimated Effort**: Quick
> **Parallel Execution**: YES - all 3 independent

---

## Context

Three bugs identified via analysis:
1. **Hint doubling**: `correct.map().join(', ')` concatenates ALL blank hints → shows "[1자], [5자]"
2. **Scribble not working**: `isRevealed` check doesn't include `hasScribble`/`hasLightning` → panel stays blurred → canvas unclickable
3. **Config model error**: oh-my-openagent plugin internal defaults override empty config → "gpt-5-nano not valid" error persists

---

## TODOs

- [x] 1. battle.html L1157-1161: Fix hint doubling → pick one random blank

  **What to do**:
  - In `handleUseSelfItem`, change `correct.map(a => ...).join(', ')` to pick one random blank's hint
  - Same fix in `handleSelectItemType` at the equivalent lines (around L1210-1216)
  - `const randIdx = Math.floor(Math.random() * correct.length);`
  - Show: `[${correct[randIdx].length}자]` or `[앞글자: ${correct[randIdx][0]}]`
  - Edge case: if correct array empty, show "(정보 없음)"

  **Must NOT do**: Do NOT change the blankBreak logic (L1162-1177)

  **QA Scenarios**:
  - [ ] Use 글자수 item on a problem with 1 blank → shows "[5자]"
  - [ ] Use 글자수 item on a problem with 3 blanks → shows "[3자]" (one random)
  - [ ] Use 앞글자 item → shows "[앞글자: f]" (one random)

- [x] 2. battle.html L2016-2019: Add hasLightning+hasScribble to isRevealed

  **What to do**:
  - At line ~2016, `hasScribble` and `hasLightning` are already declared but NOT included in `isRevealed`
  - Change: `const isRevealed = demoSpectating || currentProblemLocked || (attackState.active && attackState.targetBotId === bot.id) || hasActivePaint || hasLightning || hasScribble;`
  - Also update the panelEffect expiry check at L1219 (scribble) and L1203 (lightning) to set reasonable times (7s for lightning, 15s for scribble)

  **Must NOT do**: Do NOT break the existing paint reveal logic

  **QA Scenarios**:
  - [ ] Use 번개 on opponent → panel unblurs, shows lightning flash, re-blurs after ~7s
  - [ ] Use 낙서 on opponent → panel unblurs, can draw with mouse, re-blurs after ~15s

- [x] 3. ~/.config/opencode/oh-my-openagent.json: Add explicit empty model overrides

  **What to do**:
  - The plugin has internal defaults with `opencode/gpt-5-nano` that override user's empty `{}`
  - Add explicit `"model": null` or keep `{}` but ensure the plugin respects the user config
  - Alternative: Check if the `model_fallback: true` entry is causing the fallback to plugin defaults
  - Try setting `"model_fallback": false`

  **QA Scenarios**:
  - [ ] Run opencode → no "gpt-5-nano is not valid" error on any agent mode switch
  - [ ] Config persists after opencode restart

---

## Final Verification

- [x] `battle.html` div balance: `balanced`
- [x] No new JS errors on item use
- [x] Config error no longer appears

## Commit Strategy

Single commit: `fix: hint doubling, scribble reveal, config model override`
