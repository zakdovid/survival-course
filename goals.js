// A few goals for every course. Someone picks one or more the first time they open a course, and can change them on its page.
// They are saved in the course's record as `why` (a list of ids) and shown on the course page. An id never changes once it's live.
// Only Real estate changes with the goal so far: `full:1` shows the units marked exam:1, and "exam" also shows the exam pages in lessons.
// {course id: {q: the question, o: [{id, icon, t: the goal, s: what that means}]}}
window.GOALS = {
"ai-prompting":{q:"Why do you want to learn AI?",o:[
 {id:"how",icon:"brain",t:"Understand how it works",s:"What happens inside a model like Claude"},
 {id:"use",icon:"message-circle",t:"Get better answers",s:"Ask clearly and give it the right information"},
 {id:"build",icon:"hammer",t:"Build things with it",s:"Apps and agents that use a model"}]},
"ui":{q:"Why do you want to learn UI?",o:[
 {id:"build",icon:"hammer",t:"Build an app people enjoy",s:"Use the tricks the best teams use"},
 {id:"eye",icon:"eye",t:"See why a design works",s:"Tell a good screen from a bad one"},
 {id:"fix",icon:"wrench",t:"Fix screens that feel off",s:"Find what’s wrong and what to change"}]},
"system-design":{q:"Why do you want to learn system design?",o:[
 {id:"build",icon:"hammer",t:"Design my own app well",s:"Choose the parts and know why"},
 {id:"follow",icon:"message-circle",t:"Follow engineers talking",s:"Know the terms and the trade-offs"},
 {id:"interview",icon:"target",t:"Prepare for interviews",s:"Explain a design out loud"}]},
"dev-tools":{q:"Why do you want to learn developer tools?",o:[
 {id:"names",icon:"message-circle",t:"Know the names I hear",s:"What each tool does, in a sentence"},
 {id:"pick",icon:"scale",t:"Pick the right tool",s:"What it’s good at, bad at, and what else to use"},
 {id:"build",icon:"hammer",t:"Build my own project",s:"Know what to put together"}]},
"finance":{q:"Why do you want to learn finance?",o:[
 {id:"follow",icon:"message-circle",t:"Follow any money conversation",s:"Know what every term means"},
 {id:"own",icon:"wallet",t:"Handle my own money",s:"Understand debt, saving and investing"},
 {id:"company",icon:"trending-up",t:"Read a company’s numbers",s:"See how it makes money and what it’s worth"}]},
"real-estate":{q:"Why do you want to study real estate?",o:[
 {id:"home",icon:"house",t:"Buy my own home",s:"Know who’s on your side and what to say"},
 {id:"exam",icon:"graduation-cap",full:1,t:"Pass the license exam",s:"Adds exam questions. Practice is New York for now"},
 {id:"invest",icon:"trending-up",full:1,t:"Buy a place to rent out",s:"Adds loans, leases and taxes, using New York for now"}]},
"physics":{q:"Why do you want to learn physics?",o:[
 {id:"things",icon:"wrench",t:"Know how everyday things work",s:"Bikes, fridges, engines"},
 {id:"small",icon:"atom",t:"Understand what it’s all made of",s:"Atoms and what’s inside them"},
 {id:"explain",icon:"message-circle",t:"Explain it to someone else",s:"Answer “why does it do that?”"}]},
"handyman":{q:"Why do you want to be handy?",o:[
 {id:"fix",icon:"wrench",t:"Fix what breaks at home",s:"Find the fault, then fix it"},
 {id:"save",icon:"wallet",t:"Save on repairs",s:"Know which jobs you can do yourself"},
 {id:"call",icon:"shield",t:"Know when to call someone",s:"Spot the jobs that aren’t safe to do"}]},
"survival":{q:"Why do you want to learn survival?",o:[
 {id:"lost",icon:"map",t:"Be ready if I get lost",s:"Know what to do first"},
 {id:"camp",icon:"tent",t:"Camp and hike with confidence",s:"Shelter, fire, water and finding your way"},
 {id:"family",icon:"shield",t:"Keep other people safe",s:"Stay calm and make the right call"}]},
"plants":{q:"Why do you want to learn plants?",o:[
 {id:"name",icon:"leaf",t:"Know what I’m looking at",s:"Name plants in any park or forest"},
 {id:"avoid",icon:"shield",t:"Avoid the harmful ones",s:"Spot poison ivy and its look-alikes"},
 {id:"useful",icon:"sparkles",t:"Know the useful ones",s:"What people have used them for"}]},
"animals":{q:"Why do you want to learn animals?",o:[
 {id:"name",icon:"paw-print",t:"Know what I’m looking at",s:"Tell look-alikes apart"},
 {id:"safe",icon:"shield",t:"Stay safe around wildlife",s:"Know which ones are dangerous"},
 {id:"birds",icon:"eye",t:"Notice more outside",s:"Name the birds and tracks around you"}]},
"builds":{q:"Why do you want to learn PC and router builds?",o:[
 {id:"build",icon:"cpu",t:"Build my own PC",s:"Pick the parts and put it together"},
 {id:"fix",icon:"wrench",t:"Fix one that won’t start",s:"Find the part that failed"},
 {id:"network",icon:"network",t:"Set up a better home network",s:"Know what your router does"}]},
"medical":{q:"Why do you want to learn medicine?",o:[
 {id:"crisis",icon:"heart-pulse",t:"Know what to do in an emergency",s:"The first minutes, before help comes"},
 {id:"body",icon:"brain",t:"Understand how the body works",s:"What goes wrong and why"},
 {id:"doctor",icon:"message-circle",t:"Follow what a doctor says",s:"Know the words and what to ask"}]},
"gym":{q:"Why do you want to learn about training?",o:[
 {id:"strong",icon:"dumbbell",t:"Get stronger",s:"Know which lifts are worth it"},
 {id:"plan",icon:"map",t:"Plan my own workouts",s:"Pick lifts that don’t repeat each other"},
 {id:"safe",icon:"shield",t:"Lift without getting hurt",s:"Set up right and know your limits"}]},
"nutrition":{q:"Why do you want to learn nutrition?",o:[
 {id:"food",icon:"apple",t:"Know if a food is good for me",s:"Read a label and a plate"},
 {id:"balance",icon:"scale",t:"Eat a balanced day",s:"Spot too much or too little"},
 {id:"train",icon:"dumbbell",t:"Eat for training",s:"What helps you build muscle and recover"}]},
"football":{q:"Why do you want to learn football?",o:[
 {id:"watch",icon:"eye",t:"Follow a game on TV",s:"Know what’s happening on every play"},
 {id:"talk",icon:"message-circle",t:"Talk about it with friends",s:"Know the teams, the positions and the terms"},
 {id:"play",icon:"trophy",t:"Play a pickup game",s:"Throw, catch and know where to be"}]},
"cooking":{q:"Why do you want to learn cooking?",o:[
 {id:"meals",icon:"utensils",t:"Make good meals at home",s:"A few dishes you can cook any night"},
 {id:"free",icon:"lightbulb",t:"Cook without a recipe",s:"Know why food turns out the way it does"},
 {id:"save",icon:"wallet",t:"Spend less on takeout",s:"Shop well and use what you have"}]},
"stock-market":{q:"Why do you want to learn the stock market?",o:[
 {id:"start",icon:"wallet",t:"Start investing",s:"Open an account and know what to buy first"},
 {id:"pick",icon:"search",t:"Judge a stock",s:"Decide if the price makes sense"},
 {id:"news",icon:"newspaper",t:"Follow market news",s:"Know why prices moved today"}]},
"geography":{q:"Why do you want to learn geography?",o:[
 {id:"map",icon:"map",t:"Know where places are",s:"Find countries and capitals on a map"},
 {id:"news",icon:"newspaper",t:"Follow world news",s:"Know the places behind the stories"},
 {id:"why",icon:"mountain",t:"Know why places differ",s:"How land, water and weather shape life"}]},
"history":{q:"Why do you want to learn history?",o:[
 {id:"today",icon:"newspaper",t:"Understand the world today",s:"See how past events led to now"},
 {id:"order",icon:"list-ordered",t:"Know what happened when",s:"Put the big events in order"},
 {id:"stories",icon:"book-open",t:"Know the great stories",s:"The people, the choices and what came of them"}]}
};
