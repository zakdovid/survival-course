// Animals and wildlife. Module 1 is the photo quiz; the lessons come after it.
// File format is described in courses/README.md. Photos: iNaturalist, credited on each one.
(()=>{
const BLACK=[29599823,"","Robbie Hannawacker","CC0"],BROWN=[42060021,"","Dale Knox","CC0"],GRIZ=[24160860,"","neotrigonia","CC0"],GRIZ2=[42910945,"","Northcut","CC BY"],HAWK=[11900732,"","Anne Parsons","CC0"],WOLF=[6367395,"","Robbie Hannawacker","CC0"],MOUTH=[23546454,"","Rob Wadsworth","CC0"];
(window.COURSES=window.COURSES||[]).push({id:"animals",short:"Animals",icon:"paw-print",title:"Animals and wildlife",blurb:"Tell look-alikes apart.",color:"#ff9600", deep:"#c2410c",names:1,
 // Dec 30, 2026: a new first lesson moved the photo lessons down one place.
 moved:{"0-0":"0-1","0-1":"0-2","0-2":"0-3","0-3":"0-4"},
 modules:[{t:"Name that animal",g:"Tell look-alikes apart from photos.",L:[
  // Meets the two bears one at a time before the photo quiz mixes four of them.
  {t:"Black bear or grizzly?",s:[["National Park Service: bear identification", "https://home.nps.gov/glba/learn/nature/bear-identification.htm"]],safe:"Never walk up to a wild animal to check.",
   ask:[["Can I just go by color?","No. Black bears can be black, brown or blond, and grizzlies run from blond to nearly black. Look at the shoulders and the face."],["What is the hump?","It’s muscle over the front legs. Grizzlies have it and black bears don’t."],["Is a grizzly the same as a brown bear?","Yes. Grizzly is the name for brown bears that live inland in North America."]],
   p:[
   {nw:"word",tag:"New animal",w:"Black bear",x:"A bear with tall ears and <b>no hump</b> on its shoulders.",q:"Which one is the black bear?",
    o:[{p:HAWK,n:"Hawk"},{p:BLACK,n:"Black bear"},{p:MOUTH,n:"Snake"},{p:WOLF,n:"Wolf"}],a:1,f:["That’s a hawk. The bear is the big furry one.","Yes, that’s a black bear.","That’s a snake. The bear is the big furry one.","Close, but that’s a wolf. The bear is rounder and heavier."]},
   {nw:"signs",q:"How to know a black bear",p:BLACK,dots:[[43,22,"No hump","The line over its shoulders is smooth."],[86,17,"Tall ears","They stand up from its head."]]},
   {nw:"word",tag:"New animal",w:"Grizzly",x:"A bear with a <b>big hump</b> over its shoulders.",q:"Which one is the grizzly?",
    o:[{p:WOLF,n:"Wolf"},{p:HAWK,n:"Hawk"},{p:GRIZ,n:"Grizzly"},{p:BLACK,n:"Black bear"}],a:2,f:["That’s a wolf. Look for the bear with a hump.","That’s a hawk. Look for the bear with a hump.","Yes, that’s a grizzly.","That’s the black bear you just met. No hump."]},
   {nw:"signs",q:"How to know a grizzly",p:GRIZ,dots:[[50,20,"The hump","It’s muscle, right above the front legs."],[80,24,"A scooped face","It dips in between the eyes and the nose."]]},
   {nw:"pick",q:"You know both now. Tap the grizzly.",o:[{p:BLACK,alt:"First photo"},{p:GRIZ,alt:"Second photo"}],a:1,f:["No hump on this one, so it’s the black bear.","Yes. The hump gives it away."]},
   {tag:"Tricky one",photo:BROWN,ring:[52,24,"No hump"],q:"This bear is brown. Which is it?",o:["Black bear","Grizzly"],a:0,f:["","It’s brown, but there’s no hump."],w:"Black bears can be brown too, so look at the shoulders."},
   {tag:"One more",photo:GRIZ2,ring:[50,24,"Hump"],q:"And this one?",o:["Black bear","Grizzly"],a:1,f:["Look above the front legs. There’s a hump.",""],w:"The hump sits right above the front legs."},
   {q:"You see a bear far off. It’s nearly black, with a clear hump over its shoulders. What is it?",o:["A grizzly","A black bear","You can’t tell"],a:0,f:["","The name is about the kind of bear, not its color. Look at the hump.","The hump tells you."],w:"Color can fool you. The hump doesn’t."}
  ]},
  {t:"Bears",s:[["National Park Service: bear identification", "https://home.nps.gov/glba/learn/nature/bear-identification.htm"], ["National Zoo: Andean bear", "https://www.nationalzoo.si.edu/animals/andean-bear"], ["National Zoo: sloth bear", "https://nationalzoo.si.edu/node/6810"]],safe:"Never walk up to a wild animal to check.",ph:[
   {n:"Black bear",a:"a black bear",p:[
    [29599823, "Straight face, tall ears, no shoulder hump.", "Robbie Hannawacker", "CC0"],
    [42060021, "Black bears can be brown. No shoulder hump gives it away.", "Dale Knox", "CC0"],
    [20982543, "Tall ears and no shoulder hump.", "April McNiff", "CC BY"]]},
   {n:"Grizzly bear",a:"a grizzly bear",p:[
    [24160860, "Look for the shoulder hump and scooped face.", "neotrigonia", "CC0"],
    [53224422, "Scooped-in face. A black bear’s is straight.", "Matt Berger", "CC BY"],
    [42910945, "The hump sits right above the front legs.", "Northcut", "CC BY"]]},
   {n:"Sloth bear",a:"a sloth bear",p:[
    [47417713, "A pale muzzle and a very shaggy coat.", "Subhadra Devi", "CC BY"],
    [59560393, "The pale muzzle stands out against the black coat.", "datadan", "CC BY"],
    [66824336, "Shaggy all over, except for the short-haired muzzle.", "Johannes Schuster", "CC BY"]]},
   {n:"Spectacled bear",a:"a spectacled bear",p:[
    [289948407, "Pale rings around the eyes, like glasses.", "Attila Oláh", "CC BY"],
    [49070123, "Pale lines on the face. It climbs more than any other bear.", "sandy-espinozaf", "CC BY"],
    [227143102, "Each one has its own pale face markings.", "Naturalist Tours", "CC0"]]}]},
  {t:"Wolves and jackals",s:[["New York DEC: wolf or coyote (PDF)", "https://dec.ny.gov/sites/default/files/2025-10/largecanidid.pdf"], ["Animal Diversity Web: golden jackal", "https://animaldiversity.org/accounts/Canis_aureus/"], ["Animal Diversity Web: Ethiopian wolf", "https://animaldiversity.org/accounts/Canis_simensis"]],ph:[
   {n:"Gray wolf",a:"a gray wolf",p:[
    [6367395, "Small, round ears and a short, broad muzzle.", "Robbie Hannawacker", "CC0"],
    [2819964, "Very long legs and a broad muzzle.", "Nigel Voaden", "CC BY"],
    [4909114, "Wolves can be all black. Look at the very long legs.", "Desiree L. Narango", "CC BY"]]},
   {n:"Coyote",a:"a coyote",p:[
    [13638162, "Big ears and a long, pointed muzzle.", "Lori Brandt Dudzik", "CC BY-SA"],
    [29421395, "Very big ears for the size of its head.", "Billi Krochuk", "CC BY"],
    [31098187, "Long, pointed muzzle. A wolf’s is short and broad.", "Dennis White", "CC0"]]},
   {n:"Golden jackal",a:"a golden jackal",p:[
    [53097807, "Pale gold coat, and smaller than a coyote.", "saydelah", "CC BY"],
    [47820262, "Gold legs and face under a darker back.", "Manoj Karingamadathil", "CC BY-SA"],
    [58817065, "Hard to tell from a coyote. Place helps: jackals aren’t found in the Americas.", "Ashwin Viswanathan", "CC BY"]]},
   {n:"Ethiopian wolf",a:"an Ethiopian wolf",p:[
    [50013188, "Red coat with sharp white markings.", "Forest Botial-Jarvis", "CC BY"],
    [2040809, "White on the face and chin, against a red coat.", "Rafael Medina", "CC BY"],
    [53915052, "White legs and a black tail tip. It lives only in Ethiopia’s mountains.", "desertnaturalist", "CC BY"]]}]},
  {t:"Snakes",s:[["Clemson Extension: identifying copperheads", "https://hgic.clemson.edu/factsheet/identifying-copperhead-snakes/"], ["University of Florida: watersnake or water moccasin", "https://ufwildlife.ifas.ufl.edu/water_moccasin_watersnake_comparison.shtml"]],safe:"Never get closer to a snake to check.",ph:[
   {n:"Copperhead",a:"a copperhead",p:[
    [3550561, "Hourglass bands, narrow on top and wide on the sides. It’s venomous.", "Annika Lindqvist", "CC BY"],
    [48845285, "Copper-colored head and hourglass bands.", "Magdalena Porycki", "CC BY-SA"],
    [36375084, "A copper, arrow-shaped head. It’s venomous.", "Teá Montagna", "CC BY"]]},
   {n:"Cottonmouth",a:"a cottonmouth",p:[
    [23546454, "A dark stripe through the eye and a big, blocky head. It’s venomous.", "Rob Wadsworth", "CC0"],
    [53672, "It shows the white inside of its mouth as a warning.", "Elin Pierce", "CC0"],
    [27641553, "A very thick body, and a neck much thinner than the head.", "John G. Phillips", "CC BY"]]},
   {n:"Common watersnake",a:"a common watersnake",p:[
    [48557310, "Bands wide on top and narrow on the sides, the reverse of a copperhead.", "moxostoma", "CC BY"],
    [6929937, "A slim head that blends into the neck. No venom.", "Michael Ellis", "CC BY"],
    [49676064, "A slender head with no clear neck.", "mmp133", "CC BY"]]},
   {n:"Milksnake",a:"a milksnake",p:[
    [10903089, "Red-brown blotches with black edges. No venom.", "CatherineK", "CC BY-SA"],
    [49528254, "Dark red blotches with thin pale gaps.", "Marie Studer", "CC BY"],
    [43253252, "It can be brown too. Look for black edges and a slender head.", "jeffnoh", "CC BY"]]}]},
  {t:"Hawks",s:[["Cornell Lab: red-shouldered hawk look-alikes", "https://allaboutbirds.org/guide/Red-shouldered_Hawk/species-compare"], ["Audubon: Cooper’s or sharp-shinned", "https://audubon.org/news/a-beginners-guide-iding-coopers-and-sharp-shinned-hawks"]],ph:[
   {n:"Red-tailed hawk",a:"a red-tailed hawk",p:[
    [11900732, "The red tail gives it away.", "Anne Parsons", "CC0"],
    [29893425, "The top of the tail is red.", "christine123", "CC BY"],
    [219645, "A pale chest, with darker streaks across the belly.", "Marie Cerda", "CC BY"]]},
   {n:"Red-shouldered hawk",a:"a red-shouldered hawk",p:[
    [13819205, "Reddish shoulders, and a dark tail with thin white bands.", "Joshua Liverman", "CC BY"],
    [29766460, "A red-brown chest. A red-tailed hawk’s is pale.", "Laura Mae", "CC BY"],
    [639037, "Orange underneath, with thin white bands on a dark tail.", "John Hibbard", "CC BY"]]},
   {n:"Cooper’s hawk",a:"a Cooper’s hawk",p:[
    [33466799, "A dark cap with a paler neck behind it.", "Anne Parsons", "CC0"],
    [31234454, "A very long, banded tail with a rounded tip.", "Millie Basden", "CC BY"],
    [21418351, "A young one: brown streaks and a big head.", "Fyn Kynd", "CC BY-SA"]]},
   {n:"Sharp-shinned hawk",a:"a sharp-shinned hawk",p:[
    [45198635, "A small, round head and a flat tail tip.", "Louis Imbeau", "CC BY"],
    [25981463, "The small head barely sticks out past the wings.", "Owen Strickland", "CC BY"],
    [13134302, "A small head and a flat tail tip.", "Don Loarie", "CC BY"]]}]}
 ]},
 {t:"Lessons",g:"Being written.",L:[]}]});
})();
