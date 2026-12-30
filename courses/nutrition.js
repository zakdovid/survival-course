// Nutrition. Learn it from your own plate: notice, guess, check.
// File format is described in courses/README.md.
(window.COURSES=window.COURSES||[]).push((()=>{
const DG=["AAFP summary: Dietary Guidelines for Americans 2025–2030","https://www.aafp.org/pubs/afp/issues/2026/0700/practice-guidelines-dietary-guidelines.html"];
const U=[
 {t:"Plates, portions and labels",g:"Read a label, guess a portion, check it.",L:[
  {t:"One tub or two?",s:[DG],c:[
   {h:"Servings per container",b:["A label’s numbers are per serving, not per package.","The 2025–2030 guidelines: when you have added sugar, keep it to 10 g or less per meal."],q:[["Does fruit sugar count?","No. Sugar naturally in fruit and milk isn’t added sugar."]]}
  ],Q:[
   {q:"Yogurt: 2 servings per tub, 8 g added sugar each. You eat the tub. Added sugar?",o:["16 g","8 g","12 g"],a:0,w:"2 × 8 = 16 g, over the 10 g per meal guideline."},
   {q:"Better swap?",o:["Plain yogurt with fruit","Half the tub of the same yogurt","A sweetened drink"],a:0,w:"Fruit sugar doesn’t count as added sugar."}
  ]}
 ]},
 {t:"Cook and plan",g:"One simple meal a week, then a plan.",L:[]},
 {t:"Myths and evidence",g:"Judge diet claims, including where experts disagree.",L:[]},
 {t:"Energy and calories",g:"What a calorie is and how weight changes.",L:[]},
 {t:"Macronutrients",g:"Protein, carbs and fat.",L:[]},
 {t:"Vitamins, minerals and water",g:"Micronutrients and hydration.",L:[]},
 {t:"Eating for training",g:"Fueling workouts and recovery.",L:[]}
];
// Optional tasks for outside the app: a side trip after their unit, and the Real life tab.
const REAL=[{id:"measure-rice",was:"0-1",after:1,icon:"scale",t:"Guess a portion, then measure it",m:"About 5 minutes",s:[["Portion-size training study, 76 people (PMC)","https://pmc.ncbi.nlm.nih.gov/articles/PMC1894914"]],x:["Pour your usual amount of rice or pasta","Guess how many cups it is","Measure it","Note how far off you were"],ok:"you know how far off your guess was.",safe:"Skip food tracking if you have any history of disordered eating, and stop if it brings guilt."}];
return {id:"nutrition",short:"Nutrition",icon:"apple",title:"Nutrition",blurb:"What food does in your body and how to eat for your goals.",color:"#7ac70c", deep:"#4a7a05",modules:U,real:REAL,counts:[1,4,4,4,5,4,5]};
})());
