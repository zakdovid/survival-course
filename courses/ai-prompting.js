// AI and context layers. Modules follow a reading list of AI resources, reordered by learning research.
// File format is described in courses/README.md.
(window.COURSES=window.COURSES||[]).push((()=>{
const SRC=[["Anthropic: Prompting best practices","https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/be-clear-and-direct"]];
const U=[
{t:"How a model works",g:"Your email lessons: one resource each, 30 minutes at most.",L:window.AI_EMAIL||[]},
{t:"Prompting basics",g:"Get better answers from Claude and other AI models.",L:[
 {t:"Brief it like a brilliant new hire",s:SRC,c:[
  {h:"The new-hire test",b:["Anthropic's own guide says to think of the model as a <b>brilliant but new employee</b>: smart, but it knows nothing about your norms, your audience or what you already tried.","A quick check: show your prompt to a colleague with no context. If they'd be confused about what you want, the model will be too."],
   q:[["Isn't a short prompt better?","Short is fine when the task is obvious. When the answer comes back generic, the usual fix is more context, not fancier wording."],["What counts as context?","Who it's for, what it's for, what good looks like, and anything you already know that it doesn't."]]},
  {h:"Say why, not just what",b:["Explaining <b>why</b> a rule matters helps the model apply it sensibly. The guide's example: instead of “never use ellipses”, say the text will be read aloud by a text-to-speech engine that can't pronounce them.","With the reason, it also avoids other things that would trip up a speech engine, without you listing them all."],
   q:[["Do I need a reason for every instruction?","No. Add reasons for rules that might seem arbitrary, or where you want good judgment in cases you didn't spell out."]]},
  {h:"Use numbered steps when order matters",b:["If the steps must happen in order, or none can be skipped, write them as a numbered list. Otherwise plain sentences are fine."],q:[]}
 ],Q:[
  {q:"Your prompt is “Write a summary.” What's the best first fix?",o:["Add who it's for and what they'll do with it","Add “please” and “thank you”","Make it all capitals"],a:0,w:"Context about audience and purpose changes the answer most."},
  {q:"True or false: explaining why a rule exists helps the model follow it in cases you didn't mention.",o:["True","False"],a:0,w:"The reason lets it generalize, like the text-to-speech example."},
  {q:"What does the colleague test check?",o:["Whether someone with no context could follow your prompt","Whether your prompt is under 50 words","Whether a coworker likes the answer"],a:0,w:"If a person without context would be confused, the model will be too."}
 ]},
 {t:"Show it examples",s:SRC,c:[
  {h:"Examples steer the format",b:["Anthropic calls examples one of the most reliable ways to control the <b>format, tone and structure</b> of an answer.","The guide suggests <b>3 to 5 examples</b> that are relevant to your real task and different from each other, so the model doesn't copy one too closely."],
   q:[["Why should examples differ from each other?","If all your examples share a quirk, like the same length or opening, the model tends to copy that quirk."]]},
  {h:"Mark where examples start and stop",b:["Wrap each one in tags like <code>&lt;example&gt;</code> and the set in <code>&lt;examples&gt;</code>. That way the model can tell your examples apart from your instructions."],q:[]}
 ],Q:[
  {q:"How many examples does Anthropic's guide suggest for best results?",o:["3 to 5","1","20 or more"],a:0,w:"3 to 5 relevant, varied examples."},
  {k:"order",q:"Put a few-shot prompt in a sensible order",o:["Say what the task is","Give 3 to 5 varied examples","Give the real input"],w:"Task first, then examples, then the thing you want done."}
 ]},
 {t:"Structure it: tags, roles, long documents",s:SRC,c:[
  {h:"Label the parts with tags",b:["Tags such as <code>&lt;instructions&gt;</code>, <code>&lt;context&gt;</code> and <code>&lt;input&gt;</code> help the model keep the parts of a long prompt apart. Use the same names every time."],q:[["Do the tag names matter?","There are no magic names. Pick clear, descriptive ones and stay consistent."]]},
  {h:"Give it a role",b:["One sentence like “You are a helpful coding assistant specializing in Python” makes a difference, according to the guide."],q:[]},
  {h:"Long documents go first",b:["For long inputs (the guide says over about 20,000 tokens), put the documents near the top and your question at the end. Anthropic says this improved answer quality by up to 30% in its tests."],q:[["What's a token?","A chunk of text, roughly three quarters of a word in English. 20,000 tokens is around 15,000 words."]]}
 ],Q:[
  {q:"You paste a 40-page report and want three risks pulled out. Where does the question go?",o:["After the report","Before the report","In the middle"],a:0,w:"Long documents first, question at the end."},
  {q:"True or false: you must use special official tag names.",o:["True","False"],a:1,w:"Any clear, consistent names work."}
 ]},
 {t:"Scenario: rescue a vague prompt",s:SRC,sc:{start:"a",intro:"Your manager wants a summary of yesterday's 2-hour meeting notes by noon.",N:{
  a:{x:"You have 6 pages of messy notes. What do you send first?",c:[
   {t:"“Summarize this.” plus the notes",to:"b",ok:0,w:"It'll work, but you'll get a generic summary that misses what your manager cares about."},
   {t:"Who it's for, what they need to decide, the length you want, then the notes in &lt;notes&gt; tags",to:"c",ok:1,w:"That passes the new-hire test: audience, purpose and format are clear."},
   {t:"“You are the world's greatest summarizer. Be amazing.”",to:"b",ok:-1,w:"Hype doesn't give it any of the context it's missing."}]},
  b:{x:"The summary comes back bland and too long. What now?",c:[
   {t:"Add who it's for, the 5-bullet limit, and that decisions and owners matter most",to:"c",ok:1,w:"Context and a clear format fix most bland answers."},
   {t:"Ask again with the same prompt",to:"c",ok:-1,w:"Same prompt, same kind of answer. Change what you give it."}]},
  c:{x:"Better. Your manager likes a fixed layout: Decisions, Owners, Open questions.",c:[
   {t:"Paste last week's summary inside &lt;example&gt; tags as a model to follow",to:"d",ok:1,w:"An example is the most reliable way to lock in a format."},
   {t:"Hope it guesses the layout",to:"d",ok:-1,w:"Show the format, don't hope for it."}]},
  d:{x:"You send a clear, well-structured summary at 11:40. Your manager asks you to do the same every week.",end:1}}}}
]},
{t:"Test and read failures",g:"Run one prompt on many real inputs and sort what goes wrong.",L:[
 {t:"Test many inputs, not one",s:[["Zamfirescu-Pereira et al.: Why Johnny Can’t Prompt (Berkeley)","https://people.eecs.berkeley.edu/~bjoern/papers/zamfirescu-johnny-chi2023.pdf"],["Hamel Husain: Why error analysis matters","https://hamel.dev/blog/posts/evals-faq/why-is-error-analysis-so-important-in-llm-evals-and-how-is-it-performed.html"]],c:[
  {h:"One good answer proves little",b:["In a 10-person study, people new to prompting judged prompts from one or two results and rarely tested them properly.","Fix: save 10 real inputs, run the same prompt on all of them, and read every answer."],q:[["Why 10?","It’s a starting point: enough to see repeated failures. Add inputs as you find new kinds."]]},
  {h:"Read the failures, then sort them",b:["Hamel Husain calls error analysis, reading outputs and sorting what went wrong, the most important part of evaluating an AI product.","Give each failure a short label, like “made up a fact” or “ignored the format”. Fix the most common label first."],q:[]}
 ],Q:[
  {q:"Your prompt gave one great answer. What next?",o:["Run it on 10 real inputs and read them all","Ship it","Make the prompt longer"],a:0,w:"One result can’t show how often it fails."},
  {q:"True or false: fix the most common kind of failure first.",o:["True","False"],a:0,w:"Sorting failures tells you where a fix pays off most."}
 ]},
 {t:"Scenario: find the first break",s:[["Hamel Husain: Why error analysis matters","https://hamel.dev/blog/posts/evals-faq/why-is-error-analysis-so-important-in-llm-evals-and-how-is-it-performed.html"]],sc:{start:"a",intro:"A refund bot approved a refund on a 40-day-old order. The real limit is 30 days.",N:{
  a:{x:"Its steps: 1 read the request · 2 looked up the policy and got an old page saying 60 days · 3 compared 40 to 60 · 4 approved. Which step broke first?",c:[
   {t:"Step 2: the lookup",to:"b",ok:1,w:"Everything after it was correct for the wrong input."},
   {t:"Step 3: the comparison",to:"b",ok:-1,w:"40 is under 60. The math was right; the input was wrong."},
   {t:"Step 4: approving",to:"b",ok:-1,w:"Approving followed from the earlier steps. Look upstream."}]},
  b:{x:"Pick the fix.",c:[
   {t:"Make it fetch the current policy",to:"c",ok:1,w:"Fix the break where it starts."},
   {t:"Reword the prompt to be stricter",to:"c",ok:-1,w:"Stricter wording won’t help if it reads a 60-day policy."}]},
  c:{x:"With the current policy, it now refuses the 40-day refund. Fixed at the source.",end:1}}}}
]},
{t:"Building with LLMs",g:"Workflows vs agents, RAG, guardrails and evals.",L:[]},
{t:"Context layers",g:"Context windows, context engineering, CLAUDE.md and AGENTS.md, and whether they help.",L:[]},
{t:"UI design basics",g:"Layout, hierarchy and feedback, and making three versions before asking for feedback.",L:[]},
{t:"AI interfaces",g:"Chat, IDE, terminal and agent interfaces, connectors and MCP.",L:[]},
{t:"Claude Code power use",g:"Best practices, hooks, plugins and skills.",L:[]},
{t:"Multi-agent work",g:"Subagents and running agents in parallel.",L:[]},
{t:"Optional: inside the model",g:"Interpretability: features, circuits and tracing a model’s thoughts.",L:[]}
];
// Optional tasks for outside the app: a side trip after their unit, and the Real life tab.
const REAL=[{id:"ten-inputs",was:"2-2",after:3,icon:"list-checks",t:"Test one prompt on 10 real examples",m:"About 30 minutes",s:[["Hamel Husain: Why error analysis matters","https://hamel.dev/blog/posts/evals-faq/why-is-error-analysis-so-important-in-llm-evals-and-how-is-it-performed.html"]],x:["Pick a small task you repeat, like summarizing tickets","Save 10 real examples","Run the same prompt on all 10","Mark each answer good or bad","Write down what’s wrong with every bad one"],ok:"all 10 are marked, and each bad one says why.",safe:"Don’t paste anything confidential into a tool your work hasn’t approved."}];
return {pre:["0-0","0-1","0-2","0-3","0-4","0-5"],id:"ai-prompting",short:"AI",icon:"sparkles",title:"AI and context layers",blurb:"How LLMs work, prompting, building, context and agents.",color:"#1c9cf0", deep:"#0b6bb8",modules:U,real:REAL,counts:[33,6,2,5,5,4,4,4,2,4]};
})());
