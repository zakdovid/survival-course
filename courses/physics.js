// Physics: how things work. Starts from things you can see and works down to particles.
// File format is described in courses/README.md.
(window.COURSES=window.COURSES||[]).push((()=>{
const PREDICT=["Crouch et al.: Classroom demonstrations, learning tools or entertainment? (Harvard)","https://core.ac.uk/download/76218714.pdf"];
const U=[
 {t:"What it’s all made of",g:"A quick look at the tiny pieces, before starting from the big things.",L:[]},
 {t:"Simple machines and forces",g:"Levers, pulleys, valves and the forces behind them.",L:[
 ]},
 {t:"Energy and heat",g:"Energy, work, heat and why engines waste some of it.",L:[]},
 {t:"Electricity",g:"Current, voltage, circuits and motors.",L:[
  {t:"Is current used up?",open:1,s:[["PhET: Circuit Construction Kit (try it)","https://phet.colorado.edu/pt/simulations/circuit-construction-kit-dc-virtual-lab"],PREDICT],c:[
   {h:"Predict first",b:["A battery and two identical bulbs in one loop.","Guess before the answer appears. Students who predicted first remembered demos better than those who only watched."],q:[]}
  ],Q:[
   {q:"Which bulb is brighter?",o:["The same","The one nearer the battery","The second one"],a:0,w:"The same current flows through every part of one loop. Current isn’t used up; energy is."},
   {q:"Unscrew one bulb. The other…",o:["Goes out","Gets brighter","Stays the same"],a:0,w:"The loop is broken, so current stops everywhere at once."},
   {q:"Why does it all start at once?",o:["The wire is already full of electrons, pushed around like a bike chain","Electrons race from the battery at light speed","The bulb stores electricity"],a:0,w:"Every electron in the loop starts moving together. The bulbs turn their energy into light and heat."}
  ]}
 ]},
 {t:"Materials",g:"Why metals conduct, glass is clear, and things melt.",L:[]},
 {t:"Atoms",g:"How particles build atoms and why the periodic table looks the way it does.",L:[]},
 {t:"The smallest particles",g:"Quarks, electrons and the four forces: the payoff.",L:[]},
 {t:"Everyday machines and finding faults",g:"Fridges, microwaves, phones and cars, and how to find what broke.",L:[]}
];
// Optional tasks for outside the app: a side trip after their unit, and the Real life tab.
const REAL=[{id:"toilet-tank",was:"1-0",after:2,icon:"toilet",t:"Predict a flush, then watch it",m:"About 5 minutes",s:[PREDICT],x:["Lift the lid off the toilet tank","Find the float, and the flapper at the bottom","Predict: when you flush, which moves first?","Flush and watch","Say out loud why the water stops by itself"],ok:"you predicted first, then watched.",safe:"Only the tank lid. Put it down gently; it’s heavy and breaks easily."}];
return {id:"physics",short:"Physics",icon:"atom",title:"Physics: how things work",blurb:"From machines you know down to the smallest particles.",color:"#4d9bff", deep:"#2456c9",modules:U,real:REAL,counts:[1,4,5,5,4,4,4,6]};
})());
