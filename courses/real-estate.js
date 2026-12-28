// Real estate. Goal: pass the New York real estate salesperson exam (assumed state, not yet confirmed).
// Modules group the state's 19 required subjects; the hours in each goal line add up to the 77-hour course.
// Quiz-only lessons (empty c). Questions are original, written from the law, regulations and state forms linked in s.
// File format is described in courses/README.md.
(window.COURSES=window.COURSES||[]).push((()=>{
const DOS=["NY Department of State: Real estate salesperson","https://dos.ny.gov/real-estate-salesperson1"];
const LAW=["NY Real Estate License Law (Article 12-A)","https://dos.ny.gov/system/files/documents/2025/05/real-estate-license-law_02.2025-eff-07.2025.pdf"];
const AGY=["NY agency disclosure form, buyer and seller","https://dos.ny.gov/system/files/documents/2023/09/dos-1736-f-disclosure-form-for-buyer-and-seller_09.2021.pdf"];
const R=(n,t)=>["19 NYCRR 175."+n+": "+t,"https://www.law.cornell.edu/regulations/new-york/19-NYCRR-175."+n];
const U=[
 {t:"License law",g:"Who needs a license and what it lets you do. 4 of 77 hours.",L:[
  {t:"Getting licensed",s:[DOS,LAW],c:[],Q:[
   {q:"How old must you be to get a New York salesperson license?",o:["21","18","20","19"],a:1,w:"18 for a salesperson. A broker must be 20."},
   {q:"How many hours is the required salesperson course?",o:["45","60","77","152"],a:2,w:"77 hours. The broker course is 152."},
   {q:"How long does a license last before you renew it?",o:["2 years","1 year","4 years","For life"],a:0,w:"The term is two years."},
   {q:"You pass the state exam, then wait. How long is the result good for?",o:["90 days","1 year","5 years","2 years"],a:3,w:"Two years. After that you'd take it again."},
   {q:"You passed the course and the exam. What else do you need before you can work?",o:["A sponsoring broker","A college degree","Your own office","A year of experience"],a:0,w:"A salesperson always works under a licensed broker, who has to authorize the application."},
   {q:"Continuing education for each renewal is…",o:["77 hours","10 hours","22.5 hours","None"],a:2,w:"22.5 hours each term, including fair housing and implicit bias."},
   {q:"Dana helps a stranger sell a house for a fee, with no license. This is…",o:["Fine for one sale","Fine if the fee is small","A parking-style fine at most","A misdemeanor"],a:3,w:"A single act is enough to break the license law, and violating it is a misdemeanor."},
   {q:"The seller refuses to pay Dana, who has no license. Can Dana sue for the fee?",o:["Yes, with a written contract","Generally no","Yes, for half","Yes, in small claims only"],a:1,w:"To sue for a commission you must show you were licensed when the claim arose."}]},
  {t:"Money and ads",s:[LAW,R(1,"Commingling money"),R(4,"Buying a listed property"),R(19,"Net listings"),R(25,"Advertising")],c:[],Q:[
   {q:"Mixing a client's money with the broker's own money is called…",o:["Escrow","Commingling","Amortizing","Steering"],a:1,w:"It's banned. Client money goes in a separate, special bank account."},
   {q:"A buyer hands a broker a $10,000 deposit. How soon must it be in the special account?",o:["The same day","10 business days","3 business days","By closing"],a:2,w:"Within three business days, in a federally insured bank."},
   {q:"Client money earns $40 of interest in that account. Can the broker just keep it?",o:["No","Yes, always","Yes, under $100","Yes, after closing"],a:0,w:"Only if all parties agree and it's deducted from the commission already earned."},
   {q:"A thankful seller wants to pay you, a salesperson, a $500 bonus directly. You…",o:["Take it and report it","Take it if it's cash","Split it with the buyer","Can only be paid by your broker"],a:3,w:"A salesperson can't accept pay for real estate work from anyone but the broker they work with."},
   {q:"“Get me $500,000 and keep anything above it.” This kind of listing is a…",o:["Net listing, banned in New York","Open listing, allowed","Net listing, allowed in writing","Exclusive agency listing"],a:0,w:"The seller gets a fixed net amount. New York brokers may not take net listings."},
   {q:"A broker wants to buy a house listed with them. First they must…",o:["Quit the listing for a year","Get a court order","Tell the owner they are the buyer","Offer above the asking price"],a:2,w:"They have to disclose their position to the listing owner before buying."},
   {q:"Which line breaks the advertising rules?",o:["“Sunny two-bedroom”","“Guaranteed 8% profit a year”","“Listed by Oak Brokerage”","“Near the park” (it is)"],a:1,w:"Ads can't guarantee future profits, and descriptions must be honest and accurate."},
   {q:"Whose name must always be in a salesperson's ad?",o:["The seller's","The state's","The buyer's","The broker's"],a:3,w:"You can appear in it, but the broker or brokerage name has to be there too."}]}]},
 {t:"Agency",g:"Who you work for and what you owe them. 11 of 77 hours, the biggest single subject.",L:[
  {t:"Who works for whom",s:[AGY,R(24,"Exclusive listings"),LAW],c:[],Q:[
   {q:"A seller's agent works for…",o:["Both sides equally","The buyer","The seller","The bank"],a:2,w:"The seller hired them, so the seller's interests come first."},
   {q:"Which one is NOT a duty an agent owes their client?",o:["A guaranteed sale price","Undivided loyalty","Confidentiality","Obedience"],a:0,w:"The duties are reasonable care, undivided loyalty, confidentiality, full disclosure, obedience and a duty to account."},
   {q:"You're the seller's agent. The seller says they'd take $20,000 less. A buyer asks. You…",o:["Tell them, honesty comes first","Hint at it","Tell them if they ask twice","Keep it private"],a:3,w:"It's confidential, and you owe loyalty to the seller."},
   {q:"You're the seller's agent and know the basement floods. A buyer is interested. You…",o:["Say nothing","Disclose it","Mention it after closing","Say “ask the seller” and stop"],a:1,w:"You don't represent the buyer, but you must deal honestly and disclose known facts that affect the property's value."},
   {q:"Sam works at another firm and helps the listing agent find buyers. Sam is a…",o:["Dual agent","Buyer's agent","Broker's agent","Property manager"],a:2,w:"A broker's agent is directed by the listing or buyer's agent, not by the seller or buyer."},
   {q:"You sign an exclusive right to sell, then find the buyer yourself. Do you owe the commission?",o:["Yes","No","Half","Only if the buyer has an agent"],a:0,w:"With an exclusive right to sell, the broker is paid no matter who finds the buyer."},
   {q:"Same story, but it was an exclusive agency listing. Do you owe it?",o:["Yes","Half","Only after 90 days","No"],a:3,w:"With an exclusive agency, an owner who finds the buyer alone owes no commission."},
   {q:"New York's agency disclosure law applies to…",o:["Office towers","Residential property","Farmland only","Every kind of property"],a:1,w:"Section 443 covers residential real property only."}]},
  {t:"Dual agency",s:[AGY],c:[],Q:[
   {q:"One broker represents both the buyer and the seller. That's…",o:["Always illegal","A net listing","Dual agency","Broker's agency"],a:2,w:"It's allowed, with conditions."},
   {q:"What makes dual agency legal in New York?",o:["Informed consent from both, in writing","A handshake","The seller's consent alone","A lower commission"],a:0,w:"Both sides have to agree in writing after the role is explained."},
   {q:"What do both clients give up under dual agency?",o:["The right to an inspection","The right to a lawyer","Honest dealing","Undivided loyalty"],a:3,w:"Nobody can be fully loyal to two opposite sides."},
   {q:"A dual agent's buyer asks, “What's the lowest they'd take?” The agent…",o:["Answers, the buyer is a client","Can't reveal it","Answers only in writing","Answers after an offer"],a:1,w:"The seller is a client too, and that number is confidential."},
   {q:"A broker assigns Ann to the buyer and Lee to the seller, with written consent. Ann and Lee are…",o:["Broker's agents","Unlicensed assistants","Designated sales agents","Co-owners"],a:2,w:"Each one argues for their own side while the broker supervises both."},
   {q:"With designated sales agents, does each client get full undivided loyalty?",o:["No","Yes","Only the seller does","Only the buyer does"],a:0,w:"They still can't give the full range of duties, and they have to explain that."},
   {q:"Can a client agree to dual agency in advance?",o:["Never","Only for rentals","Only through a judge","Yes, on the disclosure form"],a:3,w:"The state's form has a box for advance consent."},
   {q:"You represent only the buyer. Toward the seller you must…",o:["Share your buyer's top price","Deal honestly and fairly","Follow their instructions","Avoid all contact"],a:1,w:"You don't represent the seller, but you still owe honesty and fair dealing."}]}]},
 {t:"Ownership, contracts and leases",g:"Deeds, titles, liens and what makes a contract hold. 13 of 77 hours.",L:[]},
 {t:"Fair housing",g:"Who is protected and what you can't say or do. 6 of 77 hours.",L:[]},
 {t:"Mortgages, value and math",g:"Loans, pricing a home and the exam's math. 10 of 77 hours.",L:[]},
 {t:"Land and buildings",g:"Zoning, construction, hazards, city agencies and insurance. 11 of 77 hours.",L:[]},
 {t:"Condos, co-ops and managing property",g:"The kinds of ownership New York City runs on. 6 of 77 hours.",L:[]},
 {t:"Taxes and investment property",g:"Property tax, income tax and commercial deals. 16 of 77 hours.",L:[]}
];
return {id:"real-estate",short:"Real estate",icon:"house",title:"Real estate",blurb:"Study for the New York salesperson exam.",color:"#8a5a44",modules:U};
})());
