// Medical and first aid. Outline only so far: every module is "being written". Not a replacement for a hands-on certified course.
// File format is described in courses/README.md.
(window.COURSES=window.COURSES||[]).push((()=>{
const U=[
 {t:"Check and call",g:"Scene safety, checking a person, when and how to call 911.",L:[]},
 {t:"CPR and choking",g:"Hands-only CPR, AEDs and the Heimlich maneuver.",L:[]},
 {t:"Bleeding and wounds",g:"Pressure, tourniquets, cleaning and dressing wounds.",L:[]},
 {t:"Burns, breaks and sprains",g:"What to do and what not to do.",L:[]},
 {t:"Sudden illness",g:"Heart attack, stroke, allergic reactions, seizures, heat and cold.",L:[]},
 {t:"How the body works",g:"The basics behind the first aid: heart, lungs, blood and nerves.",L:[]}
];
return {id:"medical",icon:`<path d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5z" fill="currentColor"/>`,title:"Medical and first aid",blurb:"Know what to do when someone is hurt or sick.",color:"#9a4a45",modules:U,counts:[4,4,4,4,5,5]};
})());
