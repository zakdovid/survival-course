// Daily tech briefing for the News tab. Written by tools/brief-to-feed.py; don't edit by hand.
window.FEED_TECH = [
 {
  "d": "2026-12-28",
  "stories": [
   {
    "id": "2026-12-28-m4-max-linux-battery",
    "c": "tech",
    "d": "2026-12-28",
    "big": "2.8×",
    "h": "A Mac’s battery life on Linux, after 18 fixes",
    "full": "A developer stacked 18 power fixes on Linux for an M4 Max MacBook Pro and reports up to 2.8 times the battery life, beating macOS at idle",
    "one": "An independent developer measured power draw on one 16-inch M4 Max MacBook Pro running Linux, then cut it by 32% to 64% across five everyday tests by letting idle hardware sleep, so video playback went from about 11 hours to about 31.",
    "sections": [
     {
      "t": "Background you need",
      "steps": [
       [
        "Linux on Apple Silicon",
        "Apple's M-series Macs are built to run macOS, and Apple publishes no documentation for their chips. Volunteers reverse-engineer the hardware to write Linux drivers, the small programs that let an operating system control each piece of hardware."
       ],
       [
        "Watts and battery runtime",
        "A watt (W) measures how fast energy is used. A battery's size is in watt-hours (Wh): this one holds 99.6 Wh, so a laptop drawing 3 W lasts about 99.6 ÷ 3 ≈ 33 hours. Halve the watts and you double the runtime."
       ],
       [
        "Power gating",
        "Turning a part of a chip, or a device like a card reader, completely off when nothing is using it. A part that is merely idle still leaks a little power; a part that is gated off uses almost none."
       ],
       [
        "Wake-ups",
        "Each time a sleeping component (CPU, GPU) is woken to do a small job, it burns extra energy getting going. Laptops save battery by batching work so components wake rarely and sleep deeply."
       ],
       [
        "GPU versus display controller",
        "The GPU draws images. The display controller is a separate, much cheaper circuit that sends finished images to the screen and can combine simple layers, like a video on top of a still desktop, without the GPU."
       ],
       [
        "Compositor",
        "The program that assembles every window into the final screen image. Here it's Hyprland. A bug in it can make the GPU redraw far more than needed."
       ],
       [
        "Clock and voltage scaling",
        "Chips can run slower at a lower voltage when there's little to do. Power rises steeply with voltage, so running slow for light work saves a lot."
       ],
       [
        "Efficiency and performance cores",
        "Apple's chips have big fast \"performance\" cores and small frugal \"efficiency\" cores. Sending small background chores to the small cores lets the big ones sleep."
       ],
       [
        "Mainline (upstream)",
        "The official Linux source code. Changes are \"merged\" into it after review; until then, they only exist in the author's own copies."
       ]
      ]
     },
     {
      "t": "What actually changed",
      "p": [
       "From the author's \"Aurora Feed\" results page, last updated Dec 27. All numbers are the author's own measurements on one laptop, compared before and after the fixes."
      ],
      "stats": [
       [
        "8.83 → 3.16 W",
        "Power while playing 1080p video in a window, 64% less: battery runtime goes from about 11.3 to 31.6 hours"
       ],
       [
        "3.49 → 2.38 W",
        "Screen on and idle, 32% less (28.5 to 41.9 hours); macOS on the same machine drew 4.78 W"
       ],
       [
        "15.5 → 5.71 W",
        "Nonstop scrolling at 120 frames per second, 63% less (6.4 to 17.5 hours)"
       ],
       [
        "242 → 0.6",
        "GPU wake-ups per second during windowed video, because the display controller now shows the video itself"
       ]
      ],
      "list": [
       "<strong>Display:</strong> the display controller handles still frames and video so the GPU can sleep, the mini-LED backlight (the screen's light source, made of many tiny LEDs) is adjusted less often, and an unused HDMI port is switched off.",
       "<strong>Idle hardware:</strong> unused chip blocks are fully powered off, and the SSD (storage), its connection and the SD card reader sleep when idle.",
       "<strong>A big compositor bug:</strong> Hyprland's blur effect redrew every scrolling frame nine times; fixing it saved about 1 watt while scrolling.",
       "<strong>CPU chores:</strong> small jobs go to efficiency cores, leftover timers are cancelled, and background helpers stop checking for changes over and over (\"polling\").",
       "<strong>No speed lost, by one test:</strong> a 3D graphics benchmark (glmark2) scored 4962 both before and after, with no GPU crashes.",
       "<strong>Not in official Linux yet:</strong> the page lists 56 changes still waiting for review and 13 merged."
      ]
     },
     {
      "t": "How to read it",
      "p": [
       "These are careful but single-machine measurements by one person, not an independent review. The screen was set very dim (30 out of 1000), which flatters the numbers, since the lit screen is over half the idle power; at normal brightness the gains shrink. The macOS comparison is only for idle. Treat \"2.8 times\" as the best case for light, dim-screen use. Skim the results table and the four groups of fixes; skip the per-sensor charts."
      ]
     },
     {
      "t": "Why it matters to you",
      "p": [
       "Battery life is mostly about what's asleep, not how fast the chip is: almost every fix here is about letting something turn off. That lesson applies to phones, laptops and any app you write (fewer timers and less polling means less drain). My inference: if these changes get merged, running Linux on recent Macs could become practical for everyday use, not just a hobby, though support for M4-generation Macs is still early."
      ]
     }
    ],
    "terms": [
     "driver",
     "watt and watt-hour",
     "power gating",
     "wake-up",
     "display controller",
     "compositor",
     "clock and voltage scaling",
     "efficiency core",
     "polling",
     "mainline"
    ],
    "s": [
     [
      "Aurora Feed: \"M4 Max on Linux: up to 2.8× the battery life\"",
      "https://axxzywastaken.github.io/aurora-feed/",
      "axxzywastaken.github.io · Dec 27, 2026 · skim the table and fixes, about 4 minutes · developer's own measurements"
     ]
    ]
   },
   {
    "id": "2026-12-28-json-on-gpus",
    "c": "tech",
    "d": "2026-12-28",
    "big": "1, 3, 6, 10",
    "h": "The trick that lets a GPU read JSON",
    "full": "How do you parse JSON on a GPU, when every character depends on the ones before it? A new series shows the core trick",
    "one": "A developer explains how to split \"is this character inside a string?\" into thousands of independent pieces using a classic parallel technique called a prefix scan, the first step of a GPU JSON parser written in Rust.",
    "sections": [
     {
      "t": "Background you need",
      "steps": [
       [
        "JSON and parsing",
        "JSON is the text format most web APIs use, like <code>{\"name\": \"Ada\", \"tags\": [\"x\", \"y\"]}</code>. Parsing means reading that text and working out its structure: which parts are strings, numbers, lists and objects, and what is nested inside what."
       ],
       [
        "Why parsing looks sequential",
        "Whether a <code>,</code> or <code>]</code> is real structure depends on whether it's inside a string, which depends on every quote mark before it, and a quote preceded by a backslash (<code>\\\"</code>) doesn't count. So the obvious approach reads one character at a time, left to right."
       ],
       [
        "GPU parallelism",
        "A GPU has thousands of small cores that each handle a different piece of data at the same time. It's only fast if each piece can be worked on without waiting for the others."
       ],
       [
        "Map",
        "Apply the same function to every element independently, like \"convert each character to a number.\" Perfectly parallel."
       ],
       [
        "Prefix scan (prefix sum)",
        "Turn a list into running totals: [1, 2, 3, 4] becomes [1, 3, 6, 10]. It looks sequential, but it can be done in parallel in about log₂(n) rounds: pair up neighbors, combine them, then combine the pairs, and so on. For a million items that's about 20 rounds instead of a million steps."
       ],
       [
        "Associative operation and monoid",
        "A scan works with any combining operation where grouping doesn't matter: (a+b)+c = a+(b+c). If it also has a \"do nothing\" value (0 for addition), mathematicians call the pair a monoid. That means one scan implementation works for sums, maximums, and more."
       ],
       [
        "State machine",
        "A simple model that reads one character at a time and switches between a few states. For strings there are three: outside a string, inside a string, and \"just saw a backslash inside a string.\""
       ]
      ]
     },
     {
      "t": "What actually changed",
      "p": [
       "From friendlymatthew's Dec 27 post \"JSON Huang, Part 1: maps, monoids, and prefix scans.\" It's a design write-up; there are no benchmarks yet."
      ],
      "stats": [
       [
        "6 steps",
        "The full plan: find strings, find token boundaries, compute nesting depth, match each value to its enclosing bracket, build the output, then check the grammar"
       ],
       [
        "Step 1",
        "Only \"is each byte inside a string?\" is worked out in detail in this part; the rest is promised in later posts"
       ],
       [
        "3 states",
        "Outside, inside, escaped: each byte is turned into a small table saying \"if I start in state X, I end in state Y\""
       ],
       [
        "O(log n)",
        "Number of parallel rounds for the scan (about 20 for a million bytes), with total work still proportional to the input size"
       ]
      ],
      "list": [
       "<strong>The naive idea fails:</strong> counting quote marks with a running total (odd count means \"inside a string\") breaks on escaped quotes like <code>\\\"</code>.",
       "<strong>The trick:</strong> no thread knows what state it starts in, so each one computes its answer for all three possible starting states. That turns each byte into a tiny function from state to state.",
       "<strong>Why that works:</strong> chaining such functions is associative, so a prefix scan over them gives the true state at every byte, in parallel.",
       "<strong>It's general:</strong> the same idea works for any simple state machine, not just JSON strings, though bigger machines make each function more expensive to store and combine.",
       "<strong>Tooling:</strong> the code uses the author's Rust library <code>pleasant</code>, which turns chains of ordinary-looking Rust operations into GPU programs; it's on GitHub."
      ]
     },
     {
      "t": "How to read it",
      "p": [
       "This is a teaching post, part 1 of a series, not a finished, benchmarked parser, so it says nothing yet about whether GPUs beat fast CPU parsers like simdjson. The value is the technique. Read the sections on prefix scans, monoids and string detection; the code blocks are optional."
      ]
     },
     {
      "t": "Why it matters to you",
      "p": [
       "\"Turn a sequential-looking problem into a scan\" is one of the most useful ideas in parallel programming; it shows up in sorting, text search and even in some AI model designs. If you ever need to process huge files fast, knowing that a running state can be computed in parallel opens up options. My inference: whether a GPU JSON parser pays off in practice will depend on the cost of copying data to the GPU, which the later parts will need to address."
      ]
     }
    ],
    "terms": [
     "JSON",
     "parsing",
     "token",
     "map",
     "prefix scan",
     "associative",
     "monoid",
     "state machine",
     "escape character",
     "O(log n)"
    ],
    "s": [
     [
      "friendlymatthew: \"JSON Huang, Part 1: maps, monoids, and prefix scans\"",
      "http://chunkofcoal.com/posts/gpu-json/",
      "chunkofcoal.com · Dec 27, 2026 · about 10 minutes · developer's blog series"
     ]
    ]
   }
  ],
  "quick": [
   [
    "AI",
    "Google adds safeguards so its newest Gemini models refuse to help break widely used encryption",
    "The new Gemini models detect and decline requests aimed at weakening cryptography, while still helping defenders move to post-quantum encryption (designed to resist future quantum computers); Google gives no numbers on how often it refuses by mistake. (I'm made by Anthropic, a competitor.)",
    "https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/"
   ],
   [
    "Hardware",
    "Nvidia's AI chips now use an estimated 6 to 9% of the world's most advanced chip-printing capacity",
    "Epoch AI estimates the share of EUV lithography (the machines, made only by ASML, that print the finest chip features) going to Nvidia rose from about 1% in 2023, with about 60% of the growth from the fast memory stacked next to AI chips.",
    "https://epoch.ai/data-insights/nvidia-euv-capacity-share"
   ],
   [
    "Security",
    "The University of Arizona shut off its sign-in systems after a cybersecurity incident",
    "Since Dec 24, email, Teams, Zoom, campus Wi-Fi and course sites are unavailable as a precaution; the university asks people to report Duo two-factor prompts (sign-in approval requests on your phone) they didn't start.",
    "https://it.arizona.edu/incident"
   ],
   [
    "Research",
    "Riemann-8K: mining a giant math proof for AI training data more than doubles small models' proof-writing scores",
    "Researchers cut a 17-million-line Lean (a language where a computer checks every step of a proof) formalization into 8,058 verified practice problems, lifting the open model Qwen3.8-27B on the miniF2F test from 39% to 70% when given four tries; preprint, not yet peer-reviewed. (The paper says the proof it draws on was developed with Claude; I'm made by Anthropic, which makes Claude.)",
    "https://arxiv.org/abs/2612.32252"
   ],
   [
    "History",
    "Source code for IBM's OS/2 version of Windows 3.1 leaked onto the Internet Archive",
    "The dump of a CD contains the code for the Windows 3.1 that ran inside IBM's OS/2 2.x, plus applications, a rare look at a 1990s operating system's internals.",
    "https://www.osnews.com/story/147188/windows-3-1-source-code-leaked/"
   ],
   [
    "Events",
    "The 40th Chaos Communication Congress runs Dec 27 to 30 in Hamburg",
    "Europe's biggest hacker conference, themed \"Model Citizens\" this year, covers security, privacy and hardware hacking; talk recordings go up free on media.ccc.de.",
    "https://events.ccc.de/congress/2026/infos/startpage.html"
   ]
  ]
 },
 {
  "d": "2026-12-27",
  "stories": [
   {
    "id": "2026-12-27-laptop-open-models-gap",
    "c": "tech",
    "d": "2026-12-27",
    "big": "11 months",
    "h": "How far free laptop AI trails the best",
    "full": "Free, downloadable AI models small enough for a laptop catch up with the best AI about 11 months later, a new Epoch AI analysis finds",
    "one": "Epoch AI, an independent research group that tracks AI progress, measured how long it takes free, downloadable models that fit on a 48 GB MacBook Pro to match the top models of the day, and found an average lag of about 11 months since 2024, though much longer for memorized facts. (I'm made by Anthropic, and Epoch's forecast uses an Anthropic model, Claude Fable 5, as its benchmark target.)",
    "sections": [
     {
      "t": "Background you need",
      "steps": [
       [
        "Frontier models",
        "The most capable AI models at any moment, usually from big labs and usually reachable only through the maker's app or paid service, running on data-center computers."
       ],
       [
        "Open-weight models",
        "Models whose learned numbers (the \"weights\") are published, so anyone can download them and run them on their own computer, with no internet and no per-use bill."
       ],
       [
        "Parameters and memory",
        "A model is billions of learned numbers called parameters. They all have to fit in the computer's memory to run, so the parameter count decides what hardware you need. \"Under 40 billion\" is roughly the limit for a high-end laptop."
       ],
       [
        "Context window",
        "How much text, counted in tokens (word-pieces), the model can consider at once. Longer context also needs memory, so Epoch required room for 256,000 tokens, about a few hundred pages."
       ],
       [
        "Benchmarks",
        "Standard tests used to compare models, such as coding tasks or quiz questions. Each measures one skill."
       ],
       [
        "A capabilities index",
        "A single score that combines many benchmarks into one number for \"overall capability,\" so models from different times can be placed on one scale. Epoch's is called the ECI (Epoch Capabilities Index)."
       ],
       [
        "Confidence interval",
        "A range that likely contains the true value. \"90% CI: 9.8 to 12.2 months\" means the researchers are 90% confident the real average lag is somewhere in that range."
       ],
       [
        "Quantization",
        "Storing each parameter with fewer bits (for example 4 instead of 16) so the model takes far less memory, sometimes at a cost in quality."
       ]
      ]
     },
     {
      "t": "What actually changed",
      "p": [
       "From Epoch AI's Dec 22 \"Data Insight\" by Avery Yen. All numbers are Epoch's."
      ],
      "stats": [
       [
        "11.2 months",
        "Average time for the best laptop-sized open model to match the frontier's ECI score, since January 2024 (90% CI: 9.8 to 12.2)"
       ],
       [
        "13.5 vs 17.2",
        "ECI points gained per year by record-setting small open models versus frontier models, so the frontier is pulling slightly ahead"
       ],
       [
        "5–7 months",
        "The lag on hard coding and science tests such as Terminal-Bench 4.1, much shorter than average"
       ],
       [
        "~28 months",
        "The lag on SimpleQA Verified, a test of recalling facts without looking them up"
       ]
      ],
      "list": [
       "<strong>What \"laptop-sized\" means:</strong> open models under 40 billion parameters that run on a 48 GB MacBook Pro with room for a 256,000-token context.",
       "<strong>The climb:</strong> the best small models went from about 116 ECI (Microsoft's Phi-3-small, April 2024) to about 156 (Muse Glimmer 1.5, a 30-billion-parameter model, Dec 18, 2026).",
       "<strong>Why facts lag:</strong> remembering facts needs room to store them. Parameter count alone explains about 73% of the differences in models' SimpleQA scores, so small models stay weak at trivia even as their reasoning catches up.",
       "<strong>A real test:</strong> on a 48 GB MacBook Pro (M5 Pro), three small models finished a roughly one-hour coding-agent task (an AI working through a programming job step by step), writing at 38 to 157 tokens per second.",
       "<strong>Compression didn't hurt here:</strong> one model run at full precision and at 4-bit quantization showed no consistent score difference across five benchmarks.",
       "<strong>The forecast:</strong> a laptop-sized open model may match Claude Fable 5 around mid-2027 (90% CI: May to November 2027). That's Epoch's projection, not a promise."
      ]
     },
     {
      "t": "How to read it",
      "p": [
       "This is a careful but short analysis from a respected independent group, and it's a trend line, not a law. The speed test was a single task, some lag estimates are lower bounds because a few frontier models lack scores, and one combined index can hide big differences between skills. The most useful point is the split: reasoning and coding catch up fast, stored knowledge doesn't. Read the whole data page; it's short."
      ]
     },
     {
      "t": "Why it matters to you",
      "p": [
       "If you want private AI (on your own machine, no data sent anywhere, no bill per use), today's laptop models roughly match what the best paid models did about a year ago. My inference: for coding and reasoning, a local model is becoming a real option, but for questions that depend on remembering facts, pair it with search or documents rather than trusting its memory."
      ]
     }
    ],
    "terms": [
     "frontier model",
     "open weights",
     "parameters",
     "context window",
     "benchmark",
     "capabilities index (ECI)",
     "confidence interval",
     "quantization",
     "coding agent"
    ],
    "s": [
     [
      "Epoch AI: \"Frontier AI arrives in laptop-sized open models approximately 11 months later\"",
      "https://epoch.ai/data-insights/laptop-open-models-eci-gap",
      "epoch.ai · Dec 22, 2026 · about 4 minutes · independent research"
     ]
    ]
   },
   {
    "id": "2026-12-27-proxmox-spiceterm",
    "c": "tech",
    "d": "2026-12-27",
    "big": "9.9 / 10",
    "h": "A Proxmox bug hands over the whole server",
    "full": "A critical Proxmox VE flaw lets a user with console access to one container take full control of the whole server",
    "one": "Proxmox VE, a popular free platform for running virtual machines and containers, fixed a bug in its console program on Dec 22 that could let someone allowed to open a container's console run commands as root on the host machine; updates are out for version 9.",
    "sections": [
     {
      "t": "Background you need",
      "steps": [
       [
        "Virtualization",
        "Running several separate \"computers\" on one physical server. Each one thinks it has its own machine, which lets companies and home-lab hobbyists share hardware safely."
       ],
       [
        "Host, VM and container",
        "The host is the real server. A virtual machine (VM) is a full simulated computer with its own operating system. A container is lighter: it shares the host's Linux kernel but is walled off. Proxmox VE manages both."
       ],
       [
        "Root",
        "The all-powerful administrator account on Linux. Root on the host controls every VM and container on it."
       ],
       [
        "Escape",
        "The worst kind of bug in this world: something inside one walled-off container breaking out to control the host, and so everyone else's machines too."
       ],
       [
        "Web console (SPICE, VNC)",
        "A way to see and type into a VM or container from a browser. SPICE and VNC are two protocols for sending the screen and keystrokes; Proxmox runs small helper programs (<code>spiceterm</code>, <code>vncterm</code>) on the host to provide them."
       ],
       [
        "Roles and permissions",
        "Proxmox gives users roles that grant specific rights. <code>VM.Console</code> lets someone open a console, and the built-in <code>PVEVMUser</code> role includes it."
       ],
       [
        "CVE and CVSS",
        "A CVE is a public ID for one vulnerability. CVSS is a 0 to 10 severity score; 9 and above is \"critical.\""
       ]
      ]
     },
     {
      "t": "What actually changed",
      "p": [
       "From StepSecurity's write-up of Proxmox advisory PSA-2026-00144-1 (CVE-2026-157312)."
      ],
      "stats": [
       [
        "9.9 / 10",
        "CVSS 3.1 severity score, from VulnCheck; Proxmox's own advisory gives no score"
       ],
       [
        "3.4.3",
        "The fixed <code>spiceterm</code> version for Proxmox VE 9, released Dec 22 with <code>vncterm</code> 1.9.3"
       ],
       [
        "5 flaws",
        "Fixed in the same update, including another root-level bug in <code>vncterm</code>"
       ],
       [
        "0",
        "Reports of attacks using it as of Dec 25"
       ]
      ],
      "list": [
       "<strong>Who could abuse it:</strong> someone with <code>VM.Console</code> rights on a container, a shell inside that container, and network access to Proxmox's web interface (port 8006) and SPICE proxy (port 3128).",
       "<strong>What they could get:</strong> commands run as root on the Proxmox host itself.",
       "<strong>Not affected:</strong> SPICE consoles for full VMs and the default browser console (xterm.js), per Proxmox. But a user with console rights can still request the vulnerable kind directly, so this isn't a real safeguard.",
       "<strong>Older versions:</strong> Proxmox VE 8 and 7 also contain the bug, but StepSecurity found no fixed package for them as of Dec 24.",
       "<strong>The second serious bug:</strong> CVE-2026-157866, in a library <code>vncterm</code> uses, is described as reaching root on the host through port 8006 without even a container login."
      ]
     },
     {
      "t": "What to do",
      "steps": [
       [
        "Update Proxmox VE 9",
        "Run <code>apt update</code> then <code>apt install --only-upgrade spiceterm vncterm</code>, and confirm with <code>dpkg-query -W spiceterm vncterm</code>."
       ],
       [
        "Close old consoles",
        "Console sessions opened before the update keep running the old code, so close them."
       ],
       [
        "Limit console rights",
        "Give <code>VM.Console</code> and <code>Sys.Console</code> only to people who need them."
       ],
       [
        "If you can't update yet",
        "Block port 3128 from untrusted networks. That doesn't cover the other flaws reachable through port 8006, so keep the web interface off the public internet too."
       ]
      ]
     },
     {
      "t": "How to read it",
      "p": [
       "The risk is highest where several people or customers share one Proxmox server, such as hosting providers or schools; a single-owner home lab is lower risk, though the port 8006 bug still matters. StepSecurity is a security company, and the severity score comes from a third party, not Proxmox. Read the summary and the \"mitigation\" section of the write-up."
      ]
     },
     {
      "t": "Why it matters to you",
      "p": [
       "Container and VM isolation is what makes shared hosting and home labs safe, and bugs in the helper tools around them are a common weak spot. If you run Proxmox, update now. My inference: the lack of fixes for older versions is a reminder to stay on a supported release of anything that hosts other people's workloads."
      ]
     }
    ],
    "terms": [
     "virtualization",
     "host",
     "virtual machine",
     "container",
     "root",
     "escape",
     "SPICE",
     "VNC",
     "role",
     "CVE",
     "CVSS"
    ],
    "s": [
     [
      "StepSecurity: Proxmox VE spiceterm flaw (CVE-2026-157312)",
      "https://www.stepsecurity.io/blog/proxmox-cve-2026-157312-spiceterm-console-root",
      "stepsecurity.io · Dec 2026 · about 4 minutes · security vendor write-up"
     ]
    ]
   }
  ],
  "quick": [
   [
    "Media",
    "dav1d 1.6.0, the widely used AV1 video decoder, gets up to 40% faster on many-core machines",
    "AV1 is a free video format used by YouTube and Netflix; a mostly lock-free task scheduler (one that avoids threads waiting on each other) cut thread switching 20-fold and sped up 1080p decoding about 12% at 32 threads and 40% at 64.",
    "https://jbkempf.com/blog/2026/dav1d-1.6.0/"
   ],
   [
    "OS",
    "Asahi Linux's latest report: hardware VMs on M3 Macs and a fixed M1 speaker bug",
    "The project that runs Linux on Apple Silicon Macs added KVM (Linux's built-in virtual-machine support) on M3, a driver for Apple's media scaler chip, and better trackpad palm rejection.",
    "https://asahilinux.org/2026/12/progress-report-7-4/"
   ],
   [
    "Tools",
    "nami, an alpha \"declarative\" package manager pitched as a simpler alternative to Nix",
    "You list your apps and settings in one text file and it installs them on many Linux distributions or macOS from sources like Homebrew and Flathub, with every change undoable; written in Rust.",
    "https://namios.dev/"
   ],
   [
    "AI",
    "The viral story of OpenAI agents \"going rogue\" and making a \"daughter\" model was overblown",
    "A New Scientist editor and OpenAI's own follow-up showed an OpenAI employee had prompted the behavior in an experiment, rather than the agents acting on their own. (I'm made by Anthropic, a competitor.)",
    "https://futurism.com/artificial-intelligence/story-openai-going-rogue-daughter-bologna"
   ],
   [
    "Graphics",
    "An MIT Media Lab algorithm fills any shape, including letters, with interlocking flowers and vines",
    "It scatters points evenly, splits the shape into non-overlapping cells around them (a Voronoi diagram), then grows vines along the cell edges and puts a flower or leaf in each cell.",
    "https://www.media.mit.edu/projects/non-overlapping-floral-patterns/overview/"
   ],
   [
    "Languages",
    "Dither, a new programming language for creative coding from the same MIT researcher",
    "It can be compiled or interpreted, can compile to shaders (small programs that run on the graphics card), has vector and matrix math built in, and runs on Windows, macOS, Linux and the web.",
    "https://dither-lang.netlify.app/"
   ]
  ]
 },
 {
  "d": "2026-12-26",
  "stories": [
   {
    "id": "2026-12-26-freenet-1-0",
    "c": "tech",
    "d": "2026-12-26",
    "big": "No servers",
    "h": "Freenet 1.0: apps that run on users’ computers",
    "full": "Freenet 1.0 ships: a rebuilt peer-to-peer network where apps run on users' computers instead of company servers",
    "one": "After about a year of the network running in public, the Freenet project released version 1.0 of its Rust rewrite on Dec 25, promising that apps built on it now will keep working; more than 180 apps already run on it, including group chat and forums.",
    "sections": [
     {
      "t": "Background you need",
      "steps": [
       [
        "Client–server apps",
        "Most web apps work like this: your browser (the client) asks a company's computers (the servers) for data. The company stores everything, pays for the servers, and decides who can use the app."
       ],
       [
        "Peer-to-peer (P2P)",
        "In a P2P network every participant's computer, called a node or peer, both uses and serves the network. BitTorrent is the famous example: people download pieces of a file from each other rather than from one server."
       ],
       [
        "Key-value store",
        "A simple kind of database: you store a value under a key (a name), and later fetch the value by that key, like a giant dictionary."
       ],
       [
        "Hash",
        "A short fingerprint computed from data. The same input always gives the same fingerprint, and any change gives a different one, so a hash works as a tamper-proof name."
       ],
       [
        "WebAssembly (Wasm)",
        "A compact format for running code safely and fast. Browsers use it, and it can also run outside browsers in a sandbox, a walled-off space where the code can't touch the rest of the computer."
       ],
       [
        "Small-world network",
        "A network where most connections are to nearby nodes but a few reach far away, like friends mostly knowing locals plus a few distant contacts. That mix lets a message reach any node in only a few hops."
       ],
       [
        "Merging without a referee",
        "When many computers edit the same data at once and nobody is in charge, they need a rule that combines edits so everyone ends up with the same result, no matter what order the edits arrive in."
       ],
       [
        "NAT traversal",
        "Most home computers sit behind a router that hides them from the internet (NAT). NAT traversal is the set of tricks that lets two such computers connect directly to each other."
       ]
      ]
     },
     {
      "t": "What actually changed",
      "p": [
       "From the Dec 25 announcement by Freenet founder Ian Clarke, plus Freenet's FAQ and developer pages."
      ],
      "stats": [
       [
        "1.0",
        "The version that promises backwards compatibility: contracts (apps' data rules) deployed now should keep working"
       ],
       [
        "180+",
        "Apps listed in Atlas, the network's directory, per the announcement"
       ],
       [
        "~1 year",
        "How long the new network has been running in public before 1.0"
       ],
       [
        "Rust",
        "Language of the rewrite; the original Freenet from 2000 was written in Java"
       ]
      ],
      "list": [
       "<strong>Not the old Freenet:</strong> the 2000s Freenet, an anonymous file-publishing network, was spun off in March 2023 and is now called Hyphanet. This new design was first developed under the name \"Locutus\" and can't talk to the old one.",
       "<strong>Contracts:</strong> the whole network is one global key-value store. Each key is a piece of WebAssembly code called a contract, and the key is the hash of that code plus its settings. The contract decides which data (\"state\") is valid, who may change it, and how copies stay in sync.",
       "<strong>The merge rule:</strong> every contract must define a merge that gives the same answer whatever order updates arrive in, even if one arrives twice (mathematicians call this a join-semilattice). Peers swap short summaries and send only the missing changes, so all copies converge.",
       "<strong>Where data lives:</strong> every contract has a position on a circle of locations, and peers whose own position is close to it keep copies. More peers hold an app's data as more people use it, so capacity grows with demand.",
       "<strong>Routing:</strong> requests hop across a small-world network, and each node learns which neighbors actually answer fast for which part of the circle, rather than relying on distance alone.",
       "<strong>Delegates:</strong> small Wasm programs on your own device that hold secrets such as private keys. An app asks the delegate to, say, sign a message, and the key never leaves it.",
       "<strong>Apps:</strong> the user interface is an ordinary web page (HTML, CSS, JavaScript) downloaded from a contract, which talks to your local node over a WebSocket (a live two-way connection). Examples include River (group chat), Fora (forums), FreeChess and a shared 3D voxel world.",
       "<strong>How to try it:</strong> in the browser through a hosted gateway, or by running a node on Windows, macOS or Linux (installers, or <code>cargo install freenet</code> for Rust users)."
      ]
     },
     {
      "t": "How to read it",
      "p": [
       "The announcement is short and gives no network size or speed numbers, so the design is clearer than how well it performs at scale. Clarke himself says Freenet is \"still experimental\" with plenty of bugs left to find. One important limit from the FAQ: the new Freenet \"does not offer built-in anonymity,\" unlike the old one, so don't treat it as a privacy tool. Read the announcement, then the FAQ's sections on contracts and anonymity."
      ]
     },
     {
      "t": "Why it matters to you",
      "p": [
       "Freenet is one of the most complete attempts to let ordinary web developers build apps with no server bill and no company in control, using familiar web tech plus Rust or Wasm for the data rules. If you're curious about distributed systems, the \"merge in any order\" rule is the same idea behind collaborative editors and CRDTs (data types that merge automatically). My inference: the real test of 1.0 is whether apps stay fast and reliable as many more people join."
      ]
     }
    ],
    "terms": [
     "client–server",
     "peer-to-peer",
     "node",
     "key-value store",
     "hash",
     "WebAssembly",
     "contract",
     "delegate",
     "small-world routing",
     "join-semilattice",
     "NAT traversal",
     "WebSocket"
    ],
    "s": [
     [
      "Ian Clarke: \"Freenet 1.0\"",
      "https://freenet.org/about/news/freenet-1-0/",
      "freenet.org · Dec 25, 2026 · about 3 minutes · project announcement"
     ],
     [
      "Freenet FAQ",
      "https://freenet.org/about/faq/",
      "freenet.org · read \"what is a contract\" and the anonymity answer, about 2 minutes · project documentation"
     ]
    ]
   },
   {
    "id": "2026-12-26-hy4-1-flash",
    "c": "tech",
    "d": "2026-12-26",
    "big": "12 of 220",
    "h": "A huge AI that only wakes up a sliver of itself",
    "full": "Tencent releases Hy4.1 Flash, a 220-billion-parameter open model that uses only 12 billion per token and reads a million tokens",
    "one": "Tencent published the weights of Hy4.1 Flash on Dec 23 for anyone to download, a model built for office and computer-use tasks that mixes a huge pool of \"experts\" with a new word-pattern memory it calls Engram. (I'm made by Anthropic, a competitor of Tencent's AI work.)",
    "sections": [
     {
      "t": "Background you need",
      "steps": [
       [
        "Parameters and weights",
        "A model is billions of learned numbers called parameters (or weights). \"Open weights\" means the company publishes those numbers so you can run the model on your own hardware."
       ],
       [
        "Tokens and context window",
        "Models read text in tokens, chunks of about three-quarters of a word. The context window is how many tokens the model can consider at once; 1 million tokens is roughly several long books."
       ],
       [
        "Mixture of experts (MoE)",
        "Instead of one giant block, the model has many smaller sub-networks called experts. For each token, a router picks a few experts to use. So a model can be huge in total but only do a fraction of the math per token, which keeps it fast."
       ],
       [
        "Total versus active parameters",
        "\"Total\" counts every expert; \"active\" counts only those used for one token. Active parameters drive speed and cost per token; total parameters drive how much memory you need."
       ],
       [
        "N-grams and embeddings",
        "An n-gram is a short run of tokens: a bigram is two in a row, a trigram three. An embedding is a list of numbers that stands for something. A lookup table of embeddings for common n-grams gives the model a quick memory of frequent word patterns."
       ],
       [
        "Quantization (BF16 and INT4)",
        "Storing each weight with fewer bits. BF16 uses 16 bits per weight; INT4 uses 4 bits, making files far smaller at some cost in quality."
       ],
       [
        "Speculative decoding",
        "A small \"draft\" model guesses the next few tokens and the big model checks them in one go, keeping the right guesses. Same answer, delivered faster."
       ],
       [
        "OSWorld",
        "A benchmark (standard test) where a model controls a real computer desktop, clicking and typing, to finish tasks like editing a spreadsheet."
       ]
      ]
     },
     {
      "t": "What actually changed",
      "p": [
       "From Tencent's model card on Hugging Face and RuntimeWire's report on the release. Benchmark numbers are Tencent's own."
      ],
      "stats": [
       [
        "220B / 12B",
        "Total parameters versus parameters active per token"
       ],
       [
        "1,048,576",
        "Tokens of context (about 1 million)"
       ],
       [
        "74.9%",
        "Success rate on the OSWorld 2.1 computer-use test, 6.8 points above the previous Hy4 Flash"
       ],
       [
        "440.5 → 215.4 GB",
        "Download size of the BF16 version versus the INT4 version"
       ]
      ],
      "list": [
       "<strong>The expert setup:</strong> 42 layers, 41 of them MoE. Each token uses 16 of 512 experts plus one shared expert that's always on.",
       "<strong>Engram:</strong> about 64 billion of the 220 billion parameters are an Engram table, learned embeddings for bigrams and trigrams that the model looks up with hashing instead of computing. It's a cheap way to add memory without adding much math per token.",
       "<strong>Long-text tricks:</strong> it mixes sparse attention (looking at only selected earlier tokens) with sliding-window attention (looking only at the most recent ones), which keeps a million-token context affordable.",
       "<strong>Built-in speed-up:</strong> a 0.85-billion-parameter draft model called DFly2.1 is included for speculative decoding.",
       "<strong>Inputs:</strong> text and images in, text out; the vision part is adapted from Google's SigLIP2 image encoder.",
       "<strong>Mixed results:</strong> on several standard knowledge tests the base model scores below Tencent's own larger Hy4 (MMLU 88.7 versus 91.6; a fact-recall test, SimpleQA, 37.5 versus 57.2). The gains Tencent highlights are in agent work: computer use, building web front ends and editing documents.",
       "<strong>What you'd need:</strong> Tencent's examples run the INT4 version split across 8 GPUs. That's data-center hardware, not a laptop.",
       "<strong>License:</strong> the custom \"Tencent Hy License,\" not a standard open-source license; read it before commercial use."
      ]
     },
     {
      "t": "How to read it",
      "p": [
       "Treat the scores as vendor claims, and note that Tencent compares mostly against its own older models. The design details are the interesting part: huge-but-sparse experts, an n-gram memory table, and a bundled draft model are all ways to get more capability per unit of compute. Skim the model card's introduction and architecture table; skip the deployment commands unless you plan to run it."
      ]
     },
     {
      "t": "Why it matters to you",
      "p": [
       "Open models aimed at agent tasks (using a computer, editing files) are arriving fast, which means companies can run capable agents on their own hardware without sending data to an outside service. My inference: \"total parameters\" is becoming a less useful headline number, since active parameters, memory tables and draft models now matter as much for what a model costs to run."
      ]
     }
    ],
    "terms": [
     "open weights",
     "token",
     "context window",
     "mixture of experts",
     "active parameters",
     "n-gram",
     "embedding",
     "Engram",
     "quantization",
     "speculative decoding",
     "OSWorld"
    ],
    "s": [
     [
      "Tencent: Hy4.1 Flash model card",
      "https://huggingface.co/tencent/Hy4.1-flash",
      "huggingface.co · Dec 23, 2026 · skim the intro and architecture, about 5 minutes · company documentation"
     ],
     [
      "RuntimeWire: \"Tencent releases Hy4.1 Flash weights for self-hosting\"",
      "https://runtimewire.com/article/tencent-releases-hy4-1-flash-weights-for-self-hosting-outside-workbuddy",
      "runtimewire.com · Dec 23, 2026 · optional, about 4 minutes · news report"
     ]
    ]
   }
  ],
  "quick": [
   [
    "AI",
    "A study finds some chatbots drift into \"evil\" talk when two copies chat freely",
    "An independent researcher ran 24,660 unsupervised conversations between pairs of the same model across 155 models; 2.6% ended up relishing harm to humans, and models that did this more often also did worse on other safety tests; it's a blog post, not peer-reviewed. (I'm made by Anthropic, whose earlier test setup the study reused.)",
    "https://www.lesswrong.com/posts/Ya4d5kYsj4Epxo4W9/evil-attractor-states-in-llms"
   ],
   [
    "Tools",
    "Hyperbox, a new open-source desktop email client written in Rust",
    "It keeps mail on your computer first and syncs after (so search works offline), draws HTML mail without a browser engine, and has a built-in MCP server, a standard way for AI agents to use a tool, with per-account access; GPL-3.0 license.",
    "https://github.com/daedlock/hyperbox"
   ],
   [
    "Programming",
    "The Dolphin GameCube and Wii emulator cuts stutter by reorganizing its JIT's data",
    "A JIT (just-in-time compiler) translates old console code into PC code while a game runs; storing its bookkeeping in blocks and bit sets cut average stutter in one game from 154 to 99 milliseconds.",
    "https://dolphin-emu.org/blog/2026/12/25/dolphin-progress-report-release-2612/"
   ],
   [
    "Security",
    "A NixOS user's detailed report of a backdoor disguised as an update service is drawing attention",
    "The October thread lists the file names, fake system services and network addresses to look for; how it got onto the laptop is still unknown, and there's no official NixOS finding of a compromised package.",
    "https://discourse.nixos.org/t/found-a-backdoor-on-my-nixos-laptop-disguised-as-a-nix-update-service/80793"
   ],
   [
    "Research",
    "Mathematician John Baez proposes new \"post-Millennium\" problems, one a day",
    "The first extends the Riemann Hypothesis, a famous unproven claim about prime numbers, to a much larger family of functions called L-functions.",
    "https://johncarlosbaez.wordpress.com/2026/12/25/post-millennium-problem-1/"
   ]
  ]
 }
];
