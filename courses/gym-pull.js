// Gym, module 3: Pull. Back, rear shoulders and biceps.
(()=>{
const {idea,b,guess,rc,pt,quiz,sort,say,body,bars}=GYM.kit;
const {PULLUP,ROWS,BICEPS}=GYM.src;
const CHIN=["Pull-up or chin-up, signals in 25 people (Breaking Muscle)","https://breakingmuscle.com/fitness/pull-up-vs-chin-up-a-comparison-and-analysis"];
const PDGRIP=["Pulldown grip width tested (Breaking Muscle)","https://breakingmuscle.com/learn/wider-grip-wider-lats-science-tests-the-broscience"];
const PDPU=["Pulldowns and pull-ups compared","https://fitnessvolt.com/muscle-activity-pulldowns-pull-ups/"];
const INVROW=["How to: inverted row","https://www.masterclass.com/articles/inverted-row-guide"];
const BBROW=["How to: barbell row (StrongLifts)","https://stronglifts.com/barbell-row/"];
const ONEROW=["How to: one-arm dumbbell row (NFPT)","https://nfpt.com/proper-form-for-a-one-arm-dumbbell-row/"];
const CABROW=["How to: seated cable row","https://learn.athleanx.com/articles/back-for-men/how-to-do-seated-cable-rows"];
const CSROW=["How to: chest-supported row (StrengthLog)","https://www.strengthlog.com/chest-supported-dumbbell-row/"];
const FACE=["How to: face pull (StrengthLog)","https://www.strengthlog.com/face-pull/"];
const SIGNAL=["Shoulder signals in 4 lifts, 13 men","https://pmc.ncbi.nlm.nih.gov/articles/PMC7706677"];
const REARGRIP=["Rear fly hand position, 19 men","https://www.lookgreatnaked.com/articles/effect_of_hand_position_on_EMG_activity_of_the_posterior_shoulder_musculature.pdf"];
const REARHOW=["How to: reverse pec deck","https://barbend.com/reverse-pec-deck/"];
const CURLHOW=["How to: biceps curl","https://learn.athleanx.com/articles/how-to-do-bicep-curls"];
const CURLGRIP=["Three curl grips, 10 bodybuilders","https://pmc.ncbi.nlm.nih.gov/articles/PMC10054060"];
const HAMMER=["How to: hammer curl (Breaking Muscle)","https://breakingmuscle.com/hammer-curls"];
const MU=["How to: muscle-up (GMB)","https://gmb.io/muscle-up/"];

const PULL=body({"upper-back":1,biceps:2,"back-deltoids":2,forearm:2},"Lats and upper back","Biceps, rear shoulders, grip");
const ROW=body({"upper-back":1,trapezius:1,"back-deltoids":2,biceps:2},"Upper back and lats","Rear shoulders, biceps");

const pullup={t:"Pull-up",s:[PULLUP,CHIN],
 ask:[["What if I can’t do one yet?","Start with chin-ups, slow lowers from the top, or a band. Most people get there in weeks to months."],["Do I have to go all the way down?","Yes. Hang with straight arms before each rep. Half reps skip the hardest part."],["Is a bigger person at a disadvantage?","Yes. You lift all of yourself. Losing some fat or gaining back strength both raise the number."]],
 p:[
 idea("target","Your arms want the credit",
  b("After a set of pull-ups, your forearms burn and your biceps are pumped. So it’s an arm exercise?"),
  guess("What’s the main mover?",["Biceps","The big back muscles","Forearms"],1,["They bend your elbows, but they’re helpers.","Right. The lats do most of the lifting.","They only hold the bar."]),
  b("Your [[lats]] are wide muscles that run from your upper arms down to your lower back. When your arms are overhead, they pull your elbows <b>down to your sides</b>. That’s the whole pull-up.",PULL),
  pt("Pull your elbows down, not your chin up","Same movement, but thinking about elbows puts the back in charge."),
  quiz("Your biceps always give out first on pull-ups. Which thought gives your back more of the work?",["“Squeeze the bar harder”","“Drive my elbows into my back pockets”","“Get my chin up there somehow”"],1,["That tires your forearms sooner.","","Then your neck reaches and your back rests."],"Your lats move your upper arms. Aim at the elbows.")),
 idea("trending-up","Zero is a hard number",
  b("You can’t do one pull-up. With a weight you’d just use a lighter one. But you’re the weight."),
  guess("Which trains you for the first one?",["Hanging and wiggling every day","Starting at the top and lowering slowly","Doing the top few inches many times"],1,["It builds grip, but not much pull.","Right. You can lower more than you can lift.","That only makes you strong at the top."]),
  b("Muscles can hold back more weight than they can lift. So stand on a box, start with your chin over the bar, and take 3 to 5 seconds to come down. You trained the whole path without doing the way up."),
  b("<b>Chin-ups</b> (palms toward you) are the other shortcut. They let your biceps help more. The guide here says that at 5 chin-ups, you’re ready for a pull-up."),
  pt("Lower first, then chin-ups, then pull-ups","A band or a friend’s hand on your back also takes some weight off."),
  quiz("You can lower yourself slowly from a pull-up bar 5 times, but can’t pull up from the bottom. What’s a good next step?",["Try chin-ups, with a little help from a band","Swing your legs to get over the bar","Wait until you weigh less"],0,["","Swinging skips the part you need to train.","You can get stronger right now."],"The easier grip and the band both shrink the gap.")),
 idea("arrow-down-up","What counts as one?",
  b("Two friends both say they can do 10. One bends their arms halfway and bobs. The other hangs straight and pulls until his chin is past the bar."),
  guess("The bobber tries it the strict way. How many might he get?",["10","About 4 or 5"],1,["It’s a different exercise when you start from a dead hang.","Right. The bottom half is where most people are weak."]),
  rc("The rep","Hands a little wider than your shoulders, palms away.","Hang with straight arms, legs still.","Pull your elbows down until your chin is past the bar.","Lower under control until your arms are straight again."),
  pt("Straight arms to chin past the bar","Count only those, and your number means something."),
  quiz("Your pull-ups went from 6 to 9 in a month, but on video your arms never straighten anymore. What really happened?",["You got 50% stronger","The reps got shorter","Your grip improved"],1,["Maybe a bit, but the video tells another story.","","Possibly, but that isn’t what the video shows."],"Fewer full reps beat more half reps.")),
 quiz("You can do 3 sets of 10 clean pull-ups. By the guide in this lesson, how do you keep getting stronger?",["Aim for 30 in a row","Add a couple of pounds and drop the reps","Use a very wide grip"],1,["That’s endurance. Your heaviest pull won’t move much.","","It mostly shortens the movement and bothers shoulders."],"Hang a small weight from a belt, or hold it between your feet."),
 idea("layers","What it leaves out",
  b("Your pull day is pull-ups, chin-ups and lat pulldowns."),
  guess("What’s missing?",["Lats","Pulling toward you, instead of down","Biceps"],1,["They’re getting hit three times.","Right. All three pull from above.","They help in all three."]),
  b("Pulling <b>down</b> is mostly lats. Pulling <b>toward you</b>, like a row, gives more to the middle of your back and the rear of your shoulders."),
  pt("Verdict: keep one pull from above","Pull-up, chin-up or pulldown. Pick the one you can do for 5 to 12 hard reps, then add a row."),
  quiz("Which pull day covers the most with the least repeating?",["Pull-ups and a row","Pull-ups and pulldowns","Pull-ups and chin-ups"],0,["","The same movement, once with you moving and once with the bar moving.","The same movement with your hands turned."],"One from above, one from in front."))
 ]};

const chin={t:"Chin-up",s:[CHIN,PULLUP],
 ask:[["Pull-up or chin-up first?","Chin-up. It’s easier for most people, and it carries over to the pull-up."],["My elbows or wrists hurt.","Straight bars lock your hands palms-up, which some elbows dislike. Try rings or parallel handles so your hands can turn."],["Are palms facing each other okay?","Yes. That grip sits between the two and is often the most comfortable."]],
 p:[
 idea("rotate-ccw","Turn your hands around",
  b("You can do 5 pull-ups. You turn your palms toward your face and get 8."),
  guess("What helped?",["You rested longer","Your biceps can pull harder now","The bar got thicker"],1,["Try it in the other order. It still happens.","Right. With your palms up, they’re in a stronger spot.","It’s the same bar."]),
  b("Your biceps has two jobs: bending the elbow and <b>turning your palm up</b>. In a chin-up, your palm is already up, so it can put everything into the bend."),
  pt("Palms toward you: more biceps, more reps","Your back still does most of the work."),
  quiz("You want your lats to keep working, but your biceps are sore from curls. Which grip leans on the biceps less?",["Palms toward you","Palms away from you"],1,["That’s their strongest position, so they help a lot.",""],"The pull-up asks a bit less of them.")),
 idea("scan-search","Is it worse for your back?",
  b("A common belief: pull-ups build the back, chin-ups build the arms. Researchers put sensors on 25 people doing both."),
  guess("What did the lats do?",["Worked much harder in pull-ups","Worked about as hard in both"],1,["That’s the gym story. The sensors didn’t show it.","Right. They were near their limit either way."]),
  b("The differences were at the edges. The chin-up got more from the biceps and the chest. The pull-up got more from the lower part of the trapezius, a muscle between your shoulder blades.",PULL),
  pt("Two grips, one back exercise","Choose by comfort and by which one you can do well."),
  quiz("A friend does 3 sets of pull-ups and then 3 sets of chin-ups “for a complete back”. What’s the fairest thing to say?",["Good, they’re different back exercises","It’s 6 sets of nearly the same thing","Chin-ups don’t train the back"],1,["The lats worked about equally in both.","","They do, just as much."],"That’s not bad. It’s just not two different things.")),
 idea("arrow-down-up","The last three inches",
  b("On rep 6, your nose is at the bar. You stretch your neck up to get your chin over it."),
  guess("Did that finish the rep?",["Yes, chin over bar","No, only your neck moved"],1,["By the rulebook, maybe. Your back didn’t do it.","Right. The muscles you’re training stopped short."]),
  rc("The rep","Hands about shoulder width, palms toward you.","Start from straight arms, shoulders away from your ears.","Pull until your chest comes close to the bar, elbows at your sides.","Lower slowly, all the way."),
  pt("Chest up, neck quiet","If your chest rises, your back is working."),
  quiz("Your set of chin-ups ends when you can’t reach the bar without craning your neck. How do you count that last one?",["A full rep","The end of the set","A warm-up rep"],1,["Your back didn’t finish it.","","Far from it."],"You found your limit, which is what a set is for.")),
 sort("Pull-up or chin-up?",["Pull-up","Chin-up"],[["Palms away from you",0],["More biceps",1],["Best for a first rep",1],["Usually fewer reps",0],["Palms toward you",1]],"Same back work. The hands decide how much your biceps can help."),
 idea("signpost","Three birds",
  b("You have 15 minutes to train back and biceps, and a bar."),
  guess("Best single choice?",["Biceps curls","Chin-ups","Rows with a towel"],1,["Your back would get nothing.","Right. Full lats, and the biceps in a strong position.","Good for the back, a bit less for the arms."]),
  pt("Verdict: swap freely with the pull-up","Pick chin-ups if you’re building up, short on time, or want more arms. One of the two is enough on any day."),
  quiz("Someone has been stuck at 0 pull-ups for months and only trains pull-ups. What’s the smartest change?",["Do chin-ups for a while","Use a wider grip","Train them every day"],0,["","That makes it harder.","More failed tries won’t fix it."],"It’s the same muscles with more help, so they can do real reps."))
 ]};

const pulldown={t:"Lat pulldown",s:[PDGRIP,PDPU,PULLUP],
 ask:[["Behind the neck?","No need. It bends your neck and forces your shoulders back, and pulling to the front trains the lats just as well."],["How far do I lean back?","A little, just enough for the bar to clear your face. If you’re lying down, it became a row."],["Will it get me to a pull-up?","It helps, because you can load it exactly. Mix it with slow lowers from a real bar."]],
 p:[
 idea("ruler","Wide grip, wide back?",
  b("People grab the far ends of the bar to get a wider back. Researchers tested narrow, medium and wide grips."),
  guess("Which grip worked the lats hardest?",["Wide","Narrow","About the same"],2,["That’s what the bar’s shape suggests. The test didn’t agree.","It didn’t win either.","Right. The lats barely noticed."]),
  b("What did change was the weight. People pulled about 6 pounds more with a narrow or medium grip than with a wide one."),
  pt("Your grip doesn’t aim the muscle","Lats grow wider because they grow. A medium grip, about 1.5 times shoulder width, is strong and comfortable."),
  quiz("You’re pulling 120 pounds with a very wide grip and your shoulders feel pinched. What will moving your hands in cost you?",["Lat growth","Nothing much, and you may lift more","Half the exercise"],1,["The lats worked about the same with every grip.","","It’s the same movement."],"Medium was slightly stronger, too.")),
 idea("scale","The pull-up with a dial",
  b("A pull-up has one weight setting: you. A pulldown has a stack with a pin."),
  guess("You can do 2 pull-ups. Which one gives you 3 good sets of 10?",["Pull-ups","Pulldowns"],1,["You’d run out on rep 2.","Right. You can choose a weight you can lift 10 times."]),
  b("Studies find the lats work about as hard in both. The pull-up asks for more from your middle, because you’re hanging free.",PULL),
  pt("Same pull, any weight","It’s for people who can’t do many pull-ups yet, and for extra sets after them."),
  quiz("You weigh 180 pounds and pull down 120 for 8 reps. What does that tell you about pull-ups?",["You can already do several","You’re not there yet, and now you can measure it","Nothing at all"],1,["You’d need to pull about 180.","","They’re the same movement, so it tells you a lot."],"Watch the number climb toward your own weight.")),
 idea("arrow-down-up","Rocking the boat",
  b("A lifter leans way back, yanks, and the stack flies. Then it drops, and they do it again."),
  guess("What moved the weight?",["Lats","Their body swinging backward"],1,["Only for a moment.","Right. Their body weight fell back and took the bar along."]),
  rc("The rep","Lock your thighs under the pad.","Arms straight overhead, chest up, a slight lean back.","Pull your elbows down to your sides until the bar is at your upper chest.","Let it rise slowly until your arms are straight."),
  pt("Sit still. Only your arms move.","If you can’t pause at your chest for a second, it’s too heavy."),
  quiz("At the bottom of a pulldown, your shoulders roll forward and the bar is at your belly. What went wrong?",["You pulled too far, and your back let go","You didn’t pull far enough","Your grip was too narrow"],0,["","Any lower and it’s your shoulders bending, not your back.","Any grip can do this."],"Stop at the upper chest, with your chest still up.")),
 sort("Better done with pull-ups, or pulldowns?",["Pull-ups","Pulldowns"],[["Your first month in the gym",1],["Traveling, just a bar",0],["Easy extra sets at the end",1],["Training your middle too",0],["Exactly 3 sets of 12",1]],"One is a skill with a fixed weight. The other is the same muscles with a dial."),
 idea("signpost","Both today?",
  b("You did 4 sets of pull-ups and got 8, 6, 5 and 4. You want two more sets for your lats."),
  guess("Pulldowns now?",["Good idea","Waste of time"],0,["Right. You’re too tired for good pull-ups, but not for a lighter weight.","This is one time that repeating a movement makes sense."]),
  pt("Verdict: swap, or use it to finish","Can’t do 5 pull-ups? Make this your main pull. Can do 10? It’s only for extra sets."),
  quiz("You can do 12 good pull-ups. Which plan makes the least sense?",["Weighted pull-ups, then a row","4 sets of pull-ups, then 4 of chin-ups, then 4 of pulldowns","Pull-ups, then two lighter pulldown sets"],1,["That covers both directions.","","That’s a fair way to finish."],"12 sets from above, and nothing pulled from the front."))
 ]};

const bwrow={t:"Bodyweight row",s:[INVROW,ROWS],
 ask:[["What do I need?","A bar at about waist height, a sturdy table edge, or rings. It must not tip or slide."],["Bent knees or straight?","Bent is easier. Straight is harder. Start with whichever gives you 8 good reps."],["Palms up or down?","Both work. Palms up lets your biceps help more."]],
 p:[
 idea("rotate-ccw","The push-up’s twin",
  b("Do a push-up and look at which way your arms push. Now lie under a bar, hang from it with your heels on the floor, and pull your chest up."),
  guess("What did you just train?",["The same muscles as the push-up","The opposite ones","Only your arms"],1,["Your arms are going the other way.","Right. Everything that pulls instead of pushes.","They help, but your back leads."]),
  b("Your upper back squeezes your shoulder blades together, and your [[lats]] and rear shoulders pull your elbows back.",ROW),
  pt("A push-up turned over","Push-up for the front, bodyweight row for the back."),
  quiz("Someone does 100 push-ups a day at home and nothing else. Which single exercise balances it best?",["Dips","Bodyweight rows","Pike push-ups"],1,["That’s more pushing.","","Still pushing, only at another angle."],"It trains the side of the body they never use.")),
 idea("shield","Kind to your back",
  b("Three rows: bent over with a barbell, one-armed with a cable, and hanging under a bar. Researchers measured the load on the spine."),
  guess("Which was the easiest on the lower back?",["Barbell row","One-arm cable","Bodyweight row"],2,["That one was the hardest on it.","In between.","Right. And that’s not all."]),
  b("The bodyweight row also gave the <b>strongest</b> signal in the lats and upper back. More where you want it, less where you don’t. (Only 7 men, but the reason makes sense.)"),
  b("Why? Bent over, your lower back has to hold up your body and the bar. Hanging, the bar holds <b>you</b>."),
  pt("Hard on the upper back, easy on the lower back","A good row for days when your lower back is tired."),
  quiz("You did heavy deadlifts yesterday and your lower back is stiff. Which row fits today?",["Barbell row","Bodyweight row","Barbell row, but faster"],1,["Your lower back would have to hold you up again.","","Speed puts even more on it."],"Your lower back gets to rest while your upper back works.")),
 idea("trending-up","Move your feet, change the weight",
  b("With the bar at chest height, you’re nearly standing and it’s easy. With the bar at knee height, you’re nearly lying down and it’s hard."),
  guess("Why?",["Your grip is lower","More of your weight hangs from your arms"],1,["Your grip is the same.","Right. Standing up, your feet carry most of you."]),
  rc("The rep","Bar at about waist height. Hang under it, arms straight, heels on the floor.","One straight line from shoulders to heels.","Pull your chest to the bar, elbows at about 45 degrees.","Pause, then lower until your arms are straight."),
  pt("The flatter you are, the heavier it is","Too easy? Lower the bar, then put your feet up on a box."),
  quiz("You can do 20 bodyweight rows with the bar at waist height. How do you make 8 hard again?",["Raise the bar to chest height","Put your feet on a box","Bend your knees"],1,["That makes it easier.","","That makes it easier too."],"With your feet up, your arms carry more of you.")),
 say("On a bodyweight row, a friend’s hips sag and only their chin reaches the bar. What do you tell them?","Squeeze your backside and keep one straight line","Chest to the bar, not chin","If you can’t, bend your knees or raise the bar","It’s a push-up plank, facing up"),
 quiz("Which lifter gets the most from bodyweight rows?",["Someone who rows 200 pounds for 10","Someone training at home, or whose back is sore from squats","Someone who only wants bigger biceps"],1,["Their own body is too light by now.","","A curl does that more directly."],"Verdict: swap it in for another row. It’s a great first row, and it runs out once you’re strong.")
 ]};

const bbrow={t:"Barbell row",s:[BBROW,ROWS],
 ask:[["How flat should my back be?","Your torso should be close to level with the floor, and your lower back should keep its normal small curve."],["Overhand or underhand?","Overhand is standard. Underhand gives the biceps more and is usually a bit stronger."],["Do I put the bar down each rep?","In the version used here, yes. It keeps every rep the same and gives your back a moment of rest."]],
 p:[
 idea("scale","The heaviest row",
  b("Of all the rows, this one lets you load the most weight. There’s nothing to lie on and nothing to lean on."),
  guess("What pays for that freedom?",["Your grip","Your lower back","Your biceps"],1,["It works, but that isn’t the main price.","Right. It has to hold you still, bent over.","They help, but they aren’t the price."]),
  b("In a comparison of three rows, this one put the most load on the spine. That isn’t automatically bad. Your lower back gets trained too. But it’s <b>one more thing that can give out</b>.",body({"upper-back":1,trapezius:1,"lower-back":2,biceps:2,"back-deltoids":2},"Upper back and lats","Lower back, biceps, rear shoulders")),
  pt("Two exercises in one","A row for your upper back and a hold for your lower back."),
  quiz("Your leg day has heavy squats and deadlifts. Your pull day is the next morning. Which row is the poorest fit?",["Barbell row","Chest-supported row","Bodyweight row"],0,["","A bench holds you up, so your lower back can rest.","The bar holds you up there."],"Your lower back would be working three times in two days.")),
 idea("arrow-down-up","The standing-up row",
  b("Set 1: your body is nearly level with the floor. Set 4: with more weight, you’re almost standing."),
  guess("Is that still the same exercise?",["Yes, with more weight","No, the bar barely travels now"],1,["Look at how far the bar moves.","Right. It’s turned into a shrug with a heave."]),
  rc("The rep","Bar over the middle of your feet. Bend over until your back is nearly level.","Take a breath and lock your middle.","Pull the bar to your lower chest, elbows leading.","Put it back on the floor. Your body stays bent over."),
  pt("If your chest rises more than a little, it’s too heavy","The guide allows about 15 degrees."),
  quiz("Your barbell row went from 135 to 185 this month. On video, your body jumps up on every rep. What’s the honest version of your progress?",["You got 50 pounds stronger","Your legs and hips are doing part of it","Your back is growing fast"],1,["Not with these reps.","","You can’t tell from this."],"Go back to a weight you can row with a still body.")),
 sort("Good barbell row, or trouble?",["Good","Trouble"],[["Body stays bent over",0],["Knees dip, then heave",1],["Rounded lower back",1],["Bar touches lower chest",0],["Elbows lead the pull",0]],"Your legs and hips are strong enough to throw the bar. The point is not letting them."),
 idea("signpost","Do you need this one?",
  b("Two people want a thick upper back. One loves barbell rows. The other’s lower back always gives out first."),
  guess("Should both do them?",["Yes, everyone should","Only the first one"],1,["No single lift is a must.","Right. If your lower back quits first, your upper back never gets a hard set."]),
  pt("Verdict: keep it if your lower back can take it","If it can’t, swap in a chest-supported, one-arm or cable row and lose nothing."),
  quiz("On barbell rows, your lower back burns and you stop, but your upper back feels fresh. What’s the best change?",["Do more barbell rows until it adapts","Use a row where something holds you up","Wear a belt and add weight"],1,["Your upper back keeps missing out while you wait.","","That adds load to the part that’s failing."],"Match the exercise to the muscle you want to tire out."))
 ]};

const onerow={t:"One-arm dumbbell row",s:[ONEROW,ROWS],
 ask:[["Knee on the bench, or both feet down?","Both are fine. With both feet on the floor and a hand on the bench, many people feel steadier."],["Which arm first?","The weaker one. Then match its reps with the other."],["How heavy can I go?","As heavy as you can without twisting. When your body starts to turn, you’ve passed it."]],
 p:[
 idea("hand","The free hand does a job",
  b("In a barbell row, your lower back holds you up. In this one, your other hand is on a bench."),
  guess("What does that hand change?",["Nothing, it’s for comfort","It takes the load off your lower back","It makes you weaker"],1,["It’s doing more than that.","Right. You’ve built yourself a table to lean on.","It usually helps you lift more per arm."]),
  b("So your back holds still without much effort, and the row becomes about one thing: pulling. Each side also has to do its own share.",ROW),
  pt("Support yourself, then pull hard","Your upper back can tire out before your lower back does."),
  quiz("Your right side always feels stronger on barbell rows. What does the one-arm row fix?",["The right side can’t take over","It’s lighter, so it feels even","It trains only the left"],0,["","Each arm often works harder, not lighter.","You train both, one at a time."],"Start with the weaker side and match its reps.")),
 idea("route","Pull it where?",
  b("Two people row the same dumbbell. One pulls it up to their armpit. The other pulls it back toward their hip."),
  guess("Whose [[lats]] work more?",["Armpit","Hip"],1,["That gives more to the upper back and arm.","Right. Lats pull your elbow down and back."]),
  b("Think of starting a lawn mower in slow motion. The dumbbell travels in a curve: it starts under your shoulder and ends beside your waist."),
  rc("The rep","One hand on the bench, back flat and nearly level.","Let the dumbbell hang with a straight arm.","Pull your elbow back toward your hip, close to your side.","Lower slowly until your arm is straight."),
  pt("Elbow to hip for lats, higher and wider for upper back","One small change, two uses."),
  quiz("Your upper arm is close to your side and the dumbbell ends beside your waist. Which muscle did you aim at most?",["Lats","Side of the shoulder","Triceps"],0,["","That one lifts your arm out to the side.","They straighten your elbow. Here it bends."],"Close and low means lats.")),
 idea("rotate-ccw","The twist",
  b("With a big dumbbell, a lifter’s whole chest opens toward the ceiling on each rep."),
  guess("What’s doing the last part of the lift?",["The back","The turning body"],1,["Its part ended when the arm stopped moving.","Right. The elbow isn’t moving anymore, the body is."]),
  pt("Shoulders level with the floor","A little movement is normal. If someone could read your shirt from the side, it’s too much."),
  quiz("You row 80 pounds with a big twist or 60 with a still body. Which gives your back the better set?",["80 with the twist","60 with a still body","No difference"],1,["Part of that 80 is your body turning.","","The distance your elbow travels is very different."],"The muscle feels the part it lifts, not the number on the dumbbell.")),
 quiz("Which pair on one day repeats itself the least?",["One-arm row and pull-up","One-arm row and barbell row","One-arm row and cable row"],0,["","Both pull toward you.","Both pull toward you."],"Verdict: a great main row. Swap it with any other row, and pair it with a pull from above.")
 ]};

const cable={t:"Seated cable row",s:[CABROW,ROWS],
 ask:[["Which handle?","The close V handle is the easiest to start with. A wide bar moves some work to the upper back. Neither is magic."],["Should I lean forward at the start?","A little reach is fine. Don’t round your lower back to get more."],["Is it as good as free weights?","For building your back, yes. The cable even keeps pulling at the end of the rep."]],
 p:[
 idea("repeat","Pulling the whole way",
  b("At the top of a dumbbell row, the last inches feel heavy. When you lower it, there’s a moment at the bottom where it just hangs there."),
  guess("What’s different with a cable?",["It’s lighter","It pulls on you from start to finish","Your legs do the work"],1,["The stack weighs what it weighs.","Right. There’s no spot to rest.","They only hold you still."]),
  b("The cable always pulls toward the machine. So your back is stretched at the start, working in the middle, and still working when your elbows are behind you.",ROW),
  pt("Steady pull, easy setup","You can change the weight with a pin, which makes it good for longer sets."),
  quiz("You want to finish your back workout with 3 sets of 15 without wobbling or setting up. What fits?",["Heavy barbell rows","Seated cable rows","Muscle-ups"],1,["Tired and bent over is a poor mix.","","Not at the end of a workout."],"Sit, pull, and move the pin.")),
 idea("split","Shoulder blades first",
  b("Two people row the same weight. One pulls with their arms. The other squeezes their shoulder blades together, <b>then</b> bends their arms."),
  guess("Whose biceps get tired first?",["The arm puller’s","The squeezer’s"],0,["Right. The small muscles started the job, so they finish early.","They let the back start."]),
  rc("The rep","Feet flat, knees slightly bent, chest up.","Let your arms go long and your shoulder blades spread.","Pull your shoulder blades back, then your elbows.","Handle to your lower ribs. Pause, and return slowly."),
  pt("Reach, squeeze, pull","Let your shoulder blades travel. They’re half of the exercise."),
  quiz("Your shoulders stay rolled forward for the whole cable row and you feel it in your arms. What’s missing?",["The shoulder blade squeeze","A heavier weight","A wider handle"],0,["","More weight would tire your arms even sooner.","It won’t bring your shoulder blades back by itself."],"Move them back before your elbows bend.")),
 idea("arrow-down-up","The rowing boat",
  b("A lifter swings forward, then throws their whole body back to move the stack."),
  guess("What’s the easiest way to spot this?",["Watch their hands","Watch their head"],1,["Hands move in every row.","Right. If the head travels a foot, the body is doing the rowing."]),
  pt("Your body is the chair, not the engine","A few inches of lean is fine. More means less weight next set."),
  quiz("You need to lean far back to move 150 pounds on the cable row, but can sit still with 120. Which weight trains your back more?",["150","120"],1,["Part of it is your body falling backward.",""],"You can always earn 150 later, sitting still.")),
 quiz("Your pull day has pull-ups and one-arm rows. Should you add cable rows?",["Yes, it’s a different direction","Only if you want more sets of the same pull","Yes, it trains the lats that pull-ups miss"],1,["It’s the same direction as the one-arm row.","","Pull-ups hit the lats very well."],"Verdict: swap with any row. Best when you’re tired, or when a sore back dislikes bending over.")
 ]};

const csrow={t:"Chest-supported row",s:[CSROW,ROWS],
 ask:[["Machine or bench with dumbbells?","Both. A bench set to about 45 degrees with two dumbbells works well. Many gyms have a machine with a chest pad."],["It’s hard to breathe.","Set the bench a little lower, or keep your chest slightly higher on the pad. Breathe out as you pull."],["Why is my weight so much lower?","Because nothing else is helping. That’s the point."]],
 p:[
 idea("lock","The row you can’t cheat",
  b("Someone rows 185 pounds with a barbell. Lying chest-down on a bench, they can only manage two 60s."),
  guess("Where did the other 65 pounds go?",["Their back got weaker","Legs, hips and swinging were lifting it"],1,["Same back, same day.","Right. The bench took their helpers away."]),
  b("With your chest on a pad, you can’t stand up, swing or heave. Your lower back has nothing to do. Every pound on your hands is lifted by your upper back and arms.",ROW),
  pt("The pad keeps you honest","Less weight, but more of it goes where you want it."),
  quiz("You switch from barbell rows to chest-supported rows and your weights fall by a third. What should you conclude?",["You’re losing muscle","It’s a different test, so start a new record","The bench is broken"],1,["Nothing about your back changed.","","It’s doing its job."],"Only compare a lift with itself.")),
 idea("battery-low","Save your back for later",
  b("Your week has squats, deadlifts and barbell rows. Your lower back always feels cooked."),
  guess("Which of these uses the lower back?",["Only deadlifts","Squats and deadlifts","All three"],2,["The other two need it to hold you up.","Rows too. You’re bent over the whole set.","Right. It never gets a day off."]),
  b("Think of your lower back as a phone battery shared by many apps. A chest-supported row trains your upper back and takes nothing from the battery."),
  pt("Spend your lower back where nothing else will do","Squats and deadlifts need it. Rows don’t have to."),
  quiz("You love heavy deadlifts and want your back to be fresh for them. Which row belongs in your week?",["Barbell row","Chest-supported row","Barbell row, the day before"],1,["It uses the same lower back.","","That’s the worst timing of all."],"It saves the battery for the lift that needs it.")),
 idea("arrow-down-up","Shoulders to ears",
  b("Rep 8. The dumbbells still go up, but your shoulders creep toward your ears."),
  guess("Which muscle is taking over?",["Lats","The top of the trapezius, by your neck","Triceps"],1,["They pull your shoulders down, not up.","Right. That’s a shrug sneaking in.","They don’t lift in a row."]),
  rc("The rep","Bench at about 45 degrees, chest on it, feet on the floor.","Arms hanging straight, dumbbells under your shoulders.","Pull your elbows back toward your hips.","Pause for a second, then lower slowly."),
  pt("Down and back, not up","If you can’t pause at the top, the weight is too heavy."),
  quiz("You can lift the dumbbells to the top on chest-supported rows but can’t hold them there for one second. What does that mean?",["They’re flying up on momentum","Your grip is weak","The bench is too low"],0,["","A weak grip would drop them at the bottom too.","That changes the angle, not the pause."],"Use a weight you can stop at the top.")),
 quiz("Who gets the least from switching to chest-supported rows?",["Someone who wants to train the lower back at the same time","Someone whose lower back is always tired","Someone who swings on every barbell row"],0,["","This is made for them.","The pad would fix that right away."],"Verdict: one of the best swaps for the barbell row.")
 ]};

const face={t:"Face pull",s:[FACE,SIGNAL],
 ask:[["Will it fix my posture?","Probably not alone. Posture is mostly habit. Stronger upper back muscles can make sitting tall easier."],["How heavy?","Light. Sets of 12 to 20. If you have to lean back to move it, drop the weight."],["No cable machine?","Use a band around a pole at face height, or do a rear shoulder fly."]],
 p:[
 idea("target","The part you can’t see",
  b("Look in the mirror and flex your shoulders. You’re looking at the front and the side."),
  guess("Bench, shoulder press, lateral raise. Which trains the back of the shoulder best?",["Bench press","Shoulder press","Lateral raise"],2,["It’s close to zero there.","Barely.","Right, and even that one isn’t made for it."]),
  b("Presses hardly touch it.",bars("Signal in the back of the shoulder",["Bench press",3.5,"3.5%","lo"],["Shoulder press",11,"11%"],["Lateral raise",24,"24%"])),
  b("A face pull aims right at it. It also trains the <b>rotator cuff</b>: four small muscles that keep the ball of your shoulder in the middle of its socket.",body({"back-deltoids":1,trapezius:2},"Back of shoulders, rotator cuff","Upper back")),
  pt("For the back of the shoulder","A small lift for a spot that pressing skips."),
  quiz("Someone trains bench, shoulder press and dips three days a week. What’s the most likely weak spot?",["Front of the shoulders","Back of the shoulders","Triceps"],1,["It works in all three.","","They work in all three."],"All that pushing, and nothing pulls the arms back.")),
 idea("rotate-ccw","Pull, then turn",
  b("Two people pull a rope to their face. One ends with their hands in front of their mouth, elbows low. The other ends like someone showing off their biceps, hands beside their ears."),
  guess("Who got the rotator cuff to work?",["Hands at the mouth","Hands beside the ears"],1,["That’s closer to a normal row.","Right. Turning your hands back is the rotator cuff’s job."]),
  rc("The rep","Rope at a high pulley. Step back until your arms are straight.","Pull toward your eyes, elbows high and wide.","As you pull, turn your hands back until they’re beside your ears.","Hold for a second, then return slowly."),
  pt("Finish like a double biceps pose","Elbows as high as your shoulders, hands behind them."),
  quiz("You pull the rope to your chest with your elbows down by your ribs. What exercise is that?",["A face pull","A row","A pulldown"],1,["The rope never got near your face.","","The rope isn’t coming from straight above."],"Low elbows turn it over to your lats.")),
 sort("Face pull done right, or gone wrong?",["Right","Wrong"],[["Elbows at shoulder height",0],["Leaning back to pull",1],["Hands turn back at the end",0],["Rope to the belly",1],["One-second pause",0]],"It’s a precision lift. Weight is the usual thing that ruins it."),
 idea("signpost","Everyone says you need it",
  b("Online, face pulls are sold as the cure for bad shoulders and bad posture."),
  guess("What’s the fair version?",["It’s a must for healthy shoulders","A useful small lift, if you don’t get this elsewhere"],1,["Nobody has shown it’s a must.","Right. Useful, not magic."]),
  b("Rows already work the back of the shoulder as a helper. If you do plenty of wide-elbow rows, you may be covered."),
  pt("Verdict: keep 2 or 3 light sets, or swap for a rear shoulder fly","Pick one of the two. Not both."),
  quiz("You do 8 sets of rows with your elbows wide and 3 sets of rear shoulder flies. Do you need face pulls too?",["Yes, for the rotator cuff","Probably not","Yes, or your shoulders will get hurt"],1,["Flies and rows already ask it to work.","","There’s no evidence for that threat."],"The spot is covered. Spend the time elsewhere."))
 ]};

const rear={t:"Rear shoulder fly",s:[REARGRIP,REARHOW,SIGNAL],
 ask:[["Machine or dumbbells?","The machine is easier to feel. Dumbbells work if you bend over or lie chest-down on a bench."],["How do I know I’m using the right muscle?","You should feel it behind your shoulder, not between your shoulder blades or in your neck."],["Can I go heavy?","Not usefully. It’s a small muscle on a long lever. Go for 12 to 20 clean reps."]],
 p:[
 idea("rotate-ccw","A chest fly, backward",
  b("In a chest fly, you bring your arms together in front. Now face the other way on the same machine and open them."),
  guess("Which muscle leads?",["Chest","Back of the shoulder","Lats"],1,["It’s the one being stretched now.","Right. It’s the chest fly’s opposite.","They pull your arms down, not out."]),
  b("Your elbows stay nearly straight, so your biceps can’t help. That’s the difference from a row, where strong arms and [[lats]] do most of the lifting.",body({"back-deltoids":1,trapezius:2},"Back of shoulders","Upper back")),
  pt("A row without arms","It points the work at one small muscle."),
  quiz("On a rear shoulder fly, your elbows keep bending until your hands are near your chest. What did it turn into?",["A row","A lateral raise","A chest fly"],0,["","That goes up and to the side.","That closes your arms in front."],"Bent elbows invite your lats and biceps back in.")),
 idea("hand","Which way do your thumbs point?",
  b("The machine has two sets of handles. Palms facing each other, or palms down."),
  guess("19 men tried both. Which gave the back of the shoulder more?",["Palms facing each other, by a little","Palms down, by a lot","Exactly the same"],0,["Right. A small edge, and a bit more for the rotator cuff.","It was slightly behind.","Very close, but not quite."]),
  b("The gap was tiny: 90% against 87%. So let comfort decide.",bars("Signal in the back of the shoulder",["Palms facing",90,"90%","hi"],["Palms down",87,"87%"])),
  pt("Small differences are tie-breakers","Use one when both feel fine. Ignore it when one of them hurts."),
  quiz("Palms facing each other pinches your shoulder on the rear fly. Palms down feels great. What do you do?",["Push through, it’s 3% better","Go with palms down","Drop the exercise"],1,["3% of a signal isn’t worth a sore shoulder.","","It works well with the other grip."],"A comfortable grip you’ll use for years beats a tiny edge.")),
 idea("arrow-down-up","The big neighbors",
  b("You load the machine heavy, and squeeze your shoulder blades together as hard as you can."),
  guess("What did the squeezing do?",["Hit the back of the shoulder harder","Handed the work to your upper back"],1,["It feels strong, but other muscles are doing it.","Right. They’re much bigger, and they took over."]),
  rc("The rep","Seat height so your arms are level with the floor.","Light weight, small bend in your elbows.","Sweep your arms out wide, not back.","Stop in line with your body. Return slowly."),
  pt("Think wide, not back","Your shoulder blades can follow at the end. They shouldn’t start it."),
  quiz("After rear shoulder flies, you’re sore between your shoulder blades and nowhere else. What’s the best fix?",["More weight","Less weight, sweeping out instead of pinching back","More sets"],1,["Heavier makes the big muscles take over even more.","","More of the wrong thing is still the wrong thing."],"Pinching is your upper back’s job.")),
 quiz("Your pull day is pull-ups and barbell rows, elbows close to your body. Which small lift fills the biggest gap?",["Rear shoulder fly","Lat pulldown","Shrugs"],0,["","Your lats are already well covered.","Your upper back is already working."],"Verdict: keep this or face pulls, not both.")
 ]};

const curl={t:"Biceps curl",s:[CURLHOW,BICEPS,CURLGRIP],
 ask:[["Bar, dumbbells or cable?","Any. Use the one your wrists and elbows like. A bent bar is easier on many wrists."],["How many sets?","Rows and pull-ups count for about half. Three to six real curl sets a week on top is plenty for most people."],["Can I swing the last reps?","Once in a while it won’t hurt, but the weight that needs swinging every time is too heavy."]],
 p:[
 idea("scale","Do rows count?",
  b("In one study, people trained one arm with <b>rows</b> and the other arm with <b>curls</b>, for 8 weeks."),
  guess("How did the biceps compare?",["Same growth","Curls about twice as much","Rows grew more"],1,["That’s what “just do rows” fans expect.","Right. 11% against 5%.","The biceps is only a helper there."]),
  b("Rows still grew them. Just half as much.",bars("Biceps growth in 8 weeks",["Curls",11.1,"11.1%","hi"],["Rows",5.2,"5.2%"])),
  b("But here’s a twist. In another study, <b>pulldowns</b> grew biceps as well as curls did. In a pull from above, your elbows bend a long way under load."),
  pt("Helpers get helper results","Rows are a half share. Pull-ups and pulldowns come closer to a full one. (Both studies used beginners.)"),
  quiz("Your back training is only rows. You want bigger arms. What’s missing most?",["More rows","An exercise where the biceps leads","Triceps work for the biceps"],1,["Double the rows for the same result as a few curls.","","They do the opposite job."],"Curls, or at least a pull from above.")),
 idea("lock","Pin your elbows",
  b("Someone curls 45-pound dumbbells. Their elbows swing forward, their hips push, and the weights arrive at the top."),
  guess("What would happen with their back against a wall?",["The same","They couldn’t lift them"],1,["The wall takes away the swing.","Right. The biceps weren’t lifting that much."]),
  rc("The rep","Stand tall, arms straight, palms forward.","Elbows stay at your sides, as if they’re bolted there.","Curl until the weights are near your shoulders.","Lower for 2 to 3 seconds until your arms are straight."),
  pt("Only your forearms move","Try the first set against a wall. It shows you your real weight."),
  quiz("You curl 40 pounds with a swing or 30 with your back on a wall. Which one builds more biceps?",["40, it’s heavier","30, the biceps does all of it","Equal"],1,["Your hips are lifting some of that.","","The muscle isn’t doing the same work."],"Your biceps only grows from the part it lifts.")),
 idea("hand","Why palms up?",
  b("Try this now. Bend your elbow to 90 degrees, put your other hand on your biceps, and turn your palm from down to up."),
  guess("What did the biceps do?",["Tightened","Nothing"],0,["Right. Turning your palm up is one of its jobs.","Try again, and turn it hard against something."]),
  b("So palms-up curls use both jobs. In 10 bodybuilders, the biceps signal was 12% stronger with palms up than with palms facing each other, and 19% stronger than with palms down.",body({biceps:1,forearm:2},"Biceps","Forearms")),
  pt("Bend the elbow, palm up","That’s the biceps’ whole description."),
  quiz("Your wrists hurt when you curl a straight bar palms-up. What’s the least you can change to fix it?",["Drop curls","Use dumbbells or a bent bar","Curl palms-down"],1,["That’s giving up too soon.","","It changes the exercise, and the biceps works less."],"Your hands can turn a little and still stay mostly palms-up.")),
 idea("signpost","Extra, or essential?",
  b("You’re a beginner. You do pull-ups and rows twice a week and have 5 minutes left."),
  guess("Add curls?",["Only if bigger arms matter to you","You must, or your arms won’t grow"],0,["Right. They already grow from pulling.","They will grow. Pulling trains them."]),
  pt("Verdict: optional, and worth it for arm size","2 to 3 sets at the end of a pull day. One kind of curl is enough."),
  quiz("Your week has 6 sets of chin-ups, 6 sets of rows, 4 of barbell curls, 4 of dumbbell curls and 4 of cable curls. What’s the easiest cut?",["Chin-ups","Two of the three curls","Rows"],1,["Those train your back as well.","","That’s your upper back work."],"Three curls do one job."))
 ]};

const hammer={t:"Hammer curl",s:[HAMMER,CURLGRIP,BICEPS],
 ask:[["Can I use a rope on a cable?","Yes. It’s the same grip with a steadier pull."],["Across the body or straight up?","Both are fine. Straight up is easier to keep strict."],["Why can I lift more this way?","Your hand is in a strong, neutral position, and more muscles share the work."]],
 p:[
 idea("layers","The muscle under the muscle",
  b("Turn a dumbbell so your thumb points up, like holding a hammer. Curl it."),
  guess("What’s different inside?",["Biceps work less, others work more","Only the forearm works","Nothing"],0,["Right. Your palm isn’t up, so the biceps loses part of its job.","The upper arm still does most of it.","Your palm changed, and that matters."]),
  b("Under your biceps sits the <b>brachialis</b>. It only bends the elbow, so it doesn’t care which way your palm faces. It keeps working when the biceps does a bit less.",body({biceps:1,forearm:1},"Biceps, the muscle under it, forearm")),
  pt("Thumbs up: the work is shared","Biceps, brachialis and the thick muscle on top of your forearm."),
  quiz("Which muscle doesn’t care which way your palm faces when you bend your elbow?",["Biceps","Brachialis"],1,["It’s strongest with the palm up.",""],"It has one job: bend the elbow.")),
 idea("scan-search","The forearm story",
  b("“Hammer curls build forearms.” You’ll hear it in every gym. Researchers tested 10 bodybuilders with three grips."),
  guess("Which grip gave the big forearm muscle its strongest signal?",["Hammer","Palms up","Palms down"],1,["Everyone’s guess. It came in a bit lower.","Right, by about 5%. Nobody expected that.","That’s the other popular guess."]),
  b("It’s one small study, and a signal isn’t growth. So it doesn’t prove hammer curls are <i>bad</i> for forearms. It just means the famous claim has little behind it."),
  pt("Famous isn’t the same as tested","Good reasons to hammer curl still exist. This one is shaky."),
  quiz("Someone wants bigger forearms and plans to swap all their curls for hammer curls. What’s the fairest advice?",["Do it, it’s proven","The evidence doesn’t clearly favor it, so pick what feels good","Never do hammer curls"],1,["The one test here pointed the other way.","","There’s no reason to ban them."],"Any hard curl trains the forearm. So does holding heavy things.")),
 idea("arrow-down-up","Slow on the way down",
  b("One lifter drops the dumbbells after each rep. Another takes 3 seconds."),
  guess("Who’s wasting half the set?",["The dropper","The slow one"],0,["Right. Lowering is work too.","It feels slower, but it’s all useful."]),
  rc("The rep","Thumbs up, arms straight, elbows pinned to your sides.","Curl toward the front of your shoulder.","Stop before your elbow drifts forward. Pause.","Take 3 seconds to lower."),
  pt("Every rep has two halves","Your muscles can handle the lowering, so make them."),
  quiz("In the last reps of hammer curls, your elbows slide forward to help. What does it do?",["Works the biceps harder","Moves work to the front of your shoulders","Protects your elbows"],1,["It takes work away.","","It doesn’t."],"Pinned elbows keep the work in your arms.")),
 quiz("You already do palms-up curls, and one more curl won’t fit. When is swapping to hammer curls a good idea?",["When palms-up curls bother your wrists or elbows","When you want more biceps","When you want to train your back"],0,["","Palms up gave the biceps more.","Curls don’t train it."],"Verdict: swap, don’t stack. A comfortable stand-in for the regular curl.")
 ]};

const mu={t:"Muscle-up",s:[MU,PULLUP],
 ask:[["Bar or rings first?","The guide here teaches rings, because they can move around your body. On a bar, you have to go around it."],["Will kipping hurt me?","Swinging into a hard transition is where people get hurt. Learn the slow version first."],["How long will it take?","If you already have strong pull-ups and dips, often a few months of steady practice."]],
 p:[
 idea("split","Two lifts and a doorway",
  b("You can do 10 pull-ups and 10 dips. A muscle-up is a pull-up that ends in a dip. So you try one, and get stuck at your chest."),
  guess("What’s missing?",["More pull-ups","The part between the two","More dips"],1,["You have plenty.","Right. There’s a moment that’s neither one.","You have plenty."]),
  b("Halfway, your elbows must travel from <b>under</b> your hands to <b>above</b> them. That turn is called the transition. No normal lift trains it.",body({"upper-back":1,chest:1,triceps:1,biceps:2,"front-deltoids":2},"Back, chest, triceps","Biceps, front shoulders")),
  pt("Pull, turn, push","The turn is the hard part. Train it by itself."),
  quiz("Your chest reaches the rings easily, but you can’t get your shoulders over them. What should you practice?",["Heavier pull-ups","The turn, with your feet helping","Longer dips"],1,["You already get high enough.","","That comes after the part you’re stuck on."],"With your feet on the floor, you can repeat the turn slowly, many times.")),
 idea("hand","A grip that looks wrong",
  b("On rings, people start with their wrist bent <b>over</b> the ring, so it rests on the heel of the hand."),
  guess("Why not just hold it normally?",["It looks better","Your hand is already in place for the push","It rests your forearms"],1,["It looks strange, honestly.","Right. A normal grip would have to change halfway up.","It tires them more, at first."]),
  b("It’s called the <b>false grip</b>. In a normal hang, your hand is below the ring. For the dip, it must be on top. The false grip starts it there."),
  pt("False grip: solve the turn before it starts","It feels awful for a week or two. Then it doesn’t."),
  quiz("You pull up hard with a normal grip, and at the top your wrists are hanging under the rings. What’s the problem?",["You can’t press down from there","You pulled too high","Your dips are weak"],0,["","Too high isn’t a thing here.","You never got to the dip."],"Your hands have to be on top before you can push.")),
 idea("trending-up","The slow road is the short one",
  b("One person swings and throws themselves over in week 2. Another spends weeks on slow, ugly-looking drills with their feet down."),
  guess("Who’s more likely to have a real one in 6 months?",["The swinger","The driller"],1,["They learned to swing.","Right. They built the strength where it’s needed."]),
  rc("The road","5 full pull-ups and 5 deep dips first.","Learn the false grip and hang from it.","Do the turn with your feet on the floor.","Then a jump, then low rings, then a full hang."),
  pt("Strict first","Bands help the pull but not the turn, so they don’t fix what’s hard."),
  quiz("You can do 3 pull-ups and 12 dips. By the guide’s standard, what’s next?",["Start on the turn","Get to 5 full pull-ups","Add a band and go for it"],1,["One of your two halves isn’t ready.","","It hides the weak half."],"Both halves need to be solid before you join them.")),
 quiz("Someone’s goal is a bigger back and chest, not tricks. What do you tell them about muscle-ups?",["Do them, they train everything","Pull-ups and dips give you the same muscles with less trouble","They’re useless"],1,["They train a lot, but the turn stops you before your muscles tire.","","They’re a great goal, just not for that."],"Verdict: a goal, not a must. Do it because it’s fun.")
 ]};

GYM.pull=[pullup,chin,pulldown,bwrow,bbrow,onerow,cable,csrow,face,rear,curl,hammer,mu];
})();
