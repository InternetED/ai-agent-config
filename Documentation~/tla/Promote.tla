------------------------------ MODULE Promote ------------------------------
(* promoteStagedFiles() and its callers' finally block in
   Scripts/sync-upstreams.mjs. Any rename/rm may fail, at most MaxFail times.
   Fixed = FALSE is the 0.13.0 code. Fixed = TRUE is the current code: rollback continues past a failure and includes the current
   path; the staging directory is kept if any rollback step failed. *)
EXTENDS Naturals
CONSTANTS N, MaxFail, Fixed, AllowCrash
VARIABLES pc, i, live, backup, stage, fails, rbFailed
vars == <<pc, i, live, backup, stage, fails, rbFailed>>
Paths == 1..N
Init == /\ pc = "moveLive" /\ i = 1 /\ live = [p \in Paths |-> "old"]
        /\ backup = [p \in Paths |-> FALSE] /\ stage = TRUE /\ fails = 0 /\ rbFailed = FALSE
Fail == fails < MaxFail /\ fails' = fails + 1

MoveLive ==
  /\ pc = "moveLive"
  /\ \/ /\ live' = [live EXCEPT ![i] = "gone"] /\ backup' = [backup EXCEPT ![i] = TRUE]
        /\ pc' = "moveStaged" /\ UNCHANGED <<i, fails>>
     \/ /\ Fail /\ pc' = "rollback" /\ i' = i - 1 /\ UNCHANGED <<live, backup>>
  /\ UNCHANGED <<stage, rbFailed>>
MoveStaged ==
  /\ pc = "moveStaged"
  /\ \/ /\ live' = [live EXCEPT ![i] = "new"] /\ UNCHANGED fails
        /\ IF i = N THEN pc' = "finally" /\ i' = i ELSE pc' = "moveLive" /\ i' = i + 1
     \/ /\ Fail /\ pc' = "restore" /\ UNCHANGED <<i, live>>
  /\ UNCHANGED <<backup, stage, rbFailed>>
(* inner catch: put the current path back; it is not yet in `promoted` *)
Restore ==
  /\ pc = "restore" /\ pc' = "rollback" /\ i' = i - 1
  /\ \/ /\ live' = [live EXCEPT ![i] = "old"] /\ backup' = [backup EXCEPT ![i] = FALSE]
        /\ UNCHANGED <<fails, rbFailed>>
     \/ Fail /\ rbFailed' = TRUE /\ UNCHANGED <<live, backup>>
  /\ UNCHANGED stage
(* outer catch: rm live, rename backup -> live, in reverse order *)
Rollback ==
  /\ pc = "rollback"
  /\ IF i = 0 THEN pc' = "finally" /\ UNCHANGED <<i, live, backup, fails, rbFailed>>
     ELSE \/ /\ live' = [live EXCEPT ![i] = "old"] /\ backup' = [backup EXCEPT ![i] = FALSE]
             /\ i' = i - 1 /\ UNCHANGED <<pc, fails, rbFailed>>
          \/ /\ Fail /\ rbFailed' = TRUE /\ live' = [live EXCEPT ![i] = "gone"]
             /\ IF Fixed THEN i' = i - 1 /\ pc' = pc ELSE i' = i /\ pc' = "finally"
             /\ UNCHANGED backup
  /\ UNCHANGED stage
Finally ==
  /\ pc = "finally" /\ pc' = "done"
  /\ IF Fixed /\ rbFailed THEN UNCHANGED <<stage, backup>>
     ELSE stage' = FALSE /\ backup' = [p \in Paths |-> FALSE]
  /\ UNCHANGED <<i, live, fails, rbFailed>>
Crash == /\ AllowCrash /\ pc \notin {"done", "crashed"} /\ pc' = "crashed"
         /\ UNCHANGED <<i, live, backup, stage, fails, rbFailed>>
Done == pc \in {"done", "crashed"} /\ UNCHANGED vars
Next == MoveLive \/ MoveStaged \/ Restore \/ Rollback \/ Finally \/ Crash \/ Done
Spec == Init /\ [][Next]_vars

NoDataLoss == \A p \in Paths : live[p] = "gone" => backup[p]
AllOrNothing == pc = "done" =>
  \/ \A p \in Paths : live[p] = "old"
  \/ \A p \in Paths : live[p] = "new"
  \/ stage            \* incomplete, but the backups were kept
=============================================================================
