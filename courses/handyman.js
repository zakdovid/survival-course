// Handyman: find what's wrong at home, fix it if it's a job for you, and know when it isn't.
// Lessons are `open`, so any can be done in any order; the first unfinished one is the suggested next. File format is described in courses/README.md.
(window.COURSES=window.COURSES||[]).push((()=>{
const HSW=["HowStuffWorks: How toilets work","https://home.howstuffworks.com/toilet.htm/printable"];
const TOH=["This Old House: Why do circuit breakers trip?","https://www.thisoldhouse.com/electrical/why-do-circuit-breakers-trip"];
const FH=["Family Handyman: How to reset a circuit breaker","https://www.familyhandyman.com/electrical/how-to-reset-a-circuit-breaker"];
const UW=["University of Washington: Resetting circuit breakers (PDF)","https://ehs.washington.edu/system/files/resources/resetting-circuit-breakers.pdf"];
const U=[
 {t:"Toilets, sinks and drains",g:"Find out why it runs, clogs or drips, and stop a flood.",L:[
  {t:"Flush a toilet and see inside it",s:[HSW],
   ask:[["Why does the bowl empty?","A rush of water from the tank fills the bent pipe behind the bowl, and that sucks the rest down the drain."],["Do all toilets have a flapper?","No. Some have a tall plastic tower that lifts instead. It does the same job: it opens the hole in the bottom of the tank."],["Is the water in the tank dirty?","No. It comes from the same pipe as your sink. It only gets dirty in the bowl."]],
   p:[
   {nw:"scene",id:"toilet-flush"},{nw:"scene",id:"toilet-parts"},{nw:"scene",id:"toilet-slow"},{nw:"scene",id:"toilet-lift"},
   {tag:"Now use it",sit:"You press the handle. It’s loose, and nothing happens. The tank is full.",q:"What do you check first?",o:["The chain","The float","The overflow tube"],a:0,
    f:["","The float only decides when to stop filling, and the tank is already full.","The tube only catches extra water."],w:"If the chain came off, the handle has nothing to pull."},
   {k:"order",q:"Put one flush in order",o:["The handle pulls the chain","The flapper lifts","The water drops into the bowl","The flapper falls shut","The float rises and the water stops"],w:"Every flush goes this way, so a broken one tells you where to look."},
   {tag:"Now use it",sit:"The water in the tank keeps rising and won’t stop, but your floor stays dry.",q:"Where is the extra water going?",o:["Down the overflow tube","Under the flapper","Back up the chain"],a:0,
    f:["","The flapper sits at the bottom, under the water. Extra water leaves from the top.","The chain only moves the flapper."],w:"The open tube catches it and sends it to the bowl."}
  ]}],
  plan:["Why a toilet keeps running","It’s overflowing: stop the water","Video: replacing a flapper","Weak flush or clog?","Practice: what do you check first?","Slow sink or shower drain","Dripping tap","Swap a showerhead","A pipe froze","Scenario: water on the floor at 9 pm","Unit review"]},
 {t:"Fridge and appliances",g:"Check a dead machine in the right order, safely.",L:[],
  plan:["The fridge isn’t cold","Before you reach inside: cut the power","The dishwasher won’t drain","The washer won’t drain","The disposal hums","Practice: the machines side by side","You smell gas","Practice: what do you do first?"]},
 {t:"Walls and hanging things",g:"Pick what will hold the thing you’re hanging.",L:[],
  plan:["What’s behind the wall","Which holder?","Use a drill","Hang shelves, curtain rods and blinds","Mount a TV","Patch a hole","Replace old caulk","Paint a room without the mess","Practice: pick the holder"]},
 {t:"Doors and furniture",g:"Stop a squeak, a wobble or a sticking door.",L:[],
  plan:["Squeaks and loose screws","A door that sticks","Put furniture together so it doesn’t wobble","Locked out, or a stuck key","Practice: what do you try first?"]},
 {t:"Electrical basics",g:"Work out why the lights went, and know when to stop.",L:[
  {t:"Why a breaker trips",open:1,s:[TOH,FH,UW],safe:"Burning smell, sparks, a wet panel, or a breaker that won’t stay on: leave it alone and call an electrician.",
   ask:[["Where is my breaker box?","Often in a hallway, a closet, the kitchen or the basement. It’s a small metal door with rows of switches behind it."],["Can I put in a bigger breaker?","No. The breaker is matched to the wire. A bigger one would let the wire get too hot before it switches off."],["What else trips a breaker?","Two bare wires touching, or power leaking into water or metal. Those trip it right away, even with little plugged in."]],
   p:[
   {nw:"scene",id:"breaker"},
   {q:"What does a breaker do?",o:["Switches off before the wire gets too hot","Makes the lights brighter","Saves money on the electric bill"],a:0,f:["","You saw it turn the lights off.","It has nothing to do with the bill."],w:"When it trips, it’s protecting you."},
   {tag:"Now use it",sit:"The heater and the hair dryer are both on. Half the room goes dark.",q:"What do you do about it?",o:["Turn one off, then reset the breaker","Keep switching the breaker back on","Buy new light bulbs"],a:0,
    f:["","It would trip again. The wire still has too much on it.","The bulbs are fine. The breaker cut the power."],w:"Less power on the wire, so it stays on."},
   {st:{icon:"rotate-ccw",title:"How to reset one",x:[
     {b:"You open the metal door. One switch isn’t lined up with the rest. It’s sitting <b>in the middle</b>."},
     {q:"You push it to ON and it flops back. What’s missing?",try:1,o:["Push it to OFF first","Push harder","Hold it there"],a:0,f:["That’s it.","Force doesn’t help. It has to be cleared first.","It won’t latch until it’s been switched off."]},
     {rc:["Reset it once",["Turn off what was plugged in","Stand to the side of the box","Push the switch all the way to OFF","Then push it to ON"]]},
     {pt:["Off, then on","A tripped breaker only latches after you push it all the way to OFF."]},
     {q:"You reset it with everything unplugged, and it trips again right away. What now?",o:["Leave it off and call an electrician","Reset it until it holds","Plug things back in and try again"],a:0,f:["","Resetting it over and over can start a fire.","If it trips with nothing plugged in, your things aren’t the problem."],w:"Nothing was using power, so the trouble is in the wiring."}]}}
  ]}],
  plan:["A dead outlet or lamp","Practice: reset it, unplug it, or call?","Signs that mean stop","A smoke alarm that keeps chirping","Scenario: dinner is in the oven","Unit review"]},
 {t:"Heat, cooling and air",g:"Keep it running and notice trouble early.",L:[],
  plan:["Filters","A cold or banging radiator","Where drafts come in","No hot water","Practice"]},
 {t:"Signs of trouble",g:"Tell what a stain, a smell or a noise means, and how fast to act.",L:[],
  plan:["A water stain on the ceiling","Mold","Mice and roaches","Practice: now, this week, or just watch it?"]},
 {t:"Car trouble",g:"Handle a flat, a dead battery and the small checks.",L:[],
  plan:["Change a flat tire","Jump a dead battery","Check tire pressure and oil","Swap wiper blades","Practice: fix it here, or call for help?"]}
];
// Optional tasks for outside the app: a side trip after their unit, and the Real life tab.
const REAL=[
 {id:"open-tank",after:1,icon:"toilet",t:"Open your toilet tank and name the parts",m:"About 5 minutes",s:[HSW],x:["Lift the lid off the tank and lay it down flat","Find the flapper, the chain, the float and the overflow tube","Flush, and watch them move in order"],ok:"you can point to all four without looking them up.",safe:"The lid is heavy and breaks easily, so use both hands. Some tanks have a tower instead of a flapper."},
 {id:"find-breakers",after:5,icon:"zap",t:"Find your breaker box and read the labels",m:"About 10 minutes",s:[FH],x:["Find the small metal door with rows of switches","Read the labels. Which one is your kitchen?","Look at how the switches line up when nothing has tripped"],ok:"you could find the right switch in the dark with a flashlight.",safe:"Open the little door only. Never take off the metal cover behind it."}];
return {id:"handyman",short:"Handyman",icon:"wrench",title:"Handyman",blurb:"Find what broke, fix it, and know when to call.",color:"#ff9f1c", deep:"#b34700",any:1,modules:U,real:REAL};
})());
