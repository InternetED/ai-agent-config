------------------------------ MODULE Release ------------------------------
(* validate.yml concurrency group + release.cjs. Push k carries version k.
   QueueAll = FALSE: 0.13.0, GitHub's default; a newer run replaces the pending one.
   QueueAll = TRUE:  the current `queue: max` (its 100-run limit is not modelled). *)
EXTENDS Naturals, Sequences, FiniteSets
CONSTANTS N, QueueAll, AllowFail
VARIABLES pushed, running, queue, published
vars == <<pushed, running, queue, published>>
Init == pushed = 0 /\ running = 0 /\ queue = <<>> /\ published = {}
Push == /\ pushed < N /\ pushed' = pushed + 1
        /\ IF running = 0 THEN running' = pushed' /\ UNCHANGED queue
           ELSE /\ queue' = (IF QueueAll THEN Append(queue, pushed') ELSE <<pushed'>>)
                /\ UNCHANGED running
        /\ UNCHANGED published
Finish == /\ running # 0
          /\ \/ published' = published \cup {running}
             \/ AllowFail /\ UNCHANGED published
          /\ IF queue = <<>> THEN running' = 0 /\ UNCHANGED queue
             ELSE running' = Head(queue) /\ queue' = Tail(queue)
          /\ UNCHANGED pushed
Quiet == pushed = N /\ running = 0
Next == Push \/ Finish \/ (Quiet /\ UNCHANGED vars)
Spec == Init /\ [][Next]_vars
EveryVersionReleased == Quiet /\ ~AllowFail => published = 1..N
=============================================================================
