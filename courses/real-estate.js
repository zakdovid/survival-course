// Real estate. Goal: pass the New York real estate salesperson exam (New York first, Florida later).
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
 {t:"Ownership, contracts and leases",g:"Deeds, titles, liens and what makes a contract hold. 13 of 77 hours.",L:[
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
 {t:"Fair housing",g:"Who is protected and what you can't say or do. 6 of 77 hours.",L:[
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
 {t:"Mortgages, value and math",g:"Loans, pricing a home and the exam's math. 10 of 77 hours.",L:[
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
 {t:"Land and buildings",g:"Zoning, construction, hazards, city agencies and insurance. 11 of 77 hours.",L:[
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
 {t:"Condos, co-ops and managing property",g:"The kinds of ownership New York City runs on. 6 of 77 hours.",L:[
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
 {t:"Taxes and investment property",g:"Property tax, income tax and commercial deals. 16 of 77 hours.",L:[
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
return {id:"real-estate",short:"Real estate",icon:"house",title:"Real estate",blurb:"Study for the New York salesperson exam.",color:"#ff7a3d", deep:"#c53f0f",game:{t:"Guess the home price",s:"Real Florida homes and what they sold for",u:"prices/"},modules:U};
})());
