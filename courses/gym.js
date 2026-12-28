// Gym and strength. Small regular doses, film it, fix one thing at a time.
// File format is described in courses/README.md.
(window.COURSES=window.COURSES||[]).push((()=>{
const VID=["Video feedback with key pictures, 35 young lifters (PMC)","https://pmc.ncbi.nlm.nih.gov/articles/PMC8002335/"];
const GMB=["GMB: Muscle-up progression","https://gmb.io/muscle-up/"];
const U=[
 {t:"Film and fix",g:"Record a set, compare it, change one thing.",L:[
  {t:"Film it, then compare",s:[VID],c:[
   {h:"Video works best with cues",b:["In a small study, filming helped lifters for longer only when it came with key pictures and short cues.","So: film, compare to a reference picture, pick one cue."],q:[["Why only one?","One fix is easy to remember during the next set."]]}
  ],Q:[
   {q:"You filmed a squat. Next?",o:["Compare to a reference and pick one cue","Watch it and move on","Fix everything at once"],a:0,w:"Video plus key pictures and one cue is what helped."}
  ]},
  {t:"Do it: film four sets",s:[VID],do:{x:["Film one set each: squat, hinge (like a deadlift), pull-up, planche lean","Side view, whole body in frame","Compare each to a reference","Write one cue for each"],ok:"Filmed all four",safe:"Use a weight you can control. Stop planche work if a wrist or elbow hurts."}}
 ]},
 {t:"The big lifts",g:"Squat, hinge, press and pull with form pictures.",L:[]},
 {t:"Programming with little time",g:"Push one goal, maintain the rest.",L:[]},
 {t:"Pull-up to muscle-up",g:"Pull, transition, press.",L:[
  {t:"Muscle-up: where are you stuck?",open:1,s:[GMB],c:[
   {h:"Three phases",b:["Pull, transition, press. The transition is where most people stall."],q:[["Do bands help?","GMB says bands give not much help in the transition, where you need it most."]]}
  ],Q:[
   {k:"order",q:"Put GMB’s progression in order",o:["False grip","Baby muscle-up","Transition work","Jump muscle-up","Low muscle-up","Full muscle-up"],w:"From GMB’s muscle-up guide."},
   {q:"You pull high but stall at the rings. Work on…",o:["Transition drills","More pull-ups","Dips only"],a:0,w:"Repeat just the transition until it’s comfortable."}
  ]},
  {t:"Do it: three baby muscle-ups",open:1,s:[GMB],do:{x:["Set rings low, feet on the ground","False grip","Pull until your shoulders pass your hands, elbows in","Do 3, film them"],ok:"Did 3",safe:"Stop if a shoulder or elbow hurts."}}
 ]},
 {t:"Planche and wrists",g:"Leans, tucks and wrist prep.",L:[]},
 {t:"Mobility that stays",g:"Earn a range, then keep it with less work.",L:[]},
 {t:"Run faster",g:"Speed on little time, and how lifting helps.",L:[]},
 {t:"Pain and recovery",g:"When to push, when to rest.",L:[]}
];
return {id:"gym",short:"Gym",icon:"dumbbell",title:"Gym and strength",blurb:"Film and fix, big lifts, skills and running.",color:"#56616e",modules:U,counts:[2,5,4,4,4,4,4,4]};
})());
