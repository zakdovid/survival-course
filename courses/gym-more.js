// Gym, modules 6 and 7: other kinds of training, then mobility and recovery.
(()=>{
const {idea,b,guess,rc,pt,quiz,sort,say,body,bars}=GYM.kit;
const {ACSM,METS,ROM}=GYM.src;
const METSPORT=["Energy cost of sports (2024 Compendium)","https://pacompendium.com/sports/"];
const METRUN=["Energy cost of running (2024 Compendium)","https://pacompendium.com/running/"];
const CDC=["How much activity adults need (CDC)","https://cdc.gov/physical-activity-basics/guidelines/adults.html"];
const TALK=["The talk test (CDC)","https://www.cdc.gov/physical-activity-basics/measuring/"];
const KICK5=["Five weeks of kickboxing, 30 men","https://pmc.ncbi.nlm.nih.gov/articles/PMC4187584"];
const KICKINJ=["Injuries in Muay Thai, 152 people","https://pmc.ncbi.nlm.nih.gov/articles/PMC1724381"];
const WRIST=["Protecting hands and wrists when punching (CUNY)","https://pressbooks.cuny.edu/homefitness/chapter/protecting-hands-wrists-and-shoulders/"];
const PUNCH=["Basic punches for beginners (CUNY)","https://pressbooks.cuny.edu/homefitness/chapter/basic-boxing-punches-for-beginners/"];
const RUNINJ=["Running injuries per 1,000 hours","https://pmc.ncbi.nlm.nih.gov/articles/PMC4473093/"];
const SPIKE=["Sudden long runs and injuries, 5,205 runners","https://pmc.ncbi.nlm.nih.gov/articles/PMC12421110"];
const RUNLIFT=["Lifting for runners, 38 studies","https://pmc.ncbi.nlm.nih.gov/articles/PMC11258194"];
const HAL=["Marathon plan, Intermediate 2 (Hal Higdon)","https://www.halhigdon.com/training-programs/marathon-training/intermediate-2-marathon/"];
const ROWTECH=["How to: rowing machine (Concept2)","https://www.concept2.com/technique"];
const ROWFIX=["Common rowing mistakes (Concept2)","https://www.concept2.com/training/improve-your-rowing-technique"];
const ROWBACK=["Back pain in rowers (World Rowing)","https://www.worldrowing.com/news/back-pain-rowing-update-current-understanding"];
const HIIT=["Intervals or steady training, 28 trials","https://link.springer.com/10.1007/s40279-015-0365-0"];
const HIITFAT=["Intervals and body fat, review of reviews","https://link.springer.com/article/10.1007/s40279-024-02070-9"];
const YOGAINJ=["Yoga injuries, 1,702 people","https://pmc.ncbi.nlm.nih.gov/articles/PMC6664709/"];
const YOGABACK=["Yoga for back pain, 21 trials (Cochrane)","https://www.cochrane.org/evidence/CD010671"];
const STRETCH=["How much stretching, 188 studies","https://unisa.edu.au/media-centre/Releases/2024/improving-flexibility-isnt-that-much-of-a-stretch--all-it-takes-is-eight-minutes-per-week"];
const ANKLE=["Ankle test and drills","https://experiencelife.lifetime.life/article/rankled-by-ankles/"];
const BRIDGE=["How to: bridge (GMB)","https://gmb.io/bridge/"];
const NOSLEEP=["One night without sleep, 13 people","https://pmc.ncbi.nlm.nih.gov/articles/PMC7785053"];
const SLEEPLIFT=["Sleep loss and performance, 77 studies","https://www.strongerbyscience.com/research-spotlight-sleep-loss/"];
const SLEEPDIET=["Short sleep on a diet, 14 days","https://breakingmuscle.com/fitness/lack-of-sleep-is-killing-your-body-composition"];
const DELOAD=["A week off in the middle of training","https://peerj.com/articles/16777"];
const BREAK=["Ten weeks off, then back","https://jyu.fi/en/news/breaks-in-resistance-training-do-not-impair-long-term-development-in-strength-and-muscle-size"];
const LIFTINJ=["Injuries in weightlifting and powerlifting","https://bjsm.bmj.com/content/51/4/211.full"];
const SORE=["Sore or injured? (Houston Methodist)","https://houstonmethodist.org/blog/articles/2020/aug/is-your-pain-just-muscle-soreness-or-a-serious-injury"];
const DOCTOR=["When to see a sports doctor (University of Utah)","https://healthcare.utah.edu/sports-medicine/when-to-see-sports-medicine-doctor"];

const kick={t:"Kickboxing",s:[METSPORT,KICK5,KICKINJ,WRIST,PUNCH],
 ask:[["Do I have to spar?","No. Many gyms run fitness classes with bags and pads only. Ask before you sign up."],["Will it build muscle?","A little in your shoulders and legs at first. After that, lifting does it far better."],["Is it real self-defense?","Classes on bags teach you to hit. Dealing with someone who hits back takes sparring and good coaching."]],
 p:[
 idea("flame","How hard is an hour?",
  b("Scientists rate activities by how many times more energy they use than sitting still. Sitting is 1. A brisk walk is about 4."),
  guess("What’s kickboxing?",["About 4","About 7","About 15"],1,["It’s a lot more than a walk.","Right. Close to an easy run.","Hardly anyone can keep that up."]),
  b("But it depends on you. Tapping a bag is under 6. Hitting it nonstop is nearly 11.",bars("Times harder than sitting",["Slow bag work",5.8,"5.8"],["Kickboxing",7.3,"7.3","hi"],["Fast bag work",10.8,"10.8"],["Run, 6 mph",9.3,"9.3"])),
  pt("Vigorous, if you make it","The bag doesn’t set the pace. You do."),
  quiz("Two people take the same class. One hits hard for the whole round. The other fixes their gloves a lot. What did the class do for them?",["The same","Very different things"],1,["Same room, different workout.",""],"You get what you put into each round.")),
 idea("zap","Power from the floor",
  b("A small person hits the bag and it jumps. A big person with huge arms hits it, and it barely moves."),
  guess("Where does the small one get it?",["Faster arms","Their legs and hips"],1,["That helps a bit.","Right. The arm only delivers it."]),
  b("Push off your back foot, turn your hip, then your shoulder, then your fist. Each part adds speed to the next, like cracking a whip."),
  rc("A straight punch","Feet about shoulder-width, one in front, knees soft.","Turn your back hip and heel as you punch.","Fist closed, thumb outside, wrist straight.","Bring it straight back to your face."),
  pt("Hips first, fist last","Tired shoulders after a class usually mean your hips stayed home."),
  quiz("After a bag round, your shoulders are dead and your legs feel fresh. What should you work on?",["Stronger shoulders","Turning your hips into each punch","Lighter gloves"],1,["They’re doing a job that isn’t theirs.","","You’d still be punching with your arms."],"Big muscles should do the big work.")),
 idea("shield","How people get hurt",
  b("In a survey of 152 Muay Thai fighters, one group got hurt far more often than the others."),
  guess("Which?",["Professionals","Beginners"],1,["They get hit harder, but they know what they’re doing.","Right, by about five times."]),
  b("Legs and feet were hurt the most. On a bag, the usual trouble is the wrist: it bends when the fist lands."),
  pt("Straight wrist, light hands, then speed, then power","Wraps help, but they don’t fix a bent wrist."),
  quiz("Week 2: your wrist folds when you hit the bag hard. What do you do?",["Tighter wraps, same power","Hit softer until your wrist stays straight","Switch to kicks only, forever"],1,["Wraps support it. They don’t line it up.","","That’s giving up over something you can fix."],"Add speed only when every hit lands straight.")),
 quiz("You lift 3 days a week and want to add one thing for your heart that you’ll actually keep doing. When is kickboxing a good pick?",["When you’d enjoy it more than running","When you want the most muscle","When your wrists are injured"],0,["","Lifting does that already.","Then wait, or do something without punches."],"Verdict: keep, if it’s fun. In a 5-week study beginners got fitter, faster and more flexible.")
 ]};

const run={t:"Running",s:[METRUN,SPIKE,RUNINJ,RUNLIFT,HAL],
 ask:[["Will it kill my gains?","Not at normal amounts. Do hard runs and heavy leg days on different days, and eat enough."],["How slow is easy?","You can talk in full sentences. For most people that feels almost too slow."],["Do I need special shoes?","Comfortable ones that fit. Expensive ones don’t clearly prevent injuries."]],
 p:[
 idea("triangle-alert","The run that gets you",
  b("5,205 runners were followed for 18 months. Some raised their weekly miles fast. Some did one run much longer than any in the last month."),
  guess("Which one was linked to injuries?",["The big week","The one long run"],1,["That’s the famous rule. It didn’t show up here.","Right. It was the single run, not the week."]),
  b("If a run was more than 10% longer than their longest in the past 30 days, injuries went up by about half or more. When it was over <b>twice</b> as long, they more than doubled.",bars("Risk of injury",["Up to 10% longer",100,"1x"],["10 to 30% longer",164,"1.6x"],["Twice as long",228,"2.3x","hi"])),
  pt("Compare with your longest run this month","Add a little to that, not a lot."),
  quiz("Your longest run in the past month was 5 miles. A friend invites you to a 9-mile run on Sunday. What’s the smart reply?",["“Sure, I ran 20 miles this week”","“I’ll join for 5 or so”","“Only if we go slowly”"],1,["The weekly total isn’t what protects you.","","Slow helps, but it’s still nearly double."],"10% more than 5 miles is 5.5.")),
 idea("trending-up","Slow down to speed up",
  b("A marathon plan has five runs a week. You’d think most of them are hard."),
  guess("In the plan used here, how should the longest run feel?",["Like the race","Like a chat with a friend"],1,["You’d be wrecked until Wednesday.","Right. 30 to 90 seconds a mile slower than race pace, or more."]),
  b("Easy running builds your engine and barely wears you out, so you can do a lot of it. If every run is medium-hard, you’re too tired to go long <i>and</i> too tired to go fast."),
  pt("Most runs easy, a few hard","The talk test: full sentences means easy. A few words means hard."),
  quiz("Every run, you go as fast as you can keep up, and you haven’t improved in months. What’s the best change?",["Try harder","Make most runs truly easy, and one a week hard","Run every day"],1,["You already are.","","Seven medium-hard runs is worse than five."],"Then the hard one can really be hard.")),
 idea("shield","Beginners pay more",
  b("Injuries for every 1,000 hours of running: about 8 for regular runners."),
  guess("And for beginners?",["About 4","About 8","About 18"],2,["You’d hope.","More than that.","Right. More than double."]),
  b("Your heart and lungs get fit in weeks. Your tendons and bones need months. So you feel ready before your legs are."),
  pt("Your lungs will lie to you","Go by how your legs feel the next day."),
  quiz("Week 4 of running. You’re not out of breath anymore, but your shins ache every morning. What do you trust?",["Your lungs: run more","Your shins: back off"],1,["They’re just the first part to get fit.",""],"If one spot on the bone is sharply painful, see a doctor.")),
 quiz("A runner has 2 hours a week for extra training. What does the research back most?",["Heavy lifting","More stretching","Another easy run is always better"],0,["","It hasn’t shown that kind of help.","More miles aren’t the only way to run faster."],"Across 38 studies, heavy strength training made runners faster."),
 quiz("What does running give you that lifting doesn’t?",["A big, cheap boost to your heart and endurance","Stronger upper body","Fewer injuries"],0,["","It hardly touches it.","It has its own."],"Verdict: keep some, if you like it. Two or three easy runs a week go well with lifting.")
 ]};

const row={t:"Rowing",s:[ROWTECH,ROWFIX,ROWBACK,METS],
 ask:[["What should the lever on the side be set to?","Around 3 to 5. A high number feels like a heavy boat. It isn’t a harder workout by itself."],["Can it replace back training?","No. It’s many light pulls. It’s great for your heart, not for a big back."],["How long should I row?","Start with 10 to 20 minutes, or pieces of 5 with a rest between."]],
 p:[
 idea("layers","It’s a leg machine",
  b("You sit down, grab a handle and pull. Arms and back, right?"),
  guess("What should do most of the work?",["Arms","Back","Legs"],2,["They’re the smallest part.","It swings, but it isn’t the engine.","Right. You push yourself away with your feet."]),
  b("Think of a leg press lying on its side, with a small row at the end. Your legs are the biggest muscles you have, so they should move the most.",body({quadriceps:1,gluteal:1,"upper-back":2,biceps:2,hamstring:2},"Quads, glutes","Back, arms, hamstrings")),
  pt("Push, don’t pull","Legs first, then lean, then arms."),
  quiz("After 10 minutes on the rower, your forearms and biceps are dead and your legs feel nothing. What are you doing?",["Pulling with your arms too early","Pushing too hard with your legs","Sitting too far back"],0,["","Then your legs would be the tired part.","That isn’t what tires your arms."],"Keep your arms long until your legs are almost straight.")),
 idea("repeat","Legs, body, arms. Then backward.",
  b("On the way back, someone’s knees pop up, and they have to lift the handle over them."),
  guess("What did they do too early?",["Bent their knees","Straightened their arms"],0,["Right. The handle has to pass your knees first.","That should happen first."]),
  rc("One stroke","Start: shins straight up and down, arms long, leaning a little forward.","Push with your legs, then swing back slightly, then pull to your lower ribs.","Back: arms out first, then lean forward, then bend your knees.","Take about twice as long going back as you did pushing."),
  pt("The order flips on the way home","Quick push, lazy return."),
  quiz("What comes first on the way back to the start of a rowing stroke?",["Knees bend","Arms straighten","Body leans forward"],1,["Then they’re in the way of the handle.","","That’s second."],"Arms, body, legs: the push in reverse.")),
 idea("shield","The slump",
  b("Up to half of all rowers get lower back pain in a given year. For most people it’s closer to 1 in 10."),
  guess("When does the back suffer most on the machine?",["The first 5 minutes","Long pieces, past 30 minutes"],1,["You’re fresh and sitting tall.","Right. You get tired and start to slump."]),
  b("A tired rower stops bending at the hips and starts bending at the lower back. Then does it a few hundred more times."),
  pt("Break it up","Several short pieces beat one long one. And don’t row hard right before deadlifts: your back is less ready to protect itself."),
  quiz("You want 40 minutes of rowing and your back often aches after. What’s the best plan?",["40 without stopping","4 pieces of 10, standing up in between","20, but twice as hard"],1,["That’s when the slump comes.","","Harder and tired isn’t kinder to your back."],"Same work, fresh posture each time.")),
 quiz("Your knees hurt from running, and you want hard work for your heart. Why might the rower fit?",["No pounding, and it uses your whole body","It can’t hurt you","It burns more than anything else"],0,["","Your lower back can still complain.","Effort decides that, not the machine."],"Verdict: a great swap for running. Easy is about 5 times sitting still, and hard is 11 or more.")
 ]};

const hiit={t:"Intervals",s:[HIIT,HIITFAT,METS,TALK],
 ask:[["What’s a good first session?","After an easy warm-up: 1 minute hard, 2 minutes easy, 6 times. On a bike, a hill or a rower."],["Is Tabata special?","It’s 20 seconds all-out and 10 seconds rest, 8 times. It works if it’s truly all-out. Most people can’t do that, and don’t need to."],["Is it safe?","For most people, yes. If you have heart trouble, chest pain, or haven’t moved in years, ask a doctor first."]],
 p:[
 idea("scale","Hard and short, or easy and long?",
  b("28 trials measured fitness: how much oxygen your body can use at full effort. Some people did steady training. Some did intervals: hard, rest, hard, rest."),
  guess("Who got fitter?",["Intervals by far","Steady by far","Both, with intervals a bit ahead"],2,["The ads say so. The gap was small.","It held up well, but didn’t win.","Right. Both worked."]),
  b("Both gains were big. The extra from intervals was small.",bars("Gain in fitness, compared with doing nothing",["Intervals",5.5,"+5.5","hi"],["Steady",4.9,"+4.9"])),
  pt("Not better. Shorter.","The real win is time: similar results in fewer minutes."),
  quiz("A friend enjoys 45-minute easy bike rides, three times a week. An app tells them intervals are “10 times better”. What’s true?",["They should switch","Their rides work nearly as well","Easy rides do nothing"],1,["Not if they like what they do.","","They gave big gains in the trials."],"The best plan is the one they keep doing.")),
 idea("battery-low","The rest is part of it",
  b("Someone cuts the rests between hard efforts from 2 minutes to 20 seconds, to “make it harder”."),
  guess("What happens to the hard parts?",["They get harder","They get slower"],1,["They feel harder. They aren’t.","Right. Soon it’s all one medium jog."]),
  b("The point is to spend time at a speed you couldn’t hold for long. Rest is what lets you do it again."),
  rc("Two that work","4 minutes hard, 3 minutes easy, 4 times.","1 minute hard, 2 minutes easy, 6 to 10 times.","Hard means you can only say a few words.","All your hard parts should be about the same speed."),
  pt("If the last one is much slower, you started too fast","Even efforts beat one hero lap."),
  quiz("Your six intervals went 200, 195, 180, 160, 150 and 140 meters. What do you change next time?",["Start at a pace you can repeat","Less rest","Do ten"],0,["","That makes the drop worse.","Four more slow ones."],"Aim for six that look alike.")),
 idea("flame","The afterburn",
  b("“Burns calories for 24 hours after you stop!”"),
  guess("How big is that, really?",["As big as the workout","Small"],1,["Then nobody would need the workout.","Right. It’s real, but tiny next to the session."]),
  b("When researchers compared fat loss, intervals came out only a little ahead of steady training. Food still moves the scale most."),
  pt("Do it for your heart and your schedule","Not for magic calories."),
  quiz("Someone wants to lose fat, hates intervals, and likes long walks. Best advice?",["Force the intervals","Walk, and look at the food","Do neither"],1,["They’ll quit in two weeks.","","Both walking and food help."],"The gap between the two is small. Quitting is a big one.")),
 quiz("You lift hard 4 days a week. How many hard interval days fit?",["1 or 2","4, after each lift","7"],0,["","Your legs would never recover.","That’s not hard anymore, that’s survival."],"Verdict: keep 1 a week. Make the rest of your cardio easy.")
 ]};

const yoga={t:"Yoga",s:[METS,YOGAINJ,YOGABACK,ROM],
 ask:[["Which kind should I try?","Hatha or a beginner class for slow and simple. Vinyasa if you want to keep moving. Power yoga is closer to a workout."],["I’m not flexible.","That’s a reason to go, not a reason to stay home. Use blocks and bend your knees."],["Does it count as strength training?","For a beginner, some of it does. After a few months, most poses are too light to build more."]],
 p:[
 idea("flame","Is it a workout?",
  b("Sitting still is 1. A brisk walk is about 4. Running is about 9."),
  guess("A normal yoga class?",["About 2","About 5","About 9"],0,["Right. Less than a walk.","That’s closer to power yoga.","That would be quite a class."]),
  b("Styles differ a lot.",bars("Times harder than sitting",["Hatha",2.3,"2.3"],["Vinyasa",2.7,"2.7"],["Power",4,"4"],["Run, 6 mph",9.3,"9.3","hi"])),
  b("That doesn’t make it useless. It just isn’t your cardio."),
  pt("Judge it by what it’s for","Moving well, balance, calm. Not calories, and not big muscles."),
  quiz("Someone does two hatha classes a week and nothing else. What’s most missing?",["Work for the heart, and heavier strength work","Flexibility","Balance"],0,["","That’s what the class is good at.","That too."],"Two brisk walks and two short lifting sessions would fill it.")),
 idea("scan-search","For a bad back?",
  b("Doctors often suggest yoga for back pain. 21 trials with over 2,000 people tested it."),
  guess("What did they find?",["It cures it","It helps a little, like other exercise","It makes it worse"],1,["If only.","Right. A small gain over doing nothing.","For most people, no."]),
  b("Compared with <b>other</b> back exercise, there was little difference. So the best one is the one you’ll go to."),
  pt("Moving helps. The brand matters less.","If you enjoy yoga, it’s a good choice. If you hate it, skip it without guilt."),
  quiz("Your back has been achy for months. A friend swears by yoga, but you like swimming and lifting. What’s fair?",["Yoga is the only thing that works","Regular exercise you enjoy is likely about as good","Rest until it’s gone"],1,["The trials didn’t find that.","","Moving usually beats resting for this."],"Check with a doctor if it’s bad, new, or goes down your leg.")),
 idea("shield","The safe one?",
  b("Yoga has about 0.6 injuries for every 1,000 hours. Beginner running has about 18."),
  guess("Which poses caused the most sudden trouble?",["Sitting twists","Headstands and handstands","Lying down"],1,["A few, not the most.","Right. Then deep bends.","Hopefully not."]),
  b("Power yoga had more than twice the usual rate. Speed and being tired are the same problem here as anywhere."),
  pt("Safe, except upside down","Your neck isn’t built to be stood on. Skip headstands until a good teacher shows you."),
  quiz("In class, the teacher calls for a headstand. You’ve never done one. What do you do?",["Give it a go, it’s yoga","Rest, or do an easier version","Do it against the wall, alone"],1,["This is the one place it isn’t gentle.","","The wall doesn’t take the weight off your neck."],"Nobody is counting.")),
 quiz("You lift through full, deep reps and feel loose. Do you still need yoga to stay flexible?",["Yes, lifting makes you stiff","Not for flexibility, since full-range lifting does that about as well","Yes, every day"],1,["Studies found the opposite.","","Daily is far more than anyone needs."],"Verdict: optional. Do it if it makes you feel good, which is a fine reason.")
 ]};

const stiff={t:"Stiff joints",s:[ROM,STRETCH,ANKLE],
 ask:[["Should I stretch before lifting?","A few warm-up sets of the lift itself work better. Save long stretches for after, or another time."],["Is cracking bad?","A painless pop is fine. Pain, swelling or a joint that locks is worth showing a doctor."],["Foam rolling?","It can feel good and loosens you for a few minutes. It doesn’t replace training the range."]],
 p:[
 idea("scan-search","Do weights make you stiff?",
  b("Ask anyone: lifters get tight, so they need to stretch. Researchers pooled 55 studies."),
  guess("Lifting against stretching: which gave more range?",["Stretching","Lifting","About the same"],2,["That’s the whole reason it exists. Still, no.","It didn’t win either.","Right. No clear difference."]),
  b("When you sink into a deep squat with weight, you <b>are</b> stretching. You’re also getting strong there, so your body learns it’s a safe place to go."),
  pt("Full reps are your stretching","Deep squats, full hangs, deep push-ups. Half reps don’t count."),
  quiz("Two lifters. One does deep Romanian deadlifts and full pull-ups. The other does half reps with more weight. Who needs a stretching routine?",["The deep one","The half one"],1,["They already train at the ends.",""],"Or they could just do full reps.")),
 idea("calendar-check","How little is enough?",
  b("You want to touch your toes. You have no patience."),
  guess("In 188 studies, how much stretching a week was enough for one muscle?",["8 minutes","30 minutes","An hour"],0,["Right. A little over a minute a day.","Far less.","Nobody has time for that, luckily."]),
  b("In one sitting, going past about 3 minutes per muscle added nothing useful. And it didn’t matter how you spread it over the week."),
  pt("8 minutes a week per muscle","In one spot, not all over. Pick the two that hold you back."),
  quiz("You stretch your hamstrings for 10 minutes every Sunday and nothing else. How do you get more from the same 10 minutes?",["Split it into 3 or 4 short ones","Do 20 on Sunday","Stretch harder"],0,["","Most of that is past the useful limit.","Pain makes your muscle fight back."],"Past 3 minutes in one go, you’re mostly passing time.")),
 idea("ruler","Test one thing",
  b("Your heels come up when you squat. Is it your ankles, or something else?"),
  rc("The wall test","Stand barefoot facing a wall, one foot’s toes 2 to 3 inches away.","Keep your heel down.","Bend that knee until it touches the wall.","Try both sides."),
  guess("Your knee touches with your toes 3 inches away. Are your ankles the problem?",["Yes","Probably not"],1,["That’s the normal range.","Right. Look somewhere else, like your balance or your stance."]),
  b("If you can’t reach, stand on a step and let your heels hang for 30 seconds. Do it with straight knees, then bent, a few times a day."),
  pt("Find the joint before you fix it","Stretching the wrong place changes nothing."),
  quiz("Your squat gets much deeper with small plates under your heels. Which joint was holding you back?",["Ankles","Hips","Shoulders"],0,["","Plates under your feet wouldn’t fix those.","They have little to do with depth here."],"The plates did what a looser ankle would.")),
 say("A friend plans a 45-minute stretching routine every night. What do you tell them?","Lifting through full reps does about the same","About 8 minutes a week per muscle is enough","Pick the one or two joints that limit them","Test it first, like with the wall")
 ]};

const back={t:"The backbend",s:[BRIDGE,STRETCH],
 ask:[["Is it dangerous?","Not for a healthy back that’s eased into it. Skip it for now if you have back, neck, shoulder or elbow pain that limits those movements."],["My wrists hurt.","Warm them up, and turn your hands out a little. Pushing up from a low step also bends them less."],["Do I need the full thing?","No. For most people, a half version is plenty, and it does most of the good."]],
 p:[
 idea("target","It hurts in one spot",
  b("You push up into a bridge and feel a sharp pinch in your lower back. So your back isn’t flexible enough?"),
  guess("What’s usually true?",["The lower back is too stiff","Something else is stiff, so the lower back bends too much"],1,["It’s often the one part that bends easily.","Right. It’s doing everyone else’s share."]),
  b("Picture a garden hose. If most of it is stiff, all the bend lands in one spot, and it kinks. In a bridge, that spot is your lower back."),
  b("The stiff parts are often your <b>shoulders</b>, your <b>upper back</b> and the front of your <b>hips</b>.",body({"front-deltoids":1,"upper-back":1,quadriceps:1,"lower-back":2},"What needs to open: shoulders, upper back, hips","What gets pinched")),
  pt("Spread the bend","A good backbend is a big curve, not a fold."),
  quiz("Your bridge pinches your lower back. Which stretch is most likely to help?",["Bending your lower back more","The front of your hips","Your calves"],1,["It’s already doing too much.","","They have little to do with it."],"When your hips open, your lower back can stop making up for them.")),
 idea("trending-up","Work on the parts",
  b("You could try the full bridge every day until it works."),
  guess("What does the guide here call that?",["The fastest way","A common mistake"],1,["It feels like it.","Right. You practice the kink."]),
  rc("The road","Upper back: lie back over a rolled towel, arms overhead.","Hips: kneel on one knee, backside tight, push that hip forward.","Shoulder bridge: lie down, feet flat, lift your hips.","Then push up from a low step, then from the floor."),
  pt("Fix the stiffest link first","But try the real thing now and then, to see if it’s working."),
  quiz("Your hips and upper back feel open, but your arms won’t straighten overhead in a bridge. What do you work on?",["Your shoulders","Your lower back","Your hips again"],0,["","It’ll only bend more to make up for them.","They’re already doing their part."],"If they can’t open, someone else pays.")),
 idea("arrow-up","Push up slowly",
  b("Someone throws themselves up into a bridge, hangs there, and drops."),
  guess("What are they missing?",["Control at both ends","A stronger neck"],0,["Right. Getting in and out is the exercise.","Your neck shouldn’t be carrying you."]),
  b("Squeeze your backside and push through your feet as you rise. Send your chest toward the wall behind your head, not your belly to the ceiling."),
  pt("Feet and hands carry you","A few slow ones beat one long hold."),
  quiz("During a bridge, where should you feel the most work?",["Your lower back","Backside, shoulders and upper back","Your neck"],1,["That’s the kink.","","Come down if you do."],"If it moves to your lower back, come down and make it smaller.")),
 quiz("Which person should work on backbends?",["Someone who sits all day, has no pain and would like to move better","Someone with a new, sharp back pain","Someone who only wants stronger abs"],0,["","Get that checked first.","This opens the front, it doesn’t strengthen it."],"Verdict: optional. A few minutes, two or three times a week, is enough.")
 ]};

const sleep={t:"Sleep and rest days",s:[SLEEPDIET,SLEEPLIFT,NOSLEEP,DELOAD,BREAK],
 ask:[["How many rest days do I need?","At least one or two a week for most people. Walking on them is fine and often feels good."],["Should I train after a bad night?","Usually yes, just expect a bit less. If you’re dizzy or driving to the gym half asleep, go home."],["Am I sore because it worked?","Not really. Soreness mostly means it was new. You can grow without it."]],
 p:[
 idea("scale","Same diet, less sleep",
  b("People went on the same diet for two weeks, twice. Once with 8.5 hours in bed, once with 5.5. They lost the same weight both times."),
  guess("What changed?",["Nothing","What the weight was made of"],1,["The scale said so. It was wrong.","Right. Less fat, more muscle."]),
  b("With short sleep, they lost about <b>60% more</b> of the good stuff, and less than half as much fat."),
  pt("The scale can’t see sleep","Same number, worse trade. If you’re dieting, sleep protects your muscle."),
  quiz("Two people lose 6 pounds each. One slept 8 hours a night, the other 5. Who likely looks better for it?",["The one who slept 8","The one who slept 5","Same, it’s 6 pounds"],0,["","They likely gave up more muscle.","It matters what the 6 pounds were."],"More of it was fat.")),
 idea("battery-low","One bad night",
  b("You slept 4 hours. It’s leg day."),
  guess("How much strength did you lose?",["About 3%","About 20%","About half"],0,["Right. Less than it feels like.","It feels that way.","Luckily not."]),
  b("Over 77 studies, a bad night took about 3% off a single heavy lift. Long, tiring sets suffered more, around 10%."),
  b("One night with <b>no</b> sleep also slowed muscle building by 18% the next day. That’s not a disaster once. It is if it’s every week."),
  pt("One bad night: train. A bad month: fix the sleep.","Your body forgives a night, not a habit."),
  quiz("You slept badly and your plan is 3 heavy sets of 5, then 3 sets of 20. What’s the best change?",["Skip everything","Keep the heavy sets, drop some of the 20s","Do double to wake up"],1,["You’d lose very little by showing up.","","Tired and more work is a poor mix."],"The long sets are what a bad night hurts most.")),
 idea("calendar-days","Afraid to stop",
  b("You’re going away for 10 weeks with no gym. Before that, you trained for 10."),
  guess("How long to get back to where you were?",["10 weeks","About 5 weeks","Never"],1,["Half of that.","Right. It comes back much faster than it came.","It comes back."]),
  b("In a Finnish study, people who took 10 weeks off ended up as big and strong as people who trained the same weeks without a break. They just finished later."),
  b("A planned week off is different. In a 9-week study, it didn’t add any muscle, and strength went up a bit <b>less</b>. So rest when you need it, not because the calendar says so."),
  pt("Breaks cost time, not progress","A vacation, a flu or a busy month won’t undo you."),
  quiz("You were sick for two weeks and missed training. What’s the best first week back?",["Everything you missed, twice","A bit lighter than before, then climb quickly","Start over from zero"],1,["You can’t catch up in a week.","","You didn’t lose that much."],"It’ll be back sooner than you think.")),
 say("A friend sleeps 5 hours, trains 6 days a week and isn’t growing. What do you ask them?","If they could trade one session for more sleep","If they’re dieting, since short sleep costs muscle","How their long sets feel, not only the heavy ones","If they’re afraid a few days off will undo it")
 ]};

const hurt={t:"Common injuries",s:[LIFTINJ,RUNINJ,SORE,DOCTOR,SPIKE],
 ask:[["Ice or heat?","Whichever feels better. Neither makes it heal faster in any big way."],["Should I stop completely?","Rarely. Train what doesn’t hurt, and find a version of the sore lift that doesn’t."],["What about a pop?","A painless click is common. A pop with sudden pain, swelling or weakness means see a doctor soon."]],
 p:[
 idea("scale","Is lifting dangerous?",
  b("Count injuries for every 1,000 hours. Beginner running has about 18."),
  guess("Powerlifting: huge weights, all the time?",["Around 3","Around 20","Around 50"],0,["Right. Much lower than most people think.","Far less.","It would be banned."]),
  b("These come from different studies, so take them roughly.",bars("Injuries per 1,000 hours",["Beginner runners",17.8,"18","lo"],["Regular runners",7.7,"8"],["Powerlifters",2.9,"1 to 4","hi"])),
  b("When lifters do get hurt, it’s mostly the <b>shoulder</b>, the <b>lower back</b> and the <b>knee</b>.",body({"front-deltoids":1,"lower-back":1,knees:1},"Shoulders, lower back, knees")),
  pt("Lifting is one of the safer sports","Nothing surprises you: no ball, no opponent, no holes in the road."),
  quiz("A friend wants to start exercising, but is scared weights will wreck their back. What’s the fairest answer?",["They’re right, stick to running","It can happen, but it’s less common than in running","It never happens"],1,["Beginner runners got hurt far more often.","","The lower back is one of the usual spots."],"Start light, learn the movement, add slowly.")),
 idea("zap","Sore or hurt?",
  b("The day after leg day, both your thighs ache and stairs are awful. The day after bench, one spot in the front of your right shoulder stings when you lift your arm."),
  guess("Which one should worry you?",["Thighs","Shoulder"],1,["That’s normal. It fades in a couple of days.","Right. One spot, sharp, and on one side."]),
  b("Soreness is <b>wide</b>, dull, on both sides, and gets better when you move. An injury is <b>one spot</b>, often sharp, and gets worse when you use it."),
  pt("Wide and dull, or small and sharp?","The first is training. The second is a message."),
  quiz("Two days after pull-ups, the inside of one elbow hurts when you grip a cup. What is it more likely to be?",["Normal soreness","An irritated tendon"],1,["That would be wide, dull, and in both arms.",""],"Cut back on gripping and pulling for a while, then build up again.")),
 sort("Train around it, or see a doctor?",["Train around it","See a doctor"],[["Dull ache in both thighs",0],["Numb or tingling hand",1],["Can’t put weight on it",1],["Stiff in the morning, fine later",0],["Pain for 3 weeks, no better",1]],"Numb, weak, swollen, locked, can’t carry you, or weeks without change: get it looked at."),
 idea("trending-up","Too much, too soon",
  b("Someone’s shoulder hurts. They didn’t change their form. Last month they went from 8 sets of pressing a week to 20."),
  guess("What caused it?",["Bad luck","The jump"],1,["Luck looks a lot like a jump sometimes.","Right. The muscle kept up. The tendon didn’t."]),
  b("Most gym aches aren’t one bad rep. They’re a load that grew faster than the tissue could. Muscles adapt in weeks. Tendons take months."),
  rc("What to do","Go back to what didn’t hurt: fewer sets, lighter, or a shorter range.","Swap in a close cousin, like dumbbells for the bar.","Keep training everything else.","Add a little each week, as long as it isn’t worse the next morning."),
  pt("Don’t stop. Step back.","Full rest makes the tissue weaker, and the pain returns when you do."),
  quiz("Your knee started aching after you added running, jumping and extra squats in the same week. What’s your first move?",["Stop all exercise for a month","Drop back to last month’s training, then add one thing at a time","Take painkillers and carry on"],1,["You’d come back weaker to the same problem.","","That hides the message."],"Then you’ll also find out which one it was.")),
 say("A friend’s shoulder has hurt on the bench for two weeks. They ask if they should quit lifting. What do you say?","Is it one sharp spot, and is it getting better or worse?","What went up in the last month?","Try a version that doesn’t hurt, and keep training the rest","Numb, weak, or no better after a couple of weeks: see a doctor")
 ]};

GYM.other=[kick,run,row,hiit,yoga];
GYM.mobility=[stiff,back,sleep,hurt];
})();
