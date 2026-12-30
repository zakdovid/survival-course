// Copy this file to courses/<your-course>.js, fill it in, and add
//   <script src="courses/<your-course>.js"></script>
// to index.html above app.js. Also add the file to CORE in sw.js so it works offline.
(window.COURSES=window.COURSES||[]).push((()=>{
const U=[
 {t:"Module title",g:"One line on what this module gets you.",L:[
  // A normal lesson: cards, then a quiz.
  {t:"Lesson title",
   s:[["Source name","https://example.com/source"]],          // shown up front as "This lesson is built on"
   c:[{h:"Card heading",b:["Paragraph one. <b>HTML</b> is allowed.","Paragraph two."],
       q:[["A likely follow-up question?","Its answer."]]}],
   Q:[{q:"Multiple choice question?",o:["Right answer","Wrong","Wrong"],a:0,w:"Why it's right."},
      {q:"True or false: ...",o:["True","False"],a:0,w:"Why."},
      {k:"order",q:"Put these in order",o:["First","Second","Third"],w:"Why this order."}]},
  // A scenario: choose-your-path. ok:1 good, 0 okay, -1 bad. A node with end:1 finishes it.
  {t:"Scenario: title",s:[["Source name","https://example.com"]],sc:{start:"a",intro:"Set the scene.",N:{
   a:{x:"What happens first?",c:[{t:"Good choice",to:"b",ok:1,w:"Why."},{t:"Bad choice",to:"b",ok:-1,w:"Why."}]},
   b:{x:"How it ends.",end:1}}}}
 ]},
 {t:"A module still being written",g:"Shows as locked until it has lessons.",L:[]}
];
// Optional pictures: an SVG string keyed by the exact card heading.
const PICS={"Card heading":`<svg viewBox="0 0 360 180"><rect width="360" height="180" fill="#eee"/></svg>`};
return {id:"my-course",          // unique, never change it once you've started (progress is saved under it)
        title:"My course", blurb:"One line for the home screen.", color:"#58cc02", deep:"#317a00",
        modules:U, counts:[1,5],   // optional: planned lessons per module, to show "N more being written"
        // Optional tasks for outside the app: a side trip after their unit, and the Real life tab.
        real:[{id:"my-task",after:1,icon:"list-checks",t:"Task name",m:"About 5 minutes",s:[["Source name","https://example.com"]],x:["Step one","Step two"],ok:"you can do it without looking.",safe:"Optional safety note"}],
        pics:PICS,                 // optional
        videos:[{id:"v1",t:"Video title",s:"Channel · YouTube",u:"https://youtube.com/..."}]}; // optional
})());
