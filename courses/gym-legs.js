// Gym, module 4: Legs. Squats, hinges and single-joint lifts.
(()=>{
const {idea,b,guess,rc,pt,quiz,sort,say,body,bars}=GYM.kit;
const {HIPSQUAT}=GYM.src;
const SQHOW=["How to: squat (StrongLifts)","https://stronglifts.com/squat/"];
const SBSQ=["How to: squat guide (Stronger By Science)","https://strongerbyscience.com/how-to-squat/"];
const DEPTH=["Squat depth and growth, review (Stronger By Science)","https://www.strongerbyscience.com/squat-depth/"];
const DEPTH2=["Full or half squats, 10 weeks","https://www.strongerbyscience.com/research-spotlight-squat-depth/"];
const FRONT=["Front and back squat compared, 15 people","https://pubmed.ncbi.nlm.nih.gov/19002072/"];
const FRONTHOW=["How to: front squat","https://powerliftingtechnique.com/front-squat/"];
const PRESSJUMP=["Squat or leg press, 8 weeks, 78 students","https://pubmed.ncbi.nlm.nih.gov/26439782/"];
const PRESSHOW=["How to: leg press (StrengthLog)","https://www.strengthlog.com/leg-press"];
const LUNGE=["Forward and reverse lunges","https://www.sweat.com/blogs/fitness/forward-vs-reverse-lunges"];
const ONELEG=["One leg or two, 9 studies (StrengthLog)","https://www.strengthlog.com/unilateral-vs-bilateral-strength-training-for-strength-muscle-growth/"];
const BSSLOAD=["How much the front foot carries","https://pubmed.ncbi.nlm.nih.gov/32796420/"];
const BSSTRAIN=["Split squat or back squat, 5 weeks, 18 rugby players","https://core.ac.uk/download/43717324.pdf"];
const BSSHOW=["How to: Bulgarian split squat","https://experiencelife.lifetime.life/article/break-it-down-how-to-do-the-bulgarian-split-squat/"];
const PISTOL=["How to: pistol squat (GMB)","https://gmb.io/pistol/"];
const EXTSQ=["Squats or leg extensions, 5 weeks (StrengthLog)","https://www.strengthlog.com/squat-vs-leg-extension/"];
const EXTHIP=["Leaning back on leg extensions, 10 weeks","https://www.strongerbyscience.com/leg-extension-muscle-growth/"];
const EXTHOW=["How to: leg extension (StrengthLog)","https://www.strengthlog.com/leg-extension/"];
const DLHOW=["How to: deadlift (StrongLifts)","https://stronglifts.com/deadlift/"];
const DLRDL=["Deadlift and Romanian deadlift compared, 21 men","https://pmc.ncbi.nlm.nih.gov/articles/PMC6323186"];
const RDLHOW=["How to: Romanian deadlift (StrengthLog)","https://www.strengthlog.com/romanian-deadlift/"];
const HIPHOW=["How to: hip thrust (Healthline)","https://www.healthline.com/health/fitness-exercise/hip-thrusts"];
const SEATED=["Seated or lying leg curl, 12 weeks","https://pmc.ncbi.nlm.nih.gov/articles/PMC7969179"];
const CURLHOW=["How to: leg curl","https://www.myprotein.com/thezone/training/hamstring-curl-exercise-technique-common-mistakes/"];
const NORDIC=["Nordic curls and hamstring injuries, 8,459 athletes","https://bjsm.bmj.com/content/early/2019/02/26/bjsports-2018-100045.long"];
const NORDGROW=["Nordic curl or hip extension, 10 weeks","https://pure.southwales.ac.uk/en/publications/impact-of-the-nordic-hamstring-and-hip-extension-exercises-on-ham/"];
const NORDHOW=["How to: Nordic curl","https://www.garagegymreviews.com/nordic-curl"];
const CALFSTAND=["Standing or seated calf raises, 12 weeks","https://pmc.ncbi.nlm.nih.gov/articles/PMC10753835"];
const CALFRANGE=["Which half of the calf raise, 8 weeks","https://read.qxmd.com/read/37015016/greater-gastrocnemius-muscle-hypertrophy-after-partial-range-of-motion-training-performed-at-long-muscle-lengths"];
const CALFHOW=["How to: calf raise","https://www.masterclass.com/articles/calf-raise-guide"];

const SQ=body({quadriceps:1,gluteal:1,"lower-back":2},"Quads, glutes","Inner thighs, lower back");
const HINGE=body({hamstring:1,gluteal:1,"lower-back":2},"Hamstrings, glutes","Lower back");

const squat={t:"Back squat",s:[SQHOW,SBSQ,DEPTH,DEPTH2,EXTSQ],
 ask:[["Are deep squats bad for knees?","Not for healthy knees, as long as you build up slowly. If yours hurt, try a box to limit the depth, and see someone if it lasts."],["Can my knees go past my toes?","Yes. For most people they have to, a little. What matters is that your heels stay down and your knees don’t cave in."],["Do I need a belt?","No. It helps experienced lifters brace on very heavy sets. Learn to squat without one first."]],
 p:[
 idea("target","What it misses",
  b("People call the squat the king of leg exercises. You do it hard, twice a week, for a year."),
  guess("Which muscle might hardly have grown?",["Quads","Glutes","Hamstrings"],2,["Most of them grow well.","They grow, most of all if you go deep.","Right. That surprises nearly everyone."]),
  b("Your [[hamstrings]] cross both the hip and the knee. As you squat, they get longer at one end and shorter at the other, so they barely change length. In a 10-week study, they didn’t grow."),
  b("The [[quads]] straighten your knees. The [[glutes]] and inner thighs straighten your hips.",SQ),
  pt("Quads and glutes, not hamstrings","It’s a great lift, but it isn’t a whole leg day."),
  quiz("Someone’s leg day is back squats, front squats and leg press. Which lift would add the most?",["Lunges","Romanian deadlift","A deeper squat"],1,["More quads and glutes, which they have plenty of.","","It helps the glutes, but still skips the hamstrings."],"Three squats and nothing for the back of the thigh.")),
 idea("arrow-down-up","How deep?",
  b("One group squatted halfway for 10 weeks. Another went all the way down, with less weight on the bar."),
  guess("What did the deep group get more of?",["Quads","Glutes and inner thighs","Nothing, it was the same"],1,["Quads came out about even.","Right. Those work hardest at the bottom.","There was a clear difference."]),
  b("For the quads, going to about where your thighs are level seems to be enough. Past that, your hips get the extra work."),
  pt("Hip crease below the top of your knee","That’s the usual standard. Go as low as you can without your lower back rounding or your heels lifting."),
  quiz("You have long legs, and past level your lower back rounds under. What makes the most sense?",["Force it deeper","Stop just above that point","Give up squatting"],1,["Rounding under a heavy bar isn’t worth a few inches.","","You’d lose a lot over a small issue."],"Your quads still get nearly everything.")),
 idea("route","One bar, one spot",
  b("The bar is on your back. You sit down, and your chest tips forward. Is that wrong?"),
  guess("Where must the bar stay?",["Over your heels","Over the middle of your feet","Over your toes"],1,["You’d fall backward.","Right. Everything else moves to keep it there.","You’d fall forward."]),
  rc("The rep","Bar on your upper back, feet about shoulder-width, toes a bit out.","Big breath, tighten your whole middle.","Sit down between your legs, knees pushing out over your toes.","Stand up with your hips and chest rising together."),
  b("Leaning forward is normal. How much depends on how long your legs are. What isn’t normal is your hips shooting up first and leaving your chest behind."),
  pt("Heels down, bar over mid-foot","If both are true, your squat is probably fine."),
  quiz("Coming up from a squat, your hips rise fast and your chest stays low. What has it turned into?",["A deeper squat","A back lift with the bar on your neck","A front squat"],1,["Your hips are going up, not down.","","The bar is still behind you."],"Drop the weight a bit and push your chest up with your hips.")),
 quiz("You’re squatting alone in a rack. What makes failing a rep safe?",["Safety bars set just below your lowest point","Clips on the bar","A smith machine without stops"],0,["","They hold the plates on. They don’t hold you up.","If the hooks don’t catch, you’re stuck under it."],"If you can’t stand up, sit down onto the bars and crawl out."),
 idea("signpost","Must you squat?",
  b("Someone’s back hates a loaded bar. They’ve done leg press and split squats for years, and their legs are big."),
  guess("Do they need to back squat?",["Yes","No"],1,["Muscles don’t check which exercise it was.","Right. Unless they want to be good at squatting."]),
  pt("Verdict: keep one main squat","Back squat, front squat, leg press or split squat. The back squat lets you use the most weight and trains the whole body to hold it."),
  quiz("Which leg day covers the most with only two lifts?",["Back squat and leg press","Back squat and Romanian deadlift","Back squat and lunges"],1,["The same muscles twice.","","Mostly the same muscles twice."],"One bends the knees, one bends the hips."))
 ]};

const fsquat={t:"Front squat",s:[FRONT,FRONTHOW,SQHOW],
 ask:[["My wrists don’t bend that way.","Cross your arms and rest your hands on the bar, or loop straps around it and hold those. The bar sits on your shoulders, not in your hands."],["It chokes me.","It sits close to your throat. Lift your elbows and the bar rolls onto your shoulders instead."],["Is a goblet squat the same?","Same idea. Hold one dumbbell at your chest. It’s the best way to learn this."]],
 p:[
 idea("scale","Lighter bar, same legs",
  b("15 trained people did front squats and back squats. In the front squat they used less weight."),
  guess("What happened to their leg muscles?",["Worked less","Worked about as hard","Worked much harder"],1,["The bar got lighter. The muscles didn’t notice.","Right. No clear difference in the signals.","The internet says so. The sensors didn’t."]),
  b("What did drop was the squeezing force on the <b>knee joint</b>. Same muscle work, with less pressure."),
  pt("Same muscles, less load on you","The bar is lighter because your upper back can’t hold more, not because your legs are doing less.",),
  quiz("Your back squat is 200. You front squat 150 and feel like you’re wasting your time. What’s the better way to see it?",["150 is a warm-up","My legs may be working about as hard","I should stop front squatting"],1,["Not when it’s hard for 6 reps.","","There’s no sign of that here."],"Compare front squats with front squats.")),
 idea("ruler","Why it keeps you upright",
  b("In a back squat you can lean forward and still finish the rep. In a front squat, lean forward and the bar rolls off."),
  guess("What is that good for?",["Nothing, it’s just annoying","It’s a built-in form check"],1,["It’s annoying and useful.","Right. A bad rep ends itself."]),
  b("To hold the bar there, your <b>upper back</b> has to fight the whole set. For many people that’s what gives out first.",body({quadriceps:1,gluteal:2,"upper-back":2,abs:2},"Quads","Glutes, upper back, abs")),
  rc("The rep","Bar on the front of your shoulders, close to your neck.","Elbows up high, pointing forward.","Sit straight down between your heels.","Come up elbows first."),
  pt("Elbows up, chest up","The bar rests on a shelf made by your shoulders."),
  quiz("Halfway up a front squat, your elbows drop and the bar slides toward your hands. What failed?",["Your upper back","Your quads","Your grip"],0,["","If only they failed, you’d stop, but the bar would stay put.","Your hands barely hold it anyway."],"Fewer reps per set help. Sets of 3 to 6 work better than sets of 12.")),
 sort("Front squat, or back squat?",["Front","Back"],[["More weight on the bar",1],["Body stays more upright",0],["Upper back often quits first",0],["You can drop it in front of you",0],["Easier to do for 12 reps",1]],"The legs get a similar workout. What’s different is everything above them."),
 idea("signpost","Which one, and when?",
  b("Your week has two leg days. Back squats on Monday leave your lower back tired."),
  guess("What’s a smart Thursday squat?",["Back squat again","Front squat"],1,["It works, but your lower back pays twice.","Right. Your legs get more, and your lower back gets a break."]),
  pt("Verdict: swap with the back squat, or split the week","Don’t do both on one day. Pick this if your lower back complains, or if you like staying upright."),
  quiz("Which person should choose the front squat as their main squat?",["Someone training for the biggest squat number","Someone whose back squat always turns into a forward lean","Someone whose upper back gives out right away"],1,["Then they should practice the back squat.","","They’d never get a hard set for their legs."],"The bar in front won’t let them lean."))
 ]};

const legpress={t:"Leg press",s:[PRESSHOW,PRESSJUMP],
 ask:[["Where do my feet go?","Middle of the plate, about shoulder-width. A bit higher gives your hips more. A bit lower gives your knees more."],["Why can I press so much more than I squat?","You’re sitting down, the sled slides at an angle, and you don’t lift your own body. The numbers can’t be compared."],["Should I lock my knees?","Stop just short, or straighten softly. Don’t slam them straight with a heavy sled."]],
 p:[
 idea("scale","400 pounds!",
  b("Someone squats 200 pounds for 8. On the leg press they do 400 for 8."),
  guess("Did their legs get twice as strong?",["Yes","No"],1,["Same legs, same day.","Right. The machine changed the job."]),
  b("The sled runs on rails at an angle, so you only fight part of its weight. You don’t lift your own body, and nothing can tip over. All your effort goes into pushing.",body({quadriceps:1,gluteal:1},"Quads, glutes")),
  pt("All legs, no balancing","The same muscles as a squat, without your back and balance getting a say."),
  quiz("Your lower back always stops your squats before your legs are tired. What does the leg press change?",["Your legs can become the limit","Nothing","Your lower back works harder"],0,["","It changes what gives out first.","The seat is holding you."],"That’s exactly what a machine is good for.")),
 idea("trending-up","Can you jump higher?",
  b("78 students. Some squatted for 8 weeks, some did leg presses, some did neither. Then everyone jumped."),
  guess("Whose jump went up?",["Squatters","Leg pressers","Both the same"],0,["Right. And the gap was big.","A little, but it could have been chance.","That would make sense. It didn’t happen."]),
  b("Both groups trained their legs. Only one practiced standing up fast with everything working together.",bars("Jump height after 8 weeks",["Squat",12.4,"+12.4%","hi"],["Leg press",3.5,"+3.5%"])),
  pt("Machines build the engine. Free lifts teach you to drive it.","For muscle size, that doesn’t matter much. For sports, it does."),
  quiz("Which person loses the least by swapping squats for leg presses?",["A basketball player","Someone who only wants bigger thighs","Someone training for a squat contest"],1,["They need it to carry over to jumping.","","They need to practice squatting."],"Size only needs hard sets. It doesn’t care about balance.")),
 idea("arrow-down-up","The seat lifts",
  b("You lower the sled as far as you can. At the bottom, your backside curls up off the seat."),
  guess("What’s bending now?",["Only your knees and hips","Your lower back"],1,["They ran out of room.","Right. With a heavy sled on top of it."]),
  rc("The rep","Backside and lower back flat on the pad. Set the safety stops.","Feet shoulder-width, whole foot on the plate.","Lower until just before your backside lifts.","Push through your whole foot. Don’t slam your knees straight."),
  pt("Deep, until your hips start to curl","That point is yours. It’s different for everyone."),
  quiz("Someone loads 600 pounds and the sled moves 4 inches. What’s the best advice?",["Great, keep adding","Take off half and go deep","Move your feet closer together"],1,["The plates grow, the legs don’t.","","It won’t make the rep longer."],"Your muscles grow from the long, hard rep.")),
 quiz("Leg day is 4 sets of squats, 4 of leg press and 3 of lunges. Time is short. Which cut loses the least?",["Leg press","Squats and leg press","It’s all needed"],0,["","Then only lunges are left, which is a lot to lose.","All three train mostly the same muscles."],"Verdict: swap for the squat, or use it for a few last sets. No need for both in full.")
 ]};

const lunge={t:"Lunge",s:[LUNGE,ONELEG],
 ask:[["Walking lunges?","Great if you have space. They’re forward lunges without the push back, so they’re gentler on the front knee."],["How far do I step?","Far enough that your front foot stays flat and both knees bend to about 90 degrees."],["I keep wobbling.","Put your feet on two train tracks, not one tightrope. A little width fixes most wobbles."]],
 p:[
 idea("route","Forward or backward?",
  b("Step forward into a lunge, then push yourself back up. Now try it stepping <b>back</b> instead."),
  guess("Which is easier on your front knee?",["Stepping forward","Stepping back"],1,["You have to catch your falling body with that knee.","Right. Your front foot never moves, so there’s nothing to catch."]),
  b("In a forward lunge, your front leg is a brake: your body flies at it and it has to stop you. In a reverse lunge, it’s only a lift."),
  pt("Learn it backward","Reverse lunges are steadier and lean a bit more on your glutes. Forward lunges ask for more control."),
  quiz("Your front knee aches on forward lunges, but squats feel fine. What do you try first?",["Longer sets to toughen it","Reverse lunges","Jumping lunges"],1,["More of what hurts isn’t a fix.","","That’s an even harder brake."],"Same leg work, without the catching.")),
 idea("split","One leg at a time",
  b("Two legs squat 150 pounds. Now one leg does most of the work, holding two 30s."),
  guess("Does the lighter weight mean less growth?",["Yes","No"],1,["Per leg, it isn’t that light.","Right. Nine studies found one-leg and two-leg training grow muscle about the same."]),
  b("Strength is different: you get best at the version you practice. Two-leg training for a two-leg number, one-leg training for one-leg strength.",body({quadriceps:1,gluteal:1},"Quads, glutes")),
  pt("Half the weight, one leg, same growth","And your back carries far less."),
  quiz("Your home gym has only a pair of 40-pound dumbbells. Squats are too easy. What gets the most out of them?",["Squats with 40 reps","Lunges","Holding a squat"],1,["It works, but it takes forever.","","Hard, but a holding exercise is a poor swap for moving."],"One leg doing the work makes 80 pounds feel heavy again.")),
 idea("arrow-down-up","The rep, slowly",
  b("Someone lunges with tiny steps. Their front heel pops up each time."),
  guess("What’s the fix?",["A longer step","A shorter step","Heavier dumbbells"],0,["Right. Then your whole foot can stay down.","That lifts the heel even more.","That adds to the problem."]),
  rc("Reverse lunge","Stand tall, feet hip-width apart.","Step straight back, landing on the ball of your foot.","Lower until your back knee nearly touches the floor.","Push through your whole front foot to stand."),
  pt("Front foot flat, back knee straight down","The front leg does the lifting. The back one is a kickstand."),
  quiz("After lunges, your back leg’s calf is tired and your front leg feels fresh. What happened?",["You pushed off your back foot","Your step was perfect","Your weights were too heavy"],0,["","Then your front thigh would be the tired one.","That would tire the front leg first."],"Think of standing up <i>out of</i> the front foot.")),
 quiz("You already do Bulgarian split squats. Do you need lunges?",["Yes, they train other muscles","Not really, they do the same job","Yes, for your hamstrings"],1,["Same muscles, one leg at a time.","","Neither is a strong hamstring exercise."],"Verdict: swap with any one-leg squat. One of them a week is a good idea.")
 ]};

const bss={t:"Bulgarian split squat",s:[BSSHOW,BSSLOAD,BSSTRAIN,ONELEG],
 ask:[["Why does everyone hate it?","You do every set twice, it burns, and your balance is tested when you’re out of breath. It’s also very effective."],["Laces down or toes tucked?","Whichever is steadier. It doesn’t change the exercise."],["How high is the bench?","About knee height or lower. Too high pulls on the front of your back hip and arches your back."]],
 p:[
 idea("weight","What’s the back leg doing?",
  b("One foot in front, one foot behind you on a bench. Researchers put scales under both."),
  guess("How much did the front leg carry?",["About half","About 85%","All of it"],1,["It looks shared. It isn’t.","Right. The back leg is a kickstand.","Close, but the back foot helps a little."]),
  b("So a 170-pound person with two 30s puts nearly 200 pounds on <b>one leg</b>.",bars("Who carries the weight",["Front leg",84,"84%","hi"],["Back leg",16,"16%"])),
  pt("A one-leg squat with a kickstand","Heavy for the leg, light for the back."),
  quiz("You weigh 200 and hold two 25-pound dumbbells. About how much does your front leg push?",["125 pounds","210 pounds","50 pounds"],1,["That’s half. The front leg does much more than half.","","You’re lifting yourself too."],"84% of 250 is 210.")),
 idea("trending-up","Can it replace the squat?",
  b("18 young rugby players trained for 5 weeks. Half did back squats. Half did only these."),
  guess("Whose squat and sprint improved?",["The squatters’","The split squatters’","Both, about the same"],2,["Theirs did, but so did the others’.","Theirs did, but so did the others’.","Right. Even their back squat went up."]),
  b("It’s a small, short study. But it fits with others: legs grow and get strong from hard sets, on one leg or two.",body({quadriceps:1,gluteal:1},"Quads, glutes")),
  pt("A real main lift","Not just an extra at the end."),
  quiz("A doctor told someone to keep heavy bars off their back for a few months. What keeps their legs strongest?",["Rest until it’s over","Bulgarian split squats with dumbbells","Walking more"],1,["Their legs would shrink in the meantime.","","It’s healthy, but far too light to keep strength."],"Heavy for the leg, with nothing on the spine. (And ask the doctor if it’s okay.)")),
 idea("ruler","Find your spot",
  b("Too close to the bench, and your front heel lifts. Too far, and the front of your back hip screams."),
  guess("Quickest way to find the right distance?",["Sit on the bench and stretch one leg out","Guess and shuffle"],0,["Right. Where your heel lands is about where your foot goes.","That’s what most people do, wobbling."]),
  rc("The rep","Front foot 2 to 3 feet in front of the bench, whole foot down.","Feet on two tracks, not one line.","Drop your back knee toward the floor.","Push through your front foot. Do all reps, then switch."),
  pt("Down, not forward","Stay upright for more quads. Lean a little for more glutes."),
  quiz("On Bulgarian split squats, you feel a hard pull at the front of your back hip and little in your front leg. What do you change?",["A lower bench, or a step closer","More weight","Bounce at the bottom"],0,["","That pulls harder on the same spot.","That jerks a stretched muscle."],"The back leg should be a passenger.")),
 quiz("Which leg day makes the most sense with this lift in it?",["Bulgarian split squats, Romanian deadlifts, calf raises","Squats, leg press, lunges, Bulgarian split squats","Lunges, then Bulgarian split squats"],0,["","Four versions of one job.","Two one-leg squats in a row."],"Verdict: keep it as your one-leg squat, or as your main squat if your back dislikes bars.")
 ]};

const pistol={t:"Pistol squat",s:[PISTOL,ONELEG],
 ask:[["My heel keeps coming up.","That’s usually a stiff ankle. Put a small plate under your heel for now, and work on the ankle."],["Is it bad for the knee?","Your knee bends a lot with all your weight on it. Build up slowly, stay in control, and stop if it hurts."],["Which other move is close?","The shrimp squat, with the other foot held behind you. It’s easier on the ankle."]],
 p:[
 idea("lock","Strong, and still can’t",
  b("Someone squats 250 pounds. They try to squat on one leg with the other held out front, and fall on their backside."),
  guess("What stopped them?",["Weak legs","A stiff ankle or no balance","Weak abs"],1,["250 pounds says otherwise.","Right. Strength wasn’t the problem.","They help hold the leg up, but this isn’t the usual blocker."]),
  b("At the bottom, your knee has to go far past your toes with your heel down. If your ankle stops early, your weight stays behind your foot and you tip back."),
  pt("First your ankle, then your leg","Test it: can you sit in a deep two-leg squat, heels down, and relax?"),
  quiz("You can’t do a pistol squat, but with a small plate under your heel you suddenly can. What did you learn?",["Your ankle is the limit","Your legs are too weak","The plate did the lifting"],0,["","Your leg just did the rep.","It only tilted your foot."],"Work on the ankle while you train with the plate.")),
 idea("rotate-ccw","Start at the bottom",
  b("Most people learn it from the top: down a little, then a little more each week."),
  guess("The guide used here starts where?",["At the top","At the bottom"],1,["It calls that a common mistake.","Right. You learn the hardest spot first."]),
  b("If you only ever visit the bottom by falling into it, you never get steady there."),
  rc("The road","Sit in a deep squat on two legs until it’s comfortable.","Roll onto your back and rock forward into the squat.","Rock forward and land on one leg, hands helping.","Rise a bit higher each week, until you’re standing."),
  pt("Own the bottom first","Then the way up is just strength."),
  quiz("Your pistol squat works only if you drop fast and bounce out. What’s missing?",["Strength from a dead stop at the bottom","A longer leg out front","Better shoes"],0,["","That makes it harder to hold up, not easier to rise.","They might feel steadier, but they won’t lift you."],"Pause for a second at the bottom. If you can’t, back up a step.")),
 idea("signpost","Trick or tool?",
  b("You can do 5 pistols on each leg. To make them harder, you hold a 20-pound plate out front."),
  guess("What gets harder first?",["Your thigh’s work","Your balance"],1,["A bit, but something else runs out sooner.","Right, or your back. The leg isn’t the first to quit."]),
  b("For growing a muscle, you want the muscle to be what stops you. With pistols it’s often the ankle, the balance or the hip.",body({quadriceps:1,gluteal:1,abs:2},"Quads, glutes","Abs")),
  pt("Verdict: a goal, or a travel exercise","For plain leg size, a Bulgarian split squat is easier to load and steadier."),
  quiz("You’re in a hotel room with no weights, and you can do pistols. Best leg workout?",["A few hard sets of pistols on each leg","100 regular squats","Skip legs until you’re home"],0,["","It works a bit, but most of them are too easy to count.","You have a heavy leg exercise right there."],"One leg lifting all of you is a real load.")),
 say("A strong friend can’t do a pistol squat and thinks their legs are weak. What do you tell them?","Check the ankle first, with a deep two-leg squat","A small plate under the heel is a quick test","Learn the bottom before the way down","It’s a skill, not a measure of leg size")
 ]};

const legext={t:"Leg extension",s:[EXTSQ,EXTHIP,EXTHOW],
 ask:[["Is it bad for my knees?","For healthy knees, no. Controlled reps with a moderate weight are fine. If yours hurt here, go lighter, or skip the last bit of straightening."],["When do I do it?","After your squats, or before them if your quads never seem to get tired."],["One leg or two?","Either. One at a time stops the strong leg from doing more."]],
 p:[
 idea("target","The quad that squats forget",
  b("Your thigh has four [[quads]]. One of them, the <b>rectus femoris</b>, runs down the front and also crosses your hip."),
  guess("What does it do in a squat?",["Works the hardest","Hardly gets a workout"],1,["You’d think so. It sits right in front.","Right. It would pull your hips down while you’re trying to stand up."]),
  b("In a 5-week study of trained men, squats didn’t grow it at all. Leg extensions did. For the <b>outer</b> quad, it was the other way around: only squats clearly grew it.",body({quadriceps:1},"Quads, mostly front and center")),
  pt("Squats and extensions fill each other’s gaps","That’s rare. Most leg exercises just repeat each other."),
  quiz("Which second leg exercise adds the most to someone who already squats hard?",["Leg press","Leg extension","Front squat"],1,["It’s another squat, sitting down.","","It’s another squat."],"It’s the one that trains the quad a squat leaves alone.")),
 idea("ruler","Lean back a little",
  b("Researchers had 22 people do leg extensions in two positions: sitting straight up, and leaning well back."),
  guess("What did leaning back do after 10 weeks?",["Grew the front quad more","Grew it less","Nothing"],0,["Right, and by a lot.","The opposite.","It made a clear difference."]),
  b("That muscle crosses your hip. Lean back and your hip opens, so the muscle starts out longer. Training it stretched seems to grow it more. The outer quad didn’t care either way."),
  pt("Longer muscle, more growth","The same idea as the overhead triceps extension."),
  quiz("Your gym’s leg extension has an adjustable back rest. Which setting would you pick?",["As upright as possible","Leaning back","Folded forward over your legs"],1,["That shortens the front quad at the hip.","","That shortens it even more."],"If it can’t move, slide your hips forward a bit and hold on.")),
 idea("arrow-down-up","Kicking the stack",
  b("A lifter kicks the pad up fast, and the weights bang down."),
  guess("Which part of the rep did they skip?",["The way down and the hold at the top","None, it was heavy"],0,["Right. That’s most of the useful time.","Heavy for a split second."]),
  rc("The rep","Line up your knees with the machine’s hinge.","Back against the pad, hold the handles.","Straighten your legs with control. Pause at the top.","Lower for 2 to 3 seconds, as far as the machine allows."),
  pt("Smooth up, slow down","If the stack bangs, it’s too heavy or too fast."),
  quiz("Your hips lift off the seat at the end of each leg extension. What’s your body telling you?",["The weight is too heavy","You’re using your quads well","The pad is too low"],0,["","They need you to stay put to do their job.","That feels like pressure on your shin, not lifting hips."],"Drop a plate or two and stay in the seat.")),
 quiz("Your leg day is squats and Romanian deadlifts, and you have time for 3 more sets. What’s the case for leg extensions?",["They train the front quad, which neither of those does well","They’re a safer squat","They burn the most calories"],0,["","They don’t replace a squat.","A small muscle on a machine burns little."],"Verdict: keep 2 to 4 sets a week if you want full quads.")
 ]};

const deadlift={t:"Deadlift",s:[DLHOW,DLRDL],
 ask:[["Will it hurt my back?","Done well and built up slowly, it makes backs stronger. Most trouble comes from adding weight faster than your back can adapt."],["Mixed grip?","One palm forward, one back stops the bar rolling. Use it only on your heaviest sets, or use straps."],["Sumo or regular?","A wide stance keeps you more upright and uses your legs more. Try both and keep the one that feels strong."]],
 p:[
 idea("target","Pull, or push?",
  b("You bend over, grab a bar and stand up. Your arms are straight the whole time."),
  guess("What lifted the bar?",["Your arms","Your lower back","Your hips and legs"],2,["They’re only ropes.","It holds still. It isn’t the engine.","Right. Your back just passes the force along."]),
  b("Your [[glutes]] and [[hamstrings]] open your hips. Your [[quads]] start the bar off the floor. Your whole back holds your shape.",body({gluteal:1,hamstring:1,"lower-back":1,quadriceps:2,trapezius:2,forearm:2},"Glutes, hamstrings, back","Quads, upper back, grip")),
  pt("Push the floor away","Think of a leg press with the bar in your hands."),
  quiz("Someone tries to pull a deadlift up with bent arms. What’s the danger?",["None, it’s stronger","Their biceps take a load meant for their legs","The bar will move too fast"],1,["Bent arms get pulled straight.","","It’ll move slower, if anything."],"Keep your arms long and loose, like ropes with hooks.")),
 idea("route","One inch matters",
  b("Two people lift 200 pounds. One drags the bar up their shins. For the other, it’s a few inches in front."),
  guess("Whose back works harder?",["The bar on the shins","The bar in front"],1,["That’s the easy version.","Right, and by a lot."]),
  b("Hold a gallon of milk against your stomach, then at arm’s length. Same milk. Your back feels the distance."),
  rc("The rep","Bar over the middle of your feet, about an inch from your shins.","Bend and grab it without moving it. Then bend your knees until your shins touch.","Chest up, back flat, big breath.","Stand up with the bar touching your legs. Lock your hips, don’t lean back."),
  pt("Bar over mid-foot, against your legs","Most deadlift problems start with a bar that’s too far away."),
  quiz("Your deadlift swings forward as it leaves the floor. Where was the bar before you pulled?",["Too close","Too far forward","Too high"],1,["Then it would scrape your shins.","","That changes where you start, not the swing."],"It swings toward your balance point, then you chase it.")),
 idea("shield","Hips up, chest down",
  b("The bar is stuck to the floor. Your hips shoot up. Now your legs are straight and you’re bent over like a crane."),
  guess("Who’s lifting now?",["Your legs","Your back"],1,["They just finished their part without moving the bar.","Right. All of it."]),
  b("A flat back under load is fine. A back that’s <b>bending while it lifts</b> is what you want to avoid."),
  pt("Hips and chest rise together","If you can’t keep that, the weight is too heavy today."),
  quiz("Rep 5 of your deadlift set starts to round your lower back. You planned 8. What do you do?",["Grind out 3 more","Put the bar down","Do them faster"],1,["Tired and rounded is how people get hurt.","","That makes it round more."],"The set ends when your back stops being flat.")),
 idea("signpost","The tax",
  b("After 4 hard sets of deadlifts, you feel flat for the rest of the day. After 4 sets of leg curls, you feel fine."),
  guess("What’s the catch with deadlifts?",["They don’t build muscle","They tire you out a lot for the muscle you get"],1,["They do. They train a lot at once.","Right. Great for strength, expensive to recover from."]),
  pt("Verdict: keep for strength, optional for size","If you only want bigger glutes and hamstrings, a Romanian deadlift costs less. Two to four hard sets a week is plenty."),
  quiz("Your goal is bigger hamstrings, and your lower back is always sore. What’s the best plan?",["More deadlifts","Leg curls and lighter Romanian deadlifts","Only squats"],1,["More of what’s wearing you out.","","Squats hardly train the hamstrings."],"Same target, with less for your lower back to pay."))
 ]};

const rdl={t:"Romanian deadlift",s:[RDLHOW,DLRDL,NORDGROW],
 ask:[["How low do I go?","Until your hamstrings stop you. For most people the bar ends just below the knees or mid-shin. Touching the floor isn’t the goal."],["Dumbbells or a bar?","Both work. Dumbbells are easier to keep close to your legs."],["I feel it in my lower back.","A little is normal, since it holds you up. If it’s all you feel, the bar is drifting away from you, or it’s too heavy."]],
 p:[
 idea("arrow-down-up","A deadlift that never lands",
  b("In a deadlift you start on the floor and bend your knees a lot. Here you start standing, keep your knees almost still, and push your hips <b>back</b>. That’s a [[hinge]]."),
  guess("What do you feel stretching?",["Quads","Hamstrings","Calves"],1,["Your knees hardly bend, so they rest.","Right. Like a rubber band getting longer.","A bit, if your feet tilt up."]),
  b("Your [[hamstrings]] run from your hip to your knee. When your hips go back and your knees stay put, they’re pulled long and have to pull you back up.",HINGE),
  pt("This is a hinge","Fold at the hips, not at the waist. Knees stay soft."),
  quiz("On the way down in a Romanian deadlift, your knees keep bending until your thighs are nearly level. What did you do?",["A squat","A perfect hinge","A leg curl"],0,["","In a hinge, the hips travel and the knees don’t.","That’s your heel coming to your backside."],"Send your hips toward the wall behind you.")),
 idea("scan-search","Fair fight?",
  b("21 men did both deadlifts with the <b>same</b> weight. The hamstring signal came out the same. The quads worked more than twice as hard in the regular deadlift."),
  guess("So which one is <i>more about</i> hamstrings?",["The regular deadlift","The Romanian deadlift"],1,["It gives them the same, plus a lot of other work.","Right. Same for the hamstrings, less for everything else."]),
  b("That’s the useful part. If you want your hamstrings to be what stops you, use the lift where the other muscles do less.",bars("Quad signal, same weight",["Deadlift",59,"59%"],["Romanian",25,"25%","hi"])),
  pt("Same target, less noise","The Romanian deadlift points the work at the back of your legs."),
  quiz("Your quads are fried from squats, but you want to train your hamstrings and glutes. Which hinge is best?",["Regular deadlift","Romanian deadlift"],1,["Your quads would have to start every rep.",""],"Your knees barely bend, so your quads mostly rest.")),
 idea("ruler","How low is low?",
  b("A flexible friend touches the plates to the floor. You try it, and your back rounds."),
  guess("Where should you stop?",["At the floor, like them","Where your hips stop moving back"],1,["Their hamstrings are longer than yours.","Right. After that, only your back is bending."]),
  rc("The rep","Stand tall, bar against your thighs, knees soft.","Push your hips back. The bar slides down your legs.","Stop when your hips can’t go back any more.","Drive your hips forward to stand."),
  pt("Your hips decide the depth","When they stop, you’ve reached the bottom."),
  quiz("In a Romanian deadlift, how can you tell from the side that a rep went too low?",["The hips stopped, but the back kept bending","The bar passed the knees","The knees are slightly bent"],0,["","That’s normal for most people.","They should be."],"Going lower with your back adds no hamstring work.")),
 quiz("Your leg day has squats and leg curls. What does adding a Romanian deadlift give you that you don’t have?",["Hamstrings and glutes working from the hip, stretched","More quads","Nothing new"],0,["","It hardly uses them.","A curl bends the knee. This one opens the hip."],"Verdict: keep. For most people it’s the best single lift for the back of the legs.")
 ]};

const thrust={t:"Hip thrust",s:[HIPHOW,HIPSQUAT],
 ask:[["The bar hurts my hips.","Use a thick pad or a folded mat. It should press on the crease of your hips, not on your stomach."],["Do I have to use a bar?","No. A dumbbell, a band or one leg at a time all work."],["Glute bridge or hip thrust?","A bridge starts from the floor, so it’s shorter. The thrust, with your back on a bench, moves farther."]],
 p:[
 idea("scale","The glute showdown",
  b("34 beginners trained for 9 weeks. Half did squats. Half did hip thrusts, the lift famous for building [[glutes]]."),
  guess("Whose glutes grew more?",["Hip thrusts, by a lot","Squats, by a lot","About the same"],2,["That’s what the ads say.","Squats held their own, but didn’t win.","Right. Similar growth, both ways."]),
  b("The big gap was elsewhere. Squats also grew the thighs, and hip thrusts barely did."),
  pt("Same glutes, different company","A squat brings your thighs along. A hip thrust leaves them alone.",),
  quiz("You have time for one leg lift and want both thighs and glutes to grow. What do you pick?",["Hip thrust","Squat"],1,["Your glutes would grow. Your thighs mostly wouldn’t.",""],"It gave the same glute growth plus the thighs.")),
 idea("target","When it’s the better choice",
  b("Now flip it. Your thighs are already sore, or already as big as you want. You’d still like stronger glutes."),
  guess("Now which?",["Squat","Hip thrust"],1,["Your thighs would get the work you’re avoiding.","Right. It aims at one muscle.",]),
  b("You’re on your back with your knees bent, so your hamstrings are too short to pull well. Most of the push comes from the glutes.",body({gluteal:1,hamstring:2},"Glutes","Hamstrings")),
  pt("A glute lift with few passengers","It’s also easy on your lower back and knees."),
  quiz("Who gets the most from adding hip thrusts?",["Someone who squats and deadlifts and still wants more glutes","Someone who wants bigger thighs","Someone who wants a better squat"],0,["","They hardly grew in this study.","Squatting improved the squat more."],"More glute sets without tiring anything else.")),
 idea("arrow-down-up","The fake lockout",
  b("At the top, someone’s belly is pointing at the ceiling and their ribs are flared."),
  guess("What finished that rep?",["The glutes","The lower back"],1,["They ran out before the end.","Right. It arched to get the last few inches."]),
  rc("The rep","Shoulder blades on the edge of a bench, feet flat.","Chin tucked, ribs down.","Drive through your heels until your body is level.","Squeeze for a second. At the top, your shins are straight up and down."),
  pt("Hips up, ribs down","Look at your knees, not the ceiling. That keeps your back quiet."),
  quiz("You feel hip thrusts mostly in the back of your thighs. What’s the first thing to check?",["Your feet are too far away","The bar is too light","The bench is too soft"],0,["","That makes it easier, but it doesn’t move the work.","It’s comfort, not muscle."],"Bring your feet in until your shins stand up straight at the top.")),
 quiz("Your week has squats, Romanian deadlifts and lunges. A friend says you must add hip thrusts for your glutes. What’s fair?",["They’re right, nothing else grows glutes","It’s optional, since those lifts already train them","Hip thrusts are useless"],1,["All three of yours do.","","They grew glutes just fine."],"Verdict: optional. Add it if glutes are your goal, or swap it in when squats bother you.")
 ]};

const legcurl={t:"Leg curl",s:[SEATED,CURLHOW],
 ask:[["My gym has only the lying one.","It works well too. In the study it still grew the hamstrings by about 9%. Just use it."],["My calves cramp.","Common. Let your feet relax instead of pointing your toes, and go a bit lighter."],["No machine at all?","Lie on your back with your heels on a ball or towel and pull them in, or try Nordic curls."]],
 p:[
 idea("ruler","Sit down or lie down?",
  b("20 people trained one leg on a <b>seated</b> curl and the other on a <b>lying</b> curl, for 12 weeks."),
  guess("Which leg’s hamstrings grew more?",["Seated","Lying","Same"],0,["Right. About half as much again.","It’s the more famous one, but it lost.","There was a clear gap."]),
  b("Same machine idea, same effort. Only the hips were different.",bars("Hamstring growth in 12 weeks",["Seated",14.1,"14.1%","hi"],["Lying",9.3,"9.3%"])),
  b("Sit down and bend forward. Feel the back of your thigh tighten? Your [[hamstrings]] cross your hip, so sitting stretches them. The curl then works them while they’re long."),
  pt("Sit to stretch, then curl","If you have the choice, take the seated machine."),
  quiz("You’re on the seated leg curl. Which small change makes your hamstrings longer at the start?",["Lean back","Lean forward a bit","Point your toes"],1,["That opens the hip and shortens them.","","That works your calves, not your hip."],"More bend at the hip, more stretch behind the thigh.")),
 idea("split","Hip or knee?",
  b("You already do Romanian deadlifts for your hamstrings. So why curl?"),
  guess("What does the deadlift never ask them to do?",["Straighten the hip","Bend the knee"],1,["That’s exactly what it does.","Right. Your knees hardly move."]),
  b("Your hamstrings do two jobs: open the hip and bend the knee. One part of them, the short head, <b>only</b> crosses the knee. No deadlift can reach it.",body({hamstring:1,calves:2},"Hamstrings","Calves")),
  pt("One hinge plus one curl","Together they cover the whole muscle."),
  quiz("Which pair trains the hamstrings most completely?",["Romanian deadlift and regular deadlift","Romanian deadlift and leg curl","Seated curl and lying curl"],1,["Two hip exercises.","","Two knee exercises."],"One for each end of the muscle.")),
 idea("arrow-down-up","The bouncing pad",
  b("Someone curls fast, their hips jump off the pad, and the weight slams down."),
  guess("What’s the hamstring missing?",["The slow way down","The fast way up"],0,["Right. It’s where you can fight the most weight.","Speed isn’t what it needs."]),
  rc("The rep","Knees lined up with the machine’s hinge.","Thigh pad snug, back against the seat.","Pull your heels down and back as far as they go.","Take about 3 seconds to let them up, until your legs are nearly straight."),
  pt("One second in, three seconds out","And all the way out. The stretched end is the good end."),
  quiz("You’re short on time and can do only half of each leg curl. Which half do you keep?",["The half with straighter legs","The half with bent knees"],0,["","That’s where the muscle is short."],"Training a stretched muscle seems to grow it well. Better still, do both halves.")),
 quiz("Leg day is squats, leg press and leg extensions. What does it need most?",["Another quad lift","A leg curl or a hinge","Nothing"],1,["That would be four.","","The whole back of the thigh is missing."],"Verdict: keep. 3 to 6 sets a week, seated if you can.")
 ]};

const nordic={t:"Nordic curl",s:[NORDHOW,NORDIC,NORDGROW],
 ask:[["Will I be sore?","Yes, very, the first time. Start with 2 sets of 3 to 5. It gets much better after a week or two."],["What holds my feet?","A partner, a loaded bar with a pad, or a strap. It has to be solid, because it holds nearly all of you."],["I can’t come back up at all.","Almost nobody can at first. Catch yourself with your hands and push off the floor."]],
 p:[
 idea("shield","The injury stopper",
  b("Pulled hamstrings are one of the most common injuries in sprinting sports. Researchers gathered 15 studies with 8,459 athletes."),
  guess("Teams that added Nordic curls had how many hamstring injuries?",["About the same","About 10% fewer","About half as many"],2,["It made a real difference.","Much better than that.","Right. One simple exercise."]),
  b("Hamstrings usually tear while they’re <b>braking</b>: your leg swings forward in a sprint, and they have to stop it. This exercise is all braking.",bars("Hamstring injuries",["Without",100,"100"],["With Nordics",49,"49","hi"])),
  pt("Train the brakes","If you sprint, play ball sports or kick, this is the best reason to do it."),
  quiz("Who has the strongest reason to do Nordic curls?",["Someone who plays soccer every week","Someone who only lifts and walks","Someone who swims"],0,["","They rarely brake a fast leg.","The water does the braking."],"Sprinting and kicking are where hamstrings tear.")),
 idea("arrow-down-up","Falling as slowly as you can",
  b("You kneel with your ankles held down, body straight, and lean forward. Your hamstrings are all that keep you from hitting the floor."),
  guess("When do they lose?",["At the start","Partway down","Never"],1,["You’re nearly upright. That’s easy.","Right. The farther you lean, the longer the lever.","Everyone falls at some point."]),
  rc("The rep","Kneel on something soft, ankles held tight.","Body straight from knees to head. Squeeze your backside.","Lean forward as slowly as you can.","When you can’t hold it, catch yourself and push back up."),
  pt("The slow fall is the exercise","Coming back up by yourself is for much later."),
  quiz("During Nordic curls, a friend bends at the hips and sticks their backside out. What did that do?",["Made it easier by shortening the lever","Trained the glutes more","Made it safer"],0,["","It took work away.","It just skips the hard part."],"Straight from knees to shoulders keeps the full weight on.")),
 idea("trending-up","From 2 inches to the floor",
  b("Day one: you lean 2 inches and drop like a tree."),
  guess("How do you make it easier but keep the full path?",["Go faster","Hold a band, or roll a big ball in front of you","Bend your hips"],1,["Then you’re just falling.","Right. It takes some of your weight.","That changes the exercise."]),
  b("Use a bit less help each week. Watch how far you get before you drop. That distance is your progress."),
  pt("Measure how far, not how many","3 to 5 slow reps are enough. More just makes you sore."),
  quiz("Week 1, you lose it a quarter of the way down. Week 6, halfway, for the same 5 reps. Is that progress?",["No, the reps are the same","Yes, you’re holding a much harder position"],1,["Look at where, not how many.",""],"The farther down, the heavier it gets.")),
 quiz("You don’t play sports, and your gym has a good seated leg curl. Do you need Nordic curls?",["Yes, everyone does","No, the machine does the job and is easier to adjust","Yes, for your quads"],1,["Their big win is for sprinting sports.","","They’re on the other side of your leg."],"Verdict: keep if you sprint or play. Otherwise, a fine swap when there’s no machine.")
 ]};

const calf={t:"Calf raise",s:[CALFSTAND,CALFRANGE,CALFHOW],
 ask:[["My calves never grow.","Some people’s are stubborn. First check that you do full, slow, hard sets. Most people bounce through easy ones."],["How many reps?","8 to 20 works. What matters is that the last few are hard."],["Does walking or running train them?","A little, but it’s many easy reps. They need hard sets like any other muscle."]],
 p:[
 idea("scale","Standing against sitting",
  b("14 people trained one calf standing and the other sitting, for 12 weeks."),
  guess("How did the big outer calf muscle do?",["Same","Standing won by a mile","Sitting won"],1,["It wasn’t even close.","Right. 12% against less than 2%.","The opposite."]),
  b("Your calf has two layers. The top one crosses your <b>knee</b>. Bend your knee and it goes slack, so it can’t pull well.",bars("Growth of the outer calf",["Standing",12.4,"12.4%","hi"],["Sitting",1.7,"1.7%"])),
  b("The deeper layer, the <b>soleus</b>, doesn’t cross the knee. It grew about 2 to 3% either way.",body({calves:1,"left-soleus":1,"right-soleus":1},"Calves")),
  pt("Straight knees grow the calf you can see","If you do only one, stand."),
  quiz("Your gym has only a leg press and a seated calf machine. How do you train the big calf muscle?",["The seated machine, but heavier","Calf raises on the leg press with nearly straight legs","It can’t be done"],1,["Your knees are bent, whatever the weight.","","You just need straight legs and something to push."],"The knee decides, not the machine.")),
 idea("arrow-down-up","The half that matters",
  b("42 women did calf raises for 8 weeks. One group did the full movement. One did only the <b>bottom</b> half, one only the <b>top</b>."),
  guess("Who grew most?",["Full movement","Bottom half","Top half"],1,["Sounds right, but no.","Right. The stretched half.","That group grew the least."]),
  b("So the part most people skip is the best part.",bars("Growth of the inner calf",["Bottom half",15.2,"15.2%","hi"],["Full",6.7,"6.7%"],["Top half",3.4,"3.4%","lo"])),
  pt("Heel below your toes","Stand on a step so your heels can drop. On flat ground, the best part is missing."),
  quiz("You’re too tired for full calf raises, but you still have 5 reps in you if you shorten them. Which part do you do?",["Little pulses at the top","From the deep stretch to halfway","Bouncing in the middle"],1,["That’s the half that grew the least.","","Bouncing lets your tendon do the work, like a spring."],"Stay low, where the muscle is long.")),
 idea("repeat","Bouncing on a spring",
  b("Watch people at the calf machine: 25 fast bounces, done in 15 seconds."),
  guess("What’s doing the work?",["The calf muscle","Mostly the tendon"],1,["Less than it seems.","Right. Your Achilles tendon stores and returns the bounce."]),
  rc("The rep","Balls of your feet on a step, knees straight.","Sink until you feel a strong stretch.","Hold it for 1 to 2 seconds. That kills the bounce.","Rise as high as you can, then lower for 3 seconds."),
  pt("Pause at the bottom","If you can’t pause there, take weight off."),
  quiz("With a 2-second pause at the bottom, your calf raises drop from 25 reps to 11. What happened?",["You got weaker","The spring is gone, so the muscle has to do it","The pause is a mistake"],1,["Your muscle is the same as a minute ago.","","It’s what makes them count."],"11 real ones beat 25 bounces.")),
 quiz("You squat, hinge and curl your legs every week. Are your calves covered?",["Yes, squats train them","No, they need their own exercise","Only if you go barefoot"],1,["They mostly just hold you steady there.","","Shoes aren’t the problem."],"Verdict: keep, if you care about calves. Nothing else on leg day does this job.")
 ]};

GYM.legs=[squat,fsquat,legpress,lunge,bss,pistol,legext,deadlift,rdl,thrust,legcurl,nordic,calf];
})();
