// Finance, markets and real estate. Goal: read or hear any finance conversation and know what they mean.
// Each lesson: definition, example, why each side wants it, a real-world case, then a quiz.
// Company numbers come from filings and show their date. Educational only, not investment advice.
// File format is described in courses/README.md.
(window.COURSES=window.COURSES||[]).push((()=>{
const FED=["St. Louis Fed: How compound interest works","https://www.stlouisfed.org/open-vault/2018/september/how-compound-interest-works"];
const STK=["Investor.gov: Stocks","https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks"];
const BND=["Investor.gov: Bonds","https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products/bonds"];
const FCIC=["FCIC report on 2007 bank leverage, via PBS NewsHour","https://www.pbs.org/newshour/economy/financial-crisis-commission-strikes-some-common-ground"];
const LTV=["CFPB: What is a loan-to-value ratio?","https://consumerfinance.gov/ask-cfpb/what-is-a-loan-to-value-ratio-and-how-does-it-relate-to-my-costs-en-121"];
const MRG=["SEC: Understanding margin accounts","https://www.sec.gov/investor/alerts/ib_marginaccounts.pdf"];
const RSK=["Investor.gov: What is risk?","https://www.investor.gov/introduction-investing/investing-basics/what-risk"];
const FND=["Investor.gov: Mutual funds and ETFs","https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-1"];
const AAPL=["Apple FY2026 statements (year to Sept 26, 2026)","https://images.apple.com/newsroom/pdfs/fy2026q4/FY26_Q4_Consolidated_Financial_Statements.pdf"];
const K10=["Apple 10-K, fiscal 2026","https://s2.q4cdn.com/470004039/files/doc_earnings/2026/q4/filing/10K-Q4-2026-as-filed.pdf"];
const K24=["Apple 10-K, fiscal 2024 (SEC)","https://www.sec.gov/Archives/edgar/data/320193/000032019324000123/aapl-20240928.htm"];
const YH=["Yahoo Finance: AAPL, close Dec 23, 2026","https://finance.yahoo.com/quote/AAPL/"];
const PE=["Nasdaq: What is the P/E ratio?","https://www.nasdaq.com/articles/what-is-the-price-to-earnings-p-e-ratio"];
const FCF=["Chase: Free cash flow","https://www.chase.com/business/knowledge-center/manage/free-cash-flow"];
// def, example, sides, real world → the four cards every lesson uses
const L4=(t,s,def,ex,sides,real,Q,q)=>({t,s,c:[
 {h:"Definition",b:def,q:q||[]},{h:"Example",b:ex,q:[]},{h:"Why each side wants it",b:sides,q:[]},{h:"Real world",b:real,q:[]}],Q});
const U=[
 {t:"The basics",g:"Interest, ownership vs debt, leverage, risk and liquidity.",L:[
  {t:"Interest and compounding",s:[FED],
   ask:[["Why would anyone pay interest?", "Because they get the money now. A friend who borrows $1,000 can use it today, and the $100 is the price of not having to save up first."], ["What if it didn't compound?", "You'd earn 10% of the first $1,000 every year: $100, $100, $100. After 3 years that's $1,300, not $1,331. The gap looks small at first and gets huge over decades."], ["Why 72?", "It's a number that makes the math land close for everyday rates and divides easily. The exact answer uses logarithms. It's a good estimate around 5% to 12% and drifts at very high rates."]],
   v:[
   {k:"steps",tag:"The problem",x:[["user","A friend needs $1,000","They’ll pay you back in a year."],["wallet","You can’t use it meanwhile","And they might not pay you back."],["banknote","So you charge 10%: $100","That’s interest: the price of borrowing money."]]},
   {k:"steps",tag:"Watch: leave it in for 3 years",x:[["trending-up","Year 1: $1,000 → $1,100","10% of $1,000 = $100."],["trending-up","Year 2: $1,100 → $1,210","10% of $1,100 = $110. The extra $10 is interest on last year’s interest."],["sparkles","That’s compounding","Interest earns interest, so growth speeds up."]]},
   {k:"guess",tag:"Your turn",q:"Year 3: 10% of $1,210. What do you have?",h:"$1,210 + 10% of $1,210",o:["$1,310","$1,331","$1,300"],a:1,x:"$1,210 + $121 = $1,331. Each year’s gain is bigger than the last."},
   {k:"steps",tag:"A shortcut: the rule of 72",x:[["scale","72 ÷ rate = years to double","At 10%: 72 ÷ 10 ≈ 7 years. At 8%: 9 years."],["trending-up","$5,000 at 8% for 36 years","36 ÷ 9 = 4 doublings: $10k, $20k, $40k, $80k."],["landmark","St. Louis Fed: $79,840","The rule lands close to the exact answer."]]},
   {k:"guess",tag:"Your turn",q:"A credit card charges 24% and you pay nothing back. When does the debt double?",h:"72 ÷ rate",o:["3 years","6 years","24 years"],a:0,x:"72 ÷ 24 = 3. Compounding works against you when you’re the borrower."},
   {k:"cmp",tag:"Play with it",x:"Drag the rate and the years."},
   {k:"sides",tag:"Why each side does it",a:["landmark","Lender",["Gets paid for waiting","And for the risk of not being repaid"]],b:["user","Borrower",["Gets the money now","For a house, a business, a deal"]]}],
   Q:[{q:"Compounding means…",o:["Earning interest on past interest","A fixed fee each year","Paying interest once"],a:0,w:"Interest earns interest."},
    {q:"The rule of 72: years to double =",o:["72 ÷ rate","72 × rate","Rate ÷ 72"],a:0,w:"72 ÷ 8% = 9 years."},
    {q:"$2,000 at 6% for 24 years. About how much?",o:["$8,000","$4,000","$2,880"],a:0,w:"72 ÷ 6 = 12 years per doubling. 24 years = 2 doublings: $4k, then $8k."},
    {q:"A $3,000 loan at 12% that you never pay down. Roughly when is it $6,000?",o:["6 years","12 years","3 years"],a:0,w:"72 ÷ 12 = 6."}]},
  {t:"Assets, debt and equity",s:[BND,STK],
   ask:[["Is my home an asset if I have a mortgage?", "Yes. The whole $100k place is your asset and the $80k mortgage is your debt. Only the $20k difference is your equity."], ["Why do lenders get paid first?", "That's the deal they made. They gave up any extra profit in return for fixed interest and first claim on whatever is left if things go wrong."], ["Can equity change if I do nothing?", "Yes. If the place rises to $110k and you still owe $80k, your equity goes from $20k to $30k. It works the same way in reverse."]],
   v:[
   {k:"steps",tag:"Start with you",x:[["landmark","Asset: $100k","Something you own that’s worth money. Your place."],["banknote","Debt: $80k","What you owe. The mortgage."],["wallet","Equity: $20k","What’s really yours: asset − debt."]]},
   {k:"steps",tag:"A company works the same way",x:[["landmark","A pizza shop owns $500k","Building, ovens, cash."],["banknote","It owes the bank $300k","That’s its debt."],["wallet","Equity: $200k","That belongs to the owners."]]},
   {k:"steps",tag:"Two ways to raise money",x:[["banknote","Borrow it: debt","Sell a bond, an IOU. Pay interest, repay at the end. The owners keep the whole shop."],["user","Sell a slice: equity","Sell shares. Nothing to repay, but the new owners share the profits."]]},
   {k:"guess",tag:"Your turn",q:"The shop fails and sells everything for $250k. It owes $300k. What do the owners get?",h:"Lenders are paid first",o:["$0","$50k","$250k"],a:0,x:"All $250k goes to the lenders, who are still short $50k. Owners are last in line."},
   {k:"guess",tag:"One more",q:"Your car is worth $15k. You owe $18k on it. Your equity?",h:"Asset − debt",o:["−$3k","$3k","$15k"],a:0,x:"$15k − $18k = −$3k. Owing more than it’s worth is called being underwater."},
   {k:"sides",tag:"Why each side picks it",a:["banknote","Lender (debt)",["Fixed interest","Paid first if it fails","No upside beyond that"]],b:["user","Owner (equity)",["Keeps all the upside","Paid last if it fails","Can lose everything"]]}],
   Q:[{q:"Equity =",o:["Assets − debt","Assets + debt","Debt − assets"],a:0,w:"What’s yours after what you owe."},
    {q:"Buying a bond means…",o:["Lending money","Owning part of the company","Buying an asset you rent out"],a:0,w:"A bond is an IOU. A stock is ownership."},
    {q:"A company owns $2B and owes $1.5B. Its equity?",o:["$0.5B","$3.5B","$1.5B"],a:0,w:"$2B − $1.5B."},
    {q:"It goes bust and sells for $1.2B. Who takes a loss?",o:["Lenders and owners","Owners only","Nobody"],a:0,w:"Owners get $0. Lenders get $1.2B of the $1.5B owed."},
    {q:"Recall: compounding is…",o:["Interest on interest","A one-off fee","Paying debt early"],a:0,w:"From 1.1."}]},
  {t:"Leverage",s:[LTV,MRG],
   ask:[["Is leverage good or bad?", "Neither. It multiplies whatever happens. At 5×, a 10% rise makes you 50% and a 10% fall costs you 50%. The interest is owed either way."], ["Where does the 5× come from?", "It's what you control divided by what you put in: $100k ÷ $20k = 5. Put in $50k instead and it's 2×."], ["What does LTV tell the bank?", "How much of the price is its money. At 80%, the price can fall 20% before the place is worth less than the loan. A lower LTV gives the bank more cushion."]],
   v:[
   {k:"steps",tag:"The problem",x:[["landmark","$100k","You want a place that costs $100k."],["wallet","$20k","You only have $20k."],["hand-coins","Borrow $80k","The bank lends the rest. Now $20k of yours controls a $100k place. That’s leverage."]]},
   {k:"steps",tag:"Three numbers people quote",x:[["wallet","Equity: $20k","Your share: what it’s worth minus what you owe."],["banknote","LTV: 80%","Loan-to-value: the $80k loan ÷ the $100k price. The bank’s share."],["scale","Leverage: 5×","$100k you control ÷ $20k of yours."]]},
   {k:"steps",tag:"Watch: prices rise 10%",x:[["trending-up","$100k → $110k","The place gains $10k."],["banknote","Still owe $80k","The loan doesn’t grow when the price does."],["wallet","$20k → $30k","The whole $10k is yours: +50% on your money."],["scale","10% × 5 = 50%","That’s why it’s called 5× leverage. It multiplies the move."]]},
   {k:"guess",tag:"Your turn",q:"Prices fall 10%. It’s worth $90k. You still owe $80k. What’s yours now?",h:"Worth minus what you owe",o:["$10k","$18k","$20k"],a:0,x:"$90k − $80k = $10k. You lost half your money: −10% × 5 = −50%."},
   {k:"guess",tag:"One more",q:"How far can the price fall before your $20k is gone?",h:"When is it worth only what you owe?",o:["20%","50%","80%"],a:0,x:"At $80k it’s worth exactly the loan. Your equity is zero. Less than that, you owe more than it’s worth."},
   {k:"guess",tag:"Same idea, a stock",q:"A $50 stock rises to $75. You put in $25 and borrowed $25. What did you make on your $25?",h:"Gain ÷ your money",o:["+50%","+100%","+25%"],a:1,x:"$25 gain on $25 of yours = +100%, minus interest. Paying cash, it’s +50%. (SEC example)"},
   {k:"eq",tag:"Play with it",x:"Same place, $20k down. Drag the price."},
   {k:"sides",tag:"Why each side does it",a:["user","You",["Buy something big without all the cash","Gains are multiplied","But so are losses, plus interest"]],b:["landmark","The bank",["Earns interest on the $80k","Your $20k takes the first losses","That’s why it caps the LTV"]]}],
   Q:[{q:"LTV =",o:["Loan ÷ value","Value ÷ loan","Equity ÷ value"],a:0,w:"The bank’s share of the price."},
    {q:"Leverage of 4× means…",o:["You control $4 for each $1 of yours","You owe 4%","Prices move 4%"],a:0,w:"Assets ÷ your equity."},
    {q:"A $200k place with $40k down. What’s the LTV?",o:["80%","20%","40%"],a:0,w:"$160k loan ÷ $200k = 80%."},
    {q:"That place rises 5%. What do you make on your $40k?",o:["+25%","+5%","+10%"],a:0,w:"+$10k on $40k = +25%. 5% × 5."},
    {q:"A $1M building, $250k down, falls 10%. Your equity?",o:["−40%","−10%","−25%"],a:0,w:"$100k loss on $250k. 4× leverage × 10%."}]},
  {t:"Risk and return",s:[RSK],
   ask:[["Does more risk always pay more?", "No. It means people expect more before they'll take it. A risky investment can still lose, which is exactly why it has to offer more."], ["Why 11% and not 10%?", "One borrower in 10 doesn't pay, so only 9 are left to cover the lost $1,000. $1,000 ÷ 9 is about $111 each, or about 11%."], ["Why would a lender say no?", "Past some point, a rate high enough to cover the risk is one the borrower can't keep up with. Saying no is safer than charging it."]],
   v:[
   {k:"steps",tag:"The problem",x:[["user","Two friends each want $1,000","For a year."],["check","One always pays back",""],["triangle-alert","One sometimes doesn’t","Would you charge them the same?"]]},
   {k:"steps",tag:"Why risk costs more",x:[["triangle-alert","Risk","Uncertainty, and the chance of losing money."],["user","Lend $1,000 to 10 shaky people","1 won’t pay. You lose $1,000."],["banknote","The other 9 must cover it","$1,000 ÷ 9 ≈ $111 each: about 11% just to break even."],["scale","Risk-return tradeoff","More risk → lenders and investors demand more return."]]},
   {k:"guess",tag:"Your turn",q:"20 borrowers, $1,000 each. 1 won’t pay. What rate just breaks even?",h:"$1,000 ÷ the 19 who pay",o:["About 5%","About 10%","About 20%"],a:0,x:"$1,000 ÷ 19 ≈ $53 each = about 5%. Fewer losses, lower rate."},
   {k:"guess",tag:"Same idea, investing",q:"A savings account barely moves. One stock can double or halve. Which should offer more return?",o:["The stock","The savings account","Neither"],a:0,x:"Nobody takes the bigger swing without a bigger expected reward."},
   {k:"sides",tag:"Why each side cares",a:["landmark","Investor / lender",["Wants paying for risk taken","Charges more to shaky borrowers"]],b:["user","Borrower / company",["Looks safer → borrows cheaper","Looks risky → pays more, or gets nothing"]]}],
   Q:[{q:"Risk means…",o:["Uncertainty and possible loss","Guaranteed loss","High fees"],a:0,w:"Investor.gov’s definition."},
    {q:"Riskier borrower, same loan. The rate?",o:["Higher","Lower","Same"],a:0,w:"Lenders want paying for the extra risk."},
    {q:"Lend to 50 people, $1,000 each. 5 default. Break-even rate?",o:["About 11%","About 5%","About 50%"],a:0,w:"$5,000 lost ÷ 45 payers ≈ $111 each."},
    {q:"Recall: LTV =",o:["Loan ÷ value","Value ÷ loan","Equity ÷ loan"],a:0,w:"From 1.3."}]},
  {t:"Liquidity",s:[RSK],
   ask:[["Is a house a bad thing to own, then?", "Not at all. It's just slow to turn into cash. The trouble starts when most of your money is in it and you need $10k by next week."], ["Why does illiquid pay more?", "You're giving something up: the option to get out quickly. A CD pays you extra for locking money up, the same way."], ["How does leverage make it worse?", "A rushed sale at 10% less takes $10k off a $100k place. You still owe $80k, so your $20k drops to $10k. A small discount became half your money."]],
   v:[
   {k:"steps",tag:"The problem",x:[["siren","You need $10k by next week","Your car died."],["wallet","$10k in savings","Cash today."],["trending-up","$10k in fund shares","Sell today, cash in a day or two."],["landmark","$10k in a CD","Locked up. Pull it early and pay a penalty."],["landmark","$20k equity in your place","Selling takes months."]]},
   {k:"steps",tag:"That’s liquidity",x:[["banknote","Liquidity","How fast you can turn something into cash without losing much."],["triangle-alert","Liquidity risk","Not finding a buyer when you need one."],["scale","Selling fast costs","Rush a house sale and you may take less."]]},
   {k:"guess",tag:"Your turn",q:"You must sell your $100k place this week, so you take 10% less. Your $20k equity becomes…",h:"$90k − the $80k you owe",o:["$10k","$18k","$20k"],a:0,x:"A forced sale cut your equity in half. Low liquidity plus leverage hurts twice."},
   {k:"guess",tag:"Same idea, a bank",q:"A CD pays more than savings. Why?",o:["You agree to lock the money up","It’s a stock","No reason"],a:0,x:"You give up liquidity, so you get paid for it. Pull out early and you pay a penalty."},
   {k:"sides",tag:"Why each side cares",a:["user","Saver / buyer",["Wants a way out fast","Accepts less return for it"]],b:["landmark","Bank / issuer",["Pays more to lock money up","Can count on the money for longer"]]}],
   Q:[{q:"Liquidity means…",o:["How fast it turns into cash without losing much","How much it’s worth","How risky it is"],a:0,w:"Speed and price together."},
    {k:"order",q:"Most liquid to least",o:["Savings account","Shares of a big fund","A CD","A house"],w:"Cash now → sell today → penalty → months."},
    {q:"A private company stake vs public shares, same value. Which should pay more?",o:["The private stake","The public shares","Same"],a:0,w:"Hard to sell, so investors want extra return."},
    {q:"Recall: equity =",o:["Assets − debt","Debt ÷ assets","Loan ÷ value"],a:0,w:"From 1.2."}]}
 ]},
 {t:"Stocks",g:"What you own, how companies are measured, and how they pay you.",L:[
  L4("What a share is",[STK,K10],
   ["A <b>share</b> of stock is a slice of ownership in a company."],
   ["Apple had 14,532,182,000 shares outstanding on Oct 23, 2026. One share is one of those."],
   ["<b>Company</b>: raises money without having to repay it.","<b>Shareholder</b>: gains if the price rises, and may get dividends."],
   ["Prices swing even for healthy companies. Sell below what you paid and you lose money."],
   [{q:"Owning a share means…",o:["Owning a slice of the company","Lending to the company","Working for it"],a:0,w:"Stock = ownership; bonds = lending."},
    {q:"Two ways shareholders make money?",o:["Price rises and dividends","Interest and fees","Rent and royalties"],a:0,w:"Capital appreciation and dividends."}]),
  L4("Price vs market cap",[K10,YH],
   ["<b>Market cap</b> = share price × shares outstanding. It’s what the whole company is valued at."],
   ["Apple closed at $342.43 on Dec 23, 2026. × 14.53 billion shares ≈ $4.98 trillion."],
   ["<b>Buyer</b>: compares companies by market cap, not share price.","<b>Seller</b>: a high price per share doesn’t mean the company is big."],
   ["Company A: $10 × 1 billion shares = $10 billion. Company B: $200 × 20 million = $4 billion. The cheaper share is the bigger company."],
   [{q:"$10 × 1B shares vs $200 × 20M. Bigger company?",o:["The $10 one","The $200 one","Same"],a:0,w:"$10B vs $4B."},
    {q:"Market cap is…",o:["Price × shares","Revenue × 10","Price ÷ earnings"],a:0,w:"Price times shares outstanding."}]),
  L4("Revenue, profit and margins",[AAPL,K10],
   ["<b>Revenue</b>: money in from sales. <b>Gross margin</b>: revenue minus the cost of what was sold.","<b>Operating income</b>: after running costs. <b>Net income</b>: after everything, the profit."],
   ["Apple, fiscal 2026: revenue $478.8B → gross margin $233.6B (48.8%) → operating income $158.1B → net income $132.2B."],
   ["<b>Investors</b>: margins show pricing power and efficiency.","<b>Company</b>: wants revenue to grow without margins shrinking."],
   ["Net margin = net income ÷ revenue. Apple: 132.2 ÷ 478.8 ≈ 28 cents of profit per dollar of sales."],
   [{q:"Profit after all costs?",o:["Net income","Revenue","Gross margin"],a:0,w:"Net income is the bottom line."},
    {q:"Apple FY26 net margin?",o:["About 28%","About 49%","About 3%"],a:0,w:"49% is gross margin."}]),
  // Capex is met with start pages (`nw`), then used with money, then on a real company.
  {t:"Capex and free cash flow",s:[FCF,AAPL],
   ask:[["Is capex a cost?","It’s money going out, but the company gets something that lasts for it. So it’s counted apart from everyday costs like pay."],["Is a lot of capex bad?","Not by itself. It can mean the company is building for later. It does mean less free cash flow now."],["What is operating cash flow?","The cash a business has left from running day to day, before it buys long-lasting things."]],
   p:[
   {nw:"word",w:"Capex",x:"Capex is money spent on something that <b>lasts for years</b>.",q:"Which one is capex?",
    o:[{p:"flour",n:"Flour",s:"Used up by Friday"},{p:"oven",n:"A new oven",s:"Bakes for years"},{p:"pay",n:"Staff pay",s:"Due again next month"},{p:"bill",n:"Electric bill",s:"Due again next month"}],a:1,
    f:["Flour is gone in days. The oven stays for years.","Yes. You buy it once and it works for years.","Pay comes around every month. The oven is bought once.","That bill comes around every month. The oven is bought once."]},
   {nw:"hear",p:"pay",line:"We spent $20,000 on [[capex]] this year.",w:"Capex. Money spent on something that lasts for years.",say:"We spent twenty thousand dollars on capex this year.",q:"What did the bakery do?",
    o:["Paid its staff","Bought something that lasts","Bought more flour"],a:1,f:["Pay is a cost that comes back every month. Capex buys something that stays.","Right. An oven, a van, a new roof: something that stays.","Flour gets used up. Capex buys something that stays."]},
   {nw:"isit",q:"Is it capex?",yes:"Capex",no:"Not capex",y:"It lasts for years, so it’s capex.",n:"It doesn’t last, so it isn’t capex.",rule:"See the pattern? Lasts for years: capex. Used up or due again soon: not capex.",
    o:[{p:"van",n:"A delivery van",s:"Drives for years",ok:1},{p:"milk",n:"Milk",s:"Gone this week"},{p:"roof",n:"A new roof",s:"Keeps the rain out for years",ok:1},{p:"rent",n:"This month’s rent",s:"Due again next month"}]},
   {tag:"Now use it",sit:"Two bakeries each have $50,000 left after paying their bills.",two:[["oven","Ana","Needs a new $20,000 oven this year"],["pay","Ben","His oven is nearly new"]],
    q:"Who can take home more this year?",o:["Ana","Ben","They’re the same"],a:1,f:["Ana has to buy the oven first, so she can take $30,000.","","They start the same, but Ana’s oven takes $20,000 of hers."],w:"Ana’s oven takes $20,000 of hers. That’s why people ask about capex."},
   {st:{icon:"wallet",title:"What’s left after the oven?",x:[
     {b:"Ana’s bakery has <b>$50,000</b> left from running all year. That’s after the flour, the pay and the bills.",pic:{t:"Ana’s year",bars:[["From running it",50,"$50,000","hi"]]}},
     {q:"She buys the $20,000 oven. How much could she take home?",try:1,o:["$30,000","$50,000","$70,000"],a:0,f:["Yes.","The oven has to be paid for first.","Buying the oven takes money out, it doesn’t add any."]},
     {b:"50,000 − 20,000 = <b>$30,000</b>. Nobody is waiting for that money, so she’s free to use it.",pic:{t:"Ana’s year",bars:[["From running it",50,"$50,000","hi"],["The oven",20,"$20,000","lo"],["Free",30,"$30,000","hi"]]}},
     {pt:["Free cash flow","The cash left from running the business, minus capex."]},
     {b:"Companies call the first number <b>operating cash flow</b>. So: operating cash flow − capex = free cash flow."},
     {q:"Operating cash flow $50B, capex $20B. Free cash flow?",o:["$30B","$70B","$20B"],a:0,f:["","Capex is money going out, so take it away.","That’s the capex. Take it away from the $50B."],w:"50 − 20 = 30, the same sum as Ana’s bakery."}]}},
   {st:{icon:"trending-up",title:"The same sum at Apple",x:[
     {b:"In fiscal 2026 Apple had <b>$145.1 billion</b> of operating cash flow, and spent <b>$9.0 billion</b> on capex."},
     {q:"So its free cash flow was about…",try:1,o:["$136 billion","$154 billion","$9 billion"],a:0,f:["Right.","That adds them. Capex goes out.","That’s the capex itself."]},
     {b:"145.1 − 9.0 = <b>$136.1 billion</b>.",pic:{t:"Apple, fiscal 2026",bars:[["Operating cash flow",145.1,"$145.1B","hi"],["Capex",9,"$9.0B","lo"],["Free cash flow",136.1,"$136.1B","hi"]]}},
     {pt:["Why each side cares","The company spends capex to grow later. Investors watch free cash flow, because that’s what can come back to them now."]},
     {q:"A chipmaker reports big profits, but very little free cash flow. What’s the likeliest reason?",o:["It’s building an expensive new factory","It sold too many chips","Its share price went up"],a:0,f:["","Selling more brings cash in. Something big is taking it out.","The share price doesn’t change the cash the business makes."],w:"The factory is capex, and it eats the cash before it can reach the owners."}]}},
   {q:"Two companies each have $10B of operating cash flow. One needs new planes every year, the other sells software. Which one usually has more free cash flow?",o:["The software company","The airline","Always the same"],a:0,f:["","Planes are capex. They come out before anything is free.","They start the same, but the planes take a big bite."],w:"Same cash coming in, but the software company has far less capex."}
  ]},
  L4("P/E and valuation",[PE,YH,AAPL],
   ["<b>P/E</b> = share price ÷ earnings per share (EPS). How many dollars you pay per $1 of yearly profit."],
   ["Share price $100, EPS $4 → P/E 25."],
   ["<b>Buyer</b>: a lower P/E can mean a bargain, or a business in decline.","<b>Seller</b>: a high P/E means buyers expect strong growth, or the stock is overpriced."],
   ["Apple: $342.43 (close Dec 23, 2026) ÷ fiscal 2026 EPS $8.98 ≈ P/E 38.","Buyers pay about $38 for each $1 of Apple’s yearly profit."],
   [{q:"Price $60, EPS $3. P/E?",o:["20","180","3"],a:0,w:"60 ÷ 3."},
    {q:"Apple at $342.43, EPS $8.98. P/E about?",o:["38","3","342"],a:0,w:"342.43 ÷ 8.98 ≈ 38."},
    {q:"High P/E usually signals…",o:["Expected growth, or overpricing","Guaranteed profit","Low risk"],a:0,w:"It’s a bet on the future."}]),
  L4("Dividends and buybacks",[AAPL,K10,K24],
   ["<b>Dividend</b>: cash paid to shareholders from earnings.","<b>Buyback</b>: the company buys its own shares, so each remaining share owns more."],
   ["Apple, fiscal 2026: $15.7B in dividends and $86.4B in buybacks."],
   ["<b>Shareholder</b>: dividends are cash now; buybacks can lift the value of each share.","<b>Company</b>: returns spare cash it can’t invest well."],
   ["Apple’s share count fell from 15.12 billion (Oct 2024) to 14.53 billion (Oct 2026). Each share now owns about 4% more of the company."],
   [{q:"A buyback means…",o:["The company buys its own shares","It sells new shares","It pays interest"],a:0,w:"Fewer shares left, each a bigger slice."},
    {q:"Apple FY26: bigger?",o:["Buybacks ($86.4B)","Dividends ($15.7B)","Equal"],a:0,w:"Buybacks were about 5.5× dividends."}]),
  L4("Index funds and ETFs",[FND],
   ["<b>Index fund</b>: holds everything in an index, like the 500 biggest US companies, instead of picking stocks.","<b>ETF</b>: a fund that trades on an exchange like a stock."],
   ["One fund share can mean a tiny slice of hundreds of companies."],
   ["<b>Investor</b>: spread out risk at low fees.","<b>Fund company</b>: earns a small fee on a lot of money."],
   ["Investor.gov: even small differences in fees can mean large differences in returns over time."],
   [{q:"Main point of an index fund?",o:["Own the whole market cheaply","Beat the market","Avoid all risk"],a:0,w:"Passive, diversified, low fees."},
    {q:"True or false: small fee differences add up.",o:["True","False"],a:0,w:"Fees compound against you."}])
 ]},
 {t:"Bonds and rates",g:"Yield, ratings, the Fed and the yield curve.",L:[]},
 {t:"Real estate",g:"Mortgages, LTV, NOI, cap rates, commercial loans and REITs.",L:[]},
 {t:"Mortgage-backed securities",g:"Bundling, tranches, CMBS and what broke in 2008.",L:[]},
 {t:"Commodities",g:"Gold, oil, spot vs futures and what moves prices.",L:[]},
 {t:"The complex stuff",g:"Options, shorting, hedge funds and private equity.",L:[]}
];
// Optional tasks for outside the app: a side trip after their unit, and the Real life tab.
const REAL=[
 {id:"balance-sheet",was:"0-5",after:1,icon:"scale",t:"Write your own balance sheet",m:"About 20 minutes",s:[BND,STK],x:["List what you own and what it’s worth","List what you owe, with the interest rates","Take the debts away from what you own. That’s your equity","Mark each thing you own: could it be cash within a week, or not?"],ok:"you can say your equity as one number.",safe:"Keep it on paper or in your own files, not in this app."},
 {id:"earnings-report",was:"1-7",after:2,icon:"file-text",t:"Read a real earnings report",m:"About 30 minutes",s:[AAPL,FCF],x:["Pick any public company you know","Open its latest annual report (10-K) or results release","Find revenue, net income, operating cash flow and capex","Work out its net margin and free cash flow"],ok:"you found all four numbers.",safe:"This is practice reading numbers, not a reason to buy or sell anything."}];
return {id:"finance",short:"Finance",icon:"trending-up",title:"Finance, markets and real estate",blurb:"Know what every finance term means, with real examples.",color:"#3fb618", deep:"#2b7d10",modules:U,real:REAL,counts:[5,7,6,7,5,5,5]};
})());
