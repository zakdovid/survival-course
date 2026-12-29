// Gym, module 2: Push, from shoulder press to planche. Bench press to chest fly are in gym.js.
(()=>{
const {idea,b,guess,rc,pt,quiz,sort,say,body,bars}=GYM.kit;
const SIGNAL=["Shoulder signals in 4 lifts, 13 men","https://pmc.ncbi.nlm.nih.gov/articles/PMC7706677"];
const STAND=["Standing or seated, barbell or dumbbells, 15 men","https://www.bisp-surf.de/Record/PU201311007613"];
const OHP=["How to: overhead press (StrongLifts)","https://stronglifts.com/overhead-press/"];
const PIKE=["How to: pike push-up (Antranik)","https://antranik.org/pike-pushups/"];
const PIKE2=["How to: pike push-up (NASM)","https://www.nasm.org/resource-center/exercise-library/pike-push-up"];
const HSPU=["How to: handstand push-up (CrossFit)","https://www.crossfit.com/essentials/hspu-and-you-master-the-movement"];
const LATGROW=["Lateral raises, dumbbells or cable, 8 weeks","https://www.frontiersin.org/journals/physiology/articles/10.3389/fphys.2025.1611468/full"];
const LATHOW=["How to: lateral raise","https://experiencelife.lifetime.life/article/break-it-down-the-lateral-raise/"];
const CLOSE=["Close or wide grip, best single lift, 27 people","https://pmc.ncbi.nlm.nih.gov/articles/PMC5968970"];
const CLOSEHOW=["How to: close-grip bench press (NASM)","https://www.nasm.org/resource-center/exercise-library/close-grip-bench-press"];
const GRIP=["Grip width in 12 competitive lifters","https://pmc.ncbi.nlm.nih.gov/articles/PMC5504579"];
const TRI=["Bench press or triceps extensions, 10 weeks (StrengthLog summary)","https://www.strengthlog.com/bench-press-is-not-enough-for-maximal-triceps-growth/"];
const DOWNHOW=["How to: triceps pushdown","https://www.garagegymreviews.com/tricep-pushdown"];
const OVERHEAD=["Overhead or arms down, 12 weeks (Biolayne)","https://biolayne.com/reps/issue-4/are-you-pressing-down-your-triceps-growth/"];
const OVER2=["Overhead extensions, 21 people (Yahoo)","https://www.yahoo.com/video/want-build-bigger-triceps-overhead-113000475.html"];
const PLANCHE=["How to: planche (GMB)","https://gmb.io/planche/"];

const OVER=body({"front-deltoids":1,triceps:2,trapezius:2},"Front and side of shoulders","Triceps, upper back");
const TRIC=body({triceps:1},"Triceps");

const ohp={t:"Shoulder press",s:[OHP,SIGNAL,STAND],
 ask:[["Is it bad for my shoulders?","Not by itself. Many people press overhead for years without trouble. If raising your arms overhead already hurts, get that looked at first."],["Why is it so much lighter than my bench?","Smaller muscles do most of it, and nothing holds your body up but you. That’s normal."],["Behind the neck?","Skip it. The bar in front does the same job without forcing your arms so far back."]],
 p:[
 idea("target","Which part of the shoulder?",
  b("Your shoulder muscle has three parts: front, side and back. You want all three to grow, and you do lots of shoulder presses."),
  guess("Which part gets left out most?",["Front","Side","Back"],2,["The front works the hardest here.","The side does more than most people think.","Right. Pressing up is hardly its job."]),
  b("In 13 men, sensors showed the front working most, the side close behind, and the back barely.",bars("Shoulder press: how hard each part worked",["Front",33,"33%","hi"],["Side",28,"28%"],["Back",11,"11%","lo"])),
  b("Your [[triceps]] straighten your elbows at the top, and your upper back turns your shoulder blades so your arms can get up there.",OVER),
  pt("Front and side of the shoulders, plus triceps","It’s the main press for shoulders, the way the bench is for chest."),
  quiz("Someone’s only shoulder exercise is the shoulder press. Which other lift would fill the biggest hole?",["Incline bench press","Rear shoulder fly","Another shoulder press with dumbbells"],1,["That gives the front even more work.","","Same parts again, with other handles."],"The back of the shoulder needs pulling, not pressing.")),
 idea("route","Your head is in the way",
  b("The bar starts on the front of your shoulders. It has to finish right above them. There’s a chin in between."),
  guess("What should move?",["The bar, around your face","Your head and chest, out of the way"],1,["That sends the weight forward, where it’s hardest to hold.","Right. Lean back a little, then come back under it."]),
  b("A bar travelling in a loop pulls you forward the whole way. A straight line keeps it over the middle of your feet, so your muscles only fight its weight."),
  rc("The rep","Bar on your front shoulders, hands just outside them, forearms straight up and down.","Lock your knees and squeeze your backside.","Lean back slightly and press straight up past your face.","Once it clears your head, move your body forward under it. Finish with straight arms."),
  pt("The bar goes straight, you move around it","At the top, the bar is over your shoulders and the middle of your feet."),
  quiz("At the top of your shoulder press, the bar ends up in front of your forehead and pulls you onto your toes. What do you fix?",["Move your body forward under the bar","Take a wider grip","Press faster"],0,["","A wide grip makes the press weaker and doesn’t bring you under the bar.","Speed won’t change where it ends."],"“Head through the window” is how coaches often say it.")),
 sort("Clean shoulder press, or cheating?",["Clean","Cheating"],[["Knees locked",0],["A little knee dip first",1],["Back bent like a bow",1],["Wrists straight",0],["Bar over mid-foot at the top",0]],"A knee dip lets your legs throw the bar. A big back bend turns it into an incline press and loads your lower back."),
 idea("layers","Where does it fit?",
  b("Your push day has bench press and incline bench press. You want to add the shoulder press.",OVER),
  guess("Which one does it repeat the most?",["Flat bench press","Incline bench press","Neither"],1,["It shares helpers with the flat bench, but the lead muscle is different.","Right. The steeper the bench, the closer it gets to this.","They all share the front shoulder and triceps."]),
  b("Presses sit on a line from flat to straight up. Flat is mostly chest. Straight up is mostly shoulders. In between is a mix of both."),
  pt("Verdict: keep one overhead press","One chest press and one overhead press cover most pushing. Add incline only if you want more upper chest."),
  quiz("Your shoulders are always tired before your push day ends: bench, incline, shoulder press, dips. What’s the smartest cut?",["Shoulder press","Incline bench press","Every press but one"],1,["Then nothing trains the side of the shoulder.","","That’s more than you need to lose."],"It sits between two lifts you already do, so you lose the least."))
 ]};

const dbohp={t:"Dumbbell shoulder press",s:[STAND,OHP,SIGNAL],
 ask:[["Which way should my palms face?","Forward is common. Turning them partly toward each other is easier on some shoulders. Both are fine."],["Do I need a back rest?","It helps you lift more, because your middle isn’t the limit. Without it, your stomach and back work harder to hold you up."],["Should the dumbbells touch at the top?","No need. Stop with your arms straight and the weights over your shoulders."]],
 p:[
 idea("scale","Sit down, lift more",
  b("Fifteen trained men found their best dumbbell shoulder press sitting down and standing up. Same dumbbells, same arms."),
  guess("Standing, they lifted...",["About 10% less","The same","About 10% more"],0,["Right. Staying upright costs you something.","Something else had to work when they stood.","Your legs don’t help if your knees stay locked."]),
  b("Standing, there’s no bench holding you still. Your stomach, back and legs have to stop you tipping, and they can only hold so much."),
  b("Dumbbells also came out a bit behind the bar: about 7% less, standing.",bars("Best single press, standing",["Barbell",100,"100%","hi"],["Dumbbells",93,"93%"])),
  pt("The wobblier the setup, the lighter the weight","That isn’t weakness. Part of your strength is spent on balance."),
  quiz("Your best seated dumbbell press is a pair of 50s. Going by this study, about what would you manage standing?",["A pair of 55s","A pair of 45s","A pair of 30s"],1,["Standing takes a little away.","","That’s far more than 10%."],"10% off 50 is 45.")),
 idea("zap","Lighter, but louder",
  b("Now the odd part. The lightest version, standing with dumbbells, gave the <b>strongest</b> signal in the front of the shoulder."),
  guess("Does that prove it builds the biggest shoulders?",["Yes","No"],1,["A signal is a clue, not a result.","Right. Nobody measured growth here."]),
  b("What it does show: less weight doesn’t have to mean less work for the shoulder. Each arm steadies its own dumbbell, and some of that work lands on the shoulder."),
  b("The barbell had its own win. Standing with a bar, the [[triceps]] signal was about 39% higher than with dumbbells.",OVER),
  pt("Bar for triceps and big numbers. Dumbbells for shoulders.","A small tilt either way, not a different exercise."),
  quiz("Your triceps are sore from yesterday, but you want to press overhead. Which version spares them more?",["Barbell, standing","Dumbbells","A barbell with a narrow grip"],1,["In the study, that gave the triceps the most work.","","A narrow grip leans on the triceps even more."],"With dumbbells you can’t push out against a bar, so the triceps help less.")),
 idea("arrow-down-up","How far down?",
  b("One person stops with the dumbbells at the top of their head. Another lowers them to their shoulders."),
  guess("Who’s doing the better rep?",["Top of the head","Down to the shoulders"],1,["That skips the bottom half, which is the hard half.","Right. All the way down, all the way up."]),
  rc("The rep","Kick the dumbbells up to your shoulders one knee at a time.","Forearms straight up and down, elbows slightly in front of you.","Press up until your arms are straight and the weights are over your shoulders.","Lower slowly until they’re back beside your shoulders."),
  pt("Full reps before heavier ones","If you can only do the top half, the dumbbells are too heavy."),
  quiz("Halfway through a set of dumbbell shoulder presses, your lower back starts to arch off the bench. What’s the best move?",["Finish the set quickly","Use lighter dumbbells","Lean back even more"],1,["The arch gets bigger as you tire.","","That turns it into an incline press."],"The arch is your body hunting for chest muscle to help.")),
 idea("signpost","Bar or dumbbells?",
  b("You already do the barbell shoulder press every week. A friend says to add the dumbbell one too."),
  guess("What does adding it change most?",["Nothing much, just more sets","It works a whole new muscle"],0,["Right. It’s the same press.","Look at the picture. It’s the same muscles."]),
  pt("Verdict: swap, don’t stack","Dumbbells suit you if you train alone, if one arm is stronger, or if the bar bothers your wrists. The bar suits you if you want to add small weights and track a number."),
  quiz("One of your arms always lags on the barbell press. Why might dumbbells help?",["They’re lighter, so it’s easier","The strong arm can’t take over for the weak one","They train different muscles"],1,["Easier isn’t the goal.","","It’s the same muscles."],"Each arm has to lift its own share."))
 ]};

const pike={t:"Pike push-up",s:[PIKE,PIKE2],
 ask:[["Can it replace the shoulder press?","For a good while, yes. Once you can do sets of 10 with your feet up high, you need a harder version, like the handstand push-up."],["My hamstrings are too tight for the shape.","Bend your knees. Your hips need to be high, but your legs don’t need to be straight."],["Elbows in or out?","In between. Keep your forearms close to straight up and down."]],
 p:[
 idea("split","One push-up, two exercises",
  b("Do a push-up. Now walk your feet toward your hands until your hips point at the ceiling, and do another."),
  guess("What changed?",["It got easier","The work moved to your shoulders","Your abs do it now"],1,["For most people it gets harder.","Right. You’re now pressing more overhead than forward.","They hold you still, but they aren’t pressing."]),
  b("Your muscles don’t know where the floor is. They only know which way your arms push <b>compared with your body</b>. Fold at the hips and “down” turns into “overhead”.",OVER),
  pt("A shoulder press without weights","Flat body: chest. Folded body: shoulders. The more folded, the more shoulder."),
  quiz("In a pike push-up, your hips slowly sink until your body is nearly flat. What have you turned it into?",["A handstand push-up","A regular push-up","A plank"],1,["For that, your hips would have to go up.","","Your arms are still bending."],"Lower hips send the work back to your chest.")),
 idea("route","Where does your nose go?",
  b("You’re upside down in an L shape. You bend your arms and your head goes toward the floor."),
  guess("Where should it land?",["Right between your hands","In front of your hands","Behind your hands"],1,["That’s the common mistake. Your elbows end up in a weak spot.","Right. Hands and head make a triangle.","Then you’d be moving away from the press."]),
  b("If your head drops straight between your hands, your forearms tip over. If it moves <b>forward</b> as it goes down, your forearms stay upright and push straight into the floor."),
  rc("The rep","Hands shoulder-width apart, hips high, body in an L.","Look at your feet and tighten your stomach.","Lower for 2 to 3 seconds, head moving forward and down.","Push back along the same path."),
  pt("Lower into a triangle","Two hands and your nose are the three corners."),
  quiz("Someone moves their hands closer to their feet halfway through a set of pike push-ups, and the reps feel easier. What happened?",["Their shoulders warmed up","They shortened the movement","They got a better angle"],1,["Muscles don’t get fresher mid-set.","","A better angle would feel harder on the shoulders, not easier."],"Keep the hands where they started, about a meter from your feet.")),
 idea("trending-up","No plates to add",
  b("You can do 3 sets of 10. With a barbell you’d add 5 pounds. Here you only have a chair."),
  guess("How do you make it harder?",["Feet on the chair","Hands on the chair","Go faster"],0,["Right. More of you lands on your hands.","That takes weight off your hands.","Faster mostly makes it sloppier."]),
  b("The guide goes up in steps: feet on the floor, then a chair, then something higher. It suggests staying at each height for about <b>six weeks</b>, so your joints keep up with your muscles."),
  pt("Raise your feet to add weight","Same idea as plates, just made of furniture."),
  quiz("You did pike push-ups with your feet on a chair for two weeks and got strong fast. Your elbows feel achy. What fits the guide best?",["Move to a higher surface now","Stay on the chair a few more weeks","Switch to handstand push-ups"],1,["Muscles are often ready before joints are.","","That’s a much bigger jump."],"Six weeks per height gives your elbows and shoulders time.")),
 say("A friend trains at home with no weights and says they can’t work their shoulders. What do you tell them?","A push-up with the hips high turns into a shoulder press","Head moves forward, so it makes a triangle with the hands","Raise the feet to make it harder","Move up slowly so the joints keep up"),
 quiz("You have a barbell and a rack, and you already do the shoulder press. What is the pike push-up best for?",["A must, on the same day","A stand-in when you travel, or a step toward the handstand push-up","Building more chest"],1,["It repeats the press you just did.","","It’s made to move the work away from the chest."],"Verdict: swap it in when there’s no weight around, or if you want the handstand version.")
 ]};

const hspu={t:"Handstand push-up",s:[HSPU,PIKE,OHP],
 ask:[["Do I need to balance freely first?","No. Almost everyone starts with their feet on a wall. Balance is a separate skill."],["What about kicking with the legs?","That’s the kipping version. It lets you do more reps with less strength. Learn the strict one first."],["My wrists hurt in a handstand.","Warm them up first, and build up slowly. Holding low bars keeps your wrists straight and often feels better."]],
 p:[
 idea("weight","The heaviest thing you own",
  b("A 170-pound person can shoulder press 95 pounds. They kick up to a wall and try a handstand push-up."),
  guess("What are they trying to press?",["About 95 pounds","About half their weight","Nearly all 170 pounds"],2,["The wall doesn’t care about their gym number.","That’s closer to a push-up on the knees.","Right. Only the wall is helping, and only with balance."]),
  b("In a push-up, your feet carry about a third of you. Upside down, your hands carry nearly everything. That’s why it’s such a big jump.",bars("What a 170-pound person presses",["Push-up",109,"109 lb"],["Handstand push-up",165,"nearly 170","hi"])),
  pt("A shoulder press with your whole body","The same muscles as a shoulder press, at close to your full weight."),
  quiz("Your best shoulder press is 100 pounds and you weigh 180. Is a full handstand push-up likely today?",["Yes, body weight is easier","No, the gap is too big","Only if you lean on the wall more"],1,["A pound is a pound, even if it’s you.","","The wall helps with balance. It lifts almost nothing."],"Close the gap first, with pike push-ups or a heavier press.")),
 idea("trending-up","Four gates",
  b("People get stuck on this one because they try it, fail, and try again. The guide used here gives you gates to pass first."),
  rc("Before your first one","Solid regular push-ups.","Pike push-ups, then with your feet raised.","Holding still against a wall in a handstand.","Lowering slowly, with control, all the way down."),
  guess("Which would you guess is skipped most?",["Regular push-ups","The slow lowering","The wall hold"],1,["Most people have those.","A fair guess, and it’s the one that protects your neck.","People like this part."]),
  b("Lowering is easier than pushing up, so you can practice it before you can do a full rep. It trains the same muscles through the same path."),
  pt("Lower first, press later","The guide’s signal to move up: 10 to 15 clean reps of the easier version, and 5 to 10 slow lowers of 3 seconds."),
  quiz("You can lower yourself from a wall handstand in 3 controlled seconds, for 3 reps. You can’t push back up. What next?",["Keep building the slow lowers and raised pike push-ups","Drop faster and bounce up","Try once a day until it works"],0,["","A bounce lands on your head.","Failing over and over teaches you little."],"You’re on the right road. You just need more reps of it.")),
 idea("shield","Your neck is under there",
  b("At the bottom, your head meets the floor. Your whole body is above it."),
  guess("How should your head touch?",["Rest on it for a second","A light tap, still held up by your arms","Never at all"],1,["That stacks your weight on your neck.","Right. Your arms are holding you the whole time.","A tap is fine. It shows you went all the way down."]),
  rc("The rep","Hands just outside your shoulders, body straight against the wall.","Lower slowly so your hands and head form a triangle.","Elbows point back, not out to the sides.","Tap the top of your head on a pad, then press."),
  pt("Tap, don’t land","If you can’t control the way down, you’re not ready for that rep."),
  quiz("On rep 4 of handstand push-ups, the last few inches turn into a drop onto the mat. What should you do?",["Stop the set there","Get a thicker mat and carry on","Do one more to finish strong"],0,["","The mat softens it, but your neck still takes the load.","A tired rep upside down isn’t worth it."],"Losing the slow lower is the sign the set is over.")),
 idea("signpost","Worth the trouble?",
  b("You want bigger shoulders. You have a full gym."),
  guess("Is this the best tool?",["Yes, it’s the hardest","Not really"],1,["Hard to learn isn’t the same as better at building muscle.","Right. A bar lets you pick any weight you like."]),
  b("With a bar you can add 5 pounds. Here, your body is one fixed weight, so it’s either too much or, one day, not enough. What you get instead is a great skill that needs no gear."),
  pt("Verdict: a goal, not a must","Do it because you want to be able to. For plain shoulder size, a shoulder press gets there with less fuss."),
  quiz("Who should pick handstand push-ups over a shoulder press?",["Someone who trains at home and loves learning skills","Someone in week one of the gym","Someone with a sore neck"],0,["","They should build up to it.","This is the last thing to do with a sore neck."],"The skill is the reward. Your shoulders grow on the way."))
 ]};

const lat={t:"Lateral raise",s:[LATHOW,LATGROW,SIGNAL],
 ask:[["How heavy should I go?","Lighter than you’d think. If you have to swing, it’s too heavy. Sets of 10 to 20 work well."],["Is it safe for my shoulders?","Usually. If it pinches, bring your arms slightly forward instead of straight out to the side, and stop a little lower."],["Can I do them often?","Yes. They’re small and don’t wear you out, so they fit at the end of almost any day."]],
 p:[
 idea("ruler","The 15-pound struggle",
  b("Someone who presses 120 pounds overhead picks up two 15-pound dumbbells, lifts them out to the sides, and shakes by rep 10."),
  guess("What’s going on?",["They’re tired","Their arms are long levers","The side of the shoulder is a weak spot"],1,["It happens on a fresh day too.","Right. The weight is a whole arm away from the joint.","It’s small, but that isn’t the main reason."]),
  b("Hold a hammer near its head and it’s light. Hold it by the end of the handle and it wants to drop. Your straight arm is the handle, and your shoulder is the hand holding it."),
  b("Only the side of your shoulder is in a good spot to do this lift. There’s no chest or [[triceps]] to share it.",body({"front-deltoids":1,"back-deltoids":1,trapezius:2},"Side of shoulders","Upper back")),
  pt("Small weight, long lever, one muscle","That’s why 15 pounds can be plenty."),
  quiz("Partway through your lateral raises, you bend your elbows to 90 degrees and suddenly it’s easy. Why?",["Your shoulders warmed up","The weight moved closer to your shoulders","Your biceps took over the lifting"],1,["A warm-up doesn’t happen in one rep.","","They hold the bend, but they don’t lift your arm out."],"Shorter lever, easier lift. Keep one small bend the whole time.")),
 idea("layers","Doesn’t pressing cover it?",
  b("Your bench press and shoulder press both train your shoulders. So why bother with this?"),
  guess("Which lift gave the side of the shoulder the strongest signal?",["Bench press","Shoulder press","Lateral raise"],2,["It was the weakest of the three, by far.","Close, but not quite.","Right, just ahead of the shoulder press."]),
  b("The bench barely touched it. And the lateral raise also got twice as much out of the <b>back</b> of the shoulder as the shoulder press did.",bars("Signal in the side of the shoulder",["Lateral raise",30,"30%","hi"],["Shoulder press",28,"28%"],["Bench press",5,"5%","lo"])),
  pt("It fills the gap that presses leave","If you mostly bench, the side of your shoulder is nearly untouched."),
  quiz("Which push day needs lateral raises the most?",["Shoulder press, then dips","Bench press, incline press, push-ups","Handstand push-ups, then pike push-ups"],1,["The shoulder press already works the side.","","Both of those press overhead, so the side gets work."],"Three chest presses leave the side of the shoulder almost alone.")),
 idea("arrow-down-up","How high?",
  b("One person stops when their arms are level with the floor. Another swings the weights up past their ears."),
  guess("Whose shoulders got more out of it?",["Level with the floor","Past the ears"],0,["Right. Past there, other muscles and momentum take over.","Most of that height came from the swing."]),
  rc("The rep","Stand tall, dumbbells at your sides, a small bend in your elbows.","Lift out to the sides until your arms are level with the floor.","Pause for a moment.","Lower slowly. Slower than you want to."),
  pt("Level, and slow on the way down","If your body rocks or your shoulders climb to your ears, go lighter."),
  quiz("Your neck is more tired than your shoulders after lateral raises. What’s the likely cause?",["You’re shrugging the weights up","You’re lowering too slowly","Your elbows aren’t bent enough"],0,["","Slow lowering is good for the shoulder.","A longer arm makes it harder, but it doesn’t move the work to your neck."],"Think “push the weights away from you”, not “up”.")),
 idea("scan-search","Is the cable better?",
  b("Videos say cables beat dumbbells here, because a cable pulls on the muscle the whole way."),
  guess("In a real 8-week test, which grew more shoulder?",["Cable","Dumbbells","No difference"],2,["It sounds right, but it didn’t show up.","Dumbbells held their own, but didn’t win.","Right. Same growth."]),
  b("24 trained people used a cable for one arm’s worth of training and dumbbells for the other. Both sides grew about 3 to 5%."),
  pt("Verdict: keep it, with whatever is free","One of the few small lifts most people should do. Pick the tool you can do well."),
  quiz("The cable machine at your gym always has a line. What should you do for lateral raises?",["Wait, cables are better","Use dumbbells and get on with it","Skip them today"],1,["Tested over 8 weeks, they weren’t.","","No need to lose the sets."],"A set you do beats a perfect set you’re waiting for."))
 ]};

const close={t:"Close-grip bench press",s:[CLOSEHOW,CLOSE,GRIP,TRI],
 ask:[["Should my hands touch?","No. A very narrow grip bends your wrists and gains you nothing. Slightly inside your shoulders is enough."],["Do my elbows stay in?","Yes, closer to your sides than in a normal bench. That happens by itself with a narrower grip."],["Will it help my bench?","Probably, because it’s nearly the same lift. It’s a good second bench day."]],
 p:[
 idea("ruler","Move your hands in",
  b("You move your hands from wide to shoulder width and bench again. The triceps should take over, and the weight should crash. Right?"),
  guess("In 27 trained people, how much did their best lift drop?",["About 5%","About 25%","About 50%"],0,["Right. Far less than most people expect.","That’s what you’d expect if it were a different lift.","It’s still mostly a bench press."]),
  b("If it were truly an arm exercise, the number would fall off a cliff. It didn’t, because your chest is still doing a big share.",bars("Best single lift",["Wide grip",193,"193 lb"],["Close grip",183,"183 lb","hi"])),
  pt("Still a bench press","Your hands moved a few inches. The muscles are the same ones, with a small tilt toward triceps."),
  quiz("You bench 200 pounds with your normal wide grip. About what should you expect with a close grip?",["Around 100","Around 190","Around 220"],1,["That would be a completely different lift.","","A narrow grip isn’t stronger for most people."],"5% off 200 is 190.")),
 idea("scan-search","Is it a triceps lift?",
  b("Everyone calls this a triceps exercise. Researchers put sensors on 12 competitive lifters using wide, medium and narrow grips."),
  guess("What happened to the triceps signal?",["Much higher with a narrow grip","No clear change","Lower with a narrow grip"],1,["That’s the usual story, but it didn’t show up.","Right. The grip hardly mattered to it.","It didn’t drop either."]),
  b("There’s a second catch. All benching leaves out the <b>long head</b>, the big part of your triceps on the inside of your arm. In a 10-week study, people who only benched barely grew it.",body({triceps:1,chest:1,"front-deltoids":2},"Triceps, chest","Front shoulders")),
  pt("The name promises more than the lift gives","It’s a chest and triceps press. It doesn’t replace a real triceps exercise."),
  quiz("Someone does bench press and close-grip bench, and nothing else for arms. After a year, what’s most likely small?",["Their chest","The long head of their triceps","Their front shoulders"],1,["It gets hit by both lifts.","","They help in both lifts."],"Pressing doesn’t reach it well, whatever the grip.")),
 idea("hand","How close is close?",
  b("Three people try it. One has their thumbs touching. One is just inside shoulder width. One uses their normal grip."),
  guess("Who’s doing it right?",["Thumbs touching","Just inside the shoulders","Normal grip"],1,["That bends the wrists hard and wobbles.","Right. Close enough to change it, wide enough to be strong.","That’s just the bench press."]),
  rc("The rep","Hands just inside your shoulders, about 10 to 15 inches apart.","Shoulder blades back and down, feet planted.","Lower to your lower chest with your elbows near your sides.","Press up until your arms are straight."),
  pt("Wrists straight over elbows","If your wrists bend back or ache, move your hands out an inch or two."),
  quiz("Your wrists hurt during close-grip bench. Your hands are 6 inches apart. What do you try first?",["Wrist wraps","Hands a few inches wider","Hands touching, for a stronger triangle"],1,["Those hide the problem.","","That bends them even more."],"6 inches is narrower than almost anyone needs.")),
 idea("signpost","Where it earns a spot",
  b("Monday you bench. You want to press again on Thursday without doing the exact same thing."),
  guess("Is close-grip a good Thursday lift?",["Yes","No"],0,["Right. Close enough to help, different enough to feel new.","It works well there. It’s only wasteful on the <i>same</i> day."]),
  pt("Verdict: swap, never stack","Good as a second bench day, or if a wide grip hurts your shoulders. On the same day as the bench press, it’s mostly more of the same."),
  quiz("You’ve finished 4 hard sets of bench press and want to give your triceps something new. What’s best?",["Close-grip bench press","Overhead triceps extension","Dips"],1,["That’s mostly the lift you just did.","","Another press for chest and triceps."],"It trains the long head, which none of the presses reach well."))
 ]};

const down={t:"Triceps pushdown",s:[DOWNHOW,TRI,OVERHEAD],
 ask:[["Rope or bar?","Either. A bar is easier to load heavy. A rope lets your wrists turn freely. Use the one your elbows like."],["How far from the machine?","About a step back, so the cable runs close to straight down."],["Heavy or light?","Moderate. Too heavy and your shoulders and body weight start to do the pushing."]],
 p:[
 idea("target","One joint",
  b("Bench press, push-ups and dips all bend two joints: shoulder and elbow. Stand at a cable, pin your elbows to your sides and push down."),
  guess("How many joints move now?",["One","Two","Three"],0,["Right. Only your elbows.","If your shoulders stay still, only one does.","That would be quite a mess."]),
  b("Straightening your elbow is the [[triceps]]’ whole job. So when only the elbow moves, there’s nobody to hide behind. No chest, no shoulders.",TRIC),
  pt("Only the elbow moves, so only the triceps work","Lifts like this are called isolation lifts."),
  quiz("Near the end of your pushdowns, you lean over the bar and your elbows swing forward and back. Who joined in?",["Your shoulders and body weight","Your biceps","Nobody, that’s good form"],0,["","They bend the elbow. They can’t help straighten it.","Two joints are moving now."],"Once your elbows travel, it’s a clumsy press.")),
 idea("split","Three heads, not one",
  b("The triceps has three parts. The long head sits on the inside of your arm and is attached to your shoulder blade. The other two only cross the elbow."),
  guess("Presses grow the outer part well. What did they miss in a 10-week study?",["The long head","Nothing"],0,["Right. It barely grew.","One part was left behind."]),
  b("Extensions grew the long head, but did little for the outer part. Presses did the opposite. They fit together like two halves."),
  pt("Press plus extension covers the triceps","One without the other leaves a gap."),
  quiz("Your push day is bench press and shoulder press. You add one triceps lift. Which kind fills the gap?",["Another press, like dips","An extension, where only the elbow moves"],1,["That trains the part your presses already cover.",""],"Presses handle the outer part. Extensions handle the long head.")),
 idea("arrow-down-up","Half reps look strong",
  b("A lifter stacks the whole machine and moves the rope 5 inches."),
  guess("What are they missing?",["The top half, where the elbow is bent","Nothing, it’s heavy"],0,["Right. That’s a big part of the exercise.","Heavy and short isn’t the same as hard."]),
  rc("The rep","Elbows at your sides, hands up near your chest.","Push down until your arms are fully straight.","Hold for a second.","Let your hands rise slowly, all the way back up. Elbows don’t move."),
  pt("From bent to straight, elbows nailed down","If your elbows drift, take off a plate."),
  quiz("Your pushdown is stuck at 60 pounds, but your hands only rise to your belly button. What makes it better training?",["Add 10 pounds","Same weight, hands all the way up to your chest","Go faster"],1,["More weight will shorten it even more.","","Speed lets the weight do the work."],"More distance with the same weight is progress too.")),
 idea("signpost","Pushdown or overhead?",
  b("You have time for one triceps extension. One has your arms at your sides. The other has them over your head."),
  guess("In a 12-week test, which grew more triceps?",["Arms down","Arms overhead","Same"],1,["That was the smaller one.","Right, and by a good margin.","There was a clear gap."]),
  pt("Verdict: swap for overhead if you do only one","The pushdown is still a fine lift, and easier on your shoulders. If raising your arms hurts, this is your extension."),
  quiz("Who should pick pushdowns over overhead extensions?",["Someone whose shoulders hurt with arms overhead","Someone who wants the most growth from one lift","Someone who doesn’t press at all"],0,["","For them, overhead looked better.","They’re missing more than one lift."],"A good lift you can do beats a better one that hurts."))
 ]};

const overhead={t:"Overhead triceps extension",s:[OVERHEAD,OVER2,TRI],
 ask:[["Dumbbell, cable or bar?","All work. The 12-week study used a cable. One dumbbell held in both hands is the easiest to set up."],["My elbows hurt.","Go lighter with more reps, and warm up with a few easy sets. If they keep hurting, use pushdowns for a while."],["Is that the same as a skull crusher?","Close. There you lie down and lower the bar toward your forehead. Your arms are partly overhead, so it sits in between."]],
 p:[
 idea("ruler","Same elbow, different growth",
  b("21 people trained both arms for 12 weeks. One arm did extensions with the elbow <b>down</b> by the side. The other did them with the elbow <b>overhead</b>. Same sets, same effort."),
  guess("Which arm’s triceps grew more?",["Arm down","Arm overhead","No difference"],1,["It could use more weight, and still lost.","Right. About 40% more growth.","There was a clear winner."]),
  b("Even stranger: the overhead arm used <b>less weight</b>.",bars("Triceps growth, compared",["Arm down",100,"100"],["Overhead",140,"140","hi"])),
  b("The long head of the [[triceps]] is attached to your shoulder blade. Raise your arm, and it’s pulled long before you even start. Training a muscle while it’s stretched seems to be a good way to grow it."),
  pt("Arm up, long head stretched","Less weight, more growth. The position did the work."),
  quiz("A friend switches from pushdowns to overhead extensions and has to drop from 60 pounds to 45. They’re worried. What do you say?",["Go back, heavier is better","Normal, and still a good trade","Do half reps to keep 60"],1,["In the study, the lighter arm grew more.","","That gives away the stretched part."],"Weight only compares within the same lift.")),
 idea("arrow-down-up","Where the good part is",
  b("You’re pressing a dumbbell up from behind your head. It’s heavy at the bottom, so you start skipping the bottom."),
  guess("What did you just cut?",["The part that stretches the triceps","The part that doesn’t matter"],0,["Right. That’s the reason to do it overhead at all.","It’s the most useful part of this lift."]),
  rc("The rep","Hold one dumbbell with both hands, arms straight overhead.","Keep your upper arms close to your ears.","Lower behind your head until your elbows are fully bent.","Straighten your arms. Ribs down, no arching."),
  pt("Go all the way down behind your head","Only your forearms move."),
  quiz("On overhead extensions, your ribs flare and your lower back arches. What’s the best first fix?",["Tighten your stomach and use less weight","Hold your breath longer","Only do the top half"],0,["","That won’t bring your ribs down.","That throws out the stretch."],"Sitting against a back rest helps too.")),
 sort("Does it train the long head of the triceps well?",["Yes","Not really"],[["Overhead extension",0],["Bench press",1],["Pushdown",0],["Push-ups",1],["Dips",1]],"Extensions reach it. Presses mostly grow the outer part. The dip wasn’t in the study, but it’s a press like the others."),
 idea("layers","Too much triceps?",
  b("Push day: bench press, shoulder press, dips, pushdowns, overhead extensions. Your elbows ache."),
  guess("How many of those work the triceps?",["Two","Three","All five"],2,["Presses count too.","Don’t forget the presses, all of them.","Right. Every one."]),
  b("Presses count for about half a set each for the triceps. So by the time you reach the last lift, they’ve already done a lot."),
  pt("Verdict: keep, as your one triceps lift","A few sets after your presses is enough for most people. You don’t need pushdowns on top."),
  quiz("You do 8 sets of pressing a week and want about 10 sets for your triceps. Count helping as half. How many extension sets do you add?",["About 2","About 6","About 10"],1,["The presses only count for 4.","","That ignores the pressing."],"Half of 8 is 4. You need about 6 more."))
 ]};

const planche={t:"Planche",s:[PLANCHE],
 ask:[["How long until I can hold one?","The guide says anywhere from under 6 months to about 2 years, depending on where you start and which version you mean."],["Will it make me big?","Your shoulders will grow some from the hard work. But if size is the goal, presses are a much faster road."],["Do I need special bars?","No. But low bars keep your wrists straight, which helps if they get sore."]],
 p:[
 idea("ruler","Holding up nothing",
  b("A planche looks like a push-up with the feet floating. Only your hands touch the floor, arms straight, body level."),
  guess("If only your feet left the floor, why does it feel ten times harder?",["Your legs are heavy","Your weight has to balance over your hands","Your abs give up"],1,["They are, but that’s only part of it.","Right. With no feet down, all of you must sit over your hands.","They have to hold, but they aren’t the first limit."]),
  b("Think of a seesaw. Your hands are the middle. Your legs stick out far on one side, so your shoulders must lean far out on the other. That lean is what your shoulders have to hold up.",body({"front-deltoids":1,chest:2,triceps:2,abs:2},"Front of shoulders","Chest, triceps, abs")),
  pt("Lean forward to balance your legs","The planche is a very hard front shoulder hold."),
  quiz("You’re in a push-up position and your feet won’t lift off. What will get them closer to floating?",["Jumping the feet up","Leaning your shoulders farther past your hands","Bending your arms"],1,["They’ll come straight back down.","","That turns it into a push-up."],"Lean far enough and your feet get light.")),
 idea("trending-up","Fold up small",
  b("You can’t change your weight. But you can change how far it sticks out."),
  guess("Which is easiest to hold?",["Legs straight behind you","Knees tucked to your chest","Legs wide apart"],1,["That’s the hardest one.","Right. Everything is close to your hands.","In between. Wide legs are shorter than straight ones."]),
  b("So the road is a slow unfolding. Lean in a push-up position. Lean with your feet raised. Tuck with one knee, then both. Open the tuck. Then legs wide. Then straight."),
  pt("Same skill, longer lever","Each step pushes your weight a bit farther from your hands."),
  quiz("You can hold a tuck planche for 10 seconds. What’s a sensible next step?",["Straight legs","Moving your knees a little away from your chest","Adding a weight vest"],1,["That skips several steps.","","You haven’t used up your own length yet."],"A few inches of knee makes a real difference.")),
 idea("calendar-days","Practice, don’t grind",
  b("Two people train it. One holds until they collapse. The other does 8 short tries of 3 to 5 seconds, resting in between."),
  guess("Who’s closer to what the guide advises?",["Holding until collapse","Eight short tries"],1,["The last ugly seconds teach your body the ugly version.","Right. Good seconds only."]),
  rc("A session","Warm up your wrists for 5 minutes. Don’t skip this.","8 tries of 3 to 5 seconds at your new level.","Build to 5 holds of 10 seconds, then 5 holds of 20.","Then move up. At most 3 days a week at first."),
  pt("Short, clean holds","Arms locked, shoulders in front of your wrists. When the shape breaks, that try is over."),
  quiz("Your wrists ache every time you train the planche. What does the guide say to do?",["Push through, they’ll toughen up","Stop, and build your wrists up first","Train it every day so they adapt"],1,["Joints toughen slowly, and pain is the warning.","","More of what hurts, more often."],"Wrists are the usual thing that ends planche training early.")),
 say("A friend sees a planche video and wants to try it tomorrow. What do you tell them?","It’s mostly the front of the shoulders, with straight arms","Start with leaning, then a tuck","Short, clean holds, not long ugly ones","Months to years, and wrists come first"),
 quiz("Which person should put the planche in their week?",["Someone who loves skills and already has solid push-ups and healthy wrists","Someone who wants bigger shoulders as fast as possible","Someone new to training with 2 hours a week"],0,["","A shoulder press gets there with less time.","Push-ups and presses give them far more for those hours."],"Verdict: skip it, unless the skill itself is what you want.")
 ]};

GYM.push=[ohp,dbohp,pike,hspu,lat,close,down,overhead,planche];
})();
