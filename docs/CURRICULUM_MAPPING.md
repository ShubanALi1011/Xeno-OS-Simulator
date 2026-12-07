# CSC-301 Curriculum Coverage Mapping

Source: uploaded PMAS Arid Agriculture University, Rawalpindi, CSC-301 Operating System Theory and Lab outline (8 pages). This map reflects the outline's subject matter; teaching-week labels are intentionally not used in the application navigation.

| Official outline area | Theory coverage | Practical / simulation coverage | Status |
|---|---|---|---|
| Introduction, functions, computer hardware, devices/controllers, interrupts, interrupt vector, I/O, polling, DMA, bootstrap | OS Foundations chapter | IPC and system model demonstrations; hardware/I/O explanatory chapter | Theory covered; not all hardware mechanisms are executable |
| Single/multiple processor, parallel and tightly coupled systems | OS Foundations chapter | Explanatory content | Theory covered |
| OS structure/operations, dual mode, timer, process and storage management | OS Structure chapter | Explanatory content | Theory covered |
| Process concept, PCB, states, schedulers, operations | Processes chapter | Scheduling visualizations and process concepts | Theory covered; process lifecycle is conceptual |
| IPC: message passing, shared memory, client-server | Processes chapter | IPC conceptual demonstration | Theory + demonstration |
| Thread overview, models, threading issues, Solaris, Windows 2000, Linux, Java threads | Thread Management chapter | Threading explained; platform execution not performed in browser | Theory covered |
| Scheduling criteria, preemptive/non-preemptive, FCFS, SJF, priority, RR, multilevel queues and feedback | CPU Scheduling chapter | FCFS, non-preemptive SJF, non-preemptive priority, RR | Core listed algorithms implemented; multilevel policies remain theory-only |
| Critical section, Peterson, hardware solutions, semaphores, monitors, classical problems | Synchronization chapter | Dining philosophers conceptual demonstration | Theory + conceptual demonstration; semaphore/monitor code is not executed |
| Deadlocks, resource graphs, detection/recovery, prevention/avoidance, Banker, trajectories | Deadlock chapter | Banker safety algorithm | Banker implemented; graph/detection/recovery are theory content |
| Main memory, address binding, swapping, contiguous fixed/variable allocation, relocation/protection, fragmentation, paging, segmentation | Main Memory chapter | First Fit, Best Fit, Worst Fit contiguous allocation | Allocation simulator implemented; paging/segmentation are theory content |
| Virtual memory, demand paging, performance, page replacement, frame allocation, thrashing/detection | Virtual Memory chapter | FIFO, LRU, Optimal page replacement | Three classic replacement policies implemented; frame allocation and thrashing theory |
| File system structure/implementation, partition/mounting, allocation, free-space, efficiency/reliability/sharing | File Systems chapter | File allocation conceptual demonstration | Theory + conceptual demonstration |
| Secondary storage, disk I/O policies, buffered I/O, caching, spooling | Secondary Storage chapter | Explanatory content | Theory covered; disk-head scheduling not present in the supplied outline's week-by-week topic list |
| Lab Linux/CLI, C system calls, fork/getpid/getppid/wait/sleep, message queue/shared memory, POSIX/Java/Windows threads, pipes, semaphores, Dining Philosophers, bounded buffer, CPU scheduling, Banker, shell scripts, malloc/free/calloc/realloc, shared memory calls, files | Theory references integrated where relevant | Browser conceptual coverage; actual Linux C lab programs are not compiled or run in browser | Not a native Linux/C execution environment |

## Important implementation boundary
The browser simulators model algorithm behavior in JavaScript. They do not invoke Linux system calls, compile C/Java lab submissions, control real threads, allocate host process memory, mount file systems, or perform real disk I/O. The course outline lists these as lab activities; this project provides learning explanations and selected visual models rather than a secure online compiler or OS emulator.
