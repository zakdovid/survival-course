// Gym, module 5: Core. Abs, sides and grip.
(()=>{
const {idea,b,guess,rc,pt,quiz,sort,say,body,bars}=GYM.kit;
const PLANK=["How long to hold a plank (Tom’s Guide)","https://www.tomsguide.com/how-to/plank-exercise-how-long-do-you-need-to-hold-to-work-your-abs"];
const LLPT=["The long-lever plank (Schoenfeld and Contreras)","https://www.lookgreatnaked.com/articles/long_lever_posterior_tilt_plank.pdf"];
const WHEEL=["How to: ab rollout","https://experiencelife.lifetime.life/article/break-it-down-the-ab-rollout/"];
const CRUNCH=["How to: cable crunch (Legion)","https://legionathletics.com/cable-crunches"];
const HLR=["How to: hanging leg raise","https://learn.athleanx.com/articles/abs-for-men/hanging-leg-raise-how-to"];
const LSIT=["How to: L-sit (GMB)","https://gmb.io/l-sit/"];
const SIDE=["How to: side plank (NASM)","https://www.nasm.org/resource-center/exercise-library/side-plank"];
const CARRY=["Farmer’s carry and suitcase carry, muscle signals","https://pmc.ncbi.nlm.nih.gov/articles/PMC11042841"];
const CARRYHOW=["How to: loaded carries (NSCA)","https://www.nsca.com/education/articles/nsca-coach/increase-hip-and-trunk-stability-with-loaded-carries/"];

const ABS=body({abs:1,obliques:2},"Abs","Side abs");

const plank={t:"Plank",s:[PLANK,LLPT],
 ask:[["Will it give me visible abs?","Not by itself. Visible abs come mostly from low body fat, plus abs that have been trained to grow. A plank mostly teaches them to hold."],["My lower back hurts in a plank.","Your hips are probably sagging. Squeeze your backside, tuck your hips under, and hold for less time."],["Elbows or hands?","Elbows is harder on the abs. Straight arms is the top of a push-up."]],
 p:[
 idea("calendar-check","The five-minute plank",
  b("One person holds a plank for five minutes. Another does three planks of 10 seconds, as tight as possible."),
  guess("Which does a well-known spine scientist recommend for most people?",["Five minutes","Three times 10 seconds"],1,["Impressive, but he sees little point in it.","Right. That surprises almost everyone."]),
  b("If you can hold something for five minutes, it’s easy for your muscles. You’re practicing being patient."),
  b("Your abs’ main job in daily life is to keep your spine still while your arms and legs move. A short, hard squeeze is closer to that than a long, sleepy one.",ABS),
  pt("Harder, not longer","When 30 seconds is easy, change the plank. Don’t add minutes."),
  quiz("Your plank record went from 1 minute to 4. What did you mostly gain?",["Bigger abs","Endurance at an easy hold","A stronger deadlift"],1,["The hold was too light for much growth.","","It carries over a little at best."],"Like doing 60 push-ups instead of making them harder.")),
 idea("ruler","Move your elbows two inches",
  b("Get in a plank. Now slide your elbows forward until they’re under your eyes, and squeeze your backside as hard as you can."),
  guess("How does it feel?",["The same","Much harder"],1,["Squeeze more. You’ll notice.","Right. Same body, longer lever."]),
  b("Your middle is a bridge between your elbows and toes. Move the supports farther apart and the bridge wants to sag more."),
  rc("The hard version","Elbows close together, under your face.","Straight line from head to heels.","Squeeze your backside and pull your hips under you.","10 to 30 seconds. Rest. 2 or 3 rounds."),
  pt("A longer bridge is a heavier bridge","This is how you add weight to a plank without weight."),
  quiz("A regular plank is easy for you at 45 seconds. Which change makes it train your abs harder?",["Hold for 90 seconds","Elbows farther forward, backside squeezed","Hips a little higher"],1,["More time at the same easy load.","","That takes the load off."],"You’ll be shaking by 20 seconds.")),
 sort("What does it do to a plank?",["Harder on the abs","Easier"],[["Elbows farther forward",0],["Hips up in the air",1],["Squeezing your backside",0],["Dropping to your knees",1],["Lifting one foot",0]],"A shorter bridge or higher hips lets your abs off the hook."),
 quiz("You squat and deadlift heavy, and do ab wheel rollouts twice a week. What do planks add?",["A lot, everyone needs them","Very little","They grow the abs you can’t see"],1,["Your middle already does harder versions of this.","","Rollouts reach the same ones, harder."],"Verdict: a good start, or a warm-up. Move on once it’s easy.")
 ]};

const wheel={t:"Ab wheel",s:[WHEEL,LLPT],
 ask:[["My lower back hurts after.","You went out farther than your abs could hold. Shorten it until your back stays round or flat, never arched."],["Kneeling or standing?","Kneeling. Standing rollouts are very hard, and most strong people never need them."],["I don’t have a wheel.","A barbell with round plates rolls just as well. So does a towel on a smooth floor."]],
 p:[
 idea("ruler","A plank that moves",
  b("You kneel with your hands on a wheel and roll forward. Every inch gets harder."),
  guess("Why?",["The wheel gets stuck","Your body becomes a longer bridge"],1,["It rolls fine.","Right. The farther your hands, the more your middle wants to drop."]),
  b("Your abs aren’t bending you here. They’re <b>stopping your back from arching</b>. Your [[lats]] then pull your arms back toward you.",body({abs:1,"upper-back":2,obliques:2},"Abs","Lats, side abs")),
  pt("The abs as brakes","It’s a plank with a dial: the farther you roll, the heavier it is."),
  quiz("Rolling out 2 feet is easy for you, and 4 feet makes your back sag. How far should you train?",["2 feet","About 3 feet","4 feet"],1,["Too easy to do much.","","Your lower back is holding you there."],"As far as you can go with your back flat, and a bit more each week.")),
 idea("shield","The sag",
  b("On rep 6, someone rolls all the way out. Their belly drops toward the floor, and they feel it in their lower back."),
  guess("What let go?",["Arms","Abs"],1,["They’re still straight.","Right. So the spine hangs on its joints."]),
  rc("The rep","Kneel on a pad, wheel under your shoulders.","Squeeze your backside and tuck your hips under.","Roll out slowly, arms straight. Hips move with you.","Stop before your back arches. Pull the wheel back with straight arms."),
  pt("Tuck first, then roll","If you start with an arch, it only gets bigger."),
  quiz("You want a sure way to not roll out too far on the ab wheel while learning. What works?",["Kneel facing a wall, so the wheel stops against it","Roll faster","Close your eyes and feel it"],0,["","Fast is how people fall flat.","You’ll feel it too late."],"Move back an inch or two when it gets easy.")),
 idea("signpost","Still doing planks?",
  b("You can do 3 sets of 10 clean rollouts from your knees."),
  guess("What does a 60-second plank do for you now?",["Keeps your abs growing","Not much"],1,["They’re used to far more.","Right. You’ve outgrown it."]),
  pt("Verdict: keep. One of the best ab lifts with the least gear.","2 or 3 sets, twice a week. Add one crunching move if you want your abs bigger."),
  quiz("Your lower back is sore from yesterday’s deadlifts. What’s wise with ab wheel rollouts today?",["Go farther than usual","Skip them or keep them short","Do them standing"],1,["If your abs slip, a tired back takes the load.","","That’s the hardest version there is."],"There’s always Thursday."))
 ]};

const crunch={t:"Cable crunch",s:[CRUNCH],
 ask:[["Is bending my spine safe?","For a healthy back with sensible weight, it’s fine. If you have a disc problem, ask your physical therapist, and use planks and rollouts for now."],["Will it burn belly fat?","No. Your body doesn’t take fat from the muscle you’re working. Food decides that."],["How heavy?","A weight that’s hard for 10 to 15 slow reps."]],
 p:[
 idea("route","Bow or curl?",
  b("Two people kneel at the cable. One bows down from the hips with a straight back. The other curls up like a shrimp."),
  guess("Whose abs are working?",["The bower’s","The shrimp’s"],1,["Their hips are bending. Their abs just hold.","Right. Abs pull your ribs toward your hips."]),
  b("Your abs run from your ribs to the front of your hips. When they shorten, your back <b>rounds</b>. If your back stays flat, the [[hip flexors]] did the bending.",ABS),
  pt("Ribs to hips","Think about closing a book, not bowing to a king."),
  quiz("You feel cable crunches at the top of your thighs. What are you doing?",["Bending at the hips","Curling too much","Using too light a weight"],0,["","Curling is the point.","Lighter weight wouldn’t move the feeling to your hips."],"Keep your hips still and curl from the top.")),
 idea("trending-up","Why abs need weight too",
  b("Someone does 100 crunches every night for a year. Their abs look the same."),
  guess("What would you say about 100 easy reps for biceps?",["Great plan","Too light, add weight"],1,["You’d never train an arm that way.","Right. Abs are muscles like any other."]),
  b("The cable lets you do what the floor can’t: move the pin. 10 to 15 hard reps this week, and a bit more next month."),
  pt("Train abs like a muscle, not like a punishment","Hard sets, more weight over time, days off in between."),
  quiz("You can do 50 crunches on the floor. You want your abs to be thicker. What’s the best next step?",["Work up to 100","Cable crunches you can do about 12 times","Do the 50 every morning"],1,["More of the same easy work.","","Easy, but daily."],"Same movement, with a dial.")),
 idea("arrow-down-up","Quiet arms",
  b("A lifter pulls the rope down with their arms, and sits back onto their heels."),
  guess("What moved the stack?",["Abs","Arms and body weight"],1,["They came along for the ride.","Right. Sitting back pulls the cable all by itself."]),
  rc("The rep","Kneel facing the cable. Hold the rope beside your head.","Hips high, and keep them there.","Curl your ribs toward your hips, rounding your back.","Pause, then uncurl slowly until you feel a stretch."),
  pt("Lock your hips and arms","Only your spine moves."),
  quiz("Your cable crunch jumps from 60 to 100 pounds the day you start sitting back on your heels. What does that mean?",["Your abs got stronger","Your body weight is pulling the rope","You found better form"],1,["Not overnight.","","It’s the opposite."],"Keep your hips where they started.")),
 quiz("You do ab wheel rollouts and want one more ab lift that adds something new. Why the cable crunch?",["Your abs shorten under load, instead of only holding","It trains the lower back","It burns belly fat"],0,["","It bends the other way.","No exercise picks where fat leaves."],"Verdict: optional, and the easiest ab lift to make heavier.")
 ]};

const hlr={t:"Hanging leg raise",s:[HLR],
 ask:[["My grip gives out first.","Use straps, or do them leaning on your elbows in a captain’s chair."],["Upper or lower abs?","It’s one long muscle. Curling your hips up may lean a bit more on the bottom part, but you can’t train one without the other."],["Do I have to go to the bar?","No. Toes to bar is a skill. Curling your hips up a few inches is what trains the abs."]],
 p:[
 idea("target","Lifting legs isn’t enough",
  b("You hang from a bar and lift your legs until they’re level with the floor. It burns at the top of your thighs."),
  guess("What did your abs do?",["Lifted your legs","Mostly held still"],1,["They aren’t even attached to your legs.","Right. The hip flexors lift legs."]),
  b("Your abs are attached to your ribs and your <b>hips</b>. They only shorten when your hips curl up toward your ribs. That starts about where most people stop.",body({abs:1,quadriceps:2,forearm:2},"Abs","Hip flexors, grip")),
  pt("Show your backside to the wall in front","If your hips don’t tip up, your abs are only helping."),
  quiz("Two people hang. One lifts straight legs to level and stops. The other lifts bent knees and curls their hips up. Whose abs shorten more?",["Straight legs","Bent knees with the curl"],1,["It’s harder to hold, but the hips never tipped.",""],"The curl is what counts, not how the legs look.")),
 idea("repeat","The swing",
  b("Rep 1 is clean. By rep 5, you’re a playground swing."),
  guess("What stops the swing best?",["Going faster","Stopping for a second at the bottom","Crossing your ankles"],1,["That feeds it.","Right. Kill it before it grows.","They’ll just swing together."]),
  rc("The rep","Hang with your shoulders pulled down, not up at your ears.","Bend your knees and lift them.","Keep going: curl your hips toward your ribs.","Lower slowly. Stop still, then go again."),
  pt("Slow down, dead stop","If you can’t stop, do fewer reps."),
  quiz("You do 15 swinging leg raises or 6 with a full stop each time. Which set was better for your abs?",["The 15","The 6"],1,["The swing did a lot of those.",""],"Count what the muscle did, not what the legs did.")),
 idea("trending-up","From floor to bar",
  b("You can’t do one yet."),
  guess("Easiest place to start?",["Hanging, straight legs","Lying down, curling your hips off the floor","Hanging, toes to bar"],1,["That’s near the end of the road.","Right. Same curl, with the floor helping.","That is the end of the road."]),
  b("Then leaning on your elbows in a captain’s chair with bent knees. Then hanging with bent knees. Then straighter legs."),
  pt("Bent knees are a shorter lever","Straighten them a little at a time to add weight."),
  quiz("You can do 12 hanging knee raises with a full hip curl. What’s next?",["Slightly straighter legs","20 more reps","Swinging to the bar"],0,["","That’s endurance.","Then the swing gets the credit."],"Longer legs, heavier rep.")),
 quiz("Hanging leg raise or cable crunch: who should pick the leg raise?",["Someone with a bar at home and no machines","Someone whose grip and shoulders are worn out","Someone who wants to add 5 pounds a week"],0,["","Hanging would make both worse.","The cable is much easier to load."],"Verdict: swap with the cable crunch. They both curl you up, from opposite ends.")
 ]};

const lsit={t:"L-sit",s:[LSIT],
 ask:[["My legs won’t straighten.","Tight hamstrings. Hold with bent knees and stretch them on the side."],["Floor or bars?","Bars or two chairs first. The extra height makes room for your hips. The floor is much harder."],["My thighs cramp.","That’s normal. Your hip flexors are working in a very short position. Keep the holds short."]],
 p:[
 idea("lock","Sitting on nothing",
  b("Sit on the floor, legs straight, hands beside your hips. Push down until your backside floats. Now lift your feet."),
  guess("Which part usually fails first?",["Arms","The muscles that lift your legs"],1,["They only need to stay straight.","Right. They have to hold two long legs, with nothing to rest on."]),
  b("Your [[hip flexors]] hold your legs, your abs hold your hips, and your [[triceps]] and [[lats]] push the floor away.",body({abs:1,quadriceps:1,triceps:2,"upper-back":2},"Abs, hip flexors","Triceps, lats")),
  pt("A hold for the front of your body","Hard on the muscles that lift your legs, which few gym lifts train."),
  quiz("In an L-sit, your arms are strong but your feet sink after 3 seconds. What’s the weak spot?",["Triceps","The hip flexors and abs","Your grip"],1,["You’d bend at the elbows.","","You’re pushing, not gripping."],"Seated leg lifts, hands on the floor, build exactly that.")),
 idea("trending-up","Fold, then unfold",
  b("Your legs are the weight. You can’t make them lighter."),
  guess("So how do you start?",["With straight legs for half a second","With your knees tucked in"],1,["You’d learn to fail quickly.","Right. Closer legs weigh less on you."]),
  rc("The road","Feet on the floor, push your shoulders down.","Lift one foot, then the other.","Tuck: both feet up, knees in.","One leg straight. Then both."),
  pt("Bring it close to make it light","5 to 30 seconds per hold, 3 to 5 holds, 2 to 4 days a week."),
  quiz("You can hold a tucked L-sit for 25 seconds. What’s next?",["Hold the tuck for 60 seconds","Stretch one leg out for 5 seconds at a time","Go straight to both legs"],1,["You’ve outgrown it.","","That skips a big step."],"Switch legs, so both learn it.")),
 idea("arrow-up","Shoulders like a turtle",
  b("Someone floats, but their shoulders are up at their ears and their back is round."),
  guess("What are they missing?",["Pushing down","Stronger legs"],0,["Right. They’re hanging on their shoulders.","Their legs are up. It’s the rest that’s sinking."]),
  pt("Push the floor away","Tall neck, locked elbows. You gain a few inches of space for free."),
  quiz("Your heels drag on the floor in an L-sit, even though your legs are straight and strong. What’s the quickest fix?",["Push your shoulders down harder, or use low bars","Point your toes","Lean back"],0,["","It looks nice, but your heels stay where they are.","You’d tip over backward."],"You need height, not leg strength.")),
 quiz("Someone wants a six-pack and has 10 minutes twice a week. Is the L-sit the best use?",["Yes, it’s the hardest","No, a crunch or leg raise trains the abs more directly"],1,["Hard for many reasons besides the abs.",""],"Verdict: a goal, not a must. Great for control and for other bodyweight skills.")
 ]};

const side={t:"Side plank",s:[SIDE,CARRYHOW],
 ask:[["My shoulder gets tired first.","Put your elbow right under your shoulder and push the floor away. If it still quits, start on your knees."],["Will it make my waist wider?","No. A hold like this builds very little size."],["Do I need Russian twists?","Not if you do this and a carry. Twisting fast with a weight is easy to do badly."]],
 p:[
 idea("split","The side nobody trains",
  b("Crunches, planks, leg raises. All of them work the front."),
  guess("What stops you from tipping <b>sideways</b> when you carry one heavy bag?",["The abs in front","The muscles along your side"],1,["They stop you folding backward.","Right. And front exercises hardly touch them."]),
  b("Your side abs and a deep muscle by your lower back hold you up like ropes on a tent pole. A side plank loads one side’s ropes at a time.",body({obliques:1,abs:2,gluteal:2},"Side abs","Abs, hips")),
  pt("Train not tipping over","It’s what your sides do all day: carrying, walking, standing on one leg."),
  quiz("Your ab work is cable crunches and leg raises. What’s missing?",["A third crunch","Something for your sides","Lower abs"],1,["You have two of those already.","","Leg raises cover that."],"A side plank or a one-hand carry fills the hole.")),
 idea("arrow-down-up","The slow leak",
  b("At 10 seconds you’re straight. At 40, your hips are two inches lower and you don’t feel it."),
  guess("When did the set really end?",["At 40","When your hips started to drop"],1,["The clock kept going. Your sides didn’t.","Right. After that you’re hanging, not holding."]),
  rc("The hold","Lie on your side, elbow straight under your shoulder.","Feet stacked, or one in front of the other.","Lift your hips until you’re a straight line.","Hold 20 to 30 seconds, then switch sides."),
  pt("Straight line or stop","Ask a friend, or film it. You won’t feel the sag."),
  quiz("Your left side holds a straight side plank for 40 seconds, your right for 20. How do you train it?",["40 on both","20 on both, plus one more set on the right","Only the left"],1,["The right would be sagging for half of it.","","That makes the gap bigger."],"Let the weak side set the number, then give it a bit extra.")),
 sort("Harder or easier side plank?",["Harder","Easier"],[["Knees on the floor",1],["Top leg lifted",0],["Hand on a bench",1],["Weight on your hip",0],["Feet on a bench",0]],"Shorter body or higher hands: easier. Longer lever or more weight: harder."),
 quiz("You do heavy one-hand carries twice a week. Do you need side planks?",["Yes, they’re completely different","Not really, the carry does the same job, standing up"],1,["Both keep you from tipping sideways.",""],"Verdict: swap with a one-hand carry. The plank wins when you have no weights.")
 ]};

const carry={t:"Farmer’s carry",s:[CARRYHOW,CARRY],
 ask:[["How heavy?","A common starting point is half your body weight in total, so a quarter in each hand. General fitness goal: your full body weight, half in each hand."],["How far?","10 to 30 seconds of walking, 2 to 4 rounds. Stop before your shape goes."],["Should I use straps?","No. Your grip is one of the reasons to do it."]],
 p:[
 idea("weight","The simplest lift there is",
  b("Pick up something heavy in each hand. Walk. Put it down."),
  guess("What gives out first for most people?",["Legs","Grip","Lungs"],1,["They’re built for this.","Right. Your hands can’t hold what your body can carry.","On long ones, maybe."]),
  b("Your hands hold, your upper back keeps your shoulders from being pulled down, and your middle keeps you from wobbling with every step.",body({forearm:1,trapezius:1,obliques:2,"lower-back":2,calves:2},"Grip, upper back","Side abs, lower back, calves")),
  pt("Strength you can use","Groceries, suitcases, a sleeping kid. It’s all this."),
  quiz("Your deadlift stalls because the bar slips out of your fingers. Which extra lift helps most?",["Leg press","Farmer’s carry","Biceps curls"],1,["Your legs aren’t the limit.","","They work your arms, not much of your hold."],"Heavy things, held for 20 seconds, is grip training.")),
 idea("scale","Two bags or one?",
  b("Carry 60 pounds in each hand. Or carry 60 in one hand and nothing in the other."),
  guess("Which puts more load on your spine?",["Two hands, 120 pounds","One hand, 60 pounds"],1,["That’s twice the weight, and still less.","Right. Half the weight, more load."]),
  b("With one bag, you’re about to tip over. The muscles on your <b>other</b> side have to pull hard to keep you up, and that pull squeezes your spine."),
  b("As an exercise, that’s a good thing in small doses. It’s called a suitcase carry, and it’s a side plank that walks."),
  pt("Even load for heavy, one side for abs","For hauling groceries, split them between both hands."),
  quiz("You have two 40-pound water jugs and a sore lower back. What’s easier on your back?",["One at a time, two trips","Both at once, one in each hand"],1,["Each trip pulls you sideways.",""],"Balanced weight stands you up straight.")),
 idea("arrow-down-up","Walk like nothing’s happening",
  b("Someone takes huge steps, leans back, and their shoulders hang by their ribs."),
  guess("What does good look like?",["Just like walking with empty hands","A fast shuffle, bent over"],0,["Right. Heavy in the hands, boring everywhere else.","That’s what losing looks like."]),
  rc("The carry","Pick them up like a deadlift: flat back, push with your legs.","Stand tall, shoulders down and back.","Short, quiet steps.","Put them down with a flat back too."),
  pt("Tall and quiet","Most back tweaks happen at the pick-up or the put-down."),
  quiz("Thirty seconds into a farmer’s carry, you start leaning and stomping. What do you do?",["Finish the lap","Set them down, with a flat back","Run"],1,["The last ugly part is where you trip or twist.","","Please don’t."],"Rest, then do another good one.")),
 quiz("Which small add-on covers grip, sides and upper back all at once?",["Side planks","Suitcase carries, both sides","Wrist curls"],1,["Good for the sides, nothing for the hands.","","Only the forearms."],"Verdict: keep. Five minutes at the end of a workout is enough.")
 ]};

GYM.core=[plank,wheel,crunch,hlr,lsit,side,carry];
})();
