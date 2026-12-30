// Gym: one lesson per lift. What it works, how to do it, what it overlaps with, and whether it earns its place.
// This file has the course, the first module and the first six Push lessons. The rest are in gym-push, gym-pull, gym-legs, gym-core and gym-more.js.
// Lessons use pages (`p`), described in courses/README.md. Weights are in pounds, converted from the studies' kilograms.
// "Verdict" pages are our judgment, drawn from the facts on the page.
(window.COURSES=window.COURSES||[]).push((()=>{
const ACSM=["ACSM 2026 strength training guidelines","https://acsm.org/resistance-training-guidelines-update-2026/"];
const SETS=["Weekly sets and muscle growth, 15 studies (Schoenfeld)","https://lookgreatnaked.com/blog/how-many-sets-do-you-need-to-perform-to-maximize-muscle-gains"];
const DOSE=["Sets and training days, 67 studies (2024 preprint)","https://sportrxiv.org/index.php/server/preprint/view/460"];
const FREQ=["How often to train a muscle, review","https://ro.ecu.edu.au/ecuworkspost2013/5665"];
const LOAD=["Heavy or light weights, 28 studies","https://pmc.ncbi.nlm.nih.gov/articles/PMC8126497/"];
const FAIL=["How close to failure, 55 studies","https://www.eurekalert.org/news-releases/1053119"];
const RR=["Bodyweight Fitness Recommended Routine","https://redditbwf.github.io/wiki/recommended_routine.html"];
const EMG=["What muscle sensors can and can’t tell you","https://pmc.ncbi.nlm.nih.gov/articles/PMC5758546"];
const FLYEMG=["Bench press and flyes, muscle signals in 17 men","https://pmc.ncbi.nlm.nih.gov/articles/PMC7675616"];
const FLYGROW=["Dumbbell press or fly, 10 weeks of growth (2026)","https://globalresearchspace.com/space?star=W7235065624"];
const INCGROW=["Flat, incline or both, 8 weeks","https://pmc.ncbi.nlm.nih.gov/articles/PMC7449336"];
const ANGLE=["Five bench angles compared","https://pmc.ncbi.nlm.nih.gov/articles/PMC7579505/"];
const SBS=["How to: bench press guide (Stronger By Science)","https://www.strongerbyscience.com/how-to-bench/"];
const GRIP=["Grip width in 12 competitive lifters","https://pmc.ncbi.nlm.nih.gov/articles/PMC5504579"];
const SHOULDER=["Bench technique and shoulder load, computer model","https://pmc.ncbi.nlm.nih.gov/articles/PMC11224528/"];
const TRI=["Bench press or triceps extensions, 10 weeks (StrengthLog summary)","https://www.strengthlog.com/bench-press-is-not-enough-for-maximal-triceps-growth/"];
const ALONE=["Benching without a spotter","https://www.artofmanliness.com/health-fitness/fitness/the-4-rules-of-bench-pressing-without-a-spotter/"];
const PUSHLOAD=["How much of your weight a push-up lifts","https://ojs.ub.uni-konstanz.de/cpa/article/view/4457/4146"];
const PUSHGROW=["Push-ups or bench press, 8 weeks","https://pmc.ncbi.nlm.nih.gov/articles/PMC5812864"];
const PUSHBAND=["Band push-ups or heavy bench, 5 weeks","https://pubmed.ncbi.nlm.nih.gov/24983847/"];
const PUSHHOW=["How to: push-up (NASM)","https://www.nasm.org/resource-center/exercise-library/push-up"];
const INCHOW=["How to: incline bench press (NASM)","https://www.nasm.org/resource-center/exercise-library/incline-barbell-bench-press"];
const DB1RM=["Barbell, Smith machine and dumbbells compared","https://read.qxmd.com/read/21225489/a-comparison-of-muscle-activity-and-1-rm-strength-of-three-chest-press-exercises-with-different-stability-requirements"];
const DBTRAIN=["10 weeks of dumbbell pressing","https://pmc.ncbi.nlm.nih.gov/articles/PMC7347144"];
const DBHOW=["How to: dumbbell chest press (ACE)","https://www.acefitness.org/resources/everyone/exercise-library/19/chest-press/"];
const DIPS=["Bench, bar and ring dips compared","https://pmc.ncbi.nlm.nih.gov/articles/PMC9603242/"];
const DIPHOW=["How to: dips (StrongLifts)","https://stronglifts.com/dips/"];
const FLYHOW=["How to: dumbbell fly","https://www.yahoo.com/lifestyle/why-dumbbell-chest-fly-must-060652798.html"];

const terms={
 "set":"A group of reps done without resting. 3 sets of 8 = 8 reps, rest, 8 reps, rest, 8 reps.",
 "failure":"The point where you can’t finish another rep, even trying your hardest.",
 "reps in reserve":"How many more reps you could have done when you stopped.",
 "triceps":"The muscle on the back of your upper arm. It straightens the elbow.",
 "front shoulder":"The front part of the shoulder muscle. It lifts your arm forward and up.",
 "one-rep max":"The heaviest weight you can lift once.",
 "retract":"Squeeze your shoulder blades back and together.",
 "lats":"The big, wide muscles on the sides of your back. They pull your arms down and back.",
 "quads":"The four muscles on the front of your thigh. They straighten your knee.",
 "hamstrings":"The muscles on the back of your thigh. They bend your knee and help straighten your hip.",
 "glutes":"The muscles of your backside. They straighten your hip.",
 "hip flexors":"The muscles at the front of your hip. They lift your leg.",
 "hinge":"Bending at your hips, with your back flat and your knees nearly still.",
 "brace":"Tightening your whole middle, as if someone is about to poke your stomach.",
 "overlap":"When two lifts train mostly the same muscles in the same way."
};
const PRESS={chest:1,"front-deltoids":2,triceps:2};
const press={body:PRESS,main:"Chest",help:"Front shoulders, triceps"};

// ---------- 1. Start here ----------
const sets={t:"Sets: how many, how often",open:1,s:[ACSM,SETS,DOSE,FREQ],
 ask:[["What counts as a hard set?","One where you stop with only a few reps left in you. Warm-ups and easy sets don’t count toward the number."],["Is 10 sets a minimum?","No. Fewer than 5 sets still grew muscle in the studies. About 10 is where you get most of the benefit."],["Can I do too many?","Probably, but the studies on this page didn’t find a clear limit. Each added set does less than the one before, and you still have to recover from it."]],
 p:[
 {st:{icon:"target",title:"Whose sets are they?",x:[
  {b:"In one week, someone does 4 sets of bench press, 4 sets of push-ups and 4 sets of rows."},
  {q:"How many sets did their chest get?",o:["4","8","12"],a:1,try:1,f:["Push-ups train the chest too.","Right. The bench press and the push-ups.","The rows went to the back, not the chest."]},
  {b:"Your chest doesn’t know what the exercise is called. It only feels the work.",pic:{body:{chest:1},main:"Chest: 8 sets"}},
  {b:"What about muscles that only help? Both presses use the [[triceps]]. A large analysis of 67 studies found that counting a helper’s set as <b>half</b> matched real growth best."},
  {pt:["Count hard sets per muscle, per week","Main muscle: 1 set. Helper: about half a set."]},
  {q:"In a week you do 6 sets of bench press, where triceps help, and 4 sets of triceps pushdowns. About how many sets did your triceps get?",o:["4","7","10"],a:1,f:["The bench press counts too, at half.","","That counts helping as full work."],w:"6 halves is 3, plus 4 = 7."}]}},
 {st:{icon:"trending-up",title:"Is four times the work four times the muscle?",x:[
  {b:"One person does 3 hard sets a week for a muscle. Another does 12."},
  {q:"How much more does the second person grow?",o:["About 4 times","Not quite twice","The same"],a:1,try:1,f:["It feels fair, but muscles don’t work like wages.","Yes. Much more work, and somewhat more muscle.","More sets do help. Just not evenly."]},
  {b:"Across 15 studies, muscles grew about this much. Going from under 5 sets to over 10 didn’t even double it.",pic:{t:"Average growth, by sets per week",bars:[["Under 5",5.4,"5.4%"],["5 to 9",6.6,"6.6%"],["10 or more",9.8,"9.8%","hi"]]}},
  {b:"So the first few sets do the most. Each one after adds a bit less. (Mostly beginners, mostly arms and thighs, and chance could explain part of the gap.)"},
  {pt:["Diminishing returns","About 10 hard sets a week per muscle is the current guideline for growth. The first ones matter most."]},
  {q:"You have time for 4 more sets this week. Your chest already has 12. Your hamstrings have 3. Where do the 4 sets do the most?",o:["Chest","Hamstrings","Same either way"],a:1,f:["Chest is already past the point where extra sets do a lot.","","The first few sets do far more than the thirteenth."],w:"Going from 3 to 7 beats going from 12 to 16."}]}},
 {k:"sort",q:"Does this [[set]] count for your chest?",bins:["Chest","Not chest"],o:[["Push-ups",0],["Lat pulldown",1],["Incline press",0],["Seated row",1],["Dips",0]],w:"Presses and dips push your arms forward, which is the chest’s job. Pulldowns and rows pull them back."},
 {st:{icon:"calendar-days",title:"One big day, or two?",x:[
  {b:"Two people each do 10 chest sets a week. One does all 10 on Monday. The other does 5 on Monday and 5 on Thursday."},
  {q:"Who grows more muscle?",o:["All on Monday","Split in two","About the same"],a:2,try:1,f:["It feels harder, but it isn’t clearly better.","A common belief, but with equal sets the difference is small.","Right. With equal sets, the split makes little difference to size."]},
  {b:"A review found that when the weekly sets match, how often you train barely changes growth. <b>Strength</b> is different: more days did help there."},
  {b:"So why do guidelines say at least twice a week? One practical reason: it’s hard to do 10 <i>good</i> sets for one muscle in one go. The last ones get sloppy."},
  {pt:["Days are a tool for fitting in good sets","Split a muscle’s sets when one day gets too crowded."]},
  {q:"You want 10 chest sets a week. On push day, you’re worn out after 6 good ones. What’s the best fix?",o:["Add 4 sets on another day","Push through 4 more tired sets","Use 10 different chest exercises"],a:0,f:["","Those 4 would be the weakest sets of your week.","Changing the name of the exercise doesn’t rest the muscle."],w:"Same total, better sets."}]}},
 {k:"say",q:"A friend says: “I do five chest exercises every Monday. Is that enough?” What would you ask them?",o:["How many hard sets that adds up to for the chest","That exercises don’t count, sets do","If Monday’s last sets are still good ones","If other muscles are being left with almost none"]}
 ]};

const effort={t:"How heavy, how hard",s:[LOAD,FAIL,ACSM,RR],
 ask:[["Should I ever go to failure?","You can, but you don’t have to. The 2026 guidelines found it didn’t reliably change results for healthy adults. It’s safer on machines and small lifts than on a heavy barbell."],["How do I guess reps in reserve?","Look at speed. When reps slow down even though you’re pushing hard, you’re close. Going all the way once in a while on a safe lift shows you what close feels like."],["Do light weights build strength too?","Yes, some. Heavy weights just did it better in the studies."]],
 p:[
 {st:{icon:"scale",title:"20 pounds or 60?",x:[
  {b:"Two people do the same lift until they can’t do another rep. One uses a heavy weight and gets 6 reps. The other uses a light one and gets 25."},
  {q:"Who builds more muscle?",o:["Heavy","Light","About the same"],a:2,try:1,f:["Heavy wins for strength, but not clearly for size.","Light works, but it isn’t clearly better.","Right, as long as both sets get truly hard."]},
  {b:"Across 28 studies where every set went to [[failure]], muscle size came out about the same with heavy, medium and light weights."},
  {b:"The usual explanation: a light set starts easy, using only part of the muscle. As that part tires, your body has to call in the rest. By the end, all of it is working."},
  {b:"<b>Strength</b> did depend on weight. Heavy and medium both beat light. Lifting heavy is partly a skill, and you get good at what you practice."},
  {pt:["Size comes from hard sets. Strength needs heavy ones.","Guideline for strength: around 80% of the most you can lift once, for 2 to 3 sets."]},
  {q:"You’re traveling for a month with only light dumbbells. If you still push every set hard, what is most likely to slip?",o:["Your muscle size","Your heaviest single lift","Both equally"],a:1,f:["Hard sets with light weights hold on to size well.","","Size and strength don’t depend on weight in the same way."],w:"Heavy strength is the part that needs heavy practice."}]}},
 {st:{icon:"battery-low",title:"Two sets of 10",x:[
  {b:"Two people lift the same weight and both stop at 10 reps. One could have done 11. The other could have done 18."},
  {q:"Did they do the same workout?",o:["Yes, same weight and reps","No"],a:1,try:1,f:["On paper, yes. Their muscles would disagree.","Right. One set was hard and the other was a warm-up."]},
  {b:"The first person had 1 rep left. The second had 8 left, so most of the muscle never had to work hard.",pic:{t:"Reps done, out of reps possible",bars:[["First person",10,"10 of 11","hi"],["Second person",5.6,"10 of 18","lo"]]}},
  {b:"Across 55 studies, sets that ended closer to [[failure]] grew more muscle. Strength gains were similar either way."},
  {pt:["Reps in reserve","How many more you could have done. The researchers’ advice: for size, stop with 0 to 5 left. For strength, go heavier and stop with 3 to 5 left."]},
  {q:"You finish 12 reps and stop. A friend dares you to keep going, and you get 9 more. What does that say about your 12?",o:["It was too easy to be a good growth set","It was a perfect growth set","You went past failure"],a:0,f:["","A good growth set leaves about 5 or fewer.","Past failure would mean you couldn’t do one more."],w:"9 left is a lot. Add weight or keep going."}]}},
 {k:"sort",q:"Is this set hard enough to build muscle?",bins:["Yes","Too easy"],o:[["12 reps, 1 left",0],["12 reps, 10 left",1],["25 light reps, 2 left",0],["5 heavy reps, 3 left",0],["Empty bar warm-up",1]],w:"Look at how many reps were left, not at how many were done."},
 {st:{icon:"trending-up",title:"Did you get weaker?",x:[
  {b:"For weeks you’ve lifted 100 pounds, adding reps: 6, then 7, then 10. Today you move up to 105 and only get 7."},
  {q:"What happened?",o:["You lost strength","You’re moving forward","The jump was too big"],a:1,try:1,f:["Fewer reps, but with more weight than ever before.","Right. Heavier weight, fewer reps, and the climb starts again.","Losing a few reps after adding weight is expected."]},
  {b:"Your body adapts to what you ask of it. If you ask for the same thing forever, it has no reason to change. So something has to go up."},
  {b:"One simple way: pick a range, like 6 to 10. Add reps until every set hits 10. Then add a little weight, drop back down, and climb again.",pic:{t:"Reps each week",bars:[["100 lb",6,"6"],["100 lb",8,"8"],["100 lb",10,"10","hi"],["105 lb",7,"7","lo"],["105 lb",9,"9"]]}},
  {pt:["Reps first, then weight","Bodyweight moves work the same way: reach 3 sets of 8, then switch to a harder version."]},
  {q:"Your range is 6 to 10 reps. Today you got 10, 10 and 7 with the same weight. What do you do next time?",o:["Add weight","Keep the weight and chase 10 on all three","Drop the weight"],a:1,f:["Close, but the last set isn’t there yet.","","You’re inside your range, so nothing is wrong."],w:"When all three reach 10, move up."}]}},
 {k:"say",q:"Someone says: “You have to lift heavy to build muscle.” What’s right about that, and what’s wrong?",o:["Size: light weights work too, if the set gets hard","Strength: heavy really is better","“Hard” means only a few reps left","Something has to go up over time"]}
 ]};

const claims={t:"Should you believe it?",s:[FLYEMG,FLYGROW,EMG,SETS,INCGROW],
 ask:[["Are muscle sensors useless?","No. They’re useful for seeing which muscles take part. They just can’t tell you on their own how much a muscle will grow."],["What if there’s no good study?","That’s common. Then go with what’s plausible, try it for a couple of months, and keep track."],["Where do new studies show up?","In the News tab. Gym has its own list there, with a note on how solid each one is."]],
 p:[
 {st:{icon:"zap",title:"The sensors have a winner",x:[
  {b:"Researchers stuck sensors on 17 lifters. The chest gave a 16% stronger signal in the barbell bench press than in dumbbell flyes.",pic:{t:"Chest signal in one workout",bars:[["Bench press",116,"+16%","hi"],["Flyes",100,""]]}},
  {q:"So does pressing build more chest than flyes?",o:["Yes, by about 16%","This can’t tell you","No, flyes win"],a:1,try:1,f:["That’s the jump most headlines make.","Right. A signal during one workout isn’t growth.","Nothing here points that way either."]},
  {b:"Another team <b>measured growth</b>. For 10 weeks, 26 men did either dumbbell presses or dumbbell flyes. Their chests grew about the same."},
  {b:"The sensors weren’t broken. They read electrical activity, which changes with speed, position and weight. Researchers warn against using it to predict growth."},
  {pt:["Measure what you care about","If you want growth, look for a study that measured growth, over weeks."]},
  {q:"A video says: “Hip thrusts beat squats, because the glutes light up more.” What’s the best question to ask?",o:["Which sensors did they use?","Did anyone measure glute growth over weeks?","How much could they lift?"],a:1,f:["Better sensors would still only read a signal.","","That doesn’t tell you what grew."],w:"“Lights up” is a clue, not a result."}]}},
 {st:{icon:"users",title:"The powder that worked",x:[
  {b:"A made-up example. Twelve people take a new powder and lift for 8 weeks. They gain 3 pounds of muscle each."},
  {q:"Does the powder work?",o:["Yes, 3 pounds each","You can’t tell","No"],a:1,try:1,f:["They also lifted for 8 weeks. That builds muscle by itself.","Right. The lifting could explain all of it.","It might work. There’s just nothing to compare it with."]},
  {b:"Now add 12 more people who do the same lifting and take a fake powder. They gain 3 pounds too.",pic:{t:"Muscle gained",bars:[["Powder",3,"3 lb","hi"],["Fake powder",3,"3 lb"]]}},
  {pt:["Compared with what?","A result only means something next to a group that did everything else the same."]},
  {q:"A new grip “added 20 pounds to the bench” of 10 people in 6 weeks. A second group kept their old grip and added 15. How much can you credit to the grip?",o:["20 pounds","About 5 pounds, at most","35 pounds"],a:1,f:["15 of those would probably have come anyway.","","Those are two separate groups. Compare them, don’t add them."],w:"And with only 10 people, even 5 could be luck."}]}},
 {st:{icon:"scan-search",title:"Does it apply to you?",x:[
  {b:"47 young men who had never lifted trained their chest once a week for 8 weeks. The ones who used an incline bench grew more at the very top of the chest."},
  {q:"You’ve lifted for five years. What do you do with this?",o:["Ignore it","Switch everything to incline","Treat it as a good clue"],a:2,try:1,f:["It’s a real result, measured properly.","That’s a lot of weight to put on one small study.","Right. It points somewhere, but you aren’t the people in it."]},
  {b:"Beginners grow from almost anything, so differences can look different later on. In a well-known review of weekly sets, only 2 of the 15 studies used trained lifters."},
  {pt:["Who, how many, how long?","People like you, lots of them, for months. The more of those a study has, the more it should move you."]},
  {q:"Which of these should change your routine the most?",o:["28 studies, 747 people, weeks of training","One study, 10 men, one workout","Advice from a trainer with huge arms"],a:0,f:["","Ten people on one day can’t show growth.","Those arms might be 15 years of lifting, or lucky parents."],w:"Many studies that agree beat one exciting one."}]}},
 {k:"sort",q:"Strong clue, or weak clue, that a lift builds muscle?",bins:["Strong","Weak"],o:[["Growth scans after 10 weeks",0],["It burns more",1],["Two groups compared",0],["Sensor readings",1],["Sore the next day",1]],w:"Feelings and signals happen during one workout. Growth has to be measured later, against something."},
 {k:"say",q:"A friend sends you: “This exercise activates your chest 30% more!” What do you say back?",o:["Activation is a signal, not growth","Ask if anyone measured growth over weeks","Ask what it was compared with","Ask who was in the study, and how many"]}
 ]};

// ---------- 2. Push ----------
const bench={t:"Bench press",open:1,s:[SBS,TRI,GRIP,SHOULDER,ALONE],
 ask:[["Do I need the bench press?","No. Dips, push-ups made hard enough, or dumbbells can do its job. It’s popular because it’s easy to load and easy to track."],["Should my lower back arch?","A small arch comes naturally when you squeeze your shoulder blades back. Your head, upper back, hips and feet stay down."],["Should the bar touch my chest?","The guide used here has it touch low on the chest, under control. Bouncing it skips the hardest part."]],
 p:[
 {st:{icon:"dumbbell",title:"Your arms quit first",x:[
  {b:"You’re on your last rep of the bench press. The bar stops halfway up. Your chest feels fine, but your arms are done."},
  {q:"What have you been training?",o:["Mostly arms","Mostly chest","Chest, with two helpers"],a:2,try:1,f:["Your arms gave out first, but they weren’t doing most of the work.","The chest leads, but it doesn’t work alone.","Right. And any of the three can be the one that stops you."]},
  {b:"Your <b>chest</b> pulls your upper arms in and across your body. Your [[front shoulder]]s help, most of all at the bottom. Your [[triceps]] straighten your elbows.",pic:press},
  {b:"The triceps only get part of the deal. In a 10-week study, people who only benched grew one side of the triceps well. The <b>long head</b>, the part closest to your body, barely grew."},
  {pt:["Bench: chest first, helped by front shoulders and triceps","It’s a full chest lift, but only half a triceps lift."]},
  {q:"Someone does only bench press for their upper body pushing, with no other arm work. What is most likely to be left behind?",o:["The chest","The long head of the triceps","The front shoulders"],a:1,f:["The chest is the main muscle here.","","They help on every rep."],w:"It needs its own exercise, like triceps extensions."}]}},
 {st:{icon:"route",title:"The long way up",x:[
  {b:"The shortest way up from your chest is a straight line. Yet good benchers press the bar up <b>and back</b>, toward their face."},
  {q:"Why take the longer way?",o:["It looks smoother","It puts the weight over the shoulders","It rests the chest"],a:1,try:1,f:["It does, but there’s a reason behind it.","Right. That’s where it’s easiest to hold.","The chest still works the whole way."]},
  {b:"The bar touches low on your chest, several inches away from your shoulder joints. That distance works like a wrench: the farther out the weight is, the harder it twists. Moving back over the shoulders shortens the wrench."},
  {rc:["The rep",["Squeeze your shoulder blades back and together. Plant your feet.","Grip a little wider than your shoulders, thumbs around the bar.","Lower for 2 to 3 seconds, to the lower part of your chest.","Press up and back until the bar is over your shoulders."]]},
  {pt:["Down to the lower chest, up over the shoulders","The bar’s path is a slight curve, not a line."]},
  {q:"At the top of each bench press rep, your arms are straight but the bar feels heavy and wants to tip toward your feet. What’s the likely problem?",o:["The bar stopped over your chest, not your shoulders","Your grip is too tight","You lowered it too slowly"],a:0,f:["","A tight grip helps.","A slow way down doesn’t change where the bar ends up."],w:"Finish the press by moving it back a few inches."}]}},
 {q:"You’re going to bench press alone in a rack. What do you set up before the first rep?",o:["Safety bars, just below chest height","Collars, as tight as they go","A thumbless grip"],a:0,f:["","Alone and without safety bars, collars are a trap: you can’t tip the plates off.","Without your thumbs around it, the bar can roll out of your hands."],w:"If you fail a rep, the safety bars hold the weight, not your chest."},
 {st:{icon:"ruler",title:"Wide hands, more chest?",x:[
  {b:"A lot of people say a wide grip hits more chest and a narrow one hits more triceps. Researchers tested 12 competitive lifters with three grips."},
  {q:"What changed most?",o:["How hard the chest worked","How hard the triceps worked","How much they could lift"],a:2,try:1,f:["The chest signal stayed about the same.","The triceps signal stayed about the same.","Right. The muscles hardly noticed. The bar did."]},
  {b:"With a wide grip they lifted about 11% more than with a narrow one. The chest and triceps signals showed no clear difference.",pic:{t:"Most weight for 6 reps",bars:[["Wide",292,"292 lb","hi"],["Medium",276,"276 lb"],["Narrow",263,"263 lb"]]}},
  {b:"There’s a price. In a computer model, going wider than about 1.5 times your shoulder width put more force on parts of the shoulder. Squeezing the shoulder blades back lowered it."},
  {pt:["Grip changes the load more than the muscle","A bit wider than your shoulders is a good default."]},
  {q:"Your shoulders ache when you bench with a very wide grip. You move your hands in a little. What will you most likely lose?",o:["Most of the chest work","A few pounds on the bar","Nothing at all"],a:1,f:["The chest did about the same work with every grip.","","The wide grip did move more weight."],w:"That’s a cheap trade. Pain that stays sharp or lasts weeks is one for a doctor."}]}},
 {st:{icon:"layers",title:"What do you add next?",x:[
  {b:"You’ve done 4 hard sets of bench press. You have time for one more push exercise.",pic:press},
  {q:"Which adds the most that’s new?",o:["Dumbbell bench press","Push-ups","Lateral raise"],a:2,try:1,f:["Same muscles, same direction.","A push-up is a bench press turned over.","Right. It’s the only one that isn’t another press."]},
  {b:"Look at what the bench press already covers. Push-ups, dips and dumbbell presses light up the same picture. They’re not bad. They’re just more of the same."},
  {b:"The <b>side of the shoulder</b> and the <b>long head of the triceps</b> are still nearly fresh.",pic:{body:{"front-deltoids":1,triceps:1},main:"Sides of shoulders, long head of triceps"}},
  {pt:["Verdict: keep one flat press","Bench press, dips or hard push-ups. Pick one as your main lift, then use your time on what it misses."]},
  {q:"Which push day repeats itself the least?",o:["Bench press, push-ups, dips","Bench press, shoulder press, lateral raise","Bench press, dumbbell press, machine press"],a:1,f:["That’s three versions of one lift.","","That’s the same press with three different handles."],w:"Each one gives a different muscle the lead."}]}}
 ]};

const pushup={t:"Push-up",s:[PUSHHOW,PUSHLOAD,PUSHGROW,PUSHBAND],
 ask:[["Are high-rep push-ups pointless?","No. If the last few reps are truly hard, they still build muscle. They’re just a poor way to get stronger at heavy pressing."],["Knees or hands on a bench?","Hands on something high keeps your whole body in one line, so it’s closer to the real thing. Both are fine ways to start."],["Do push-ups train abs?","A bit. Your middle has to keep you straight, like a plank. It’s a bonus, not a full core workout."]],
 p:[
 {st:{icon:"weight",title:"What does a push-up weigh?",x:[
  {b:"Someone who weighs 180 pounds does a push-up. Their feet are carrying part of them."},
  {q:"About how much are they pressing?",o:["60 pounds","115 pounds","180 pounds"],a:1,try:1,f:["More than that. Most of you is above your hands.","Right, about 64% of body weight.","That would be a handstand push-up."]},
  {b:"Researchers put people’s hands on a scale. Raise your feet and more of you lands on your hands. Raise your hands and less does.",pic:{t:"Share of your weight you press",bars:[["Hands up 2 feet",41,"41%"],["On knees",49,"49%"],["Hands up 1 foot",55,"55%"],["Regular",64,"64%","hi"],["Feet up 2 feet",74,"74%","lo"]]}},
  {pt:["A push-up has a weight dial","Your body stays the same. Your angle sets the load."]},
  {q:"Push-ups on your knees (49% of your weight) are too easy, and regular ones (64%) are too hard. What fits in between?",o:["Hands on a 1-foot step","Hands on a 2-foot bench","Feet on a 2-foot bench"],a:0,f:["","That’s about 41%, easier than on your knees.","That’s about 74%, harder than a regular one."],w:"About 55%. Lower the step as you get stronger."}]}},
 {st:{icon:"layers",title:"The floor against the bench",x:[
  {b:"For 8 weeks, 18 men trained twice a week. Half benched a light weight. Half did push-ups set to the same load. Everyone went until they couldn’t do another."},
  {q:"Whose chest grew more?",o:["Bench press","Push-ups","About the same"],a:2,try:1,f:["No bar advantage here.","No push-up magic either.","Right. It’s the same movement, facing the other way."]},
  {b:"Both chests got thicker by about the same amount. It’s the same picture as the bench press: chest first, with front shoulders and [[triceps]] helping.",pic:press},
  {b:"Strength works too, if it’s hard enough. In another study, push-ups with strong bands raised people’s bench press about as much as heavy benching did over 5 weeks."},
  {pt:["Same muscles, as long as it’s as hard","The bar’s real advantage is that adding weight is easy."]},
  {q:"You can do 45 push-ups in a row, but your bench press is stuck. Which change gives push-ups the best chance of helping?",o:["Work up to 60 in a row","Make them harder, so you can only do about 8","Do 45 every single day"],a:1,f:["That trains lasting longer, not pressing heavier.","","More of an easy thing is still easy."],w:"Add a band, a loaded backpack, or raise your feet."}]}},
 {k:"sort",q:"Harder or easier than a regular push-up?",bins:["Harder","Easier"],o:[["Feet on a bench",0],["Hands on a bench",1],["On your knees",1],["Loaded backpack",0],["Hands on a wall",1]],w:"The more of your weight that lands on your hands, the harder it gets."},
 {st:{icon:"ruler",title:"The hips get there first",x:[
  {b:"Someone is on rep 12. Their hips touch the floor while their chest is still 4 inches up."},
  {q:"What gave out?",o:["Their chest","Their middle","Their wrists"],a:1,try:1,f:["Their chest never got low enough to be tested.","Right. Their stomach muscles stopped holding them straight.","Sore wrists don’t drop your hips."]},
  {b:"A push-up is a plank that moves. When your middle lets go, your hips sag. Your chest then travels only half the way, so it gets half the work."},
  {rc:["The rep",["Hands a little wider than your shoulders. One straight line from head to heels.","Tighten your stomach as if someone is about to poke it.","Lower until your chest nearly touches. Elbows at about 45 degrees, not straight out.","Push the floor away, still in one line."]]},
  {pt:["One straight line, all the way down","Stop the set when the line breaks, even if your arms could keep going."]},
  {q:"You want 15 push-ups. From rep 11 your hips sag. What’s the best plan?",o:["Finish the 15 however you can","Stop at 10, rest, then do more good ones","Only go halfway down"],a:1,f:["Those last 4 mostly practice sagging.","","Half the distance skips the part that works your chest hardest."],w:"Or finish the last ones with your hands on a bench."}]}},
 {st:{icon:"signpost",title:"Do you still need them?",x:[
  {b:"You already bench press every push day. A friend says to add 3 sets of push-ups after."},
  {q:"What do they add?",o:["A new muscle","More of the same work","Nothing at all"],a:1,try:1,f:["It’s the same three muscles as the bench press.","Right. Useful only if your chest needs more sets.","They still count as sets, if they’re hard."]},
  {b:"The push-up’s real strength is that it needs nothing. No gym, no bench, no one to spot you, and failing a rep just means lying down."},
  {pt:["Verdict: swap, don’t stack","Use push-ups instead of a press when you’re away from the gym, or as quick, safe extra sets at the end."]},
  {q:"Where does a push-up earn its place for someone who already benches?",o:["Right after 5 hard sets of bench press","In a hotel room on a day they’d otherwise skip","Instead of all their rows"],a:1,f:["That chest has had its work for the day.","","Rows train your back. Push-ups can’t replace them."],w:"A hard set you actually do beats a perfect one you miss."}]}}
 ]};

const incline={t:"Incline bench press",s:[INCHOW,ANGLE,INCGROW],
 ask:[["Can I use dumbbells?","Yes. The angle does the same job with either. Dumbbells also let you pick any bench that tilts."],["What angle is one notch?","It depends on the bench. A flat bench is 0 and a chair back is about 90. A third of the way up is about 30."],["What about a decline bench?","The study here only covered flat to 60 degrees, so this lesson can’t say."]],
 p:[
 {st:{icon:"trending-up",title:"What does the tilt do?",x:[
  {b:"You take a flat bench and tilt it up, a bit at a time, until you’re almost sitting. The weight still goes straight up."},
  {q:"Which muscle gets more and more of the work?",o:["Triceps","Front shoulders","Lower chest"],a:1,try:1,f:["They stayed the same at every angle.","Right. The more upright you are, the closer it gets to a shoulder press.","It’s the other way around. The lower chest does less."]},
  {b:"With sensors on 30 lifters, the upper chest signal peaked at about <b>30 degrees</b>, a little above flat. From 45 up, the front shoulders led and the rest of the chest dropped off.",pic:{body:{chest:1,"front-deltoids":1,triceps:2},main:"Upper chest, front shoulders",help:"Triceps"}},
  {pt:["About 30 degrees","Enough tilt to favor the upper chest. Much more, and you’re doing a shoulder press."]},
  {q:"The only incline bench at your gym is fixed at 60 degrees. What are you mostly getting from it?",o:["A shoulder press with some chest","The best upper chest work","The same as a flat bench"],a:0,f:["","The upper chest signal was highest at around 30.","At 60, the front shoulders clearly lead."],w:"Use a bench you can set lower, or just call it your shoulder press."}]}},
 {st:{icon:"scan-search",title:"Is the rest of the chest left out?",x:[
  {b:"47 beginners trained once a week for 8 weeks. One group did only flat bench. One did only incline, at 44 degrees. One split their sets between both."},
  {q:"Who ended up with the best chest overall?",o:["Flat only","Incline only","Both, mixed"],a:1,try:1,f:["Flat did fine, but it fell behind at the top.","By a little, yes. It won at the top and tied everywhere else.","Everyone expected this one. It didn’t come out ahead."]},
  {b:"Scans at three heights: at the top, incline won. In the middle and at the bottom, there was no clear difference. So incline didn’t cost the rest of the chest anything."},
  {pt:["Incline still trains the whole chest","It’s a chest press with a small bonus at the top, not a special upper chest tool."]},
  {q:"Someone can only do one chest press a week and wants a fuller upper chest. What does this small study suggest?",o:["Flat only, since it’s the main lift","Incline only is a good choice","They must do both"],a:1,f:["Flat gave less at the top and no more elsewhere.","","The group that did both didn’t do better."],w:"It was only 8 weeks with beginners, so it’s a clue, not proof."}]}},
 {st:{icon:"weight",title:"Your numbers just dropped",x:[
  {b:"The most you can bench once is 200 pounds. You set the bench to 30 degrees and load 200."},
  {q:"What happens?",o:["It goes up, a bit slower","It pins you","It’s easier"],a:1,try:1,f:["Not quite. The tilt costs more than people expect.","Most likely, yes.","The tilt moves work to a smaller muscle."]},
  {b:"People in the study lifted about 22% less at 30 degrees. Less of your big chest muscle can help, so the smaller front shoulders have to carry more.",pic:{t:"Most weight for one rep, on average",bars:[["Flat",179,"179 lb","hi"],["15 degrees",159,"159 lb"],["30 degrees",140,"140 lb","lo"],["45 degrees",128,"128 lb"]]}},
  {rc:["The rep",["Set the bench to about 30 degrees. Feet flat, shoulder blades squeezed back.","Grip a little wider than your shoulders.","Lower with control to your upper chest, higher than on a flat bench.","Press up without letting your lower back lift into a big arch."]]},
  {pt:["Start about a fifth lighter than your flat bench","Then find your own number."]},
  {q:"You press 150 pounds for 8 reps on a flat bench. What’s a sensible first try for 8 reps at 30 degrees?",o:["150","About 120","About 75"],a:1,f:["That’s your flat number. Expect to lose about a fifth.","","That’s half. You’d have a lot left."],w:"A fifth off 150 is 120."}]}},
 {q:"On an incline press, a lifter arches so much that their chest points straight at the ceiling. What have they done?",o:["Turned it back into a flat press","Hit the upper chest harder","Protected their shoulders"],a:0,f:["","The upper chest got its bonus from the tilt, and the tilt is gone.","Nothing here says that. It mostly helps them lift more weight."],w:"It’s the angle between your body and the bar that counts, not the bench."},
 {st:{icon:"signpost",title:"Flat, incline or both?",x:[
  {b:"Your push day has 4 sets of flat bench and 4 sets of shoulder press. You’re thinking of adding 4 sets of incline press."},
  {q:"Which muscle would now be in all three?",o:["Front shoulders","Side shoulders","Lower chest"],a:0,try:1,f:["Right. They’d be working in 12 sets.","The side of the shoulder does little in a chest press.","It isn’t doing much in a shoulder press."]},
  {b:"Incline sits right between the other two. It shares the chest with one and the front shoulders with the other.",pic:{t:"Tilt of your back",bars:[["Flat bench",3,"0°"],["Incline",30,"30°","hi"],["Shoulder press",90,"about 90°"]]}},
  {pt:["Verdict: swap it in","Make incline your main chest press, or trade it with flat every couple of months. You rarely need all three presses in one day."]},
  {q:"You have time for only two presses and want chest and shoulders covered with little repeated. Which pair is best?",o:["Flat bench and 30-degree incline","Flat bench and shoulder press","60-degree incline and shoulder press"],a:1,f:["Both of those are chest presses.","","Those are nearly the same lift."],w:"The farther apart the angles, the less they repeat."}]}}
 ]};

const dbbench={t:"Dumbbell bench press",s:[DBHOW,DB1RM,DBTRAIN,ALONE],
 ask:[["Do dumbbells stretch the chest more?","You can go a bit lower, since there’s no bar to stop at your chest. The studies here didn’t test if that builds more muscle."],["How do I get heavy ones into place?","Sit with them on your thighs, then lie back and bring your knees up with them. A spotter can hand them to you."],["Which angle for my hands?","Palms forward is standard. Turning them partly toward each other is fine if your shoulders prefer it."]],
 p:[
 {st:{icon:"scale",title:"Weaker lift, weaker workout?",x:[
  {b:"Twelve trained men tested their best single lift. With dumbbells, they managed about 17% less in total than with a barbell."},
  {q:"So did their chests do less work?",o:["Yes, about 17% less","No, about the same"],a:1,try:1,f:["That’s what the numbers suggest. The chest disagreed.","Right. The missing weight came from somewhere else."]},
  {b:"The chest and front shoulder signals were about the same. The [[triceps]] did <b>less</b>.",pic:{body:{chest:1,"front-deltoids":2},main:"Chest: same as barbell",help:"Front shoulders: same"}},
  {b:"With a barbell, you can push your hands outward against the bar, and your triceps help. Try that with dumbbells and they just fly apart. So the chest is left with the job, and each arm has to balance its own weight."},
  {pt:["Less on the bar, same for the chest","Dumbbells trade some weight and triceps work for balance."]},
  {q:"Your best barbell bench is 200 pounds. Going by this study, about what would your best pair of dumbbells be?",o:["Two 100s","Two 80s","Two 50s"],a:1,f:["That’s the full 200. Expect about 17% less.","","That’s half. You wouldn’t lose that much."],w:"17% off 200 is about 165, so roughly 80 in each hand."}]}},
 {st:{icon:"target",title:"Ten weeks later",x:[
  {b:"A group of trained men did only dumbbell presses for 10 weeks. Then they were tested on dumbbells <b>and</b> on a barbell they hadn’t touched."},
  {q:"What happened to their barbell bench?",o:["Went up just as much","Went up, but far less","Didn’t move"],a:1,try:1,f:["Some of it carried over, but not all.","Right. Muscle carries over. Practice mostly doesn’t.","It did go up."]},
  {b:"Part of getting stronger is muscle. The other part is skill: your body learning one exact movement. Only the first part comes with you to a new lift.",pic:{t:"Strength gained for 6 reps",bars:[["Dumbbells",38.6,"+39%","hi"],["Barbell",11.6,"+12%"]]}},
  {pt:["You get strongest at what you practice","It’s called specificity. If a number matters to you, train that exact lift."]},
  {q:"Someone wants to test their best barbell bench in 8 weeks. What should their main press be?",o:["Dumbbell press","Barbell bench press","Either one"],a:1,f:["They’d get better mostly at dumbbells.","","For chest size, maybe. For this test, no."],w:"Dumbbells can still fill in the extra sets."}]}},
 {k:"sort",q:"Barbell or dumbbells: which one fits?",bins:["Barbell","Dumbbells"],o:[["Lift the most weight",0],["Each arm does its share",1],["More triceps work",0],["Add just 5 pounds total",0],["Alone, with no rack",1]],w:"The barbell is better for heavy, trackable strength. Dumbbells are better for balance and for training alone."},
 {st:{icon:"shield",title:"The rep you can’t finish",x:[
  {b:"You’re alone in the gym. There’s no rack with safety bars, and you want to push your last set close to failure."},
  {q:"Which press do you choose?",o:["Barbell","Dumbbells","Whichever is heavier"],a:1,try:1,f:["If you fail, the bar comes down on you.","Right. There’s nothing to get stuck under.","Heavier makes a failed rep worse."]},
  {b:"A failed barbell rep pins you under one long bar. With dumbbells, your hands are free of each other, so you can lower them to your sides."},
  {rc:["The rep",["Head, shoulders, hips and feet stay down. Shoulder blades down and back.","Start with your arms straight, dumbbells above your chest.","Lower slowly to the sides of your chest. No bouncing.","Press back up with your wrists straight, not bent back."]]},
  {pt:["Dumbbells are the safer way to push hard alone","Know where they’ll go before you start: down to your sides, feet clear."]},
  {q:"Halfway through a dumbbell press set, your wrists are bent back and starting to hurt. What’s the best first fix?",o:["Stack your knuckles over your wrists","Hold on more loosely","Go faster to finish sooner"],a:0,f:["","A loose grip lets the weight roll farther back.","Speed makes a shaky wrist worse."],w:"If they won’t stay straight, the dumbbells are too heavy today."}]}},
 {st:{icon:"signpost",title:"Both on the same day?",x:[
  {b:"Your push day starts with 4 sets of barbell bench. Next on your list: 4 sets of flat dumbbell bench."},
  {q:"What’s the main thing the second lift adds?",o:["More sets for the same chest","A different part of the chest","More triceps"],a:0,try:1,f:["Right. It’s the same press in the same direction.","Same angle, same part.","Dumbbells give the triceps less."]},
  {b:"That’s only worth it if your chest is short on sets for the week. If you want something <i>different</i>, tilt the bench to about 30 degrees, or press overhead."},
  {pt:["Verdict: swap it for the barbell","Use dumbbells when you train alone, when a bar bothers your shoulders, or for a change. Don’t stack both flat presses out of habit."]},
  {q:"After 4 hard sets of flat barbell bench, you still want to use dumbbells. Which use adds the most that’s new?",o:["Flat dumbbell press","Dumbbell shoulder press","Dumbbell press on the floor"],a:1,f:["That’s the lift you just did, with other handles.","","That’s a shorter version of the lift you just did."],w:"Press in a new direction and a new muscle leads."}]}}
 ]};

const dip={t:"Dip",s:[DIPHOW,DIPS,PUSHLOAD],
 ask:[["Are dips bad for your shoulders?","They ask a lot of the front of the shoulder at the bottom. Controlled bar dips are fine for many people. If the front of your shoulder hurts, use another press. Take extra care with a very wide grip, heavy added weight or when tired: the researchers link those to chest muscle injuries."],["Are rings better?","In the study, ring dips worked the chest hardest and pulled the shoulders back the least. They’re also the wobbliest, so learn bar dips first."],["How do I add weight?","A belt with a chain is easiest. You can also hold a dumbbell between your feet."]],
 p:[
 {st:{icon:"shield",title:"The easy one",x:[
  {b:"Three kinds of dip: hands on a <b>bench</b> behind you, on two parallel <b>bars</b>, or on hanging <b>rings</b>. Beginners are often told to start with the bench."},
  {q:"Which one pulls your shoulders back the farthest?",o:["Bench","Bars","Rings"],a:0,try:1,f:["Right, and that surprises most people.","Less than the bench does.","Rings were the gentlest on this."]},
  {b:"With your hands stuck behind you, your upper arms have nowhere to go but back. Lifters went right to the end of their own shoulder range.",pic:{t:"How much of your shoulder’s backward range it uses",bars:[["Bench",101,"101%","lo"],["Bars",88,"88%"],["Rings",69,"69%","hi"]]}},
  {b:"The bench dip is easy on your muscles, because your feet help. It isn’t easy on your joints. The researchers advised leaving it out of regular training."},
  {pt:["Easy isn’t the same as gentle","A lift can be light for the muscle and still rough on the joint."]},
  {q:"A friend can’t do one bar dip yet. What’s a better start than bench dips?",o:["Bar dips with their feet taking some weight","Ring dips","Bench dips with a plate on their lap"],a:0,f:["","Rings wobble. They’re the hardest to control.","That adds weight in the worst position."],w:"Same movement, with less load. Use less and less leg over time."}]}},
 {st:{icon:"weight",title:"Heavier than it looks",x:[
  {b:"A 180-pound person can do 25 push-ups. They try dips and get 5."},
  {q:"Why such a big drop?",o:["Dips use different muscles","There are no feet on the floor","Dips are longer"],a:1,try:1,f:["It’s mostly the same ones: chest, triceps, front shoulders.","Right. Nothing shares the weight anymore.","A little, but that isn’t the main reason."]},
  {b:"In a push-up, your feet carry about a third of you. In a dip, your arms carry nearly all of you. The muscles are the same three.",pic:{t:"What a 180-pound person presses",bars:[["Push-up",115,"115 lb"],["Dip",180,"nearly 180","hi"]]}},
  {pt:["A dip is a heavy press","Chest and triceps, with front shoulders helping. For most people, no extra weight is needed for a long time."]},
  {q:"A 160-pound lifter does dips with a 25-pound plate on a belt. Roughly what are they pressing?",o:["25 pounds","About 125 pounds","About 185 pounds"],a:2,f:["The plate is only the extra. They’re lifting themselves too.","That’s closer to a push-up with the plate. In a dip, no feet share the load.",""],w:"160 + 25 = 185, or just under."}]}},
 {st:{icon:"arrow-down-up",title:"How low is low enough?",x:[
  {b:"Three people dip. One stops with their elbows barely bent. One stops when their shoulders are just below their elbows. One sinks as low as they can."},
  {q:"Who has it right?",o:["Barely bent","Just below the elbows","As low as possible"],a:1,try:1,f:["That skips nearly all the work.","Right. A full rep, without hanging on the joint.","Deeper isn’t always better. At the very bottom your shoulders take the strain."]},
  {rc:["The rep",["Start at the top with your arms locked, chest up, shoulders pushed down.","Take a breath and lean forward a little.","Lower until your shoulders are just below your elbows.","Push up until your arms are straight again."]]},
  {b:"The lean keeps your forearms straight up and down, so you push directly against the bars. Pushing your shoulders <b>down</b>, away from your ears, keeps them steady."},
  {pt:["Shoulders just below elbows","Same depth on every rep. If the depth shrinks, the set is over."]},
  {q:"On the last reps of a dip set, your shoulders creep up toward your ears. What does that tell you?",o:["You’re going deep enough","You’re losing control and the set should end","You need to lean back more"],a:1,f:["Depth is about shoulders and elbows, not ears.","","Leaning back tips your forearms and makes it harder to push."],w:"Push your shoulders down before each rep. When you can’t, stop."}]}},
 {q:"You can do 10 clean dips. By the guide in this lesson, what’s next?",o:["Hang about 5 pounds and do fewer reps","Go deeper than before","Aim for 30 in a row"],a:0,f:["","Extra depth puts strain on the shoulder, not useful work on the muscle.","That builds endurance. For strength, make it heavier."],w:"Start with 2 sets of 5 and add a couple of pounds at a time."},
 {st:{icon:"layers",title:"Three names, one job",x:[
  {b:"A push day: bench press, close-grip bench press, dips. Four sets each.",pic:{body:{chest:1,triceps:1,"front-deltoids":2},main:"Chest, triceps",help:"Front shoulders"}},
  {q:"How many different jobs is this?",o:["Three","Two","Really just one"],a:2,try:1,f:["Three names, but look at the picture.","The mix shifts a little, but it’s the same muscles each time.","Right. 12 sets of chest and triceps pressing."]},
  {b:"Meanwhile the sides of the shoulders have had almost nothing, and the chest is long past the point where another set does much."},
  {pt:["Verdict: dip or bench, not both heavy","Choose dips if you like bodyweight training or have no bench. Choose the bench if dips bother your shoulders."]},
  {q:"A push day has bench press, dips and lateral raises. The lifter wants to drop one lift and lose the least. Which goes?",o:["Lateral raises","Bench press or dips, either one","They need all three"],a:1,f:["That’s the only one training the side of the shoulder.","","Two of them do nearly the same job."],w:"Whichever stays covers most of what the other did."}]}}
 ]};

const fly={t:"Chest fly",s:[FLYHOW,FLYEMG,FLYGROW],
 ask:[["Cables or dumbbells?","With dumbbells, it gets easy at the top because the weight is right over your shoulders. A cable keeps pulling sideways all the way. The studies here only tested dumbbells."],["Is the pec deck the same thing?","Nearly. It’s a fly with the path fixed for you, so there’s less to balance."],["Why does my biceps feel it?","It’s holding your elbows at that bend. In the study, the biceps worked harder in flyes than in the bench press."]],
 p:[
 {st:{icon:"ruler",title:"Half the weight, just as hard",x:[
  {b:"Seventeen trained men bench pressed 195 pounds for 6 reps. For 6 reps of flyes, they needed only 90 in total.",pic:{t:"Weight for 6 hard reps",bars:[["Bench press",195,"195 lb","hi"],["Flyes",90,"90 lb"]]}},
  {q:"Same chest. Why so much less?",o:["Flyes barely use the chest","The weight is farther from the shoulder","Dumbbells are badly made"],a:1,try:1,f:["The chest works hard in both.","Right. It’s about distance, not only pounds.","A pound is a pound. It’s where you hold it."]},
  {b:"Hold a full grocery bag against your chest. Now hold it out to the side with your arm nearly straight. The bag didn’t change, but the distance from your shoulder did. In a fly, your long arm makes a small weight feel big."},
  {pt:["Farther away feels heavier","Your muscle fights weight times distance, not weight alone."]},
  {q:"Near the end of a set of flyes, someone bends their elbows more and more, and it gets easier. Why?",o:["Their chest got a second wind","The weight moved closer to their shoulders","They started breathing better"],a:1,f:["Muscles don’t get fresher in the middle of a set.","","Breathing helps, but not that much."],w:"They’ve slowly turned the fly into a press."}]}},
 {st:{icon:"layers",title:"What’s missing?",x:[
  {b:"In a press, your elbows bend and straighten. In a fly, they stay at one slight bend from start to finish."},
  {q:"Which muscle just lost its job?",o:["Chest","Triceps","Front shoulders"],a:1,try:1,f:["Bringing the arms together is the chest’s job. It’s still working.","Right. Its job is straightening the elbow.","They still help bring the arms forward."]},
  {b:"So a fly is close to chest alone. The chest and front shoulders bring your arms together, and the triceps mostly rest.",pic:{body:{chest:1,"front-deltoids":2},main:"Chest",help:"Front shoulders"}},
  {b:"Does it build as much? For 10 weeks, 26 trained men did either dumbbell presses or dumbbell flyes. Their chests grew <b>about the same</b>."},
  {pt:["A fly is a press without the triceps","Same chest growth in that study, and tired arms can’t end the set."]},
  {q:"Your triceps are worn out from yesterday, but your chest is fresh. Which chest exercise fits today?",o:["Close-grip bench press","Chest fly","Dips"],a:1,f:["That gives the triceps extra work.","","Your triceps would give out long before your chest."],w:"It’s the one chest lift that doesn’t need them much."}]}},
 {k:"sort",q:"Is it true of a press, or of a fly?",bins:["Press","Fly"],o:[["Elbows straighten",0],["Triceps mostly rest",1],["More total weight",0],["Arms stay long",1],["Trains three muscles",0]],w:"A press gives you more muscles per set. A fly points one set at the chest."},
 {st:{icon:"arrow-down-up",title:"The bottom of the fly",x:[
  {b:"A lifter lowers the dumbbells until their arms hang well below the bench. “More stretch,” they say."},
  {q:"What’s the risk?",o:["The chest stops working","The shoulder joint takes the strain","The biceps grow too much"],a:1,try:1,f:["The chest is working hard down there.","Right. Long arms and a deep stretch pull hard on the front of the shoulder.","That isn’t something to worry about."]},
  {b:"The weight is farthest from your shoulders right at the bottom. That’s where it pulls the hardest, and where you’re least able to stop it."},
  {rc:["The rep",["Dumbbells above your chest, palms facing each other.","Set a small bend in your elbows, and keep it.","Open your arms slowly, until the weights are level with your shoulders.","Pause, then squeeze your chest to bring them back. Shoulder blades stay back."]]},
  {pt:["Stop level with your shoulders","Learning it on the floor works well. The floor stops you at the right spot."]},
  {q:"You feel flyes in the front of your shoulders, not in your chest. What do you try first?",o:["A lighter weight, stopping at shoulder level","A heavier weight, to wake up the chest","Fully straight arms"],a:0,f:["","More weight on a long arm makes it worse.","Straighter arms put the weight even farther out."],w:"If it still hurts, skip flyes. You won’t miss much if you press."}]}},
 {st:{icon:"signpost",title:"Ten minutes left",x:[
  {b:"You have ten minutes in the gym and haven’t trained your upper body all week."},
  {q:"Bench press or flyes?",o:["Bench press","Flyes"],a:0,try:1,f:["Right. One lift, three muscles.","Good for the chest, but your triceps would get almost nothing."]},
  {b:"Now change the story. You’ve already pressed hard today, your arms are cooked, and your chest still needs 3 sets this week. <b>Now</b> the fly makes sense."},
  {pt:["Verdict: optional, and best after pressing","Add it when your chest needs sets and your triceps can’t give any more. Skip it when time is short."]},
  {q:"Which person gets the most out of adding flyes?",o:["Someone with 2 sets of anything a week","Someone whose triceps always give out before their chest","Someone training for a bigger bench number"],a:1,f:["They should start with a press, which covers more.","","For a bigger bench, practice the bench."],w:"The fly lets the chest finish what the triceps couldn’t."}]}},
 {k:"say",q:"A friend asks: “I bench. Do I need flyes as well?” What do you tell them?",o:["Both build the chest about equally","The bench also trains triceps and front shoulders","Flyes help when your arms tire before your chest","If time is short, press"]}
 ]};

const U=[
 {t:"Start here",g:"How much, how hard, and what to believe.",L:[sets,effort,claims]},
 {t:"Push",g:"Chest, shoulders and triceps, one lift at a time.",L:[bench,pushup,incline,dbbench,dip,fly,...GYM.push]},
 {t:"Pull",g:"Back and biceps.",L:GYM.pull},
 {t:"Legs",g:"Quads, hamstrings, glutes and calves.",L:GYM.legs},
 {t:"Core",g:"Abs, sides and grip.",L:GYM.core},
 {t:"Other training",g:"What each kind is worth.",L:GYM.other},
 {t:"Mobility and recovery",g:"Move well and stay unhurt.",L:GYM.mobility}
];
// Every lift lesson stands alone, so none of them is locked behind another.
U.slice(1).forEach(m=>m.L.forEach(L=>{L.open=1}));
return {id:"gym",rev:2,any:1,short:"Gym",icon:"dumbbell",title:"Gym",blurb:"One lesson per lift: what it works, what it repeats, and if it’s worth it.",color:"#ff4b4b", deep:"#c92a2a",names:1,terms,modules:U};
})());
