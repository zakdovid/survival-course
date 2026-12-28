// Finance, markets and real estate. One simple rule at a time, each tied to one real action.
// File format is described in courses/README.md.
(window.COURSES=window.COURSES||[]).push((()=>{
const FED=[["St. Louis Fed: How compound interest works","https://www.stlouisfed.org/open-vault/2018/september/how-compound-interest-works"]];
const U=[
 {t:"Money basics",g:"Compounding, and knowing exactly what you have.",L:[
  {t:"The rule of 72",s:FED,c:[
   {h:"How fast money doubles",b:["Divide 72 by the yearly interest rate. That’s roughly how many years it takes to double.","8% → about 9 years. 2% → about 36."],q:[["Is it exact?","No, it’s a shortcut. At 12% over 36 years the rule says $320,000 from $5,000; a calculator says about $295,680."],["Does it work for debt?","Same math. A balance growing at 24% a year doubles in about 3 years if you don’t pay it down."]]}
  ],Q:[
   {q:"At 6%, about how long to double?",o:["12 years","6 years","24 years"],a:0,w:"72 ÷ 6 = 12."},
   {q:"Predict: $5,000 at 8% for 36 years becomes about…",o:["$80,000","$20,000","$40,000"],a:0,w:"36 ÷ 9 = 4 doublings: 10k, 20k, 40k, 80k. The Fed’s calculator check: about $79,840."}
  ]},
  {t:"Start early",s:FED,c:[
   {h:"Time beats amount",b:["Fed example at 8%: one person invests $5,000 a year from 25 to 34, then stops. Another invests $5,000 a year from 35 to 65.","At 65 the early starter has about $787,000; the late starter about $612,000, despite paying in three times as much."],q:[]}
  ],Q:[
   {q:"Why does the early starter win?",o:["More years of compounding","Higher interest rate","They paid in more"],a:0,w:"Same rate, less money in. The extra decade of doubling does it."}
  ]},
  {t:"Do it: list every account",s:FED,do:{once:1,x:["Write down every account: checking, savings, cards, loans, retirement","Next to each: balance, interest rate, fees","Circle the highest-rate debt"],ok:"My list is done",safe:"Keep this list on paper or in your own files, not in this app."}}
 ]},
 {t:"Accounts and taxes",g:"401(k), IRA and Roth, brokerage accounts, capital gains.",L:[]},
 {t:"Credit and debt",g:"Credit scores, good vs bad debt, paying it down.",L:[]},
 {t:"Investing",g:"Stocks, bonds, index funds, risk and diversification.",L:[]},
 {t:"Markets: crashes, biases and scams",g:"How prices move, why people panic, and how to spot a scam.",L:[]},
 {t:"Rent or buy a home",g:"Mortgages, down payments and closing costs.",L:[]},
 {t:"Analyze a rental",g:"Run real listings through simple rules.",L:[]}
];
return {id:"finance",short:"Finance",icon:"trending-up",title:"Finance, markets and real estate",blurb:"Money basics, investing, how markets work and buying property.",color:"#3d6b66",modules:U,counts:[3,5,4,6,5,5,5]};
})());
