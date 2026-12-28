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
  L4("Interest and compounding",[FED],
   ["<b>Interest</b>: the price of borrowing money. <b>Compounding</b>: earning interest on past interest.","Rule of 72: 72 ÷ rate = years to double."],
   ["$5,000 at 8% doubles about every 9 years. After 36 years: about $79,840."],
   ["<b>Lender</b>: gets paid for waiting and for the risk of not being repaid.","<b>Borrower</b>: gets money now, for a house, a factory, a deal."],
   ["Fed example at 8%: invest $5,000 a year from 25 to 34, then stop → about $787,000 at 65.","Start at 35 and invest until 65 → about $612,000, with three times the money in."],
   [{q:"At 6%, years to double?",o:["12","6","24"],a:0,w:"72 ÷ 6 = 12."},
    {q:"Why does the early starter win?",o:["More years compounding","Higher rate","Paid in more"],a:0,w:"Same rate, less money, more doublings."}],
   [["Is the rule exact?","No. At 12% the rule overshoots: the Fed’s 36-year example comes to about $295,680 instead of $320,000."]]),
  L4("Assets, debt and equity",[BND,STK],
   ["<b>Asset</b>: something you own that has value.","<b>Debt</b>: money owed; a bond is an IOU. <b>Equity</b>: ownership; a stock is a slice of a company."],
   ["House worth $400,000, mortgage $300,000 → your equity is $100,000.","Equity = assets − debt."],
   ["<b>Company</b>: debt keeps ownership but must be repaid; selling stock means no repayments but sharing the company.","<b>Investors</b>: bondholders get set interest; stockholders get the upside, and the risk."],
   ["If a company fails, common stockholders are last in line and may get nothing. Lenders are paid first."],
   [{q:"$400k house, $300k mortgage. Equity?",o:["$100k","$300k","$700k"],a:0,w:"Assets − debt."},
    {q:"Company goes bankrupt. Who’s paid last?",o:["Common stockholders","Bondholders","Banks"],a:0,w:"Owners are last in line."}]),
  {t:"Leverage",s:[LTV,MRG],v:[
   {k:"steps",tag:"The problem",x:[["landmark","$100k","You want a place that costs $100k."],["wallet","$20k","You only have $20k."],["hand-coins","Borrow $80k","The bank lends the rest. Now $20k of yours controls a $100k place. That’s leverage."]]},
   {k:"steps",tag:"Three numbers people quote",x:[["wallet","Equity: $20k","Your share: what it’s worth minus what you owe."],["banknote","LTV: 80%","Loan-to-value: the $80k loan ÷ the $100k price. The bank’s share."],["scale","Leverage: 5×","$100k you control ÷ $20k of yours."]]},
   {k:"steps",tag:"Watch: prices rise 10%",x:[["trending-up","$100k → $110k","The place gains $10k."],["banknote","Still owe $80k","The loan doesn’t grow when the price does."],["wallet","$20k → $30k","The whole $10k is yours: +50% on your money."],["scale","10% × 5 = 50%","That’s why it’s called 5× leverage. It multiplies the move."]]},
   {k:"guess",tag:"Your turn",q:"Prices fall 10%. It’s worth $90k. You still owe $80k. What’s yours now?",h:"Worth minus what you owe",o:["$10k","$18k","$20k"],a:0,x:"$90k − $80k = $10k. You lost half your money: −10% × 5 = −50%."},
   {k:"guess",tag:"One more",q:"How far can the price fall before your $20k is gone?",h:"When is it worth only what you owe?",o:["20%","50%","80%"],a:0,x:"At $80k it’s worth exactly the loan. Your equity is zero. Less than that, you owe more than it’s worth."},
   {k:"eq",tag:"Play with it",x:"Same place, $20k down. Drag the price."},
   {k:"sides",tag:"Why each side does it",a:["user","You",["Buy something big without all the cash","Gains are multiplied","But so are losses, plus interest"]],b:["landmark","The bank",["Earns interest on the $80k","Your $20k takes the first losses","That’s why it caps the LTV"]]}],
   Q:[{q:"A $200k place with $40k down. What’s the LTV?",o:["80%","20%","40%"],a:0,w:"$160k loan ÷ $200k = 80%."},
    {q:"That place rises 5%. What do you make on your $40k?",o:["+25%","+5%","+10%"],a:0,w:"+$10k on $40k = +25%. 5% × 5."}]},
  L4("Risk and return",[RSK],
   ["<b>Risk</b>: uncertainty and possible loss.","<b>Risk-return tradeoff</b>: the riskier it is, the higher the return investors demand."],
   ["A bank savings account barely moves. A single stock can double or halve."],
   ["<b>Investor</b>: wants more return for taking more risk.","<b>Borrower or company</b>: the riskier they look, the more they must offer."],
   ["A shaky company has to pay a higher interest rate to borrow than a strong one, or no one lends."],
   [{q:"Riskier borrower, same loan. Rate?",o:["Higher","Lower","Same"],a:0,w:"Lenders want paying for the extra risk."},
    {q:"True or false: higher expected return usually means more risk.",o:["True","False"],a:0,w:"That’s the tradeoff."}]),
  L4("Liquidity",[RSK],
   ["<b>Liquidity</b>: how fast you can turn something into cash without losing much.","<b>Liquidity risk</b>: not finding a buyer when you need to sell."],
   ["A CD can charge a penalty to pull money out early. Selling a house can take months."],
   ["<b>Buyer</b>: wants to get out fast if needed.","<b>Seller or issuer</b>: offers a better rate to people who lock money up."],
   ["You need $10,000 next week. Shares of a big fund sell in seconds; a house or a private deal doesn’t."],
   [{q:"Most liquid?",o:["Shares of a big stock fund","A rental house","A stake in a private company"],a:0,w:"Big public markets have buyers all day."},
    {q:"Why might a CD pay more than a savings account?",o:["You lock the money up","It’s riskier stock","No reason"],a:0,w:"You give up liquidity, so you’re paid for it."}]),
  {t:"Do it: your own balance sheet",s:[BND,STK],do:{once:1,x:["List what you own and its value","List what you owe, with rates","Assets − debts = your equity","Mark each asset: liquid in a week, or not"],ok:"Done, on paper",safe:"Keep it on paper or in your own files, not in this app."}}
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
  L4("Capex and free cash flow",[FCF,AAPL],
   ["<b>Capex</b> (capital expenditures): money spent to buy, keep up or improve long-lasting assets, like factories and equipment.","<b>Free cash flow</b> = operating cash flow − capex."],
   ["Apple, fiscal 2026: operating cash flow $145.1B − capex $9.0B = free cash flow ≈ $136.1B."],
   ["<b>Company</b>: capex builds future growth.","<b>Investors</b>: free cash flow is what can come back to them."],
   ["A chipmaker building a new factory can show big profits but little free cash flow, because the factory eats the cash."],
   [{q:"Operating cash flow $50B, capex $20B. FCF?",o:["$30B","$70B","$20B"],a:0,w:"50 − 20."},
    {q:"Capex is spending on…",o:["Long-lasting assets","Salaries","Dividends"],a:0,w:"Factories, equipment, buildings."}]),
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
    {q:"True or false: small fee differences add up.",o:["True","False"],a:0,w:"Fees compound against you."}]),
  {t:"Do it: read a real earnings report",s:[AAPL,FCF],do:{x:["Pick any public company you know","Open its latest annual report (10-K) or results release","Find revenue, net income, operating cash flow and capex","Compute net margin and free cash flow"],ok:"Found all four",safe:"This is practice reading numbers, not a reason to buy or sell anything."}}
 ]},
 {t:"Bonds and rates",g:"Yield, ratings, the Fed and the yield curve.",L:[]},
 {t:"Real estate",g:"Mortgages, LTV, NOI, cap rates, commercial loans and REITs.",L:[]},
 {t:"Mortgage-backed securities",g:"Bundling, tranches, CMBS and what broke in 2008.",L:[]},
 {t:"Commodities",g:"Gold, oil, spot vs futures and what moves prices.",L:[]},
 {t:"The complex stuff",g:"Options, shorting, hedge funds and private equity.",L:[]}
];
return {id:"finance",short:"Finance",icon:"trending-up",title:"Finance, markets and real estate",blurb:"Know what every finance term means, with real examples.",color:"#3d6b66",modules:U,counts:[6,8,6,7,5,5,5]};
})());
