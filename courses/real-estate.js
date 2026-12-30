// Real estate. Goal, from Dovid: buy his own home one day, and pass the real estate license exam. One route serves both.
// Being rebuilt unit by unit so it teaches first. Working with agents is done and works for any state. The other units are still the older quiz-only lessons for New York.
// Modules group the state's 19 required subjects; the hours in each goal line add up to the 77-hour course.
// Quiz-only lessons (empty c). Questions are original, written from the law, regulations and state forms linked in s.
// File format is described in courses/README.md.
(window.COURSES=window.COURSES||[]).push((()=>{
const DOS=["NY Department of State: Real estate salesperson","https://dos.ny.gov/real-estate-salesperson1"];
const LAW=["NY Real Estate License Law (Article 12-A)","https://dos.ny.gov/system/files/documents/2025/05/real-estate-license-law_02.2025-eff-07.2025.pdf"];
const AGY=["NY agency disclosure form, buyer and seller","https://dos.ny.gov/system/files/documents/2023/09/dos-1736-f-disclosure-form-for-buyer-and-seller_09.2021.pdf"];
const R=(n,t)=>["19 NYCRR 175."+n+": "+t,"https://www.law.cornell.edu/regulations/new-york/19-NYCRR-175."+n];
const W=(n,p)=>[n,"https://www.law.cornell.edu/wex/"+p];
const EPT=["NY Estates Law 6-2.2: how co-owners hold title","https://nysenate.gov/legislation/laws/EPT/6-2.2"];
const JT=W("Cornell: Joint tenancy","joint_tenancy"),DEED=W("Cornell: Deeds","deed"),QC=W("Cornell: Quitclaim deed","quitclaim_deed"),EAS=W("Cornell: Easement","easement"),MECH=W("Cornell: Mechanic's lien","mechanic's_lien"),EMD=W("Cornell: Eminent domain","eminent_domain"),NET=W("Cornell: Net lease","net_lease");
const GOB=["NY General Obligations Law 5-703: what must be in writing","https://nysenate.gov/legislation/laws/GOB/5-703"];
const PCD=["NY Real Property Law 462: property condition disclosure","https://www.nysenate.gov/legislation/laws/RPP/462"];
const TEN=["NY Attorney General: Tenants' rights guide","https://ag.ny.gov/publications/residential-tenants-rights-guide"];
const AGF=["NY Attorney General: Fair housing","https://ag.ny.gov/fair-housing"];
const SRC=["NY Attorney General: Source-of-income discrimination","https://ag.ny.gov/publications/source-income-discrimination"];
const HUD=["HUD: Fair Housing Act overview","https://www.hud.gov/helping-americans/fair-housing-act-overview"];
const FHA=["Fair Housing Act, 42 U.S.C. 3604","https://www.law.cornell.edu/uscode/text/42/3604"];
const BLK=["Federal rules on steering, ads and blockbusting","https://www.ecfr.gov/current/title-24/subtitle-B/chapter-I/part-100/subpart-B"];
const KEY=["CFPB: Mortgage key terms","https://www.consumerfinance.gov/consumer-tools/mortgages/answers/key-terms/"];
const PMI=["CFPB: Private mortgage insurance","https://www.consumerfinance.gov/ask-cfpb/what-is-private-mortgage-insurance-en-122/"];
const KIT=["CFPB: Home loan toolkit","https://files.consumerfinance.gov/f/documents/cfpb_your-home-loan-toolkit.pdf"];
const APR=["Massachusetts: The residential appraisal process","https://www.mass.gov/doc/re26r20-the-residential-appraisal-process/download"];
const CAP=["Wikipedia: Capitalization rate","https://en.wikipedia.org/wiki/Capitalization_rate"];
const ZBA=["St. Lawrence County: Zoning board overview","https://stlawco.gov/sites/default/files/Planning/CommunityProjects/ZBA%20Overview,%206%20per,%20handouts.pdf"];
const CO=["NYC Buildings: Certificate of occupancy","https://www.nyc.gov/site/buildings/property-or-business-owner/certificate-of-occupancy.page"];
const LEAD=["EPA: Lead paint disclosure rule","https://epa.gov/lead/lead-based-paint-disclosure-rule-section-1018-title-x"];
const RAD=["EPA: Radon action level","https://www.epa.gov/radon/what-epas-action-level-radon-and-what-does-it-mean"];
const FLD=["NAIC: Flood insurance","https://content.naic.org/index.php/consumer/flood-insurance.htm"];
const COOP=["NY Attorney General: Co-ops","https://ag.ny.gov/resources/individuals/tenants-homeowners/cooperatives"];
const CONDO=["NY Attorney General: Condominiums","https://ag.ny.gov/real-estate-finance-bureau/condominiums"];
const OFF=["NY Attorney General: Before you buy a co-op or condo","https://ag.ny.gov/you-buy-co-op-or-condo"];
const PTAX=["NY Tax Department: How property taxes are calculated","https://www.tax.ny.gov/pit/property/learn/proptaxcalc.htm"];
const EQR=["NY Tax Department: Equalization rate","https://www.tax.ny.gov/pubs_and_bulls/orpts/publications/pub-1121.htm"];
const TRT=["NY Tax Department: Real estate transfer tax","https://www.tax.ny.gov/bus/transfer/rptidx.htm"];
const HOME=["IRS: Selling your home","https://irs.gov/businesses/small-businesses-self-employed/sale-of-residence-real-estate-tax-tips"];
const LSE=["LoopNet: Common commercial leases","https://loopnet.com/cre-explained/finance/the-3-most-common-types-of-commercial-leases"];
const P527=["IRS Publication 527: Residential rental property","https://www.irs.gov/pub/irs-pdf/p527.pdf"];
const K1031=["IRS: Like-kind exchanges","https://www.irs.gov/pub/irs-pdf/i8824.pdf"];
const FLA=["Florida Statutes 475.278: what agents owe you","https://m.flsenate.gov/statutes/475.278"];
const OPEN=["National Association of Realtors: open houses and written agreements","https://www.nar.realtor/the-facts/consumer-guide-to-open-houses-and-written-agreements"];
const MASS=["Massachusetts: Dual agency","https://www.mass.gov/info-details/re49r05-dual-agency"];
const REDFIN=["Redfin: What is dual agency, and where it's banned","https://www.redfin.com/blog/what-is-dual-agency/"];
const FLR=["Florida Statutes 475.272: dual agency","https://m.flsenate.gov/Statutes/475.272"];
// the answers of the two worked exam questions
const HALL=["Tell the buyer, to be honest","Make up another reason","Say it’s private","Tell the buyer once there’s an offer"];
const PHONE=["Fine, since both agreed","Not OK until both agree in writing","Always illegal in every state","Fine if the commission is lower"];
const U=[
 {t:"Working with agents",g:"Who is on your side, when you buy a home and on the exam.",L:[
  {t:"Who works for whom",s:[AGY,FLA,OPEN],
   ask:[["Can I still talk to the seller’s agent?","Yes. Ask anything about the house. Just keep your top price, your deadline and your reasons for moving to yourself."],["What if I have no agent?","Then nobody in the deal works for you. The seller’s agent still can’t lie to you, but their job is to help the seller."],["Is it the same in every state?","Mostly. In some states, like Florida, an agent usually works for the deal and not fully for one side, unless you sign for more. They still have to be honest and keep your top price private."]],
   p:[
   {nw:"word",w:"Client",x:"A client is <b>the person an agent works for</b>. Rob sells homes, and Maya hired him.",q:"Who is Rob’s client?",
    o:[{p:"mail",n:"Mail carrier",s:"Brings letters"},{p:"roof",n:"Maya",s:"Hired Rob to sell her house"},{p:"tooth",n:"Dentist",s:"Fixes teeth"},{p:"bus",n:"Bus driver",s:"Drives the 42"}],a:1,
    f:["It’s Maya. She hired Rob, so he works for her.","Yes. She hired him, so he works for her.","It’s Maya. She hired Rob, so he works for her.","It’s Maya. She hired Rob, so he works for her."]},
   {nw:"hear",p:"agent",line:"Maya is my [[client]], so I’ll get her the best price I can.",w:"Client. The person an agent works for.",say:"Maya is my client, so I’ll get her the best price I can.",q:"Maya is selling. What does Rob want the price to be?",
    o:["As high as possible","As low as possible"],a:0,f:["Right. A higher price is better for Maya.","A low price helps the buyer. Rob works for Maya, and she’s selling."]},
   {nw:"isit",q:"You’re buying a home. Does this agent work for you?",yes:"Yes",no:"No",y:"You hired her, so you’re her client.",n:"The seller hired him, so the seller is his client.",rule:"Look for who hired them. That person is the client. Being friendly to you doesn’t change it.",
    o:[{p:"signed",n:"Ana",s:"You signed with her to find you a home",ok:1},{p:"forsale",n:"Rob",s:"His name is on the For Sale sign"},{p:"coffee",n:"Rob again",s:"Gives you a tour, coffee and great advice"},{p:"roof",n:"Ana again",s:"Shows you a house that Rob is selling",ok:1}]},
   {st:{icon:"user-check",title:"Careful what you tell the other side’s agent",x:[
     {b:"Rob is selling Maya’s house. You offer <b>$470,000</b>, and mention you could go up to <b>$500,000</b>.",pic:{art:"agent-seller",alt:"Rob works for Maya, the seller. You are the buyer."}},
     {q:"What can Rob do with that?",try:1,o:["Keep it to himself","Tell Maya","Forget he heard it"],a:1,f:["He doesn’t owe you that. You’re not his client.","Yes.","He works for Maya, and this helps her."]},
     {b:"He should tell Maya. Getting her more money is his job, so your $500,000 just became her target.",pic:{art:"agent-tells",alt:"Your top price goes from you to Rob, then to Maya."}},
     {b:"Now flip it. Maya tells Rob she’d take <b>$20,000 less</b>. He can’t tell you. It’s her secret, and sharing it would cost her.",pic:{art:"agent-secret",alt:"Maya’s secret goes to Rob and stops there. It doesn’t reach you."}},
     {pt:["Fiduciary duties","What an agent owes a client: loyalty, keeping secrets, telling them everything, following lawful instructions, reasonable care, and accounting for their money."]},
     {b:"There’s a limit. Rob can’t lie to you. If he knows the basement floods, in most states he has to tell you, even though you’re not his client.",pic:{art:"agent-honest",alt:"Rob has to tell you the basement floods."}},
     {q:"Ana is your agent, and you told her you must move by June. The seller’s agent asks her if you’re in a hurry. Ana should…",pic:0,o:["Say yes, to be honest","Keep it private","Say you’re in no rush"],a:1,f:["Honest means she can’t lie. It doesn’t mean giving away your secrets.","","That’s a lie. She works for you, but she still owes the other side honesty."],w:"You’re her client, so your deadline stays with her."}]}},
   {exam:1,st:{icon:"graduation-cap",title:"How the exam asks it",x:[
     {b:"Exam questions are wordier, but three checks solve this kind. A <b>broker</b> is an agent with a higher license.",pic:{paper:"A broker has a listing on Mr. Hall’s home. A buyer asks why he’s selling. Mr. Hall told the broker privately that he’s behind on his mortgage. The broker should…",o:HALL}},
     {b:"<b>1. Who hired the agent?</b> “Has a listing” means Mr. Hall did. He’s the client.",pic:{paper:"A broker <mark>has a listing on Mr. Hall’s home</mark>. A buyer asks why he’s selling. Mr. Hall told the broker privately that he’s behind on his mortgage. The broker should…",o:HALL}},
     {b:"<b>2. Who’s asking?</b> A buyer. Not the client.",pic:{paper:"A broker has a listing on Mr. Hall’s home. <mark>A buyer asks</mark> why he’s selling. Mr. Hall told the broker privately that he’s behind on his mortgage. The broker should…",o:HALL}},
     {b:"<b>3. A secret, or a problem with the house?</b> Being behind on a loan is Mr. Hall’s secret. The house is fine.",pic:{paper:"A broker has a listing on Mr. Hall’s home. A buyer asks why he’s selling. Mr. Hall <mark>told the broker privately that he’s behind on his mortgage</mark>. The broker should…",o:HALL}},
     {b:"So the broker says it’s private. That keeps the secret without a lie.",pic:{paper:"A broker has a listing on Mr. Hall’s home. A buyer asks why he’s selling. Mr. Hall told the broker privately that he’s behind on his mortgage. The broker should…",o:HALL,a:2}},
     {pt:["Three checks","Who hired the agent? Who’s asking? Is it a secret, or a problem with the house?"]},
     {q:"A seller’s agent knows the roof leaks. The seller says, “Don’t mention it.” A buyer asks about the roof. The agent should…",pic:0,o:["Say nothing, because the seller is the client","Tell the buyer it leaks","Say the roof is fine","Say to ask the seller, and leave it there"],a:1,f:["Loyalty covers the seller’s secrets. It doesn’t cover hiding a problem with the house.","","That’s a lie, and an agent owes a buyer honesty.","The agent knows, so passing the question along still hides it."],w:"It’s a problem with the house, so it has to come out."}]}},
   {q:"Which one is NOT a duty an agent owes their client?",o:["A guaranteed sale price","Undivided loyalty","Confidentiality","Obedience"],a:0,f:["","That is one. The client comes first.","That is one. Agents keep a client’s secrets.","That is one. Agents follow a client’s lawful instructions."],w:"An agent can work hard, but nobody can promise a price."}]},
  {t:"Dual agency",s:[AGY,MASS,REDFIN,FLR],
   ask:[["Should I agree to it?","It’s your choice. You can say no and bring your own agent. If you agree, nobody in the deal is there to push only for you."],["Is it allowed where I live?","It depends on the state. Many allow it when both sides agree in writing. Florida doesn’t allow it at all. Your state’s real estate office has the rule."],["What can a dual agent still do for me?","Explain the paperwork, tell you what they know about the house, and deal with you honestly. They can’t tell you what to offer."]],
   p:[
   {nw:"word",w:"Dual agency",x:"Dual agency is when <b>one agent works for both the buyer and the seller</b> of the same home.",q:"Which one is dual agency?",
    o:[{p:"sideL",n:"Rob and the buyer",s:"He works for the buyer only"},{p:"sideB",n:"Rob and both of them",s:"He works for buyer and seller"},{p:"sideR",n:"Rob and the seller",s:"He works for the seller only"},{p:"mail",n:"Mail carrier",s:"Works for neither"}],a:1,
    f:["That’s one side only. Dual means two.","Yes. One agent, both sides.","That’s one side only. Dual means two.","Dual agency is one agent working for both sides."]},
   {nw:"hear",p:"agent",line:"You want me to help you buy the house I’m selling? That’s [[dual agency]].",w:"Dual agency. One agent working for both the buyer and the seller.",say:"You want me to help you buy the house I’m selling? That’s dual agency.",q:"If you say yes, who does Rob work for?",
    o:["Only you","Only the seller","Both of you"],a:2,f:["The seller hired him first, and still has him.","He’d be your agent too.","Right. One agent, both sides."]},
   {nw:"isit",q:"Is it dual agency?",yes:"Yes",no:"No",y:"One agent has both sides of the same sale.",n:"No agent here has both sides of the same sale.",rule:"One agent, both sides, the same home. Leave out any part and it isn’t dual agency.",
    o:[{p:"sideB",n:"Rob sells Maya’s house",s:"He also represents the person buying it",ok:1},{p:"signed",n:"Ana works for you",s:"Rob, from another company, works for Maya"},{p:"roof",n:"Ana helps you buy a house",s:"She helps your friend buy a different one"},{p:"forsale",n:"You call the number on the sign",s:"You both sign, and that agent now represents you too",ok:1}]},
   {st:{icon:"users",title:"What do you give up?",x:[
     {b:"You love Maya’s house. Rob is selling it, and he offers to be your agent too. It sounds easier.",pic:{art:"dual",alt:"Rob works for both you and Maya."}},
     {q:"You say yes, then ask him the lowest price Maya would take. What does he do?",try:1,o:["Tells you, since you’re his client now","Says he can’t tell you","Takes a guess for you"],a:1,f:["Maya is his client too, and it’s her secret.","Right.","Even a hint would give away Maya’s secret."]},
     {b:"He can’t say. Maya is his client too. He also can’t tell her how high you’d go, so both secrets stop with him.",pic:{art:"dual-secret",alt:"Your limit and Maya’s limit both stop with Rob."}},
     {b:"He can explain the papers and tell you what he knows about the house. He can’t tell you what to offer, because that would hurt Maya."},
     {pt:["Undivided loyalty","Having an agent who is only on your side. In dual agency, the buyer and the seller both give it up."]},
     {b:"That’s a lot to give up, so states that allow it usually want both sides to agree <b>in writing</b> first. Some, like Florida, don’t allow it at all."},
     {q:"Rob is selling Dee’s condo and also represents Sam, who’s buying it. Sam says he’d pay $15,000 more if he had to. Rob should…",pic:0,o:["Tell Dee, since she hired him first","Keep it to himself","Raise Sam’s offer for him"],a:1,f:["Who came first doesn’t matter. Sam is his client too.","","He can’t change an offer on his own, and it would give Sam’s secret away."],w:"Both are his clients, so neither one’s limit gets shared."}]}},
   {exam:1,st:{icon:"graduation-cap",title:"How the exam asks it",x:[
     {b:"Most of these come down to who agreed, and how.",pic:{paper:"In a state that allows dual agency, a salesperson lists a house. A buyer asks the same salesperson to represent them on it. Both sides say yes by phone. This is…",o:PHONE}},
     {b:"<b>1. How many sides?</b> The same salesperson has the seller and the buyer. That’s dual agency.",pic:{paper:"In a state that allows dual agency, a salesperson <mark>lists a house</mark>. A buyer asks <mark>the same salesperson</mark> to represent them on it. Both sides say yes by phone. This is…",o:PHONE}},
     {b:"<b>2. Is it allowed there?</b> The question says so. That rules out “always illegal”.",pic:{paper:"In <mark>a state that allows dual agency</mark>, a salesperson lists a house. A buyer asks the same salesperson to represent them on it. Both sides say yes by phone. This is…",o:PHONE}},
     {b:"<b>3. Did both agree in writing?</b> Both agreed, but only by phone. The <b>commission</b>, what the agent gets paid, doesn’t change that.",pic:{paper:"In a state that allows dual agency, a salesperson lists a house. A buyer asks the same salesperson to represent them on it. Both sides <mark>say yes by phone</mark>. This is…",o:PHONE}},
     {b:"So it’s not OK until both sign.",pic:{paper:"In a state that allows dual agency, a salesperson lists a house. A buyer asks the same salesperson to represent them on it. Both sides say yes by phone. This is…",o:PHONE,a:1}},
     {pt:["Three checks","How many sides does one agent have? Is it allowed there? Did both agree in writing?"]},
     {q:"In a state that allows dual agency, a broker gets the seller’s written consent, then represents the buyer too. The buyer is never told. What’s wrong?",pic:0,o:["Nothing, the seller agreed","The buyer never agreed in writing","The broker should have asked for a lower commission"],a:1,f:["It takes both. The buyer gives up loyalty too.","","The commission isn’t the problem. The buyer doesn’t know."],w:"Both sides have to know, and both have to agree in writing."}]}},
   {q:"What do both clients give up under dual agency?",o:["The right to an inspection","The right to a lawyer","Honest dealing","Undivided loyalty"],a:3,f:["You can still have the home inspected.","You can still have your own lawyer.","A dual agent still has to be honest with both.",""],w:"Nobody can be fully loyal to two opposite sides."}]}]},
 {t:"License law",exam:1,g:"Who needs a license and what it lets you do. 4 of 77 hours.",L:[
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
 {t:"Ownership, contracts and leases",exam:1,g:"Deeds, titles, liens and what makes a contract hold. 13 of 77 hours.",L:[
  {t:"Owning property together",s:[EPT,JT,DEED,QC,EAS,MECH],c:[],Q:[
   {q:"Two friends buy a house. The deed doesn't say how they own it. In New York they're…",o:["Joint tenants", "Tenants by the entirety", "Tenants in common", "Partners in a co-op"],a:2,w:"That's the default for co-owners who aren't married, unless the deed says joint tenancy."},
   {q:"A married couple buys a house and the deed says nothing more. They own it as…",o:["Tenants by the entirety", "Tenants in common", "Net lessees", "Life tenants"],a:0,w:"That's the default for a married couple in New York."},
   {q:"Ann and Bo are joint tenants. Ann dies. Who gets her share?",o:["Ann's children", "The state", "The bank", "Bo"],a:3,w:"Joint tenancy has a right of survivorship: the surviving owner takes it all."},
   {q:"Cy and Di are tenants in common. Cy dies. Who gets Cy's share?",o:["Di", "Cy's heirs", "The county", "It's sold at auction"],a:1,w:"There's no survivorship here. The share goes through Cy's estate."},
   {q:"Which deed gives a buyer the most protection?",o:["Quitclaim deed", "Warranty deed", "Special warranty deed", "An unsigned deed"],a:1,w:"The seller stands behind the title with a set of promises, called covenants."},
   {q:"Someone hands you a quitclaim deed. What does it promise about the title?",o:["That it's clear", "That there's no mortgage", "That the seller owns all of it", "Nothing"],a:3,w:"You get whatever interest they have, if any."},
   {q:"Who has to sign a deed for it to be valid?",o:["The grantor (giving it)", "The grantee (getting it)", "The broker", "The mayor"],a:0,w:"The grantor signs, and the deed must be delivered to the grantee."},
   {q:"Your neighbor has the right to use your driveway to reach their house. That right is…",o:["A lien", "A lease", "An easement", "A deed"],a:2,w:"It's permission to use land without owning it."}]},
  {t:"Contracts and leases",s:[GOB,PCD,TEN,MECH],c:[],Q:[
   {q:"You shake hands on buying a house for $400,000. Nothing's written. In New York the deal is…",o:["Binding", "Binding for 30 days", "Binding if there's a witness", "Void"],a:3,w:"A contract to sell real property must be in writing and signed."},
   {q:"Which lease can be made without anything in writing?",o:["A 2-year lease", "A 6-month lease", "A 3-year lease", "A 10-year lease"],a:1,w:"Leases for longer than one year must be in writing."},
   {q:"The rent is $2,000. What's the most a landlord can take as a security deposit?",o:["$2,000", "$4,000", "$3,000", "No limit"],a:0,w:"It's capped at one month's rent."},
   {q:"A tenant moves out of an unregulated apartment. How soon is the deposit due back?",o:["30 days", "60 days", "14 days", "6 months"],a:2,w:"With an itemized list if anything is held back."},
   {q:"The rent is $1,500 and it's 10 days late. The highest late fee is…",o:["$75", "$150", "$50", "$100"],a:2,w:"It's $50 or 5% of the rent, whichever is less. 5% would be $75."},
   {q:"The most a landlord can charge for an application and background check is…",o:["$20", "$50", "$100", "One week's rent"],a:0,w:"And the tenant must get a copy of the report."},
   {q:"A seller of a single-family house must give the property condition disclosure…",o:["At closing", "Before the buyer signs the contract", "Within a year of the sale", "Only if the buyer asks"],a:1,w:"The buyer has to get it before signing a binding contract."},
   {q:"A roofer isn't paid for work on a house. What can they put on the property?",o:["An easement", "A variance", "A quitclaim", "A mechanic's lien"],a:3,w:"It's a claim on the property for unpaid labor or materials."}]}]},
 {t:"Fair housing",exam:1,g:"Who is protected and what you can't say or do. 6 of 77 hours.",L:[
  {t:"Who is protected",s:[AGF,HUD,SRC],c:[],Q:[
   {q:"Which of these is protected by the federal Fair Housing Act?",o:["Credit score", "Being a smoker", "Owning a boat", "Familial status"],a:3,w:"The seven are race, color, national origin, religion, sex, familial status and disability."},
   {q:"“Familial status” protects…",o:["Married couples only", "Homes with children under 18", "People with famous relatives", "Anyone over 62"],a:1,w:"A landlord generally can't turn a family away for having kids."},
   {q:"Which one is protected by New York State but not on the federal list?",o:["Lawful source of income", "Race", "Religion", "Disability"],a:0,w:"New York also adds age, sexual orientation, gender identity, marital status and military status."},
   {q:"A landlord says, “We don't take housing vouchers.” In New York that's usually…",o:["Fine if it's in the ad", "Fine for one building", "Illegal discrimination", "A zoning issue"],a:2,w:"A voucher is a lawful source of income."},
   {q:"A landlord turns someone away for being in the military. In New York this is…",o:["Legal", "Legal in peacetime", "Illegal", "Legal with notice"],a:2,w:"Military status is protected by the state's Human Rights Law."},
   {q:"Which housing is exempt from New York's age rule?",o:["A 55+ community", "A 40-unit rental tower", "A new condo building", "Any building with an elevator"],a:0,w:"Housing for people 55+ or 62+ is exempt."},
   {q:"A landlord won't rent to you because of your lawful job. Whose fair housing law names that?",o:["Nobody's", "New York City's", "The federal government's", "Delaware's"],a:1,w:"The city adds lawful occupation and partnership status to the state's list."},
   {q:"How long do you have to file a housing complaint with HUD?",o:["30 days", "10 years", "One week", "One year"],a:3,w:"One year."}]},
  {t:"What you can't do",s:[FHA,BLK,AGF],c:[],Q:[
   {q:"An agent only shows a Black family homes in Black neighborhoods. This is…",o:["Steering", "Blockbusting", "Commingling", "Dual agency"],a:0,w:"Guiding people toward or away from areas because of a protected trait."},
   {q:"“Sell now, those people are moving in.” This is…",o:["Steering", "Net listing", "Blockbusting", "Good advice"],a:2,w:"Pushing people to sell, for profit, by scaring them about who's arriving."},
   {q:"The scare worked on nobody and the agent earned nothing. Is it still blockbusting?",o:["No", "Yes", "Only if someone sold", "Only if it was in writing"],a:1,w:"Profit has to be a motive. It doesn't have to actually happen."},
   {q:"Which ad line is a problem?",o:["“Two blocks from the train”", "“Large eat-in kitchen”", "“No smoking”", "“Perfect for a Christian couple”"],a:3,w:"It states a preference by religion. Describe the home, not the buyer."},
   {q:"“It's already rented,” you tell a caller because of their accent. It's still empty. This is…",o:["Rude but legal", "Legal over the phone", "Legal if the owner asked", "Illegal"],a:3,w:"Lying about availability because of national origin breaks the Fair Housing Act."},
   {q:"A blind tenant has a guide dog. The building bans pets. The landlord should…",o:["Refuse, rules are rules", "Allow the dog", "Charge double rent", "Ask the neighbors to vote"],a:1,w:"A reasonable accommodation means bending a rule when a disability calls for it."},
   {q:"A tenant in a wheelchair wants grab bars in the bathroom and will pay. Under federal law the landlord…",o:["Can refuse", "Can refuse in old buildings", "Must allow it", "Must evict them"],a:2,w:"It's a reasonable modification, at the tenant's expense."},
   {q:"Your seller says, “Don't show it to families with kids.” You…",o:["Refuse to follow that", "Follow it, they're your client", "Follow it quietly", "Raise the price for families"],a:0,w:"Obedience covers lawful instructions only."}]}]},
 {t:"Mortgages, value and math",exam:1,g:"Loans, pricing a home and the exam's math. 10 of 77 hours.",L:[
  {t:"Mortgages",s:[KEY,PMI,KIT],c:[],Q:[
   {q:"A $400,000 home with an $80,000 down payment. What's the loan-to-value?",o:["80%", "20%", "75%", "120%"],a:0,w:"The loan is $320,000. $320,000 ÷ $400,000 = 80%."},
   {q:"With a conventional loan, you usually pay for private mortgage insurance when you put down…",o:["More than 20%", "Exactly half", "Less than 20%", "Any amount"],a:2,w:"Under 20% down, the lender sees more risk."},
   {q:"Who does private mortgage insurance protect?",o:["The buyer", "The lender", "The seller", "The broker"],a:1,w:"You pay for it, but you can still lose the home if you fall behind."},
   {q:"PITI, the parts of a monthly payment, stands for principal, interest, taxes and…",o:["Inspection", "Income", "Installments", "Insurance"],a:3,w:"Principal, interest, taxes, insurance."},
   {q:"One point on a $300,000 loan costs…",o:["$300", "$30,000", "$1,000", "$3,000"],a:3,w:"A point is 1% of the loan. Paying it lowers your rate."},
   {q:"Small payments for years, then one huge one at the end. That's a…",o:["Fixed-rate loan", "Balloon loan", "Fully amortized loan", "Home inspection"],a:1,w:"If you can't make the last payment you may have to refinance or sell."},
   {q:"Each payment covers interest and some of the balance, until you owe nothing. That's…",o:["Appreciation", "Assessment", "Amortization", "Escrow"],a:2,w:"The balance shrinks a little with every payment."},
   {q:"Your lender keeps an account that pays your property tax and insurance. It's called…",o:["Escrow", "Equity", "Easement", "A point"],a:0,w:"Part of each monthly payment goes into it."}]},
  {t:"Value and math",s:[APR,CAP],c:[],Q:[
   {q:"Which method prices a typical house from recent sales of similar ones?",o:["Cost approach", "Sales comparison", "Income approach", "Assessment"],a:1,w:"It's the main one for single-family homes."},
   {q:"A brand-new library almost never gets sold. Best way to value it?",o:["Sales comparison", "Income approach", "Ask the librarian", "Cost approach"],a:3,w:"With no sales and no rent, you work from what it would cost to build."},
   {q:"A comparable sold for $500,000 and has a pool worth $20,000. Yours has none. Adjusted price?",o:["$520,000", "$500,000", "$480,000", "$20,000"],a:2,w:"The comparable is better, so subtract. You adjust the comparable, never your own property."},
   {q:"A building earns $60,000 a year after expenses, and similar ones sell at a 6% cap rate. Its value?",o:["$1,000,000", "$360,000", "$600,000", "$3,600,000"],a:0,w:"Income ÷ cap rate: $60,000 ÷ 0.06."},
   {q:"Same building, but the cap rate rises to 8%. The value…",o:["Falls to $750,000", "Rises to $1,250,000", "Stays the same", "Falls to $480,000"],a:0,w:"$60,000 ÷ 0.08. A higher cap rate means a lower value."},
   {q:"A home sells for $600,000 at a 5% commission. The total commission is…",o:["$3,000", "$50,000", "$30,000", "$12,000"],a:2,w:"$600,000 × 0.05."},
   {q:"That $30,000 is split evenly between two firms. Yours pays you 60% of its half. You get…",o:["$18,000", "$15,000", "$6,000", "$9,000"],a:3,w:"Half is $15,000. 60% of that is $9,000."},
   {q:"A lot is 100 ft by 217.8 ft. How many acres? (1 acre = 43,560 sq ft)",o:["1 acre", "Half an acre", "2 acres", "A quarter acre"],a:1,w:"100 × 217.8 = 21,780 sq ft, half of 43,560."}]}]},
 {t:"Land and buildings",exam:1,g:"Zoning, construction, hazards, city agencies and insurance. 11 of 77 hours.",L:[
  {t:"Zoning and land use",s:[ZBA,EMD,CO],c:[],Q:[
   {q:"You want to open a shop in a homes-only zone. You need a…",o:["Area variance", "Use variance", "Quitclaim deed", "Building inspection"],a:1,w:"It lets land be used for something the zone doesn't allow."},
   {q:"Your new shed would sit 2 feet too close to the property line. You need an…",o:["Use variance", "Easement", "Eviction", "Area variance"],a:3,w:"It's about size and distance, not what the land is used for."},
   {q:"Which is harder to get?",o:["An area variance", "They're equal", "A use variance", "Neither needs approval"],a:2,w:"You have to prove unnecessary hardship, including no reasonable return on any allowed use."},
   {q:"A corner store was there before the area was zoned for homes only. It's a…",o:["Nonconforming use", "Use variance", "Illegal use", "Public taking"],a:0,w:"It was legal first, so it can generally stay."},
   {q:"That store closes and is abandoned for years. Its special status…",o:["Can be lost", "Lasts forever", "Passes to the neighbors", "Doubles"],a:0,w:"Abandoning the use can end it."},
   {q:"Who hears an appeal when the zoning officer says no?",o:["The listing broker", "The county clerk", "The zoning board of appeals", "The Department of State"],a:2,w:"It can grant variances and interpret the rules."},
   {q:"The state takes a house to build a highway. This power is called…",o:["Escheat", "Steering", "Foreclosure", "Eminent domain"],a:3,w:"The government can take private property for public use."},
   {q:"When that happens, the owner must get…",o:["Nothing", "Just compensation", "A new house nearby", "Twice the tax value"],a:1,w:"The Fifth Amendment requires it. It's usually fair market value."}]},
  {t:"Hazards, buildings and insurance",s:[LEAD,RAD,CO,FLD],c:[],Q:[
   {q:"Federal lead paint disclosure covers most homes built before…",o:["1950", "1990", "1978", "2000"],a:2,w:"Homes built after 1977 aren't covered."},
   {q:"How many days does a buyer get to test for lead paint?",o:["10", "3", "30", "60"],a:0,w:"Sellers must give buyers a 10-day window."},
   {q:"Along with what they know about lead paint, a seller must hand over…",o:["A new paint job", "A $500 credit", "A blood test", "An EPA lead pamphlet"],a:3,w:"It's called “Protect Your Family From Lead in Your Home.”"},
   {q:"At what radon level does the EPA say to fix a home?",o:["0.4 pCi/L", "4 pCi/L", "40 pCi/L", "400 pCi/L"],a:1,w:"4 or more. Between 2 and 4 it says to consider it."},
   {q:"Which paper states a building's legal use?",o:["The deed", "Certificate of occupancy", "The listing agreement", "The mortgage"],a:1,w:"In New York City it comes from the Department of Buildings."},
   {q:"A new building has no certificate of occupancy, not even a temporary one. Can people move in?",o:["Yes", "Yes, if they sign a waiver", "Only on weekends", "No"],a:3,w:"No one may legally occupy it until one is issued."},
   {q:"A river floods a home with a normal homeowners policy. The flood damage is…",o:["Usually not covered", "Always covered", "Covered up to half", "Covered after a year"],a:0,w:"Flood insurance is a separate policy."},
   {q:"You buy a federal flood policy today for the home you've owned for years. It usually starts in…",o:["1 day", "6 months", "30 days", "1 year"],a:2,w:"Waiting until a storm is coming is too late."}]}]},
 {t:"Condos, co-ops and managing property",exam:1,g:"The kinds of ownership New York City runs on. 6 of 77 hours.",L:[
  {t:"Co-op or condo",s:[COOP,CONDO,PCD,OFF],c:[],Q:[
   {q:"When you buy a co-op, what do you actually own?",o:["The apartment itself", "The land under it", "Shares in a corporation", "The hallway"],a:2,w:"The shares come with a long-term lease on your apartment."},
   {q:"The lease a co-op owner gets is called a…",o:["Proprietary lease", "Net lease", "Ground lease", "Sublease"],a:0,w:"It ties your shares to your apartment."},
   {q:"When you buy a condo, you own…",o:["Shares in a corporation", "A 99-year lease", "Only the furniture", "Your unit, plus a share of the common areas"],a:3,w:"The unit is separate real estate, and the common parts are owned together."},
   {q:"Who owns the lobby in a condo building?",o:["The first buyer", "All the unit owners together", "The city", "The doorman"],a:1,w:"Each has an undivided interest in the common elements."},
   {q:"A co-op's monthly maintenance is based on…",o:["Your income", "How many shares your apartment has", "Your age", "How often you're home"],a:1,w:"More shares, more maintenance."},
   {q:"Which one is a share of a company rather than real estate you hold directly?",o:["A condo", "A two-family house", "A vacant lot", "A co-op"],a:3,w:"That's the biggest difference between the two."},
   {q:"You're buying a brand-new condo from its developer. Which document spells out the deal?",o:["The offering plan", "The rent roll", "The zoning map", "The flood map"],a:0,w:"The state Attorney General's office reviews it."},
   {q:"Does New York's property condition disclosure apply to a condo or co-op sale?",o:["Yes", "Only for co-ops", "No", "Only above $1 million"],a:2,w:"It covers one-to-four family homes, not condos or co-ops."}]},
  {t:"Managing rentals",s:[TEN],c:[],Q:[
   {q:"A tenant stops paying. The landlord changes the locks. This is…",o:["Fine after 30 days", "Fine with a note on the door", "Fine if they're warned", "Illegal"],a:3,w:"Only a court can order an eviction."},
   {q:"Who may physically carry out an eviction?",o:["The landlord", "A sheriff, marshal or constable", "The broker", "The superintendent"],a:1,w:"And only with a warrant from the court."},
   {q:"Before going to court over unpaid rent, the landlord must first give a written…",o:["14-day rent demand", "3-day warning", "60-day notice", "Apology"],a:0,w:"It has to be written, and it comes first."},
   {q:"No heat all January. Which right does this break?",o:["The right of survivorship", "The offering plan", "The warranty of habitability", "The net lease rule"],a:2,w:"Every home lease includes a right to a safe, livable apartment."},
   {q:"The lease says, “Tenant gives up the right to a livable apartment.” That line is…",o:["Binding", "Binding for a year", "Void", "Binding if initialed"],a:2,w:"It can't be waived."},
   {q:"An unregulated tenant of 3 years gets a 10% rent increase. How much notice?",o:["90 days", "30 days", "60 days", "None"],a:0,w:"Increases above 5% need notice: 30 days under a year, 60 for one to two years, 90 beyond that."},
   {q:"In New York City, rent stabilization generally covers buildings with 6 or more units built before…",o:["1920", "1974", "1990", "2010"],a:1,w:"Before January 1, 1974."},
   {q:"Rent is due on the 1st. A late fee is allowed only once it's more than…",o:["1 day late", "15 days late", "30 days late", "5 days late"],a:3,w:"Then the cap is $50 or 5% of the rent, whichever is less."}]}]},
 {t:"Taxes and investment property",exam:1,g:"Property tax, income tax and commercial deals. 16 of 77 hours.",L:[
  {t:"Property and sale taxes",s:[PTAX,EQR,TRT,HOME],c:[],Q:[
   {q:"A home is assessed at $200,000 after exemptions. The rate is $25 per $1,000. The yearly tax?",o:["$2,500", "$8,000", "$50,000", "$5,000"],a:3,w:"200 × $25."},
   {q:"A town needs $2 million and has $40 million of taxable assessments. The rate per $1,000 is…",o:["$20", "$50", "$5", "$80"],a:1,w:"$2 million ÷ $40 million × 1,000."},
   {q:"A town's equalization rate is 50. Homes are assessed at about…",o:["Half of market value", "Double market value", "Full market value", "Whatever they sold for"],a:0,w:"It's total assessed value ÷ total market value."},
   {q:"Who normally pays New York State's transfer tax on a sale?",o:["The buyer", "The broker", "The seller", "The bank"],a:2,w:"It's $2 for every $500 of the price."},
   {q:"A home outside the city sells for $500,000. New York State's transfer tax is…",o:["$500", "$5,000", "$2,000", "$10,000"],a:2,w:"$500,000 ÷ 500 = 1,000. Times $2."},
   {q:"The “mansion tax” starts at a price of…",o:["$1 million", "$500,000", "$5 million", "$10 million"],a:0,w:"It's 1% on homes at $1 million or more."},
   {q:"Who normally pays the mansion tax?",o:["The seller", "The buyer", "The broker", "Nobody yet"],a:1,w:"The regular transfer tax is the seller's. This one is the buyer's."},
   {q:"A single person sells their home of 6 years for $200,000 more than they paid. How much gain is federally taxed?",o:["All of it", "Half", "$50,000", "None"],a:3,w:"They can exclude up to $250,000 if they owned and lived there 2 of the last 5 years. Couples filing jointly: up to $500,000."}]},
  {t:"Investment property",s:[CAP,NET,LSE,P527,K1031],c:[],Q:[
   {q:"Net operating income is rent minus operating expenses. Which cost is NOT subtracted?",o:["Mortgage interest", "Property tax", "Repairs", "Insurance"],a:0,w:"The loan belongs to the owner, not the building."},
   {q:"Rent is $100,000, operating costs are $40,000 and mortgage payments are $35,000. The net operating income is…",o:["$25,000", "$65,000", "$60,000", "$100,000"],a:2,w:"Leave the mortgage out: $100,000 − $40,000."},
   {q:"That building is worth $750,000. Its cap rate?",o:["13%", "8%", "3%", "60%"],a:1,w:"$60,000 ÷ $750,000."},
   {q:"In a triple net lease, the tenant pays rent plus…",o:["Nothing else", "Only water", "The owner's mortgage", "Taxes, insurance and maintenance"],a:3,w:"It's common for stores with a single tenant."},
   {q:"A mall shop pays base rent plus 6% of its sales. That's a…",o:["Gross lease", "Proprietary lease", "Triple net lease", "Percentage lease"],a:3,w:"The landlord shares in good months."},
   {q:"Over how many years is a rental house usually depreciated for federal tax?",o:["10", "27.5", "15", "50"],a:1,w:"27.5 years under the usual IRS system."},
   {q:"What part of a rental can't be depreciated?",o:["The roof", "The walls", "The land", "The plumbing"],a:2,w:"Land doesn't wear out."},
   {q:"In a 1031 exchange you swap one investment property for another. You must name the new one within…",o:["45 days", "10 days", "180 days", "1 year"],a:0,w:"Name it in 45 days, and close within 180 or by your tax return's due date if that's sooner."}]}]}
];
return {id:"real-estate",short:"Real estate",icon:"house",title:"Real estate",blurb:"Buy your own home, and pass the license exam.",color:"#ff7a3d", deep:"#c53f0f",game:{t:"Guess the home price",s:"Real Florida homes and what they sold for",u:"prices/"},// asked when the course is added. Without "exam", everything marked exam:1 is left out
 why:{q:"Why do you want to study real estate?",o:[{id:"home",icon:"house",t:"Buy my own home",s:"Know who’s on your side and what to say"},{id:"exam",icon:"graduation-cap",t:"Pass the license exam",s:"Adds exam questions. Practice is New York for now"}]},
 // Agents moved to the front and was rebuilt on December 30, 2026, so its two old quiz lessons don't count as done
 moved:{"0-0":"1-0","0-1":"1-1","1-0":null,"1-1":null},
 terms:{
  "agent":{x:"Someone with a license who helps people buy, sell or rent property.",at:"Who works for whom"},
  "broker":{x:"An agent with a higher license, who can run the company other agents work for.",at:"Who works for whom"},
  "commission":{x:"What an agent gets paid for a sale, usually a share of the price.",at:"Dual agency"},
  "client":"The person an agent works for.",
  "seller's agent":{x:"The agent the seller hired. Their job is to get the seller the best deal.",at:"Who works for whom"},
  "buyer's agent":{x:"The agent the buyer hired. Their job is to get the buyer the best deal.",at:"Who works for whom"},
  "listing":{x:"The agreement where a seller hires an agent to sell their home. Also the home that’s for sale.",at:"Who works for whom"},
  "fiduciary duties":"What an agent owes a client: loyalty, keeping secrets, telling them everything, following lawful instructions, reasonable care, and accounting for their money.",
  "dual agency":"When one agent works for both the buyer and the seller of the same home.",
  "undivided loyalty":"Having an agent who is only on your side."},
 modules:U};
})());
