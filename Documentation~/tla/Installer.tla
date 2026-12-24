----------------------------- MODULE Installer -----------------------------
(* Scripts/sync.mjs install(), reduced to one Skill, one MCP name and one
   destination root. "partial" = content without the owner marker;
   "incomplete" = marker present, content not (fully) copied or removed.
   Fixed = FALSE is the 0.13.0 code. Fixed = TRUE is the current code:
     - write state.json (previous \cup current) before the first mutation
     - write the owner marker before the content, remove it after the content
     - claim an MCP entry only if its content is one we recorded
     - re-read .claude.json just before replacing it by temp file + rename
       (modelled as atomic; a real file still has a very small race window) *)
EXTENDS TLC
CONSTANTS Fixed, AllowCrash, AllowNoPrune
VARIABLES pc,
          catS, catM,    \* the package catalog contains the Skill / MCP
          dest,          \* absent | partial | incomplete | managed | foreign
          claude,        \* none | ours | foreign | torn   (.claude.json)
          stS, stM,      \* names recorded in state.json
          prune, prevS, prevM,
          dirty,         \* Claude Code wrote .claude.json after our snapshot
          lost           \* such a write was overwritten
vars == <<pc, catS, catM, dest, claude, stS, stM, prune, prevS, prevM, dirty, lost>>

Init == /\ pc = "idle" /\ catS \in BOOLEAN /\ catM \in BOOLEAN
        /\ dest = "absent" /\ claude = "none" /\ stS = FALSE /\ stM = FALSE
        /\ prune = TRUE /\ prevS = FALSE /\ prevM = FALSE
        /\ dirty = FALSE /\ lost = FALSE

(* ---- environment, between installs ---- *)
NewCatalog == /\ pc = "idle" /\ catS' \in BOOLEAN /\ catM' \in BOOLEAN
              /\ UNCHANGED <<pc, dest, claude, stS, stM, prune, prevS, prevM, dirty, lost>>
UserAddsSkill == /\ pc = "idle" /\ dest = "absent" /\ dest' = "foreign"
                 /\ UNCHANGED <<pc, catS, catM, claude, stS, stM, prune, prevS, prevM, dirty, lost>>
UserRemovesMcp == /\ pc = "idle" /\ claude = "ours" /\ claude' = "none"
                  /\ UNCHANGED <<pc, catS, catM, dest, stS, stM, prune, prevS, prevM, dirty, lost>>
UserAddsMcp == /\ pc = "idle" /\ claude = "none" /\ claude' = "foreign"
               /\ UNCHANGED <<pc, catS, catM, dest, stS, stM, prune, prevS, prevM, dirty, lost>>
(* ---- environment, during an install ---- *)
ClaudeCodeWrites == /\ pc # "idle" /\ claude # "torn" /\ dirty' = TRUE
                    /\ UNCHANGED <<pc, catS, catM, dest, claude, stS, stM, prune, prevS, prevM, lost>>
Crash == /\ AllowCrash /\ pc # "idle" /\ pc' = "idle"
         /\ UNCHANGED <<catS, catM, dest, claude, stS, stM, prune, prevS, prevM, dirty, lost>>

(* ---- installer; a disabled Start is a validation error (no --force) ---- *)
MayClaimMcp == IF Fixed THEN claude \in {"none", "ours"}
                        ELSE claude = "none" \/ stM
Start == /\ pc = "idle" /\ claude # "torn"
         /\ catS => dest \in {"absent", "managed", "incomplete"}
         /\ catM => MayClaimMcp
         /\ prune' \in (IF AllowNoPrune THEN BOOLEAN ELSE {TRUE})
         /\ prevS' = stS /\ prevM' = stM /\ dirty' = FALSE
         /\ stS' = (stS \/ (Fixed /\ catS)) /\ stM' = (stM \/ (Fixed /\ catM))
         /\ pc' = "skill" /\ UNCHANGED <<catS, catM, dest, claude, lost>>

Marked == dest \in {"managed", "incomplete"}
Skill == /\ pc = "skill"
         /\ \/ /\ catS                              \* installSkill: rm + cp
               /\ dest' = (IF Fixed THEN "incomplete" ELSE "partial") /\ pc' = "mark"
            \/ /\ ~catS /\ prune /\ prevS /\ Marked      \* pruneSkills
               /\ dest' = (IF Fixed THEN "incomplete" ELSE "partial") /\ pc' = "pruned"
            \/ /\ ~catS /\ ~(prune /\ prevS /\ Marked)
               /\ pc' = "claude" /\ UNCHANGED dest
         /\ UNCHANGED <<catS, catM, claude, stS, stM, prune, prevS, prevM, dirty, lost>>
SkillEnd == /\ pc \in {"mark", "pruned"}
            /\ dest' = (IF pc = "mark" THEN "managed" ELSE "absent") /\ pc' = "claude"
            /\ UNCHANGED <<catS, catM, claude, stS, stM, prune, prevS, prevM, dirty, lost>>

NextClaude == IF catM THEN "ours"
              ELSE IF prune /\ prevM /\ (Fixed => claude = "ours") THEN "none"
              ELSE claude
Claude == /\ pc = "claude"
          /\ IF NextClaude = claude THEN pc' = "state" /\ UNCHANGED <<claude, lost>>
             ELSE IF Fixed THEN pc' = "state" /\ claude' = NextClaude /\ UNCHANGED lost
             ELSE pc' = "claudeEnd" /\ claude' = "torn" /\ lost' = (lost \/ dirty)
          /\ UNCHANGED <<catS, catM, dest, stS, stM, prune, prevS, prevM, dirty>>
ClaudeEnd == /\ pc = "claudeEnd" /\ claude' = (IF catM THEN "ours" ELSE "none")
             /\ pc' = "state"
             /\ UNCHANGED <<catS, catM, dest, stS, stM, prune, prevS, prevM, dirty, lost>>

State == /\ pc = "state" /\ pc' = "idle"
         /\ stS' = (catS \/ (Fixed /\ ~prune /\ prevS))
         /\ stM' = (catM \/ (Fixed /\ ~prune /\ prevM))
         /\ UNCHANGED <<catS, catM, dest, claude, prune, prevS, prevM, dirty, lost>>

Next == \/ NewCatalog \/ UserAddsSkill \/ UserRemovesMcp \/ UserAddsMcp
        \/ ClaudeCodeWrites \/ Crash
        \/ Start \/ Skill \/ SkillEnd \/ Claude \/ ClaudeEnd \/ State
Spec == Init /\ [][Next]_vars

TypeOK == /\ pc \in {"idle","skill","mark","pruned","claude","claudeEnd","state"}
          /\ dest \in {"absent","partial","incomplete","managed","foreign"}
          /\ claude \in {"none","ours","foreign","torn"}
Idle == pc = "idle"
NoStuckSkill      == Idle => dest # "partial"
SkillTracked      == Idle /\ Marked => stS
McpTracked        == Idle /\ claude = "ours" => stM
ClaudeParsable    == Idle => claude # "torn"
NoLostUpdate      == ~lost
UserEntriesKept   == [][/\ (claude = "foreign" => claude' = "foreign")
                        /\ (dest = "foreign" => dest' = "foreign")]_vars
=============================================================================
