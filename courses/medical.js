// Medical and first aid. The app keeps recognition, order and decisions fresh; skills come from a hands-on class.
// Steps are written only from official pages that were read in full. File format: courses/README.md.
(window.COURSES=window.COURSES||[]).push((()=>{
const CPR=["American Heart Association: How to perform CPR","https://www.heart.org/-/media/Files/Nation-of-Lifesavers/How-to-Perform-CPR-Infographic.pdf?sc_lang=en"];
const CHOKE=["American Heart Association: 2025 guideline changes, choking (FBAO)","https://www.heart.org/-/media/F31E1C32A55F4303B4904ACD2023D3B3.pdf"];
const TQ=["Tourniquet training trial, 465 stadium staff (PMC)","https://pmc.ncbi.nlm.nih.gov/articles/PMC6583882"];
const U=[
 {t:"Start with a class",g:"Hands-on practice first; this app keeps it fresh.",L:[
 ]},
 {t:"CPR and AED",g:"Recognize cardiac arrest and keep blood moving.",L:[
  {t:"Hands-only CPR",s:[CPR],c:[
   {h:"Five steps",b:["1 Scene safe? 2 Check if they respond. 3 Call 911.","4 Push hard and fast in the center of the chest, 100 to 120 a minute. 5 Use an AED as soon as one arrives."],q:[["Why so fast?","That rate is what the AHA recommends to keep blood moving to the brain."]]}
  ],Q:[
   {k:"order",q:"Put the steps in order",o:["Make sure the scene is safe","Check if they respond","Call 911","Push hard and fast, center of chest","Use an AED"],w:"From the AHA’s steps."},
   {q:"How fast do you push?",o:["100 to 120 a minute","About 60 a minute","As fast as possible"],a:0,w:"100 to 120 compressions a minute."}
  ]}
 ]},
 {t:"Choking",g:"Back blows and thrusts, by age.",L:[
  {t:"Choking: the 2025 steps",s:[CHOKE,CPR],c:[
   {h:"Adults and children",b:["Severe choking: get 911 called (send someone if you can). Then 5 back blows, then 5 abdominal thrusts.","Repeat until the object comes out or they stop responding."],q:[["What if they stop responding?","Then they need CPR: call 911 if no one has, and start the CPR steps."]]},
   {h:"Infants",b:["5 back blows, then 5 chest thrusts with the heel of one hand. Repeat.","No abdominal thrusts for infants."],q:[]}
  ],Q:[
   {k:"order",q:"Adult can’t breathe or speak. Order the steps",o:["Get 911 called","5 back blows","5 abdominal thrusts","Repeat"],w:"2025 AHA steps for severe choking in adults."},
   {q:"Infant choking. After 5 back blows…",o:["5 chest thrusts","5 abdominal thrusts","A finger sweep"],a:0,w:"Infants get chest thrusts, not abdominal thrusts."},
   {q:"True or false: the 2025 adult steps start with back blows.",o:["True","False"],a:0,w:"5 back blows, then 5 abdominal thrusts."}
  ]}
 ]},
 {t:"Severe bleeding",g:"Pressure and tourniquets.",L:[]},
 {t:"Heart attack, stroke and severe allergy",g:"Spot them fast and get help.",L:[]},
 {t:"Opioid overdose and naloxone",g:"Recognize it and use naloxone.",L:[]},
 {t:"Burns, breaks and sprains",g:"What to do and what not to do.",L:[]},
 {t:"Heat and cold",g:"Heat illness, hypothermia and frostbite.",L:[]}
];
// Optional tasks for outside the app: a side trip after their unit, and the Real life tab. Unit 1 has no lessons, so its task is open from the start.
const REAL=[{id:"book-class",was:"0-0",after:1,icon:"heart-pulse",t:"Book a first aid class",m:"About 10 minutes",s:[TQ,["AHA: Resuscitation education science (2025)","https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/resuscitation-education-science"]],x:["Find a CPR, AED and first aid class near you","Pick one where you practice on a manikin","Book it"],ok:"it’s in your calendar.",safe:"In one trial, 88% did a tourniquet right after a one-hour class, against 20% with flashcards."}];
return {id:"medical",short:"Medical",icon:"heart-pulse",title:"Medical and first aid",blurb:"Know what to do when someone is hurt or sick.",color:"#ff4b6b", deep:"#c2255c",modules:U,real:REAL,counts:[0,3,3,4,5,3,4,4]};
})());
