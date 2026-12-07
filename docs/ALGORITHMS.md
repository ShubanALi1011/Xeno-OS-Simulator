# Algorithm Reference and Validation Notes

## CPU scheduling
- FCFS: non-preemptive; selects by arrival order.
- SJF: non-preemptive; selects the shortest burst among arrived processes.
- Priority: non-preemptive; smaller numeric priority means higher priority.
- Round Robin: preemptive time slicing with a positive configurable quantum.

For every process: turnaround = completion − arrival; waiting = turnaround − burst; response = first start − arrival. Idle intervals are shown in the Gantt timeline.

## Page replacement
- FIFO: evicts the page loaded earliest among current frames.
- LRU: evicts the page whose most recent reference is oldest.
- Optimal: evicts the page whose next reference is farthest in the future (or never occurs again).

The trace reports page hits, faults, frame contents and victim page.

## Banker's safety algorithm
Need = Max − Allocation. Starting with Work = Available, repeatedly find an unfinished process whose Need is no greater than Work, then release its Allocation into Work. A safe sequence exists if all processes can finish.

## Contiguous memory fit
- First Fit: first partition large enough.
- Best Fit: smallest partition large enough.
- Worst Fit: largest partition large enough.

Partitions are treated as free holes and the allocated process size is subtracted from the chosen hole.

## Test vectors
- CPU FCFS: P1(AT=0,BT=5), P2(AT=1,BT=3), P3(AT=2,BT=8), P4(AT=3,BT=6). Expected completion times: 5, 8, 16, 22. Average waiting: 5.75.
- Page FIFO: reference `7 0 1 2 0 3 0 4 2 3 0 3 2`, 3 frames. Expected faults: 10.
- Page LRU for the same sequence and 3 frames. Expected faults: 9.
- Banker classic example: Available 3,3,2; Allocation and Max as prefilled in the UI. Expected safe sequence exists (P1, P3, P4, P0, P2 in zero-based naming).
