# Prompt: Performance Audit

Use this prompt to audit native app performance.

---

## Copy-paste prompt

```
Perform a performance audit on this native React Native / Expo app.

Target: [screen or component path]
Device baseline: [mid-range Android e.g. Pixel 6 / iPhone 12]

Audit areas:
1. Render performance
   - StyleSheet.create() vs inline objects
   - Unnecessary re-renders (missing memo, useCallback)
   - Heavy computations in render cycle
   
2. List performance
   - FlatList vs Array.map()
   - keyExtractor presence and stability
   - getItemLayout for fixed-height items
   - initialNumToRender and windowSize
   
3. App start time
   - Blocking operations before first render
   - Large imports in critical path
   - Unnecessary startup work
   
4. Memory
   - useEffect cleanup for subscriptions/timers
   - Image resizing
   - Cache size management
   
5. Network
   - Unnecessary parallel requests
   - Missing loading/error states
   - Cache strategy

For each issue:
- File and line number
- What the impact is (frames dropped, memory leak, slow start)
- Exact fix with code example
- How to measure improvement

Reference: CLAUDE.md §15 (Performance standards)
Reference: checklists/performance-checklist.md
```
