# Verification checklist

Manual test the following after `npm install` and `npm run dev`:

1. Dashboard metrics reflect curriculum and lab item counts.
2. Curriculum entries navigate to the selected chapter.
3. Theory concepts can be selected, completed and bookmarked.
4. Local completion/bookmarks survive a browser refresh.
5. CPU input rows change when process count changes.
6. FCFS, SJF, Priority and RR calculate a Gantt trace and process metrics.
7. FIFO, LRU and Optimal show each frame state and hit/fault totals.
8. Banker matrix validation rejects dimension mismatch and negative Need; safe/unsafe result is displayed.
9. First/Best/Worst Fit allocate process sizes and report remaining holes.
10. Mobile layout and theme toggle work.
11. `npm run build` completes without errors.

Known scope limits are documented in `CURRICULUM_MAPPING.md`; in particular, Linux C lab source programs and OS-level system calls are described but not executed in a browser sandbox.
