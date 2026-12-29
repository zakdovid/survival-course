// Gym: shared pieces for the lift lessons in gym-push.js, gym-pull.js, gym-legs.js, gym-core.js and gym-more.js.
// Short builders for the page format described in courses/README.md, so the lesson files read like the lessons.
(()=>{
const G=window.GYM=window.GYM||{};
G.kit={
 idea:(icon,title,...x)=>({st:{icon,title,x}}),          // one idea page
 b:(b,pic)=>pic?{b,pic}:{b},                              // a line of text, with an optional pinned picture
 guess:(q,o,a,f)=>({q,o,a,try:1,f}),                    // a question that isn't scored
 rc:(t,...steps)=>({rc:[t,steps]}),                       // a short list
 pt:(n,m)=>({pt:[n,m]}),                                  // the idea's name
 quiz:(q,o,a,f,w)=>({q,o,a,f,w}),                      // a scored question (inside an idea, or a page by itself)
 sort:(q,bins,o,w)=>({k:"sort",q,bins,o,w}),
 say:(q,...o)=>({k:"say",q,o}),
 body:(body,main,help)=>({body,main,...(help?{help}:{})}),// muscles: 1 main, 2 helper
 bars:(t,...bars)=>({t,bars})
};
// sources used in more than one file
G.src={
 ACSM:["ACSM 2026 strength training guidelines","https://acsm.org/resistance-training-guidelines-update-2026/"],
 PULLUP:["How to: pull-up (StrongLifts)","https://stronglifts.com/pullup/"],
 ROWS:["Three rows and the spine, 7 men","https://pubmed.ncbi.nlm.nih.gov/19197209/"],
 BICEPS:["Are rows and pulldowns enough for biceps? (StrengthLog)","https://www.strengthlog.com/are-rows-and-lat-pulldowns-enough-for-great-biceps-growth/"],
 HIPSQUAT:["Hip thrust or squat, 9 weeks","https://pmc.ncbi.nlm.nih.gov/articles/PMC10349977/"],
 METS:["Energy cost of exercise (2024 Compendium)","https://pacompendium.com/conditioning-exercise"],
 ROM:["Lifting or stretching for flexibility, 55 studies","https://pmc.ncbi.nlm.nih.gov/articles/PMC9935664"]
};
})();
