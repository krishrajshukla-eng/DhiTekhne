/* DhiTekhne web app — docs/index.html se alag kiya gaya (2026-12-21 startup sudhaar).
   Firebase module script abhi index.html me hai; use alag karna agla kadam hai. */
    (function () {
      "use strict";

      /* Updated web-workspace content (matches the latest DhiTekhne release).
         Kept inline so the whole site is open source, offline-friendly and static. */
      var DATA = {
  "fields": [
    {
      "id": "computer",
      "label": "Computer science",
      "short": "CS",
      "icon": "⌘"
    },
    {
      "id": "aiml",
      "label": "AI & machine learning",
      "short": "AI/ML",
      "icon": "✳"
    },
    {
      "id": "electrical",
      "label": "Electrical",
      "short": "EE",
      "icon": "ϟ"
    },
    {
      "id": "mechanical",
      "label": "Mechanical",
      "short": "ME",
      "icon": "⚙"
    },
    {
      "id": "civil",
      "label": "Civil & infrastructure",
      "short": "CE",
      "icon": "⌂"
    }
  ],
  "fieldProblems": [
    {
      "id": "fair-queue",
      "field": "computer",
      "title": "Keep a service fair during a traffic spike",
      "situation": "A small booking service gets a sudden burst of requests. Some customers are retrying again and again while others cannot get through.",
      "difficulty": "Starter",
      "impact": "Reliability · systems thinking",
      "prerequisites": "Ek programming language ke basics, HTTP request/response ka idea, aur queue (FIFO) ki samajh.",
      "datasets": [{"name": "Khud ke synthetic request logs banao (sabse safe shuruaat)", "url": "https://github.com/ossu/computer-science"}, {"name": "HTTP Archive — asal web traffic ke public aankde", "url": "https://httparchive.org/"}],
      "tools": "Python ya Node.js, ek chhota load-test script (khud likha hua), spreadsheet ya matplotlib graph ke liye.",
      "expectedOutput": "Ek chhota simulation/demo jo spike ke dauraan queue, rate limit aur retry policy ka asar graph me dikhaye, saath me 1-page note: kya measure kiya, kya seekha.",
      "evaluation": "Kya spike ke baad system bina manual restart ke recover hua? Kya kuch users ko lagataar bhool-bhulaiya (starvation) mili? Retry se load badha ya ghata — aankdo se dikhao, daave se nahi.",
      "approach": [
        "Measure the request rate and identify the bottleneck before changing code.",
        "Compare a queue, a rate limit and a retry policy; make overload visible instead of hiding it.",
        "Test burst traffic and confirm that requests recover cleanly after the spike."
      ],
      "resources": [
        {
          "name": "HackerRank problem solving",
          "kind": "Practice",
          "url": "https://www.hackerrank.com/domains/algorithms"
        },
        {
          "name": "OSSU computer science curriculum",
          "kind": "Open source",
          "url": "https://github.com/ossu/computer-science"
        }
      ]
    },
    {
      "id": "motor-health",
      "field": "aiml",
      "title": "Spot a motor fault before a shutdown",
      "situation": "A factory has vibration and temperature readings from healthy machines, plus a few labelled maintenance events. The goal is an early, explainable warning.",
      "difficulty": "Intermediate",
      "impact": "Signals · machine learning · safety",
      "prerequisites": "Python basics, mean/standard deviation, aur train/test split ka matlab.",
      "datasets": [{"name": "UCI AI4I 2020 Predictive Maintenance dataset (public)", "url": "https://archive.ics.uci.edu/dataset/601/ai4i+2020+predictive+maintenance+dataset"}, {"name": "NASA Prognostics Data Repository (public)", "url": "https://www.nasa.gov/intelligent-systems-division/discovery-and-systems-health/pcoe/pcoe-data-set-repository/"}],
      "tools": "Python, pandas, scikit-learn, Jupyter notebook ya Google Colab (free).",
      "expectedOutput": "Ek notebook: data ki safai, simple threshold baseline, ek ML model, aur precision/recall ki tulna — saath me model ki seemaon (limitations) ki saaf list.",
      "evaluation": "Baseline se behtar hai kya? False alarm kitne hain — factory me har jhootha alarm samay khaata hai. Data leakage to nahi (future ki jaankari feature me)?",
      "approach": [
        "Plot sensor windows and check for missing values, drift and label leakage.",
        "Build a simple threshold or logistic-regression baseline before trying a larger model.",
        "Compare precision and recall at realistic alert rates; document what the model cannot know."
      ],
      "resources": [
        {
          "name": "Hugging Face course",
          "kind": "Course",
          "url": "https://huggingface.co/learn"
        },
        {
          "name": "scikit-learn tutorials",
          "kind": "Reference",
          "url": "https://scikit-learn.org/stable/tutorial/index.html"
        },
        {
          "name": "scikit-learn on GitHub",
          "kind": "Open source",
          "url": "https://github.com/scikit-learn/scikit-learn"
        }
      ]
    },
    {
      "id": "battery-drift",
      "field": "electrical",
      "title": "Catch a battery pack drifting out of its safe range",
      "situation": "A battery monitor sees voltage and temperature changes as a device works. A missed thermal warning can shorten pack life or create a safety risk.",
      "difficulty": "Intermediate",
      "impact": "Embedded systems · testing · safety",
      "prerequisites": "Voltage, current, temperature ki basic samajh; sensor reading me noise ka idea. Hardware chhune se pehle simulation.",
      "datasets": [{"name": "NASA Battery Dataset (public repository)", "url": "https://www.nasa.gov/intelligent-systems-division/discovery-and-systems-health/pcoe/pcoe-data-set-repository/"}, {"name": "Battery Archive — public battery test data", "url": "https://www.batteryarchive.org/"}],
      "tools": "Python simulation pehle; baad me Arduino + temperature sensor (sirf surakshit, chhoti battery par, bado ki dekh-rekh me).",
      "expectedOutput": "Safe-range ke niyam, noisy reading par alert rule, aur simulated normal/boundary/fault test ke result ki table.",
      "evaluation": "Sensor fail ho jaye to system kya karega — chup rahega ya surakshit alert dega? Galat alarm aur chooka hua alarm, dono gine gaye kya? Asli battery pack par bina suraksha jaankari ke prayog kabhi nahi.",
      "approach": [
        "Write down the safe operating limits and the sensors needed to observe them.",
        "Design a sampling and alert rule that accounts for noisy measurements and sensor failure.",
        "Test normal, boundary and fault conditions with simulated inputs before connecting hardware."
      ],
      "resources": [
        {
          "name": "Arduino documentation",
          "kind": "Reference",
          "url": "https://docs.arduino.cc/"
        },
        {
          "name": "All About Circuits textbook",
          "kind": "Course",
          "url": "https://www.allaboutcircuits.com/textbook/"
        }
      ]
    },
    {
      "id": "fan-vibration",
      "field": "mechanical",
      "title": "Find the source of a fan that suddenly vibrates",
      "situation": "After a bearing replacement, a ventilation fan is louder and draws more power. The team needs a safe, repeatable way to diagnose the change.",
      "difficulty": "Starter",
      "impact": "Measurement · design · maintenance",
      "prerequisites": "Speed (RPM), vibration aur power ka basic sambandh; ek samay par ek cheez badalne (controlled change) ki soch.",
      "datasets": [{"name": "Case Western Reserve University Bearing Data Center (public)", "url": "https://engineering.case.edu/bearingdatacenter"}],
      "tools": "Spreadsheet, phone ka accelerometer app (sirf andaza ke liye), aur surakshit doori se observation — chalte fan ke paas haath kabhi nahi.",
      "expectedOutput": "Ek diagnosis note: kya measure kiya, kaunsi wajah (imbalance/alignment/bearing) sabse zyada sambhav lagi, aur saboot kya hai.",
      "evaluation": "Kya tumne ek samay par ek hi cheez badli? Measurement dohraane par wahi result aaya? Maintenance threshold kis aadhar par rakha — andaze par ya baseline par?",
      "approach": [
        "Record operating speed, vibration, sound and power under the same conditions.",
        "Separate likely imbalance, alignment and bearing causes with one controlled change at a time.",
        "Compare the measured result with the service baseline and set a clear maintenance threshold."
      ],
      "resources": [
        {
          "name": "OpenFOAM documentation",
          "kind": "Reference",
          "url": "https://www.openfoam.com/documentation/"
        },
        {
          "name": "OpenFOAM on GitHub",
          "kind": "Open source",
          "url": "https://github.com/OpenFOAM/OpenFOAM-dev"
        }
      ]
    },
    {
      "id": "street-flooding",
      "field": "civil",
      "title": "Reduce flooding after a street is repaved",
      "situation": "Residents report water pooling after a road upgrade. You need to understand how slope, runoff and drain capacity interact before proposing a fix.",
      "difficulty": "Stretch",
      "impact": "Public infrastructure · data · resilience",
      "prerequisites": "Slope, runoff aur drain capacity ka basic idea; map padhna.",
      "datasets": [{"name": "OpenStreetMap — khula map data", "url": "https://www.openstreetmap.org/"}, {"name": "data.gov.in — Bharat sarkar ka open data portal", "url": "https://data.gov.in/"}],
      "tools": "OpenStreetMap, spreadsheet me runoff ka hisaab, maidan me jaakar (surakshit jagah se) paani bharne wale sthanon ki photo/note.",
      "expectedOutput": "Ek map + hisaab: paani kahan bharta hai, kitni baarish me kitna runoff, aur 2-3 vikalp (safai, drain, permeable surface) laagat aur suraksha ke saath.",
      "evaluation": "Ek se zyada baarish scenario test kiye? Sabse badi uncertainty (anjaan cheez) saaf likhi? Vikalp ki poori umar ki laagat (lifecycle cost) sochi, sirf pehle din ki nahi?",
      "approach": [
        "Map the low points, catchments and existing drains; check rainfall assumptions and field observations.",
        "Estimate runoff under more than one storm scenario and identify the biggest uncertainty.",
        "Compare maintenance, drainage and permeable-surface options with safety and lifecycle cost in mind."
      ],
      "resources": [
        {
          "name": "FHWA hydraulics resources",
          "kind": "Reference",
          "url": "https://www.fhwa.dot.gov/engineering/hydraulics/"
        },
        {
          "name": "OpenStreetMap data tools",
          "kind": "Open source",
          "url": "https://github.com/osm2pgsql-dev/osm2pgsql"
        }
      ]
    }
  ],
  "codingTopics": [
    "All",
    "Vibe Coding",
    "Python",
    "JavaScript",
    "TypeScript",
    "Java",
    "Kotlin",
    "C++",
    "Rust",
    "Go",
    "SQL Advanced",
    "ML",
    "Data Science",
    "DSA",
    "HTML & CSS"
  ],
  "codingResources": [
    {
      "topic": "Python",
      "title": "The Python Tutorial",
      "kind": "Official guide",
      "detail": "A hands-on introduction to Python syntax, data structures, modules, and errors.",
      "url": "https://docs.python.org/3/tutorial/"
    },
    {
      "topic": "Python",
      "title": "Python beginner course videos",
      "kind": "Video search",
      "detail": "Choose a recent beginner lesson or full course at your own pace.",
      "url": "https://www.youtube.com/results?search_query=Python+beginner+course+freeCodeCamp"
    },
    {
      "topic": "Python",
      "title": "Python exercises",
      "kind": "Practice",
      "detail": "Short coding challenges for building fluency with core concepts.",
      "url": "https://www.hackerrank.com/domains/python"
    },
    {
      "topic": "JavaScript",
      "title": "JavaScript Guide",
      "kind": "Official guide",
      "detail": "The language guide from MDN, from first steps through asynchronous code.",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide"
    },
    {
      "topic": "JavaScript",
      "title": "JavaScript beginner course videos",
      "kind": "Video search",
      "detail": "Browse project-led JavaScript lessons and pick a course that fits your level.",
      "url": "https://www.youtube.com/results?search_query=JavaScript+beginner+course+The+Net+Ninja"
    },
    {
      "topic": "JavaScript",
      "title": "JavaScript exercises",
      "kind": "Practice",
      "detail": "Practice language fundamentals with browser-based challenges.",
      "url": "https://www.hackerrank.com/domains/javascript"
    },
    {
      "topic": "Java",
      "title": "Learn Java",
      "kind": "Official guide",
      "detail": "Structured learning material from the Java developer community.",
      "url": "https://dev.java/learn/"
    },
    {
      "topic": "Java",
      "title": "Java beginner course videos",
      "kind": "Video search",
      "detail": "Find beginner-friendly Java courses and guided coding examples.",
      "url": "https://www.youtube.com/results?search_query=Java+beginner+course+freeCodeCamp"
    },
    {
      "topic": "Java",
      "title": "Java practice",
      "kind": "Practice",
      "detail": "Solve programming exercises and check your understanding.",
      "url": "https://www.hackerrank.com/domains/java"
    },
    {
      "topic": "C++",
      "title": "Learn C++",
      "kind": "Official guide",
      "detail": "A clear, comprehensive tutorial covering modern C++ step by step.",
      "url": "https://www.learncpp.com/"
    },
    {
      "topic": "C++",
      "title": "C++ beginner course videos",
      "kind": "Video search",
      "detail": "Browse full courses and focused explanations for C++ fundamentals.",
      "url": "https://www.youtube.com/results?search_query=C%2B%2B+beginner+course+freeCodeCamp"
    },
    {
      "topic": "C++",
      "title": "C++ practice",
      "kind": "Practice",
      "detail": "Build comfort with algorithms and language syntax through exercises.",
      "url": "https://www.hackerrank.com/domains/cpp"
    },
    {
      "topic": "HTML & CSS",
      "title": "HTML and CSS learning paths",
      "kind": "Official guide",
      "detail": "MDN learning modules for accessible, semantic web pages and styling.",
      "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development"
    },
    {
      "topic": "HTML & CSS",
      "title": "Build a web page with video lessons",
      "kind": "Video search",
      "detail": "Find project-based beginner videos and follow along in your editor.",
      "url": "https://www.youtube.com/results?search_query=HTML+CSS+beginner+project+freeCodeCamp"
    },
    {
      "topic": "HTML & CSS",
      "title": "Frontend Mentor challenges",
      "kind": "Practice",
      "detail": "Practice turning real interface designs into responsive pages.",
      "url": "https://www.frontendmentor.io/challenges"
    },
{
    "topic": "Vibe Coding",
    "title": "Vibe Coding step 1: sahi prompt likho",
    "kind": "DhiTekhne guide",
    "detail": "Goal, context, file, expected output aur test saaf likho. Chhota kaam do, ek saath poora app mat maango. Prompt jitna saaf, jawab utna kaam ka.",
    "url": "#coding-lab"
},
{
    "topic": "Vibe Coding",
    "title": "Vibe Coding step 2: code jaancho, andha copy nahi",
    "kind": "DhiTekhne guide",
    "detail": "AI ka code padho, samjho, security aur galti jaancho. Password/API key kabhi prompt me mat do. Samajh na aaye to AI se line-by-line samjhao.",
    "url": "#coding-lab"
},
{
    "topic": "Vibe Coding",
    "title": "Vibe Coding step 3: test aur galti sudharo",
    "kind": "DhiTekhne guide",
    "detail": "Code chalao, error padho, chhota test banao. Error ka poora message AI ko do, phir fix jaanch kar lagao. Git me chhote commit rakho taaki galti wapas ho sake.",
    "url": "#coding-lab"
},
{
    "topic": "Vibe Coding",
    "title": "Vibe Coding step 4: advanced banna",
    "kind": "DhiTekhne guide",
    "detail": "AI se sirf jawab nahi, design, trade-off aur behtar tareeka poochho. Khud code likhne ki practice bhi rakho — interview me samajh kaam aayegi, copy nahi.",
    "url": "#ai-helper"
},
{
    "topic": "Vibe Coding",
    "title": "Muse official docs",
    "kind": "Official guide",
    "detail": "AI pair programming ka official tareeka, prompt aur suraksha niyam.",
    "url": "https://docs.github.com/en/copilot"
},
{
    "topic": "Rust",
    "title": "The Rust Programming Language (official book)",
    "kind": "Official guide",
    "detail": "Ownership, borrowing, error handling — tez aur surakshit system code ke liye Rust seekho.",
    "url": "https://doc.rust-lang.org/book/"
},
{
    "topic": "Rust",
    "title": "Rustlings practice",
    "kind": "Practice",
    "detail": "Chhote Rust exercises karke compiler ki galtiyon se seekho.",
    "url": "https://github.com/rust-lang/rustlings"
},
{
    "topic": "Go",
    "title": "Go official Learn",
    "kind": "Official guide",
    "detail": "Backend, API aur cloud tools ke liye Go — saaf bhasha, tez compile.",
    "url": "https://go.dev/learn/"
},
{
    "topic": "Go",
    "title": "A Tour of Go",
    "kind": "Practice",
    "detail": "Browser me Go ke chhote program chala kar seekho.",
    "url": "https://go.dev/tour/"
},
{
    "topic": "Kotlin",
    "title": "Kotlin official documentation",
    "kind": "Official guide",
    "detail": "Android aur backend ke liye Kotlin — null safety, coroutines, Compose ki neev.",
    "url": "https://kotlinlang.org/docs/home.html"
},
{
    "topic": "Kotlin",
    "title": "Kotlin Playground",
    "kind": "Practice",
    "detail": "Browser me Kotlin code likho aur chalao, bina setup.",
    "url": "https://play.kotlinlang.org/"
},
{
    "topic": "TypeScript",
    "title": "TypeScript official handbook",
    "kind": "Official guide",
    "detail": "JavaScript me type suraksha jodo — bade project me galti pehle pakdo.",
    "url": "https://www.typescriptlang.org/docs/handbook/intro.html"
},
{
    "topic": "TypeScript",
    "title": "TypeScript Playground",
    "kind": "Practice",
    "detail": "Browser me TypeScript likho, type error turant dekho.",
    "url": "https://www.typescriptlang.org/play"
},
{
    "topic": "SQL Advanced",
    "title": "PostgreSQL official tutorial",
    "kind": "Official guide",
    "detail": "Join, index, transaction, window function — data kaam ke liye advanced SQL.",
    "url": "https://www.postgresql.org/docs/current/tutorial.html"
},
{
    "topic": "SQL Advanced",
    "title": "SQLBolt practice",
    "kind": "Practice",
    "detail": "Chhote sawalon se SQL query likhne ki practice karo.",
    "url": "https://sqlbolt.com/"
},
{
    "topic": "Vibe Coding",
    "title": "Vibe Coding video lessons",
    "kind": "Video search",
    "detail": "AI ke saath code karne ke video dekho, phir apne code par jaanch karke lagao.",
    "url": "https://www.youtube.com/results?search_query=vibe+coding+AI+pair+programming+tutorial"
},
{
    "topic": "Rust",
    "title": "Rust beginner course videos",
    "kind": "Video search",
    "detail": "Rust ke project-led video lessons chuno.",
    "url": "https://www.youtube.com/results?search_query=Rust+beginner+course+freeCodeCamp"
},
{
    "topic": "Go",
    "title": "Go beginner course videos",
    "kind": "Video search",
    "detail": "Go backend project video lessons chuno.",
    "url": "https://www.youtube.com/results?search_query=Go+Golang+beginner+course+freeCodeCamp"
},
{
    "topic": "Kotlin",
    "title": "Kotlin beginner course videos",
    "kind": "Video search",
    "detail": "Kotlin Android video lessons chuno.",
    "url": "https://www.youtube.com/results?search_query=Kotlin+beginner+course+Android+freeCodeCamp"
},
{
    "topic": "TypeScript",
    "title": "TypeScript beginner course videos",
    "kind": "Video search",
    "detail": "TypeScript project video lessons chuno.",
    "url": "https://www.youtube.com/results?search_query=TypeScript+beginner+course+freeCodeCamp"
},
{
    "topic": "SQL Advanced",
    "title": "SQL advanced video lessons",
    "kind": "Video search",
    "detail": "Window function, index aur query tuning ke video dekho.",
    "url": "https://www.youtube.com/results?search_query=advanced+SQL+window+functions+index+tutorial"
},
{
    "topic": "ML",
    "title": "Machine Learning official guide",
    "kind": "Official guide",
    "detail": "Google ka ML crash course — model, training, evaluation saaf shabdo me.",
    "url": "https://developers.google.com/machine-learning/crash-course"
},
{
    "topic": "ML",
    "title": "Machine Learning video lessons",
    "kind": "Video search",
    "detail": "ML ke beginner se advanced video lessons chuno.",
    "url": "https://www.youtube.com/results?search_query=machine+learning+course+freeCodeCamp"
},
{
    "topic": "ML",
    "title": "ML practice notebooks",
    "kind": "Practice",
    "detail": "Kaggle par chhote dataset se model banana practice karo.",
    "url": "https://www.kaggle.com/learn"
},
{
    "topic": "Data Science",
    "title": "Data Science official guide",
    "kind": "Official guide",
    "detail": "Pandas official guide — data saaf karna, groupby, merge seekho.",
    "url": "https://pandas.pydata.org/docs/user_guide/index.html"
},
{
    "topic": "Data Science",
    "title": "Data Science video lessons",
    "kind": "Video search",
    "detail": "Python data analysis ke video lessons chuno.",
    "url": "https://www.youtube.com/results?search_query=data+science+python+pandas+course+freeCodeCamp"
},
{
    "topic": "Data Science",
    "title": "Data Science practice",
    "kind": "Practice",
    "detail": "Kaggle Learn par pandas aur data visualization practice karo.",
    "url": "https://www.kaggle.com/learn/pandas"
},
{
    "topic": "DSA",
    "title": "DSA official guide",
    "kind": "Official guide",
    "detail": "Data structures aur algorithms ki neev — array, tree, graph, sorting.",
    "url": "https://www.geeksforgeeks.org/data-structures/"
},
{
    "topic": "DSA",
    "title": "DSA video lessons",
    "kind": "Video search",
    "detail": "DSA topic-wise video lessons chuno, phir khud solve karo.",
    "url": "https://www.youtube.com/results?search_query=data+structures+algorithms+course+freeCodeCamp"
},
{
    "topic": "DSA",
    "title": "DSA practice problems",
    "kind": "Practice",
    "detail": "LeetCode par topic-wise problem solve karo, DhiTekhne DSA section me progress rakho.",
    "url": "https://leetcode.com/problemset/"
}
  ],
  "creators": [
    {
      "name": "freeCodeCamp",
      "focus": "Long-form courses and practical coding projects.",
      "url": "https://www.youtube.com/@freecodecamp"
    },
    {
      "name": "CS50",
      "focus": "Computer science foundations and guided problem solving.",
      "url": "https://www.youtube.com/@cs50"
    },
    {
      "name": "The Net Ninja",
      "focus": "Focused web development tutorials and project series.",
      "url": "https://www.youtube.com/@NetNinja"
    }
  ],
  "dsaTopics": [
    {
      "topic": "Arrays & hashing",
      "items": [
        [
          "Two Sum",
          "two-sum"
        ],
        [
          "Contains Duplicate",
          "contains-duplicate"
        ],
        [
          "Valid Anagram",
          "valid-anagram"
        ],
        [
          "Group Anagrams",
          "group-anagrams"
        ],
        [
          "Top K Frequent Elements",
          "top-k-frequent-elements"
        ],
        [
          "Product of Array Except Self",
          "product-of-array-except-self"
        ],
        [
          "Valid Sudoku",
          "valid-sudoku"
        ],
        [
          "Longest Consecutive Sequence",
          "longest-consecutive-sequence"
        ],
        [
          "Majority Element",
          "majority-element"
        ],
        [
          "Move Zeroes",
          "move-zeroes"
        ],
        [
          "Best Time to Buy and Sell Stock",
          "best-time-to-buy-and-sell-stock"
        ],
        [
          "Maximum Subarray",
          "maximum-subarray"
        ]
      ]
    },
    {
      "topic": "Two pointers",
      "items": [
        [
          "Valid Palindrome",
          "valid-palindrome"
        ],
        [
          "Two Sum II — Input Array Is Sorted",
          "two-sum-ii-input-array-is-sorted"
        ],
        [
          "3Sum",
          "3sum"
        ],
        [
          "Container With Most Water",
          "container-with-most-water"
        ],
        [
          "Trapping Rain Water",
          "trapping-rain-water"
        ],
        [
          "Remove Duplicates from Sorted Array",
          "remove-duplicates-from-sorted-array"
        ],
        [
          "Sort Colors",
          "sort-colors"
        ],
        [
          "Merge Sorted Array",
          "merge-sorted-array"
        ]
      ]
    },
    {
      "topic": "Sliding window",
      "items": [
        [
          "Longest Substring Without Repeating Characters",
          "longest-substring-without-repeating-characters"
        ],
        [
          "Longest Repeating Character Replacement",
          "longest-repeating-character-replacement"
        ],
        [
          "Permutation in String",
          "permutation-in-string"
        ],
        [
          "Minimum Window Substring",
          "minimum-window-substring"
        ],
        [
          "Sliding Window Maximum",
          "sliding-window-maximum"
        ],
        [
          "Find All Anagrams in a String",
          "find-all-anagrams-in-a-string"
        ]
      ]
    },
    {
      "topic": "Stack",
      "items": [
        [
          "Valid Parentheses",
          "valid-parentheses"
        ],
        [
          "Min Stack",
          "min-stack"
        ],
        [
          "Evaluate Reverse Polish Notation",
          "evaluate-reverse-polish-notation"
        ],
        [
          "Generate Parentheses",
          "generate-parentheses"
        ],
        [
          "Daily Temperatures",
          "daily-temperatures"
        ],
        [
          "Car Fleet",
          "car-fleet"
        ],
        [
          "Largest Rectangle in Histogram",
          "largest-rectangle-in-histogram"
        ]
      ]
    },
    {
      "topic": "Binary search",
      "items": [
        [
          "Binary Search",
          "binary-search"
        ],
        [
          "Search a 2D Matrix",
          "search-a-2d-matrix"
        ],
        [
          "Koko Eating Bananas",
          "koko-eating-bananas"
        ],
        [
          "Find Minimum in Rotated Sorted Array",
          "find-minimum-in-rotated-sorted-array"
        ],
        [
          "Search in Rotated Sorted Array",
          "search-in-rotated-sorted-array"
        ]
      ]
    },
    {
      "topic": "Linked lists",
      "items": [
        [
          "Reverse Linked List",
          "reverse-linked-list"
        ],
        [
          "Linked List Cycle",
          "linked-list-cycle"
        ],
        [
          "Merge Two Sorted Lists",
          "merge-two-sorted-lists"
        ],
        [
          "Remove Nth Node From End of List",
          "remove-nth-node-from-end-of-list"
        ],
        [
          "Reorder List",
          "reorder-list"
        ],
        [
          "Add Two Numbers",
          "add-two-numbers"
        ],
        [
          "Copy List with Random Pointer",
          "copy-list-with-random-pointer"
        ]
      ]
    },
    {
      "topic": "Trees",
      "items": [
        [
          "Invert Binary Tree",
          "invert-binary-tree"
        ],
        [
          "Maximum Depth of Binary Tree",
          "maximum-depth-of-binary-tree"
        ],
        [
          "Diameter of Binary Tree",
          "diameter-of-binary-tree"
        ],
        [
          "Balanced Binary Tree",
          "balanced-binary-tree"
        ],
        [
          "Same Tree",
          "same-tree"
        ],
        [
          "Subtree of Another Tree",
          "subtree-of-another-tree"
        ],
        [
          "Lowest Common Ancestor of a BST",
          "lowest-common-ancestor-of-a-binary-search-tree"
        ],
        [
          "Binary Tree Level Order Traversal",
          "binary-tree-level-order-traversal"
        ],
        [
          "Binary Tree Right Side View",
          "binary-tree-right-side-view"
        ],
        [
          "Validate Binary Search Tree",
          "validate-binary-search-tree"
        ],
        [
          "Kth Smallest Element in a BST",
          "kth-smallest-element-in-a-bst"
        ],
        [
          "Construct Binary Tree from Preorder and Inorder Traversal",
          "construct-binary-tree-from-preorder-and-inorder-traversal"
        ],
        [
          "Serialize and Deserialize Binary Tree",
          "serialize-and-deserialize-binary-tree"
        ],
        [
          "Binary Tree Maximum Path Sum",
          "binary-tree-maximum-path-sum"
        ]
      ]
    },
    {
      "topic": "Heaps",
      "items": [
        [
          "Kth Largest Element in an Array",
          "kth-largest-element-in-an-array"
        ],
        [
          "Task Scheduler",
          "task-scheduler"
        ],
        [
          "Find Median from Data Stream",
          "find-median-from-data-stream"
        ]
      ]
    },
    {
      "topic": "Backtracking & tries",
      "items": [
        [
          "Subsets",
          "subsets"
        ],
        [
          "Permutations",
          "permutations"
        ],
        [
          "Combination Sum",
          "combination-sum"
        ],
        [
          "Word Search",
          "word-search"
        ],
        [
          "Palindrome Partitioning",
          "palindrome-partitioning"
        ],
        [
          "Implement Trie (Prefix Tree)",
          "implement-trie-prefix-tree"
        ]
      ]
    },
    {
      "topic": "Graphs",
      "items": [
        [
          "Number of Islands",
          "number-of-islands"
        ],
        [
          "Max Area of Island",
          "max-area-of-island"
        ],
        [
          "Clone Graph",
          "clone-graph"
        ],
        [
          "Course Schedule",
          "course-schedule"
        ],
        [
          "Pacific Atlantic Water Flow",
          "pacific-atlantic-water-flow"
        ],
        [
          "Redundant Connection",
          "redundant-connection"
        ],
        [
          "Word Ladder",
          "word-ladder"
        ]
      ]
    },
    {
      "topic": "Dynamic programming",
      "items": [
        [
          "Climbing Stairs",
          "climbing-stairs"
        ],
        [
          "House Robber",
          "house-robber"
        ],
        [
          "Coin Change",
          "coin-change"
        ],
        [
          "Longest Increasing Subsequence",
          "longest-increasing-subsequence"
        ],
        [
          "Unique Paths",
          "unique-paths"
        ],
        [
          "Decode Ways",
          "decode-ways"
        ],
        [
          "Word Break",
          "word-break"
        ],
        [
          "Combination Sum IV",
          "combination-sum-iv"
        ],
        [
          "Longest Common Subsequence",
          "longest-common-subsequence"
        ],
        [
          "Edit Distance",
          "edit-distance"
        ]
      ]
    },
    {
      "topic": "Greedy & intervals",
      "items": [
        [
          "Jump Game",
          "jump-game"
        ],
        [
          "Jump Game II",
          "jump-game-ii"
        ],
        [
          "Gas Station",
          "gas-station"
        ],
        [
          "Merge Intervals",
          "merge-intervals"
        ],
        [
          "Insert Interval",
          "insert-interval"
        ],
        [
          "Non-overlapping Intervals",
          "non-overlapping-intervals"
        ],
        [
          "Minimum Number of Arrows to Burst Balloons",
          "minimum-number-of-arrows-to-burst-balloons"
        ]
      ]
    },
    {
      "topic": "Bit & math",
      "items": [
        [
          "Single Number",
          "single-number"
        ],
        [
          "Number of 1 Bits",
          "number-of-1-bits"
        ],
        [
          "Counting Bits",
          "counting-bits"
        ],
        [
          "Reverse Bits",
          "reverse-bits"
        ],
        [
          "Pow(x, n)",
          "powx-n"
        ],
        [
          "Plus One",
          "plus-one"
        ],
        [
          "Sqrt(x)",
          "sqrtx"
        ],
        [
          "Power of Two",
          "power-of-two"
        ]
      ]
    }
  ],
  "pathways": {
    "computer": {
      "headline": "Software engineering",
      "summary": "Turn core programming skills into reliable software that solves a real need.",
      "totalHours": 144,
      "stages": [
        {
          "title": "Build your base",
          "focus": "Programming fundamentals, data structures and Git.",
          "proof": "Ship a small command-line tool with tests."
        },
        {
          "title": "Think in systems",
          "focus": "APIs, databases, networking and clear interfaces.",
          "proof": "Design and build a small service end to end."
        },
        {
          "title": "Practice like a team",
          "focus": "Code review, debugging, accessibility and deployment.",
          "proof": "Improve an open-source issue or collaborate on a project."
        },
        {
          "title": "Show your craft",
          "focus": "Choose a domain and make trade-offs visible.",
          "proof": "Publish a polished project with a short design note."
        }
      ]
    },
    "aiml": {
      "headline": "AI & machine learning",
      "summary": "Move from Python and data foundations to evaluated, useful ML systems.",
      "totalHours": 192,
      "stages": [
        {
          "title": "Make the foundations steady",
          "focus": "Python, algebra, probability, data handling and notebooks.",
          "proof": "Explore a dataset and explain what it can and cannot tell you."
        },
        {
          "title": "Learn classical ML",
          "focus": "Baselines, features, train/test splits and scikit-learn.",
          "proof": "Compare two models and document a sensible baseline."
        },
        {
          "title": "Build with deep learning",
          "focus": "Neural networks, embeddings and one focused PyTorch project.",
          "proof": "Train a small model and track its experiments."
        },
        {
          "title": "Evaluate for the real world",
          "focus": "Error analysis, fairness, privacy, deployment and monitoring.",
          "proof": "Publish a project card with limitations and next steps."
        }
      ]
    },
    "electrical": {
      "headline": "Electrical & embedded systems",
      "summary": "Connect circuit fundamentals to measured, dependable devices.",
      "totalHours": 168,
      "stages": [
        {
          "title": "Read the signals",
          "focus": "Circuit basics, sensors, units and safe measurement.",
          "proof": "Record a sensor signal and explain its noise."
        },
        {
          "title": "Control a small system",
          "focus": "Microcontrollers, sampling and simple feedback.",
          "proof": "Build a sensor-to-action prototype."
        },
        {
          "title": "Design for reliability",
          "focus": "Power budgets, thermal behavior and fault handling.",
          "proof": "Add a safe failure mode and test it."
        },
        {
          "title": "Document the build",
          "focus": "Schematics, firmware structure and repeatable tests.",
          "proof": "Publish a build guide with measurements."
        }
      ]
    },
    "mechanical": {
      "headline": "Mechanical engineering",
      "summary": "Use physics, design and testing to make a mechanism work beyond the sketch.",
      "totalHours": 168,
      "stages": [
        {
          "title": "Model the forces",
          "focus": "Statics, materials, free-body diagrams and units.",
          "proof": "Check a simple load case by hand and in a model."
        },
        {
          "title": "Design the part",
          "focus": "CAD, tolerances, joints and manufacturability.",
          "proof": "Create a part and explain its key constraints."
        },
        {
          "title": "Test the behavior",
          "focus": "Thermal or fluid basics, instrumentation and iteration.",
          "proof": "Compare one measured result with your prediction."
        },
        {
          "title": "Tell the engineering story",
          "focus": "Trade-offs, safety factors and clear technical communication.",
          "proof": "Share a short case study of a design revision."
        }
      ]
    },
    "civil": {
      "headline": "Civil & environmental engineering",
      "summary": "Understand site conditions, model constraints and design for people and place.",
      "totalHours": 168,
      "stages": [
        {
          "title": "Understand the site",
          "focus": "Units, loads, material behavior and local context.",
          "proof": "Map the constraints for a small site problem."
        },
        {
          "title": "Model the system",
          "focus": "Structures or water flow, assumptions and boundary conditions.",
          "proof": "Build a transparent first-pass calculation."
        },
        {
          "title": "Check impact and safety",
          "focus": "Codes, uncertainty, sustainability and failure modes.",
          "proof": "Run a sensitivity check and explain the limits."
        },
        {
          "title": "Present a practical proposal",
          "focus": "Evidence, stakeholder needs and maintainability.",
          "proof": "Create a concise proposal with a risk checklist."
        }
      ]
    }
  },
  "people": [
    {
      "id": "technology-leaders",
      "title": "Tech leaders",
      "description": "Reflections on building useful technology, learning continuously, and thinking at scale.",
      "people": [
        {
          "name": "Elon Musk",
          "label": "Technology entrepreneur",
          "thought": "Start with the constraint you can measure, test a small change, and let real results guide the next step."
        },
        {
          "name": "Sundar Pichai",
          "label": "Technology leader",
          "thought": "Stay curious about everyday tools; thoughtful improvements can help people at enormous scale."
        },
        {
          "name": "Bill Gates",
          "label": "Technology founder and philanthropist",
          "thought": "Keep learning beyond your current specialty, and make room for long-term research alongside delivery."
        }
      ]
    },
    {
      "id": "innovators-and-visionaries",
      "title": "Innovators & visionaries",
      "description": "Different eras and disciplines, with a practical lesson to carry into your own work.",
      "people": [
        {
          "name": "Albert Einstein",
          "label": "Physicist",
          "thought": "Ask clear questions and make your assumptions visible; a simple model is easier to test and improve."
        },
        {
          "name": "Thomas Edison",
          "label": "Inventor and entrepreneur",
          "thought": "Treat experiments as a way to gather evidence, including when the first approach does not work."
        },
        {
          "name": "Aryabhata",
          "label": "Mathematician and astronomer",
          "thought": "Look for patterns, reason carefully, and explain methods so knowledge can travel beyond one person."
        },
        {
          "name": "A. P. J. Abdul Kalam",
          "label": "Aerospace scientist and public servant",
          "thought": "Pair imagination with disciplined practice and direct your skills toward work that benefits people."
        },
        {
          "name": "Swami Vivekananda",
          "label": "Teacher and philosopher",
          "thought": "Bring focus and purpose to the work in front of you, then keep showing up with care."
        },
        {
          "name": "J. R. D. Tata",
          "label": "Aviation and industry pioneer",
          "thought": "Hold high standards while remembering the people affected by the systems you build."
        },
        {
          "name": "Ratan Tata",
          "label": "Business leader and philanthropist",
          "thought": "Let trust, humility, and responsibility shape how an organization grows."
        },
        {
          "name": "Jamsetji Tata",
          "label": "Industrialist and institution builder",
          "thought": "Think beyond the next transaction; durable institutions can create value for generations."
        },
        {
          "name": "Dhirubhai Ambani",
          "label": "Entrepreneur",
          "thought": "Look for ways to make useful services accessible, while testing whether the economics can last."
        }
      ]
    }
  ],
  "plans": [
    {
      "id": "free",
      "name": "Free",
      "price": "₹0",
      "cadence": "always",
      "intro": "Core learning, hamesha free.",
      "features": [
        "Field Lab — saare engineering problems, poori detail ke saath",
        "100 DSA starter problems + local progress",
        "Career Pathway builder",
        "Refreshment — Legend cards, Mind Chill, playlist",
        "Wanda AI helper"
      ],
      "detail": "Seekhne ki har core cheez free hai. Account ki bhi zaroorat nahi — progress is browser me save hota hai, JSON export se dusre device tak ja sakta hai."
    },
    {
      "id": "premium",
      "name": "Premium",
      "price": "₹199",
      "cadence": " / month",
      "intro": "Plan, measure, aur saboot banao.",
      "badge": "Most useful next step",
      "features": [
        "Everything in Free",
        "Weekly practice planner (plan banao + download)",
        "DSA topic analytics (tumhare local progress se)",
        "Progress certificate (printable) — pehle profile share karo, naam/progress certificate par aayega",
        "Offline pack (progress + plan file download)"
      ],
      "detail": "Premium tools neeche isi page par chalte hain. Core learning free hai; Premium ₹199/month hai. Payment manual UPI se hota hai: sign in karke Plans section ke UPI button se bhugtan karo, phir transaction / UTR ID jama karo — 72 ghante ka provisional access account par turant shuru hoga (web + app). Owner bhugtan verify karke approve karega to poore 30 din usi account par sakriya ho jayenge. Naye grahak ko activation code nahi chahiye."
    },
    {
      "id": "pro",
      "name": "Pro",
      "price": "₹499",
      "cadence": " / month",
      "intro": "Gehri engineering soch ke liye.",
      "features": [
        "Everything in Premium",
        "Field Lab deep playbooks (har problem ki gehri parat)",
        "Advanced evaluation checklist (download ke saath)",
        "Portfolio write-up ki roop-rekha har playbook me"
      ],
      "detail": "Pro me Field Lab ke har problem ka deep playbook aur advanced evaluation checklist milta hai — assumptions, baseline, metrics, failure modes aur portfolio kahani. Pro ₹499/month hai aur activation Premium jaisa hi hai: sign in, manual UPI, transaction / UTR ID jama karte hi 72 ghante ka provisional access account par (web + app), owner ke verify karke approve karne par poore 30 din usi account par. Naye grahak ko activation code nahi chahiye."
    }
  ]
};

      var $ = function (sel, root) { return (root || document).querySelector(sel); };
      var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

      function esc(value) {
        return String(value == null ? "" : value)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;")
          .replace(/'/g, "&#39;");
      }

      function arrow() { return '<span aria-hidden="true">↗</span>'; }

      /* ---------------- Field lab ---------------- */
      var fieldMap = {};
      DATA.fields.forEach(function (f) { fieldMap[f.id] = f; });

      var fieldState = { filter: DATA.fields[0].id, open: {} };
      fieldState.open[DATA.fieldProblems[0].id] = true;

      function fieldIndex() {
        for (var i = 0; i < DATA.fields.length; i++) {
          if (DATA.fields[i].id === fieldState.filter) return i;
        }
        return 0;
      }

      function renderFieldFilters() {
        var html = "";
        DATA.fields.forEach(function (f) {
          html += '<button type="button" class="filter-btn" data-field="' + esc(f.id) + '" aria-pressed="' + (fieldState.filter === f.id) + '">' + esc(f.label) + '</button>';
        });
        $("#field-filters").innerHTML = html;
        renderFieldSlideNav();
      }

      function renderFieldSlideNav() {
        var idx = fieldIndex();
        var current = DATA.fields[idx];
        var dots = DATA.fields.map(function (f, i) {
          return '<button type="button" class="slide-dot" data-field-dot="' + esc(f.id) + '" aria-current="' + (i === idx) + '" aria-label="' + esc(f.label) + '"></button>';
        }).join("");
        $("#field-slide-nav").innerHTML =
          '<button type="button" class="slide-btn" data-field-step="-1"' + (idx === 0 ? " disabled" : "") + '>← Peeche</button>' +
          '<div class="field-slide-mid"><span class="field-slide-label">' + esc(current.label) + " · " + (idx + 1) + " / " + DATA.fields.length + '</span>' +
          '<span class="slide-dots">' + dots + "</span></div>" +
          '<button type="button" class="slide-btn" data-field-step="1"' + (idx === DATA.fields.length - 1 ? " disabled" : "") + '>Aage →</button>';
      }

      function showField(id) {
        if (!fieldMap[id]) return;
        fieldState.filter = id;
        renderFieldFilters();
        renderFieldGrid();
        var grid = $("#field-grid");
        grid.classList.remove("field-slide-in");
        void grid.offsetWidth;
        grid.classList.add("field-slide-in");
      }

      function renderFieldGrid() {
        var problems = DATA.fieldProblems.filter(function (p) {
          return p.field === fieldState.filter;
        });
        $("#field-grid").innerHTML = problems.map(function (p) {
          var f = fieldMap[p.field] || { label: p.field, icon: "" };
          var isOpen = !!fieldState.open[p.id];
          var steps = p.approach.map(function (step, i) {
            return '<li><span class="step-dot" aria-hidden="true">' + (i + 1) + '</span><span>' + esc(step) + '</span></li>';
          }).join("");
          var links = p.resources.map(function (r) {
            return '<a class="resource-chip" href="' + esc(r.url) + '" target="_blank" rel="noopener noreferrer">' + esc(r.name) + ' ' + arrow() + '</a>';
          }).join("");
          var datasetLinks = (p.datasets || []).map(function (d) {
            return '<a class="resource-chip" href="' + esc(d.url) + '" target="_blank" rel="noopener noreferrer">' + esc(d.name) + ' ' + arrow() + '</a>';
          }).join("");
          var detail = '<div class="detail-grid">' +
            '<p><strong>Difficulty:</strong> ' + esc(p.difficulty) + '</p>' +
            '<p><strong>Prerequisites:</strong> ' + esc(p.prerequisites || "") + '</p>' +
            '<p><strong>Datasets (legal, public sources):</strong></p><div class="resource-links">' + datasetLinks + '</div>' +
            '<p><strong>Tools:</strong> ' + esc(p.tools || "") + '</p>' +
            '<p><strong>Expected output:</strong> ' + esc(p.expectedOutput || "") + '</p>' +
            '<p><strong>Evaluation criteria:</strong> ' + esc(p.evaluation || "") + '</p>' +
          '</div>';
          var fieldScenes = {
            computer: ["💻", "🖥️", "⌨️"],
            aiml: ["🤖", "🧠", "📊"],
            electrical: ["⚡", "🔌", "💡"],
            mechanical: ["⚙️", "🏭", "🔧"],
            civil: ["🏗️", "🌉", "🧱"]
          };
          var scene = (fieldScenes[p.field] || ["🛠️", "🔬", "🌱"]).map(function (e) { return '<span>' + e + '</span>'; }).join("");
          return '<article class="problem-card">' +
            '<div class="problem-top">' +
              '<span class="field-tag"><span class="glyph" aria-hidden="true">' + esc(f.icon) + '</span>' + esc(f.label) + '</span>' +
              '<span class="difficulty">' + esc(p.difficulty) + '</span>' +
            '</div>' +
            '<h3>' + esc(p.title) + '</h3>' +
            '<p class="situation">' + esc(p.situation) + '</p>' +
            '<span class="impact">' + esc(p.impact) + '</span>' +
            '<div class="card-decor" aria-hidden="true">' + scene + '</div>' +
            '<button type="button" class="link-btn" data-toggle="' + esc(p.id) + '" aria-expanded="' + isOpen + '">' +
              (isOpen ? 'Hide full detail' : 'Unpack: approach, datasets, evaluation') + ' <span aria-hidden="true">' + (isOpen ? '↑' : '↓') + '</span>' +
            '</button>' +
            '<div class="approach' + (isOpen ? ' open' : '') + '" id="approach-' + esc(p.id) + '">' +
              '<p class="approach-title">A useful first pass</p>' +
              '<ol>' + steps + '</ol>' +
              detail +
              '<div class="resource-links">' + links + '</div>' +
            '</div>' +
          '</article>';
        }).join("");
      }

      $("#field-filters").addEventListener("click", function (e) {
        var btn = e.target.closest("button[data-field]");
        if (!btn) return;
        showField(btn.getAttribute("data-field"));
      });

      $("#field-slide-nav").addEventListener("click", function (e) {
        var dot = e.target.closest("button[data-field-dot]");
        if (dot) { showField(dot.getAttribute("data-field-dot")); return; }
        var step = e.target.closest("button[data-field-step]");
        if (!step || step.disabled) return;
        var next = fieldIndex() + parseInt(step.getAttribute("data-field-step"), 10);
        if (next >= 0 && next < DATA.fields.length) showField(DATA.fields[next].id);
      });

      $("#field-grid").addEventListener("click", function (e) {
        var btn = e.target.closest("button[data-toggle]");
        if (!btn) return;
        var id = btn.getAttribute("data-toggle");
        fieldState.open[id] = !fieldState.open[id];
        renderFieldGrid();
      });

      /* ---------------- Coding lab ---------------- */
      var codingState = { topic: "All" };

      function renderCodingFilters() {
        var html = DATA.codingTopics.map(function (topic) {
          return '<button type="button" class="filter-btn" data-coding-topic="' + esc(topic) + '" aria-pressed="' + (codingState.topic === topic) + '">' + esc(topic) + '</button>';
        }).join("");
        $("#coding-filters").innerHTML = html;
      }

      function renderCodingGrid() {
        var items = DATA.codingResources.filter(function (r) {
          return codingState.topic === "All" || r.topic === codingState.topic;
        });
        $("#coding-grid").innerHTML = items.map(function (r) {
          return '<article class="resource-card">' +
            '<div class="resource-top">' +
              '<span class="kind-tag">' + esc(r.kind) + '</span>' +
              '<span class="topic-tag">' + esc(r.topic) + '</span>' +
            '</div>' +
            '<h3>' + esc(r.title) + '</h3>' +
            '<p>' + esc(r.detail) + '</p>' +
            '<a class="open-link" href="' + esc(r.url) + '" target="_blank" rel="noopener noreferrer">Open resource ' + arrow() + '</a>' +
          '</article>';
        }).join("");
      }

      function renderCreators() {
        $("#creator-grid").innerHTML = DATA.creators.map(function (c) {
          return '<article class="creator-card">' +
            '<strong>' + esc(c.name) + '</strong>' +
            '<p>' + esc(c.focus) + '</p>' +
            '<a href="' + esc(c.url) + '" target="_blank" rel="noopener noreferrer">Open YouTube channel ' + arrow() + '</a>' +
          '</article>';
        }).join("");
      }

      $("#coding-filters").addEventListener("click", function (e) {
        var btn = e.target.closest("button[data-coding-topic]");
        if (!btn) return;
        codingState.topic = btn.getAttribute("data-coding-topic");
        renderCodingFilters();
        renderCodingGrid();
      });

      /* ---------------- DSA practice ---------------- */
      var STORAGE_KEY = "dataforge.dsa.progress.v1";
      var PAGE_SIZE = 20;
      var dsaProblems = DATA.dsaTopics.flatMap(function (group) {
        return group.items.map(function (item) {
          return { id: item[1], title: item[0], topic: group.topic, url: "https://leetcode.com/problems/" + item[1] + "/" };
        });
      });
      var dsaValidIds = {};
      dsaProblems.forEach(function (p) { dsaValidIds[p.id] = true; });

      function loadSolved() {
        var set = {};
        try {
          var raw = window.localStorage.getItem(STORAGE_KEY);
          if (raw) {
            JSON.parse(raw).forEach(function (id) { if (dsaValidIds[id]) set[id] = true; });
          }
        } catch (err) { /* storage unavailable: progress stays in memory */ }
        return set;
      }

      function saveSolved() {
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Object.keys(dsaState.solved)));
        } catch (err) { /* ignore */ }
      }

      var dsaState = {
        search: "",
        topic: "All topics",
        status: "all",
        page: 0,
        solved: loadSolved()
      };

      function fillDsaTopics() {
        var topics = ["All topics"].concat(DATA.dsaTopics.map(function (g) { return g.topic; }));
        $("#dsa-topic").innerHTML = topics.map(function (t) { return '<option value="' + esc(t) + '">' + esc(t) + '</option>'; }).join("");
      }

      function filteredDsa() {
        var q = dsaState.search.trim().toLowerCase();
        return dsaProblems.filter(function (p) {
          var status = dsaState.solved[p.id] ? "solved" : "unsolved";
          var matchesText = !q || (p.title + " " + p.topic).toLowerCase().indexOf(q) !== -1;
          var matchesTopic = dsaState.topic === "All topics" || p.topic === dsaState.topic;
          var matchesStatus = dsaState.status === "all" || dsaState.status === status;
          return matchesText && matchesTopic && matchesStatus;
        });
      }

      function renderDsa() {
        var total = dsaProblems.length;
        var solvedCount = Object.keys(dsaState.solved).length;
        var remaining = total - solvedCount;
        var pct = total ? Math.round((solvedCount / total) * 100) : 0;

        $("#dsa-solved").textContent = solvedCount;
        $("#dsa-total").textContent = total;
        $("#dsa-remaining").textContent = remaining;
        $("#dsa-curated").textContent = total;
        $("#dsa-progress-fill").style.width = pct + "%";
        $("#dsa-progress").setAttribute("aria-valuenow", String(solvedCount));
        $("#dsa-progress").setAttribute("aria-valuemax", String(total));
        $("#dsa-reset").hidden = solvedCount === 0;

        var items = filteredDsa();
        var pages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
        if (dsaState.page > pages - 1) dsaState.page = pages - 1;
        if (dsaState.page < 0) dsaState.page = 0;
        var start = dsaState.page * PAGE_SIZE;
        var pageItems = items.slice(start, start + PAGE_SIZE);

        if (items.length === 0) {
          $("#dsa-showing").textContent = "No problems match your filters";
          $("#dsa-list").innerHTML = '<div class="empty-state">No problems match your search or filters. Try clearing the search or choosing “All topics”.</div>';
        } else {
          var first = start + 1;
          var last = Math.min(start + PAGE_SIZE, items.length);
          $("#dsa-showing").textContent = "Showing " + first + "–" + last + " of " + items.length;
          $("#dsa-list").innerHTML = pageItems.map(function (p) {
            var isSolved = !!dsaState.solved[p.id];
            return '<div class="dsa-item' + (isSolved ? ' solved' : '') + '">' +
              '<div class="dsa-left">' +
                '<span class="topic-tag">' + esc(p.topic) + '</span>' +
                '<span class="dsa-title">' + esc(p.title) + '</span>' +
                '<a class="dsa-link" href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer">Open practice problem ' + arrow() + '</a>' +
              '</div>' +
              '<div class="dsa-actions">' +
                '<button type="button" class="status-btn solved-btn" data-mark="' + esc(p.id) + '" data-value="solved" aria-pressed="' + isSolved + '">Solved</button>' +
                '<button type="button" class="status-btn unsolved-btn" data-mark="' + esc(p.id) + '" data-value="unsolved" aria-pressed="' + (!isSolved) + '">Not solved</button>' +
              '</div>' +
            '</div>';
          }).join("");
        }

        if (window.__dfPremiumReady && typeof renderAnalytics === "function") renderAnalytics();
        $("#dsa-pageinfo").textContent = (dsaState.page + 1) + " / " + pages;
        $("#dsa-prev").disabled = dsaState.page === 0;
        $("#dsa-next").disabled = dsaState.page >= pages - 1;
      }

      $("#dsa-search").addEventListener("input", function (e) {
        dsaState.search = e.target.value;
        dsaState.page = 0;
        renderDsa();
      });
      $("#dsa-topic").addEventListener("change", function (e) {
        dsaState.topic = e.target.value;
        dsaState.page = 0;
        renderDsa();
      });
      $("#dsa-status").addEventListener("change", function (e) {
        dsaState.status = e.target.value;
        dsaState.page = 0;
        renderDsa();
      });
      $("#dsa-list").addEventListener("click", function (e) {
        var btn = e.target.closest("button[data-mark]");
        if (!btn) return;
        var id = btn.getAttribute("data-mark");
        if (btn.getAttribute("data-value") === "solved") dsaState.solved[id] = true;
        else delete dsaState.solved[id];
        saveSolved();
        renderDsa();
      });
      $("#dsa-prev").addEventListener("click", function () {
        if (dsaState.page > 0) { dsaState.page -= 1; renderDsa(); }
      });
      $("#dsa-next").addEventListener("click", function () {
        var pages = Math.max(1, Math.ceil(filteredDsa().length / PAGE_SIZE));
        if (dsaState.page < pages - 1) { dsaState.page += 1; renderDsa(); }
      });
      $("#dsa-reset").addEventListener("click", function () {
        dsaState.solved = {};
        saveSolved();
        dsaState.page = 0;
        renderDsa();
      });

      /* ---------------- Pathfinder ---------------- */
      var pathState = { field: "aiml", exp: "starting", hours: 6, knowledge: "none" };

      function fillPathFields() {
        $("#path-field").innerHTML = DATA.fields.map(function (f) {
          return '<option value="' + esc(f.id) + '">' + esc(f.label) + '</option>';
        }).join("");
      }

      function renderPathfinder() {
        var path = DATA.pathways[pathState.field];
        var expMult = pathState.exp === "working" ? 0.78 : pathState.exp === "some" ? 0.9 : 1;
        var weeks = Math.ceil((path.totalHours * expMult) / pathState.hours);
        var fieldLabel = fieldMap[pathState.field] ? fieldMap[pathState.field].label : path.headline;

        $("#hours-value").textContent = pathState.hours;
        $("#hours-echo").textContent = pathState.hours;
        $("#weeks-estimate").textContent = weeks;

        $("#path-headline").textContent = path.headline;
        $("#path-summary").textContent = path.summary;
        $("#path-field-label").textContent = fieldLabel;

        var knowledgeIdx = { none: 0, basics: 1, projects: 2, experienced: 3 }[pathState.knowledge] || 0;
        var nextStage = path.stages[Math.min(knowledgeIdx, path.stages.length - 1)];
        var knowledgeLabel = {
          none: "tum bilkul shuruaat par ho",
          basics: "tumhare basics shuru ho chuke hain",
          projects: "tum chhote projects bana chuke ho",
          experienced: "tumhe internship/job ka anubhav hai"
        }[pathState.knowledge];
        $("#path-recommend").innerHTML = "<strong>Next skill recommendation:</strong> Kyunki " + esc(knowledgeLabel) +
          ", " + esc(path.headline) + " me tumhara agla kadam hai — <strong>" + esc(nextStage.title) + "</strong>: " + esc(nextStage.focus) +
          " Pehla practical project: " + esc(nextStage.proof);

        $("#path-stages").innerHTML = path.stages.map(function (stage, i) {
          var isNext = i === Math.min(knowledgeIdx, path.stages.length - 1);
          return '<li class="milestone">' +
            '<span class="ms-num" aria-hidden="true">0' + (i + 1) + '</span>' +
            '<div class="ms-body">' +
              '<div class="ms-title-row"><strong>' + esc(stage.title) + (isNext ? ' ← tumhara agla kadam' : '') + '</strong><span>Milestone 0' + (i + 1) + '</span></div>' +
              '<p class="ms-focus">' + esc(stage.focus) + '</p>' +
              '<p class="ms-proof"><strong>Practical project:</strong> ' + esc(stage.proof) + '</p>' +
              '<p class="ms-proof"><strong>Assessment (khud ko jaancho):</strong> Bina dekhe kisi dost ko samjha sakte ho ki ' + esc(stage.focus.charAt(0).toLowerCase() + stage.focus.slice(1)) + ' Aur project ke 3 sabse mushkil faisle likh sakte ho? Haan to milestone pakka.</p>' +
              '<p class="ms-proof"><strong>Portfolio output:</strong> Project ka link/code + 5-6 line ka note: samasya kya thi, kya banaya, kya measure kiya, kya seekha. Yahi note interview me tumhari kahani banega.</p>' +
            '</div>' +
          '</li>';
        }).join("");

        var problem = DATA.fieldProblems.find(function (p) { return p.field === pathState.field; });
        var resources = problem ? problem.resources : [];
        $("#path-resource-links").innerHTML = resources.map(function (r) {
          return '<a class="resource-chip" href="' + esc(r.url) + '" target="_blank" rel="noopener noreferrer">' + esc(r.name) + ' ' + arrow() + '</a>';
        }).join("");
      }

      $("#path-field").addEventListener("change", function (e) {
        pathState.field = e.target.value;
        renderPathfinder();
      });
      $("#path-experience").addEventListener("change", function (e) {
        pathState.exp = e.target.value;
        renderPathfinder();
      });
      $("#path-knowledge").addEventListener("change", function (e) {
        pathState.knowledge = e.target.value;
        renderPathfinder();
      });
      $("#study-hours").addEventListener("input", function (e) {
        pathState.hours = Number(e.target.value);
        renderPathfinder();
      });

      /* ---------------- People & perspective ---------------- */
      var peopleState = { category: 0 };

      function renderPeopleTabs() {
        $("#people-tabs").innerHTML = DATA.people.map(function (group, i) {
          return '<button type="button" class="tab-btn" role="tab" id="people-tab-' + i + '" aria-selected="' + (peopleState.category === i) + '" aria-controls="people-grid" data-people-tab="' + i + '">' + esc(group.title) + '</button>';
        }).join("");
      }

      function renderPeople() {
        var group = DATA.people[peopleState.category] || DATA.people[0];
        $("#people-desc").textContent = group.description;
        $$("#people-tabs [role=tab]").forEach(function (tab) {
          tab.setAttribute("aria-selected", String(Number(tab.getAttribute("data-people-tab")) === peopleState.category));
        });
        $("#people-grid").setAttribute("aria-labelledby", "people-tab-" + peopleState.category);
        $("#people-grid").innerHTML = group.people.map(function (person) {
          return '<article class="person-card">' +
            '<h3 class="person-name">' + esc(person.name) + '</h3>' +
            '<p class="person-label">' + esc(person.label) + '</p>' +
            '<p class="person-thought"><strong>Reflection:</strong> ' + esc(person.thought) + '</p>' +
          '</article>';
        }).join("");
      }

      $("#people-tabs").addEventListener("click", function (e) {
        var btn = e.target.closest("button[data-people-tab]");
        if (!btn) return;
        peopleState.category = Number(btn.getAttribute("data-people-tab"));
        renderPeople();
      });

      /* ---------------- Startup opportunity research (offline starter) ---------------- */
      $("#startup-form").addEventListener("submit", function (e) {
        e.preventDefault();
        var input = $("#startup-focus");
        var focus = input.value.trim();
        var errorEl = $("#startup-error");
        var output = $("#startup-output");

        if (focus.length < 2 || focus.length > 80) {
          errorEl.hidden = false;
          errorEl.textContent = focus.length < 2
            ? "Enter a market or customer focus using at least 2 characters."
            : "Keep the market or customer focus under 80 characters.";
          input.setAttribute("aria-invalid", "true");
          output.classList.remove("show");
          output.innerHTML = "";
          return;
        }
        errorEl.hidden = true;
        input.removeAttribute("aria-invalid");

        var q = encodeURIComponent(focus);
        output.innerHTML =
          '<h3>Structured starter brief: ' + esc(focus) + '</h3>' +
          '<p class="offline-note">Ye ek structured starter brief hai, live scan nahi — is page ke paas koi search backend nahi hai. Neeche ke source links (news, papers, trends) se taaza tathya khud jaancho, phir brief ko apne saboot se bharo.</p>' +
          '<div class="research-grid">' +
            '<div class="research-block"><h4>Frame the customer</h4><ul>' +
              '<li>Who feels this problem most often, and what do they do today?</li>' +
              '<li>What does the problem cost them in time, money or risk?</li>' +
              '<li>Which constraints (budget, trust, regulation, access) matter most?</li>' +
            '</ul></div>' +
            '<div class="research-block"><h4>Low-cost validation</h4><ul>' +
              '<li>Talk to 5–10 potential customers before building anything.</li>' +
              '<li>Test one clear promise with a simple landing page or waitlist.</li>' +
              '<li>Run one manual or concierge pilot and measure whether people return.</li>' +
            '</ul></div>' +
            '<div class="research-block"><h4>Check current evidence</h4>' +
              '<div class="research-links">' +
                '<a class="resource-chip" href="https://www.google.com/search?q=' + q + '" target="_blank" rel="noopener noreferrer">Web search ' + arrow() + '</a>' +
                '<a class="resource-chip" href="https://news.google.com/search?q=' + q + '" target="_blank" rel="noopener noreferrer">Recent news ' + arrow() + '</a>' +
                '<a class="resource-chip" href="https://scholar.google.com/scholar?q=' + q + '" target="_blank" rel="noopener noreferrer">Research papers ' + arrow() + '</a>' +
                '<a class="resource-chip" href="https://trends.google.com/trends/explore?q=' + q + '" target="_blank" rel="noopener noreferrer">Search trends ' + arrow() + '</a>' +
              '</div>' +
            '</div>' +
          '</div>';
        output.classList.add("show");
      });

      /* ---------------- Plans ---------------- */
      var planState = { selected: "premium" };
      /* Demo-video coupon DEMOVIDEO: Premium 199-50=149, Pro 499-100=399.
         Asal chhoot hai — UPI rakam sach me kam hoti hai, aur request me
         coupon likha jata hai taaki owner kam rakam dekh kar galat na samjhe.
         Galat code par keemat nahi badalti. App me bhi wahi code hai. */
      var couponApplied = false;
      function premiumAmount() { return couponApplied ? 149 : 199; }
      function proAmount() { return couponApplied ? 399 : 499; }
      function planPriceText(plan) {
        if (plan.id === "premium") return "₹" + premiumAmount();
        if (plan.id === "pro") return "₹" + proAmount();
        return plan.price;
      }

      function renderPlans() {
        $("#plans-grid").innerHTML = DATA.plans.map(function (plan) {
          var selected = planState.selected === plan.id;
          return '<article class="plan-card' + (plan.id === "premium" ? ' featured' : '') + '">' +
            (plan.badge ? '<span class="plan-badge">' + esc(plan.badge) + '</span>' : '') +
            '<p class="plan-name">' + esc(plan.name) + '</p>' +
            '<p class="plan-price">' + esc(planPriceText(plan)) + ' <small>' + esc(plan.cadence) + '</small></p>' +
            '<p class="plan-intro">' + esc(plan.intro) + '</p>' +
            '<ul class="plan-features">' + plan.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join("") + '</ul>' +
            (plan.id === "premium" ? '<button type="button" class="btn-primary plan-pay" data-checkout-plan="PREMIUM">Premium ₹' + premiumAmount() + '/month chuno</button>' : '') +
            (plan.id === "pro" ? '<button type="button" class="btn-primary plan-pay" data-checkout-plan="PRO">Pro ₹' + proAmount() + '/month chuno</button>' : '') +
            '<button type="button" class="plan-btn" data-plan="' + esc(plan.id) + '" aria-pressed="' + selected + '">' + (selected ? 'Viewing this plan' : 'View plan details') + '</button>' +
          '</article>';
        }).join("");

        var active = DATA.plans.find(function (p) { return p.id === planState.selected; }) || DATA.plans[0];
        var prefix = "Viewing";
        $("#plan-detail").innerHTML = '<strong>' + prefix + ' ' + esc(active.name) + ':</strong> ' + esc(active.detail);
      }

      $("#plans-grid").addEventListener("click", function (e) {
        var pay = e.target.closest("[data-checkout-plan]");
        if (pay) {
          openPaymentPage(pay.getAttribute("data-checkout-plan"));
          return;
        }
        var btn = e.target.closest("button[data-plan]");
        if (!btn) return;
        planState.selected = btn.getAttribute("data-plan");
        renderPlans();
      });


      /* ---------------- Sign-in modal + progress export/import ----------------
         Web par asal Firebase config nahi hai, isliye jhootha login nahi:
         Sign in se ye saaf panel khulta hai, download alag button hai. */
      function downloadFile(filename, text, type) {
        var blob = new Blob([text], { type: type || "application/json" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      }
      function progressPayload() {
        return {
          app: "DhiTekhne",
          type: "dsa-progress",
          version: 1,
          exportedAt: new Date().toISOString(),
          solved: Object.keys(dsaState.solved).sort()
        };
      }
      function setIoStatus(el, msg, ok) {
        if (!el) return;
        el.textContent = msg;
        el.className = "status-msg " + (ok ? "ok" : "error");
      }
      function exportProgress(statusEl) {
        downloadFile("dhitekhne-dsa-progress.json", JSON.stringify(progressPayload(), null, 2));
        setIoStatus(statusEl, "Progress JSON download ho gaya (" + Object.keys(dsaState.solved).length + " solved). Dusre device par Import se wapas la sakte ho.", true);
      }
      function importProgressFile(file, statusEl) {
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function () {
          try {
            var data = JSON.parse(String(reader.result || ""));
            var list = Array.isArray(data) ? data : (data.solved || (data.progress && data.progress.solved));
            if (!Array.isArray(list)) throw new Error("format");
            var added = 0, skipped = 0;
            list.forEach(function (id) {
              if (dsaValidIds[id]) { if (!dsaState.solved[id]) { dsaState.solved[id] = true; added += 1; } }
              else skipped += 1;
            });
            saveSolved();
            dsaState.page = 0;
            renderDsa();
            setIoStatus(statusEl, "Import ho gaya: " + added + " naye solved jude" + (skipped ? ", " + skipped + " ajnabee ID chhode gaye" : "") + ". Kul solved ab " + Object.keys(dsaState.solved).length + ".", true);
          } catch (err) {
            setIoStatus(statusEl, "Ye file DhiTekhne progress JSON nahi lagi. Export ki hui file hi chuno, phir dobara koshish karo.", false);
          }
        };
        reader.onerror = function () { setIoStatus(statusEl, "File padh nahi paaye. Dobara koshish karo.", false); };
        reader.readAsText(file);
      }
      var signinLastFocus = null;
      function openSignin() {
        var btn = $("#signin-open");
        /* Official login page alag hai — ek Google button, saaf captcha.
           Login ho chuka ho to yahi modal logout ke liye khulta hai. */
        if (btn && btn.textContent.trim() === "Sign in") {
          window.location.href = "login.html";
          return;
        }
        signinLastFocus = document.activeElement;
        $("#signin-modal").hidden = false;
        $("#signin-close").focus();
      }
      function closeSignin() {
        $("#signin-modal").hidden = true;
        if (signinLastFocus && signinLastFocus.focus) signinLastFocus.focus();
      }
      function initSignin() {
        $("#signin-open").addEventListener("click", openSignin);
        $("#signin-close").addEventListener("click", closeSignin);
        $("#signin-continue").addEventListener("click", closeSignin);
        $("#signin-modal").addEventListener("click", function (e) { if (e.target === this) closeSignin(); });
        document.addEventListener("keydown", function (e) {
          if (e.key === "Escape" && !$("#signin-modal").hidden) closeSignin();
        });
        $("#dsa-export").addEventListener("click", function () { exportProgress($("#dsa-io-status")); });
        $("#signin-export").addEventListener("click", function () { exportProgress($("#signin-io-status")); });
        var fileInput = $("#dsa-import-file");
        var importTarget = $("#dsa-io-status");
        $("#dsa-import-btn").addEventListener("click", function () { importTarget = $("#dsa-io-status"); fileInput.click(); });
        $("#signin-import-btn").addEventListener("click", function () { importTarget = $("#signin-io-status"); fileInput.click(); });
        fileInput.addEventListener("change", function () {
          importProgressFile(fileInput.files && fileInput.files[0], importTarget);
          fileInput.value = "";
        });
      }

      /* ---------------- Refreshment (app catalog jaisa) ---------------- */
      var LEGENDS = [{"id": "aryabhata", "name": "Aryabhata", "category": "Bharat ke Legend", "field": "Mathematician & Astronomer (476-550 CE)", "initials": "Ay", "seekh": "Duniya jo dikhti hai, wahi sach nahi hoti. Aryabhata ne bina telescope ke hisaab se bataya ki Dharti ghoomti hai. Sawaal poochho, hisaab lagao, saboot do.", "action": "Aaj ek cheez chuno jo sab maan lete hain, aur poochho — iska saboot kya hai?", "g1": "#7C3AED", "g2": "#2563EB", "photo": (window.DT_LEGEND_PHOTOS || {})["aryabhata"], "credit": "Mukerjee, IUCAA Pune statue", "license": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:2064_aryabhata-crp.jpg", "photoNote": "Murti ki photo hai — Aryabhata ke asal chehre ka koi aitihasik record nahi.", "country": "Bharat"}, {"id": "kalam", "name": "Dr. A.P.J. Abdul Kalam", "category": "Bharat ke Legend", "field": "Aerospace Scientist & 11th President of India", "initials": "AK", "seekh": "Chhote sheher aur kam sadhan rukawat nahi hote. Kalam sir ne akhbaar baantne se shuru karke desh ko missile aur sapne dono diye. Bada lakshya, roz ki mehnat.", "action": "Apna bada lakshya ek line me likho, phir uski taraf aaj ka ek chhota kadam uthao.", "g1": "#F59E0B", "g2": "#DC2626", "photo": (window.DT_LEGEND_PHOTOS || {})["kalam"] || window.DT_KALAM_PHOTO || "", "credit": "Government of India", "license": "GODL-India", "source": "https://commons.wikimedia.org/wiki/File:A._P._J._Abdul_Kalam_%28cropped%29.jpg", "country": "Bharat"}, {"id": "einstein", "name": "Albert Einstein", "category": "Science Legend", "field": "Theoretical Physicist - Relativity", "initials": "AE", "seekh": "Pratibha se zyada kaam aati hai jigyasa. Mushkil sawaal ke saath der tak baithe rehna hi gehri samajh banata hai, turant haar maan lena nahi.", "action": "Ek mushkil problem ko aaj 25 minute bina phone dekhe suljhane ki koshish karo.", "g1": "#0EA5E9", "g2": "#6366F1", "photo": (window.DT_LEGEND_PHOTOS || {})["einstein"], "credit": "Ferdinand Schmutzer, restored by Adam Cuerden", "license": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Einstein_1921_by_F_Schmutzer_-_restoration.jpg", "country": "Germany / Switzerland / America"}, {"id": "ramanujan", "name": "Srinivasa Ramanujan", "category": "Bharat ke Legend", "field": "Mathematical Genius - Number Theory", "initials": "SR", "seekh": "Sadhaaran parivar aur kam formal padhai ke baad bhi Ramanujan ne ganit ko nayi disha di. Apne aap seekhne ki aadat sabse badi degree hai.", "action": "Aaj ek topic khud se seekho, bina course ke — sirf kitaab ya notes se.", "g1": "#059669", "g2": "#0D9488", "photo": (window.DT_LEGEND_PHOTOS || {})["ramanujan"], "credit": "Unknown author / Trinity College Cambridge, Add. MS a94, cropped", "license": "CC BY 4.0", "source": "https://commons.wikimedia.org/wiki/File:Srinivasa_Ramanujan-Add._MS_a94_version2_%28cropped%29.jpg", "country": "Bharat"}, {"id": "ada_lovelace", "name": "Ada Lovelace", "category": "Tech Legend", "field": "First Computer Programmer (1815-1852)", "initials": "AL", "seekh": "Jab computer bana bhi nahi tha, Ada ne uske liye pehla program soch liya tha. Aane wale kal ko pehle dekh lena hi asli innovation hai.", "action": "Sochho, tumhari skill 5 saal baad kaisi dikhegi — usi hisaab se aaj ek cheez seekho.", "g1": "#DB2777", "g2": "#9333EA", "photo": (window.DT_LEGEND_PHOTOS || {})["ada_lovelace"], "credit": "William Henry Mote", "license": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Ada_Lovelace_1838.jpg", "country": "Britain"}, {"id": "turing", "name": "Alan Turing", "category": "Tech Legend", "field": "Father of Computer Science & AI", "initials": "AT", "seekh": "Turing ne mushkil ko chhote-chhote kadmon me toda, aur wahi soch aaj har computer ki neev hai. Badi problem matlab chhote hisse.", "action": "Apni sabse badi problem ko 3 chhote hisson me baanto aur pehla hissa aaj khatam karo.", "g1": "#334155", "g2": "#0F766E", "photo": (window.DT_LEGEND_PHOTOS || {})["turing"], "credit": "Elliott & Fry", "license": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Alan_Turing_%281951%29_%28crop%29.jpg", "country": "Britain"}, {"id": "cv_raman", "name": "Sir C.V. Raman", "category": "Science Legend", "field": "Nobel Laureate in Physics - Raman Effect", "initials": "CR", "seekh": "Samundar ka neela rang dekh kar Raman ne sawaal poochha, aur Nobel mila. Roz ki cheezon me chhupa sawaal hi badi khoj banta hai.", "action": "Aaj aas-paas ki ek aam cheez par 'kyun' poochho aur jawab dhundho.", "g1": "#2563EB", "g2": "#06B6D4", "photoNote": "Legal photo pakki nahi mili: Commons par India public-domain hai par US tag missing hai, isliye monogram rakha hai.", "country": "Bharat"}, {"id": "marie_curie", "name": "Marie Curie", "category": "Science Legend", "field": "Two-Time Nobel Laureate - Physics & Chemistry", "initials": "MC", "seekh": "Do alag vigyaan me Nobel jeetna dikhata hai ki dhairya aur lagataar mehnat kisi bhi rukawat se badi hoti hai. Dar ko samajh me badlo.", "action": "Jis topic se dar lagta hai, uske pehle 2 page aaj hi padh lo.", "g1": "#7C2D12", "g2": "#F59E0B", "photo": (window.DT_LEGEND_PHOTOS || {})["marie_curie"], "credit": "Nobel Foundation", "license": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Marie_Curie_1903.jpg", "country": "Poland / France"}, {"id": "bill_gates", "name": "Bill Gates", "category": "Tech Legend", "field": "Microsoft ke sah-sansthapak, software udyami", "initials": "BG", "seekh": "Har ghar tak computer pahunchaane ka sapna dekhna aur use vyavastha me badalna — badi soch tab kaam karti hai jab roz ka system use sambhale.", "action": "Apne lakshya ko ek system me badlo: roz ka samay tay karo aur calendar me likho.", "g1": "#0284C7", "g2": "#16A34A", "photo": (window.DT_LEGEND_PHOTOS || {})["bill_gates"], "credit": "Simon Davis/DFID", "license": "CC BY 2.0", "source": "https://commons.wikimedia.org/wiki/File:Bill_Gates_July_2014.jpg", "country": "America"}, {"id": "jeff_bezos", "name": "Jeff Bezos", "category": "Tech Legend", "field": "Amazon ke sansthapak, e-commerce agrani", "initials": "JB", "seekh": "Grahak ki suvidha ko kendra me rakhkar chhoti shuruaat ko vishal vyavastha banaya ja sakta hai. Lambi soch, roz ka sudhaar.", "action": "Jiske liye kaam kar rahe ho, uski ek dikkat likho aur use aasan banao.", "g1": "#F97316", "g2": "#334155", "photo": (window.DT_LEGEND_PHOTOS || {})["jeff_bezos"], "credit": "Seattle City Council", "license": "CC BY 2.0", "source": "https://commons.wikimedia.org/wiki/File:Jeff_Bezos_at_Amazon_Spheres_Grand_Opening_in_Seattle_-_2018_%2839074799225%29_%28cropped%29.jpg", "country": "America"}, {"id": "elon_musk", "name": "Elon Musk", "category": "Tech Legend", "field": "SpaceX aur Tesla ke netritva ke liye jaane jaate hain", "initials": "EM", "seekh": "Mushkil samasya ko pehle siddhanton se todna — rocket ho ya gaadi, pehle ye poochho ki asal me lagta kya hai, phir naya rasta banao.", "action": "Ek mushkil cheez ki asal laagat aur asal rukawat alag-alag likho.", "g1": "#111827", "g2": "#DC2626", "photo": (window.DT_LEGEND_PHOTOS || {})["elon_musk"], "credit": "Debbie Rowe / The Royal Society", "license": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/wiki/File:Elon_Musk_Royal_Society_%28crop2%29.jpg", "country": "South Africa / America"}, {"id": "sundar_pichai", "name": "Sundar Pichai", "category": "Tech Legend", "field": "Google ke CEO, Bharat se vishwa tech netritva", "initials": "SP", "seekh": "Saadharan parivar se vishwa ki sabse badi tech company tak ka safar shaant netritva aur gehri samajh se banta hai, shor se nahi.", "action": "Aaj kisi ki baat poori suno, phir shaant mann se jawab do.", "g1": "#2563EB", "g2": "#16A34A", "photo": (window.DT_LEGEND_PHOTOS || {})["sundar_pichai"], "credit": "Ministry of Finance (GODL-India)", "license": "GODL-India", "source": "https://commons.wikimedia.org/wiki/File:Sundar_Pichai_2015_%28cropped%29.jpg", "country": "Bharat / America"}, {"id": "soichiro_honda", "name": "Soichiro Honda", "category": "Tech Legend", "field": "Japan ke engineer, Honda Motor ke sansthapak", "initials": "SH", "seekh": "Haathon se kaam seekhna aur asafalta se na darna — Japan ke is engineer ne chhoti workshop se vishwa prasiddh company khadi ki.", "action": "Aaj kuch haathon se banao ya theek karo, sirf padho mat.", "g1": "#DC2626", "g2": "#334155", "photoNote": "Legal photo pakki nahi mili: mili photo sirf Japan me public domain hai, duniya bhar ke liye pakki nahi, isliye monogram rakha hai.", "country": "Japan"}, {"id": "osho", "name": "Osho", "category": "Sochne Wale", "field": "Bharatiya aadhyatmik vicharak", "initials": "Os", "seekh": "Mann ki bhaag-daud ko dekhna seekho. Jo vichaar aaye, use pakdo mat — saans par dhyaan do, mann apne aap shaant hota hai.", "action": "5 minute bina phone ke baitho aur sirf saans ko aate-jaate dekho.", "g1": "#F97316", "g2": "#DB2777", "photo": (window.DT_LEGEND_PHOTOS || {})["osho"], "credit": "Sjakkelien Vollebregt / Anefo, Nationaal Archief", "license": "CC0 1.0", "source": "https://commons.wikimedia.org/wiki/File:Bhagwan_beweging_gekwetst_door_reclame-affiche_van_het_NRC_met_de_tekst_profeet%2C_Bestanddeelnr_933-0734-cropped.jpg", "country": "Bharat"}, {"id": "socrates", "name": "Socrates", "category": "Sochne Wale", "field": "Prachin Greek darshnik (470-399 BCE)", "initials": "So", "seekh": "Sahi sawaal poochhna aadha jawab hai. Socrates ne sikhaaya ki apni agyaanta ko pehchanna hi gyaan ki shuruaat hai.", "action": "Aaj har jawab se pehle ek sawaal aur poochho — kyun?", "g1": "#78716C", "g2": "#44403C", "photo": (window.DT_LEGEND_PHOTOS || {})["socrates"], "credit": "Eric Gaba (Sting), Louvre bust", "license": "CC BY-SA 2.5", "source": "https://commons.wikimedia.org/wiki/File:Socrates_Louvre.jpg", "photoNote": "Murti/bust ki photo hai.", "country": "Greece"}, {"id": "aristotle", "name": "Aristotle", "category": "Sochne Wale", "field": "Prachin Greek darshnik aur vigyaan ke pita", "initials": "Ar", "seekh": "Roz ki aadat hi charitra hai. Aristotle ki seekh hai ki uttamta ek kaam nahi, roz dohraayi jaane wali aadat hai.", "action": "Ek achhi aadat chuno aur use aaj se 7 din bina tode nibhao.", "g1": "#92400E", "g2": "#78350F", "photo": (window.DT_LEGEND_PHOTOS || {})["aristotle"], "credit": "Jastrow, Palazzo Altemps bust", "license": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Aristotle_Altemps_Inv8575.jpg", "photoNote": "Murti/bust ki photo hai.", "country": "Greece"}, {"id": "satyendra_bose", "name": "Satyendra Nath Bose", "category": "Bharat ke Legend", "country": "Bharat", "field": "Physicist — Bose-Einstein statistics", "initials": "SB", "seekh": "Apna kaam duniya tak pahunchaana bhi seekho. Bose ne apna shodh sahi jagah bheja aur bhautiki ki nayi neev bani.", "action": "Apna ek kaam aaj kisi ke saamne rakho aur raay lo.", "g1": "#315C5B", "g2": "#B85C38", "photoNote": "Legal photo ki pakki jaanch baki hai, isliye imaandari se monogram rakha hai."}, {"id": "vikram_sarabhai", "name": "Vikram Sarabhai", "category": "Bharat ke Legend", "country": "Bharat", "field": "Space scientist — ISRO ke sansthapak", "initials": "VS", "seekh": "Badi sanstha ek din me nahi banti; sahi log, saaf maksad aur dhairya se banti hai.", "action": "Apne maksad ke liye ek saathi dhundho aur kaam baanto.", "g1": "#315C5B", "g2": "#B85C38", "photo": (window.DT_LEGEND_PHOTOS || {})["vikram_sarabhai"], "credit": "Indian Space Research Organisation (ISRO)", "license": "GODL-India", "source": "https://commons.wikimedia.org/wiki/File:Dr_Vikram_Sarabhai_ISRO.webp"}, {"id": "homi_bhabha", "name": "Homi J. Bhabha", "category": "Bharat ke Legend", "country": "Bharat", "field": "Physicist — Bharatiya parmanu karyakram ke agrani", "initials": "HB", "seekh": "Mushkil kshetra me neev rakhna sabse bada kaam hota hai. Pehle seekho, phir apne desh ke liye vyavastha banao.", "action": "Ek mushkil topic ki neev aaj kagaz par saaf likho.", "g1": "#315C5B", "g2": "#B85C38", "photoNote": "Legal photo ki pakki jaanch baki hai, isliye imaandari se monogram rakha hai."}, {"id": "jagadish_bose", "name": "Jagadish Chandra Bose", "category": "Bharat ke Legend", "country": "Bharat", "field": "Scientist — radio aur paudho par shodh", "initials": "JB", "seekh": "Ek hi jigyasa kai kshetro ko jod sakti hai. Sawaal ko seema me mat baandho, saboot se parakho.", "action": "Do alag vishayo ko jodkar ek naya sawaal banao.", "g1": "#315C5B", "g2": "#B85C38", "photoNote": "Legal photo ki pakki jaanch baki hai, isliye imaandari se monogram rakha hai."}, {"id": "geoffrey_hinton", "name": "Geoffrey Hinton", "category": "Tech Legend", "country": "Britain / Canada", "field": "AI shodhkarta — neural network", "initials": "GH", "seekh": "Jab sab rasta chhod dein, tab bhi saboot aur dhairya se apni baat parakhte raho. AI ki neev aise hi bani.", "action": "Ek purane vichaar ko naye data se phir parakho.", "g1": "#315C5B", "g2": "#B85C38", "photo": (window.DT_LEGEND_PHOTOS || {})["geoffrey_hinton"], "credit": "Ramsey Cardy / Collision via Sportsfile", "license": "CC BY", "source": "https://commons.wikimedia.org/wiki/File:Geoffrey_Hinton_-_Collision_2023_-_Centre_Stage_RCZ_1307_%28cropped%29.jpg"}, {"id": "yoshua_bengio", "name": "Yoshua Bengio", "category": "Tech Legend", "country": "France / Canada", "field": "AI shodhkarta — deep learning", "initials": "YB", "seekh": "Gehri seekh ke liye gehra dhyaan chahiye. Chhote sudhaar lambe samay me badi taakat bante hain.", "action": "Aaj ek concept ko bina shortcut ke gehraai se samjho.", "g1": "#315C5B", "g2": "#B85C38", "photo": (window.DT_LEGEND_PHOTOS || {})["yoshua_bengio"], "credit": "Jérémy Barande / Ecole polytechnique Université Paris-Saclay", "license": "CC BY-SA 2.0", "source": "https://commons.wikimedia.org/wiki/File:Yoshua_Bengio_%2836468299790%29.jpg"}, {"id": "yukihiro_matsumoto", "name": "Yukihiro Matsumoto", "category": "Tech Legend", "country": "Japan", "field": "Ruby programming language ke nirmata", "initials": "YM", "seekh": "Tool aisa banao jo insaan ko khushi de. Achha design sirf tez nahi, istemal me aasan bhi hota hai.", "action": "Apne kaam ka ek hissa doosre ke liye aasan banao.", "g1": "#315C5B", "g2": "#B85C38", "photo": (window.DT_LEGEND_PHOTOS || {})["yukihiro_matsumoto"], "credit": "Christopher Adams", "license": "CC BY", "source": "https://commons.wikimedia.org/wiki/File:Yukihiro_Matsumoto_%282018%29.jpg"}, {"id": "shuji_nakamura", "name": "Shuji Nakamura", "category": "Science Legend", "country": "Japan / America", "field": "Engineer — neeli LED", "initials": "SN", "seekh": "Chhoti si roshni bhi duniya badal sakti hai, agar uske peeche saalo ki lagan ho.", "action": "Ek chhoti dikkat ko aaj poori lagan se suljhao.", "g1": "#315C5B", "g2": "#B85C38", "photoNote": "Legal photo ki pakki jaanch baki hai, isliye imaandari se monogram rakha hai."}, {"id": "masatoshi_koshiba", "name": "Masatoshi Koshiba", "category": "Science Legend", "country": "Japan", "field": "Physicist — neutrino shodh", "initials": "MK", "seekh": "Jo dikhai na de, use bhi naapna seekho. Sahi upkaran aur dhairya adrishya sach ko saamne laate hain.", "action": "Apni pragati naapne ka ek saaf tareeka banao.", "g1": "#315C5B", "g2": "#B85C38", "photo": (window.DT_LEGEND_PHOTOS || {})["masatoshi_koshiba"], "credit": "Cabinet Secretariat, Japan", "license": "CC BY", "source": "https://commons.wikimedia.org/wiki/File:Masatoshi_Koshiba_2002.jpg"}, {"id": "grace_hopper", "name": "Grace Hopper", "category": "Tech Legend", "country": "America", "field": "Computer scientist — compiler agrani", "initials": "GHp", "seekh": "Machine ko insaan ki bhasha samjhana hi asli pragati hai. Jatil cheez ko saral banana seekho.", "action": "Ek jatil baat ko aasan shabdo me samjhao.", "g1": "#315C5B", "g2": "#B85C38", "photo": (window.DT_LEGEND_PHOTOS || {})["grace_hopper"], "credit": "James S. Davis / U.S. Navy", "license": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Commodore_Grace_M._Hopper%2C_USN_%28covered%29.jpg"}, {"id": "katherine_johnson", "name": "Katherine Johnson", "category": "Science Legend", "country": "America", "field": "Mathematician — NASA antariks yaan ganana", "initials": "KJ", "seekh": "Sahi hisaab par bharosa tab banta hai jab har kadam jaancha jaye. Dhyaan hi suraksha hai.", "action": "Apna kaam bhejne se pehle ek baar hisaab jaancho.", "g1": "#315C5B", "g2": "#B85C38", "photo": (window.DT_LEGEND_PHOTOS || {})["katherine_johnson"], "credit": "NASA Langley", "license": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:NASA_human_computers_-_Katherine_Coleman_Goble_Johnson.jpg"}, {"id": "margaret_hamilton", "name": "Margaret Hamilton", "category": "Tech Legend", "country": "America", "field": "Software engineer — Apollo margdarshan software", "initials": "MH", "seekh": "Galti hogi, ye maan kar vyavastha banao. Bharosemand software wahi jo mushkil ghadi me sambhale.", "action": "Apne kaam me ek galti pakadne ka jaanch-bindu jodo.", "g1": "#315C5B", "g2": "#B85C38", "photo": (window.DT_LEGEND_PHOTOS || {})["margaret_hamilton"], "credit": "Draper Laboratory", "license": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Margaret_Hamilton.gif"}, {"id": "claude_shannon", "name": "Claude Shannon", "category": "Tech Legend", "country": "America", "field": "Mathematician — information theory", "initials": "CS", "seekh": "Jaankari ko naapna seekh lo to shor aur sach alag dikhne lagte hain.", "action": "Aaj ki jaankari me kaam ki baat alag chhaanto.", "g1": "#315C5B", "g2": "#B85C38", "photoNote": "Legal photo ki pakki jaanch baki hai, isliye imaandari se monogram rakha hai."}, {"id": "tim_berners_lee", "name": "Tim Berners-Lee", "category": "Tech Legend", "country": "Britain", "field": "World Wide Web ke aavishkarak", "initials": "TB", "seekh": "Gyaan baantne se badhta hai. Web isiliye bada bana kyunki use sabke liye khula rakha gaya.", "action": "Apna seekha hua ek note sabke kaam ke liye saajha karo.", "g1": "#315C5B", "g2": "#B85C38", "photoNote": "Legal photo ki pakki jaanch baki hai, isliye imaandari se monogram rakha hai."}, {"id": "linus_torvalds", "name": "Linus Torvalds", "category": "Tech Legend", "country": "Finland", "field": "Linux kernel ke nirmata", "initials": "LT", "seekh": "Khula sahyog bade kaam ko aage badhata hai. Apna kaam dikhao, sudhaar suno, behtar banao.", "action": "Apne kaam par ek imaandaar raay maango.", "g1": "#315C5B", "g2": "#B85C38", "photoNote": "Legal photo ki pakki jaanch baki hai, isliye imaandari se monogram rakha hai."}, {"id": "guido_van_rossum", "name": "Guido van Rossum", "category": "Tech Legend", "country": "Netherlands", "field": "Python programming language ke nirmata", "initials": "GV", "seekh": "Saaf aur padhne layak kaam lambe samay tak chalta hai. Saralta kamzori nahi, taakat hai.", "action": "Apna ek purana kaam saaf aur saral banao.", "g1": "#315C5B", "g2": "#B85C38", "photoNote": "Legal photo ki pakki jaanch baki hai, isliye imaandari se monogram rakha hai."}, {"id": "nikola_tesla", "name": "Nikola Tesla", "category": "Science Legend", "country": "Serbia / America", "field": "Inventor — AC bijli vyavastha", "initials": "NT", "seekh": "Bada sapna tab sach hota hai jab use vyavastha me badla jaye. Vichaar ke saath prayog bhi karo.", "action": "Apne vichaar ka chhota prayog aaj karo.", "g1": "#315C5B", "g2": "#B85C38", "photo": (window.DT_LEGEND_PHOTOS || {})["nikola_tesla"], "credit": "Napoleon Sarony", "license": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Tesla_circa_1890.jpeg"}, {"id": "ratan_tata", "name": "Ratan Tata", "category": "Tech Legend", "country": "Bharat", "field": "Udyogpati — Tata samooh ke purv adhyaksh", "initials": "RT", "seekh": "Bharosa aur zimmedari se badi sanstha banti hai. Munafa zaroori hai, par insaan aur desh pehle.", "action": "Apne kaam me ek bharose wala vaada nibhao.", "g1": "#315C5B", "g2": "#B85C38", "photoNote": "Legal photo ki pakki jaanch baki hai, isliye imaandari se monogram rakha hai."}, {"id": "jrd_tata", "name": "J.R.D. Tata", "category": "Tech Legend", "country": "Bharat", "field": "Udyogpati — Bharatiya vimanan ke agrani", "initials": "JT", "seekh": "Uncha star rakho aur logon ka khayal bhi. Sapna bada ho, par vyavastha roz ki mehnat se bane.", "action": "Apne kaam ka star tay karo aur use likh lo.", "g1": "#315C5B", "g2": "#B85C38", "photoNote": "Legal photo ki pakki jaanch baki hai, isliye imaandari se monogram rakha hai."}, {"id": "jamsetji_tata", "name": "Jamsetji Tata", "category": "Tech Legend", "country": "Bharat", "field": "Udyogpati — Tata samooh ke sansthapak", "initials": "JaT", "seekh": "Agli peedhi ke liye sochna hi asal udyam hai. Sanstha banao, sirf sauda nahi.", "action": "Ek aisa kaam karo jiska fayda lambe samay tak mile.", "g1": "#315C5B", "g2": "#B85C38", "photoNote": "Legal photo ki pakki jaanch baki hai, isliye imaandari se monogram rakha hai."}, {"id": "narayana_murthy", "name": "N.R. Narayana Murthy", "category": "Tech Legend", "country": "Bharat", "field": "Infosys ke sah-sansthapak", "initials": "NM", "seekh": "Saadharan shuruaat, saaf hisaab aur duniya bhar ke grahak — Bharatiya software aise khada hua.", "action": "Apne kaam ka hisaab saaf aur likhit rakho.", "g1": "#315C5B", "g2": "#B85C38", "photoNote": "Legal photo ki pakki jaanch baki hai, isliye imaandari se monogram rakha hai."}, {"id": "azim_premji", "name": "Azim Premji", "category": "Tech Legend", "country": "Bharat", "field": "Wipro ke netritva aur shiksha daan ke liye jaane jaate hain", "initials": "AP", "seekh": "Safalta ke saath samaj ko lautana bhi seekho. Sampatti ka sahi upyog shiksha me hai.", "action": "Apna seekha kisi ek ko muft sikhao.", "g1": "#315C5B", "g2": "#B85C38", "photoNote": "Legal photo ki pakki jaanch baki hai, isliye imaandari se monogram rakha hai."}, {"id": "sabeer_bhatia", "name": "Sabeer Bhatia", "category": "Tech Legend", "country": "Bharat / America", "field": "Hotmail ke sah-sansthapak", "initials": "SBh", "seekh": "Sahi samay par saral upyog pehchanna badi baat hai. Email sabke liye aasan banana hi jeet thi.", "action": "Ek roz ki dikkat ka saral hal dhundho.", "g1": "#315C5B", "g2": "#B85C38", "photoNote": "Legal photo ki pakki jaanch baki hai, isliye imaandari se monogram rakha hai."}, {"id": "vinod_khosla", "name": "Vinod Khosla", "category": "Tech Legend", "country": "Bharat / America", "field": "Udyami aur niveshak — Sun Microsystems sah-sansthapak", "initials": "VK", "seekh": "Nayi takneek par daav lagane ke liye himmat aur jaanch dono chahiye.", "action": "Ek naye vichaar ki chhoti jaanch karo.", "g1": "#315C5B", "g2": "#B85C38", "photoNote": "Legal photo ki pakki jaanch baki hai, isliye imaandari se monogram rakha hai."}, {"id": "nandan_nilekani", "name": "Nandan Nilekani", "category": "Tech Legend", "country": "Bharat", "field": "Infosys sah-sansthapak, Aadhaar ke agrani", "initials": "NN", "seekh": "Bade paimaane ki vyavastha tab kaam karti hai jab aam aadmi ke liye aasan ho.", "action": "Apne kaam ko aam user ki nazar se dekho.", "g1": "#315C5B", "g2": "#B85C38", "photoNote": "Legal photo ki pakki jaanch baki hai, isliye imaandari se monogram rakha hai."}, {"id": "kiran_mazumdar", "name": "Kiran Mazumdar-Shaw", "category": "Science Legend", "country": "Bharat", "field": "Biocon ki sansthapak, biotechnology udyami", "initials": "KM", "seekh": "Naye kshetra me pehla kadam mushkil hota hai, par wahi pehchan banata hai.", "action": "Ek naye kshetra ki pehli jaankari aaj lo.", "g1": "#315C5B", "g2": "#B85C38", "photoNote": "Legal photo ki pakki jaanch baki hai, isliye imaandari se monogram rakha hai."}, {"id": "louis_pasteur", "name": "Louis Pasteur", "category": "Science Legend", "country": "France", "field": "Scientist — germ theory, pasteurization", "initials": "LP", "seekh": "Sawaal ko prayog se parakho. Chhota jeev bhi badi bimari ki jad ho sakta hai, saboot hi raasta hai.", "action": "Ek daave ko prayog ya data se parakho.", "g1": "#315C5B", "g2": "#B85C38", "photoNote": "Legal photo ki pakki jaanch baki hai, isliye imaandari se monogram rakha hai."}, {"id": "antoine_lavoisier", "name": "Antoine Lavoisier", "category": "Science Legend", "country": "France", "field": "Chemist — aadhunik rasayan ki neev", "initials": "ALa", "seekh": "Naap-tol ke bina vigyaan adhoora hai. Sahi maap hi sahi nishkarsh deta hai.", "action": "Apne kaam ko naapne ka tareeka tay karo.", "g1": "#315C5B", "g2": "#B85C38", "photoNote": "Legal photo ki pakki jaanch baki hai, isliye imaandari se monogram rakha hai."}, {"id": "blaise_pascal", "name": "Blaise Pascal", "category": "Science Legend", "country": "France", "field": "Mathematician aur aavishkarak — Pascaline calculator", "initials": "BP", "seekh": "Ganit aur machine ko jodna naye yug ki shuruaat thi. Soch ko upkaran me badlo.", "action": "Apni soch ko ek chhote upkaran ya note me badlo.", "g1": "#315C5B", "g2": "#B85C38", "photo": (window.DT_LEGEND_PHOTOS || {})["blaise_pascal"], "credit": "Palace of Versailles painting", "license": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Blaise_Pascal_Versailles.JPG"}, {"id": "xavier_niel", "name": "Xavier Niel", "category": "Tech Legend", "country": "France", "field": "Udyami — Free/Iliad ke sansthapak", "initials": "XN", "seekh": "Sasti aur sabke liye takneek bazaar badal deti hai. Grahak ka fayda pehle rakho.", "action": "Apne kaam ki keemat aur fayda saaf likho.", "g1": "#315C5B", "g2": "#B85C38", "photoNote": "Legal photo ki pakki jaanch baki hai, isliye imaandari se monogram rakha hai."}, {"id": "jack_ma", "name": "Jack Ma", "category": "Tech Legend", "country": "China", "field": "Alibaba ke sah-sansthapak", "initials": "JM", "seekh": "Chhote vyapari ko duniya se jodna bada kaam hai. Haar ke baad bhi koshish jaari rakho.", "action": "Ek asafalta se seekh likho aur phir koshish karo.", "g1": "#315C5B", "g2": "#B85C38", "photoNote": "Legal photo ki pakki jaanch baki hai, isliye imaandari se monogram rakha hai."}, {"id": "pony_ma", "name": "Ma Huateng (Pony Ma)", "category": "Tech Legend", "country": "China", "field": "Tencent ke sah-sansthapak", "initials": "PM", "seekh": "Logon ko jodna aur roz ka upyog banana hi takneek ki taakat hai.", "action": "Apne user ki roz ki aadat samjho.", "g1": "#315C5B", "g2": "#B85C38", "photoNote": "Legal photo ki pakki jaanch baki hai, isliye imaandari se monogram rakha hai."}, {"id": "ren_zhengfei", "name": "Ren Zhengfei", "category": "Tech Legend", "country": "China", "field": "Huawei ke sansthapak", "initials": "RZ", "seekh": "Shodh me lagataar nivesh aur dhairya se vishwa star ki takneek banti hai.", "action": "Apni seekh me roz thoda samay nivesh karo.", "g1": "#315C5B", "g2": "#B85C38", "photoNote": "Legal photo ki pakki jaanch baki hai, isliye imaandari se monogram rakha hai."}, {"id": "lei_jun", "name": "Lei Jun", "category": "Tech Legend", "country": "China", "field": "Xiaomi ke sah-sansthapak", "initials": "LJ", "seekh": "Achhi takneek sahi daam par mile to karodo log judte hain.", "action": "Apne kaam ko sasta aur behtar banane ka ek tareeka dhundho.", "g1": "#315C5B", "g2": "#B85C38", "photoNote": "Legal photo ki pakki jaanch baki hai, isliye imaandari se monogram rakha hai."}, {"id": "tu_youyou", "name": "Tu Youyou", "category": "Science Legend", "country": "China", "field": "Scientist — artemisinin, malaria ki dawa", "initials": "TY", "seekh": "Purani jaankari ko naye vigyaan se parakhna jeevan bacha sakta hai. Dhairya se shodh karo.", "action": "Ek purani baat ko naye saboot se jaancho.", "g1": "#315C5B", "g2": "#B85C38", "photoNote": "Legal photo ki pakki jaanch baki hai, isliye imaandari se monogram rakha hai."}];
      var PLAYLIST = [{"id": "dhitekhne-instrumental", "title": "DhiTekhne Instrumental — Roshni Ka Raasta", "desc": "Hamara apna original instrumental — bansuri, piano aur ghanti ki pyari dhun, mann halka aur explore karne ka mann kare. Yahi app/website me bajega, koi download nahi.", "url": ""}, {"id": "focus", "title": "Focus Flow", "desc": "Lo-fi aur halki instrumental dhun, coding aur padhai ke liye. YouTube par official channels ke results khulenge.", "url": "https://www.youtube.com/results?search_query=lofi+beats+to+study+focus+official"}, {"id": "motivation", "title": "Motivation Charge", "desc": "Subah ya thakan ke time josh bharne wale gaane. Apne pasandeeda singer ke official channel se suno.", "url": "https://www.youtube.com/results?search_query=motivational+songs+hindi+official+video"}, {"id": "calm", "title": "Calm Mind", "desc": "Bansuri, piano aur baarish ki awaaz — mann shaant karne ke liye, sone se pehle bhi kaam aayegi.", "url": "https://www.youtube.com/results?search_query=bansuri+flute+peaceful+music+official"}];
      var legendState = { category: "Sab", open: {} };
      function renderLegendFilters() {
        var cats = ["Sab", "Bharat ke Legend", "Science Legend", "Tech Legend", "Sochne Wale"];
        $("#legend-filters").innerHTML = cats.map(function (c) {
          return '<button type="button" class="filter-btn" data-legend-cat="' + esc(c) + '" aria-pressed="' + (legendState.category === c) + '">' + esc(c) + '</button>';
        }).join("");
      }
      function legendCreditHtml(l) {
        if (l.photo) {
          return '<p class="legend-credit">Photo: ' + esc(l.credit || "") + ' · ' + esc(l.license || "") +
            (l.source ? ' · <a href="' + esc(l.source) + '" target="_blank" rel="noopener noreferrer">Source</a>' : '') +
            (l.photoNote ? '<br>' + esc(l.photoNote) : '') + '</p>';
        }
        return l.photoNote ? '<p class="legend-credit">' + esc(l.photoNote) + '</p>' : '';
      }
      function renderLegends() {
        document.querySelectorAll("[data-hero-legend]").forEach(function (img) {
          document.querySelectorAll("[data-upsc-officer]").forEach(function (img) {
        var officerSrc = (window.DT_UPSC_OFFICERS || {})[img.getAttribute("data-upsc-officer")];
        if (officerSrc) img.src = officerSrc;
      });
      var src = (window.DT_LEGEND_PHOTOS || {})[img.getAttribute("data-hero-legend")];
          if (src) img.src = src;
        });
        var items = LEGENDS.filter(function (l) { return legendState.category === "Sab" || l.category === legendState.category; });
        $("#legend-grid").innerHTML = items.map(function (l) {
          var open = !!legendState.open[l.id];
          return '<article class="legend-card">' +
            (l.photo
              ? '<img class="legend-photo" src="' + esc(l.photo) + '" alt="' + esc(l.name) + '" loading="lazy" width="84" height="84" onerror="if(!this.dataset.retry){this.dataset.retry=1;this.src=this.src+(this.src.indexOf(\'?\')>=0?\'&\':\'?\')+\'dt-retry=1\';}else{this.hidden=true;this.nextElementSibling.hidden=false;}" /><span class="legend-mono" aria-hidden="true" hidden style="background:linear-gradient(135deg,' + esc(l.g1) + ',' + esc(l.g2) + ')">' + esc(l.initials) + '</span>' + legendCreditHtml(l)
              : '<span class="legend-mono" aria-hidden="true" style="background:linear-gradient(135deg,' + esc(l.g1) + ',' + esc(l.g2) + ')">' + esc(l.initials) + '</span>' + legendCreditHtml(l)) +
            '<span class="legend-cat">Desh: ' + esc(l.country || '') + '</span>' +
            '<span class="legend-cat">' + esc(l.category) + '</span>' +
            '<h3>' + esc(l.name) + '</h3>' +
            '<p class="legend-field">' + esc(l.field) + '</p>' +
            (open
              ? '<div class="legend-detail"><p><strong>Seekh (hamare shabdon me):</strong> ' + esc(l.seekh) + '</p><p><strong>Aaj ka action:</strong> ' + esc(l.action) + '</p></div>'
              : '') +
            '<button type="button" class="link-btn" data-legend="' + esc(l.id) + '" aria-expanded="' + open + '">' + (open ? 'Seekh band karo ↑' : 'Seekh padho ↓') + '</button>' +
          '</article>';
        }).join("");
      }
      var dtSongCtx = null, dtSongTimer = null;
      function stopDtSong() {
        if (dtSongTimer) { clearTimeout(dtSongTimer); dtSongTimer = null; }
        if (dtSongCtx) { var c = dtSongCtx; dtSongCtx = null; c.close().catch(function () {}); }
        var b = $("#dt-song-toggle"); if (b) b.textContent = "▶ Gaana suno";
      }
      function playDtSong() {
        if (dtSongCtx) { stopDtSong(); return; }
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        var ctx = new AC(); dtSongCtx = ctx;
        var master = ctx.createGain(); master.gain.value = 0.9;
        var comp = ctx.createDynamicsCompressor();
        master.connect(comp); comp.connect(ctx.destination);
        var beat = 60 / 76, t0 = ctx.currentTime + 0.08;
        var chords = [[48, [60, 64, 67]], [45, [57, 60, 64]], [41, [53, 57, 60]], [43, [55, 59, 62]]];
        var mel = [[[72,1],[76,1],[79,2]],[[76,1],[72,1],[69,2]],[[72,1],[77,1],[81,2]],[[79,1.5],[76,0.5],[74,2]],[[72,1],[76,1],[79,1],[84,1]],[[81,1],[79,1],[76,2]],[[77,1],[81,1],[84,2]],[[83,1.5],[79,0.5],[76,2]],[[72,1],[76,1],[79,2]],[[76,1],[72,1],[69,2]],[[72,1],[77,1],[81,1],[79,1]],[[76,1],[74,1],[71,2]],[[72,1],[76,1],[79,1],[84,1]],[[81,2],[79,2]],[[77,1],[76,1],[74,1],[72,1]],[[72,4]]];
        function fr(m) { return 440 * Math.pow(2, (m - 69) / 12); }
        function tone(m, at, len, amp, type, decay) {
          var o = ctx.createOscillator(), g = ctx.createGain();
          o.type = type; o.frequency.value = fr(m);
          g.gain.setValueAtTime(0, at);
          g.gain.linearRampToValueAtTime(amp, at + 0.06);
          g.gain.exponentialRampToValueAtTime(0.0001, at + Math.max(len, decay || len));
          o.connect(g); g.connect(master); o.start(at); o.stop(at + Math.max(len, decay || len) + 0.1);
          return o;
        }
        for (var bar = 0; bar < 16; bar++) {
          var bt = t0 + bar * 4 * beat, ch = chords[bar % 4];
          tone(ch[0], bt, 4 * beat, 0.16, "sine", 2);
          ch[1].forEach(function (tn) { tone(tn, bt, 4 * beat, 0.035, "sine", 3.4); });
          for (var i = 0; i < 8; i++) tone(ch[1][[0,1,2,1][i % 4]] + 12, bt + i * 0.5 * beat, 0.5, 0.07, "triangle", 1.1);
          var tt = bt;
          mel[bar].forEach(function (nb) {
            var o = tone(nb[0], tt, nb[1] * beat, 0.24, "sine", nb[1] * beat);
            tone(nb[0] + 12, tt, nb[1] * beat, 0.035, "sine", 1.4);
            var lfo = ctx.createOscillator(), lg = ctx.createGain();
            lfo.frequency.value = 5.2; lg.gain.value = fr(nb[0]) * 0.004;
            lfo.connect(lg); lg.connect(o.frequency); lfo.start(tt); lfo.stop(tt + nb[1] * beat);
            tt += nb[1] * beat;
          });
        }
        var btn = $("#dt-song-toggle"); if (btn) btn.textContent = "⏸ Gaana roko";
        dtSongTimer = setTimeout(stopDtSong, (16 * 4 * beat + 2) * 1000);
      }
      function renderPlaylist() {
        $("#playlist-grid").innerHTML = PLAYLIST.map(function (pl) {
          if (pl.id === "dhitekhne-instrumental") {
            return '<article class="resource-card"><div class="resource-top"><span class="kind-tag">DhiTekhne original</span></div>' +
              '<h3>' + esc(pl.title) + '</h3><p>' + esc(pl.desc) + '</p>' +
              '<button type="button" class="btn-primary" id="dt-song-toggle">▶ Gaana suno</button></article>';
          }
          return '<article class="resource-card"><div class="resource-top"><span class="kind-tag">YouTube search</span></div>' +
            '<h3>' + esc(pl.title) + '</h3><p>' + esc(pl.desc) + '</p>' +
            '<a class="open-link" href="' + esc(pl.url) + '" target="_blank" rel="noopener noreferrer">YouTube par khojo ' + arrow() + '</a></article>';
        }).join("");
        var sb = $("#dt-song-toggle");
        if (sb) sb.addEventListener("click", playDtSong);
      }
      var breathTimer = null;
      function stopBreathing(msg) {
        if (breathTimer) { clearInterval(breathTimer); breathTimer = null; }
        var circle = $("#breath-circle");
        circle.className = "breath-circle";
        circle.textContent = "4-4-4";
        $("#breath-phase").textContent = msg || "Taiyaar ho to Start dabao.";
        var btn = $("#breath-toggle");
        btn.textContent = "Start breathing";
        btn.setAttribute("aria-pressed", "false");
      }
      /* DhiTekhne Excitement Poetry Song (2026-12-23): original Hindi bol,
         browser ki Hindi awaaz (speechSynthesis) + halki WebAudio beat.
         Koi copyrighted gaana/sample nahi, kuch download nahi hota. */
      var EXCITEMENT_LYRICS = [
          "रुको! सुनो! ये कैसी रोशनी आई है!",
          "धीटेख्ने ने नई सुबह जगाई है!",
          "बुद्धि है धी, कौशल है टेख्ने,",
          "अपना रास्ता खुद बनाना सिखाई है!",
          "सीखो यहाँ, अभ्यास करो,",
          "करियर की ऊँची उड़ान भरो!",
          "गेट हो, कोडिंग हो, डेटा की दुनिया,",
          "हर सवाल का जवाब यहाँ खोजो!",
          "वांडा साथ है, दोस्त की तरह,",
          "ए आई के औज़ार, एक ही जगह!",
          "खबरें ताज़ा, हैकाथॉन का जोश,",
          "सिविल सेवा, बैंकिंग, सबका होश!",
          "रोज़ थोड़ा बेहतर, यही काइज़ेन है,",
          "रिफ्रेशमेंट में मुस्कान का मौसम है!",
          "रील्स में ज्ञान, दिल में उमंग,",
          "धीटेख्ने के साथ, हर दिन नया रंग!",
          "आओ, खोलो, एक्सप्लोर करो!",
          "सपनों को सच में बदल कर दिखाओ!",
          "धीटेख्ने! धीटेख्ने!",
          "बुद्धि और कौशल, अपना रास्ता बनाओ!"
      ];
      var excitementState = { playing: false, beatTimer: null, audioCtx: null };
      function stopExcitementSong(msg) {
        excitementState.playing = false;
        if ("speechSynthesis" in window) window.speechSynthesis.cancel();
        if (excitementState.beatTimer) { clearInterval(excitementState.beatTimer); excitementState.beatTimer = null; }
        if (excitementState.audioCtx) { excitementState.audioCtx.close().catch(function () {}); excitementState.audioCtx = null; }
        var btn = $("#excitement-song-toggle");
        if (btn) { btn.textContent = "▶ Gaana chalao"; btn.setAttribute("aria-pressed", "false"); }
        var status = $("#excitement-song-status");
        if (status) status.textContent = msg || "";
      }
      function playExcitementBeat() {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        var ctx = new AC();
        excitementState.audioCtx = ctx;
        var notes = [261.63, 329.63, 392.0, 523.25, 392.0, 329.63, 293.66, 392.0];
        var step = 0;
        var tick = function () {
          if (!excitementState.playing) return;
          var osc = ctx.createOscillator();
          var gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.value = notes[step % notes.length];
          step += 1;
          gain.gain.setValueAtTime(0.12, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);
          osc.connect(gain); gain.connect(ctx.destination);
          osc.start(); osc.stop(ctx.currentTime + 0.3);
        };
        tick();
        excitementState.beatTimer = setInterval(tick, 300);
      }
      function initExcitementSong() {
        var btn = $("#excitement-song-toggle");
        var lyricsBtn = $("#excitement-lyrics-toggle");
        var lyrics = $("#excitement-lyrics");
        if (!btn) return;
        if (lyricsBtn && lyrics) {
          lyricsBtn.addEventListener("click", function () {
            var open = lyrics.hidden;
            lyrics.hidden = !open;
            lyricsBtn.textContent = open ? "Bol band karo" : "Bol (lyrics) dekho";
            lyricsBtn.setAttribute("aria-expanded", String(open));
          });
        }
        btn.addEventListener("click", function () {
          if (excitementState.playing) { stopExcitementSong("Gaana ruk gaya. Jab mann kare, phir chalao."); return; }
          excitementState.playing = true;
          btn.textContent = "⏹ Gaana roko";
          btn.setAttribute("aria-pressed", "true");
          var status = $("#excitement-song-status");
          playExcitementBeat();
          if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
            var voices = window.speechSynthesis.getVoices() || [];
            var hindiVoice = null;
            for (var i = 0; i < voices.length; i++) {
              if ((voices[i].lang || "").toLowerCase().indexOf("hi") === 0) { hindiVoice = voices[i]; break; }
            }
            EXCITEMENT_LYRICS.forEach(function (line, index) {
              var u = new SpeechSynthesisUtterance(line);
              u.lang = "hi-IN";
              if (hindiVoice) u.voice = hindiVoice;
              u.pitch = 1.1;
              u.rate = 0.92;
              if (index === EXCITEMENT_LYRICS.length - 1) {
                u.onend = function () { if (excitementState.playing) stopExcitementSong("Gaana poora hua — buddhi aur kaushal, apna raasta banao!"); };
              }
              window.speechSynthesis.speak(u);
            });
            if (status) status.textContent = "Gaana chal raha hai — awaaz aur beat dono yahin se.";
          } else if (status) {
            status.textContent = "Is browser me awaaz nahi hai, sirf beat baj rahi hai. Bol neeche padh sakte ho.";
          }
        });
      }
      function initRefreshment() {
        renderLegendFilters();
        renderLegends();
        renderPlaylist();
        initExcitementSong();
        $("#legend-filters").addEventListener("click", function (e) {
          var btn = e.target.closest("button[data-legend-cat]");
          if (!btn) return;
          legendState.category = btn.getAttribute("data-legend-cat");
          renderLegendFilters();
          renderLegends();
        });
        $("#legend-grid").addEventListener("click", function (e) {
          var btn = e.target.closest("button[data-legend]");
          if (!btn) return;
          var id = btn.getAttribute("data-legend");
          legendState.open[id] = !legendState.open[id];
          renderLegends();
          var again = $('#legend-grid [data-legend="' + id + '"]');
          if (again) again.focus();
        });
        $("#breath-toggle").addEventListener("click", function () {
          if (breathTimer) { stopBreathing("Ruk gaya. Jab mann kare, phir shuru karo."); return; }
          var phases = [
            { label: "Saans andar lo…", cls: "breath-circle inhale" },
            { label: "Roko… shaant raho", cls: "breath-circle inhale" },
            { label: "Saans bahar chhodo…", cls: "breath-circle exhale" }
          ];
          var i = 0, count = 4;
          var btn = $("#breath-toggle");
          btn.textContent = "Stop breathing";
          btn.setAttribute("aria-pressed", "true");
          function show() {
            $("#breath-phase").textContent = phases[i].label + " (" + count + ")";
            var circle = $("#breath-circle");
            circle.className = phases[i].cls;
            circle.textContent = String(count);
          }
          show();
          breathTimer = setInterval(function () {
            count -= 1;
            if (count === 0) { i = (i + 1) % phases.length; count = 4; }
            show();
          }, 1000);
        });
        var eyeTimer = null;
        $("#eye-toggle").addEventListener("click", function () {
          var btn = $("#eye-toggle");
          if (eyeTimer) {
            clearInterval(eyeTimer); eyeTimer = null;
            $("#eye-phase").textContent = "Timer ruk gaya.";
            btn.textContent = "Start 20-second eye rest";
            btn.setAttribute("aria-pressed", "false");
            return;
          }
          var left = 20;
          btn.textContent = "Stop eye-rest timer";
          btn.setAttribute("aria-pressed", "true");
          $("#eye-phase").textContent = "20 feet door dekho… " + left + " second bache.";
          eyeTimer = setInterval(function () {
            left -= 1;
            if (left <= 0) {
              clearInterval(eyeTimer); eyeTimer = null;
              $("#eye-phase").textContent = "Ho gaya! Aankhen taazi, ab kaam par wapas.";
              btn.textContent = "Start 20-second eye rest";
              btn.setAttribute("aria-pressed", "false");
            } else {
              $("#eye-phase").textContent = "20 feet door dekho… " + left + " second bache.";
            }
          }, 1000);
        });
      }

      /* ---------------- Premium / Pro tools ----------------
         Asal flow: sign-in user manual UPI transaction / UTR ID jama karta
         hai, 72 ghante ka provisional access account par turant milta hai
         (web + app), owner verify karke approve kare to poore 30 din usi
         account par. Naye grahak ko activation code nahi chahiye; purana
         DF-PREM/DF-PRO code sirf legacy website unlock hai (client-side). */
      var PREMIUM_KEY = "dataforge.premium.activation.v1";
      var premiumState = { plan: null, lastPlanText: "", lastChecklistText: "" };
      function loadActivation() {
        /* Suraksha: browser storage ya purana format-code premium ka saboot
           nahi hai. Tools sirf account entitlement se khulte hain. */
        try { window.localStorage.removeItem(PREMIUM_KEY); } catch (err) { /* ignore */ }
        return null;
      }
      var accountPlan = null;
      window.__dfApplyAccountPlan = function (plan, status, expiresAtMs) {
        accountPlan = plan || null;
        if (plan) {
          applyActivation(plan, false);
          var when = expiresAtMs ? new Date(expiresAtMs).toLocaleString("en-IN") : "";
          setIoStatus($("#premium-code-status"),
            status === "active"
              ? ("Tools khul gaye — " + (plan === "pro" ? "Pro" : "Premium") + " tumhare account par sakriya hai" + (when ? " (" + when + " tak)" : "") + ". Dhanyavaad!")
              : ("Provisional access shuru — " + (plan === "pro" ? "Pro" : "Premium") + " tools account par khul gaye hain" + (when ? " (" + when + " tak)" : "") + ". Bhugtan ki jaanch ke baad poora mahina usi account par sakriya ho jayega."),
            true);
        } else {
          applyActivation(loadActivation(), false);
        }
      };
      function applyActivation(plan, announce) {
        premiumState.plan = plan;
        var fieldset = $("#premium-fieldset");
        fieldset.disabled = !plan;
        var proBtn = $("#pro-build");
        if (proBtn) proBtn.disabled = false;
        var offBtn = $("#offline-download");
        if (offBtn) offBtn.disabled = plan !== "pro";
        $("#pro-lock-note").textContent = plan === "pro" ? "(Pro sakriya hai)" : "(Pro chahiye — Premium se ye nahi khulega)";
        if (announce) {
          setIoStatus($("#premium-code-status"),
            plan ? ("Tools khul gaye — " + (plan === "pro" ? "Pro" : "Premium") + " is browser me sakriya hai. Dhanyavaad!")
                 : "Tools band hain. Sign in karke transaction ID jama karo — naye grahak ko activation code nahi chahiye; purana code sirf legacy website unlock hai.",
            !!plan);
        }
        if (plan) renderAnalytics();
      }
      function topicStats() {
        return DATA.dsaTopics.map(function (group) {
          var solved = group.items.filter(function (item) { return dsaState.solved[item[1]]; }).length;
          return { topic: group.topic, solved: solved, total: group.items.length };
        });
      }
      function renderAnalytics() {
        var out = $("#analytics-output");
        if (!out || !premiumState.plan) return;
        var stats = topicStats();
        var totalSolved = stats.reduce(function (a, t) { return a + t.solved; }, 0);
        var total = stats.reduce(function (a, t) { return a + t.total; }, 0);
        var weakest = stats.slice().sort(function (a, b) { return (a.solved / a.total) - (b.solved / b.total); }).slice(0, 3);
        // Column graph: har topic ki asal pragati, nakli aankda nahi.
        var chartW = Math.max(320, stats.length * 54), chartH = 150, base = 118;
        var cols = stats.map(function (t, i) {
          var pct = Math.round(t.solved / t.total * 100);
          var h = Math.max(2, pct / 100 * 96), x = 14 + i * 54;
          return '<rect x="' + x + '" y="' + (base - h) + '" width="34" height="' + h + '" rx="6" fill="#0b4fd6"></rect>' +
            '<text x="' + (x + 17) + '" y="' + (base - h - 5) + '" text-anchor="middle" font-size="11" font-weight="700">' + pct + '%</text>' +
            '<text x="' + (x + 17) + '" y="' + (base + 16) + '" text-anchor="middle" font-size="9">' + esc(String(t.topic).slice(0, 9)) + '</text>';
        }).join("");
        var graph = '<svg class="analytics-graph" viewBox="0 0 ' + chartW + ' ' + chartH + '" role="img" aria-label="DSA topic analytics graph" style="width:100%;height:auto;display:block;margin:8px 0">' +
          '<line x1="8" y1="' + base + '" x2="' + (chartW - 8) + '" y2="' + base + '" stroke="#94a3b8" stroke-width="1.5"></line>' + cols + '</svg>';
        out.innerHTML = "<p><strong>📈 Analytics graph — tumhari growth</strong></p>" + graph +
          "<p><strong>Kul:</strong> " + totalSolved + " / " + total + " solved (" + Math.round(totalSolved / total * 100) + "%)</p>" +
          stats.map(function (t) {
            var pct = Math.round(t.solved / t.total * 100);
            return "<div>" + esc(t.topic) + " — " + t.solved + "/" + t.total + " (" + pct + "%)" +
              '<div class="analytics-bar" role="progressbar" aria-label="' + esc(t.topic) + ' progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><div class="analytics-fill" style="width:' + pct + '%"></div></div></div>';
          }).join("") +
          "<p><strong>Sabse pehle in par dhyaan do:</strong> " + weakest.map(function (t) { return esc(t.topic); }).join(", ") + ".</p>";
      }
      function buildWeekPlan() {
        var goal = $("#planner-goal").value;
        var minutes = Number($("#planner-minutes").value);
        var days = Number($("#planner-days").value);
        var dayNames = ["Somvaar (Mon)", "Mangalvaar (Tue)", "Budhvaar (Wed)", "Guruvaar (Thu)", "Shukravaar (Fri)", "Shanivaar (Sat)", "Ravivaar (Sun)"];
        var focus = [
          "Concept seekho: " + goal + " ke notes/video, phir 2 aasan problem",
          "Practice: " + goal + " ke 3 problem, galtiyon ka note banao",
          "Revision: pichhle din ki galtiyan dobara solve karo",
          "Gehraai: " + goal + " ka 1 mushkil problem, 25-minute focus ke saath",
          "Mixed practice: purane topic + " + goal + " mila kar",
          "Project/portfolio: seekha hua chhote demo ya note me badlo",
          "Halka din: sirf revision aur agle hafte ki yojana"
        ];
        var lines = ["# DhiTekhne Weekly Practice Plan", "", "Goal: " + goal + " · " + minutes + " minute/day · " + days + " din/week", ""];
        for (var i = 0; i < 7; i += 1) {
          lines.push("- " + dayNames[i] + ": " + (i < days ? (minutes + " min — " + focus[i]) : "Aaram (rest day)"));
        }
        lines.push("", "Niyam: chhota roz ka kaam, bade kabhi-kabhi wale kaam se jeet-ta hai. Ek din choot jaye to agle din se phir shuru, dugna bojh nahi.");
        premiumState.lastPlanText = lines.join("\n");
        $("#planner-output").textContent = premiumState.lastPlanText;
        $("#planner-download").disabled = false;
      }

      /* Chhota QR encoder (byte mode, ECC M, version 1-10) — koi bahari
         service nahi, UPI jaankari browser se bahar nahi jaati. Rakam
         QR ke andar band hoti hai, isliye chuni rakam hi scan par aati hai. */
      function dfQrMatrix(text) {
        var ECC_PER_BLOCK = [10,16,26,18,24,16,18,22,22,26];
        var NUM_BLOCKS = [1,1,1,2,2,4,4,4,5,5];
        var TOTAL_CW = [26,44,70,100,134,172,196,242,292,346];
        var ALIGN = [[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50]];
        var REMAINDER = [0,7,7,7,7,7,0,0,0,0];
        var bytes = [];
        var utf8 = unescape(encodeURIComponent(text));
        for (var bi = 0; bi < utf8.length; bi++) bytes.push(utf8.charCodeAt(bi));
        var version = 0, dataCw = 0;
        for (var v = 1; v <= 10; v++) {
          var dc = TOTAL_CW[v-1] - ECC_PER_BLOCK[v-1] * NUM_BLOCKS[v-1];
          var capBits = dc * 8 - 4 - (v <= 9 ? 8 : 16);
          if (bytes.length * 8 <= capBits) { version = v; dataCw = dc; break; }
        }
        if (!version) throw new Error("QR text too long");
        var bits = [];
        function pushBits(val, len) { for (var i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); }
        pushBits(4, 4); pushBits(bytes.length, version <= 9 ? 8 : 16);
        bytes.forEach(function (b) { pushBits(b, 8); });
        var cap = dataCw * 8;
        pushBits(0, Math.min(4, cap - bits.length));
        while (bits.length % 8) bits.push(0);
        var data = [];
        for (var i = 0; i < bits.length; i += 8) {
          var byte = 0; for (var j = 0; j < 8; j++) byte = (byte << 1) | bits[i+j];
          data.push(byte);
        }
        for (var pad = 0xEC; data.length < dataCw; pad ^= 0xEC ^ 0x11) data.push(pad);
        // Galois field tables
        var EXP = new Array(512), LOG = new Array(256), x = 1;
        for (var e = 0; e < 255; e++) { EXP[e] = x; LOG[x] = e; x <<= 1; if (x & 0x100) x ^= 0x11D; }
        for (var e2 = 255; e2 < 512; e2++) EXP[e2] = EXP[e2 - 255];
        function gfMul(a, b) { return a && b ? EXP[LOG[a] + LOG[b]] : 0; }
        function rsDivisor(deg) {
          var result = []; for (var i = 0; i < deg - 1; i++) result.push(0); result.push(1);
          var root = 1;
          for (var i2 = 0; i2 < deg; i2++) {
            for (var j2 = 0; j2 < result.length; j2++) {
              result[j2] = gfMul(result[j2], root);
              if (j2 + 1 < result.length) result[j2] ^= result[j2 + 1];
            }
            root = gfMul(root, 2);
          }
          return result;
        }
        function rsRemainder(dat, div) {
          var result = div.map(function () { return 0; });
          dat.forEach(function (b) {
            var factor = b ^ result.shift(); result.push(0);
            div.forEach(function (coef, idx) { result[idx] ^= gfMul(coef, factor); });
          });
          return result;
        }
        var ecLen = ECC_PER_BLOCK[version-1], numBlocks = NUM_BLOCKS[version-1];
        var shortLen = Math.floor(dataCw / numBlocks), longBlocks = dataCw % numBlocks;
        var blocks = [], k = 0, div = rsDivisor(ecLen);
        for (var blk = 0; blk < numBlocks; blk++) {
          var len = shortLen + (blk >= numBlocks - longBlocks ? 1 : 0);
          var blockData = data.slice(k, k + len); k += len;
          blocks.push({ data: blockData, ecc: rsRemainder(blockData, div) });
        }
        var resultCw = [];
        var maxData = Math.max.apply(null, blocks.map(function (b) { return b.data.length; }));
        for (var ci = 0; ci < maxData; ci++) blocks.forEach(function (b) { if (ci < b.data.length) resultCw.push(b.data[ci]); });
        for (var ei = 0; ei < ecLen; ei++) blocks.forEach(function (b) { resultCw.push(b.ecc[ei]); });
        var allBits = [];
        resultCw.forEach(function (b) { for (var i3 = 7; i3 >= 0; i3--) allBits.push((b >>> i3) & 1); });
        for (var ri = 0; ri < REMAINDER[version-1]; ri++) allBits.push(0);
        var size = version * 4 + 17;
        var modules = [], isFunc = [];
        for (var y = 0; y < size; y++) { modules.push(new Array(size).fill(false)); isFunc.push(new Array(size).fill(false)); }
        function setFunc(xx, yy, dark) {
          if (xx >= 0 && xx < size && yy >= 0 && yy < size) { modules[yy][xx] = !!dark; isFunc[yy][xx] = true; }
        }
        for (var ti = 0; ti < size; ti++) { setFunc(6, ti, ti % 2 === 0); setFunc(ti, 6, ti % 2 === 0); }
        function finder(cx, cy) {
          for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) {
            var dist = Math.max(Math.abs(dx), Math.abs(dy));
            setFunc(cx + dx, cy + dy, dist !== 2 && dist !== 4);
          }
        }
        finder(3, 3); finder(size - 4, 3); finder(3, size - 4);
        var centers = ALIGN[version-1];
        centers.forEach(function (cy) { centers.forEach(function (cx) {
          if ((cx === centers[0] && cy === centers[0]) ||
              (cx === centers[0] && cy === centers[centers.length-1]) ||
              (cx === centers[centers.length-1] && cy === centers[0])) return;
          for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++)
            setFunc(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
        }); });
        // Reserve format bits (values drawn per mask) and dark module
        for (var fi = 0; fi < 6; fi++) setFunc(8, fi, false);
        setFunc(8, 7, false); setFunc(8, 8, false); setFunc(7, 8, false);
        for (var fj = 0; fj < 6; fj++) setFunc(fj, 8, false);
        for (var fk = 0; fk < 8; fk++) setFunc(size - 1 - fk, 8, false);
        for (var fl = 0; fl < 7; fl++) setFunc(8, size - 7 + fl, false);
        setFunc(8, size - 8, true);
        if (version >= 7) {
          var vrem = version;
          for (var vi = 0; vi < 12; vi++) vrem = (vrem << 1) ^ ((vrem >>> 11) * 0x1F25);
          var vbits = (version << 12) | vrem;
          for (var vj = 0; vj < 18; vj++) {
            var dark = ((vbits >>> vj) & 1) !== 0;
            setFunc(size - 11 + (vj % 3), Math.floor(vj / 3), dark);
            setFunc(Math.floor(vj / 3), size - 11 + (vj % 3), dark);
          }
        }
        // Place data bits zigzag
        var bitIdx = 0;
        for (var right = size - 1; right >= 1; right -= 2) {
          if (right === 6) right = 5;
          for (var vert = 0; vert < size; vert++) {
            for (var jj = 0; jj < 2; jj++) {
              var xx = right - jj;
              var upward = ((right + 1) & 2) === 0;
              var yy = upward ? size - 1 - vert : vert;
              if (!isFunc[yy][xx]) {
                modules[yy][xx] = bitIdx < allBits.length ? allBits[bitIdx] === 1 : false;
                bitIdx++;
              }
            }
          }
        }
        function maskBit(mask, xx, yy) {
          switch (mask) {
            case 0: return (xx + yy) % 2 === 0;
            case 1: return yy % 2 === 0;
            case 2: return xx % 3 === 0;
            case 3: return (xx + yy) % 3 === 0;
            case 4: return (Math.floor(xx / 3) + Math.floor(yy / 2)) % 2 === 0;
            case 5: return (xx * yy) % 2 + (xx * yy) % 3 === 0;
            case 6: return ((xx * yy) % 2 + (xx * yy) % 3) % 2 === 0;
            default: return ((xx + yy) % 2 + (xx * yy) % 3) % 2 === 0;
          }
        }
        function drawFormat(m, mask) {
          var dataBits = mask; // ECC M format indicator = 00
          var rem = dataBits;
          for (var i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
          var bitsF = ((dataBits << 10) | rem) ^ 0x5412;
          function getBit(idx) { return ((bitsF >>> idx) & 1) !== 0; }
          for (var i1 = 0; i1 <= 5; i1++) m[i1][8] = getBit(i1);
          m[7][8] = getBit(6); m[8][8] = getBit(7); m[8][7] = getBit(8);
          for (var i2 = 9; i2 < 15; i2++) m[8][14 - i2] = getBit(i2);
          for (var i3 = 0; i3 < 8; i3++) m[8][size - 1 - i3] = getBit(i3);
          for (var i4 = 8; i4 < 15; i4++) m[size - 15 + i4][8] = getBit(i4);
          m[size - 8][8] = true;
        }
        function penalty(m) {
          var score = 0, yy, xx;
          // Adjacent modules in row/column
          for (yy = 0; yy < size; yy++) {
            var runColor = m[yy][0], runLen = 1;
            for (xx = 1; xx < size; xx++) {
              if (m[yy][xx] === runColor) runLen++;
              else { if (runLen >= 5) score += runLen - 2; runColor = m[yy][xx]; runLen = 1; }
            }
            if (runLen >= 5) score += runLen - 2;
          }
          for (xx = 0; xx < size; xx++) {
            var rc = m[0][xx], rl = 1;
            for (yy = 1; yy < size; yy++) {
              if (m[yy][xx] === rc) rl++;
              else { if (rl >= 5) score += rl - 2; rc = m[yy][xx]; rl = 1; }
            }
            if (rl >= 5) score += rl - 2;
          }
          // 2x2 blocks
          for (yy = 0; yy < size - 1; yy++) for (xx = 0; xx < size - 1; xx++)
            if (m[yy][xx] === m[yy][xx+1] && m[yy][xx] === m[yy+1][xx] && m[yy][xx] === m[yy+1][xx+1]) score += 3;
          // Finder-like patterns
          function finderPenalty(line) {
            var s = 0;
            for (var i = 0; i + 7 <= line.length; i++) {
              var pat = line.slice(i, i + 7).map(function (b) { return b ? 1 : 0; }).join("");
              if (pat !== "1011101") continue;
              var before = i >= 4 && line.slice(i - 4, i).every(function (b) { return !b; });
              var after = i + 11 <= line.length && line.slice(i + 7, i + 11).every(function (b) { return !b; });
              if (before || after) s += 40;
            }
            return s;
          }
          for (yy = 0; yy < size; yy++) score += finderPenalty(m[yy]);
          for (xx = 0; xx < size; xx++) score += finderPenalty(m.map(function (row) { return row[xx]; }));
          // Balance
          var dark = 0;
          m.forEach(function (row) { row.forEach(function (b) { if (b) dark++; }); });
          var total = size * size;
          var k = Math.ceil(Math.abs(dark * 20 - total * 10) / total) - 1;
          if (k > 0) score += k * 10;
          return score;
        }
        var best = null, bestScore = Infinity;
        for (var mask = 0; mask < 8; mask++) {
          var trial = modules.map(function (row, yy) {
            return row.map(function (dark, xx) {
              return (!isFunc[yy][xx] && maskBit(mask, xx, yy)) ? !dark : dark;
            });
          });
          drawFormat(trial, mask);
          var sc = penalty(trial);
          if (sc < bestScore) { bestScore = sc; best = trial; }
        }
        return best;
      }
      function dfDrawQr(canvas, text) {
        var matrix = dfQrMatrix(text);
        var n = matrix.length, quiet = 4, scale = 8;
        canvas.width = (n + quiet * 2) * scale;
        canvas.height = (n + quiet * 2) * scale;
        var ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#111111";
        for (var y = 0; y < n; y++) for (var x = 0; x < n; x++)
          if (matrix[y][x]) ctx.fillRect((x + quiet) * scale, (y + quiet) * scale, scale, scale);
        return matrix;
      }

      /* Apna payment gateway session: QR sirf Bhugtan karo dabane par
         10 minute ke liye sakriya hota hai. Plan/coupon/tareeka badalte
         hi purana QR band — galat rakam wala QR kabhi nahi dikhta. */
      var paySession = { timer: null, expiresAt: 0, amount: 0, plan: "" };
      function upiUri(amount, plan) {
        return "upi://pay?pa=shuklakrishraj@nyes&pn=KRISHRAJ%20SHUKLA&am=" + amount +
          "&cu=INR&tn=" + encodeURIComponent("DhiTekhne " + plan);
      }
      function stopPaySession(message) {
        if (paySession.timer) clearInterval(paySession.timer);
        paySession.timer = null; paySession.expiresAt = 0;
        var box = $("#pay-session"); if (box) box.hidden = true;
        if (message) setIoStatus($("#pay-session-status"), message, false);
      }
      function startPaySession(a) {
        var box = $("#pay-session"), canvas = $("#pay-qr-canvas");
        if (!box || !canvas) return;
        var uri = upiUri(a.total, a.plan);
        try { dfDrawQr(canvas, uri); }
        catch (e) { setIoStatus($("#pay-session-status"), "QR nahi ban paya — UPI ID se bhugtan karo ya phir koshish karo.", false); return; }
        paySession.amount = a.total; paySession.plan = a.plan;
        paySession.expiresAt = Date.now() + 10 * 60 * 1000;
        box.hidden = false;
        $("#pay-session-title").textContent = a.plan + " · ₹" + a.total + " · QR sakriya hai";
        $("#pay-qr-caption").innerHTML = "QR scan karo · " + a.plan + " ₹" + a.total + "<br/>Naam jaancho: KRISHRAJ SHUKLA";
        var link = $("#pay-session-upi");
        link.href = uri;
        link.textContent = "UPI app me ₹" + a.total + " bhugtan karo";
        setIoStatus($("#pay-session-status"), "QR 10 minute ke liye sakriya hai — rakam ₹" + a.total + " QR me band hai.", true);
        function tickCountdown() {
          var left = Math.max(0, Math.ceil((paySession.expiresAt - Date.now()) / 1000));
          var mm = String(Math.floor(left / 60)).padStart(2, "0");
          var ss = String(left % 60).padStart(2, "0");
          var el = $("#pay-countdown"); if (el) el.textContent = mm + ":" + ss;
          if (left <= 0) stopPaySession("QR ka samay khatam ho gaya. Bhugtan karna ho to plan jaanch kar phir Bhugtan karo dabao — naya 10-minute QR banega.");
        }
        if (paySession.timer) clearInterval(paySession.timer);
        tickCountdown();
        paySession.timer = setInterval(tickCountdown, 500);
        box.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      function refreshCouponPrices() {
        stopPaySession("");
        var sel = $("#premium-plan");
        if (sel) {
          sel.options[0].value = "Premium ₹" + premiumAmount() + "/month";
          sel.options[0].textContent = "Premium — ₹" + premiumAmount() + "/month";
          sel.options[1].value = "Pro ₹" + proAmount() + "/month";
          sel.options[1].textContent = "Pro — ₹" + proAmount() + "/month";
        }
        renderPlans();
        refreshCheckoutSummary();
      }
      function checkoutAmounts() {
        var planSel = $("#checkout-plan");
        var isPro = planSel && planSel.value === "PRO";
        var list = isPro ? 499 : 199;
        var discount = couponApplied ? (isPro ? 100 : 50) : 0;
        return { isPro: isPro, plan: isPro ? "Pro" : "Premium", list: list, discount: discount, total: list - discount };
      }
      function refreshCheckoutSummary() {
        var box = $("#checkout-summary");
        if (!box) return;
        var a = checkoutAmounts();
        var methodSel = $("#checkout-method");
        var method = methodSel ? methodSel.value : "UPI";
        box.textContent = a.plan + ": keemat ₹" + a.list + (a.discount ? " − coupon chhoot ₹" + a.discount : " − chhoot ₹0") + " = kul ₹" + a.total + " · Tareeka: " + (method === "UPI" ? "UPI (asal)" : method + " (Razorpay DEMO, asal paisa nahi lagega)");
        var notify = $("#checkout-notify");
        if (notify) {
          var subject = "DhiTekhne purchase jaankari — " + a.plan + " ₹" + a.total + (method === "UPI" ? "" : " (DEMO)");
          var body = "Namaste,\n\nDhiTekhne purchase ki poori jaankari:\nPlan: " + a.plan + "\nKeemat: ₹" + a.list + "\nCoupon: " + (couponApplied ? "DEMOVIDEO" : "koi nahi") + "\nChhoot: ₹" + a.discount + "\nKul rakam: ₹" + a.total + "\nBhugtan ka tareeka: " + method + (method === "UPI" ? " (asal)" : " (Razorpay DEMO — asal paisa nahi laga, ye asal purchase nahi hai)") + "\nTransaction ID: (bhugtan ke baad yahan likho)\nMera email: (apna account email likho)\n\nDhanyavaad.";
          notify.href = "mailto:krishrajshukla@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
        }
      }
      /* Alag payment page: Plans par click karne ke baad hi khulta hai,
         QR sirf isi page par dikhta hai. Band karne par QR bhi band. */
      var paymentLastFocus = null;
      function openPaymentPage(plan) {
        var checkoutSel = $("#checkout-plan");
        if (plan && checkoutSel && checkoutSel.value !== plan) {
          checkoutSel.value = plan;
          checkoutSel.dispatchEvent(new Event("change"));
        }
        paymentLastFocus = document.activeElement;
        $("#payment-modal").hidden = false;
        refreshCheckoutSummary();
        var closeBtn = $("#payment-close");
        if (closeBtn) closeBtn.focus();
      }
      function closePaymentPage() {
        stopPaySession("");
        $("#payment-modal").hidden = true;
        if (paymentLastFocus && paymentLastFocus.focus) paymentLastFocus.focus();
      }
      function initPremium() {
        document.querySelectorAll("[data-open-payment]").forEach(function (btn) {
          btn.addEventListener("click", function () { openPaymentPage(btn.getAttribute("data-open-payment")); });
        });
        var paymentClose = $("#payment-close"), paymentBack = $("#payment-back"), paymentModal = $("#payment-modal");
        if (paymentClose) paymentClose.addEventListener("click", closePaymentPage);
        if (paymentBack) paymentBack.addEventListener("click", closePaymentPage);
        if (paymentModal) paymentModal.addEventListener("click", function (e) { if (e.target === this) closePaymentPage(); });
        document.addEventListener("keydown", function (e) {
          if (e.key === "Escape" && paymentModal && !paymentModal.hidden) closePaymentPage();
        });
        var couponApply = $("#coupon-apply"), couponRemove = $("#coupon-remove"), couponInput = $("#coupon-code");
        if (couponApply) couponApply.addEventListener("click", function () {
          var code = (couponInput.value || "").trim().toUpperCase().replace(/[\s-]/g, "");
          if (code === "DEMOVIDEO") {
            couponApplied = true;
            couponInput.disabled = true;
            couponApply.hidden = true;
            couponRemove.hidden = false;
            refreshCouponPrices();
            setIoStatus($("#coupon-status"), "Coupon lag gaya — Premium ab ₹149, Pro ab ₹399. UPI button se kam rakam hi bhejo.", true);
          } else {
            setIoStatus($("#coupon-status"), "Ye coupon code sahi nahi laga — keemat wahi hai. Code jaanch kar phir koshish karo.", false);
          }
        });
        if (couponRemove) couponRemove.addEventListener("click", function () {
          couponApplied = false;
          couponInput.disabled = false;
          couponInput.value = "";
          couponApply.hidden = false;
          couponRemove.hidden = true;
          refreshCouponPrices();
          setIoStatus($("#coupon-status"), "Coupon hat gaya — keemat Premium ₹199, Pro ₹499 hai.", true);
        });
        var checkoutPlan = $("#checkout-plan"), checkoutMethod = $("#checkout-method");
        if (checkoutPlan) checkoutPlan.addEventListener("change", function () { stopPaySession(""); refreshCheckoutSummary(); });
        if (checkoutMethod) checkoutMethod.addEventListener("change", function () { stopPaySession(""); refreshCheckoutSummary(); });
        var checkoutPay = $("#checkout-pay");
        if (checkoutPay) checkoutPay.addEventListener("click", function () {
          var a = checkoutAmounts();
          var method = checkoutMethod ? checkoutMethod.value : "UPI";
          if (method === "UPI") {
            startPaySession(a);
          } else {
            stopPaySession("");
            var demo = $("#razorpay-demo");
            if (demo) demo.hidden = false;
            var ds = $("#razorpay-demo-summary");
            if (ds) ds.textContent = "DEMO: " + a.plan + " ₹" + a.list + " − chhoot ₹" + a.discount + " = ₹" + a.total + " · " + method + " · Asal paisa nahi lagega.";
            setIoStatus($("#razorpay-demo-status"), "", true);
          }
        });
        var demoPay = $("#razorpay-demo-pay");
        if (demoPay) demoPay.addEventListener("click", function () {
          var a = checkoutAmounts();
          setIoStatus($("#razorpay-demo-status"), "DEMO safal dikhaya gaya — ye asal purchase nahi hai, paisa nahi kata aur Premium sakriya nahi hua. Asal bhugtan UPI se karo ya Razorpay judne ka intezaar karo.", true);
        });
        var demoClose = $("#razorpay-demo-close");
        if (demoClose) demoClose.addEventListener("click", function () { var d = $("#razorpay-demo"); if (d) d.hidden = true; });
        refreshCheckoutSummary();
        var sessionClose = $("#pay-session-close");
        if (sessionClose) sessionClose.addEventListener("click", function () { stopPaySession("QR band kar diya gaya hai."); });
        var copyBtn = $("#copy-upi");
        if (copyBtn) copyBtn.addEventListener("click", function () {
          var id = "shuklakrishraj@nyes";
          function done() { setIoStatus($("#copy-upi-status"), "UPI ID copy ho gayi. Apne UPI app me paste karo, naam KRISHRAJ SHUKLA jaanch kar sirf chuni rakam ₹" + (paySession.amount || checkoutAmounts().total) + " bhejo.", true); }
          if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(id).then(done, function () { setIoStatus($("#copy-upi-status"), "Copy nahi hua — QR scan kar lo ya UPI button dabao.", false); }); }
          else { setIoStatus($("#copy-upi-status"), "Copy nahi hua — QR scan kar lo ya UPI app wala button dabao.", false); }
        });
        $("#planner-goal").innerHTML = DATA.dsaTopics.map(function (g) {
          return '<option value="' + esc(g.topic) + '">DSA — ' + esc(g.topic) + '</option>';
        }).join("") + DATA.fields.map(function (f) {
          return '<option value="' + esc(f.label) + '">' + esc(f.label) + ' (Field Lab)</option>';
        }).join("");
        $("#pro-problem").innerHTML = DATA.fieldProblems.map(function (p) {
          return '<option value="' + esc(p.id) + '">' + esc(p.title) + '</option>';
        }).join("");

        $("#premium-activate-form").addEventListener("submit", function (e) {
          e.preventDefault();
          var plan = $("#premium-plan").value;
          var email = $("#premium-email").value.trim();
          var txn = $("#premium-txn").value.trim();
          var errorEl = $("#premium-form-error");
          var problem = "";
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) problem = "Sahi account email likho — wahi email jo sign in me use kiya hai; access usi account par sakriya hoga.";
          else if (txn.length < 6) problem = "UPI transaction / UTR ID likho (kam se kam 6 akshar). Payment pehle Plans section ke UPI button se karo.";
          if (problem) {
            errorEl.hidden = false;
            errorEl.textContent = problem;
            setIoStatus($("#premium-form-status"), "", false);
            return;
          }
          errorEl.hidden = true;
          var planKey = /pro/i.test(plan) ? "PRO" : "PREMIUM";
          if (window.__dfPremiumSubmit) {
            setIoStatus($("#premium-form-status"), "Transaction ID account se jod rahe hain…", true);
            window.__dfPremiumSubmit(planKey, txn, couponApplied ? "DEMOVIDEO" : "").then(function (result) {
              if (result === "provisional") {
                setIoStatus($("#premium-form-status"), "Ho gaya — provisional access tumhare account par turant shuru ho gaya hai (72 ghante). Bhugtan ki jaanch ke baad poora mahina usi account par sakriya ho jayega.", true);
              } else if (result === "duplicate") {
                setIoStatus($("#premium-form-status"), "Ye transaction ID pehle jama ho chuki hai. Agar ye tumhara bhugtan hai to Help & Feedback se batao.", false);
              } else if (result === "signin") {
                setIoStatus($("#premium-form-status"), "Pehle sign in karo — access tumhare account par sakriya hoga. Sign in ke baad wahi transaction ID phir jama karna.", false);
                var signinBtn = $("#signin-open"); if (signinBtn) signinBtn.click();
              } else {
                setIoStatus($("#premium-form-status"), "Transaction ID account me save ho gayi. Bhugtan ki jaanch ke baad access sakriya hoga.", true);
              }
            }).catch(function () {
              setIoStatus($("#premium-form-status"), "Transaction ID jama nahi hui — internet jaanch kar phir koshish karo, ya Help & Feedback se batao.", false);
            });
            return;
          }
          var subject = "DhiTekhne " + plan + " activation — transaction " + txn;
          var body = "Namaste,\n\nMaine DhiTekhne " + plan + " ke liye UPI payment kiya hai.\n" +
            "Mera email: " + email + "\nUPI transaction / UTR ID: " + txn + "\n\n" +
            "Kripya jaanch karke mere account par activation kar dijiye.\nDhanyavaad.";
          setIoStatus($("#premium-form-status"), "Account seva abhi load nahi hui — email app khul raha hai, email bhej do.", true);
          window.location.href = "mailto:krishrajshukla@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
        });

        $("#premium-unlock").addEventListener("click", function () {
          setIoStatus($("#premium-code-status"), "Activation code se tools nahi khulte. Sign in karke UPI transaction / UTR ID jama karein — access aapke account par sakriya hoga. Purana code ho to Help & Feedback se bataein, hum account par jaanch karke sakriya karenge.", false);
        });

        $("#planner-build").addEventListener("click", buildWeekPlan);
        $("#planner-download").addEventListener("click", function () {
          if (premiumState.lastPlanText) downloadFile("dhitekhne-week-plan.md", premiumState.lastPlanText, "text/markdown");
        });
        $("#analytics-refresh").addEventListener("click", renderAnalytics);

        $("#cert-build").addEventListener("click", function () {
          var name = $("#cert-name").value.trim();
          if (name.length < 2) { try { name = (JSON.parse(localStorage.getItem("df-profile") || "{}").name || "").trim(); } catch (e) {} }
          if (name.length < 2) {
            setIoStatus($("#cert-status"), "Certificate ke liye pehle Mera Profile bhar kar share karo, ya yahan naam likho — wahi naam certificate par aayega.", false);
            return;
          }
          var solved = Object.keys(dsaState.solved).length;
          var total = dsaProblems.length;
          var stats = topicStats().filter(function (t) { return t.solved > 0; })
            .sort(function (a, b) { return b.solved - a.solved; }).slice(0, 3)
            .map(function (t) { return t.topic; }).join(", ") || "abhi shuruaat";
          var today = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
          var area = $("#cert-area");
          area.innerHTML = '<p class="legend-cat">DhiTekhne · From Learning to Engineering</p>' +
            '<h4>Certificate of Progress</h4>' +
            '<p>Ye pramanit kiya jata hai ki</p><h4>' + esc(name) + '</h4>' +
            '<p>ne DhiTekhne par <strong>' + solved + ' / ' + total + ' DSA problems</strong> solve kiye hain.</p>' +
            '<p>Sabse mazboot topics: ' + esc(stats) + '</p>' +
            '<p>' + esc(today) + ' · Ye self-progress certificate hai, kisi sanstha ki degree nahi.</p>';
          area.hidden = false;
          $("#cert-print").disabled = false;
          setIoStatus($("#cert-status"), "Certificate taiyaar hai — Print / save as PDF dabao.", true);
        });
        $("#cert-print").addEventListener("click", function () { window.print(); });

        $("#offline-download").addEventListener("click", function () {
          var pack = {
            app: "DhiTekhne",
            type: "offline-pack",
            version: 1,
            exportedAt: new Date().toISOString(),
            progress: progressPayload(),
            weekPlan: premiumState.lastPlanText || "(Planner se plan banao, phir pack download karo — plan isme jud jayega.)",
            pathway: { field: pathState.field, experience: pathState.exp, hoursPerWeek: pathState.hours, knowledge: pathState.knowledge }
          };
          downloadFile("dhitekhne-offline-pack.json", JSON.stringify(pack, null, 2));
          setIoStatus($("#offline-status"), "Offline pack download ho gaya. Progress wapas laane ke liye DSA section ka Import use karo (pack ke andar ka progress bhi chalega).", true);
        });

        $("#pro-build").addEventListener("click", function () {
          if (premiumState.plan !== "pro") {
            $("#pro-output").textContent = "Ye Pro tool hai — Pro access account par sakriya hone par khulega. Plans me sign in karke transaction ID jama karein; naye grahak ko activation code nahi chahiye.";
            return;
          }
          var p = DATA.fieldProblems.find(function (x) { return x.id === $("#pro-problem").value; }) || DATA.fieldProblems[0];
          var lines = [
            "# Pro Deep Playbook — " + p.title,
            "",
            "Situation: " + p.situation,
            "Difficulty: " + p.difficulty + " · " + p.impact,
            "",
            "## Pehle socho (assumptions)",
            "- Kaunsi cheez tum maan kar chal rahe ho jo galat ho sakti hai? Use likho.",
            "- Sabse sasta test kya hai jo is assumption ko tod ya saabit kare?",
            "",
            "## Baseline pehle",
            "- Sabse simple tareeka (threshold / niyam / haath ka hisaab) pehle banao aur measure karo.",
            "- Bina baseline ke 'behtar' shabd ka koi matlab nahi.",
            "",
            "## Approach",
          ].concat(p.approach.map(function (step, i) { return (i + 1) + ". " + step; })).concat([
            "",
            "## Datasets (legal, public)",
          ]).concat((p.datasets || []).map(function (d) { return "- " + d.name + " — " + d.url; })).concat([
            "",
            "## Tools", p.tools || "",
            "",
            "## Expected output", p.expectedOutput || "",
            "",
            "## Advanced evaluation checklist",
            "- [ ] " + (p.evaluation || ""),
            "- [ ] Galti ke dono prakar gine: jhootha alarm aur chooka hua case.",
            "- [ ] Data leakage jaancha: future ki jaankari feature/note me to nahi?",
            "- [ ] Failure mode likha: sensor/data/system fail ho to kya hoga?",
            "- [ ] Suraksha aur privacy: kisi ka niji data to nahi use ho raha?",
            "- [ ] Doosra vyakti tumhare note se kaam dohra sakta hai?",
            "",
            "## Portfolio kahani (5 line)",
            "Samasya → kya measure kiya → baseline → kya banaya → result aur seema. Aankde wahi likho jo sach me measure kiye."
          ]);
          premiumState.lastChecklistText = lines.join("\n");
          $("#pro-output").textContent = premiumState.lastChecklistText;
          $("#pro-download").disabled = false;
        });
        $("#pro-download").addEventListener("click", function () {
          if (premiumState.lastChecklistText) downloadFile("dhitekhne-pro-playbook.md", premiumState.lastChecklistText, "text/markdown");
        });

        applyActivation(loadActivation(), false);
        if (premiumState.plan) {
          setIoStatus($("#premium-code-status"), "Is browser me " + (premiumState.plan === "pro" ? "Pro" : "Premium") + " pehle se sakriya hai.", true);
        }
        window.__dfPremiumReady = true;
      }

      /* ================= Wanda AI helper ================= */
      var WANDA_ONLINE_KEY = "dataforge.wanda.online";
      var wandaBusy = false;
      var wandaHistory = [];
      var wandaCompeteRendered = false;

      var WANDA_AI_PEERS = [
        { name: "Wanda (this site)", self: true, best: "DhiTekhne guide: fields, problems, DSA, pathways and plans", price: "Free", note: "Yes — built-in knowledge works offline; online questions use free community AI endpoints or your own key. Knows DhiTekhne's 5 fields, 45 coding resources, 100 DSA problems and 5 pathway maps." },
        { name: "ChatGPT (OpenAI)", best: "General chat, coding help, writing and brainstorming", price: "Free tier + paid plans", note: "Online only; broad general assistant, not connected to DhiTekhne progress." },
        { name: "Google Gemini", best: "Google ecosystem, multimodal questions and research", price: "Free tier + paid plans", note: "Online only; integrates with Google apps, not DhiTekhne content." },
        { name: "Claude (Anthropic)", best: "Long-form reasoning, coding and careful writing", price: "Free tier + paid plans", note: "Online only; strong analysis and writing, not tied to DhiTekhne." },
        { name: "Perplexity", best: "Web research with cited sources", price: "Free tier + paid Pro", note: "Online only; good for current facts and cited links." },
        { name: "Khanmigo (Khan Academy)", best: "Guided tutoring for school and college subjects", price: "Paid (Khan Academy)", note: "Online only; tutor-style hints, not an engineering career explorer." },
        { name: "GitHub Copilot", best: "Code completion and chat inside your editor", price: "Free tier + paid plans", note: "Works in IDEs; best for writing code, not exploring fields or study maps." }
      ];

      var WANDA_PLATFORMS = [
        { name: "freeCodeCamp", focus: "Free coding curriculum, projects and certifications", relation: "Complementary — Coding Library links to freeCodeCamp videos." },
        { name: "LeetCode", focus: "DSA interview practice", relation: "Embedded — every DSA Practice problem links to LeetCode." },
        { name: "HackerRank", focus: "Coding practice and skill assessments", relation: "Linked from Coding Library and Field Explorer resources." },
        { name: "Kaggle", focus: "Datasets, notebooks and ML competitions", relation: "Complementary for AI/ML portfolio projects." },
        { name: "OSSU", focus: "Open-source computer science curriculum", relation: "Linked from Field Explorer as a self-study trail." },
        { name: "Coursera / NPTEL", focus: "Structured university-level courses", relation: "Complementary for deeper theory and credentials." },
        { name: "GATE Overflow", focus: "GATE exam questions and discussions", relation: "Useful for GATE CS/DA prep; the DhiTekhne Android app adds GATE drills." }
      ];

      var WANDA_PROBLEM_KEYS = {
        "fair-queue": /(traffic|booking|queue|rate limit|retry|latency|overload|spike)/,
        "motor-health": /(motor|factory|predictive maintenance|machine fault|maintenance|vibration and temperature)/,
        "battery-drift": /(battery|thermal warning|voltage|safe range)/,
        "fan-vibration": /(fan|bearing|ventilation)/,
        "street-flooding": /(flood|repav|street|drain|runoff|water pooling)/
      };

      var WANDA_PROBLEM_SHORT = {
        "fair-queue": "traffic spike",
        "motor-health": "motor fault",
        "battery-drift": "battery pack",
        "fan-vibration": "fan vibration",
        "street-flooding": "street flooding"
      };

      var WANDA_DSA_KEYS = [
        ["Arrays & hashing", /(array|hash|anagram|duplicate|two sum|subarray|prefix sum)/],
        ["Two pointers", /(two pointer|two-pointer|palindrome|3sum|container|trapping rain|remove duplicates from sorted)/],
        ["Sliding window", /(sliding window|longest substring|window)/],
        ["Stack", /(stack|parenthes|valid parentheses|car fleet|histogram)/],
        ["Binary search", /(binary search|rotated sorted|search in rotated|koko|median of two)/],
        ["Linked lists", /(linked list|linkedlist|merge two sorted|reverse list|reorder)/],
        ["Trees", /(tree|bst|inorder|binary tree|level order|ancestor)/],
        ["Heaps", /(heap|priority queue|kth largest|kth smallest|top k|median.*(stream|data))|top k/],
        ["Backtracking & tries", /(backtrack|trie|permutation|combination|subset|word search|n-queens|n queens)/],
        ["Graphs", /(graph|bfs|dfs|island|course schedule|clone|alien dictionary|network)/],
        ["Dynamic programming", /(dynamic programming|\bdp\b|knapsack|coin change|edit distance|climbing stairs|house robber|longest increasing)/],
        ["Greedy & intervals", /(greedy|interval|meeting|jump game|gas station|partition labels)/],
        ["Bit & math", /(bit|xor|prime|number of 1 bits|power of|happy number|roman)/]
      ];

      function wandaLink(url, label) {
        return '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + ' ↗</a>';
      }

      function wandaDefaultSuggestions() {
        var l = (typeof wandaLang === "function") ? wandaLang() : "hinglish";
        if (l === "hindi") return ["मुझे कौन-सी field शुरू करनी चाहिए?", "GATE की तैयारी कैसे करूँ?", "Python कैसे सीखूँ?", "तुम क्या कर सकती हो?"];
        if (l === "english") return ["Which field should I start with?", "How do I prepare for GATE?", "How do I learn Python?", "What can you do?"];
        return ["Mujhe kaunsi field shuru karni chahiye?", "GATE ki taiyaari kaise karu?", "Python kaise seekhu?", "Tum kya kar sakti ho?"];
      }
      function wandaUserFirstName() {
        try {
          var n = (localStorage.getItem("df-user-name") || "").trim().split(/\s+/)[0] || "";
          return n.slice(0, 30);
        } catch (e) { return ""; }
      }
      function wandaCasualAnswer(raw) {
        var t = String(raw || "").trim().toLowerCase().replace(/\s+/g, " ");
        var l = wandaLang();
        var pick = function (en, hi, hg) { return l === "english" ? en : (l === "hindi" ? hi : hg); };
        var wName = wandaUserFirstName();
        var namePart = wName ? ", " + wName : "";
        var sug = [];
        /* Greeting ke saath asal sawal ho ("How are you? What can you
           help me with?") to sirf greeting par mat ruko — core jawab
           greeting jodkar dega (2026-12-22 11:20 jaanch). */
        if ((/^(how are (you|u)|how r u|how'?s it going|how is it going|kya haal( hai)?|kaise ho|kaisi ho|क्या हाल( है)?|कैसे हो|कैसी हो)[\s?!.]*$/.test(t) || /\b(how are you|kya haal hai|kaise ho|क्या हाल है|कैसे हो)\b/.test(t) && t.length < 40)
            && !/(what can you|how (can|do) you help|kya kar sakti|kya madad|madad|मदद|क्या कर सकती|python|पायथन|\bgate\b|data science|डेटा साइंस|data engineer|डेटा इंजीनियर|machine learning|मशीन लर्निंग|premium|man nahi|mann nahi|kya hai|क्या है|what is|explain|samjhao)/.test(t))
          return { html: "<p>" + pick("I'm doing well, thank you! How are you" + namePart + "?", "मैं ठीक हूँ, धन्यवाद! आप कैसे हैं" + namePart + "?", "Main theek hu, shukriya! Tum kaise ho" + namePart + "?") + "</p>", suggestions: sug };
        if (/^(hi|hello|hey|namaste|नमस्ते|hola|yo|good (morning|afternoon|evening|night)|suprabhat|shubh (subah|dopahar|sandhya))\b/.test(t) && t.length < 40 && !/(what can you|kya kar sakti|madad|मदद|help|data engineer|डेटा इंजीनियर|premium|man nahi|mann nahi|kya hai|क्या है|what is)/.test(t))
          return { html: "<p>" + pick("Hello" + namePart + "! I'm Wanda. How are you" + namePart + "?", "नमस्ते" + namePart + "! मैं Wanda हूँ। आप कैसे हैं" + namePart + "?", "Hello" + namePart + "! Main Wanda hu. Tum kaise ho" + namePart + "?") + "</p>", suggestions: sug };
        /* "Thank you Wanda, bye!" — shukriya ke saath vidaai ka jawab bhi
           do, sirf "you're welcome" par mat ruko (2026-12-22 17:20 jaanch). */
        if (/(thank|shukriya|dhanyavaad|धन्यवाद|शुक्रिया)/.test(t) && /(bye|goodbye|see you|alvida|अलविदा|good night|शुभ रात्रि)/.test(t) && t.length < 60)
          return { html: "<p>" + pick("You're welcome! Bye — see you soon, take care!", "आपका स्वागत है! अलविदा — फिर मिलेंगे, अपना ख्याल रखिए!", "Shukriya tumhara! Bye — phir milenge, apna khayal rakhna!") + "</p>", suggestions: [] };
        if (/^(thanks|thank you|thx|shukriya|dhanyavaad|धन्यवाद|शुक्रिया|great|awesome|cool|bahut badhiya|बढ़िया)\b/.test(t) && t.length < 40)
          return { html: "<p>" + pick("You're welcome! Happy to help.", "आपका स्वागत है! मदद करके खुशी हुई।", "Shukriya tumhara! Madad karke khushi hui.") + "</p>", suggestions: sug };
        if (/^(bye|goodbye|see you|alvida|अलविदा|good night|shubh ratri|शुभ रात्रि)\b/.test(t) && t.length < 40)
          return { html: "<p>" + pick("See you soon. Take care!", "फिर मिलेंगे। अपना ख्याल रखिए!", "Phir milenge. Apna khayal rakhna!") + "</p>", suggestions: [] };
        if (/^(who|what) are (you|u)\b|your name|tumhara naam|tum kaun ho|तुम्हारा नाम|तुम कौन हो|about wanda|what is wanda/.test(t))
          return { html: "<p>" + pick("I'm Wanda, your DhiTekhne helper. Ask me anything — studies, career, or just a chat.", "मैं Wanda हूँ, आपकी DhiTekhne साथी। कुछ भी पूछिए — पढ़ाई, career, या बस बातचीत।", "Main Wanda hu, tumhari DhiTekhne sathi. Kuch bhi poochho — padhai, career, ya bas baatcheet.") + "</p>", suggestions: sug };
        if (/(joke|hasao|हंसाओ|चुटकुला)/.test(t) && t.length < 50)
          return { html: "<p>" + pick("Why did the developer go broke? He used up all his cache!", "प्रोग्रामर बैंक क्यों गया? उसका cache खत्म हो गया था!", "Programmer bank kyun gaya? Uska cache khatam ho gaya tha!") + "</p>", suggestions: sug };
        if (/^(ok|okay|theek hai|thik hai|ठीक है|accha|achha|अच्छा|hmm|hm)[\s!.]*$/.test(t))
          return { html: "<p>" + pick("Okay! What would you like to do next?", "ठीक है! आगे क्या करना चाहेंगे?", "Theek hai! Aage kya karna hai?") + "</p>", suggestions: sug };
        return null;
      }

      function wandaFieldMention(t) {
        var rules = [
          ["computer", /\b(computer science|software engineering|software|coding|programming|\bcs\b|developer)\b/],
          ["aiml", /\b(ai\/ml|aiml|ai|ml|machine learning|artificial intelligence|data science|deep learning|data scientist|pytorch|tensorflow)\b/],
          ["electrical", /\b(electrical|embedded|electronics?|circuit|battery|arduino|microcontroller)\b/],
          ["mechanical", /\b(mechanical|cad|thermodynamics?|fan|bearing|manufacturing|robotics?|machines?)\b/],
          ["civil", /\b(civil|infrastructure|flood|drainage|construction|structural|environmental engineering)\b/]
        ];
        for (var i = 0; i < rules.length; i++) if (rules[i][1].test(t)) return rules[i][0];
        return null;
      }

      function wandaLanguageFrom(t) {
        var rules = [
          ["Python", /python/],
          ["JavaScript", /\b(javascript|js|node\.?js|react)\b/],
          ["Java", /\bjava\b/],
          ["C++", /(c\+\+|cpp)/],
          ["HTML & CSS", /\b(html|css|web page|frontend)\b/]
        ];
        for (var i = 0; i < rules.length; i++) if (rules[i][1].test(t)) return rules[i][0];
        return null;
      }

      function wandaHoursFrom(t, fallback) {
        var m = t.match(/(\d+)[\s-]*(?:hours?|hrs?)\b/);
        if (!m) return fallback;
        var h = Number(m[1]);
        return Math.max(2, Math.min(12, h));
      }

      function wandaExpFrom(t) {
        if (/(already working|working professional|working full.?time|professional experience)/.test(t)) return "working";
        if (/(some experience|intermediate|a bit of experience)/.test(t)) return "some";
        return "starting";
      }

      function wandaFindProblem(t) {
        for (var i = 0; i < DATA.fieldProblems.length; i++) {
          var p = DATA.fieldProblems[i];
          if (WANDA_PROBLEM_KEYS[p.id] && WANDA_PROBLEM_KEYS[p.id].test(t)) return p;
        }
        return null;
      }

      function wandaFindDsaTopics(t) {
        var hits = [];
        DATA.dsaTopics.forEach(function (g) {
          for (var i = 0; i < WANDA_DSA_KEYS.length; i++) {
            if (WANDA_DSA_KEYS[i][0] === g.topic && WANDA_DSA_KEYS[i][1].test(t)) { hits.push(g); break; }
          }
        });
        return hits;
      }

      function wandaPathwayAnswer(fieldId, hours, exp) {
        var path = DATA.pathways[fieldId];
        var mult = exp === "working" ? 0.78 : exp === "some" ? 0.9 : 1;
        var weeks = Math.ceil((path.totalHours * mult) / hours);
        var label = fieldMap[fieldId] ? fieldMap[fieldId].label : path.headline;
        var expLabel = exp === "working" ? "already working" : exp === "some" ? "some experience" : "starting fresh";
        var html = "<p><strong>" + esc(path.headline) + "</strong> — " + esc(path.summary) + "</p><p>At <strong>" + hours + " hrs/week</strong> (" + esc(expLabel) + "), a flexible estimate is about <strong>" + weeks + " weeks</strong>.</p><ol>";
        path.stages.forEach(function (s) {
          html += "<li><strong>" + esc(s.title) + "</strong> — " + esc(s.focus) + "<span class='wanda-small'>Show your progress: " + esc(s.proof) + "</span></li>";
        });
        html += "</ol>";
        var problem = DATA.fieldProblems.find(function (p) { return p.field === fieldId; });
        if (problem) html += "<p><strong>Try a related problem:</strong> “" + esc(problem.title) + "” in the Field Explorer.</p>";
        html += "<p>Adjust field, experience or hours in the <a href='#pathfinder'>Pathway Builder</a>.</p>";
        return {
          html: html,
          suggestions: [
            "Plan for " + label + " at 8 hours",
            "Explain the " + (problem ? WANDA_PROBLEM_SHORT[problem.id] : "field") + " problem",
            "Show DSA problems on trees"
          ]
        };
      }

      /* Sawal ki bhasha pehchano: Devanagari = Hindi, Roman Hindi shabd = Hinglish. */
      function wandaDetectLang(text) {
        var q = String(text || "");
        if (/[\u0900-\u097F]/.test(q)) return "hindi";
        var t = q.toLowerCase();
        if (/\b(kaise|kya|karo|karu|karna|karein|kijiye|hai|hain|mujhe|mera|meri|batao|batayein|seekh|seekhna|seekho|taiyaari|shuru|chahiye|sakte|sakta|sakti|pehle|phir|roz|padhai|jawab|madad|dhanyavaad|dhanyavad|namaste|kripya|nahi|aur|bhi|ke liye|mein|hoon|aap|tum|kyun|kab|kahan|kitna|accha|theek|samjhayein|chahte|hoga|kar sakte)\b/.test(t)) return "hinglish";
        return "english";
      }


      function wandaPick(en, hi, hg) {
        var l = wandaLang();
        return l === "english" ? en : (l === "hindi" ? hi : hg);
      }
      /* History par bhasha ka tag: bhasha badalne par purani bhasha ki
         baatcheet naye jawab ko usi bhasha me nahi kheenchti. */
      function wandaPushHistory(role, content) {
        wandaHistory.push({ role: role, content: content, lang: wandaLang() });
      }
      function wandaHistoryForLang() {
        var l = wandaLang();
        return wandaHistory.filter(function (m) { return m && m.lang === l; }).slice(-4);
      }
      function wandaLocalSuggestions(kind) {
        var sets = {
          plans: [["Try the free tools", "Build a 6-hour AI/ML study plan", "What can you do?"],
                  ["मुफ़्त साधन आज़माऊँ", "AI/ML का 6 घंटे का plan बनाओ", "तुम क्या कर सकती हो?"],
                  ["Free tools try karu", "AI/ML ka 6 ghante ka plan banao", "Tum kya kar sakti ho?"]],
          pathway: [["Plan for AI/ML at 6 hours", "Plan for computer science at 8 hours", "Plan for civil at 4 hours"],
                    ["AI/ML का 6 घंटे का plan बनाओ", "Computer science का 8 घंटे का plan बनाओ", "Civil का 4 घंटे का plan बनाओ"],
                    ["AI/ML ka 6 ghante ka plan banao", "Computer science ka 8 ghante ka plan banao", "Civil ka 4 ghante ka plan banao"]],
          dsa: [["Show DSA problems on trees", "Show DSA problems on arrays", "How many DSA problems are there?"],
                ["DSA के tree सवाल दिखाओ", "DSA के array सवाल दिखाओ", "DSA के कितने सवाल हैं?"],
                ["DSA ke tree sawal dikhao", "DSA ke array sawal dikhao", "DSA ke kitne sawal hain?"]],
          coding: [["Best Python resources", "Best JavaScript resources", "What can you do?"],
                   ["Python के सबसे अच्छे resources", "JavaScript के सबसे अच्छे resources", "तुम क्या कर सकती हो?"],
                   ["Python ke sabse achhe resources", "JavaScript ke sabse achhe resources", "Tum kya kar sakti ho?"]],
          field: [["Explain the traffic spike problem", "Explain the motor fault problem", "Which field should I start with?"],
                  ["Traffic spike समस्या समझाओ", "Motor fault समस्या समझाओ", "मुझे कौन-सी field शुरू करनी चाहिए?"],
                  ["Traffic spike samasya samjhao", "Motor fault samasya samjhao", "Mujhe kaunsi field shuru karni chahiye?"]],
          career: [["Plan for AI/ML at 6 hours", "Show DSA problems on arrays", "What can you do?"],
                   ["AI/ML का 6 घंटे का plan बनाओ", "DSA के array सवाल दिखाओ", "तुम क्या कर सकती हो?"],
                   ["AI/ML ka 6 ghante ka plan banao", "DSA ke array sawal dikhao", "Tum kya kar sakti ho?"]]
        };
        var s = sets[kind];
        if (!s) return wandaDefaultSuggestions();
        return wandaPick(s[0], s[1], s[2]);
      }
      /* Hindi/Hinglish me key local jawab: English-only branch kabhi
         chuni bhasha me English nahi dikhayegi. Naam/title takneeki
         roop me rehte hain, aas-paas ki baat chuni bhasha me, sahi link ke saath. */
      function wandaLocalAnswerLocalized(t, dl) {
        var hi = dl === "hindi";
        var P = function (hindi, hinglish) { return hi ? hindi : hinglish; };
        var fieldWanted = wandaFieldMention(t);
        if (!fieldWanted && /(कंप्यूटर|विद्युत|यांत्रिक|सिविल)/.test(t)) {
          fieldWanted = /कंप्यूटर/.test(t) ? "computer" : /विद्युत/.test(t) ? "electrical" : /यांत्रिक/.test(t) ? "mechanical" : "civil";
        }
        if (/(competitor|comparison).{0,24}(table|tab)|show.{0,24}(competitor|comparison)s?|open.{0,24}(competitor|comparison)|प्रतिस्पर्धी.*(दिखाओ|खोलो)|competitor.*(dikhao|kholo)/.test(t) && !/^(who|what|list)/.test(t)) {
          wandaShowTab("compete");
          return { html: P("<p>मैंने आपके लिए <strong>प्रतिस्पर्धी</strong> tab खोल दिया है। वहाँ Wanda की तुलना ChatGPT, Google Gemini, Claude, Perplexity, Khanmigo और GitHub Copilot से है, और यह भी है कि DhiTekhne freeCodeCamp, LeetCode और Kaggle जैसे मंचों के बीच कहाँ है।</p>",
                           "<p>Maine aapke liye <strong>Competitors</strong> tab khol diya hai. Wahan Wanda ki tulna ChatGPT, Google Gemini, Claude, Perplexity, Khanmigo aur GitHub Copilot se hai, aur ye bhi hai ki DhiTekhne freeCodeCamp, LeetCode aur Kaggle jaise platforms ke beech kahan hai.</p>"),
                   suggestions: wandaLocalSuggestions("career") };
        }
        if (/(ek line|one line|एक पंक्ति|एक लाइन)/.test(t) && /(kya( kya)? kar sakti|क्या(-क्या)? कर सकती|what( all)? can you)/.test(t)) {
          return { html: P("<p>मैं field, DSA, GATE, coding, career, banking और civil services की तैयारी में मदद कर सकती हूँ।</p>",
                           "<p>Main field, DSA, GATE, coding, career, banking aur civil services ki taiyaari me madad kar sakti hu.</p>"),
                   suggestions: wandaDefaultSuggestions() };
        }
        if (/(what( all)? can you (do|help)|how (can|do) you help|^help\b|what is dhitekhne|about (this|the) (site|app|website|platform)|features of|tum kya( kya)? kar sakti|aap kya( kya)? kar sakti|kya kya kar sakti|kya madad kar sakti|madad kar sakti ho|dhitekhne kya hai|ye (site|app) kya hai|तुम क्या(-क्या)? कर सकती|आप क्या(-क्या)? कर सकती|क्या-क्या कर सकती|क्या मदद कर सकती|मदद कर सकती हैं|DhiTekhne क्या है|मदद करो)/.test(t)) {
          var capGreetHi = /(कैसी हैं|कैसे हैं|कैसी हो|कैसे हो|नमस्ते)/.test(t) ? "नमस्ते! मैं ठीक हूँ, धन्यवाद! " : "";
          var capGreetHg = /(kaise ho|kaisi ho|namaste)/.test(t) ? "Hello! Main theek hu, shukriya! " : (/^(hi|hello|hey)\b/.test(t) ? "Hello! " : "");
          return { html: P("<p>" + capGreetHi + "<strong>DhiTekhne</strong> engineering छात्रों और शुरुआती builders के लिए मुफ़्त सीखने का मंच है (मुख्य सीख मुफ़्त है)। मैं ऐसे मदद कर सकती हूँ:</p><ul><li><strong>Field Explorer</strong> — computer science, AI/ML, electrical, mechanical और civil की 5 असली engineering समस्याएँ।</li><li><strong>Coding Library</strong> — Python, JavaScript, Java, C++ समेत चुने हुए मुफ़्त संसाधन।</li><li><strong>DSA Practice</strong> — 100 सवाल, प्रगति इसी ब्राउज़र में सहेजी जाती है।</li><li><strong>Pathway Builder</strong> — field, अनुभव और साप्ताहिक घंटों से हफ़्तों का अनुमान।</li><li><strong>Plans, startup research और प्रेरणा</strong> — साथ में प्रतिस्पर्धी तुलना tab।</li></ul><p>मुझसे पूछिए: “GATE की तैयारी कैसे करूँ?” या “Python कैसे सीखूँ?”</p>",
                           "<p>" + capGreetHg + "<strong>DhiTekhne</strong> engineering students aur shuruaati builders ke liye free learning platform hai (core learning free hai). Main aise madad kar sakti hu:</p><ul><li><strong>Field Explorer</strong> — computer science, AI/ML, electrical, mechanical aur civil ki 5 asal engineering samasyayein.</li><li><strong>Coding Library</strong> — Python, JavaScript, Java, C++ samet chune hue free resources.</li><li><strong>DSA Practice</strong> — 100 sawal, progress isi browser me save hoti hai.</li><li><strong>Pathway Builder</strong> — field, anubhav aur hafte ke ghanto se hafton ka anumaan.</li><li><strong>Plans, startup research aur prerna</strong> — saath me Competitors tab.</li></ul><p>Mujhse poochhiye: “GATE ki taiyaari kaise karu?” ya “Python kaise seekhu?”</p>"),
                   suggestions: wandaDefaultSuggestions() };
        }
        if (/(sign in|signin|log in|login|account|register|password|साइन इन|लॉगिन|खाता|पासवर्ड)/.test(t)) {
          return { html: P("<p>इस website पर खाता ज़रूरी नहीं है — मुफ़्त साधन बिना साइन इन के चलते हैं और DSA प्रगति इसी ब्राउज़र में सहेजी जाती है। ऊपर <strong>Sign in</strong> बटन से साइन इन करने पर Premium पहुँच आपके खाते से जुड़ती है (web + app)। Android app ऊपर वाले download बटन से latest release page पर मिलेगा।</p>",
                           "<p>Is website par account zaroori nahi hai — free tools bina sign in ke chalte hain aur DSA progress isi browser me save hoti hai. Upar <strong>Sign in</strong> button se sign in karne par Premium access aapke account se judta hai (web + app). Android app upar wale download button se latest release page par milega.</p>"),
                   suggestions: wandaLocalSuggestions("plans") };
        }
        if (/(progress|saved|stored|reset|localstorage|marks|प्रगति|सहेज|progress kahan|progress save)/.test(t)) {
          return { html: P("<p><a href='#dsa-practice'>DSA Practice</a> में किसी सवाल पर <strong>Solved</strong> या <strong>Not solved</strong> दबाइए — प्रगति इसी ब्राउज़र में सहेजी जाती है, खाता ज़रूरी नहीं। कम से कम एक सवाल हल हो तो <strong>Reset progress</strong> का link भी दिखता है।</p>",
                           "<p><a href='#dsa-practice'>DSA Practice</a> me kisi sawal par <strong>Solved</strong> ya <strong>Not solved</strong> dabaiye — progress isi browser me save hoti hai, account zaroori nahi. Kam se kam ek sawal hal ho to <strong>Reset progress</strong> ka link bhi dikhta hai.</p>"),
                   suggestions: wandaLocalSuggestions("dsa") };
        }
        if (/(try the free|free tools|use the free|मुफ़्त साधन|free tools try|muft sadhan)/.test(t)) {
          return { html: P("<p>मुख्य सीख पूरी तरह मुफ़्त है:</p><ul><li><a href='#field-lab'>Field Explorer</a> — 5 engineering समस्याएँ</li><li><a href='#coding-lab'>Coding Library</a> — चुने हुए मुफ़्त संसाधन</li><li><a href='#dsa-practice'>DSA Practice</a> — 100 सवाल, प्रगति सहेजी जाती है</li><li><a href='#pathfinder'>Pathway Builder</a> — चरण और हफ़्तों का अनुमान</li><li><a href='#startup-opportunities'>Startup Research</a> — शुरुआती जानकारी</li></ul>",
                           "<p>Core learning poori tarah free hai:</p><ul><li><a href='#field-lab'>Field Explorer</a> — 5 engineering samasyayein</li><li><a href='#coding-lab'>Coding Library</a> — chune hue free resources</li><li><a href='#dsa-practice'>DSA Practice</a> — 100 sawal, progress save hoti hai</li><li><a href='#pathfinder'>Pathway Builder</a> — charan aur hafton ka anumaan</li><li><a href='#startup-opportunities'>Startup Research</a> — shuruaati jaankari</li></ul>"),
                   suggestions: wandaLocalSuggestions("field") };
        }
        if (/(study plan|roadmap|pathway|schedule|timetable|how long|how many weeks|learning path|career path|plan for|plan to learn|prepare for|which (field|branch)|where (should|do) i (start|begin)|choose a field|beginner|kaunsi field|kaun si field|field chun|padhai ka plan|study plan banao|कौन-सी field|कौन सी field|field चुन|पढ़ाई का plan|कहाँ से शुरू|kahan se shuru)/.test(t) || (fieldWanted && /(learn|study|start|path|plan|roadmap|seekh|padhai|shuru|सीख|पढ़ाई|शुरू)/.test(t))) {
          if (fieldWanted && DATA.pathways[fieldWanted]) {
            var path = DATA.pathways[fieldWanted];
            var hours = wandaHoursFrom(t, 6);
            var weeks = Math.ceil(path.totalHours / hours);
            var label = fieldMap[fieldWanted] ? fieldMap[fieldWanted].label : path.headline;
            return { html: P("<p><strong>" + esc(label) + "</strong> के लिए हफ़्ते में <strong>" + hours + " घंटे</strong> दें तो लगभग <strong>" + weeks + " हफ़्ते</strong> का लचीला अनुमान है। चरण-दर-चरण रास्ता, हर चरण में क्या बनाकर दिखाना है, यह <a href='#pathfinder'>Pathway Builder</a> में आपकी चुनी भाषा में मिलेगा — वहाँ field, अनुभव और घंटे बदलकर अनुमान ठीक कीजिए।</p>",
                             "<p><strong>" + esc(label) + "</strong> ke liye hafte me <strong>" + hours + " ghante</strong> dein to lagbhag <strong>" + weeks + " hafte</strong> ka lachila anumaan hai. Charan-dar-charan raasta, har charan me kya banakar dikhana hai, ye <a href='#pathfinder'>Pathway Builder</a> me aapki chuni bhasha me milega — wahan field, anubhav aur ghante badalkar anumaan theek kijiye.</p>"),
                     suggestions: wandaLocalSuggestions("pathway") };
          }
          return { html: P("<p>पहले field तय कीजिए — वही समस्या चुनिए जो सबसे दिलचस्प लगे, “सबसे अच्छी” field नहीं। DhiTekhne की 5 fields हैं: computer science, AI/ML, electrical, mechanical और civil। अपनी रुचि और हफ़्ते के घंटे बताइए, जैसे “AI/ML का 6 घंटे का plan बनाओ”, या सीधे <a href='#pathfinder'>Pathway Builder</a> खोलिए।</p>",
                           "<p>Pehle field tay kijiye — wahi samasya chuniye jo sabse dilchasp lage, “sabse achhi” field nahi. DhiTekhne ki 5 fields hain: computer science, AI/ML, electrical, mechanical aur civil. Apni ruchi aur hafte ke ghante batayein, jaise “AI/ML ka 6 ghante ka plan banao”, ya seedha <a href='#pathfinder'>Pathway Builder</a> kholiye.</p>"),
                   suggestions: wandaLocalSuggestions("pathway") };
        }
        var problem = wandaFindProblem(t);
        if (problem) {
          var pf = fieldMap[problem.field] || { label: problem.field };
          return { html: P("<p><strong>" + esc(problem.title) + "</strong> (" + esc(pf.label) + ") — इस समस्या का पूरा पहला कदम, संसाधन और अभ्यास <a href='#field-lab'>Field Explorer</a> में आपकी चुनी भाषा में है। आगे के लिए: " + problem.resources.map(function (r) { return wandaLink(r.url, r.name); }).join(" · ") + "</p>",
                           "<p><strong>" + esc(problem.title) + "</strong> (" + esc(pf.label) + ") — is samasya ka poora pehla kadam, resources aur abhyaas <a href='#field-lab'>Field Explorer</a> me aapki chuni bhasha me hai. Aage ke liye: " + problem.resources.map(function (r) { return wandaLink(r.url, r.name); }).join(" · ") + "</p>"),
                   suggestions: wandaLocalSuggestions("field") };
        }
        if (/(engineering problem|field lab|field explorer|field problems|real.world problem|first project|project idea|project banana|प्रोजेक्ट|समस्या दिखाओ|samasya dikhao)/.test(t)) {
          var lh = P("<p><a href='#field-lab'>Field Explorer</a> में " + DATA.fieldProblems.length + " असली engineering समस्याएँ हैं:</p><ul>",
                     "<p><a href='#field-lab'>Field Explorer</a> me " + DATA.fieldProblems.length + " asal engineering samasyayein hain:</p><ul>");
          DATA.fieldProblems.forEach(function (p2) {
            var f2 = fieldMap[p2.field] || { label: p2.field };
            lh += "<li><strong>" + esc(p2.title) + "</strong> — " + esc(f2.label) + "</li>";
          });
          lh += P("</ul><p>किसी एक का नाम लेकर पूछिए, जैसे “traffic spike समस्या समझाओ”।</p>",
                  "</ul><p>Kisi ek ka naam lekar poochhiye, jaise “traffic spike samasya samjhao”.</p>");
          return { html: lh, suggestions: wandaLocalSuggestions("field") };
        }
        var dsaHits = wandaFindDsaTopics(t);
        if (/(\bdsa\b|leetcode|practice problem|problems? (on|about|for)|algorithm|data structure|how many (dsa )?problems|dsa ke sawal|dsa sawal|सवाल दिखाओ|कितने सवाल)/.test(t) || dsaHits.length) {
          if (dsaHits.length) {
            var dh = P("<p><strong>" + dsaHits.map(function (g) { return esc(g.topic); }).join(", ") + "</strong> के अभ्यास सवाल:</p><ul>",
                       "<p><strong>" + dsaHits.map(function (g) { return esc(g.topic); }).join(", ") + "</strong> ke abhyaas sawal:</p><ul>");
            dsaHits.slice(0, 3).forEach(function (g) {
              g.items.slice(0, 8).forEach(function (it) { dh += "<li>" + wandaLink("https://leetcode.com/problems/" + it[1] + "/", it[0]) + "</li>"; });
            });
            dh += P("</ul><p>हल किए सवाल <a href='#dsa-practice'>DSA Practice</a> में निशान लगाइए — प्रगति इसी ब्राउज़र में सहेजी जाती है।</p>",
                    "</ul><p>Hal kiye sawal <a href='#dsa-practice'>DSA Practice</a> me nishan lagaiye — progress isi browser me save hoti hai.</p>");
            return { html: dh, suggestions: wandaLocalSuggestions("dsa") };
          }
          var dl2 = P("<p>कुल <strong>" + dsaProblems.length + " चुने हुए शुरुआती सवाल</strong> हैं, " + DATA.dsaTopics.length + " विषयों में, हर सवाल LeetCode से जुड़ा है। विषय पूछिए, जैसे “DSA के tree सवाल दिखाओ”, या <a href='#dsa-practice'>DSA Practice</a> खोलिए।</p>",
                      "<p>Kul <strong>" + dsaProblems.length + " chune hue shuruaati sawal</strong> hain, " + DATA.dsaTopics.length + " vishayon me, har sawal LeetCode se juda hai. Vishay poochhiye, jaise “DSA ke tree sawal dikhao”, ya <a href='#dsa-practice'>DSA Practice</a> kholiye.</p>");
          return { html: dl2, suggestions: wandaLocalSuggestions("dsa") };
        }
        var langMatch = wandaLanguageFrom(t);
        if (langMatch || /(learn (a )?(programming )?language|learn to code|learn coding|coding resource|tutorial|documentation|course|youtube channel|freecodecamp|coding seekh|programming seekh|कोडिंग सीख|course chahiye)/.test(t)) {
          var res = langMatch ? DATA.codingResources.filter(function (r) { return r.topic === langMatch; }) : DATA.codingResources;
          var ch = P("<p>" + (langMatch ? "<strong>" + esc(langMatch) + "</strong> के चुने हुए मुफ़्त संसाधन:" : "<a href='#coding-lab'>Coding Library</a> के चुने हुए मुफ़्त संसाधन:") + "</p><ul>",
                     "<p>" + (langMatch ? "<strong>" + esc(langMatch) + "</strong> ke chune hue free resources:" : "<a href='#coding-lab'>Coding Library</a> ke chune hue free resources:") + "</p><ul>");
          res.slice(0, 8).forEach(function (r) {
            ch += "<li><strong>" + esc(r.title) + "</strong> (" + esc(r.kind) + ") — " + wandaLink(r.url, P("खोलिए", "Kholo")) + "</li>";
          });
          ch += P("</ul><p>पूरी सूची <a href='#coding-lab'>Coding Library</a> में आपकी चुनी भाषा में है।</p>",
                  "</ul><p>Poori list <a href='#coding-lab'>Coding Library</a> me aapki chuni bhasha me hai.</p>");
          return { html: ch, suggestions: wandaLocalSuggestions("coding") };
        }
        if (/(startup|business|company|entrepreneur|market|customer|validate|opportunit|side project|व्यापार|कंपनी शुरू|business shuru)/.test(t)) {
          return { html: P("<p><a href='#startup-opportunities'>Startup Opportunity Research</a> हिस्सा कंपनी बनाने से पहले समस्या को परखने में मदद करता है — ग्राहक के सवाल, कम लागत के परीक्षण और वर्तमान प्रमाण के link। याद रखिए: खोज का नतीजा व्यवहार्यता अध्ययन नहीं है; असली ग्राहकों से माँग, कीमत और कानूनी ज़िम्मेदारी परखिए।</p>",
                           "<p><a href='#startup-opportunities'>Startup Opportunity Research</a> hissa company banane se pehle samasya ko parakhne me madad karta hai — grahak ke sawal, kam laagat ke test aur vartamaan saboot ke link. Yaad rakhiye: khoj ka nateeja feasibility study nahi hai; asal grahakon se maang, keemat aur kanooni zimmedari parakhiye.</p>"),
                   suggestions: wandaLocalSuggestions("career") };
        }
        if (/(inspir|motivat|quote|reflect|stress|calm|peace|confidence|discourag|anxious|anxiety|overwhelm|tired|burnout|give up|प्रेरणा|हौसला|थक गया|मन नहीं|hausla|prerna|thak gaya)/.test(t)) {
          return { html: P("<p>आज एक छोटा कदम लीजिए: <a href='#field-lab'>Field Explorer</a> से एक समस्या चुनिए और एक सवाल व एक प्रयोग लिखिए। शांत प्रेरणा के लिए <a href='#people-perspective'>People &amp; Perspective</a> देखिए — वहाँ महान लोगों के विचार आपकी चुनी भाषा में हैं।</p>",
                           "<p>Aaj ek chhota kadam lijiye: <a href='#field-lab'>Field Explorer</a> se ek samasya chuniye aur ek sawal va ek prayog likhiye. Shaant prerna ke liye <a href='#people-perspective'>People &amp; Perspective</a> dekhiye — wahan mahaan logon ke vichaar aapki chuni bhasha me hain.</p>"),
                   suggestions: wandaLocalSuggestions("field") };
        }
        if (/(career|job|jobs|interview|resume|cv|salary|internship|exam|hiring|recruiter|portfolio|naukri|नौकरी|इंटरव्यू|करियर)/.test(t)) {
          return { html: P("<p>Career की दिशा के लिए <a href='#pathfinder'>Pathway Builder</a> आपकी field, अनुभव और साप्ताहिक घंटों को चरणों और दिखाने योग्य काम में बदलता है। साथ में <a href='#dsa-practice'>DSA Practice</a> और 1–2 साफ़ field project रखिए। DhiTekhne Android app में GATE CS/DA अभ्यास और interview अभ्यास भी है।</p>",
                           "<p>Career ki disha ke liye <a href='#pathfinder'>Pathway Builder</a> aapki field, anubhav aur hafte ke ghanto ko charanon aur dikhane yogya kaam me badalta hai. Saath me <a href='#dsa-practice'>DSA Practice</a> aur 1–2 saaf field project rakhiye. DhiTekhne Android app me GATE CS/DA abhyaas aur interview abhyaas bhi hai.</p>"),
                   suggestions: wandaLocalSuggestions("career") };
        }
        if (/(competitor|compete|alternative|versus|\bvs\b|chatgpt|openai|gemini|claude|perplexity|khanmigo|copilot|other (ai|chatbots?|assistants?)|प्रतिस्पर्धी|dusre ai|doosre ai)/.test(t)) {
          return { html: P("<p>मेरे मुख्य साथी हैं <strong>ChatGPT</strong>, <strong>Google Gemini</strong>, <strong>Claude</strong>, <strong>Perplexity</strong>, <strong>Khanmigo</strong> और <strong>GitHub Copilot</strong> — वे व्यापक सामान्य सहायक हैं, मैं DhiTekhne के अंदर रहकर इसकी fields, समस्याएँ, DSA सूची, रास्ते और plans जानती हूँ, और DhiTekhne सवालों पर offline भी चलती हूँ। <strong>प्रतिस्पर्धी</strong> tab में साथ-साथ तुलना है।</p>",
                           "<p>Mere mukhya saathi hain <strong>ChatGPT</strong>, <strong>Google Gemini</strong>, <strong>Claude</strong>, <strong>Perplexity</strong>, <strong>Khanmigo</strong> aur <strong>GitHub Copilot</strong> — ve vyaapak saamaanya sahayak hain, main DhiTekhne ke andar rehkar iski fields, samasyayein, DSA list, raaste aur plans jaanti hu, aur DhiTekhne sawalon par offline bhi chalti hu. <strong>Competitors</strong> tab me saath-saath tulna hai.</p>"),
                   suggestions: wandaLocalSuggestions("career") };
        }
        return null;
      }

      function wandaLocalAnswer(raw) {
        var q = raw.trim();
        var t = q.toLowerCase().replace(/\s+/g, " ");
        var dl = wandaLang(); /* chuni hui bhasha hi chalegi */

        /* "Ek line me" maanga ho to pakka jawab bhi ek hi vaakya me do,
           aur greeting + sawal ek saath aaye to greeting ka jawab bhi do. */
        var wandaOneLine = /(one line|in a line|single line|ek line|ek pankti|एक पंक्ति|एक लाइन|संक्षेप में|short me|briefly)/.test(t);
        var wandaGreet = /(how are you|kaise ho|kaisi ho|कैसे हैं|कैसी हैं|कैसे हो|कैसी हो|namaste|नमस्ते)/.test(t)
          ? wandaPick("I'm doing well, thank you! ", "मैं ठीक हूँ, धन्यवाद! ", "Main theek hu, shukriya! ") : "";
        if (wandaOneLine && /(पायथन|\bpython\b)/.test(t)) {
          return { html: "<p>" + wandaGreet + wandaPick(
            "<strong>Python</strong> is a simple, popular programming language used for data science and AI/ML, websites, automation and everyday problem-solving.</p>",
            "<strong>पायथन</strong> एक सरल और लोकप्रिय programming भाषा है, जिसका उपयोग डेटा साइंस और AI/ML, website, automation और रोज़ की समस्याएँ हल करने में होता है।</p>",
            "<strong>Python</strong> ek simple aur popular programming language hai, jiska use data science aur AI/ML, website, automation aur roz ki problems solve karne me hota hai.</p>"),
            suggestions: wandaLocalSuggestions("coding") };
        }
        if (wandaOneLine && /(data science|डेटा साइंस|data scientist)/.test(t)) {
          return { html: "<p>" + wandaGreet + wandaPick(
            "<strong>Data Science</strong> means learning from data — collecting and cleaning it, finding patterns, and building models that predict or decide.</p>",
            "<strong>डेटा साइंस</strong> का मतलब है डेटा से सीखना — डेटा इकट्ठा और साफ़ करना, उसमें pattern खोजना, और ऐसे model बनाना जो अनुमान या निर्णय में मदद करें।</p>",
            "<strong>Data Science</strong> ka matlab hai data se seekhna — data ikattha aur saaf karna, usme pattern dhoondhna, aur aise model banana jo anumaan ya faisle me madad karein.</p>"),
            suggestions: wandaLocalSuggestions("coding") };
        }
        if (wandaOneLine && /\bgate\b|गेट/.test(t)) {
          return { html: "<p>" + wandaGreet + wandaPick(
            "Start <strong>GATE</strong> preparation by fixing your paper and syllabus from the official GATE website, studying daily with previous-year questions, and taking one mock test every week.</p>",
            "<strong>GATE</strong> की तैयारी आधिकारिक GATE वेबसाइट से अपना पेपर और सिलेबस तय करके, रोज़ पिछले साल के सवालों के साथ पढ़कर और हर हफ़्ते एक मॉक टेस्ट देकर शुरू कीजिए।</p>",
            "<strong>GATE</strong> ki taiyaari official GATE website se apna paper aur syllabus pakka karke, roz pichhle saal ke sawalon ke saath padhkar aur har hafte ek mock test dekar shuru kijiye.</p>"),
            suggestions: wandaLocalSuggestions("career") };
        }

        if (/\bgate\b|गेट/.test(t)) {
          if (dl === "hindi") return { html: "<p><strong>GATE की तैयारी</strong> ऐसे शुरू कीजिए:</p><ul><li>पहले अपना पेपर और सिलेबस तय करो — आधिकारिक जानकारी <a href='https://gate2026.iitg.ac.in/' target='_blank' rel='noopener'>GATE की आधिकारिक वेबसाइट</a> से ही लो।</li><li>रोज़ 2 विषय पढ़ो: एक मज़बूत, एक कमज़ोर; साथ में पिछले साल के सवाल (PYQ) लगाओ।</li><li>हर हफ़्ते एक मॉक टेस्ट दो और गलती की वजह लिखो — यही सबसे तेज़ सुधार है।</li><li>DhiTekhne ऐप में GATE CS/DA के अभ्यास सवाल मिलते हैं; वेबसाइट के Practice हिस्से से भी अभ्यास शुरू कर सकते हो।</li></ul>", suggestions: ["GATE के लिए study plan बनाओ", "DSA के array सवाल दिखाओ", "तुम क्या कर सकती हो?"] };
          if (dl === "hinglish") return { html: "<p><strong>GATE ki taiyaari</strong> aise shuru kijiye:</p><ul><li>Pehle apna paper aur syllabus pakka karo — official jaankari <a href='https://gate2026.iitg.ac.in/' target='_blank' rel='noopener'>GATE ki official website</a> se hi lo.</li><li>Roz 2 subject padho: ek mazboot, ek kamzor; saath me pichhle saal ke sawal (PYQ) lagao.</li><li>Har hafte ek mock test do aur galti ki wajah likho — yahi sabse tez sudhaar hai.</li><li>DhiTekhne app me GATE CS/DA ke abhyaas sawal milte hain; website ke Practice hisse se bhi shuru kar sakte ho.</li></ul>", suggestions: ["GATE ke liye study plan banao", "DSA ke array sawal dikhao", "Tum kya kar sakti ho?"] };
          return { html: "<p>Start <strong>GATE preparation</strong> like this:</p><ul><li>Fix your paper and syllabus first — take official details only from the <a href='https://gate2026.iitg.ac.in/' target='_blank' rel='noopener'>official GATE website</a>.</li><li>Study 2 subjects daily: one strong, one weak, with previous-year questions (PYQs).</li><li>Take one mock test every week and write down why each mistake happened.</li><li>The DhiTekhne app has GATE CS/DA drills; the website Practice section helps too.</li></ul>", suggestions: ["Plan for AI/ML at 6 hours", "Show DSA problems on arrays", "What can you do?"] };
        }
        if (/(पायथन|\bpython\b)/.test(t) && /(used for|use of|what is|kya hai|kis kaam|kahan use|किस काम|क्या है|कहाँ उपयोग)/.test(t)) {
          return { html: wandaPick(
            "<p>" + wandaGreet + "<strong>Python</strong> is a simple, popular programming language used for data science and AI/ML, websites and APIs, automation and scripting, and everyday problem-solving. Beginners like it because its code reads almost like plain English.</p><p>To start, run a tiny first program, then learn variables, if-else, loops and functions. Curated free resources are in the <a href='#coding-lab'>Coding Library</a>.</p>",
            "<p>" + wandaGreet + "<strong>पायथन</strong> एक सरल और लोकप्रिय programming भाषा है। इसका उपयोग डेटा साइंस और AI/ML, website और API, automation (दोहराए जाने वाले काम अपने आप करना) और रोज़ की समस्याएँ हल करने में होता है। शुरुआती छात्रों को यह इसलिए आसान लगती है क्योंकि इसका code लगभग साधारण भाषा जैसा पढ़ा जाता है।</p><p>शुरुआत के लिए पहला छोटा प्रोग्राम चलाइए, फिर variables, if-else, loops और functions सीखिए। चुने हुए मुफ़्त संसाधन <a href='#coding-lab'>Coding Library</a> में हैं।</p>",
            "<p>" + wandaGreet + "<strong>Python</strong> ek simple aur popular programming language hai. Iska use data science aur AI/ML, website aur API, automation (dohraye jaane wale kaam apne aap karna) aur roz ki problems solve karne me hota hai. Beginners ko ye isliye aasan lagti hai kyunki iska code lagbhag plain language jaisa padha jata hai.</p><p>Shuruaat ke liye pehla chhota program chalaiye, phir variables, if-else, loops aur functions seekhiye. Chune hue free resources <a href='#coding-lab'>Coding Library</a> me hain.</p>"),
            suggestions: wandaLocalSuggestions("coding") };
        }
        if (/(machine learning|मशीन लर्निंग)/.test(t) && /(what is|simple|kya hai|क्या है|samjhao|explain|asaan|आसान)/.test(t)) {
          return { html: wandaPick(
            "<p>" + wandaGreet + "<strong>Machine learning</strong> means teaching a computer to learn patterns from examples instead of giving it every rule by hand — like showing it many photos so it learns to recognise a cat.</p>" + (wandaOneLine ? "" : "<p>It is used for recommendations, spam filters, price prediction and image recognition. Python is the usual first step; see the <a href='#coding-lab'>Coding Library</a>.</p>"),
            "<p>" + wandaGreet + "<strong>मशीन लर्निंग</strong> का मतलब है कंप्यूटर को हर नियम हाथ से देने के बजाय उदाहरणों से pattern सीखना सिखाना — जैसे बहुत-सी तस्वीरें दिखाकर बिल्ली पहचानना सिखाना।</p>" + (wandaOneLine ? "" : "<p>इसका उपयोग सिफ़ारिशों, spam filter, दाम के अनुमान और तस्वीर पहचान में होता है। पहला कदम आमतौर पर Python है; <a href='#coding-lab'>Coding Library</a> देखिए।</p>"),
            "<p>" + wandaGreet + "<strong>Machine learning</strong> ka matlab hai computer ko har rule haath se dene ke bajaye examples se pattern seekhna sikhana — jaise bahut si photos dikhakar billi pehchanna sikhana.</p>" + (wandaOneLine ? "" : "<p>Iska use recommendations, spam filter, price prediction aur photo pehchan me hota hai. Pehla kadam aam taur par Python hai; <a href='#coding-lab'>Coding Library</a> dekhiye.</p>")),
            suggestions: wandaLocalSuggestions("coding") };
        }
        /* "डेटा इंजीनियर क्या करता है?" par online jawab "samajh nahi aaya"
           keh gaya tha — ye pakka local core sawal hai (2026-12-22 17:20). */
        if (/(data engineer|data engineering|डेटा इंजीनियर|डेटा इंजीनियरिंग)/.test(t)) {
          return { html: wandaPick(
            "<p>" + wandaGreet + "A <strong>data engineer</strong> builds the pipelines that collect, clean and organise raw data so analysts and data scientists can use it reliably.</p>" + (wandaOneLine ? "" : "<p>The usual tools are SQL and Python, with databases and cloud storage. A good start: learn SQL first, then Python, then how data moves from a source to a table.</p>"),
            "<p>" + wandaGreet + "<strong>डेटा इंजीनियर</strong> वह pipeline बनाता है जो कच्चा डेटा इकट्ठा, साफ़ और व्यवस्थित करती है, ताकि analyst और data scientist उसका भरोसेमंद उपयोग कर सकें।</p>" + (wandaOneLine ? "" : "<p>आम औज़ार SQL और Python हैं, साथ में database और cloud storage। सही शुरुआत: पहले SQL, फिर Python, फिर यह समझना कि डेटा source से table तक कैसे पहुँचता है।</p>"),
            "<p>" + wandaGreet + "<strong>Data engineer</strong> woh pipeline banata hai jo kaccha data ikattha, saaf aur vyavasthit karti hai, taaki analyst aur data scientist uska bharosemand use kar sakein.</p>" + (wandaOneLine ? "" : "<p>Aam tools SQL aur Python hain, saath me database aur cloud storage. Sahi shuruaat: pehle SQL, phir Python, phir ye samajhna ki data source se table tak kaise pahunchta hai.</p>")),
            suggestions: wandaLocalSuggestions("coding") };
        }
        /* "Padhai me man nahi lagta" par generic uljha jawab aaya tha —
           seedha, dost-jaisa chhota kadam do (2026-12-22 17:20 jaanch). */
        if (/(man nahi lagta|mann nahi lagta|मन नहीं लगता|पढ़ाई में मन|पढ़ाई में ध्यान|dhyaan nahi lagta|focus nahi ho|padhai me man|can't focus|cannot focus|no motivation to study|motivation nahi)/.test(t)) {
          return { html: wandaPick(
            "<p>That happens to everyone — don't fight it with a big target. Put the phone away, pick one small topic, and study just 25 minutes; then take a 5-minute break. Starting small is what brings the mind back.</p><p>Tell me the subject and I'll pick the first small topic with you.</p>",
            "<p>यह सबके साथ होता है — बड़े लक्ष्य से मत लड़िए। फ़ोन दूर रखिए, एक छोटा विषय चुनिए और सिर्फ़ 25 minute पढ़िए; फिर 5 minute का विराम लीजिए। छोटी शुरुआत ही मन को वापस लाती है।</p><p>विषय बताइए, पहला छोटा topic हम साथ चुनते हैं।</p>",
            "<p>Ye sabke saath hota hai — bade target se mat lado. Phone door rakho, ek chhota topic chuno aur sirf 25 minute padho; phir 5 minute ka break lo. Chhoti shuruaat hi man ko wapas laati hai.</p><p>Subject batao, pehla chhota topic hum saath chunte hain.</p>"),
            suggestions: wandaDefaultSuggestions() };
        }
        if (/(data science|डेटा साइंस|data scientist)/.test(t)) {
          var dsGreet = /(कैसी हैं|कैसे हैं|how are you|kaise ho|kaisi ho)/.test(t)
            ? wandaPick("I'm doing well, thank you! ", "मैं ठीक हूँ, धन्यवाद! ", "Main theek hu, shukriya! ") : "";
          return { html: "<p>" + dsGreet + wandaPick(
            "<strong>Data Science</strong> means learning from data: collecting and cleaning it, finding patterns, and building models that predict or decide. A good order to learn: Python first, then statistics basics, then pandas/NumPy for data handling, then SQL, and finally machine learning with small projects at every step.</p><p>Start with Python from the <a href='#coding-lab'>Coding Library</a>, and use the <a href='#pathfinder'>Pathway Builder</a> for an AI/ML plan matched to your weekly hours.</p>",
            "<strong>डेटा साइंस</strong> का मतलब है डेटा से सीखना: डेटा इकट्ठा और साफ़ करना, उसमें pattern खोजना, और ऐसे model बनाना जो अनुमान या निर्णय में मदद करें। सीखने का सही क्रम: पहले Python, फिर statistics की मूल बातें, फिर डेटा संभालने के लिए pandas/NumPy, फिर SQL, और अंत में छोटे project के साथ machine learning।</p><p><a href='#coding-lab'>Coding Library</a> से Python शुरू कीजिए, और अपने साप्ताहिक घंटों के हिसाब से AI/ML योजना के लिए <a href='#pathfinder'>Pathway Builder</a> देखिए।</p>",
            "<strong>Data Science</strong> ka matlab hai data se seekhna: data ikattha aur saaf karna, usme pattern dhoondhna, aur aise model banana jo anumaan ya faisle me madad karein. Seekhne ka sahi kram: pehle Python, phir statistics ki mool baatein, phir data sambhalne ke liye pandas/NumPy, phir SQL, aur ant me chhote project ke saath machine learning.</p><p><a href='#coding-lab'>Coding Library</a> se Python shuru kijiye, aur apne hafte ke ghanto ke hisaab se AI/ML plan ke liye <a href='#pathfinder'>Pathway Builder</a> dekhiye.</p>"),
            suggestions: wandaLocalSuggestions("coding") };
        }
        if (/(पायथन|\bpython\b)/.test(t) && dl !== "english") {
          if (dl === "hindi") return { html: "<p><strong>पायथन सीखने का पहला कदम</strong>: अपने कंप्यूटर या फ़ोन पर पायथन चलाकर पहला छोटा प्रोग्राम लिखो — नाम पूछकर नमस्ते बोलने वाला। फिर इसी क्रम में आगे बढ़ो: variables, if-else, loops, functions, और रोज़ एक छोटा अभ्यास।</p><p>DhiTekhne के <a href='#coding-lab'>Coding Library</a> हिस्से में पायथन के चुने हुए मुफ़्त संसाधन दिए हैं — वहीं से शुरुआत करो, और अटक जाओ तो मुझसे पूछो।</p>", suggestions: ["Python के सबसे अच्छे resources", "DSA के array सवाल दिखाओ", "तुम क्या कर सकती हो?"] };
          return { html: "<p><strong>Python seekhne ka pehla kadam</strong>: apne computer ya phone par Python chalakar pehla chhota program likho — naam poochhkar namaste bolne wala. Phir isi kram me aage badho: variables, if-else, loops, functions, aur roz ek chhota abhyaas.</p><p>DhiTekhne ke <a href='#coding-lab'>Coding Library</a> hisse me Python ke chune hue muft sansadhan diye hain — wahin se shuruaat karo, atko to mujhse poochho.</p>", suggestions: ["Python ke sabse achhe resources", "DSA ke array sawal dikhao", "Tum kya kar sakti ho?"] };
        }

        if (/(competitor|comparison).{0,24}(table|tab)|show.{0,24}(competitor|comparison)s?|open.{0,24}(competitor|comparison)/.test(t) && !/^(who|what|list)/.test(t)) {
          wandaShowTab("compete");
          return { html: "<p>I opened the <strong>Competitors</strong> tab for you. It compares Wanda with ChatGPT, Google Gemini, Claude, Perplexity, Khanmigo and GitHub Copilot — and shows where DhiTekhne sits among learning platforms like freeCodeCamp, LeetCode and Kaggle.</p>", suggestions: ["Who are your competitors?", "What can you do?", "Build a 6-hour AI/ML study plan"] };
        }
        if (/^(hi|hello|hey|namaste|hola|yo|good (morning|afternoon|evening))\b/.test(t) && !/(what can you|kya kar sakti|madad|मदद|help)/.test(t)) {
          return { html: "<p>Hi! I'm <strong>Wanda</strong>, your DhiTekhne helper. I can explain engineering problems, recommend coding resources, find DSA practice, build a study pathway, explain plans, or compare me with other AI assistants. What would you like to explore?</p>", suggestions: wandaDefaultSuggestions() };
        }
        if (/^(thanks|thank you|thx|great|awesome|cool|ok|okay)\b/.test(t)) {
          return { html: "<p>You're welcome! Want to try a practice problem or shape a learning path next?</p>", suggestions: wandaDefaultSuggestions() };
        }
        if (/^(bye|goodbye|see you|exit)\b/.test(t)) {
          return { html: "<p>See you soon — keep building and showing your work. You can reopen me anytime with <strong>Ask Wanda</strong>.</p>", suggestions: [] };
        }
        if (/^(who|what) are (you|u)\b|your name|about wanda|what is wanda|introduce yourself|are you (a )?(bot|robot|ai|human)\b/.test(t)) {
          return { html: "<p>I'm <strong>Wanda</strong>, the AI helper built into the DhiTekhne web workspace. I answer from DhiTekhne's own content first (fields, problems, coding resources, DSA practice, pathways, plans), and for general questions I can use online AI when you keep the toggle on. I'm free and I don't need an account.</p>", suggestions: ["What can you do?", "Which field should I start with?", "Who are your competitors?"] };
        }
        if (dl === "english" && /(one line)/.test(t) && /(what( all)? can you)/.test(t)) {
          return { html: "<p>I can help with fields, DSA, GATE, coding, career, banking and civil-services preparation.</p>", suggestions: wandaDefaultSuggestions() };
        }
        if (dl === "english" && /(what( all)? can you (do|help)|how (can|do) you help|^help\b|what is dhitekhne|about (this|the) (site|app|website|platform)|features of)/.test(t)) {
          var capGreetEn = wandaGreet || (/^(hi|hello|hey)\b/.test(t) ? "Hello! " : "");
          return { html: "<p>" + capGreetEn + "<strong>DhiTekhne</strong> is a free learning workspace (core learning is free) for engineering students and early-career builders. Here is how I can help:</p><ul><li><strong>Field Explorer</strong> — walk through 5 real engineering problems across computer science, AI/ML, electrical, mechanical and civil.</li><li><strong>Coding Library</strong> — find curated Python, JavaScript, TypeScript, Java, Kotlin, C++, Rust, Go, SQL Advanced, HTML/CSS and Vibe Coding resources.</li><li><strong>DSA Practice</strong> — search 100 LeetCode-linked problems and track progress in your browser.</li><li><strong>Pathway Builder</strong> — estimate weeks and milestones from your field, experience and weekly hours.</li><li><strong>Plans, startup research and reflections</strong> — plus a competitor comparison tab.</li></ul><p>Ask me things like “Explain the traffic spike problem” or “Give me a 6-hour AI/ML plan”.</p>", suggestions: wandaDefaultSuggestions() };
        }
        if (/(sign in|signin|log in|login|account|register|password)/.test(t)) {
          return { html: "<p>You don't need an account on this website. All free tools work without signing in, and your DSA progress is saved locally in this browser — tap the <strong>Sign in</strong> button (top) to export/import that progress as JSON. Google sign-in and sync live in the Android app; the download button is separate.</p>", suggestions: ["How is my DSA progress saved?", "What's in the free plan?", "Build a 6-hour AI/ML study plan"] };
        }
        if (/(progress|saved|stored|reset|localstorage|marks)/.test(t)) {
          return { html: "<p>On the DSA Practice list, tap <strong>Solved</strong> or <strong>Not solved</strong> on any problem and it is saved in this browser's local storage — no account needed. The <strong>Reset progress</strong> link appears when you have at least one solved problem.</p>", suggestions: ["Show DSA problems on trees", "How many DSA problems are there?", "What's in the free plan?"] };
        }
        if (/(try the free|free tools|use the free)/.test(t)) {
          return { html: "<p>Everything core is free right now:</p><ul><li><a href='#field-lab'>Field Explorer</a> — 5 engineering problems</li><li><a href='#coding-lab'>Coding Library</a> — 15 curated resources</li><li><a href='#dsa-practice'>DSA Practice</a> — 100 problems with saved progress</li><li><a href='#pathfinder'>Pathway Builder</a> — milestones and weeks estimate</li><li><a href='#startup-opportunities'>Startup Research</a> — offline starter brief</li></ul>", suggestions: ["Which field should I start with?", "Build a 6-hour AI/ML study plan", "Who are your competitors?"] };
        }
        if (/(price|pricing|cost|paid|premium|\bpro\b|subscription|checkout|payment|₹|rupees?|how much|upgrade|kitne ka|keemat|मूल्य|कितने का|भुगतान)/.test(t) || (/\bfree\b/.test(t) && /(plan|tier)/.test(t))) {
          var plansHtml = wandaPick(
            "<p>Core learning is free. <strong>Premium</strong> is ₹199/month and <strong>Pro</strong> is ₹499/month.</p><p><strong>What you get:</strong> Premium adds a weekly practice planner, DSA topic analytics, a printable progress certificate and an offline pack. Pro adds everything in Premium plus Field Lab deep playbooks, an advanced evaluation checklist and a portfolio write-up outline.</p><p><strong>How payment works:</strong> sign in, pay by manual UPI in the <a href='#plans'>Plans section</a>, then submit your transaction / UTR ID. 72-hour provisional access starts on your account immediately (web + app). After the owner verifies the payment and approves, the full 30 days are activated on the same account. New customers do not need an activation code; an old code is only a legacy website unlock. No automatic charge, and no card checkout yet.</p>",
            "<p>मुख्य सीख मुफ़्त है। <strong>Premium</strong> ₹199/महीना और <strong>Pro</strong> ₹499/महीना है।</p><p><strong>क्या मिलता है:</strong> Premium में weekly practice planner, DSA topic analytics, छपने योग्य progress certificate और offline pack मिलता है। Pro में Premium की सब सुविधाओं के साथ Field Lab deep playbooks, advanced evaluation checklist और portfolio write-up की रूपरेखा मिलती है।</p><p><strong>भुगतान कैसे होता है:</strong> साइन इन कीजिए, <a href='#plans'>योजना अनुभाग</a> में manual UPI से भुगतान कीजिए, फिर अपना transaction / UTR ID जमा कीजिए। 72 घंटे की अस्थायी पहुँच आपके खाते पर तुरंत शुरू हो जाती है (web + app)। मालिक के भुगतान जाँचकर approve करने पर पूरे 30 दिन उसी खाते पर सक्रिय हो जाते हैं। नए ग्राहक को activation code नहीं चाहिए; पुराना code सिर्फ़ legacy website unlock है। कोई अपने आप कटौती नहीं, और अभी card checkout नहीं है।</p>",
            "<p>Core learning free hai. <strong>Premium</strong> ₹199/month aur <strong>Pro</strong> ₹499/month hai.</p><p><strong>Kya milta hai:</strong> Premium me weekly practice planner, DSA topic analytics, printable progress certificate aur offline pack milta hai. Pro me Premium ki sab suvidhaon ke saath Field Lab deep playbooks, advanced evaluation checklist aur portfolio write-up ki roop-rekha milti hai.</p><p><strong>Bhugtan kaise hota hai:</strong> sign in kijiye, <a href='#plans'>Plans section</a> me manual UPI se bhugtan kijiye, phir apna transaction / UTR ID jama kijiye. 72 ghante ka provisional access account par turant shuru ho jata hai (web + app). Owner ke bhugtan verify karke approve karne par poore 30 din usi account par sakriya ho jate hain. Naye grahak ko activation code nahi chahiye; purana code sirf legacy website unlock hai. Koi auto-charge nahi, aur abhi card checkout nahi hai.</p>");
          return { html: plansHtml, suggestions: wandaLocalSuggestions("plans") };
        }
        if (dl !== "english") return wandaLocalAnswerLocalized(t, dl);

        var hoursWanted = wandaHoursFrom(t, 6);
        var fieldWanted = wandaFieldMention(t);
        if (/(study plan|roadmap|pathway|schedule|timetable|how long|how many weeks|weeks|learning path|career path|plan for|plan to learn|prepare for)/.test(t) || (fieldWanted && /(learn|study|start|path|plan|roadmap)/.test(t))) {
          if (fieldWanted) return wandaPathwayAnswer(fieldWanted, hoursWanted, wandaExpFrom(t));
          return {
            html: "<p>I can shape a pathway once I know your field. The <strong>Pathway Builder</strong> gives a flexible estimate — for example, <strong>AI &amp; machine learning</strong> at <strong>6 hrs/week</strong> takes about <strong>32 weeks</strong>. Tell me a field (computer science, AI/ML, electrical, mechanical, civil) and how many hours you have each week, e.g. “plan for electrical at 8 hours”.</p>",
            suggestions: ["Plan for AI/ML at 6 hours", "Plan for computer science at 8 hours", "Plan for mechanical at 4 hours"]
          };
        }

        var problem = wandaFindProblem(t);
        if (problem) {
          var pf = fieldMap[problem.field] || { label: problem.field };
          var ph = "<p><strong>" + esc(problem.title) + "</strong><span class='wanda-small'>" + esc(pf.label) + " · " + esc(problem.difficulty) + " · " + esc(problem.impact) + "</span></p><p>" + esc(problem.situation) + "</p><p><strong>A useful first pass:</strong></p><ol>";
          problem.approach.forEach(function (s) { ph += "<li>" + esc(s) + "</li>"; });
          ph += "</ol><p><strong>Go deeper:</strong> " + problem.resources.map(function (r) { return wandaLink(r.url, r.name); }).join(" · ") + "</p>";
          return {
            html: ph,
            suggestions: ["Show all field problems", "Find DSA problems on " + (problem.field === "aiml" ? "trees" : "arrays"), "Plan for " + pf.label + " at 6 hours"]
          };
        }
        if (/(engineering problem|field lab|field explorer|field problems|real.world problem|first project|project idea)/.test(t)) {
          var lh = "<p>The <strong>Field Explorer</strong> has " + DATA.fieldProblems.length + " hands-on engineering problems. Pick one to unpack the approach:</p><ul>";
          DATA.fieldProblems.forEach(function (p) {
            var f = fieldMap[p.field] || { label: p.field };
            lh += "<li><strong>" + esc(p.title) + "</strong> — " + esc(f.label) + ", " + esc(p.difficulty) + "</li>";
          });
          lh += "</ul><p>Try asking “explain the battery pack problem” for the full first-pass approach.</p>";
          return { html: lh, suggestions: ["Explain the traffic spike problem", "Explain the motor fault problem", "Explain the street flooding problem"] };
        }
        if (/(which|what) (field|branch|stream|domain|path|career)|where (should|do) i (start|begin)|start (with|from)|confused|choose a field|beginner/.test(t)) {
          if (fieldWanted) return wandaPathwayAnswer(fieldWanted, hoursWanted, wandaExpFrom(t));
          var sh = "<p>A simple way to choose: start with the problem that sounds most interesting, not the “best” field. DhiTekhne's 5 fields:</p><ul>";
          DATA.fields.forEach(function (f) {
            var fp = DATA.fieldProblems.find(function (x) { return x.field === f.id; });
            sh += "<li><strong>" + esc(f.label) + "</strong> — example problem: " + esc(fp ? fp.title : "") + "</li>";
          });
          sh += "</ul><p>Tell me your interest and available hours, e.g. “plan for AI/ML at 6 hours”, and I'll map the milestones and estimate weeks.</p>";
          return { html: sh, suggestions: ["Plan for AI/ML at 6 hours", "Plan for computer science at 8 hours", "Plan for civil at 4 hours"] };
        }

        var dsaTopicHits = wandaFindDsaTopics(t);
        if (/(\bdsa\b|leetcode|practice problem|problems? (on|about|for)|algorithm|data structure|how many (dsa )?problems)/.test(t) || dsaTopicHits.length) {
          if (dsaTopicHits.length) {
            var dh = "<p>Found practice problems for <strong>" + dsaTopicHits.map(function (g) { return esc(g.topic); }).join(", ") + "</strong>:</p><ul>";
            dsaTopicHits.slice(0, 3).forEach(function (g) {
              g.items.slice(0, 8).forEach(function (it) { dh += "<li>" + wandaLink("https://leetcode.com/problems/" + it[1] + "/", it[0]) + "</li>"; });
              if (g.items.length > 8) dh += "<li><em>…and " + (g.items.length - 8) + " more in " + esc(g.topic) + ".</em></li>";
            });
            dh += "</ul><p>Mark problems solved in the <a href='#dsa-practice'>DSA Practice</a> section — progress is saved in this browser.</p>";
            return { html: dh, suggestions: ["Show DSA problems on graphs", "Show DSA problems on dynamic programming", "How many DSA problems are there?"] };
          }
          var dsaTopicsList = "<p>There are <strong>" + dsaProblems.length + " curated starter problems</strong> across " + DATA.dsaTopics.length + " topics, each linking to LeetCode. Topics:</p><ul>";
          DATA.dsaTopics.forEach(function (g) { dsaTopicsList += "<li><strong>" + esc(g.topic) + "</strong> — " + g.items.length + " problems</li>"; });
          dsaTopicsList += "</ul><p>Ask me for a topic, like “DSA problems on trees” or “show dynamic programming problems”.</p>";
          return { html: dsaTopicsList, suggestions: ["Show DSA problems on trees", "Show DSA problems on arrays", "Show DSA problems on dynamic programming"] };
        }

        var langMatch = wandaLanguageFrom(t);
        if (langMatch || /(learn (a )?(programming )?language|learn to code|learn coding|coding resource|tutorial|documentation|course|youtube channel|freecodecamp)/.test(t)) {
          var res = langMatch ? DATA.codingResources.filter(function (r) { return r.topic === langMatch; }) : DATA.codingResources;
          var ch = "<p>" + (langMatch ? "Curated <strong>" + esc(langMatch) + "</strong> starting points" : "The Coding Learning Library has " + DATA.codingResources.length + " curated starting points") + " in DhiTekhne:</p><ul>";
          res.forEach(function (r) {
            ch += "<li><strong>" + esc(r.title) + "</strong> (" + esc(r.kind) + ") — " + esc(r.detail) + " " + wandaLink(r.url, "Open") + "</li>";
          });
          ch += "</ul>";
          if (!langMatch) ch += "<p>Available topics: Python, JavaScript, Java, C++ and HTML &amp; CSS.</p>";
          ch += "<p>Optional creator channels: " + DATA.creators.map(function (c) { return wandaLink(c.url, c.name); }).join(" · ") + ". No feeds or notifications are connected.</p>";
          return { html: ch, suggestions: ["Best Python resources", "Best JavaScript resources", "Best HTML and CSS resources"] };
        }

        if (/(startup|business|company|entrepreneur|market|customer|validate|opportunit|side project)/.test(t)) {
          return { html: "<p>The <strong>Startup Opportunity Research</strong> section helps you explore a problem before building a company. Type a market or customer focus (2–80 characters) and it builds a starter brief with customer questions, low-cost validation tests and links to check current evidence (web, news, research papers, trends).</p><p><strong>Remember:</strong> a search snapshot is not a feasibility study — validate demand, pricing, competition and legal duties with real customers.</p>", suggestions: ["Open the startup research section", "What can you do?", "Plan for AI/ML at 6 hours"] };
        }

        if (/(inspir|motivat|quote|reflect|stress|calm|peace|confidence|discourag|anxious|anxiety|overwhelm|tired|burnout|give up)/.test(t)) {
          var allPeople = [];
          DATA.people.forEach(function (g) { g.people.forEach(function (p) { allPeople.push(p); }); });
          var picked = allPeople[Math.floor(Math.random() * allPeople.length)];
          return { html: "<p><strong>" + esc(picked.name) + "</strong> — " + esc(picked.label) + "</p><p>“Reflection: " + esc(picked.thought) + "”</p><p>Take one small step today: pick one problem in the Field Explorer and write down one question and one experiment. Visit <a href='#people-perspective'>People &amp; Perspective</a> for more calm encouragement.</p>", suggestions: ["Show me another reflection", "Which field should I start with?", "Show all field problems"] };
        }

        if (/(career|job|jobs|interview|resume|cv|salary|internship|gate|exam|hiring|recruiter|portfolio)/.test(t)) {
          return { html: "<p>For career direction, the <strong>Pathway Builder</strong> turns a field, your experience level and weekly hours into milestone skills with proof-of-work projects. Pair it with DSA practice and 1–2 polished field projects you can show.</p><p>The open-source web edition focuses on field exploration, coding resources, DSA and pathways. The DhiTekhne Android app adds GATE CS/DA drills, interview practice and career directories.</p>", suggestions: ["Plan for AI/ML at 6 hours", "Show DSA problems on arrays", "What's in the free plan?"] };
        }

        if (/(competitor|compete|alternative|versus|\bvs\b|chatgpt|openai|gemini|claude|perplexity|khanmigo|copilot|other (ai|chatbots?|assistants?))/.test(t)) {
          return { html: "<p>My main peers are <strong>ChatGPT</strong>, <strong>Google Gemini</strong>, <strong>Claude</strong>, <strong>Perplexity</strong>, <strong>Khanmigo</strong> (Khan Academy) and <strong>GitHub Copilot</strong>. They are broader general-purpose assistants, while I live inside DhiTekhne and know its fields, problems, DSA list, pathways and plans — and I work offline for DhiTekhne questions. Open the <strong>Competitors</strong> tab for the side-by-side comparison, including where DhiTekhne sits alongside freeCodeCamp, LeetCode, HackerRank, Kaggle and more.</p>", suggestions: ["Show competitor comparison", "What can you do?", "Which field should I start with?"] };
        }

        return null;
      }

      function wandaFmt(text) {
        var safe = esc(text);
        safe = safe.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, function (m, label, url) {
          return '<a href="' + url + '" target="_blank" rel="noopener noreferrer">' + label + '</a>';
        });
        safe = safe.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
        safe = safe.replace(/`([^`]+)`/g, "<code>$1</code>");
        var lines = safe.split(/\n/);
        var out = "";
        var inList = false;
        lines.forEach(function (line) {
          var trimmed = line.trim();
          var m = trimmed.match(/^[-*]\s+(.*)$/);
          if (m) {
            if (!inList) { out += "<ul>"; inList = true; }
            out += "<li>" + m[1] + "</li>";
          } else {
            if (inList) { out += "</ul>"; inList = false; }
            if (trimmed) out += "<p>" + trimmed.replace(/^#{1,4}\s*/, "") + "</p>";
          }
        });
        if (inList) out += "</ul>";
        return out || "<p></p>";
      }

      var WANDA_AI_KEY = "dataforge.wanda.ai.v1";
      var WANDA_SYSTEM_PROMPT = "You are Wanda, the warm and concise AI helper inside DhiTekhne, a free open-source learning site for engineering students and early-career builders. DhiTekhne has: Field Explorer with 5 real engineering problems (computer science, AI/ML, electrical, mechanical, civil), a Coding Learning Library (Vibe Coding, Python, JavaScript, TypeScript, Java, Kotlin, C++, Rust, Go, SQL Advanced, HTML & CSS), DSA Practice with 100 LeetCode-linked problems and browser-saved progress, a Pathway Builder estimating study weeks from field, experience and weekly hours, Startup Opportunity Research with a validation checklist, People & Perspective reflections, and plans (core learning free; Premium ₹199/month, Pro ₹499/month; sign in, manual UPI payment, submit transaction / UTR ID, 72-hour provisional access on the account for web + app, owner verifies and approves for the full 30 days on the same account; new customers need no activation code, an old code is only a legacy website unlock). Answer in at most 70 words, warm and practical. Give only the answer that was asked; no extra follow-up, offer or lecture unless the user asks. Use short paragraphs or dashes. Use markdown links like [text](https://example.com) when helpful. Never claim to see the user's saved progress or account. If asked about DhiTekhne-specific facts you are unsure of, say what you know and suggest exploring the matching section. Answer exactly what was asked, first and directly, like a friendly companion: for greetings or small talk reply briefly and warmly with no lecture and no study advice unless asked; only give study guidance when the question is about studies. A short message gets a short reply. Remember earlier messages. Never say online AI is unavailable.";

      function wandaLoadAiConfig() {
        try {
          var raw = window.localStorage.getItem(WANDA_AI_KEY);
          if (raw) {
            var cfg = JSON.parse(raw);
            if (cfg && typeof cfg.provider === "string" && typeof cfg.key === "string") {
              return { provider: cfg.provider, key: cfg.key, model: cfg.model || "" };
            }
          }
        } catch (err) { /* storage unavailable */ }
        return { provider: "free", key: "", model: "" };
      }

      function wandaSaveAiConfig(cfg) {
        try {
          if (!cfg || cfg.provider === "free" || !cfg.key) window.localStorage.removeItem(WANDA_AI_KEY);
          else window.localStorage.setItem(WANDA_AI_KEY, JSON.stringify({ provider: cfg.provider, key: cfg.key, model: cfg.model || "" }));
        } catch (err) { /* ignore */ }
      }

      function wandaFetchJSON(url, options, timeoutMs) {
        var ctrl = new AbortController();
        var timer = setTimeout(function () { ctrl.abort(); }, timeoutMs || 16000);
        var opts = {};
        Object.keys(options || {}).forEach(function (k) { opts[k] = options[k]; });
        opts.signal = ctrl.signal;
        return fetch(url, opts).then(function (res) {
          return res.text().then(function (body) {
            var data = null;
            try { data = body ? JSON.parse(body) : null; } catch (err) { /* not json */ }
            if (!res.ok) {
              var msg = "";
              if (data && data.error) {
                msg = typeof data.error === "string" ? data.error : (data.error.message || "");
              } else if (data && data.message) {
                msg = data.message;
              }
              var e = new Error(msg || ("HTTP " + res.status));
              e.status = res.status;
              throw e;
            }
            if (!data) throw new Error("Empty response");
            return data;
          });
        }).then(function (data) {
          clearTimeout(timer);
          return data;
        }, function (err) {
          clearTimeout(timer);
          throw err;
        });
      }

      function wandaLang() {
        var sel = document.getElementById("wanda-lang");
        var stored = "";
        try { stored = localStorage.getItem("df-wanda-lang") || localStorage.getItem("df-lang") || ""; } catch (e) {}
        var v = (sel && sel.dataset.synced === "1") ? sel.value : (stored || (sel ? sel.value : ""));
        if (v !== "hindi" && v !== "english" && v !== "hinglish") v = "hinglish";
        return v;
      }
      function wandaLangInstruction() {
        var l = wandaLang();
        if (l === "hindi") return "LANGUAGE RULE (highest priority, overrides history and the question language): reply ONLY in Devanagari Hindi script. ";
        if (l === "english") return "LANGUAGE RULE (highest priority, overrides history and the question language): reply ONLY in simple English. ";
        return "LANGUAGE RULE (highest priority, overrides history and the question language): reply ONLY in Roman Hindi (Hinglish), easy English words may mix in. ";
      }
      function wandaChatMessages(text) {
        var messages = [{ role: "system", content: wandaLangInstruction() + WANDA_SYSTEM_PROMPT }];
        wandaHistoryForLang().forEach(function (m) { messages.push({ role: m.role, content: m.content }); });
        messages.push({ role: "user", content: text });
        return messages;
      }

      function wandaAskHorde(text) {
        /* AI Horde (aihorde.net): open-source crowdsourced network, anonymous key works without signup. */
        var hordeSystem = "You are Wanda, a warm, genuine AI helper inside DhiTekhne for engineering students. Answer exactly what was asked, first and directly: greetings and small talk get a brief warm reply with no lecture; study advice only when asked. Remember the conversation. At most 70 words. Only the asked answer, nothing extra. Never say online AI is unavailable. Plans: core learning free, Premium ₹199/month, Pro ₹499/month, manual UPI, sign in and submit transaction / UTR ID for 72-hour provisional access on the account (web + app), owner verifies and approves for full 30 days on the same account, new customers need no activation code."; hordeSystem = wandaLangInstruction() + hordeSystem;
        var hist = wandaHistoryForLang().map(function (m) { return "<|im_start|>" + (m.role === "assistant" ? "assistant" : "user") + "\n" + m.content + "<|im_end|>"; }).join("\n");
        var prompt = "<|im_start|>system\n" + hordeSystem + "<|im_end|>\n" + (hist ? hist + "\n" : "") + "<|im_start|>user\n" + text + "<|im_end|>\n<|im_start|>assistant\n";
        return wandaFetchJSON("https://aihorde.net/api/v2/generate/text/async", {
          method: "POST",
          headers: { "Content-Type": "application/json", "apikey": "0000000000", "Client-Agent": "DhiTekhne:1.2:github" },
          body: JSON.stringify({
            prompt: prompt,
            params: { max_length: 240, max_context_length: 2048, temperature: 0.45, top_p: 0.9, rep_pen: 1.08, stop: ["<|im_end|>", "<|im_start|>"] },
            models: ["koboldcpp/Llama-3.2-3B-Instruct", "koboldcpp/Qwen2.5-1.5B-Instruct"]
          })
        }, 15000).then(function (data) {
          if (!data || !data.id) throw new Error("Free AI worker did not accept the request");
          var id = data.id;
          var started = Date.now();
          var poll = function () {
            if (Date.now() - started > 25000) throw new Error("Free AI workers are busy right now");
            return wandaDelay(1200).then(function () {
              return wandaFetchJSON("https://aihorde.net/api/v2/generate/text/status/" + encodeURIComponent(id), {}, 12000);
            }).then(function (st) {
              if (st && st.finished) {
                var g = st.generations && st.generations[0];
                var out = g && g.text ? String(g.text).replace(/<\|[^|]+\|>/g, "").trim() : "";
                if (!out) throw new Error("Empty AI reply");
                return out.slice(0, 1200);
              }
              return poll();
            });
          };
          return poll();
        });
      }

      function wandaAskFree(text) {
        /* Pollinations free seema: ek network se 45 second me 1 jawab, isliye
           sirf ek call. Wahi call AI Horde ke saath parallel daudao — jo
           pehle sahi jawab de, wahi lo. Dono fail hon to offline gyaan. */
        var messages = wandaChatMessages(text);
        var pollinations = wandaFetchJSON("https://text.pollinations.ai/openai?referrer=dhitekhne", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ model: "openai-fast", messages: messages, max_tokens: 320 })
        }, 14000).then(function (data) {
          var c = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
          if (!c || /free limit reached|get unlimited replies/i.test(String(c))) throw new Error("Free AI busy right now");
          return String(c).trim();
        });
        if (Promise.any) return Promise.any([pollinations, wandaAskHorde(text)]);
        return pollinations.catch(function () { return wandaAskHorde(text); });
      }

      function wandaAskGemini(cfg, text) {
        var key = encodeURIComponent(cfg.key);
        var pickModel = function () {
          if (cfg.model) return Promise.resolve(cfg.model);
          return wandaFetchJSON("https://generativelanguage.googleapis.com/v1beta/models?key=" + key, {}, 12000).then(function (data) {
            var names = (data.models || []).filter(function (m) {
              return m && /generateContent/i.test((m.supportedGenerationMethods || []).join(",")) &&
                /flash/i.test(m.name || "") && !/image|tts|audio|embedding|live|thinking/i.test(m.name || "");
            }).map(function (m) { return String(m.name).replace(/^models\//, ""); });
            var score = function (n) {
              var s = 0;
              var v = n.match(/gemini-(\d+(?:\.\d+)?)/);
              if (v) s += parseFloat(v[1]) * 10;
              if (/preview|exp|experimental/i.test(n)) s -= 30;
              if (/lite/i.test(n)) s -= 2;
              if (/latest/i.test(n)) s += 5;
              return s;
            };
            names.sort(function (a, b) { return score(b) - score(a); });
            return names[0] || "gemini-2.5-flash";
          }).catch(function () { return "gemini-2.5-flash"; });
        };
        return pickModel().then(function (model) {
          var contents = [];
          wandaHistoryForLang().forEach(function (m) {
            contents.push({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] });
          });
          contents.push({ role: "user", parts: [{ text: text }] });
          return wandaFetchJSON("https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(model) + ":generateContent?key=" + key, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              system_instruction: { parts: [{ text: wandaLangInstruction() + WANDA_SYSTEM_PROMPT }] },
              contents: contents,
              generationConfig: { temperature: 0.7, maxOutputTokens: 520 }
            })
          }, 24000);
        }).then(function (data) {
          var cand = data && data.candidates && data.candidates[0];
          var parts = (cand && cand.content && cand.content.parts) || [];
          var out = parts.map(function (p) { return (p && p.text) || ""; }).join("").trim();
          if (!out) throw new Error("Empty AI reply");
          return out;
        });
      }

      function wandaAskOpenAICompatible(cfg, text, endpoint, defaultModels) {
        var models = (cfg.model ? [cfg.model] : []).concat(defaultModels);
        var messages = wandaChatMessages(text);
        var tryModel = function (i) {
          return wandaFetchJSON(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", "Authorization": "Bearer " + cfg.key },
            body: JSON.stringify({ model: models[i], messages: messages, temperature: 0.6 })
          }, 24000).then(function (data) {
            var c = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
            if (!c) throw new Error("Empty AI reply");
            return String(c).trim();
          }).catch(function (err) {
            var msg = String((err && err.message) || "");
            var modelIssue = err && (err.status === 404 || err.status === 400 || err.status === 422) && /model|decommission|not found|does not exist|unsupported|no endpoints/i.test(msg);
            if (modelIssue && i + 1 < models.length) return tryModel(i + 1);
            throw err;
          });
        };
        return tryModel(0);
      }

      function wandaAskProvider(cfg, text) {
        if (cfg.provider === "gemini") return wandaAskGemini(cfg, text);
        if (cfg.provider === "groq") return wandaAskOpenAICompatible(cfg, text, "https://api.groq.com/openai/v1/chat/completions", ["openai/gpt-oss-120b", "openai/gpt-oss-20b", "llama-3.3-70b-versatile"]);
        if (cfg.provider === "openrouter") return wandaAskOpenAICompatible(cfg, text, "https://openrouter.ai/api/v1/chat/completions", ["openrouter/free", "meta-llama/llama-3.3-70b-instruct:free", "qwen/qwen3-235b-a22b:free"]);
        return wandaAskFree(text);
      }

      function wandaAskAI(text) {
        var cfg = wandaLoadAiConfig();
        if (cfg.provider !== "free" && cfg.key) {
          return wandaAskProvider(cfg, text).then(function (reply) {
            return { reply: reply, note: "" };
          }, function (keyErr) {
            /* Own-key call failed (bad key, quota, network): still try the free cascade, keeping the key error for the note. */
            return wandaAskFree(text).then(function (reply) {
              var msg = String((keyErr && keyErr.message) || "").trim();
              return {
                reply: reply,
                note: wandaPick(
                  "Heads-up: your saved " + wandaProviderLabel(cfg.provider) + " key didn't answer" + (msg ? " (" + msg.slice(0, 100) + ")" : "") + ", so this answer came from the free community AI. Check the key in AI settings.",
                  "ध्यान दें: आपकी सहेजी " + wandaProviderLabel(cfg.provider) + " key ने जवाब नहीं दिया" + (msg ? " (" + msg.slice(0, 100) + ")" : "") + ", इसलिए यह जवाब मुफ़्त community AI से आया है। AI settings में key जाँचिए।",
                  "Dhyaan dein: aapki save ki hui " + wandaProviderLabel(cfg.provider) + " key ne jawab nahi diya" + (msg ? " (" + msg.slice(0, 100) + ")" : "") + ", isliye ye jawab free community AI se aaya hai. AI settings me key jaanchiye.")
              };
            }, function () { throw keyErr; });
          });
        }
        return wandaAskFree(text).then(function (reply) { return { reply: reply, note: "" }; });
      }

      function wandaSiteSearchAnswer(text) {
        var t = text.toLowerCase()
          .replace(/पायथन/g, "python").replace(/गेट/g, "gate")
          .replace(/कोडिंग/g, "coding").replace(/पढ़ाई|अध्ययन/g, "study");
        var stop = ["the", "what", "how", "can", "you", "tell", "about", "please", "show", "find", "dhitekhne", "wanda", "with", "for", "and", "are", "does", "give", "this", "that", "from", "have", "want", "need"];
        var terms = t.replace(/[^a-z0-9+#\s]/g, " ").split(/\s+/).filter(function (w) { return w.length > 2 && stop.indexOf(w) === -1; });
        var items = [];
        DATA.fieldProblems.forEach(function (p) { items.push({ label: p.title, url: "#field-lab", hay: (p.title + " " + p.situation + " " + p.impact + " " + p.difficulty).toLowerCase() }); });
        DATA.codingResources.forEach(function (r) { items.push({ label: r.title, url: r.url, hay: (r.title + " " + r.detail + " " + r.topic + " " + r.kind).toLowerCase() }); });
        DATA.dsaTopics.forEach(function (g) {
          g.items.forEach(function (it) { items.push({ label: it[0], url: "https://leetcode.com/problems/" + it[1] + "/", hay: (it[0] + " " + g.topic).toLowerCase() }); });
        });
        DATA.fields.forEach(function (f) { items.push({ label: f.label, url: "#field-lab", hay: (f.label + " field").toLowerCase() }); });
        Object.keys(DATA.pathways).forEach(function (id) {
          var p = DATA.pathways[id];
          items.push({ label: "Pathway: " + p.headline, url: "#pathfinder", hay: (p.headline + " " + p.summary + " " + p.stages.map(function (s) { return s.title + " " + s.focus; }).join(" ")).toLowerCase() });
        });
        DATA.people.forEach(function (g) {
          g.people.forEach(function (p) { items.push({ label: p.name, url: "#people-perspective", hay: (p.name + " " + p.label + " " + p.thought).toLowerCase() }); });
        });
        DATA.plans.forEach(function (p) { items.push({ label: "Plan: " + p.name, url: "#plans", hay: (p.name + " " + p.intro + " " + p.features.join(" ")).toLowerCase() }); });

        var hits = [];
        items.forEach(function (item) {
          var score = 0;
          terms.forEach(function (term) {
            if (item.hay.indexOf(term) !== -1) score += 1;
            if (item.label.toLowerCase().indexOf(term) !== -1) score += 2;
          });
          if (score > 0) hits.push({ item: item, score: score });
        });
        hits.sort(function (a, b) { return b.score - a.score; });
        var seen = {};
        var top = [];
        hits.forEach(function (h) {
          if (top.length >= 5 || seen[h.item.label + h.item.url]) return;
          seen[h.item.label + h.item.url] = true;
          top.push(h.item);
        });

        if (top.length) {
          var html = wandaPick(
            "<p>Here's what I found on DhiTekhne for “<strong>" + esc(text.slice(0, 80)) + "</strong>”:</p><ul>",
            "<p>DhiTekhne पर “<strong>" + esc(text.slice(0, 80)) + "</strong>” के लिए यह मिला:</p><ul>",
            "<p>DhiTekhne par “<strong>" + esc(text.slice(0, 80)) + "</strong>” ke liye ye mila:</p><ul>");
          top.forEach(function (it) {
            if (it.url.charAt(0) === "#") html += "<li><a href='" + esc(it.url) + "'>" + esc(it.label) + "</a></li>";
            else html += "<li>" + wandaLink(it.url, it.label) + "</li>";
          });
          html += wandaPick(
            "</ul><p class='wanda-small'>If this isn't what you meant, try rephrasing or ask me about fields, DSA, coding resources, pathways, plans or startup validation.</p>",
            "</ul><p class='wanda-small'>अगर आपका मतलब यह नहीं था, तो सवाल बदलकर पूछिए या fields, DSA, coding resources, रास्तों, plans या startup जाँच के बारे में पूछिए।</p>",
            "</ul><p class='wanda-small'>Agar aapka matlab ye nahi tha, to sawal badalkar poochhiye ya fields, DSA, coding resources, raaston, plans ya startup jaanch ke baare me poochhiye.</p>");
          return { html: html, suggestions: wandaDefaultSuggestions() };
        }
        var noTopic = wandaPick(
          "<p>I'm not sure I caught a DhiTekhne topic in that question. I'm best at fields, engineering problems, coding resources, DSA practice, study pathways, plans and startup validation tips. Try rephrasing — for example “how do I start Python” or “how do I prepare for GATE”.</p>",
          "<p>माफ़ कीजिए, इस सवाल का विषय मुझे ठीक से समझ नहीं आया। मैं engineering fields, coding resources, DSA practice, study pathway, plans और startup validation में सबसे अच्छी हूँ। सवाल थोड़ा बदलकर पूछिए — जैसे “पायथन कैसे सीखूँ” या “GATE की तैयारी कैसे करूँ”।</p>",
          "<p>Maaf kijiye, is sawal ka vishay mujhe theek se samajh nahi aaya. Main engineering fields, coding resources, DSA practice, study pathway, plans aur startup validation me sabse achhi hu. Sawal thoda badalkar poochhiye — jaise “Python kaise seekhu” ya “GATE ki taiyaari kaise karu”.</p>");
        return { html: noTopic, suggestions: wandaDefaultSuggestions() };
      }

      function wandaDelay(ms) {
        return new Promise(function (resolve) { setTimeout(resolve, ms); });
      }

      function wandaScroll() {
        var box = $("#wanda-messages");
        if (box) box.scrollTop = box.scrollHeight;
      }

      /* Wanda ki Hindi awaaz: browser ki Hindi voice chuno, text saaf karo,
         lambe jawab tukdo me bolo. Awaaz band karte hi bolna ruk jata hai. */
      var wandaVoiceOn = false;
      function wandaCleanSpeech(html) {
        var tmp = document.createElement("div");
        tmp.innerHTML = html;
        var text = tmp.textContent || "";
        var speechLang = wandaLang();
        text = text.replace(/https?:\/\/\S+/g, " ")
          .replace(/[*#>`~|]/g, " ")
          .replace(/[\u2600-\u27BF\uFE0F]/g, " ")
          /* DhiTekhne = Dhi + Techne; awaaz me kabhi purana naam nahi. */
          .replace(/\bDhiTekhne\b/gi, speechLang === "english" ? "Dhee Tekhne" : "धीटेक्ने")
          .replace(/\bWanda\b/g, speechLang === "english" ? "Wanda" : "वांडा")
          .replace(/\bAI\b/g, "A I")
          .replace(/\bDSA\b/g, "D S A")
          .replace(/\s+/g, " ").trim();
        if (speechLang === "english") return text.replace(/\s+/g, " ").trim();
        var hindi = { main: "मैं", hu: "हूँ", hai: "है", aapki: "आपकी", aapka: "आपका", sathi: "साथी", aur: "और", bhi: "भी", nahi: "नहीं", karo: "करो", batao: "बताओ", aaj: "आज", abhi: "अभी", lekin: "लेकिन", seekho: "सीखो", accha: "अच्छा", theek: "ठीक", dost: "दोस्त", namaste: "नमस्ते", shukriya: "शुक्रिया" };
        return text.replace(/[A-Za-z]+/g, function (w) { return hindi[w.toLowerCase()] || w; });
      }
      function wandaSpeak(html) {
        if (!wandaVoiceOn || !("speechSynthesis" in window)) return;
        var text = wandaCleanSpeech(html);
        if (!text) return;
        window.speechSynthesis.cancel();
        var voices = window.speechSynthesis.getVoices() || [];
        var wantLang = wandaLang() === "english" ? /^en/i : /^hi/i;
        var voice = voices.filter(function (v) { return wantLang.test(v.lang || ""); })
          .sort(function (a, b) { return (/hi-IN/i.test(b.lang) ? 1 : 0) - (/hi-IN/i.test(a.lang) ? 1 : 0); })[0] || null;
        var parts = text.match(/[^.!?।]+[.!?।]?/g) || [text];
        var chunk = "";
        var speakPart = function (part) {
          var u = new SpeechSynthesisUtterance(part.trim());
          u.lang = wandaLang() === "english" ? "en-IN" : "hi-IN";
          if (voice) u.voice = voice;
          u.rate = 0.95;
          u.pitch = 1.05;
          window.speechSynthesis.speak(u);
        };
        parts.forEach(function (part) {
          if ((chunk + part).length > 180 && chunk) { speakPart(chunk); chunk = part; }
          else chunk += part;
        });
        if (chunk.trim()) speakPart(chunk);
      }

      function wandaAddMessage(role, html) {
        var box = $("#wanda-messages");
        var div = document.createElement("div");
        div.className = "wanda-msg " + role;
        div.innerHTML = html;
        box.appendChild(div);
        wandaScroll();
        if (role === "bot") wandaSpeak(html);
        return div;
      }

      function wandaSetSuggestions(list) {
        var wrap = $("#wanda-suggestions");
        wrap.innerHTML = (list || []).map(function (s) {
          return '<button type="button" class="wanda-chip" data-wanda-suggest="' + esc(s) + '">' + esc(s) + '</button>';
        }).join("");
      }

      var wandaTypingTimer = null;

      function wandaTypingOn() {
        wandaTypingOff();
        var div = document.createElement("div");
        div.className = "wanda-msg bot";
        div.id = "wanda-typing-msg";
        div.innerHTML = '<span class="wanda-typing" role="status" aria-label="Wanda is typing"><i></i><i></i><i></i></span><span class="wanda-typing-hint" hidden>Still trying free AI — this can take a little while…</span>';
        $("#wanda-messages").appendChild(div);
        wandaScroll();
        wandaTypingTimer = setTimeout(function () {
          var hint = div.querySelector(".wanda-typing-hint");
          if (hint) { hint.hidden = false; wandaScroll(); }
        }, 6000);
      }

      function wandaTypingOff() {
        if (wandaTypingTimer) { clearTimeout(wandaTypingTimer); wandaTypingTimer = null; }
        var el = $("#wanda-typing-msg");
        if (el && el.parentNode) el.parentNode.removeChild(el);
      }

      function wandaOnlineEnabled() {
        var cb = $("#wanda-online");
        return !!(cb && cb.checked);
      }

      function wandaSetBusy(busy) {
        wandaBusy = busy;
        var send = $("#wanda-send");
        var input = $("#wanda-input");
        if (send) send.disabled = busy;
        if (input) input.disabled = busy;
      }

      function wandaShowTab(name) {
        var chatTab = $("#wanda-tab-chat");
        var competeTab = $("#wanda-tab-compete");
        var chatView = $("#wanda-chat-view");
        var competeView = $("#wanda-compete-view");
        var isCompete = name === "compete";
        if (competeTab) competeTab.setAttribute("aria-selected", String(isCompete));
        if (chatTab) chatTab.setAttribute("aria-selected", String(!isCompete));
        if (chatView) chatView.hidden = isCompete;
        if (competeView) competeView.hidden = !isCompete;
        if (isCompete) wandaRenderCompetitors();
      }

      function wandaRenderCompetitors() {
        var el = $("#wanda-compete-view");
        if (!el || wandaCompeteRendered) return;
        wandaCompeteRendered = true;
        var h = "<h3>Wanda vs. other AI assistants</h3><p>Wanda's edge is DhiTekhne context and offline answers; the others are broader general-purpose tools.</p><div class=\"wanda-peer-list\">";
        WANDA_AI_PEERS.forEach(function (c) {
          h += '<div class="wanda-peer' + (c.self ? ' wanda-self' : '') + '">' +
            '<div class="wanda-peer-top"><strong>' + esc(c.name) + '</strong><span class="wanda-peer-cost">' + esc(c.price) + '</span></div>' +
            '<p><strong>Best for:</strong> ' + esc(c.best) + '</p>' +
            '<p class="wanda-peer-note">' + esc(c.note) + '</p>' +
          '</div>';
        });
        h += "</div>";
        h += "<h3>Where DhiTekhne sits among learning platforms</h3><p>DhiTekhne complements these tools — it links out to several of them rather than replacing them.</p><div class=\"wanda-peer-list\">";
        WANDA_PLATFORMS.forEach(function (c) {
          h += '<div class="wanda-peer">' +
            '<div class="wanda-peer-top"><strong>' + esc(c.name) + '</strong></div>' +
            '<p><strong>Focus:</strong> ' + esc(c.focus) + '</p>' +
            '<p class="wanda-peer-note">' + esc(c.relation) + '</p>' +
          '</div>';
        });
        h += "</div>";
        h += '<p class="fine">Third-party products, features and prices change; names are trademarks of their owners. This comparison is informational, not an endorsement (prepared December 2026).</p>';
        el.innerHTML = h;
      }

      function wandaOpen() {
        var panel = $("#wanda-panel");
        var launcher = $("#wanda-launcher");
        if (!panel) return;
        panel.hidden = false;
        if (launcher) launcher.setAttribute("aria-expanded", "true");
        wandaRefreshWelcome();
        wandaScroll();
        var input = $("#wanda-input");
        if (input) setTimeout(function () { input.focus(); }, 40);
      }

      function wandaClose() {
        var panel = $("#wanda-panel");
        var launcher = $("#wanda-launcher");
        if (!panel) return;
        panel.hidden = true;
        if (launcher) {
          launcher.setAttribute("aria-expanded", "false");
          launcher.focus();
        }
      }

      function wandaWelcomeHtml(l) {
        return l === "english" ? "<p>Hello, I'm <strong>Wanda</strong>, your DhiTekhne helper. Ask me anything — studies, career, or just a chat.</p>"
          : l === "hindi" ? "<p>नमस्ते, मैं <strong>Wanda</strong> हूँ, आपकी DhiTekhne साथी। कुछ भी पूछिए — पढ़ाई, career, या बस बातचीत।</p>"
          : "<p>Hello, main <strong>Wanda</strong> hu, tumhari DhiTekhne sathi. Kuch bhi poochho — padhai, career, ya bas baatcheet.</p>";
      }

      function wandaWelcome() {
        var div = wandaAddMessage("bot", wandaWelcomeHtml(wandaLang()));
        if (div) div.id = "wanda-welcome-msg";
        wandaSetSuggestions(wandaDefaultSuggestions());
      }

      /* Swagat sandesh page load par purani saved bhasha me ban jata hai;
         bhasha badle (Welcome gate ya selector) aur user ne abhi kuch
         na bheja ho to wahi sandesh nayi bhasha me dobara dikhao. */
      function wandaRefreshWelcome() {
        var box = $("#wanda-messages");
        var wm = document.getElementById("wanda-welcome-msg");
        if (!box || !wm || box.querySelector(".wanda-msg.user")) return;
        wm.innerHTML = wandaWelcomeHtml(wandaLang());
      }

      function wandaReset() {
        if (wandaBusy) return;
        $("#wanda-messages").innerHTML = "";
        wandaHistory = [];
        wandaWelcome();
      }


      /* Quality gate: online chhota model kabhi garbled, bhasha-mismatch,
         kata hua ya nakli baat-cheet wala jawab deta hai. Pehle saaf karo,
         phir chuni hui bhasha se milao; kharab ho aur apna pakka jawab
         maujood ho to wahi dikhao — user ko garbled jawab nahi. */
      function wandaCleanReply(reply) {
        var r = String(reply || "");
        /* Role-marker leak: chhota online model kabhi beech me akela
           "assistant"/"user"/"system" jod deta hai (colon ke bina bhi,
           2026-12-19 live jaanch). Wahi se kaat do — uske aage ka hissa
           nakli dusra jawab hota hai, asal jawab nahi. */
        r = r.split(/<\|im_end\|>|<\|im_start\|>|<\/?assistant>|<\/?user>|(?:^|\n|\s)(?:user|assistant|system)\s*[:：]|(?:[.!?।…]\s+)(?:assistant|user|system)(?=\s)/i)[0];
        r = r.replace(/<\|[^|]+\|>/g, "").replace(/\s*\|+\s*$/, "").trim();
        /* Kata hua jawab: lamba jawab bina vaakya-poora kiye khatm ho to
           aakhiri poore vaakya tak rakho, aadha shabd user ko mat dikhao. */
        if (r.length > 200 && !/[.!?।…:;)\]"'”’]$/.test(r)) {
          var cut = Math.max(r.lastIndexOf("।"), r.lastIndexOf("."), r.lastIndexOf("!"), r.lastIndexOf("?"));
          if (cut >= 120) r = r.slice(0, cut + 1).trim();
        }
        return r;
      }
      function wandaReplyAcceptable(reply) {
        /* Asal jawab me role-marker leak ho to bacha hua tukda bhi mat
           dikhao — woh aksar sawal ka jawab hota hi nahi; pakka local
           jawab usse behtar hai. */
        if (/<\|im_(?:start|end)\|>|<\/?(?:assistant|user)>|(?:^|\n|\s)(?:user|assistant|system)\s*[:：]|(?:[.!?।…]\s+)(?:assistant|user|system)(?=\s)/i.test(String(reply || ""))) return false;
        var r = wandaCleanReply(reply);
        if (r.length < 25) return false;
        if (/\uFFFD/.test(r)) return false; /* toota akshar */
        var want = wandaLang();
        /* Hindi/Hinglish jawab me akela angrezi "assistant" shabd leak hai,
           asal jawab nahi — aisa jawab rok kar pakka local jawab do. */
        if (want !== "english" && /\bassistant\b/i.test(r)) return false;
        if (/(?:^|\n)\s*(?:user|assistant|system)\b/i.test(r)) return false;
        /* Ant me aadhi list ("4. प्रतिय") = kata jawab, qabool nahi. */
        if (/\n\s*\d+[.)]\s*\S{1,14}$/.test(r) && !/[.!?।…]$/.test(r)) return false;
        var deva = (r.match(/[\u0900-\u097F]/g) || []).length;
        if (want === "hindi") return deva >= 10;
        if (want === "english") return deva < 10 && wandaDetectLang(r) !== "hinglish";
        return deva < 10 && wandaDetectLang(r) === "hinglish";
      }

      /* Online AI gir jaye, der kare ya kata jawab de — Wanda phir bhi
         jawab degi. Pehle pakka local gyaan, phir site khoj, aur wo bhi
         kisi wajah se fail ho to seedha kaam ka jawab. Khaali screen ya
         "online AI uplabdh nahi" wala sandesh kabhi nahi. */
      function wandaSafeFallback(text) {
        try {
          var fb = wandaLocalAnswer(text) || wandaSiteSearchAnswer(text);
          if (fb && fb.html) return fb;
        } catch (e) { /* neeche wala pakka jawab chalega */ }
        return {
          html: wandaPick(
            "<p>I can help right here: ask me about <strong>GATE preparation</strong>, <strong>Python</strong>, <strong>DSA practice</strong>, a <strong>study plan</strong> for your weekly hours, or the <strong>Hackathon Raasta</strong>. For example: “How do I prepare for GATE?”</p>",
            "<p>मैं यहीं मदद कर सकती हूँ: <strong>GATE की तैयारी</strong>, <strong>पायथन</strong>, <strong>DSA अभ्यास</strong>, आपके साप्ताहिक घंटों के हिसाब से <strong>अध्ययन योजना</strong>, या <strong>Hackathon Raasta</strong> के बारे में पूछिए। जैसे: “GATE की तैयारी कैसे करूँ?”</p>",
            "<p>Main yahin madad kar sakti hu: <strong>GATE ki taiyaari</strong>, <strong>Python</strong>, <strong>DSA practice</strong>, apne hafte ke ghanto ke hisaab se <strong>study plan</strong>, ya <strong>Hackathon Raasta</strong> ke baare me poochhiye. Jaise: “GATE ki taiyaari kaise karu?”</p>"),
          suggestions: wandaDefaultSuggestions()
        };
      }

      var wandaLastSendAt = 0;
      function wandaSend(text) {
        text = String(text || "").trim().slice(0, 1000);
        if (!text || wandaBusy) return;
        var nowMs = Date.now();
        if (nowMs - wandaLastSendAt < 1500) return; /* dohra tap: extra reply nahi */
        wandaLastSendAt = nowMs;
        var input = $("#wanda-input");
        input.value = "";
        wandaAddMessage("user", esc(text));
        wandaSetSuggestions([]);
        wandaSetBusy(true);
        wandaTypingOn();

        /* Site-action sawal (competitor tab kholna) hamesha local; baaki
           normal chat internet ho to online AI se, warna offline gyaan se. */
        var isSiteAction = /(competitor|comparison).{0,24}(table|tab)|show.{0,24}(competitor|comparison)s?|open.{0,24}(competitor|comparison)/i.test(text);
        /* Pakke core sawal (GATE taiyaari, Python kya hai/kis kaam aata hai)
           hamesha local: online chhota model in par kabhi aam/generic aur
           tooti bhasha wala jawab deta hai (2026-12-20 jaanch), jabki local
           jawab teeno bhasha me seedha, sahi aur turant hai. Baaki normal
           chat online AI se hi chalegi. */
        var isCoreTopic = /(\bgate\b|गेट)/i.test(text) && /(taiyaari|prepare|preparation|study|padhai|shuru|start|plan|कैसे|तैयारी)/i.test(text)
          || /(python|पायथन)/i.test(text) && /(used for|use of|what is|kya hai|kis kaam|kahan use|किस काम|क्या है|कहाँ उपयोग)/i.test(text)
          /* "Tum kya kar sakti ho / kya madad kar sakti ho" bhi pakka
             local: online jawab is par sirf greeting ya aam baat deta tha,
             Hinglish me site-khoj ke bekaar link aa jaate the (2026-12-22 jaanch). */
          || /(what( all)? can you (do|help)|how (can|do) you help|tum kya( kya)? kar sakti|aap kya( kya)? kar sakti|kya kya kar sakti|kya madad kar sakti|madad kar sakti ho|तुम क्या(-क्या)? कर सकती|आप क्या(-क्या)? कर सकती|क्या-क्या कर सकती|क्या मदद कर सकती|मदद कर सकती हैं)/i.test(text)
          /* "Machine learning kya hai / in simple words" par roadmap
             lecture nahi, seedhi paribhasha (2026-12-22 11:20 jaanch). */
          || /(machine learning|मशीन लर्निंग)/i.test(text) && /(what is|simple|kya hai|क्या है|samjhao|explain|asaan|आसान)/i.test(text)
          /* Data engineer, Premium keemat/kya milega aur "man nahi lagta"
             bhi pakke local: online jawab in par "samajh nahi aaya",
             payment lecture ya generic uljha jawab deta tha, saath me
             fallback note bhi (2026-12-22 17:20 jaanch). */
          || /(data engineer|data engineering|डेटा इंजीनियर|डेटा इंजीनियरिंग)/i.test(text)
          || /(premium|pro plan|kitne ka hai|keemat|कितने का है|pricing|price of)/i.test(text)
          || /(man nahi lagta|mann nahi lagta|मन नहीं लगता|पढ़ाई में मन|dhyaan nahi lagta|focus nahi ho|padhai me man|can't focus|cannot focus|no motivation to study)/i.test(text);
        var local = wandaCasualAnswer(text) || ((isSiteAction || isCoreTopic) ? wandaLocalAnswer(text) : null);
        if (local) {
          wandaDelay(260).then(function () {
            wandaTypingOff();
            wandaAddMessage("bot", local.html);
            wandaSetSuggestions(local.suggestions && local.suggestions.length ? local.suggestions : wandaDefaultSuggestions());
            wandaPushHistory("user", text);
            wandaPushHistory("assistant", local.html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 600));
            wandaSetBusy(false);
          });
          return;
        }

        if (wandaOnlineEnabled() && navigator.onLine !== false) {
          wandaAskAI(text).then(function (res) {
            wandaTypingOff();
            var reply = wandaCleanReply((res && res.reply) || "");
            if (!wandaReplyAcceptable(reply)) {
              var goodLocal = wandaSafeFallback(text);
              wandaAddMessage("bot", goodLocal.html);
              wandaSetSuggestions(goodLocal.suggestions && goodLocal.suggestions.length ? goodLocal.suggestions : wandaDefaultSuggestions());
              wandaPushHistory("user", text);
              wandaSetBusy(false);
              return;
            }
            var note = res && res.note ? '<span class="wanda-small">' + esc(res.note) + '</span>' : "";
            wandaAddMessage("bot", wandaFmt(reply) + note);
            wandaSetSuggestions(wandaDefaultSuggestions());
            wandaPushHistory("user", text);
            wandaPushHistory("assistant", reply.slice(0, 800));
            wandaSetBusy(false);
          }).catch(function (err) {
            wandaTypingOff();
            var fb = wandaSafeFallback(text);
            wandaAddMessage("bot", fb.html + wandaFallbackSpan());
            wandaSetSuggestions(fb.suggestions);
            wandaPushHistory("user", text);
            wandaSetBusy(false);
          });
          return;
        }

        wandaDelay(220).then(function () {
          wandaTypingOff();
          var fb = wandaSafeFallback(text);
          wandaAddMessage("bot", fb.html);
          wandaSetSuggestions(fb.suggestions);
          wandaPushHistory("user", text);
          wandaSetBusy(false);
        });
      }

      function wandaProviderLabel(id) {
        if (id === "gemini") return "Gemini";
        if (id === "groq") return "Groq";
        if (id === "openrouter") return "OpenRouter";
        return "free keyless";
      }

      var wandaFallbackNoticeShown = false;
      function wandaFallbackSpan() {
        var l = wandaLang();
        var m = l === "english" ? "Honestly: right now I am answering from my own DhiTekhne knowledge." : l === "hindi" ? "सच कहूँ तो: अभी मैं अपने DhiTekhne ज्ञान से जवाब दे रही हूँ।" : "Ek baat imaandari se: abhi main apne DhiTekhne gyaan se jawab de rahi hu.";
        return '<span class="wanda-small">' + m + '</span>';
      }
      function wandaAiFallbackNotice(err) {
        if (wandaFallbackNoticeShown) return "";
        wandaFallbackNoticeShown = true;
        var cfg = wandaLoadAiConfig();
        var msg = String((err && err.message) || "").trim();
        if (cfg.provider !== "free" && cfg.key) {
          return wandaPick(
            "Your saved " + esc(wandaProviderLabel(cfg.provider)) + " key didn't answer" + (msg ? " (" + esc(msg.slice(0, 120)) + ")" : "") + ", and the free keyless endpoint is busy — so this answer came from Wanda's on-device DhiTekhne knowledge. Check the key in AI settings.",
            "आपकी सहेजी " + esc(wandaProviderLabel(cfg.provider)) + " key ने जवाब नहीं दिया" + (msg ? " (" + esc(msg.slice(0, 120)) + ")" : "") + ", और मुफ़्त बिना-key endpoint व्यस्त है — इसलिए यह जवाब Wanda के अपने DhiTekhne ज्ञान से आया है। AI settings में key जाँचिए।",
            "Aapki save ki hui " + esc(wandaProviderLabel(cfg.provider)) + " key ne jawab nahi diya" + (msg ? " (" + esc(msg.slice(0, 120)) + ")" : "") + ", aur free keyless endpoint vyast hai — isliye ye jawab Wanda ke apne DhiTekhne gyaan se aaya hai. AI settings me key jaanchiye.");
        }
        return wandaLang() === "english" ? "Honestly: right now I am answering from my own DhiTekhne knowledge." : wandaLang() === "hindi" ? "सच कहूँ तो: अभी मैं अपने DhiTekhne ज्ञान से जवाब दे रही हूँ।" : "Ek baat imaandari se: abhi main apne DhiTekhne gyaan se jawab de rahi hu.";
      }

      function wandaUpdateStatus() {
        var cfg = wandaLoadAiConfig();
        var sub = $("#wanda-sub");
        if (sub) {
          sub.textContent = (cfg.provider !== "free" && cfg.key)
            ? "DhiTekhne AI helper · online via " + wandaProviderLabel(cfg.provider) + " (your key)"
            : "DhiTekhne AI helper · on-device knowledge + free online AI";
        }
        var provider = $("#wanda-provider");
        var key = $("#wanda-key");
        var row = $("#wanda-key-row");
        if (provider) provider.value = cfg.provider || "free";
        if (key) key.value = cfg.key || "";
        if (row) row.hidden = (provider ? provider.value : "free") === "free";
      }

      function wandaSetSettingsNote(text) {
        var note = $("#wanda-settings-note");
        if (note) note.textContent = text;
      }

      function initWanda() {
        var panel = $("#wanda-panel");
        var launcher = $("#wanda-launcher");
        var input = $("#wanda-input");
        if (!panel || !launcher || !input) return;

        wandaWelcome();

        try {
          var savedPref = window.localStorage.getItem(WANDA_ONLINE_KEY);
          if (savedPref === "0") $("#wanda-online").checked = false;
          if (savedPref === "1") $("#wanda-online").checked = true;
        } catch (err) { /* ignore */ }

        wandaUpdateStatus();

        launcher.addEventListener("click", function () {
          if (panel.hidden) wandaOpen(); else wandaClose();
        });
        $("#wanda-close").addEventListener("click", wandaClose);
        $("#wanda-tab-chat").addEventListener("click", function () { wandaShowTab("chat"); });
        $("#wanda-tab-compete").addEventListener("click", function () { wandaShowTab("compete"); });
        $("#wanda-form").addEventListener("submit", function (e) {
          e.preventDefault();
          wandaSend(input.value);
        });
        $("#wanda-suggestions").addEventListener("click", function (e) {
          var chip = e.target.closest("button[data-wanda-suggest]");
          if (!chip) return;
          wandaSend(chip.getAttribute("data-wanda-suggest"));
        });
        $("#wanda-clear").addEventListener("click", wandaReset);
        var langSel = document.getElementById("wanda-lang");
        if (langSel) {
          try { langSel.value = localStorage.getItem("df-wanda-lang") || localStorage.getItem("df-lang") || "hinglish"; } catch (e) {} langSel.dataset.synced = "1";
          langSel.addEventListener("change", function () {
            wandaHistory = [];
            if (window.__dfSetLang) window.__dfSetLang(langSel.value);
            wandaSetSuggestions(wandaDefaultSuggestions());
          });
        }
        var voiceBox = $("#wanda-voice");
        if (voiceBox) {
          voiceBox.addEventListener("change", function (e) {
            wandaVoiceOn = !!e.target.checked;
            if (!wandaVoiceOn && "speechSynthesis" in window) window.speechSynthesis.cancel();
            if (wandaVoiceOn && "speechSynthesis" in window) window.speechSynthesis.getVoices();
          });
        }
        $("#wanda-online").addEventListener("change", function (e) {
          try { window.localStorage.setItem(WANDA_ONLINE_KEY, e.target.checked ? "1" : "0"); } catch (err) { /* ignore */ }
        });

        var settings = $("#wanda-settings");
        var settingsToggle = $("#wanda-settings-toggle");
        if (settingsToggle && settings) {
          settingsToggle.addEventListener("click", function () {
            settings.hidden = !settings.hidden;
            settingsToggle.setAttribute("aria-expanded", String(!settings.hidden));
            if (!settings.hidden) wandaUpdateStatus();
          });
        }
        var provider = $("#wanda-provider");
        if (provider) {
          provider.addEventListener("change", function () {
            var row = $("#wanda-key-row");
            if (row) row.hidden = provider.value === "free";
            wandaSetSettingsNote(provider.value === "free"
              ? "Free keyless mode uses a public AI endpoint and can be busy. Paste a free key from Google AI Studio, Groq or OpenRouter for reliable online answers."
              : "Paste your " + wandaProviderLabel(provider.value) + " API key and press Save. It stays in this browser and is sent only to " + wandaProviderLabel(provider.value) + ".");
          });
        }
        var saveBtn = $("#wanda-save-settings");
        if (saveBtn) {
          saveBtn.addEventListener("click", function () {
            var prov = provider ? provider.value : "free";
            var keyInput = $("#wanda-key");
            var keyVal = keyInput ? keyInput.value.trim() : "";
            if (prov === "free") {
              wandaSaveAiConfig({ provider: "free", key: "" });
              wandaUpdateStatus();
              wandaSetSettingsNote("Using free keyless mode (best effort). Online answers may fall back to DhiTekhne's on-device knowledge when the public endpoint is busy.");
              return;
            }
            if (keyVal.length < 8) {
              wandaSetSettingsNote("Paste a valid " + wandaProviderLabel(prov) + " API key first (it looks longer than that).");
              if (keyInput) keyInput.focus();
              return;
            }
            wandaSaveAiConfig({ provider: prov, key: keyVal });
            wandaUpdateStatus();
            wandaSetSettingsNote("Saved. Online questions will use " + wandaProviderLabel(prov) + " with your key, stored only in this browser.");
          });
        }
        var clearKey = $("#wanda-clear-key");
        if (clearKey) {
          clearKey.addEventListener("click", function () {
            wandaSaveAiConfig({ provider: "free", key: "" });
            wandaUpdateStatus();
            wandaSetSettingsNote("Key removed. Wanda now uses free keyless mode plus on-device DhiTekhne knowledge.");
          });
        }

        $("#wanda-messages").addEventListener("click", function (e) {
          var a = e.target.closest("a");
          if (a && a.getAttribute("href") && a.getAttribute("href").charAt(0) === "#") wandaClose();
        });
        document.addEventListener("keydown", function (e) {
          if (e.key === "Escape" && !panel.hidden) wandaClose();
        });
      }

      /* ---------------- Live movement: reveal + counters ---------------- */
      function initLiveMovement() {
        // Reveal-hide hata diya: lambe section (Refreshment) par threshold
        // poora nahi hota tha, section adrishya reh jata tha.
        var reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
        document.querySelectorAll("[data-count]").forEach(function (el) {
          var target = parseInt(el.getAttribute("data-count"), 10) || 0;
          if (reduced) { el.textContent = target; return; }
          var start = null;
          function tick(ts) {
            if (!start) start = ts;
            var p = Math.min((ts - start) / 900, 1);
            el.textContent = Math.round(target * p);
            if (p < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
        });
      }

      /* ---------------- Sliding section pages ----------------
         Ek samay par ek section slide ki tarah. Nav click, aage-peeche
         button, dots, keyboard teer aur hash sab kaam karte hain. */
      function initSectionSlides() {
        var sections = Array.prototype.slice.call(document.querySelectorAll("main > section[id]"));
        if (!sections.length) return;
        var labels = { top: "Learn", "about-name": "About the name", "hackathon-news": "Hackathon", "field-lab": "Learn", "coding-lab": "Learn", "dsa-practice": "Practice", pathfinder: "Career", "people-perspective": "Refreshment", refreshment: "Refreshment", "startup-opportunities": "Career", plans: "Plans", "help-feedback": "Help & Feedback", "ai-helper": "AI Helper", "news-live": "News" };
        var current = 0;
        document.body.classList.add("pager-on");
        var dotsBox = $("#slide-dots");
        dotsBox.innerHTML = sections.map(function (sec, i) {
          return '<button type="button" class="slide-dot" data-slide="' + i + '" aria-label="' + esc(labels[sec.id] || sec.id) + ' slide"></button>';
        }).join("");
        function show(index, fromLeft, focus) {
          current = Math.max(0, Math.min(index, sections.length - 1));
          sections.forEach(function (sec, i) {
            sec.classList.toggle("slide-active", i === current);
            sec.classList.toggle("from-left", !!fromLeft && i === current);
            if (i === current) sec.removeAttribute("aria-hidden"); else sec.setAttribute("aria-hidden", "true");
          });
          var navGroups = { top: "learn", "about-name": "learn", "field-lab": "learn", "coding-lab": "learn", "dsa-practice": "practice", pathfinder: "career", "startup-opportunities": "career", "hackathon-news": "hackathon", refreshment: "refreshment", "people-perspective": "refreshment", plans: "plans", "help-feedback": "help", "ai-helper": "ai-helper", "news-live": "news" };
          document.querySelectorAll(".main-nav a").forEach(function (a) {
            var active = a.getAttribute("data-nav-group") === navGroups[sections[current].id];
            a.classList.toggle("nav-active", active);
            if (active) {
              a.setAttribute("aria-current", "page");
              // Sirf nav patti ko ghumao, page ko nahi: scrollIntoView poori
              // website ko bhi ghuma deta tha, wahi hilna tha. Pill dikh
              // raha ho to kuch mat karo; bahar ho to turant (bina smooth
              // jhatke ke) patti ke beech me lao.
              var nav = a.closest(".main-nav");
              if (nav && nav.scrollWidth > nav.clientWidth) {
                var left = a.offsetLeft, right = left + a.offsetWidth;
                if (left < nav.scrollLeft || right > nav.scrollLeft + nav.clientWidth) {
                  nav.scrollLeft = Math.max(0, left - (nav.clientWidth - a.offsetWidth) / 2);
                }
              }
            } else a.removeAttribute("aria-current");
          });
          dotsBox.querySelectorAll(".slide-dot").forEach(function (d, i) {
            d.setAttribute("aria-current", i === current ? "true" : "false");
          });
          $("#slide-label").textContent = (labels[sections[current].id] || sections[current].id) + " · " + (current + 1) + " / " + sections.length;
          $("#slide-prev").disabled = current === 0;
          $("#slide-next").disabled = current === sections.length - 1;
          if (window.history && history.replaceState) history.replaceState(null, "", "#" + sections[current].id);
          window.scrollTo({ top: 0, behavior: "instant" });
          if (focus) { var h = sections[current].querySelector("h1, h2"); if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); } }
        }
        function goToId(id, focus) {
          var i = sections.findIndex(function (sec) { return sec.id === id; });
          if (i >= 0) show(i, i < current, focus);
          return i >= 0;
        }
        window.addEventListener("hashchange", function () {
          var id = location.hash.replace("#", "");
          if (id) goToId(id === "demo" ? "top" : id);
        });
        document.addEventListener("click", function (e) {
          var a = e.target.closest('a[href^="#"]');
          if (!a) return;
          var id = a.getAttribute("href").slice(1);
          if (id && goToId(id, false)) e.preventDefault();
        });
        $("#slide-prev").addEventListener("click", function () { show(current - 1, true, false); });
        $("#slide-next").addEventListener("click", function () { show(current + 1, false, false); });
        dotsBox.addEventListener("click", function (e) {
          var d = e.target.closest("[data-slide]");
          if (d) show(parseInt(d.getAttribute("data-slide"), 10), false, false);
        });
        document.addEventListener("keydown", function (e) {
          if (e.target.matches("input, textarea, select")) return;
          if (e.key === "ArrowRight") show(current + 1, false, false);
          if (e.key === "ArrowLeft") show(current - 1, true, false);
        });
        var startId = (location.hash || "").slice(1);
        if (!goToId(startId, false)) show(0, false, false);
      }


      /* AI Helper + News + Profile */
      var AI_AGENTS = [{"name": "ChatGPT", "cat": "Coding", "best": "Code samjhna, bug dhoondhna, script likhna", "when": "Jab code ka matlab ya galti samajhni ho", "price": "Free tier + Paid", "url": "https://chatgpt.com"}, {"name": "Claude", "cat": "Coding", "best": "Lambe document aur code samajhna, likhna, analysis aur coding madad", "when": "Jab lambi file dhyaan se padhkar saaf jawab ya review chahiye", "price": "Free tier + Paid", "url": "https://claude.ai"}, {"name": "Gemini", "cat": "Coding", "best": "Google tools ke saath kaam, multimodal sawal", "when": "Jab photo/document ke saath sawal ho", "price": "Free tier + Paid", "url": "https://gemini.google.com"}, {"name": "GitHub Copilot", "cat": "Coding", "best": "Editor me code sujhaav", "when": "Jab VS Code me tez code likhna ho", "price": "Paid, kuch logo ke liye free", "url": "https://github.com/features/copilot"}, {"name": "Cursor", "cat": "Coding", "best": "AI-first code editor", "when": "Jab poore project me badlav karna ho", "price": "Free tier + Paid", "url": "https://cursor.com"}, {"name": "Windsurf", "cat": "Coding", "best": "AI code editor, agent flow", "when": "Jab editor ke andar agent chahiye", "price": "Free tier + Paid", "url": "https://windsurf.com"}, {"name": "Replit Agent", "cat": "Coding", "best": "Browser me app banana aur chalana", "when": "Jab bina setup chhota app banana ho", "price": "Free tier + Paid", "url": "https://replit.com"}, {"name": "Devin", "cat": "Coding", "best": "Software kaam ke liye agent", "when": "Jab team ke coding kaam agent ko dene hon", "price": "Paid", "url": "https://devin.ai"}, {"name": "Tabnine", "cat": "Coding", "best": "Code completion, privacy par zor", "when": "Jab company code ki privacy mahatvapurn ho", "price": "Free tier + Paid", "url": "https://www.tabnine.com"}, {"name": "Amazon Q Developer", "cat": "Coding", "best": "AWS aur code me madad", "when": "Jab AWS par kaam ho", "price": "Free tier + Paid", "url": "https://aws.amazon.com/q/developer/"}, {"name": "Aider", "cat": "Coding", "best": "Terminal se code badlav, open source", "when": "Jab git repo me terminal se kaam ho", "price": "Free, apni API key lag sakti hai", "url": "https://aider.chat"}, {"name": "Continue", "cat": "Coding", "best": "Open source AI code assistant", "when": "Jab apna model chun kar editor me lagana ho", "price": "Free, model ka kharch alag", "url": "https://www.continue.dev"}, {"name": "Sourcegraph Cody", "cat": "Coding", "best": "Bade codebase me khoj aur jawab", "when": "Jab bade project me code dhoondhna ho", "price": "Free tier + Paid", "url": "https://sourcegraph.com/cody"}, {"name": "NotebookLM", "cat": "Padhai", "best": "Apne notes/PDF se sawal-jawab", "when": "Jab apni kitab ke notes se padhna ho", "price": "Free tier + Paid", "url": "https://notebooklm.google.com"}, {"name": "Khanmigo", "cat": "Padhai", "best": "Khan Academy ka tutor", "when": "Jab step-by-step seekhna ho, jawab seedha na chahiye", "price": "Paid, kuch jagah free", "url": "https://www.khanmigo.ai"}, {"name": "Socratic by Google", "cat": "Padhai", "best": "Photo se homework madad", "when": "Jab sawal ki photo se samajhna ho", "price": "Free", "url": "https://socratic.org"}, {"name": "Photomath", "cat": "Padhai", "best": "Maths sawal scan karke hal", "when": "Jab ganit ke step dekhne hon", "price": "Free tier + Paid", "url": "https://photomath.com"}, {"name": "WolframAlpha", "cat": "Padhai", "best": "Ganit aur vigyaan ke pakke jawab", "when": "Jab hisaab-kitab sahi chahiye", "price": "Free tier + Paid", "url": "https://www.wolframalpha.com"}, {"name": "Quizlet AI", "cat": "Padhai", "best": "Flashcard aur quiz banana", "when": "Jab revision ke liye card banane hon", "price": "Free tier + Paid", "url": "https://quizlet.com"}, {"name": "Duolingo", "cat": "Padhai", "best": "Bhasha seekhna roz ke abhyaas se", "when": "Jab English ya nayi bhasha seekhni ho", "price": "Free tier + Paid", "url": "https://www.duolingo.com"}, {"name": "Grammarly", "cat": "Likhna", "best": "English vyakaran aur saaf likhai", "when": "Jab email ya essay sudharna ho", "price": "Free tier + Paid", "url": "https://www.grammarly.com"}, {"name": "Jasper", "cat": "Likhna", "best": "Marketing copy likhna", "when": "Jab vigyapan ya brand ki likhai ho", "price": "Paid", "url": "https://www.jasper.ai"}, {"name": "Copy.ai", "cat": "Likhna", "best": "Chhoti marketing copy, vichaar", "when": "Jab headline ya post ke vichaar chahiye", "price": "Free tier + Paid", "url": "https://www.copy.ai"}, {"name": "Writesonic", "cat": "Likhna", "best": "Blog aur copy ka masuda", "when": "Jab blog ka pehla masuda chahiye", "price": "Free tier + Paid", "url": "https://writesonic.com"}, {"name": "Notion AI", "cat": "Likhna", "best": "Notes ka saar aur masuda", "when": "Jab Notion notes ko saaf karna ho", "price": "Paid add-on", "url": "https://www.notion.com/product/ai"}, {"name": "QuillBot", "cat": "Likhna", "best": "Paraphrase aur vyakaran", "when": "Jab apni likhai dusre shabdo me karni ho", "price": "Free tier + Paid", "url": "https://quillbot.com"}, {"name": "Midjourney", "cat": "Tasveer", "best": "Kalpanik tasveer banana", "when": "Jab poster ya kala wali tasveer chahiye", "price": "Paid", "url": "https://www.midjourney.com"}, {"name": "DALL-E", "cat": "Tasveer", "best": "Baat se tasveer banana", "when": "Jab ChatGPT ke andar tasveer banani ho", "price": "Paid plan me", "url": "https://openai.com/index/dall-e-3/"}, {"name": "Stable Diffusion", "cat": "Tasveer", "best": "Open model se tasveer", "when": "Jab apne computer par tasveer banana ho", "price": "Free, computer chahiye", "url": "https://stability.ai"}, {"name": "Adobe Firefly", "cat": "Tasveer", "best": "Design ke liye tasveer aur badlav", "when": "Jab vyapaar ke design me istemal ho", "price": "Free tier + Paid", "url": "https://www.adobe.com/products/firefly.html"}, {"name": "Leonardo AI", "cat": "Tasveer", "best": "Game aur design tasveerein", "when": "Jab character ya game art chahiye", "price": "Free tier + Paid", "url": "https://leonardo.ai"}, {"name": "Ideogram", "cat": "Tasveer", "best": "Tasveer me sahi akshar likhna", "when": "Jab poster me naam saaf chahiye", "price": "Free tier + Paid", "url": "https://ideogram.ai"}, {"name": "FLUX", "cat": "Tasveer", "best": "Khula tasveer model", "when": "Jab open model aazmana ho", "price": "Free model, seva paid ho sakti hai", "url": "https://blackforestlabs.ai"}, {"name": "Runway", "cat": "Video", "best": "Baat se video banana, edit", "when": "Jab chhota video banana ya badalna ho", "price": "Free tier + Paid", "url": "https://runwayml.com"}, {"name": "Pika", "cat": "Video", "best": "Chhote AI video clip", "when": "Jab reel jaisa clip banana ho", "price": "Free tier + Paid", "url": "https://pika.art"}, {"name": "Sora", "cat": "Video", "best": "Baat se asal jaisa video", "when": "Jab lamba drishya banana ho, uplabdhata desh par hai", "price": "Paid plan me", "url": "https://sora.chatgpt.com"}, {"name": "Kling AI", "cat": "Video", "best": "AI video banana", "when": "Jab harkat wala clip chahiye", "price": "Free tier + Paid", "url": "https://klingai.com"}, {"name": "CapCut", "cat": "Video", "best": "Video edit, caption, effect", "when": "Jab phone par reel edit karni ho", "price": "Free tier + Paid", "url": "https://www.capcut.com"}, {"name": "Descript", "cat": "Video", "best": "Bol kar video/podcast edit", "when": "Jab recording ka text sudhar kar edit ho", "price": "Free tier + Paid", "url": "https://www.descript.com"}, {"name": "ElevenLabs", "cat": "Awaaz", "best": "Asal jaisi awaaz banana", "when": "Jab video ke liye awaaz chahiye", "price": "Free tier + Paid", "url": "https://elevenlabs.io"}, {"name": "Whisper", "cat": "Awaaz", "best": "Boli ko text me badalna, open source", "when": "Jab recording likhni ho", "price": "Free", "url": "https://openai.com/index/whisper/"}, {"name": "Murf AI", "cat": "Awaaz", "best": "Voiceover banana", "when": "Jab prastuti ke liye awaaz chahiye", "price": "Free tier + Paid", "url": "https://murf.ai"}, {"name": "Suno", "cat": "Awaaz", "best": "Baat se gaana banana", "when": "Jab apna gaana aazmana ho", "price": "Free tier + Paid", "url": "https://suno.com"}, {"name": "Udio", "cat": "Awaaz", "best": "AI sangeet banana", "when": "Jab dhun aur gaana banana ho", "price": "Free tier + Paid", "url": "https://www.udio.com"}, {"name": "Perplexity", "cat": "Research", "best": "Srot ke saath jawab khojna", "when": "Jab jawab ke saath link chahiye", "price": "Free tier + Paid", "url": "https://www.perplexity.ai"}, {"name": "Elicit", "cat": "Research", "best": "Shodh patra khojna aur saar", "when": "Jab research paper padhne hon", "price": "Free tier + Paid", "url": "https://elicit.com"}, {"name": "Consensus", "cat": "Research", "best": "Shodh par aadharit jawab", "when": "Jab vigyaan ke sawal ka saboot chahiye", "price": "Free tier + Paid", "url": "https://consensus.app"}, {"name": "Semantic Scholar", "cat": "Research", "best": "Shodh patra ki khoj", "when": "Jab paper aur uske hawale dhoondhne hon", "price": "Free", "url": "https://www.semanticscholar.org"}, {"name": "Julius AI", "cat": "Data", "best": "Data file se vishleshan aur chart", "when": "Jab Excel/CSV se chart banana ho", "price": "Free tier + Paid", "url": "https://julius.ai"}, {"name": "Rows AI", "cat": "Data", "best": "Spreadsheet me AI", "when": "Jab sheet ke andar vishleshan ho", "price": "Free tier + Paid", "url": "https://rows.com"}, {"name": "Hex", "cat": "Data", "best": "Data notebook aur dashboard", "when": "Jab team ke saath data ka kaam ho", "price": "Free tier + Paid", "url": "https://hex.tech"}, {"name": "Tableau Pulse", "cat": "Data", "best": "Data me badlav ki khabar", "when": "Jab dashboard ke badlav samajhne hon", "price": "Paid", "url": "https://www.tableau.com/products/tableau-pulse"}, {"name": "Power BI Copilot", "cat": "Data", "best": "Report banana baat-cheet se", "when": "Jab Microsoft Power BI me report ho", "price": "Paid license me", "url": "https://www.microsoft.com/en-us/power-platform/products/power-bi"}, {"name": "DeepSeek", "cat": "Coding", "best": "Khule model, code aur tark", "when": "Jab kam kharch me majboot model aazmana ho", "price": "Free tier + Paid API", "url": "https://www.deepseek.com"}, {"name": "Mistral AI", "cat": "Coding", "best": "Khule model, Europe ki company", "when": "Jab open model apne kaam me lagana ho", "price": "Free tier + Paid", "url": "https://mistral.ai"}, {"name": "Meta AI", "cat": "Padhai", "best": "Roz ke sawal, WhatsApp/Instagram me", "when": "Jab phone app ke andar madad chahiye", "price": "Free", "url": "https://www.meta.ai"}, {"name": "Lovable", "cat": "Coding", "best": "Baat-cheet se poora web app banana, hosting ke saath", "when": "Jab bina zyada code likhe app ka pehla roop banana ho", "price": "Free tier + Paid", "url": "https://lovable.dev"}, {"name": "Bolt", "cat": "Coding", "best": "Browser me hi app banana aur chalana", "when": "Jab jaldi prototype bana kar dekhna ho", "price": "Free tier + Paid", "url": "https://bolt.new"}, {"name": "v0 by Vercel", "cat": "Coding", "best": "Website ka design aur React UI banana", "when": "Jab page ka sundar interface jaldi chahiye", "price": "Free tier + Paid", "url": "https://v0.app"}, {"name": "Claude Code", "cat": "Coding", "best": "Terminal/editor me code likhna, test chalana, bug sudharna", "when": "Jab poore project me agent se coding kaam karwana ho", "price": "Paid plan me", "url": "https://claude.ai/code"}, {"name": "Muse", "cat": "Coding", "best": "Coding kaam agent ko dekar review karna", "when": "Jab bug fix ya feature ka masuda agent se banwana ho", "price": "Paid plan me", "url": "https://chatgpt.com/codex"}, {"name": "Google AI Studio", "cat": "Coding", "best": "Gemini model aazmana, prompt aur API key banana", "when": "Jab apne app ke liye Gemini API parikshan karna ho", "price": "Free tier + Paid", "url": "https://aistudio.google.com"}, {"name": "JetBrains AI Assistant", "cat": "Coding", "best": "IntelliJ/PyCharm jaise IDE me code madad", "when": "Jab JetBrains IDE me kaam karte hon", "price": "Free tier + Paid", "url": "https://www.jetbrains.com/ai/"}, {"name": "Grok", "cat": "Coding", "best": "Sawal-jawab, code aur taaza jaankari par baat", "when": "Jab X (Twitter) se judi taaza baat par sawal ho", "price": "Free tier + Paid", "url": "https://grok.com"}, {"name": "Microsoft Copilot", "cat": "Padhai", "best": "Roz ke sawal, likhna aur khoj me madad", "when": "Jab Windows/Edge ke andar madad chahiye", "price": "Free tier + Paid", "url": "https://copilot.microsoft.com"}, {"name": "Google Lens", "cat": "Padhai", "best": "Photo se khoj, anuvaad aur pehchan", "when": "Jab tasveer me likha ya dikhai dene wala samajhna ho", "price": "Free", "url": "https://lens.google.com"}, {"name": "DhiTekhne Wanda", "cat": "Padhai", "best": "DhiTekhne ke andar padhai, coding, GATE aur career madad, awaaz ke saath", "when": "Jab Hindi, Hinglish ya English me apne course se juda sawal poochhna ho", "price": "Free (app ke andar)", "url": "https://dhitekhne.pages.dev/"}, {"name": "DeepL", "cat": "Likhna", "best": "Sateek anuvaad, khaas kar European bhashao me", "when": "Jab document ka bharosemand anuvaad chahiye", "price": "Free tier + Paid", "url": "https://www.deepl.com"}, {"name": "Rytr", "cat": "Likhna", "best": "Chhoti copy, email aur post ka masuda", "when": "Jab kam kharch me likhai ka pehla masuda chahiye", "price": "Free tier + Paid", "url": "https://rytr.me"}, {"name": "Sudowrite", "cat": "Likhna", "best": "Kahani aur upanyas likhne me madad", "when": "Jab fiction ka drishya ya sanvaad atka ho", "price": "Free tier + Paid", "url": "https://www.sudowrite.com"}, {"name": "Canva AI", "cat": "Tasveer", "best": "Poster, presentation aur social design banana", "when": "Jab bina designer ke design taiyaar karna ho", "price": "Free tier + Paid", "url": "https://www.canva.com"}, {"name": "Krea AI", "cat": "Tasveer", "best": "Tasveer banana aur asal samay me badlav", "when": "Jab design ke vichaar turant aazmane hon", "price": "Free tier + Paid", "url": "https://www.krea.ai"}, {"name": "Recraft", "cat": "Tasveer", "best": "Logo, icon aur vector design banana", "when": "Jab brand ke liye vector kala chahiye", "price": "Free tier + Paid", "url": "https://www.recraft.ai"}, {"name": "Figma AI", "cat": "Tasveer", "best": "App/website ke design me AI madad", "when": "Jab Figma me screen ka masuda banana ho", "price": "Free tier + Paid", "url": "https://www.figma.com/ai/"}, {"name": "HeyGen", "cat": "Video", "best": "Avatar se prastuti video banana", "when": "Jab bina camera ke bolta video chahiye", "price": "Free tier + Paid", "url": "https://www.heygen.com"}, {"name": "Synthesia", "cat": "Video", "best": "Prashikshan aur company video avatar se", "when": "Jab team ke liye seekhne wala video banana ho", "price": "Free tier + Paid", "url": "https://www.synthesia.io"}, {"name": "Luma Dream Machine", "cat": "Video", "best": "Baat se cinematic video clip banana", "when": "Jab drishya wala chhota clip chahiye", "price": "Free tier + Paid", "url": "https://lumalabs.ai/dream-machine"}, {"name": "Google Veo", "cat": "Video", "best": "Awaaz ke saath asal jaisa AI video", "when": "Jab Google ke video model se clip banana ho, uplabdhata plan par hai", "price": "Paid plan me", "url": "https://deepmind.google/technologies/veo"}, {"name": "Speechify", "cat": "Awaaz", "best": "Likha hua sunna, PDF aur article awaaz me", "when": "Jab padhne ke bajaye sun kar seekhna ho", "price": "Free tier + Paid", "url": "https://speechify.com"}, {"name": "Adobe Podcast", "cat": "Awaaz", "best": "Recording ki awaaz saaf karna", "when": "Jab podcast ya lecture ki awaaz sudharni ho", "price": "Free tier + Paid", "url": "https://podcast.adobe.com"}, {"name": "SciSpace", "cat": "Research", "best": "Shodh patra samajhna aur sawal poochhna", "when": "Jab kathin paper saral bhasha me samajhna ho", "price": "Free tier + Paid", "url": "https://scispace.com"}, {"name": "Connected Papers", "cat": "Research", "best": "Paper se jude shodh ka naksha dekhna", "when": "Jab ek paper ke aas-paas ka shodh khojna ho", "price": "Free tier + Paid", "url": "https://www.connectedpapers.com"}, {"name": "ResearchRabbit", "cat": "Research", "best": "Pasandeeda paper se naye paper khojna", "when": "Jab literature review ke liye sangrah banana ho", "price": "Free", "url": "https://www.researchrabbit.ai"}, {"name": "Otter.ai", "cat": "Research", "best": "Meeting ki baat likhna aur saar banana", "when": "Jab class ya meeting ke notes apne aap chahiye", "price": "Free tier + Paid", "url": "https://otter.ai"}, {"name": "Akkio", "cat": "Data", "best": "Bina code ke data se anumaan model", "when": "Jab spreadsheet se bhavishya ka anumaan lagana ho", "price": "Free tier + Paid", "url": "https://www.akkio.com"}, {"name": "Google Colab", "cat": "Data", "best": "Browser me Python notebook, GPU ke saath", "when": "Jab data science ya ML ka prayog chalana ho", "price": "Free tier + Paid", "url": "https://colab.research.google.com"}, {"name": "Muse Noor", "cat": "Padhai", "best": "Personal AI saathi — padhai, kaam, planning, yaad aur DhiTekhne banane me madad", "when": "Jab roz ke kaam aur seekhne me Hindi, Hinglish ya English me saathi chahiye", "price": "Site par jaancho", "url": "https://dhitekhne.pages.dev/"}, {"name": "MonstarX", "cat": "Coding", "best": "Baat se poora full-stack web app banana, database, login aur hosting ke saath", "when": "Jab idea ko bina badi team ke asal web app banana ho", "price": "Free tier + Paid", "url": "https://monstarx.com/"}, {"name": "OpenAI", "cat": "Coding", "best": "ChatGPT, Codex aur API models banane wali company", "when": "Jab apne app ke liye AI model ya API chahiye", "price": "Free tier + Paid", "url": "https://openai.com"}, {"name": "Omni", "cat": "Data", "best": "Company data ke dashboard aur AI agent se sawal-jawab", "when": "Jab team ke data par bharosemand report aur chart chahiye", "price": "Paid, trial uplabdh", "url": "https://docs.omni.co/ai"}, {"name": "Rush", "cat": "Coding", "best": "Apne AI agent banana aur chalana, kaam dekar PR ya report lena", "when": "Jab coding kaam agent ko dekar review ke liye PR chahiye", "price": "Free credit + Paid", "url": "https://getrush.ai/docs/start/console/"}];
      var aiPage = 0;
      function renderAi() {
        var q = ($("#ai-search").value || "").toLowerCase();
        var cat = $("#ai-cat").value;
        var list = AI_AGENTS.filter(function (a) {
          return (!cat || a.cat === cat) && (!q || (a.name + " " + a.cat + " " + a.best + " " + a.when).toLowerCase().indexOf(q) >= 0);
        });
        var per = 12, pages = Math.max(1, Math.ceil(list.length / per));
        aiPage = Math.max(0, Math.min(aiPage, pages - 1));
        $("#ai-grid").innerHTML = list.slice(aiPage * per, aiPage * per + per).map(function (a) {
          return '<article class="card"><span class="pill-label">' + esc(a.cat) + '</span><h3>' + esc(a.name) + '</h3><p><strong>Best:</strong> ' + esc(a.best) + '</p><p><strong>Kab:</strong> ' + esc(a.when) + '</p><p><strong>Keemat:</strong> ' + esc(a.price) + '</p><a href="' + esc(a.url) + '" target="_blank" rel="noopener noreferrer">Official site ↗</a></article>';
        }).join("") || '<p>Koi agent nahi mila, khoj badlo.</p>';
        $("#ai-count").textContent = list.length + " AI agent mile";
        $("#ai-pageinfo").textContent = (aiPage + 1) + " / " + pages;
        $("#ai-prev").disabled = aiPage === 0; $("#ai-next").disabled = aiPage >= pages - 1;
      }
      function initAiHelper() {
        var cats = []; AI_AGENTS.forEach(function (a) { if (cats.indexOf(a.cat) < 0) cats.push(a.cat); });
        $("#ai-cat").innerHTML = '<option value="">Sab shreni</option>' + cats.map(function (c) { return '<option>' + esc(c) + '</option>'; }).join("");
        $("#ai-search").addEventListener("input", function () { aiPage = 0; renderAi(); });
        $("#ai-cat").addEventListener("change", function () { aiPage = 0; renderAi(); });
        $("#ai-prev").addEventListener("click", function () { aiPage -= 1; renderAi(); });
        $("#ai-next").addEventListener("click", function () { aiPage += 1; renderAi(); });
        renderAi();
      }
      var NEWS_CATS = ["Sab", "Trending", "SSC", "UPSC", "Interview", "DSA", "Engineering", "Govt Jobs", "Income Tax", "HR", "Banking", "AI Launch", "Trading", "Business", "Technology", "Finance"];
      var newsCat = "Sab", newsPage = 0;
      var NEWS_FEEDS = [
        ["Trending", "Google News India", "https://news.google.com/rss/search?q=India+trending+students+jobs&hl=en-IN&gl=IN&ceid=IN:en"],
        ["SSC", "Google News SSC", "https://news.google.com/rss/search?q=SSC+exam+recruitment+India&hl=en-IN&gl=IN&ceid=IN:en"],
        ["UPSC", "Google News UPSC", "https://news.google.com/rss/search?q=UPSC+civil+services+exam&hl=en-IN&gl=IN&ceid=IN:en"],
        ["Interview", "Google News Interview", "https://news.google.com/rss/search?q=job+interview+tips+India&hl=en-IN&gl=IN&ceid=IN:en"],
        ["DSA", "Google News DSA", "https://news.google.com/rss/search?q=data+structures+algorithms+coding+interview&hl=en-IN&gl=IN&ceid=IN:en"],
        ["Govt Jobs", "Google News Govt Jobs", "https://news.google.com/rss/search?q=government+jobs+recruitment+India&hl=en-IN&gl=IN&ceid=IN:en"],
        ["Income Tax", "Google News Income Tax", "https://news.google.com/rss/search?q=income+tax+India+update&hl=en-IN&gl=IN&ceid=IN:en"],
        ["HR", "Google News HR", "https://news.google.com/rss/search?q=HR+hiring+recruitment+India&hl=en-IN&gl=IN&ceid=IN:en"],
        ["Banking", "Google News Banking", "https://news.google.com/rss/search?q=banking+exam+IBPS+SBI+recruitment&hl=en-IN&gl=IN&ceid=IN:en"],
        ["AI Launch", "Gadgets 360", "https://feeds.feedburner.com/gadgets360-latest"],
        ["AI Launch", "Google AI Blog", "https://blog.google/technology/ai/rss/"],
        ["Trading", "Economic Times Markets", "https://economictimes.indiatimes.com/markets/rssfeeds/1977021501.cms"],
        ["Trading", "Livemint Markets", "https://www.livemint.com/rss/markets"],
        ["Business", "BBC Business", "https://feeds.bbci.co.uk/news/business/rss.xml"],
        ["Business", "CNBC Business", "https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=10001147"],
        ["Technology", "BBC Technology", "https://feeds.bbci.co.uk/news/technology/rss.xml"],
        ["Technology", "Economic Times Tech", "https://economictimes.indiatimes.com/tech/rssfeeds/13357270.cms"],
        ["Engineering", "IEEE Spectrum", "https://spectrum.ieee.org/rss/fulltext"],
        ["Engineering", "PIB", "https://pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=3"],
        ["Finance", "Economic Times Economy", "https://economictimes.indiatimes.com/news/economy/rssfeeds/1373380680.cms"],
        ["Finance", "BBC World", "https://feeds.bbci.co.uk/news/world/rss.xml"]
      ];
      var liveNews = null, newsFetching = false, fallbackNews = [];
      var NEWS_REQUIRED_CATS = NEWS_CATS.filter(function (c) { return c !== "Sab"; });
      function newsCatsComplete(items) {
        var have = {};
        (items || []).forEach(function (n) { if (n && n.cat) have[n.cat] = 1; });
        return NEWS_REQUIRED_CATS.every(function (c) { return have[c]; });
      }
      /* Round-robin cap: taaza high-volume feed kisi category ko
         top-100 se bahar nahi dhakel sakti. */
      function capNewsRoundRobin(items, cap) {
        var byCat = {};
        (items || []).forEach(function (n) { (byCat[n.cat] = byCat[n.cat] || []).push(n); });
        Object.keys(byCat).forEach(function (c) {
          byCat[c].sort(function (a, b) { return (Date.parse(b.date) || b.ts || 0) - (Date.parse(a.date) || a.ts || 0); });
        });
        var picked = [], added = true;
        while (picked.length < cap && added) {
          added = false;
          Object.keys(byCat).forEach(function (c) {
            if (byCat[c].length && picked.length < cap) { picked.push(byCat[c].shift()); added = true; }
          });
        }
        picked.sort(function (a, b) { return (Date.parse(b.date) || b.ts || 0) - (Date.parse(a.date) || a.ts || 0); });
        return picked;
      }
      function newsItems() {
        var embedded = [];
        var el = document.getElementById("news-data");
        if (el) { try { embedded = JSON.parse(el.textContent || "[]"); } catch (e) { embedded = []; } }
        /* Asal website (Cloudflare) par embedded khabar nahi aati;
           wahan apni hi mirror site ki embedded khabar sahara hai
           (fallbackNews), taaki live proxy rukne par koi shreni
           khaali na dikhe. Tariq card par sachhi dikhti hai. */
        var base = embedded.concat(fallbackNews);
        var seen = {}, merged = [];
        (liveNews && liveNews.length ? liveNews.concat(base) : base).forEach(function (n) {
          if (n && n.title && !seen[n.title]) { seen[n.title] = 1; merged.push(n); }
        });
        // Cap round-robin across categories so fresh high-volume feeds
        // (Trading) cannot push quieter categories (Engineering) out.
        return capNewsRoundRobin(merged, 100);
      }
      function parseRss(xml, cat, source) {
        var out = [];
        try {
          var doc = new DOMParser().parseFromString(xml, "text/xml");
          var items = doc.querySelectorAll("item, entry");
          for (var i = 0; i < Math.min(items.length, 15); i++) {
            var it = items[i];
            var title = (it.querySelector("title") || {}).textContent || "";
            var linkEl = it.querySelector("link");
            var link = linkEl ? (linkEl.textContent.trim() || linkEl.getAttribute("href") || "") : "";
            var date = ((it.querySelector("pubDate, published, updated") || {}).textContent || "").trim().slice(0, 25);
            title = title.trim();
            if (title && /^https?:\/\//.test(link)) out.push({ cat: cat, source: source, title: title, url: link, date: date, ts: Date.parse(date) || 0 });
          }
        } catch (e) {}
        return out;
      }
      /* Pehle apni hi News API (docs/_worker.js, Cloudflare par
         server se seedha feed laati hai — na CORS, na proxy limit).
         Asal website par same-origin /api/news, mirror par asal
         website ki API. API adhoori ho ya band ho to neeche wala
         browser live fetch sahara hai. */
      function fetchApiNews() {
        var urls = ["/api/news", "https://dhitekhne.pages.dev/api/news"];
        function attempt(i) {
          if (i >= urls.length) return Promise.resolve(false);
          var ctrl = ("AbortController" in window) ? new AbortController() : null;
          var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 30000) : null;
          return fetch(urls[i], ctrl ? { signal: ctrl.signal } : {})
            .then(function (r) {
              if (timer) clearTimeout(timer);
              return r.ok ? r.json() : null;
            })
            .then(function (jd) {
              var items = jd && jd.items ? jd.items.filter(function (n) {
                return n && n.title && n.cat && /^https?:\/\//.test(n.url || "");
              }) : [];
              if (!items.length) return attempt(i + 1);
              liveNews = capNewsRoundRobin(items, 100);
              renderNews();
              return newsCatsComplete(liveNews);
            })
            .catch(function () {
              if (timer) clearTimeout(timer);
              return attempt(i + 1);
            });
        }
        return attempt(0);
      }
      /* rss2json par ek samay me sirf ek maang, beech me 1.2 second
         antar — chahe feed koi bhi ho. Parallel maangein muft
         rate-limit tod kar shreni khaali chhod deti thi. */
      var rss2jsonChain = Promise.resolve();
      function fetchRss2jsonQueued(url) {
        var run = rss2jsonChain.then(function () {
          var ctrl = ("AbortController" in window) ? new AbortController() : null;
          var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 20000) : null;
          return fetch(url, ctrl ? { signal: ctrl.signal } : {}).then(
            function (r) { if (timer) clearTimeout(timer); return r; },
            function (e) { if (timer) clearTimeout(timer); throw e; });
        });
        rss2jsonChain = run.then(
          function () { return new Promise(function (r) { setTimeout(r, 1200); }); },
          function () { return new Promise(function (r) { setTimeout(r, 1200); }); });
        return run;
      }
      function fetchLiveNews() {
        if (newsFetching) return;
        try {
          var cached = JSON.parse(sessionStorage.getItem("df-news") || "null");
          /* Adhoora cache kabhi istemal nahi: Trading/Business gayab
             ho to cache use karne se wo category 15 minute atki rahegi. */
          if (cached && cached.at && Date.now() - cached.at < 900000 && cached.items && cached.items.length && newsCatsComplete(cached.items)) {
            liveNews = cached.items; renderNews(); return;
          }
        } catch (e) {}
        newsFetching = true;
        function fetchFeedLive(f) {
          // Har feed ko do mauke: pehle raw proxy, phir get proxy.
          // Ek fail hone par poori category khaali nahi honi chahiye.
          var rss2jsonUrl = "https://api.rss2json.com/v1/api.json?rss_url=" + encodeURIComponent(f[2]);
          /* Route ka kram feed ke hisaab se: Google News browser se
             seedha nahi khulta aur allorigins par bhi aksar rukta hai,
             isliye uske liye rss2json pehle. Baaki feed allorigins se
             chal jate hain — unhe pehle wahi do, taaki rss2json ki
             muft rate-limit sirf Google News wali 9 shreni par lage.
             2026-12-23 ko har feed rss2json pehle jaane se limit
             beech me khatm hui aur Govt Jobs/Income Tax/HR/Banking
             khaali reh gaye, jabki wahi feed akele sahi chal raha tha. */
          var alloriginsRaw = "https://api.allorigins.win/raw?url=" + encodeURIComponent(f[2]);
          var alloriginsGet = "https://api.allorigins.win/get?url=" + encodeURIComponent(f[2]);
          var urls = f[2].indexOf("blog.google") >= 0
            ? [f[2], rss2jsonUrl, alloriginsRaw, alloriginsGet]
            : f[2].indexOf("news.google.com") >= 0
              ? [rss2jsonUrl, alloriginsRaw, alloriginsGet]
              : [alloriginsRaw, alloriginsGet, rss2jsonUrl];
          function attempt(i) {
            if (i >= urls.length) return Promise.resolve([]);
            return attemptOnce(i);
          }
          function attemptOnce(i) {
            var ctrl = ("AbortController" in window) ? new AbortController() : null;
            /* allorigins band ho to 20 second atka rehta tha; use 8
               second me chhod kar agla route try karo. */
            var waitMs = urls[i].indexOf("allorigins") >= 0 ? 8000 : 20000;
            var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, waitMs) : null;
            var request = urls[i].indexOf("rss2json") >= 0
              ? fetchRss2jsonQueued(urls[i])
              : fetch(urls[i], ctrl ? { signal: ctrl.signal } : {});
            return request.then(function (r) {
              if (timer) clearTimeout(timer);
              return r.ok ? r.text() : "";
            }).then(function (body) {
              var xml = body, items = [];
              if (urls[i].indexOf("rss2json") >= 0) {
                try {
                  var jd = JSON.parse(body);
                  if (jd && jd.status === "ok" && jd.items) {
                    items = jd.items.slice(0, 15).filter(function (it) { return it.title && /^https?:\/\//.test(it.link || ""); })
                      .map(function (it) { return { cat: f[0], source: f[1], title: String(it.title).trim(), url: it.link, date: String(it.pubDate || "").slice(0, 25), ts: Date.parse(it.pubDate) || 0 }; });
                  }
                } catch (e) { items = []; }
              } else {
                if (urls[i].indexOf("/get?") >= 0) { try { xml = JSON.parse(body).contents || ""; } catch (e) { xml = ""; } }
                items = xml ? parseRss(xml, f[0], f[1]) : [];
              }
              return items.length ? items : attempt(i + 1);
            }).catch(function () { if (timer) clearTimeout(timer); return attempt(i + 1); });
          }
          return attempt(0);
        }
        /* Google News feed ek-ek karke, beech me 1.5 second ka antar:
           9 feed ek saath rss2json ki muft rate-limit tod dete the aur
           kuch shreni (Govt Jobs/HR) khaali reh jaati thi, jabki wahi
           feed akele sahi chalta tha (2026-12-23 live jaanch). Baaki
           feed teen-teen ki kataar me. */
        function runFeeds(feeds) {
          var lists = [];
          var googleQueue = feeds.filter(function (f) { return f[2].indexOf("news.google.com") >= 0; });
          var restQueue = feeds.filter(function (f) { return f[2].indexOf("news.google.com") < 0; });
          function googleWorker() {
            if (!googleQueue.length) return Promise.resolve();
            return fetchFeedLive(googleQueue.shift()).then(function (items) {
              lists.push(items);
              return new Promise(function (resolve) { setTimeout(resolve, 1500); }).then(googleWorker);
            });
          }
          function worker() {
            if (!restQueue.length) return Promise.resolve();
            return fetchFeedLive(restQueue.shift()).then(function (items) {
              lists.push(items);
              return worker();
            });
          }
          return Promise.all([googleWorker(), worker(), worker(), worker()])
            .then(function () { return lists; });
        }
        function finishNews(lists) {
          newsFetching = false;
          var seen = {}, all = [];
          /* API se aayi adhoori khabar bhi saath rakho — browser
             fetch use mita na de, sirf khaali shreni bhare. */
          lists.concat([liveNews || []]).forEach(function (l) { l.forEach(function (n) { if (!seen[n.title]) { seen[n.title] = 1; all.push(n); } }); });
          if (all.length) {
            /* Newest-slice nahi: round-robin cap, taaki koi category
               (Trading/Business) taaza bheed me khaali na ho jaye. */
            liveNews = capNewsRoundRobin(all, 100);
            // Cache sirf tab jab saari shreni maujood hon: adhoora
            // result cache karne se gayab category atki rahegi. Merge
            // hamesha embedded ke saath hota hai, isliye kuch ghatega nahi.
            if (newsCatsComplete(liveNews)) {
              try { sessionStorage.setItem("df-news", JSON.stringify({ at: Date.now(), items: liveNews })); } catch (e) {}
            }
          }
          renderNews();
        }
        /* Koi shreni phir bhi khaali ho to ruk-ruk kar (25s, 60s,
           120s) sirf usi ke feed dobara maango — rss2json ki
           rate-limit itni der me aam taur par khul jati hai, aur
           khaali shreni chup-chaap bhar jati hai. */
        function retryMissingNews(lists, step) {
          var delays = [25000, 60000, 120000];
          var have = {};
          lists.forEach(function (l) { l.forEach(function (n) { have[n.cat] = 1; }); });
          var missing = NEWS_FEEDS.filter(function (f) { return !have[f[0]]; });
          if (!missing.length || step >= delays.length) return;
          setTimeout(function () {
            runFeeds(missing).then(function (more) {
              var merged = lists.concat(more);
              finishNews(merged);
              retryMissingNews(merged, step + 1);
            });
          }, delays[step]);
        }
        /* Pehle apni News API; poori khabar mile to wahi kaafi hai.
           Adhoori/band ho to browser live fetch khaali shreni bhare. */
        fetchApiNews().then(function (complete) {
          if (complete) {
            newsFetching = false;
            try { sessionStorage.setItem("df-news", JSON.stringify({ at: Date.now(), items: liveNews })); } catch (e) {}
            renderNews();
            return;
          }
          runFeeds(NEWS_FEEDS).then(function (lists) {
            finishNews(lists);
            retryMissingNews(lists.concat([liveNews || []]), 0);
          });
        });
      }
      function newsSourceBadge(name) {
        // Legal name badge: channel ka asal logo copy nahi (trademark) —
        // apna monogram (naam ke pehle akshar) + poora channel naam.
        var initials = String(name || "").split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w.charAt(0).toUpperCase(); }).join("");
        return '<span class="news-source-badge"><span class="news-source-mark" aria-hidden="true">' + esc(initials) + '</span><span class="news-source-name">' + esc(name) + '</span></span>';
      }
      var FIELD_NOTES_SAMPLE = {
        "CSE / IT": "DSA: array/string ke baad hashmap, two-pointer aur sliding window sabse zyada kaam aate hain.",
        "AIML / AIFS": "ML ki neev: data saaf karo, train/test alag rakho, phir hi model par bharosa karo.",
        "ECE": "Digital: Boolean algebra aur K-map se circuit chhota aur sasta banta hai.",
        "Electrical": "Kirchhoff: node par current ka yog zero (KCL), band loop me voltage ka yog zero (KVL).",
        "Mechanical": "Thermodynamics: urja banti-bigadti nahi, sirf roop badalti hai (pehla niyam).",
        "Civil": "Concrete dabav me majboot, khinchav me kamzor — isiliye sariya (steel) lagta hai.",
        "Data Science": "Pehle data samjho, phir graph, phir model — ulta kram galti deta hai."
      };
      function initPremiumNotes() {
        var sel = document.getElementById("notes-field"), out = document.getElementById("notes-output");
        if (!sel || !out) return;
        function show() {
          out.innerHTML = "<p>• " + esc(FIELD_NOTES_SAMPLE[sel.value] || "") + "</p><p>🔒 Baaki notes Premium (₹199) se khulenge.</p>";
        }
        sel.addEventListener("change", show); show();
      }
      function renderNews() {
        var all = newsItems();
        var list = all.filter(function (n) { return newsCat === "Sab" || n.cat === newsCat; });
        var per = 10, pages = Math.max(1, Math.ceil(list.length / per));
        newsPage = Math.max(0, Math.min(newsPage, pages - 1));
        $("#news-grid").innerHTML = list.slice(newsPage * per, newsPage * per + per).map(function (n) {
          return '<article class="card"><div class="news-banner">' + newsSourceBadge(n.source) + '<span class="news-cat">' + (newsCat === "Sab" && newsPage === 0 ? "🔥 Trending · " : "") + esc(n.cat) + '</span></div><h3>' + esc(n.title) + '</h3><p>' + (n.date ? esc(n.date) : "") + '</p><a href="' + esc(n.url) + '" target="_blank" rel="noopener noreferrer">Poori khabar official site par ↗</a></article>';
        }).join("") || (all.length ? '<p>Is shreni me abhi koi khabar nahi — doosri shreni chuno ya baad me phir dekho.</p>' : "");
        $("#news-status").textContent = all.length ? ("🔥 Trending taaza khabar · " + list.length + " khabar · srot ka naam har card par hai") : "Taaza khabar official sroto se aa rahi hai…";
        var statEl = document.getElementById("news-stat");
        if (statEl && all.length) statEl.textContent = all.length;
        $("#news-pageinfo").textContent = (newsPage + 1) + " / " + pages;
        $("#news-prev").disabled = newsPage === 0; $("#news-next").disabled = newsPage >= pages - 1;
      }
      function initNews() {
        $("#news-filters").innerHTML = NEWS_CATS.map(function (c) {
          return '<button type="button" class="filter-chip" data-news-cat="' + esc(c) + '" aria-pressed="' + (c === newsCat) + '">' + esc(c) + '</button>';
        }).join("");
        $("#news-filters").addEventListener("click", function (e) {
          var b = e.target.closest("[data-news-cat]"); if (!b) return;
          newsCat = b.getAttribute("data-news-cat"); newsPage = 0;
          document.querySelectorAll("[data-news-cat]").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
          renderNews();
        });
        $("#news-prev").addEventListener("click", function () { newsPage -= 1; renderNews(); });
        $("#news-next").addEventListener("click", function () { newsPage += 1; renderNews(); });
        renderNews();
        fetchLiveNews();
      }
      function profileData() {
        var solved = 0; try { solved = Object.keys(dsaState.solved || {}).length; } catch (e) {}
        var stars = solved >= 80 ? 5 : solved >= 50 ? 4 : solved >= 25 ? 3 : solved >= 10 ? 2 : solved > 0 ? 1 : 0;
        return {
          name: $("#prof-name").value.trim() || "DhiTekhne Learner",
          headline: $("#prof-headline").value.trim() || "Data Science Student",
          skills: $("#prof-skills").value.trim(),
          goal: $("#prof-goal").value.trim(),
          project: $("#prof-project").value.trim(),
          solved: solved, stars: stars,
          plan: (premiumState && premiumState.plan) ? premiumState.plan : "Free"
        };
      }
      function profileText() {
        var d = profileData();
        var lines = [d.name, d.headline, "⭐".repeat(d.stars) + (d.stars ? "" : "Abhi shuruaat") + " · DSA " + d.solved + "/100 solve · Plan: " + d.plan];
        if (d.skills) lines.push("Skills: " + d.skills);
        if (d.project) lines.push("Project: " + d.project);
        if (d.goal) lines.push("Lakshya: " + d.goal);
        lines.push("Certificate ke liye ye profile share kiya hai — naam/progress certificate par aayega (Premium/Pro Plans).");
        lines.push("DhiTekhne par seekh raha hu — From Learning to Engineering");
        return lines.join("\n");
      }
      function renderAvatar() {
        var box = $("#prof-avatar"); if (!box) return;
        var photo = "";
        try { photo = localStorage.getItem("df-user-photo") || ""; } catch (e) {}
        var name = ($("#prof-name") && $("#prof-name").value) || "";
        try { if (!name) name = localStorage.getItem("df-user-name") || ""; } catch (e) {}
        var initials = name.trim().split(/\s+/).map(function (w) { return w[0] || ""; }).slice(0, 2).join("").toUpperCase() || "DT";
        box.innerHTML = (photo && photo.indexOf("data:image/") === 0) ? '<img alt="Profile photo" src="' + esc(photo) + '" />' : '<span>' + esc(initials) + '</span>';
        var dn = $("#prof-display-name"); if (dn) dn.textContent = name.trim() || "DhiTekhne Learner";
        var dh = $("#prof-display-headline"); if (dh) dh.textContent = (($("#prof-headline") && $("#prof-headline").value.trim()) || "Data Science Student");
        var rm = $("#prof-photo-remove"); if (rm) rm.hidden = !photo;
      }
      window.__dfRenderAvatar = renderAvatar;
      function savePhotoEverywhere(dataUrl) {
        try {
          if (dataUrl) localStorage.setItem("df-user-photo", dataUrl);
          else localStorage.removeItem("df-user-photo");
        } catch (e) {}
        renderAvatar();
        if (window.__dfSavePhoto) window.__dfSavePhoto(dataUrl);
      }
      function renderProfile() {
        renderAvatar();
        var d = profileData();
        $("#prof-card").innerHTML = "<h3>" + esc(d.name) + "</h3><p><strong>" + esc(d.headline) + "</strong></p><p>" +
          "⭐".repeat(d.stars) + " · DSA " + d.solved + "/100 · Plan: " + esc(d.plan) + "</p>" +
          (d.skills ? "<p>Skills: " + esc(d.skills) + "</p>" : "") +
          (d.project ? "<p>Project: " + esc(d.project) + "</p>" : "") +
          (d.goal ? "<p>Lakshya: " + esc(d.goal) + "</p>" : "") +
          "<p><strong>Certificate:</strong> profile share karne par naam/progress certificate par aayega (Premium/Pro Plans, self-progress certificate).</p>";
        try { localStorage.setItem("df-profile", JSON.stringify({ name: $("#prof-name").value, headline: $("#prof-headline").value, skills: $("#prof-skills").value, goal: $("#prof-goal").value, project: $("#prof-project").value })); } catch (e) {}
      }

      function initNewsSubmit() {
        var form = $("#news-submit-form");
        if (!form) return;
        form.addEventListener("submit", function (e) {
          e.preventDefault();
          var posterName = ($("#news-poster-name") ? $("#news-poster-name").value.trim() : "");
          var headline = $("#news-headline").value.trim();
          var source = $("#news-source").value.trim();
          var status = $("#news-submit-status");
          if (headline.length < 8) { status.textContent = "Headline thodi saaf likho (kam se kam 8 akshar)."; return; }
          if (!/^https:\/\/.+/.test(source)) { status.textContent = "Official source ka https link lazmi hai — bina source khabar approve nahi hoti."; return; }
          var subject = encodeURIComponent("DhiTekhne Khabar Jaanch: " + headline);
          var body = encodeURIComponent("Post karne wale ka naam: " + (posterName || "(naam nahi diya)") + "\nShreni: " + $("#news-cat").value + "\nHeadline: " + headline + "\nSource: " + source + "\nVarnan: " + $("#news-desc").value.trim() + "\nPublish par poster ka naam dikhana hai.");
          window.location.href = "mailto:live79584@gmail.com?subject=" + subject + "&body=" + body;
          status.textContent = "Tumhara email app khul raha hai — wahan se bhejo. Khabar jaanch ke baad hi site par aayegi.";
        });
      }

      /* Bot checker: tick + jod-ghata sum + samay jaanch + galat koshish par rukawat.
         Casual bots rukte hain; asal suraksha Firebase App Check + rules hai. */
      function makeBotChecker(ids, onPass) {
        var tick = $(ids.tick), sum = $(ids.sum), label = $(ids.label), msg = $(ids.msg);
        var a = 3, b = 4, minus = false, issuedAt = 0, fails = 0, lockedUntil = 0, timer = null;
        function newSum() {
          minus = Math.random() < 0.5;
          a = 3 + Math.floor(Math.random() * 9);
          b = 2 + Math.floor(Math.random() * 8);
          if (minus && b > a) { var t = a; a = b; b = t; }
          if (label) label.textContent = "Sum: " + a + (minus ? " − " : " + ") + b + " = ?";
          if (sum) sum.value = "";
          issuedAt = Date.now();
        }
        function say(t) { if (msg) msg.textContent = t || ""; }
        function lockSeconds() { return Math.max(0, Math.ceil((lockedUntil - Date.now()) / 1000)); }
        function tickLock() {
          var left = lockSeconds();
          if (left > 0) { say("Bahut galat koshish ho gayi. " + left + " second ruko, phir naya sum milega."); timer = setTimeout(tickLock, 500); }
          else { say("Ab naya sum try karo."); newSum(); }
        }
        function fail(why) {
          fails++;
          var card0 = tick && tick.closest(".bot-check"); if (card0) card0.classList.remove("is-passed");
          if (tick) tick.checked = false;
          if (fails >= 3) {
            lockedUntil = Date.now() + Math.min(120, 30 * Math.pow(2, fails - 3)) * 1000;
            say(why + " Rukawat lagi hai.");
            clearTimeout(timer); tickLock();
          } else { say(why + " Naya sum diya hai. (" + fails + "/3)"); newSum(); }
          return false;
        }
        var passed = false;
        function check() {
          if (passed) return true;
          if (lockSeconds() > 0) { say("Ruko, " + lockSeconds() + " second baki hain."); return false; }
          if (!tick || !tick.checked) { say("Pehle \u201cI am not a robot\u201d par tick karo."); if (tick) tick.focus(); return false; }
          var want = minus ? a - b : a + b;
          if (!sum || sum.value === "" || Number(sum.value) !== want) return fail("Sum ka jawab galat hai.");
          fails = 0; passed = true; say("Jaanch poori — ab login karo. ✅"); var card = tick && tick.closest(".bot-check"); if (card) card.classList.add("is-passed");
          return true;
        }
        if (ids.verify) { var v = $(ids.verify); if (v) v.addEventListener("click", function () { if (check() && onPass) onPass(); }); }
        function tryAuto() {
          var want = minus ? a - b : a + b;
          if (tick && tick.checked && sum && sum.value !== "" && Number(sum.value) === want) {
            if (check() && onPass) onPass();
            return true;
          }
          return false;
        }
        if (sum) sum.addEventListener("input", tryAuto);
        if (tick) tick.addEventListener("change", tryAuto);
        /* Pehla sum wahi jo page par dikh raha hai (3 + 4) — pehli koshish me hi kaam kare.
           arm() par bhi chal raha sahi jawab dobara nahi maanga jayega. */
        if (label) label.textContent = "Sum: 3 + 4 = ?";
        issuedAt = Date.now();
        return {
          check: check,
          isPassed: function () { return passed; },
          reset: function () {
            passed = false; fails = 0; lockedUntil = 0; clearTimeout(timer);
            if (tick) tick.checked = false;
            newSum(); say("");
          },
          arm: function () { if (!passed) { say(""); } }
        };
      }
      window.__dfMakeBotChecker = makeBotChecker;

      /* Har section me sambandhit original drawing sajawat (emoji drishya, koi copy tasveer nahi) */
      function initTopicDecor() {
        var scenes = {
          "top": [["🎓","College"],["🐍","Python"],["📊","Data"],["☕","Chai"],["🌱","Growth"]],
          "field-lab": [["🏭","Factory"],["⚙️","Machine"],["🔬","Shodh"],["🧪","Test"],["🛠️","Kaam"]],
          "coding-lab": [["💻","Coding"],["⌨️","Type"],["🤖","AI"],["🔁","Revision"],["🚀","Launch"]],
          "dsa-practice": [["🧩","DSA"],["🌳","Tree"],["🔢","Number"],["⏱️","Samay"],["🏆","Jeet"]],
          "pathfinder": [["🗺️","Raasta"],["🧭","Disha"],["🎯","Target"],["🪜","Seedhi"],["🌄","Subah"]],
          "people-perspective": [["🌿","Shanti"],["📖","Kitaab"],["🕯️","Roshni"],["🤝","Saath"],["💭","Soch"]],
          "refreshment": [["🧘","Dhyaan"],["🎵","Geet"],["🍵","Chai"],["🌸","Phool"],["😌","Aaram"]],
          "startup-opportunities": [["💼","Job"],["📈","Growth"],["🏢","Company"],["💡","Idea"],["🤝","Network"]],
          "hackathon-news": [["🏆","Jeet"],["⏰","Samay"],["👥","Team"],["💻","Demo"],["🎉","Khushi"]],
          "ai-helper": [["🤖","AI Tools"],["🧠","Buddhi"],["✨","Naya"],["🛠️","Kaam"],["📚","Guide"]],
          "news-live": [["📰","News"],["📡","Live"],["🌍","Duniya"],["💹","Trading"],["🏢","Business"]],
          "plans": [["💳","Payment"],["🎓","Seekh"],["⭐","Premium"],["📜","Certificate"],["🤝","Bharosa"]],
          "help-feedback": [["💬","Baat"],["📩","Email"],["🙏","Dhanyavaad"],["🛠️","Sudhaar"],["❤️","Saath"]]
        };
        Object.keys(scenes).forEach(function (id) {
          var sec = document.getElementById(id);
          if (!sec || sec.querySelector(".topic-decor")) return;
          var d = document.createElement("div");
          d.className = "topic-decor"; d.setAttribute("aria-hidden", "true");
          d.innerHTML = scenes[id].map(function (e) { return "<span>" + e[0] + "<small>" + e[1] + "</small></span>"; }).join("");
          sec.appendChild(d);
        });
      }

      function initWelcomeTheme() {
        var saved = "light";
        try { saved = localStorage.getItem("df-theme") || "light"; } catch (e) {}
        document.body.setAttribute("data-theme", saved);
        $("#theme-toggle").addEventListener("click", function () {
          var cur = document.body.getAttribute("data-theme") || "light";
          var next = cur === "light" ? "dark" : cur === "dark" ? "eye" : "light";
          document.body.setAttribute("data-theme", next);
          try { localStorage.setItem("df-theme", next); } catch (e) {}
          this.textContent = next === "eye" ? "Eye Comfort" : next === "dark" ? "Dark" : "Light"; var wts = $("#welcome-theme-select"); if (wts) wts.value = next;
        });
        $("#theme-toggle").textContent = saved === "eye" ? "Eye Comfort" : saved === "dark" ? "Dark" : "Light";
        // Bada-chhota zoom (− +): page apne hisaab se zoom, pasand yaad rahe
        var zoomLevel = 1;
        try { zoomLevel = parseFloat(localStorage.getItem("dhitekhne-zoom")) || 1; } catch (e) {}
        function applyZoom() {
          zoomLevel = Math.min(1.5, Math.max(0.7, Math.round(zoomLevel * 100) / 100));
          document.body.style.zoom = zoomLevel;
          try { localStorage.setItem("dhitekhne-zoom", String(zoomLevel)); } catch (e) {}
        }
        $("#zoom-in").addEventListener("click", function () { zoomLevel += 0.1; applyZoom(); });
        $("#zoom-out").addEventListener("click", function () { zoomLevel -= 0.1; applyZoom(); });
        applyZoom();
        var welcomeIds = ["kalam", "aryabhata", "ada_lovelace", "turing", "marie_curie", "ramanujan"];
        var welcomeLines = {
          hinglish: { kalam: "Sapne, mehnat aur rocket vigyaan", aryabhata: "Ganit aur khagol ki neev", ada_lovelace: "Pehli programmer ki soch", turing: "Computer ki neev", marie_curie: "Shodh me lagan", ramanujan: "Ganit ki pratibha" },
          english: { kalam: "Dreams, hard work and rocket science", aryabhata: "The foundation of mathematics and astronomy", ada_lovelace: "The first programmer's thinking", turing: "The foundation of the computer", marie_curie: "Dedication in research", ramanujan: "A gift for mathematics" },
          hindi: { kalam: "सपने, मेहनत और रॉकेट विज्ञान", aryabhata: "गणित और खगोल की नींव", ada_lovelace: "पहली programmer की सोच", turing: "Computer की नींव", marie_curie: "शोध में लगन", ramanujan: "गणित की प्रतिभा" }
        };
        function welcomeLang() {
          try { return localStorage.getItem("df-lang") || "hinglish"; } catch (e) { return "hinglish"; }
        }
        var legends = welcomeIds.map(function (id) { return LEGENDS.find(function (l) { return l.id === id; }); }).filter(Boolean);
        var i = 0;
        function showWelcomeLegend() {
          var l = legends[i]; if (!l) return;
          var img = $("#welcome-legend-photo"), mono = $("#welcome-mono");
          $("#welcome-mono").textContent = l.initials;
          $("#welcome-legend-name").textContent = l.name;
          $("#welcome-legend-line").textContent = (welcomeLines[welcomeLang()] || welcomeLines.hinglish)[l.id] || l.field;
          if (l.photo) {
            img.hidden = false; mono.hidden = true;
            img.onerror = function () { if (!img.dataset.retry) { img.dataset.retry = "1"; img.src = l.photo + (l.photo.indexOf("?") >= 0 ? "&" : "?") + "dt-retry=1"; } else { img.hidden = true; mono.hidden = false; } };
            img.src = l.photo; img.alt = l.name;
            $("#welcome-legend-credit").innerHTML = "Photo: " + esc(l.credit || "") + " · " + esc(l.license || "") +
              (l.source ? ' · <a href="' + esc(l.source) + '" target="_blank" rel="noopener noreferrer">Source</a>' : "") +
              (l.photoNote ? "<br>" + esc(l.photoNote) : "");
          } else {
            img.hidden = true; mono.hidden = false;
            $("#welcome-legend-credit").textContent = l.photoNote || "";
          }
        }
        showWelcomeLegend();
        window.__dfWelcomeRefresh = showWelcomeLegend;
        var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!reduced) {
          setInterval(function () {
            i = (i + 1) % legends.length;
            showWelcomeLegend();
          }, 2200);
        }
        try {
          if (localStorage.getItem("df-welcome-done") || sessionStorage.getItem("df-welcome-done")) $("#welcome-overlay").hidden = true;
        } catch (e) {}
        var welcomeTheme = $("#welcome-theme-select");
        if (welcomeTheme) {
          welcomeTheme.value = document.body.getAttribute("data-theme") || "light";
          welcomeTheme.addEventListener("change", function () {
            document.body.setAttribute("data-theme", welcomeTheme.value);
            try { localStorage.setItem("df-theme", welcomeTheme.value); } catch (e) {}
            $("#theme-toggle").textContent = welcomeTheme.value === "eye" ? "Eye Comfort" : welcomeTheme.value === "dark" ? "Dark" : "Light";
          });
        }
        // Ek hi login page: Welcome par captcha nahi, sirf Explore.
        // Bot jaanch sirf asal login page (login.html) par ek baar.
        var exploreBtn = $("#welcome-explore");
        if (exploreBtn) exploreBtn.addEventListener("click", function () {
          $("#welcome-overlay").hidden = true;
          try { sessionStorage.setItem("df-welcome-done", "1"); localStorage.setItem("df-welcome-done", "1"); } catch (e) {}
        });
      }

      /* Ek hi bhasha har jagah — poora anuvaad layer.
         Bahar English chuna to andar poora English, Hinglish chuna to
         Hinglish (professional English shabd jahan sahi), भाषा chuna to
         poora Devanagari Hindi. Sirf DhiTekhne, Wanda, vyaktiyon ke naam,
         code aur takneeki naam (Python, GATE, DSA, UPI, Firebase) asal
         roop me rehte hain. News ki asal headline srot ki bhasha me
         rehti hai; uske aas-paas ke label/button chuni bhasha me badalte
         hain. Wanda ke asal jawab, avatar ke pehle-se-trilingual sandesh,
         user ka likha text aur code blocks kabhi nahi chhuye jaate.
         DF_TR: asal text -> [english, hindi] ya [english, hindi, hinglish];
         khali string ka matlab hai asal text hi rakho. */
      var DF_TR = {"Paisa kahan se aa sakta hai — sachhai ke saath":["Where money can come from — honestly","पैसा कहाँ से आ सकता है — सच के साथ"],"Inaam (prize): kuch hackathon me inaam hota hai, rakam aur niyam har baar alag — official page par jaancho, jeet pakki kabhi nahi hoti.":["Prize: some hackathons have prizes; amounts and rules differ every time — check the official page. Winning is never guaranteed.","इनाम: कुछ हैकाथॉन में इनाम होता है, राशि और नियम हर बार अलग — आधिकारिक पृष्ठ पर जाँचिए, जीत पक्की कभी नहीं होती।"],"Graahak: demo asal dikkat suljhaye to wahi product ban sakta hai — pehle ek asal user, phir keemat ki baat. Bina graahak ke aamdani nahi.":["Customers: if the demo solves a real problem it can become a product — first one real user, then talk of price. No customers, no income.","ग्राहक: प्रदर्शन असल कठिनाई सुलझाए तो वही उत्पाद बन सकता है — पहले एक असल उपयोगकर्ता, फिर कीमत की बात। बिना ग्राहक के आय नहीं।"],"Kaam aur naukri: portfolio saboot se freelance kaam ya internship mil sakta hai — milna pakka nahi, lekin chalta demo kagaz se zyada bolta hai.":["Work and jobs: portfolio proof can lead to freelance work or an internship — never guaranteed, but a working demo speaks louder than paper.","काम और नौकरी: पोर्टफोलियो सबूत से स्वतंत्र काम या प्रशिक्षुता मिल सकती है — मिलना पक्का नहीं, लेकिन चलता प्रदर्शन कागज़ से ज़्यादा बोलता है।"],"Kharch bhi gino: yatra, khana, internet, domain/hosting — munafa wahi jo kharch ke baad bache. Muft sadhan pehle, paisa tab jab graahak ho.":["Count costs too: travel, food, internet, domain/hosting — profit is what remains after costs. Free tools first; spend only when there is a customer.","खर्च भी गिनिए: यात्रा, खाना, इंटरनेट, डोमेन/होस्टिंग — लाभ वही जो खर्च के बाद बचे। मुफ़्त साधन पहले, पैसा तब जब ग्राहक हो।"],"Niyam jaancho: inaam ya aamdani par tax aur college/company ke niyam lag sakte hain — badi rakam se pehle kisi jaankar se poochho. Kisi ko job ya inaam ke naam par paisa mat do.":["Check the rules: tax and college/company rules can apply to prizes or income — ask someone knowledgeable before large amounts. Never pay anyone in the name of a job or prize.","नियम जाँचिए: इनाम या आय पर कर और कॉलेज/कंपनी के नियम लग सकते हैं — बड़ी राशि से पहले किसी जानकार से पूछिए। किसी को नौकरी या इनाम के नाम पर पैसा मत दीजिए।"],"Skill se Engineering tak — Hackathon Raasta":["From Skill to Engineering — the Hackathon Path","कुशलता से अभियांत्रिकी तक — हैकाथॉन रास्ता"],"Jaanch se portfolio saboot tak, ek-ek kadam tick karo. Pragati tumhare asal tick se gini jati hai — koi nakli aankda nahi.":["Tick each step from assessment to portfolio proof. Progress is counted from your real ticks — no fake numbers.","जाँच से पोर्टफोलियो सबूत तक, एक-एक कदम टिक कीजिए। प्रगति आपके असल टिक से गिनी जाती है — कोई नकली आँकड़ा नहीं।"],"Raasta phir se shuru karo":["Restart the path","रास्ता फिर से शुरू कीजिए"],"1. Jaanch — main kahan khada hu":["1. Assessment — where do I stand","1. जाँच — मैं कहाँ खड़ा हूँ"],"2. Seekhne ka raasta":["2. Learning path","2. सीखने का रास्ता"],"3. Asal kaam — chalta demo":["3. Real work — a working demo","3. असल काम — चलता प्रदर्शन"],"4. Pragati — demo taiyaar":["4. Progress — demo ready","4. प्रगति — प्रदर्शन तैयार"],"5. Portfolio saboot":["5. Portfolio proof","5. पोर्टफोलियो सबूत"],"Apni asal skill sach me likho — jo aata hai wahi":["Write your real skills honestly — only what you can actually do","अपनी असली कुशलता सच में लिखिए — जो आता है वही"],"Ek chhota practice test karke kamzori dekho":["Take one small practice test and see your weak spots","एक छोटा अभ्यास परीक्षण करके कमज़ोरी देखिए"],"Team me meri bhumika tay karo":["Decide my role in the team","टीम में मेरी भूमिका तय कीजिए"],"Ek hi track chuno, sab ek saath nahi":["Pick one track, not everything at once","एक ही दिशा चुनिए, सब एक साथ नहीं"],"Roz ka chhota lakshya pakka karo":["Fix one small daily goal","रोज़ का छोटा लक्ष्य पक्का कीजिए"],"Official docs ya course se seekho, link jaancho":["Learn from official docs or courses, verify the link","आधिकारिक दस्तावेज़ या पाठ्यक्रम से सीखिए, कड़ी जाँचिए"],"Chhota lekin chalta hua demo banao":["Build a small but working demo","छोटा लेकिन चलता हुआ प्रदर्शन बनाइए"],"Asal user ki ek dikkat par kaam karo":["Work on one real user's problem","असल उपयोगकर्ता की एक कठिनाई पर काम कीजिए"],"Har din chalta version save karo (commit)":["Save a working version every day (commit)","हर दिन चलता संस्करण सुरक्षित कीजिए (commit)"],"2 minute demo ki rehearsal karo":["Rehearse the 2-minute demo","2 मिनट प्रदर्शन का अभ्यास कीजिए"],"Galti aur sudhaar likh kar rakho":["Write down mistakes and fixes","गलती और सुधार लिखकर रखिए"],"Judge ke sawal ki taiyaari karo":["Prepare for the judges' questions","निर्णायकों के प्रश्नों की तैयारी कीजिए"],"GitHub par code aur saaf README rakho":["Put the code and a clear README on GitHub","GitHub पर कोड और साफ़ README रखिए"],"Demo ka link ya video jodo":["Add the demo link or video","प्रदर्शन की कड़ी या वीडियो जोड़िए"],"Kya seekha saaf likho — nakli daava nahi":["Write clearly what you learned — no fake claims","क्या सीखा साफ़ लिखिए — नकली दावा नहीं"],"Welcome to DhiTekhne":["","DhiTekhne में स्वागत है"],"DhiTekhne logo":["","DhiTekhne लोगो"],"Welcome to Legend Organizational Unit":["","Legend Organizational Unit में स्वागत है"],"The Web Platform Designed for Engineers":["","इंजीनियरों के लिए बनाया गया वेब मंच"],"Engineer ne engineer ke liye banaya hai":["Made by an engineer, for engineers","इंजीनियर ने इंजीनियर के लिए बनाया है"],"DhiTekhne me aapka swagat hai. Aaiye, aapke career growth ki shuruaat karte hain.":["Welcome to DhiTekhne. Let us begin your career growth.","DhiTekhne में आपका स्वागत है। आइए, आपके करियर की वृद्धि की शुरुआत करते हैं।"],"Language / भाषा":["",""],"Sapne, mehnat aur rocket vigyaan":["Dreams, hard work and rocket science","सपने, मेहनत और रॉकेट विज्ञान"],"Tick aur chhota sa sum karke Explore Now dabao — seedha andar, koi dusra parda nahi.":["Tick the box and solve the small sum, then press Explore Now — straight inside, no second screen.","टिक कीजिए और छोटा-सा जोड़ हल करके शुरू कीजिए — सीधे अंदर, कोई दूसरा पर्दा नहीं।","Tick karke chhota sa sum hal kijiye, phir Explore Now dabaiye — seedha andar, koi dusra parda nahi."],"I am not a robot":["","मैं रोबोट नहीं हूँ"],"Sum: 3 + 4 = ?":["","जोड़: 3 + 4 = ?"],"Sum ka jawab":["Answer to the sum","जोड़ का जवाब"],"Explore Now":["","अभी शुरू करें"],"Ye jaanch casual bots ko rokti hai. Asal suraksha Firebase App Check aur rules se aati hai — imaandari se.":["This check stops casual bots. Real security comes from Firebase App Check and rules — honestly.","यह जाँच साधारण बॉट रोकती है। असली सुरक्षा Firebase App Check और नियमों से आती है — ईमानदारी से।"],"Developed and Designed by Krishraj Shukla":["","विकसित और डिज़ाइन किया: Krishraj Shukla"],"DhiTekhne avatar dost":["DhiTekhne avatar friend","DhiTekhne अवतार दोस्त"],"DhiTekhne ke original student dost, ladka aur ladki laptop ke saath padhte hue":["DhiTekhne's original student friends, a boy and a girl studying with a laptop","DhiTekhne के मूल छात्र दोस्त, लड़का और लड़की लैपटॉप के साथ पढ़ते हुए"],"Namaste dost! Main Meera, ye Aarav — hum bhi student hain, tumhaare saath padh rahe hain. Chai rakho, thakna mat, bahut aage jana hai.":["Hello friend! I am Meera, and this is Aarav — we are students too, studying alongside you. Keep your tea close, do not tire, you have far to go.","नमस्ते दोस्त! मैं Meera, ये Aarav — हम भी छात्र हैं, तुम्हारे साथ पढ़ रहे हैं। चाय रखो, थकना मत, बहुत आगे जाना है।"],"— Meera & Aarav, tumhaare padhai dost ☕":["— Meera & Aarav, your study friends ☕","— Meera और Aarav, तुम्हारे पढ़ाई दोस्त ☕"],"Avatar band karo":["Close avatar","अवतार बंद करें"],"Skip to content":["","सामग्री पर जाएँ"],"DhiTekhne ke interactive tools (DSA practice, Field Lab, Refreshment, Wanda) ke liye JavaScript chahiye. Android app ke liye latest release page kholo aur wahan maujood APK asset par tap karo:":["DhiTekhne's interactive tools (DSA practice, Field Lab, Refreshment, Wanda) need JavaScript. You can download the Android app here:","DhiTekhne के इंटरैक्टिव साधनों (DSA अभ्यास, Field Lab, Refreshment, Wanda) के लिए JavaScript चाहिए। Android ऐप यहाँ से डाउनलोड कर सकते हैं:"],"Download Android app":["","Android ऐप डाउनलोड करें"],"JavaScript band hai.":["JavaScript is off.","JavaScript बंद है।"],"DhiTekhne home":["","DhiTekhne होम"],"LIVE":["","लाइव"],"Live":["","लाइव"],"Main navigation":["","मुख्य नेविगेशन"],"Learn":["","सीखें"],"Practice":["","अभ्यास"],"Career":["","करियर"],"Refreshment":["","मन-शांति"],"Plans":["","योजनाएँ"],"AI Helper":["","AI सहायक"],"News":["","ख़बरें"],"Hackathon":["","हैकाथॉन"],"Help & Feedback":["","मदद और सुझाव"],"Sign in":["","साइन इन"],"Theme":["","थीम"],"Theme badlo: Dark, Light, Eye Comfort":["Change theme: Dark, Light, Eye Comfort","थीम बदलें: Dark, Light, Eye Comfort"],"Mera profile menu":["My profile menu","मेरा प्रोफ़ाइल मेनू"],"⬇ Download app":["","⬇ ऐप डाउनलोड करें"],"Flagship: Field Lab + Career Pathway":["","मुख्य: Field Lab + Career Pathway"],"From Learning to Engineering":["","सीखने से इंजीनियरिंग तक"],"A practical engineering and career platform for college students, fresh graduates and early-career engineers. Start with a real Field Lab problem, follow a Career Pathway, and build work you can show.":["","कॉलेज के छात्रों, नए स्नातकों और शुरुआती इंजीनियरों के लिए व्यावहारिक इंजीनियरिंग और करियर मंच। असली Field Lab समस्या से शुरू कीजिए, Career Pathway अपनाइए, और दिखाने लायक काम बनाइए।"],"(kala aur kaushal), saath me Hindi":["(art and skill), along with Hindi","(कला और कौशल), साथ में हिंदी"],"(raasta), Japanese":["(path), Japanese","(रास्ता), जापानी"],"(roshni — logo ka roshni bindu aur Wanda ki madad).":["(light — the light point of the logo and Wanda's help).","(रोशनी — लोगो का रोशनी बिंदु और Wanda की मदद)।"],"(roz thoda sudhaar — isiliye yahan":["(a little improvement every day — that is why there is","(रोज़ थोड़ा सुधार — इसीलिए यहाँ"],"(बुद्धि) + Greek":["(बुद्धि) + Greek","(बुद्धि) + यूनानी"],"Aaj ka lakshya":["Today's goal","आज का लक्ष्य"],"Buddhi aur kaushal se apna raasta banao, roz sudhro, roshni ki taraf badho.":["Build your path with wisdom and skill, improve every day, move towards the light.","बुद्धि और कौशल से अपना रास्ता बनाओ, रोज़ सुधरो, रोशनी की ओर बढ़ो।"],"DhiTekhne — naam ki kahani:":["DhiTekhne — the story of the name:","DhiTekhne — नाम की कहानी:"],"aur asal streak hai) aur French":["and a real streak here) and French","और असली streak है) और फ़्रेंच"],"Start with Field Lab":["","Field Lab से शुरू करें"],"See Career Pathway":["","Career Pathway देखें"],"Namaste dost, chai pi li? ☕":["Hello friend, had your tea? ☕","नमस्ते दोस्त, चाय पी ली? ☕"],"Ye DhiTekhne ek student engineer ne apne jaise students ke liye banaya hai — raat bhar jaag kar, chai pee kar, galtiyon se seekh kar. Yahan har cheez kaam ki hai, dikhawa nahi. — Krishraj":["This DhiTekhne was built by a student engineer for students like himself — staying up all night, drinking tea, learning from mistakes. Everything here is useful, nothing is for show. — Krishraj","यह DhiTekhne एक छात्र इंजीनियर ने अपने जैसे छात्रों के लिए बनाया है — रात भर जागकर, चाय पीकर, गलतियों से सीखकर। यहाँ हर चीज़ काम की है, दिखावा नहीं। — Krishraj"],"DSA problem":["DSA problems","DSA समस्याएँ"],"AI agent guide":["","AI एजेंट मार्गदर्शिका"],"taaza khabar official srot se":["latest news from official sources","ताज़ा ख़बर आधिकारिक स्रोत से"],"⬇ Download Android app (free)":["","⬇ Android ऐप डाउनलोड करें (मुफ़्त)"],"Web tools work without an account — your DSA progress is saved in this browser. In the Android app, sign in with Google to sync your progress.":["","वेब साधन बिना खाते के काम करते हैं — आपकी DSA प्रगति इसी ब्राउज़र में सहेजी जाती है। Android ऐप में प्रगति सिंक करने के लिए Google से साइन इन करें।"],"Start with free tools":["","मुफ़्त साधनों से शुरू करें"],"Learn by solving real problems":["","असली समस्याएँ हल करके सीखें"],"DhiTekhne at a glance":["","एक नज़र में DhiTekhne"],"DSA problems":["","DSA समस्याएँ"],"Engineering fields":["","इंजीनियरिंग क्षेत्र"],"Coding resources":["","कोडिंग संसाधन"],"DhiTekhne field notes":["","DhiTekhne क्षेत्र नोट"],"From question to evidence":["","सवाल से सबूत तक"],"A repeatable loop":["","दोहराया जा सकने वाला चक्र"],"Aaiye dost! Meera aur Aarav yahin hain — aaj ka ek chhota kadam, kal ki badi jeet. Galti ho to koi baat nahi, hum sab seekh rahe hain.":["Come, friend! Meera and Aarav are right here — one small step today, a big win tomorrow. Mistakes are fine, we are all learning.","आइए दोस्त! Meera और Aarav यहीं हैं — आज का एक छोटा कदम, कल की बड़ी जीत। गलती हो तो कोई बात नहीं, हम सब सीख रहे हैं।"],"Frame":["","ढाँचा बनाएँ"],"What is failing, for whom, and under what constraints?":["","क्या बिगड़ रहा है, किसके लिए, और किन सीमाओं में?"],"Try":["","आज़माएँ"],"03":["","एक छोटा परीक्षण चुनें और धारणाओं को सामने लाएँ।"],"Share the result, trade-offs, and what you would test next.":["","परिणाम, समझौते, और आगे क्या आज़माएँगे — साझा करें।"],"Show":["","दिखाएँ"],"A good first project starts small":["","अच्छा पहला प्रोजेक्ट छोटा शुरू होता है"],"One clear question. One useful experiment.":["","एक स्पष्ट सवाल। एक उपयोगी प्रयोग।"],"See the field notes":["","क्षेत्र नोट देखें"],"School se Growth tak — engineer ka safar":["From School to Growth — an engineer's journey","स्कूल से विकास तक — इंजीनियर का सफ़र"],"Har station ek kadam hai. Aaj jahan ho, wahi se shuru karo. Ye painting humne khud code se banayi hai.":["Every station is a step. Start from wherever you are today. We drew this painting ourselves with code.","हर स्टेशन एक कदम है। आज जहाँ हैं, वहीं से शुरू कीजिए। यह पेंटिंग हमने खुद कोड से बनाई है।","Har station ek kadam hai. Aaj jahan hain, wahi se shuru kijiye. Ye painting humne khud code se banayi hai."],"Original drawing: school, college, pehli job, apna business aur growth ka safar":["Original drawing: the journey of school, college, first job, own business and growth","मूल चित्र: स्कूल, कॉलेज, पहली नौकरी, अपना व्यवसाय और विकास का सफ़र"],"🎓 College":["","🎓 कॉलेज"],"🏪 Apna Business":["🏪 Own Business","🏪 अपना व्यवसाय"],"🏫 School":["","🏫 स्कूल"],"💼 Pehli Job":["💼 First Job","💼 पहली नौकरी"],"📈 Growth":["","📈 विकास"],"🎯 Aaj ka lakshya":["🎯 Today's goal","🎯 आज का लक्ष्य"],"Roz ek chhota asal kaam. Ho jaye to nishan lagao, lagan badhegi.":["One small real task every day. Mark it when done, and your consistency will grow.","रोज़ एक छोटा असली काम। हो जाए तो निशान लगाइए, लगन बढ़ेगी।"],"Aaj ka kaam load ho raha hai…":["Today's task is loading…","आज का काम लोड हो रहा है…"],"Aaj se lagan shuru karo":["Start your consistency from today","आज से लगन शुरू करें"],"Ho gaya, nishan lagao":["Done, mark it","हो गया, निशान लगाएँ"],"🔎 Kya seekhna hai?":["🔎 What do you want to learn?","🔎 क्या सीखना है?"],"Likho: python, gate, job, news, wanda…":["Type: python, gate, job, news, wanda…","लिखिए: python, gate, job, news, wanda…"],"DEMO — namuna data, asal user ka nahi":["DEMO — sample data, not a real user's","DEMO — नमूना डेटा, असली उपयोगकर्ता का नहीं"],"DhiTekhne kaise kaam karta hai — 2 minute me dekho":["How DhiTekhne works — see in 2 minutes","DhiTekhne कैसे काम करता है — 2 मिनट में देखिए"],"Koi nakli testimonial nahi. Neeche jo report hai wo sirf samjhane ke liye banaya gaya namuna hai; asal report aapke apne quiz aur interview se banti hai.":["No fake testimonials. The report below is only a sample made to explain; your real report is built from your own quiz and interview.","कोई नकली प्रशंसा नहीं। नीचे जो रिपोर्ट है वह सिर्फ़ समझाने के लिए बनाया गया नमूना है; असली रिपोर्ट आपके अपने quiz और interview से बनती है।"],"Field Lab me asal problem chuno, guide aur video se samjho.":["Choose a real problem in Field Lab, understand it with guides and videos.","Field Lab में असली समस्या चुनिए, मार्गदर्शिका और वीडियो से समझिए।"],"Seekho:":["Learn:","सीखें:"],"DSA, coding aur GATE sawal hal karo, progress save hota hai.":["Solve DSA, coding and GATE questions; progress is saved.","DSA, कोडिंग और GATE सवाल हल कीजिए, प्रगति सहेजी जाती है।"],"Practice karo:":["Practice:","अभ्यास करें:"],"Report dekho:":["See your report:","रिपोर्ट देखिए:"],"quiz accuracy, majboot vishay aur kamzor vishay ek jagah, sitaaron ke saath.":["quiz accuracy, strong subjects and weak subjects in one place, with stars.","quiz सटीकता, मज़बूत विषय और कमज़ोर विषय एक जगह, सितारों के साथ।"],"Aage badho:":["Move ahead:","आगे बढ़ें:"],"Career Pathway agla kadam batata hai, Wanda har samay madad ke liye hai.":["Career Pathway shows the next step, and Wanda is there to help at all times.","Career Pathway अगला कदम बताता है, Wanda हर समय मदद के लिए है।"],"Namuna progress report":["Sample progress report","नमूना प्रगति रिपोर्ट"],"⭐ Namuna Progress Report (Demo)":["⭐ Sample Progress Report (Demo)","⭐ नमूना प्रगति रिपोर्ट (Demo)"],"Majboot vishay: Python · Dhyaan dena hai: DSA · Sitaare: ★★★★☆ (namuna)":["Strong subject: Python · Needs attention: DSA · Stars: ★★★★☆ (sample)","मज़बूत विषय: Python · ध्यान देना है: DSA · सितारे: ★★★★☆ (नमूना)"],"Demo shuru karo — Field Lab":["Start the demo — Field Lab","डेमो शुरू करें — Field Lab"],"Practice dekho":["See Practice","अभ्यास देखें"],"Plans aur tulna":["Plans and comparison","योजनाएँ और तुलना"],"Privacy & Terms":["","गोपनीयता और शर्तें"],"Contact / Help":["","संपर्क / मदद"],"Field explorer":["","क्षेत्र अन्वेषक"],"Start with a problem that matters.":["","एक महत्वपूर्ण समस्या से शुरू करें।"],"Real engineering work begins with observation, constraints and a useful first experiment—not a perfect answer. Choose a field, unpack the thinking, then follow a course or an open-source trail.":["","असली इंजीनियरिंग काम अवलोकन, सीमाओं और एक उपयोगी पहले प्रयोग से शुरू होता है — सही जवाब से नहीं। एक क्षेत्र चुनिए, सोच को खोलिए, फिर किसी पाठ्यक्रम या open-source रास्ते पर चलिए।"],"Ek field chuno, ek samay ek hi khulega":["Choose a field; only one will open at a time","एक क्षेत्र चुनिए, एक समय में एक ही खुलेगा"],"Field slide":["","क्षेत्र स्लाइड"],"Upcoming branches — aage ki development aur broader hogi 🚀":["Upcoming branches — future development will be broader 🚀","आने वाली शाखाएँ — आगे का विकास और व्यापक होगा 🚀"],"Ye kshetra abhi taiyaari me hain, imaandari se \"coming soon\" hai — jhootha daava nahi. Jo branch pehle chahiye, Help & Feedback me batao, wahi pehle banegi.":["These areas are still in preparation, honestly \"coming soon\" — no false claims. Tell us in Help & Feedback which branch you want first, and that will be built first.","ये क्षेत्र अभी तैयारी में हैं, ईमानदारी से \"coming soon\" है — झूठा दावा नहीं। जो शाखा पहले चाहिए, मदद और सुझाव में बताइए, वही पहले बनेगी।"],"AI/ML Hub Learn section me chalu hai — career, project ideas, resources. Advanced GenAI taiyaari me hai.":["The AI/ML Hub is live in the Learn section — career, project ideas, resources. Advanced GenAI is in preparation.","AI/ML Hub सीखें अनुभाग में चालू है — करियर, प्रोजेक्ट विचार, संसाधन। Advanced GenAI तैयारी में है।"],"Chalu hai":["Live now","चालू है"],"Coming soon":["","जल्द आ रहा है"],"Gehri statistics, experimentation aur bade data par kaam.":["Deep statistics, experimentation and work on big data.","गहरी statistics, प्रयोग और बड़े डेटा पर काम।"],"Trading ke peeche ka data, risk, aur paisa samajhne ki kala.":["The data, risk and money sense behind trading.","Trading के पीछे का डेटा, जोखिम, और पैसा समझने की कला।"],"Surakshit system banana, hamle samajhna, raksha karna.":["Building secure systems, understanding attacks, and defence.","सुरक्षित system बनाना, हमले समझना, रक्षा करना।"],"App ko duniya bhar me chalana, scale aur bharosa.":["Running an app worldwide, with scale and trust.","ऐप को दुनिया भर में चलाना, scale और भरोसा।"],"Sensor, machine aur asal duniya se judti takneek.":["Technology that connects sensors, machines and the real world.","सेंसर, मशीन और असली दुनिया से जुड़ती तकनीक।"],"Smart contract aur vikendrit system, imaandari ke saath.":["Smart contracts and decentralised systems, with honesty.","Smart contract और विकेंद्रित system, ईमानदारी के साथ।"],"Data se ilaaj aur jeevan vigyaan me madad.":["Help in treatment and life sciences through data.","डेटा से इलाज और जीवन विज्ञान में मदद।"],"Satellite data, antariksh aur bade sapne.":["Satellite data, space and big dreams.","उपग्रह डेटा, अंतरिक्ष और बड़े सपने।"],"Learn · Coding library + Vibe Coding":["","सीखें · कोडिंग लाइब्रेरी + Vibe Coding"],"Learn a language, Vibe Coding ke saath advanced bano.":["Learn a language, become advanced with Vibe Coding.","एक भाषा सीखिए, Vibe Coding के साथ advanced बनिए।"],"Vibe Coding matlab AI ke saath tez code karna, par andha bharosa nahi: sahi prompt likho, code jaancho, test chalao, galti sudharo, phir advanced bano. Har topic ka ek jaisa roop hai: Official Guide, Video, Practice — SQL, ML, Data Science, DSA, Rust, Go, Kotlin, TypeScript sab isi roop me. Start with trusted documentation, then practice in small steps. These are curated starting points, not endorsements. Follow a creator only if you want their coding lessons in your own feed; DhiTekhne does not read, post to, or send updates through social accounts.":["Vibe Coding means coding fast with AI, but without blind trust: write the right prompt, check the code, run tests, fix mistakes, then become advanced. Every topic has the same shape: Official Guide, Video, Practice — SQL, ML, Data Science, DSA, Rust, Go, Kotlin, TypeScript all in this shape. Start with trusted documentation, then practice in small steps. These are curated starting points, not endorsements. Follow a creator only if you want their coding lessons in your own feed; DhiTekhne does not read, post to, or send updates through social accounts.","Vibe Coding का मतलब है AI के साथ तेज़ कोड करना, पर अंधा भरोसा नहीं: सही prompt लिखिए, कोड जाँचिए, test चलाइए, गलती सुधारिए, फिर advanced बनिए। हर विषय का एक जैसा रूप है: Official Guide, Video, Practice — SQL, ML, Data Science, DSA, Rust, Go, Kotlin, TypeScript सब इसी रूप में। भरोसेमंद दस्तावेज़ों से शुरू कीजिए, फिर छोटे कदमों में अभ्यास कीजिए। ये चुने हुए शुरुआती बिंदु हैं, समर्थन नहीं। किसी creator को तभी follow कीजिए जब आप उनके कोडिंग पाठ अपनी feed में चाहते हैं; DhiTekhne social खातों को पढ़ता, उन पर पोस्ट करता या उनके ज़रिए अपडेट भेजता नहीं है।"],"Filter coding resources by topic":["","विषय के अनुसार कोडिंग संसाधन छाँटें"],"🤖 AI/ML Hub — hamara main perspective, box bhara hua":["🤖 AI/ML Hub — our main perspective, fully covered","🤖 AI/ML Hub — हमारा मुख्य दृष्टिकोण, पूरा भरा हुआ"],"AI/ML DhiTekhne ka dil hai. Neeche career raaste, project ideas aur pakke resources — sab ek jagah, guide, video aur practice ke saath. Chhota shuru karo, asal kaam dikhao, phir aage badho, boss.":["AI/ML is the heart of DhiTekhne. Below are career paths, project ideas and solid resources — all in one place, with guides, videos and practice. Start small, show real work, then move ahead.","AI/ML DhiTekhne का दिल है। नीचे करियर रास्ते, प्रोजेक्ट विचार और पक्के संसाधन — सब एक जगह, मार्गदर्शिका, वीडियो और अभ्यास के साथ। छोटा शुरू कीजिए, असली काम दिखाइए, फिर आगे बढ़िए।","AI/ML DhiTekhne ka dil hai. Neeche career raaste, project ideas aur pakke resources — sab ek jagah, guide, video aur practice ke saath. Chhota shuru kijiye, asal kaam dikhaiye, phir aage badhiye."],"Model banana, train karna, deploy karna. Python, scikit-learn, PyTorch aur API ki samajh chahiye.":["Building, training and deploying models. You need Python, scikit-learn, PyTorch and API understanding.","मॉडल बनाना, train करना, deploy करना। Python, scikit-learn, PyTorch और API की समझ चाहिए।"],"Official Guide ↗":["","आधिकारिक मार्गदर्शिका ↗"],"Practice ↗":["","अभ्यास ↗"],"Video ↗":["","वीडियो ↗"],"🧠 ML Engineer":["","🧠 ML इंजीनियर"],"Data se sawaal ka jawab: statistics, experiment, chart aur kahani. Business samajh sabse badi taakat hai.":["Answering questions with data: statistics, experiments, charts and stories. Business understanding is the biggest strength.","डेटा से सवाल का जवाब: statistics, प्रयोग, chart और कहानी। व्यवसाय की समझ सबसे बड़ी ताकत है।"],"📊 Data Scientist":["","📊 डेटा वैज्ञानिक"],"Prompt, RAG, agent aur AI product banana. Wanda jaisi cheez isi raaste se banti hai.":["Building prompts, RAG, agents and AI products. Things like Wanda are built this way.","Prompt, RAG, agent और AI उत्पाद बनाना। Wanda जैसी चीज़ इसी रास्ते से बनती है।"],"💬 GenAI / LLM Engineer":["","💬 GenAI / LLM इंजीनियर"],"Photo/video se samajh: detection, OCR, quality check. Factory aur hospital me badi maang hai.":["Understanding from photos/videos: detection, OCR, quality checks. High demand in factories and hospitals.","फ़ोटो/वीडियो से समझ: detection, OCR, quality जाँच। फ़ैक्टरी और अस्पताल में बड़ी माँग है।"],"👁️ Computer Vision":["","👁️ कंप्यूटर विज़न"],"Model ko asal duniya me chalana: pipeline, monitoring, kharcha aur bharosa.":["Running models in the real world: pipelines, monitoring, cost and trust.","मॉडल को असली दुनिया में चलाना: pipeline, निगरानी, ख़र्च और भरोसा।"],"⚙️ MLOps Engineer":["","⚙️ MLOps इंजीनियर"],"Chhota AI product bana kar asal user tak le jana — hackathon aur startup ka raasta yahi hai.":["Taking a small AI product to real users — this is the path of hackathons and startups.","छोटा AI उत्पाद बनाकर असली उपयोगकर्ता तक ले जाना — हैकाथॉन और startup का रास्ता यही है।"],"Hackathon dekho ↗":["See Hackathon ↗","हैकाथॉन देखें ↗"],"🚀 AI Product Builder":["","🚀 AI उत्पाद निर्माता"],"💡 AI/ML project ideas — aaj se shuru karo":["💡 AI/ML project ideas — start today","💡 AI/ML प्रोजेक्ट विचार — आज से शुरू करें"],"Apne class notes daalo, AI unhi se jawab de. Seekh: embedding, search, imaandaar jawab.":["Put in your class notes and AI answers from them. Learn: embeddings, search, honest answers.","अपने class notes डालिए, AI उन्हीं से जवाब दे। सीख: embedding, search, ईमानदार जवाब।"],"📚 Notes se sawaal-jawab (RAG)":["📚 Question-answer from notes (RAG)","📚 Notes से सवाल-जवाब (RAG)"],"Vibration/temperature data se fault pehle pakdo — Field Lab wala asal problem.":["Catch faults early from vibration/temperature data — the real Field Lab problem.","Vibration/तापमान डेटा से ख़राबी पहले पकड़िए — Field Lab वाला असली problem।"],"🏭 Machine kharab hone se pehle chetaavni":["🏭 Warning before a machine breaks","🏭 मशीन ख़राब होने से पहले चेतावनी"],"Official RSS headline ko saral Hindi me samjhao, source link ke saath. Copy nahi, saar apne shabdo me.":["Explain an official RSS headline in simple Hindi, with the source link. Not a copy, a summary in your own words.","आधिकारिक RSS headline को सरल हिंदी में समझाइए, स्रोत लिंक के साथ। कॉपी नहीं, सार अपने शब्दों में।"],"📰 Khabar ka saral saar":["📰 Simple summary of news","📰 ख़बर का सरल सार"],"Chhoti dukaan ki bikri ka andaza aur stock salah — data chhota, fayda asal.":["Estimate a small shop's sales and stock advice — small data, real benefit.","छोटी दुकान की बिक्री का अंदाज़ा और stock सलाह — डेटा छोटा, फ़ायदा असली।"],"🧾 Dukaan ka hisaab dost":["🧾 A shop's accounts friend","🧾 दुकान का हिसाब दोस्त"],"Samay aur lakshya do, roz ka plan bane. Wanda se baat karke shuru karo.":["Give time and a goal, and a daily plan is made. Start by talking to Wanda.","समय और लक्ष्य दीजिए, रोज़ का plan बने। Wanda से बात करके शुरू कीजिए।"],"🎓 Padhai plan banane wala agent":["🎓 Study plan maker agent","🎓 पढ़ाई plan बनाने वाला agent"],"Mausam data ko saral bhasha me: kab boyein, kab paani dein. Gaon ke liye asal kaam.":["Weather data in simple language: when to sow, when to water. Real work for villages.","मौसम डेटा सरल भाषा में: कब बोएँ, कब पानी दें। गाँव के लिए असली काम।"],"🌦️ Kisaan mausam dost":["🌦️ Farmer weather friend","🌦️ किसान मौसम दोस्त"],"📖 Pakke resources — official, legal, free":["📖 Solid resources — official, legal, free","📖 पक्के संसाधन — आधिकारिक, कानूनी, मुफ़्त"],"Kholo ↗":["Open ↗","खोलें ↗"],"ML ki neev saral shabdo me, practice ke saath.":["The foundations of ML in simple words, with practice.","ML की नींव सरल शब्दों में, अभ्यास के साथ।"],"Chhote course, asal data par haath saaf karo.":["Short courses; get hands-on with real data.","छोटे पाठ्यक्रम, असली डेटा पर हाथ साफ़ कीजिए।"],"NLP, LLM aur model istemal karna seekho.":["Learn NLP, LLMs and how to use models.","NLP, LLM और मॉडल इस्तेमाल करना सीखिए।"],"Deep learning ka official raasta, code ke saath.":["The official path to deep learning, with code.","Deep learning का आधिकारिक रास्ता, कोड के साथ।"],"Classic ML ke har model ki official samajh.":["The official understanding of every classic ML model.","Classic ML के हर मॉडल की आधिकारिक समझ।"],"fast.ai Course":["Learn top-down, by building first.","ऊपर से नीचे, पहले बनाकर सीखिए।"],"Follow coding-focused channels by choice.":["","अपनी पसंद से कोडिंग-केंद्रित channel follow करें।"],"No feed or notifications are connected. Links open the creator’s public YouTube profile. You choose whether to follow them there.":["","कोई feed या सूचना जुड़ी नहीं है। लिंक creator की सार्वजनिक YouTube प्रोफ़ाइल खोलते हैं। वहाँ follow करना है या नहीं, यह आप चुनते हैं।"],"Academic DSA practice":["","शैक्षणिक DSA अभ्यास"],"One hundred problems. A clear record of your progress.":["","सौ समस्याएँ। आपकी प्रगति का स्पष्ट रिकॉर्ड।"],"Work through core data structures and algorithms by topic. Each practice link opens the problem on LeetCode; some external problems may require a LeetCode account or paid access.":["","विषय के अनुसार मुख्य data structures और algorithms पर काम कीजिए। हर अभ्यास लिंक LeetCode पर समस्या खोलता है; कुछ बाहरी समस्याओं के लिए LeetCode खाता या भुगतान पहुँच लग सकती है।"],"DSA progress":["","DSA प्रगति"],"Solved":["","हल किया"],"Still to solve":["","अभी हल करना है"],"Problems solved":["","हल की गई समस्याएँ"],"Your solved and unsolved marks are saved in this browser (no account needed).":["","आपके हल किए और न किए निशान इसी ब्राउज़र में सहेजे जाते हैं (खाता नहीं चाहिए)।"],"Reset progress":["","प्रगति रीसेट करें"],"Search problems":["","समस्याएँ खोजें"],"Search problems — try ‘tree’ or ‘two sum’":["","समस्याएँ खोजें — ‘tree’ या ‘two sum’ आज़माएँ"],"Topic":["","विषय"],"Progress":["","प्रगति"],"All statuses":["","सभी स्थितियाँ"],"Not solved":["","हल नहीं किया"],"curated starter problems":["","चुनी हुई शुरुआती समस्याएँ"],"Showing 1–20 of 100":["","100 में से 1–20 दिख रहे हैं"],"DSA practice pages":["","DSA अभ्यास पेज"],"Previous":["","पिछला"],"Next":["","अगला"],"Move your DSA progress":["","अपनी DSA प्रगति ले जाएँ"],"Export progress (JSON)":["","प्रगति निर्यात करें (JSON)"],"Import progress (JSON)":["","प्रगति आयात करें (JSON)"],"Choose a DhiTekhne progress JSON file":["","DhiTekhne प्रगति JSON फ़ाइल चुनें"],"100 curated starter problems, free for everyone.":["","100 चुनी हुई शुरुआती समस्याएँ, सबके लिए मुफ़्त।"],"Your progress is saved in this browser only — export the JSON above to carry it to another device, or sign in with Google in the Android app to sync. A selected practice site may ask you to create its own account.":["","आपकी प्रगति सिर्फ़ इसी ब्राउज़र में सहेजी जाती है — दूसरे उपकरण पर ले जाने के लिए ऊपर JSON निर्यात कीजिए, या Android ऐप में Google से साइन इन करके sync कीजिए। चुनी हुई अभ्यास site अपना खाता बनाने को कह सकती है।"],"Your next steps, not a vague promise":["","आपके अगले कदम, कोई अस्पष्ट वादा नहीं"],"Build a path that fits your real week.":["","अपने असली सप्ताह के हिसाब से रास्ता बनाएँ।"],"Pick a field, tell us where you are starting, and set a pace you can keep. The map turns into skills to practice and proof you can build.":["","एक क्षेत्र चुनिए, बताइए आप कहाँ से शुरू कर रहे हैं, और ऐसी गति रखिए जो निभा सकें। नक्शा अभ्यास के कौशल और बनाने लायक सबूत में बदल जाता है।"],"Field of interest":["","रुचि का क्षेत्र"],"Where are you today?":["","आज आप कहाँ हैं?"],"Starting fresh":["","नई शुरुआत"],"Some experience":["","कुछ अनुभव"],"Already working":["","पहले से काम कर रहे हैं"],"What do you already know?":["","आप पहले से क्या जानते हैं?"],"Almost nothing yet":["","अभी लगभग कुछ नहीं"],"Basics — one language / core subjects started":["","मूल बातें — एक भाषा / मुख्य विषय शुरू किए"],"I have built small projects":["","मैंने छोटे प्रोजेक्ट बनाए हैं"],"Internship / job experience":["","Internship / नौकरी का अनुभव"],"Time you can give each week":["","हर सप्ताह आप कितना समय दे सकते हैं"],"hrs":["","घंटे"],"Two to twelve hours. A steady pace beats a perfect plan.":["","दो से बारह घंटे। स्थिर गति सही plan से बेहतर है।"],"A flexible estimate:":["","लचीला अनुमान:"],"around":["","लगभग"],"hours a week. Adjust it whenever life changes.":["","घंटे प्रति सप्ताह। जीवन बदले तो कभी भी बदलिए।"],"weeks at":["","सप्ताह,"],"Your pathway map":["","आपका मार्ग नक्शा"],"AI & machine learning":["","AI और machine learning"],"Move from Python and data foundations to evaluated, useful ML systems.":["","Python और डेटा की नींव से जाँचे हुए, उपयोगी ML system तक बढ़िए।"],"Good places to keep learning":["","सीखते रहने की अच्छी जगहें"],"🎓💼 Career dost — drawing, sources aur hausla":["🎓💼 Career friend — drawing, sources and encouragement","🎓💼 करियर दोस्त — चित्र, स्रोत और हौसला"],"Neeche khali jagah nahi, kaam ki cheezein hain: college se job tak ka safar, pakke sources aur apne shabdo ke motivational thoughts.":["Below is not empty space, but useful things: the journey from college to a job, solid sources and motivational thoughts in our own words.","नीचे खाली जगह नहीं, काम की चीज़ें हैं: कॉलेज से नौकरी तक का सफ़र, पक्के स्रोत और अपने शब्दों के प्रेरक विचार।","Neeche khali jagah nahi, kaam ki cheezein hain: college se job tak ka safar, pakke sources aur apne shabdo ke motivational thoughts."],"Class ki padhai ke saath ek chhota project har semester. Degree kagaz hai, project saboot hai.":["One small project every semester along with class studies. The degree is paper, the project is proof.","क्लास की पढ़ाई के साथ हर semester एक छोटा प्रोजेक्ट। Degree कागज़ है, प्रोजेक्ट सबूत है।"],"🎓 College se shuruaat":["🎓 Starting from college","🎓 कॉलेज से शुरुआत"],"Resume ek page, GitHub par chalta hua kaam, aur interview ki roz thodi practice.":["A one-page resume, working code on GitHub, and a little interview practice every day.","Resume एक पेज, GitHub पर चलता हुआ काम, और interview की रोज़ थोड़ी practice।"],"💼 Pehli job ki taiyaari":["💼 Preparing for the first job","💼 पहली नौकरी की तैयारी"],"Naukri ho ya apna kaam, graahak ki dikkat samajhna hi asal kala hai.":["Whether a job or your own work, understanding the customer's difficulty is the real art.","नौकरी हो या अपना काम, ग्राहक की दिक्कत समझना ही असली कला है।"],"📈 Business soch":["💼 Business thinking","💼 व्यवसाय सोच"],"Asal naukri aur requirement company ke page par jaancho.":["Check real jobs and requirements on the company's page.","असली नौकरी और requirement कंपनी के पेज पर जाँचिए।"],"Source":["","स्रोत"],"Hackathon, internship aur campus mauke ek jagah.":["Hackathons, internships and campus opportunities in one place.","हैकाथॉन, internship और campus अवसर एक जगह।"],"Bharat sarkar ka official career portal — naukri aur margdarshan.":["India's official career portal — jobs and guidance.","भारत सरकार का आधिकारिक करियर पोर्टल — नौकरी और मार्गदर्शन।"],"Apna kaam dikhane ki sabse pakki jagah. Roz chhota commit, bada saboot.":["The surest place to show your work. A small commit every day, big proof.","अपना काम दिखाने की सबसे पक्की जगह। रोज़ छोटा commit, बड़ा सबूत।"],"Data/ML practice aur competition se portfolio banao.":["Build a portfolio through Data/ML practice and competitions.","Data/ML अभ्यास और प्रतियोगिता से portfolio बनाइए।"],"Duniya bhar ke hackathon aur unke project dekho, seekho.":["See hackathons around the world and their projects, and learn.","दुनिया भर के हैकाथॉन और उनके प्रोजेक्ट देखिए, सीखिए।"],"Rukna nahi hai, aapko bahut aage jaana hai. Aaj ka ek chhota kadam kal ki badi jeet hai.":["Do not stop, you have far to go. One small step today is tomorrow's big win.","रुकना नहीं है, आपको बहुत आगे जाना है। आज का एक छोटा कदम कल की बड़ी जीत है।"],"🔥 Hausla":["🔥 Encouragement","🔥 हौसला","🔥 Hausla"],"Bade log bhi roz thoda-thoda karke bane the. Gati se zyada disha kaam aati hai.":["Great people too were built little by little every day. Direction matters more than speed.","बड़े लोग भी रोज़ थोड़ा-थोड़ा करके बने थे। गति से ज़्यादा दिशा काम आती है।"],"🌱 Roz thoda, pakka":["🌱 A little every day, for sure","🌱 रोज़ थोड़ा, पक्का"],"Galti ho gayi to ghabraiye mat. Galti hi batati hai ki seekhna kahan hai.":["If you made a mistake, do not panic. The mistake itself shows where the learning is.","गलती हो गई तो घबराइए मत। गलती ही बताती है कि सीखना कहाँ है।"],"🛠️ Galti matlab seekh":["🛠️ A mistake means learning","🛠️ गलती मतलब सीख"],"People & perspective":["","लोग और दृष्टिकोण"],"Big ideas start with how we think.":["","बड़े विचार हमारी सोच से शुरू होते हैं।"],"A calm space for encouragement and perspective. These are original reflections inspired by public work and history—not direct quotations or claims about private beliefs. Har seekh hamare apne shabdon me hai, kisi ka quote nahi hai.":["A calm space for encouragement and perspective. These are original reflections inspired by public work and history—not direct quotations or claims about private beliefs. Every lesson is in our own words, not anyone's quote.","हौसले और दृष्टिकोण के लिए शांत जगह। ये सार्वजनिक काम और इतिहास से प्रेरित मूल विचार हैं — सीधे उद्धरण या निजी विश्वासों के दावे नहीं। हर सीख हमारे अपने शब्दों में है, किसी का quote नहीं है।"],"Perspective categories":["","दृष्टिकोण श्रेणियाँ"],"Refreshment · mann halka, seekh gehri":["Refreshment · light mind, deep learning","मन-शांति · मन हल्का, सीख गहरी"],"Legend cards, Mind Chill aur playlist.":["Legend cards, Mind Chill and playlist.","Legend कार्ड, Mind Chill और playlist।"],"App wala Refreshment, ab web par bhi. 51 legends ki seekh, har ek ke desh ke saath — Bharat, Canada, Japan, America, France, China, Europe sab hamare apne shabdon me hai — koi nakli quote nahi. Jahan legal photo mili wahan credit/license ke saath photo hai; jahan pakki legal photo nahi mili wahan imaandari se monogram hai. Card par click karo: seekh aur aaj ka action khulega.":["The app's Refreshment, now on the web too. Lessons from 51 legends, each with their country — India, Canada, Japan, America, France, China, Europe, all in our own words — no fake quotes. Where a legal photo was found, there is a photo with credit/license; where no certain legal photo was found, there is honestly a monogram. Click a card: the lesson and today's action will open.","ऐप वाला Refreshment, अब web पर भी। 51 legends की सीख, हर एक के देश के साथ — भारत, Canada, Japan, America, France, China, Europe सब हमारे अपने शब्दों में है — कोई नकली quote नहीं। जहाँ कानूनी photo मिली वहाँ credit/license के साथ photo है; जहाँ पक्की कानूनी photo नहीं मिली वहाँ ईमानदारी से monogram है। कार्ड पर click कीजिए: सीख और आज का action खुलेगा।"],"Filter legends by category":["","श्रेणी के अनुसार legends छाँटें"],"Mind Chill":["","मन की शांति"],"Padhai ke beech 2 minute ka reset. Ye medical advice nahi hai — bas aam aaram ke tareeke hain.":["A 2-minute reset between studies. This is not medical advice — just common ways to relax.","पढ़ाई के बीच 2 मिनट का reset। यह चिकित्सा सलाह नहीं है — बस आम आराम के तरीके हैं।"],"4-4-4 Breathing":["","4-4-4 साँस"],"4 second saans andar, 4 second roko, 4 second bahar. Timer start karo aur circle ke saath saans lo.":["4 seconds breathe in, 4 seconds hold, 4 seconds out. Start the timer and breathe with the circle.","4 second साँस अंदर, 4 second रोकिए, 4 second बाहर। Timer शुरू कीजिए और घेरे के साथ साँस लीजिए।"],"Taiyaar ho to Start dabao.":["Press Start when you are ready.","तैयार हों तो Start दबाइए।"],"Start breathing":["","साँस शुरू करें"],"20-20-20 Eye Rest":["","20-20-20 आँख आराम"],"Har 20 minute screen ke baad, 20 feet door kisi cheez ko 20 second dekho. Neeche wala button 20 second ka timer chalata hai.":["After every 20 minutes of screen, look at something 20 feet away for 20 seconds. The button below runs a 20-second timer.","हर 20 minute screen के बाद, 20 feet दूर किसी चीज़ को 20 second देखिए। नीचे वाला बटन 20 second का timer चलाता है।"],"Aankhon ko aaram dena hai?":["Do your eyes need rest?","आँखों को आराम देना है?"],"Start 20-second eye rest":["","20-second आँख आराम शुरू करें"],"Stretch Break":["","Stretch विराम"],"Kursi se utho aur ye halke stretch karo — dard ho to turant roko:":["Get up from the chair and do these light stretches — stop at once if it hurts:","कुर्सी से उठिए और ये हल्के stretch कीजिए — दर्द हो तो तुरंत रोकिए:"],"Gardan dheere se dono taraf ghumao (5-5 baar).":["Turn your neck slowly to both sides (5 times each).","गर्दन धीरे से दोनों ओर घुमाइए (5-5 बार)।"],"Kandhe kaanon tak uthao, phir chhodo (5 baar).":["Raise your shoulders to your ears, then let go (5 times).","कंधे कानों तक उठाइए, फिर छोड़िए (5 बार)।"],"Haath upar kheench kar 10 second ruko.":["Stretch your hands up and hold for 10 seconds.","हाथ ऊपर खींचकर 10 second रुकिए।"],"Khade hokar pindli (calf) stretch karo, deewar ka sahara lekar.":["Stand and stretch your calves, taking support from a wall.","खड़े होकर पिंडली (calf) stretch कीजिए, दीवार का सहारा लेकर।"],"Legend Playlist":["","Legend Playlist"],"DhiTekhne Instrumental — Roshni Ka Raasta":["DhiTekhne Instrumental — Path of Light","धीतेखने इंस्ट्रुमेंटल — रोशनी का रास्ता"],"Hamara apna original instrumental — bansuri, piano aur ghanti ki pyari dhun, mann halka aur explore karne ka mann kare. Yahi app/website me bajega, koi download nahi.":["Our own original instrumental — a lovely flute, piano and bell melody to lighten the mind and make you want to explore. It plays right here in the app/website, no download.","हमारा अपना ओरिजिनल इंस्ट्रुमेंटल — बाँसुरी, पियानो और घंटी की प्यारी धुन, मन हल्का हो और explore करने का मन करे। यही app/website में बजेगा, कोई download नहीं।"],"▶ Gaana suno":["▶ Play the song","▶ गाना सुनिए"],"⏸ Gaana roko":["⏸ Stop the song","⏸ गाना रोकिए"],"DhiTekhne original":["","धीतेखने ओरिजिनल"],"Sirf YouTube search links — gaana official channel par hi chalega, views aur credit unhi ko milega. DhiTekhne koi gaana host nahi karta.":["Only YouTube search links — the song will play on the official channel only, views and credit will go to them. DhiTekhne does not host any song.","सिर्फ़ YouTube search लिंक — गाना आधिकारिक channel पर ही चलेगा, views और credit उन्हीं को मिलेगा। DhiTekhne कोई गाना host नहीं करता।"],"Startup opportunity research":["","Startup अवसर अनुसंधान"],"Explore a problem before you build a company.":["","कंपनी बनाने से पहले समस्या को समझिए।"],"Get a structured starter brief for your idea — customer, pain, alternatives and low-cost validation — plus source links (news, research papers, trends) so you can check current facts yourself. This page does not run a live scan.":["","अपने विचार के लिए व्यवस्थित शुरुआती brief पाइए — ग्राहक, दर्द, विकल्प और कम लागत की जाँच — साथ में स्रोत लिंक (ख़बरें, शोध पत्र, trends) ताकि आप वर्तमान तथ्य खुद जाँच सकें। यह पेज live scan नहीं चलाता।"],"Market or customer focus":["","बाज़ार या ग्राहक केंद्र"],"For example: accessible AI tutoring in India":["","उदाहरण: भारत में सुलभ AI tutoring"],"Build my starter brief":["","मेरा शुरुआती brief बनाएँ"],"2–80 characters. Research runs only when you press the button.":["","2–80 अक्षर। अनुसंधान सिर्फ़ बटन दबाने पर चलता है।"],"A search snapshot is not a feasibility study. Validate demand, willingness to pay, costs, competition, and legal duties with real customers; no idea is guaranteed profitable.":["","Search का snapshot व्यवहार्यता अध्ययन नहीं है। असली ग्राहकों से माँग, भुगतान की इच्छा, लागत, प्रतियोगिता और कानूनी कर्तव्य जाँचिए; कोई विचार लाभ की गारंटी नहीं देता।"],"Start with context":["","संदर्भ से शुरू करें"],"Understand the people, constraints and risks before reaching for a solution.":["","समाधान की ओर बढ़ने से पहले लोगों, सीमाओं और जोखिमों को समझिए।"],"Test one idea":["","एक विचार आज़माएँ"],"Use a small, safe experiment to learn more than a polished guess can teach.":["","चमकदार अंदाज़े से ज़्यादा सीखने के लिए छोटा, सुरक्षित प्रयोग कीजिए।"],"Keep the evidence":["","सबूत रखें"],"Turn your learning into a clear project story others can review and build on.":["","अपनी सीख को स्पष्ट प्रोजेक्ट कहानी में बदलिए जिसे दूसरे देख सकें और आगे बढ़ा सकें।"],"Hackathon Guide & News":["","Hackathon मार्गदर्शिका और ख़बरें"],"Hackathon jeetna code se zyada plan se hota hai.":["Winning a hackathon is more about the plan than the code.","हैकाथॉन जीतना कोड से ज़्यादा plan से होता है।"],"Taiyaari, team, problem chunna aur demo — sab saral shabdo me. Neeche khabar ke liye official source ke link hain; taaza tareekh aur niyam wahi jaanchna, yahan koi nakli daava nahi.":["Preparation, team, choosing a problem and the demo — all in simple words. Below are official source links for news; check the latest dates and rules there, no fake claims here.","तैयारी, team, समस्या चुनना और demo — सब सरल शब्दों में। नीचे ख़बर के लिए आधिकारिक स्रोत के लिंक हैं; ताज़ा तारीख़ और नियम वहीं जाँचिए, यहाँ कोई नकली दावा नहीं।"],"1. Team banao":["1. Build a team","1. Team बनाएँ"],"3-4 log kaafi hain: ek frontend, ek backend/data, ek presentation aur research. Sab ko ek hi kaam aata ho to team kamzor padti hai; alag-alag taakat jodo, aur pehle din hi tay karo aakhri faisla kaun lega.":["3-4 people are enough: one frontend, one backend/data, one presentation and research. If everyone knows only the same work, the team stays weak; add different strengths, and decide on day one who will take the final decision.","3-4 लोग काफ़ी हैं: एक frontend, एक backend/data, एक presentation और research। सबको एक ही काम आता हो तो team कमज़ोर पड़ती है; अलग-अलग ताकत जोड़िए, और पहले दिन ही तय कीजिए आख़िरी फ़ैसला कौन लेगा।"],"2. Problem statement chuno":["2. Choose a problem statement","2. Problem statement चुनिए"],"Wahi problem lo jise tum 24-48 ghante me chhota lekin chalta hua demo bana sako. Badi samasya ka chhota hissa suljhao, poori duniya badalne ka vaada mat karo. Judge ko saaf dikhna chahiye: kiske liye, kya dard, tumhara hal kya.":["Take only a problem you can turn into a small but working demo in 24-48 hours. Solve a small part of a big problem, do not promise to change the whole world. It should be clear to the judge: for whom, what pain, what is your solution.","वही समस्या लीजिए जिसे आप 24-48 घंटे में छोटा लेकिन चलता हुआ demo बना सकें। बड़ी समस्या का छोटा हिस्सा सुलझाइए, पूरी दुनिया बदलने का वादा मत कीजिए। Judge को साफ़ दिखना चाहिए: किसके लिए, क्या दर्द, आपका हल क्या।"],"3. 24-48 ghante ka plan":["3. A 24-48 hour plan","3. 24-48 घंटे का plan"],"Pehle 2 ghante: problem aur demo ki kahani pakki. Phir sabse mushkil hissa pehle banao. Beech me har 4-6 ghante chalta hua version save karo. Aakhri 3 ghante sirf demo, slide aur rehearsal ke liye rakho, naya feature nahi.":["First 2 hours: fix the problem and the demo story. Then build the hardest part first. In between, save a working version every 4-6 hours. Keep the last 3 hours only for demo, slides and rehearsal, no new features.","पहले 2 घंटे: समस्या और demo की कहानी पक्की। फिर सबसे मुश्किल हिस्सा पहले बनाइए। बीच में हर 4-6 घंटे चलता हुआ version सहेजिए। आख़िरी 3 घंटे सिर्फ़ demo, slide और rehearsal के लिए रखिए, नया feature नहीं।"],"4. Project ideas":["4. Project ideas","4. प्रोजेक्ट विचार"],"Apne aas-paas ki asal dikkat lo: hostel khana barbaadi, bus ki bheed, kisaan ko mausam ki saral khabar, chhoti dukaan ka hisaab. Chhota data, saaf demo aur asal user ki ek baat — yahi jeet ki neev hai.":["Take a real difficulty around you: hostel food waste, bus crowds, simple weather news for farmers, a small shop's accounts. Small data, a clear demo and one real user's words — this is the foundation of winning.","अपने आस-पास की असली दिक्कत लीजिए: hostel खाना बर्बादी, bus की भीड़, किसान को मौसम की सरल ख़बर, छोटी दुकान का हिसाब। छोटा डेटा, साफ़ demo और असली उपयोगकर्ता की एक बात — यही जीत की नींव है।"],"2 minute me kahani: dikkat, hal, live demo, aage ka plan. Demo pehle se chala kar dekho, backup video rakho, internet na ho to bhi kaam chale aisa rakho. Slide kam, demo zyada.":["The story in 2 minutes: difficulty, solution, live demo, next plan. Run the demo beforehand, keep a backup video, keep it working even without internet. Fewer slides, more demo.","2 मिनट में कहानी: दिक्कत, हल, live demo, आगे का plan। Demo पहले से चलाकर देखिए, backup video रखिए, internet न हो तो भी काम चले ऐसा रखिए। Slide कम, demo ज़्यादा।"],"5. Presentation aur demo":["5. Presentation and demo","5. Presentation और demo"],"6. Aam galtiyaan":["6. Common mistakes","6. आम गलतियाँ"],"Aakhri ghante tak feature jodna, neend bilkul chhod dena, ek hi laptop par sab kaam, aur demo ki rehearsal na karna. Thaka dimaag galti karta hai; baari-baari aaram bhi plan ka hissa hai.":["Adding features till the last hour, giving up sleep completely, all work on one laptop, and not rehearsing the demo. A tired mind makes mistakes; taking rest in turns is also part of the plan.","आख़िरी घंटे तक feature जोड़ना, नींद बिल्कुल छोड़ देना, एक ही laptop पर सब काम, और demo की rehearsal न करना। थका दिमाग़ गलती करता है; बारी-बारी आराम भी plan का हिस्सा है।"],"Khabar aur mauke — official source se jaancho":["News and opportunities — check from official sources","ख़बर और अवसर — आधिकारिक स्रोत से जाँचिए"],"Ye live khabar ka daava nahi hai. Har link official jagah ka hai; aane wale hackathon, exam, test aur naukri ki taaza jaankari wahi milegi. Headline aur tareekh wahi se padho.":["This is not a claim of live news. Every link is to an official place; upcoming hackathons, exams, tests and job information will be found there. Read headlines and dates from there.","यह live ख़बर का दावा नहीं है। हर लिंक आधिकारिक जगह का है; आने वाले हैकाथॉन, exam, test और नौकरी की ताज़ा जानकारी वहीं मिलेगी। Headline और तारीख़ वहीं से पढ़िए।"],"Smart India Hackathon (official)":["","Smart India Hackathon (आधिकारिक)"],"Smart India Hackathon, Unstop aur Devpost par aane wale hackathon aur problem statement dekho.":["See upcoming hackathons and problem statements on Smart India Hackathon, Unstop and Devpost.","Smart India Hackathon, Unstop और Devpost पर आने वाले हैकाथॉन और problem statement देखिए।"],"Exam aur test":["Exams and tests","Exam और test"],"GATE (official)":["","GATE (आधिकारिक)"],"GATE aur sarkari exam ki tareekh sirf official site se pakki karo.":["Confirm GATE and government exam dates only from the official site.","GATE और सरकारी exam की तारीख़ सिर्फ़ आधिकारिक site से पक्की कीजिए।"],"NTA (official)":["","NTA (आधिकारिक)"],"Company ki asal requirement usi ke career page par hoti hai; kisi teesri site ki tareekh par bharosa mat karo.":["A company's real requirement is on its own career page; do not trust dates on any third-party site.","कंपनी की असली requirement उसी के career पेज पर होती है; किसी तीसरी site की तारीख़ पर भरोसा मत कीजिए।"],"Naukri aur requirement":["Jobs and requirements","नौकरी और requirement"],"Bharat sarkar aur ISRO ki ghoshna official jagah se padho.":["Read announcements of the Government of India and ISRO from official places.","भारत सरकार और ISRO की घोषणा आधिकारिक जगह से पढ़िए।"],"ISRO (official)":["","ISRO (आधिकारिक)"],"Innovation launch":["","नवाचार लॉन्च"],"PIB (official)":["","PIB (आधिकारिक)"],"BSE (official)":["","BSE (आधिकारिक)"],"Bazaar ki khabar ke liye exchange ki official ghoshna dekho, afwaah par paisa mat lagao.":["For market news, see the exchange's official announcement; do not put money on rumours.","बाज़ार की ख़बर के लिए exchange की आधिकारिक घोषणा देखिए, अफ़वाह पर पैसा मत लगाइए।"],"NSE (official)":["","NSE (आधिकारिक)"],"Trade platform":["","Trade मंच"],"DhiTekhne khabar copy nahi karta aur live feed ka jhootha daava nahi karta. Hum raasta dikhate hain, asal khabar official source par hai, credit unhi ka hai.":["DhiTekhne does not copy news and does not falsely claim a live feed. We show the path; the real news is on the official source, and the credit is theirs.","DhiTekhne ख़बर कॉपी नहीं करता और live feed का झूठा दावा नहीं करता। हम रास्ता दिखाते हैं, असली ख़बर आधिकारिक स्रोत पर है, credit उन्हीं का है।"],"Seema saaf hai":["The limit is clear","सीमा साफ़ है"],"Kaunsa AI agent kis kaam ke liye?":["Which AI agent for which work?","कौनसा AI agent किस काम के लिए?"],"91 AI tools ki guide hai — ye jaankari wali directory hai, 91 chalne wale agent nahi. Kis kaam me best, kab istemal karein, free hai ya paid. Keemat aur suvidha samay ke saath badalti hai, official link par jaanch lena. Kisi ka logo nahi, sirf naam aur hamare shabdo me varnan.":["A brief of 91 AI agents — best at what work, when to use them, free or paid. Prices and features change with time; check the official link. No one's logo, only names and descriptions in our words.","91 AI agents का brief — किस काम में best, कब इस्तेमाल करें, free है या paid। क़ीमत और सुविधा समय के साथ बदलती है, आधिकारिक लिंक पर जाँच लीजिए। किसी का logo नहीं, सिर्फ़ नाम और हमारे शब्दों में वर्णन।"],"Kaam khojo":["Search work","काम खोजिए"],"jaise code, tasveer, padhai":["for example code, pictures, studies","जैसे code, तस्वीर, पढ़ाई"],"Sab shreni":["All categories","सब श्रेणी"],"Shreni":["Category","श्रेणी"],"AI Helper pages":["","AI सहायक पेज"],"Top khabar — pakke srot se":["Top news — from solid sources","शीर्ष ख़बर — पक्के स्रोत से"],"Trading, business, technology, engineering, finance aur naye AI launch ki khabar official RSS sroto se — Economic Times, India Today, BBC, Livemint, Gadgets 360, PIB, IEEE Spectrum. Sirf headline, srot, tareekh aur official link; khabar copy nahi hoti. Website bante samay taaza khabar judti hai, app me khulte hi taaza aati hai.":["News on trading, business, technology, engineering, finance and new AI launches from official RSS sources — Economic Times, India Today, BBC, Livemint, Gadgets 360, PIB, IEEE Spectrum. Only headline, source, date and official link; news is not copied. Fresh news is added when the website is built, and in the app it comes fresh on opening.","Trading, business, technology, engineering, finance और नए AI launch की ख़बर आधिकारिक RSS स्रोतों से — Economic Times, India Today, BBC, Livemint, Gadgets 360, PIB, IEEE Spectrum। सिर्फ़ headline, स्रोत, तारीख़ और आधिकारिक लिंक; ख़बर कॉपी नहीं होती। Website बनते समय ताज़ा ख़बर जुड़ती है, app में खुलते ही ताज़ा आती है।"],"News shreni":["News category","ख़बर श्रेणी"],"Khabar load ho rahi hai…":["News is loading…","ख़बर लोड हो रही है…"],"News pages":["","ख़बर पेज"],"Khabar bhejo — jaanch ke baad hi site par":["Send news — on the site only after checking","ख़बर भेजिए — जाँच के बाद ही site पर"],"Headline, shreni aur official source link bhejo. Bina source link wali khabar approve nahi hoti. Bheji khabar seedha site par nahi jati, pehle jaanch ki kataar me rehti hai; sahi nikli tabhi dikhegi. App se bhejne par tumhare profile me Verified / Jaanch me hai ka nishan dikhta hai.":["Send the headline, category and official source link. News without a source link is not approved. Sent news does not go straight to the site; it first stays in the checking queue and will show only if found correct. When sent from the app, a Verified / Under checking mark shows on your profile.","Headline, श्रेणी और आधिकारिक स्रोत लिंक भेजिए। बिना स्रोत लिंक वाली ख़बर approve नहीं होती। भेजी ख़बर सीधे site पर नहीं जाती, पहले जाँच की कतार में रहती है; सही निकली तभी दिखेगी। App से भेजने पर आपके profile में Verified / जाँच में है का निशान दिखता है।"],"Headline":["","शीर्षक"],"Khabar ki headline apne shabdo me":["The news headline in your own words","ख़बर की headline अपने शब्दों में"],"AI Launch":["","AI लॉन्च"],"Business":["","व्यवसाय"],"Trading":["","Trading"],"Engineering":["","इंजीनियरिंग"],"Finance":["","वित्त"],"Technology":["","तकनीक"],"Official source link (https)":["","आधिकारिक स्रोत लिंक (https)"],"Chhota varnan":["Short description","छोटा वर्णन"],"2-3 line me kya hua":["What happened, in 2-3 lines","2-3 पंक्ति में क्या हुआ"],"Jaanch ke liye bhejo":["Send for checking","जाँच के लिए भेजिए"],"Plans for every pace":["","हर गति के लिए योजनाएँ"],"Start free. Grow when you’re ready.":["","मुफ़्त शुरू करें। जब तैयार हों, बढ़ें।"],"Core learning stays free — Field Lab, DSA practice, Career Pathway and Refreshment. Premium and Pro add planning, analytics and portfolio tools that run right here in your browser. Prices are an early experiment and may change; the period you pay for is always honoured.":["","मुख्य सीख मुफ़्त रहती है — Field Lab, DSA अभ्यास, Career Pathway और Refreshment। Premium और Pro योजना, analytics और portfolio साधन जोड़ते हैं जो यहीं आपके ब्राउज़र में चलते हैं। क़ीमतें शुरुआती प्रयोग हैं और बदल सकती हैं; जिस अवधि का भुगतान किया है उसका हमेशा सम्मान होता है।"],"Secure payment via UPI.":["","UPI से सुरक्षित भुगतान।"],"Try the free tools":["","मुफ़्त साधन आज़माएँ"],"Free, Premium aur Pro — saaf tulna":["Free, Premium and Pro — a clear comparison","Free, Premium और Pro — साफ़ तुलना"],"Free ₹0":["","Free ₹0"],"Premium ₹199/month":["Premium ₹199/month","Premium ₹199/महीना"],"Pro ₹499/month":["Pro ₹499/month","Pro ₹499/महीना"],"Suvidha":["Feature","सुविधा"],"Field Lab, DSA, Career Pathway, Refreshment":["","Field Lab, DSA, Career Pathway, Refreshment"],"News, AI Helper, Hackathon Guide, Wanda":["News, AI Helper, Hackathon Guide, Wanda","ख़बरें, AI सहायक, हैकाथॉन मार्गदर्शिका, Wanda"],"Weekly Practice Planner aur DSA analytics":["Weekly Practice Planner and DSA analytics","साप्ताहिक अभ्यास Planner और DSA analytics"],"Certificate ke liye profile share (self-progress saboot)":["Profile sharing for certificate (self-progress proof)","प्रमाणपत्र के लिए profile साझा (स्व-प्रगति सबूत)"],"Field Lab playbooks aur offline pack":["Field Lab playbooks and offline pack","Field Lab playbook और offline pack"],"Payment kaise hota hai, aur activation kab milta hai?":["How does payment happen, and when does activation arrive?","भुगतान कैसे होता है, और सक्रियण कब मिलता है?"],"Sign in karke UPI transaction ID jama karein — 72 ghante ka provisional access account par turant shuru ho jata hai. Bhugtan ki jaanch ke baad poora mahina usi account par sakriya ho jata hai, code ki zaroorat nahi. Koi auto-charge nahi hota.":["Sign in and submit your UPI transaction ID — 72 hours of provisional access starts on your account immediately. After payment checking, the full month becomes active on the same account; no code is needed. There is no auto-charge.","साइन इन करके UPI transaction ID जमा करें — 72 घंटे की अस्थायी पहुँच खाते पर तुरंत शुरू हो जाती है। भुगतान की जाँच के बाद पूरा महीना उसी खाते पर सक्रिय हो जाता है, code की ज़रूरत नहीं। कोई auto-charge नहीं होता।"],"Refund aur cancel ki jaankari":["Refund and cancellation information","वापसी और रद्द करने की जानकारी"],"Kya bina payment ke seekh sakte hain?":["Can I learn without payment?","क्या बिना भुगतान के सीख सकते हैं?"],"Haan. Field Lab, DSA practice, Career Pathway, Refreshment, News, AI Helper aur Wanda free hain. Premium sirf gehri suvidhaon ke liye hai.":["Yes. Field Lab, DSA practice, Career Pathway, Refreshment, News, AI Helper and Wanda are free. Premium is only for deeper features.","हाँ। Field Lab, DSA अभ्यास, Career Pathway, Refreshment, ख़बरें, AI सहायक और Wanda मुफ़्त हैं। Premium सिर्फ़ गहरी सुविधाओं के लिए है।"],"Mera data kahan rehta hai?":["Where does my data stay?","मेरा डेटा कहाँ रहता है?"],"Website progress is browser me rehta hai. App me login karne par progress aapke account me save hota hai. AI sawal ka text save nahi hota. Poori jaankari Privacy & Terms me hai.":["Website progress stays in this browser. On logging in on the app, progress is saved in your account. AI question text is not saved. Full information is in Privacy & Terms.","Website प्रगति इसी ब्राउज़र में रहती है। App में login करने पर प्रगति आपके खाते में सहेजी जाती है। AI सवाल का text सहेजा नहीं जाता। पूरी जानकारी गोपनीयता और शर्तों में है।"],"Contact / Help & Feedback":["","संपर्क / मदद और सुझाव"],"Demo dekho":["See the demo","डेमो देखिए"],"Premium tools — activate after UPI payment":["","Premium साधन — UPI भुगतान के बाद सक्रिय करें"],"Bhugtan se pehle naam jaanch lena — KRISHRAJ SHUKLA dikhna chahiye.":["Check the name before paying — it should show KRISHRAJ SHUKLA.","भुगतान से पहले नाम जाँच लीजिए — KRISHRAJ SHUKLA दिखना चाहिए।"],"Phone par ho to neeche UPI button dabao, UPI app khulega — Premium ₹199 ya Pro ₹499. Laptop/desktop par ho to phone se QR scan karo aur rakam khud bharo: Premium ke liye ₹199, Pro ke liye ₹499.":["On a phone, press the UPI button below and the UPI app will open — Premium ₹199 or Pro ₹499. On a laptop/desktop, scan the QR with your phone and fill the amount yourself: ₹199 for Premium, ₹499 for Pro.","फ़ोन पर हों तो नीचे UPI बटन दबाइए, UPI app खुलेगा — Premium ₹199 या Pro ₹499। Laptop/desktop पर हों तो फ़ोन से QR scan कीजिए और रकम खुद भरिए: Premium के लिए ₹199, Pro के लिए ₹499।","Phone par hon to neeche UPI button dabaiye, UPI app khulega — Premium ₹199 ya Pro ₹499. Laptop/desktop par hon to phone se QR scan kijiye aur rakam khud bhariye: Premium ke liye ₹199, Pro ke liye ₹499."],"Step 1 — Payment:":["","चरण 1 — भुगतान:"],"UPI QR code — phone se scan karke Premium 199 rupaye ya Pro 499 rupaye bhejo":["UPI QR code — scan with your phone and send Premium 199 rupees or Pro 499 rupees","UPI QR code — फ़ोन से scan करके Premium 199 रुपये या Pro 499 रुपये भेजिए"],"Naam jaancho: KRISHRAJ SHUKLA":["Check the name: KRISHRAJ SHUKLA","नाम जाँचिए: KRISHRAJ SHUKLA"],"QR scan karo · Premium ₹199 · Pro ₹499":["Scan the QR · Premium ₹199 · Pro ₹499","QR scan कीजिए · Premium ₹199 · Pro ₹499"],"Laptop par:":["On laptop:","Laptop पर:"],"Phone par:":["On phone:","फ़ोन पर:"],"QR scan karo, rakam khud bharo (₹199 ya ₹499), naam KRISHRAJ SHUKLA jaanch kar bhejo.":["Scan the QR, fill the amount yourself (₹199 or ₹499), check the name KRISHRAJ SHUKLA and send.","QR scan कीजिए, रकम खुद भरिए (₹199 या ₹499), नाम KRISHRAJ SHUKLA जाँचकर भेजिए।"],"Step 2 —":["","चरण 2 —"],"Step 3 —":["","चरण 3 —"],"UPI button se app khulega, rakam bhari milegi.":["The UPI button will open the app with the amount filled in.","UPI बटन से app खुलेगा, रकम भरी मिलेगी।"],"payment ke baad neeche form me apna email aur UPI transaction / UTR ID bhejo.":["after payment, send your email and UPI transaction / UTR ID in the form below.","भुगतान के बाद नीचे form में अपना email और UPI transaction / UTR ID भेजिए।"],"QR scan karo, UPI button dabao, ya ye ID apne UPI app me daal kar Premium ₹199 / Pro ₹499 bhejo. Naam KRISHRAJ SHUKLA jaanch lena.":["Scan the QR, press the UPI button, or enter this ID in your UPI app and send Premium ₹199 / Pro ₹499. Check the name KRISHRAJ SHUKLA.","QR scan कीजिए, UPI बटन दबाइए, या यह ID अपने UPI app में डालकर Premium ₹199 / Pro ₹499 भेजिए। नाम KRISHRAJ SHUKLA जाँच लीजिए।"],"Copy UPI ID":["","UPI ID कॉपी करें"],"Upgrade to Premium — ₹199/month (UPI)":["","Premium में अपग्रेड करें — ₹199/महीना (UPI)"],"Upgrade to Pro — ₹499/month (UPI)":["","Pro में अपग्रेड करें — ₹499/महीना (UPI)"],"UPI app na khule to apne UPI app me ye ID daal kar bhejo: shuklakrishraj@nyes — bhugtan se pehle naam jaanch lena.":["If the UPI app does not open, enter this ID in your UPI app and send: shuklakrishraj@nyes — check the name before paying.","UPI app न खुले तो अपने UPI app में यह ID डालकर भेजिए: shuklakrishraj@nyes — भुगतान से पहले नाम जाँच लीजिए।"],"Step 2: Sign in karke transaction ID jama karo — access account par turant shuru":["Step 2: Sign in and submit the transaction ID — access starts on your account immediately","चरण 2: साइन इन करके transaction ID जमा कीजिए — पहुँच खाते पर तुरंत शुरू"],"Plan":["","योजना"],"Premium — ₹199/month":["Premium — ₹199/month","Premium — ₹199/महीना"],"Pro — ₹499/month":["Pro — ₹499/month","Pro — ₹499/महीना"],"Your account email (sign in wala)":["Your account email (the sign-in one)","आपका खाता email (साइन इन वाला)"],"UPI transaction ID":["","UPI transaction ID"],"Payment ke baad mila transaction / UTR ID":["The transaction / UTR ID received after payment","भुगतान के बाद मिला transaction / UTR ID"],"Submit transaction ID — activate on my account":["","Transaction ID जमा करें — मेरे खाते पर सक्रिय करें"],"Premium tools":["","Premium साधन"],"Weekly Practice Planner":["","साप्ताहिक अभ्यास Planner"],"Apna goal aur samay chuno — 7 din ka plan banta hai, download bhi hota hai.":["Choose your goal and time — a 7-day plan is made, and it can be downloaded too.","अपना लक्ष्य और समय चुनिए — 7 दिन का plan बनता है, download भी होता है।"],"Goal":["","लक्ष्य"],"Minutes per day":["","प्रति दिन मिनट"],"30 minutes":["","30 मिनट"],"45 minutes":["","45 मिनट"],"60 minutes":["","60 मिनट"],"90 minutes":["","90 मिनट"],"Study days per week":["","प्रति सप्ताह अध्ययन दिन"],"3 days":["","3 दिन"],"5 days":["","5 दिन"],"6 days":["","6 दिन"],"7 days":["","7 दिन"],"Build my week plan":["","मेरा सप्ताह plan बनाएँ"],"Download plan (.md)":["","Plan download करें (.md)"],"DSA Topic Analytics":["","DSA विषय Analytics"],"Tumhare local DSA progress se topic-wise report — data browser se bahar nahi jata.":["A topic-wise report from your local DSA progress — data does not leave the browser.","आपकी स्थानीय DSA प्रगति से विषय-अनुसार रिपोर्ट — डेटा ब्राउज़र से बाहर नहीं जाता।"],"Show my analytics":["","मेरी analytics दिखाएँ"],"Progress Certificate":["","प्रगति प्रमाणपत्र"],"Certificate ke liye pehle apna profile share karo":["First share your profile for the certificate","प्रमाणपत्र के लिए पहले अपना profile साझा कीजिए"],"— upar ⋮ Mera Profile me naam/progress bhar kar share karo, wahi naam aur progress certificate par aayega. Ye suvidha Premium/Pro Plans ke saath hai. Ye DhiTekhne ka self-progress certificate hai, kisi university/company ki degree nahi — nakli certificate hum nahi banate.":["— fill your name/progress in ⋮ My Profile above and share; that name and progress will appear on the certificate. This feature comes with Premium/Pro Plans. This is DhiTekhne's self-progress certificate, not a university/company degree — we do not make fake certificates.","— ऊपर ⋮ मेरा Profile में नाम/प्रगति भरकर साझा कीजिए, वही नाम और प्रगति प्रमाणपत्र पर आएगी। यह सुविधा Premium/Pro योजनाओं के साथ है। यह DhiTekhne का स्व-प्रगति प्रमाणपत्र है, किसी विश्वविद्यालय/कंपनी की degree नहीं — नकली प्रमाणपत्र हम नहीं बनाते।"],"Mera Profile kholo":["Open My Profile","मेरा Profile खोलिए"],"Your name":["","आपका नाम"],"Certificate par chhapne wala naam":["The name to print on the certificate","प्रमाणपत्र पर छपने वाला नाम"],"Generate certificate":["","प्रमाणपत्र बनाएँ"],"Print / save as PDF":["","छापें / PDF सहेजें"],"Offline Pack":["","Offline Pack"],"DSA progress + week plan + career pathway ek file me — bina internet ke bhi kaam aayega, dusre device par import bhi hoga.":["DSA progress + week plan + career pathway in one file — useful without internet, and importable on another device.","DSA प्रगति + सप्ताह plan + करियर मार्ग एक फ़ाइल में — बिना internet के भी काम आएगा, दूसरे उपकरण पर import भी होगा।"],"Download offline pack (JSON)":["","Offline pack download करें (JSON)"],"Pro: Deep Playbook + Evaluation Checklist":["","Pro: गहरी Playbook + मूल्यांकन Checklist"],"Field Lab problem chuno — gehra playbook aur advanced evaluation checklist milti hai, download ke saath.":["Choose a Field Lab problem — you get a deep playbook and an advanced evaluation checklist, with download.","Field Lab समस्या चुनिए — गहरी playbook और advanced मूल्यांकन checklist मिलती है, download के साथ।"],"Field Lab problem":["","Field Lab समस्या"],"Build deep playbook":["","गहरी playbook बनाएँ"],"Download checklist (.md)":["","Checklist download करें (.md)"],"Madad chahiye? Hum yahin hain.":["Need help? We are right here.","मदद चाहिए? हम यहीं हैं।"],"Koi galti mile, kuch samajh na aaye, ya sujhaav ho — neeche likho, seedha hamare email par jayega. GitHub kholne ki koi zaroorat nahi.":["If you find a mistake, do not understand something, or have a suggestion — write below and it will go straight to our email. No need to open GitHub.","कोई गलती मिले, कुछ समझ न आए, या सुझाव हो — नीचे लिखिए, सीधा हमारे email पर जाएगा। GitHub खोलने की कोई ज़रूरत नहीं।"],"Aam sawaal":["Common questions","आम सवाल"],"Sign in kaise karu?":["How do I sign in?","साइन इन कैसे करूँ?"],"Website par upar Sign in se naya account banao ya purane ID-password/Google se login karo. Bina account bhi free tools chalte hain.":["On the website, create a new account from Sign in at the top, or log in with your old ID-password/Google. Free tools work without an account too.","Website पर ऊपर साइन इन से नया खाता बनाइए या पुराने ID-password/Google से login कीजिए। बिना खाते भी मुफ़्त साधन चलते हैं।"],"Plans section me sign in karke UPI transaction ID jama karo — provisional access account par turant shuru, poora mahina jaanch ke baad usi account par. Core learning hamesha free hai.":["In the Plans section, sign in and submit your UPI transaction ID — provisional access starts on your account immediately, the full month after checking on the same account. Core learning is always free.","योजना अनुभाग में साइन इन करके UPI transaction ID जमा कीजिए — अस्थायी पहुँच खाते पर तुरंत शुरू, पूरा महीना जाँच के बाद उसी खाते पर। मुख्य सीख हमेशा मुफ़्त है।"],"Premium kaise milega?":["How do I get Premium?","Premium कैसे मिलेगा?"],"Internet check karo. Internet na ho to Wanda offline gyaan se jawab deti hai; online AI busy ho to thodi der baad phir poochho.":["Check your internet. Without internet, Wanda answers from offline knowledge; if online AI is busy, ask again after a little while.","Internet जाँचिए। Internet न हो तो Wanda offline ज्ञान से जवाब देती है; online AI व्यस्त हो तो थोड़ी देर बाद फिर पूछिए।"],"Wanda jawab nahi de rahi?":["Wanda is not answering?","Wanda जवाब नहीं दे रही?"],"Contact Us:":["","संपर्क करें:"],"Kis baare me hai?":["What is it about?","किस बारे में है?"],"Feedback / sujhaav":["Feedback / suggestion","प्रतिक्रिया / सुझाव"],"Complain / galti":["Complaint / mistake","शिकायत / गलती"],"Madad chahiye":["Need help","मदद चाहिए"],"Premium / payment":["Premium / payment","Premium / भुगतान"],"Tumhara naam (chaaho to)":["Your name (if you wish)","आपका नाम (चाहें तो)"],"Naam":["Name","नाम"],"Apni baat likho":["Write your message","अपनी बात लिखिए"],"Kya hua, kahan hua — saral shabdon me likho":["What happened, where it happened — write in simple words","क्या हुआ, कहाँ हुआ — सरल शब्दों में लिखिए"],"Email se bhejo":["Send by email","Email से भेजिए"],"Section slides":["","अनुभाग slides"],"← Peeche":["← Back","← पीछे"],"Aage →":["Next →","आगे →"],"Close sign-in panel":["","साइन-इन panel बंद करें"],"Sign in / Registration":["Sign in / Registration","साइन इन / पंजीकरण"],"Account website aur app dono me chalega, progress account se judega. Password kabhi log nahi hota.":["The account will work on both website and app, and progress will link to the account. Passwords are never logged.","खाता website और app दोनों में चलेगा, प्रगति खाते से जुड़ेगी। Password कभी log नहीं होता।"],"Naya account banao ya purane ID-password se login karo.":["Create a new account or log in with your old ID-password.","नया खाता बनाइए या पुराने ID-password से login कीजिए।"],"Login ya register":["Log in or register","Login या पंजीकरण"],"Login":["","Login"],"Register (naya account)":["Register (new account)","पंजीकरण (नया खाता)"],"Tumhara naam":["Your name","आपका नाम"],"Unique username (Insta ki tarah, sabka alag)":["Unique username (like Insta, different for everyone)","अद्वितीय username (Insta की तरह, सबका अलग)"],"jaise rahul_learns":["for example rahul_learns","जैसे rahul_learns"],"3-20 akshar: chhote English akshar, number, underscore. Liya hua username doosra nahi le sakta.":["3-20 characters: small English letters, numbers, underscore. A taken username cannot be taken by another.","3-20 अक्षर: छोटे English अक्षर, number, underscore। लिया हुआ username दूसरा नहीं ले सकता।"],"Email":["","Email"],"Password":["","Password"],"Kam se kam 6 akshar":["At least 6 characters","कम से कम 6 अक्षर"],"Login karo":["Log in","Login कीजिए"],"Logout":["","Logout"],"ya":["or","या"],"Google se sign in":["Sign in with Google","Google से साइन इन"],"Popup band ho gaya? Google page par jaakar sign in karo →":["Popup closed? Go to the Google page and sign in →","Popup बंद हो गया? Google पेज पर जाकर साइन इन कीजिए →"],"Bot protection: login aur register dono par \"I am not a robot\" tick + sum jaanch, galat koshish par rukawat, aur Firebase rules ki suraksha (App Check abhi enforced nahi hai). Terms aur Privacy footer me hain. Bina account bhi free tools chalte hain.":["Bot protection: an \"I am not a robot\" tick + sum check on both login and register, a block on wrong attempts, and Firebase rules (App Check is not enforced yet). Terms and Privacy are in the footer. Free tools work without an account too.","Bot सुरक्षा: login और पंजीकरण दोनों पर \"I am not a robot\" tick + जोड़ जाँच, ग़लत कोशिश पर रोक, और Firebase App Check की असली सुरक्षा। शर्तें और गोपनीयता footer में हैं। बिना खाते भी मुफ़्त साधन चलते हैं।"],"Continue without account":["","बिना खाते जारी रखें"],"Export DSA progress (JSON)":["","DSA प्रगति निर्यात करें (JSON)"],"Import DSA progress (JSON)":["","DSA प्रगति आयात करें (JSON)"],"Close profile":["","Profile बंद करें"],"Mera Profile":["My Profile","मेरा Profile"],"Naukri/LinkedIn jaisa professional card. Jo bharoge wahi share hoga — email, password ya AI sawal kabhi share me nahi jata. Bina tumhare dabaye kuch share nahi hota.":["A professional card like Naukri/LinkedIn. Whatever you fill will be shared — email, password or AI questions never go in sharing. Nothing is shared without you pressing.","Naukri/LinkedIn जैसा professional कार्ड। जो भरेंगे वही साझा होगा — email, password या AI सवाल कभी साझा में नहीं जाता। बिना आपके दबाए कुछ साझा नहीं होता।"],"Certificate ke liye profile share karein:":["Share your profile for the certificate:","प्रमाणपत्र के लिए profile साझा करें:"],"Plans me Premium/Pro lene ke baad certificate par yahi naam aur tumhari progress aayegi. Certificate self-progress ka saboot hai, degree nahi.":["After taking Premium/Pro in Plans, this name and your progress will appear on the certificate. The certificate is proof of self-progress, not a degree.","योजनाओं में Premium/Pro लेने के बाद प्रमाणपत्र पर यही नाम और आपकी प्रगति आएगी। प्रमाणपत्र स्व-प्रगति का सबूत है, degree नहीं।"],"jaise Data Science Student":["for example Data Science Student","जैसे Data Science Student"],"Skills (comma se alag)":["Skills (separated by commas)","Skills (comma से अलग)"],"Career lakshya":["Career goal","करियर लक्ष्य"],"jaise Data Engineer banna hai":["for example, to become a Data Engineer","जैसे Data Engineer बनना है"],"Apna sabse achha project":["Your best project","आपका सबसे अच्छा प्रोजेक्ट"],"Meri History":["My History","मेरी History"],"Is browser ki activity — DSA progress, plan aur profile. AI sawal ka text history me nahi rakha jata. App me poori history samay ke saath milti hai.":["This browser's activity — DSA progress, plan and profile. AI question text is not kept in history. In the app, full history comes with time.","इस ब्राउज़र की गतिविधि — DSA प्रगति, plan और profile। AI सवाल का text history में नहीं रखा जाता। App में पूरी history समय के साथ मिलती है।"],"Profile share karo":["Share profile","Profile साझा कीजिए"],"Copy karo":["Copy","कॉपी कीजिए"],"Ask Wanda":["","Wanda से पूछिए"],"Wanda, DhiTekhne AI helper":["","Wanda, DhiTekhne AI सहायक"],"DhiTekhne AI helper · on-device knowledge + free online AI":["","DhiTekhne AI सहायक · उपकरण-पर ज्ञान + मुफ़्त online AI"],"Close Wanda":["","Wanda बंद करें"],"Wanda views":["","Wanda दृश्य"],"Chat":["","चैट"],"Competitors":["","प्रतिस्पर्धी"],"Suggested questions":["","सुझाए गए सवाल"],"Ask Wanda a question":["","Wanda से सवाल पूछिए"],"Ask Wanda about fields, DSA, paths…":["","Wanda से क्षेत्र, DSA, रास्तों के बारे में पूछिए…"],"Send":["","भेजिए"],"Online AI provider":["","Online AI provider"],"Free keyless (best effort)":["","मुफ़्त बिना-key (यथासंभव)"],"Google Gemini — your free API key":["","Google Gemini — आपकी मुफ़्त API key"],"Groq — your free API key":["","Groq — आपकी मुफ़्त API key"],"OpenRouter — your free API key":["","OpenRouter — आपकी मुफ़्त API key"],"Paste your key (stored only in this browser)":["","अपनी key चिपकाइए (सिर्फ़ इसी ब्राउज़र में सहेजी जाती है)"],"Save key":["","Key सहेजिए"],"Remove key":["","Key हटाइए"],"Free keyless mode tries open community AI endpoints (Pollinations, then the AI Horde volunteer network) and can be busy or slow. For instant, reliable answers, paste a free key from Google AI Studio, Groq or OpenRouter — it stays in this browser and is sent only to that provider. Wanda always answers DhiTekhne questions from her built-in knowledge, even offline.":["","मुफ़्त बिना-key mode खुले समुदाय AI endpoints (Pollinations, फिर AI Horde volunteer network) आज़माता है और व्यस्त या धीमा हो सकता है। तुरंत, भरोसेमंद जवाबों के लिए Google AI Studio, Groq या OpenRouter से मुफ़्त key चिपकाइए — यह इसी ब्राउज़र में रहती है और सिर्फ़ उसी provider को भेजी जाती है। Wanda DhiTekhne सवालों के जवाब हमेशा अपने अंतर्निहित ज्ञान से देती है, offline भी।"],"Online AI se normal chat":["Chat normally with online AI","Online AI से सामान्य बातचीत"],"Wanda ki awaaz":["Wanda's voice","Wanda की आवाज़"],"AI settings":["","AI सेटिंग"],"Clear chat":["","चैट साफ़ करें"],"For curious builders finding their next direction. Start small. Build something real.":["","अपनी अगली दिशा खोज रहे जिज्ञासु निर्माताओं के लिए। छोटा शुरू कीजिए। कुछ असली बनाइए।"],"Project links":["","प्रोजेक्ट लिंक"],"GitHub repository ↗":["","GitHub repository ↗"],"Android app (APK) ↗":["","Android app (APK) ↗"],"DhiTekhne Proprietary License ↗":["","DhiTekhne Proprietary License ↗"],"📈 Topic-wise analytics graph":["📈 Topic-wise analytics graph","📈 विषय-वार analytics graph"],"Tumhara topic-wise column graph Plans ke Premium/Pro tools me hai — wahi tumhare asal solved aankdo se banta hai, nakli number kabhi nahi. Practice yahan free hai aur tumhara solved count upar dikh raha hai.":["Your topic-wise column graph is in the Premium/Pro tools under Plans — it is built from your real solved counts, never fake numbers. Practice here is free and your solved count is shown above.","आपका विषय-वार column graph Plans के Premium/Pro साधनों में है — वही आपके असल solved आंकड़ों से बनता है, नकली संख्या कभी नहीं। Practice यहाँ मुफ़्त है और आपका solved count ऊपर दिख रहा है।"],"Plans me analytics dekho →":["See analytics in Plans →","Plans में analytics देखिए →"],"Privacy & Terms (short version)":["","गोपनीयता और शर्तें (संक्षिप्त रूप)"],"Wanda / AI:":["","Wanda / AI:"],"Your data stays local on the web:":["","आपका डेटा web पर स्थानीय रहता है:"],"jab tum Wanda se sawaal poochhte ho aur online AI on hai, tumhara likha text jawab ke liye third-party AI provider (jaise Pollinations, AI Horde, ya tumhari apni key wala Gemini/Groq/OpenRouter) ko ja sakta hai — isliye password, OTP ya private jaankari Wanda ko mat likho. Online AI band karke sirf built-in knowledge bhi use kar sakte ho.":["when you ask Wanda a question and online AI is on, your written text may go to a third-party AI provider (such as Pollinations, AI Horde, or Gemini/Groq/OpenRouter with your own key) for the answer — so do not write passwords, OTPs or private information to Wanda. You can also turn online AI off and use only built-in knowledge.","जब आप Wanda से सवाल पूछते हैं और online AI चालू है, आपका लिखा text जवाब के लिए तीसरे पक्ष के AI provider (जैसे Pollinations, AI Horde, या आपकी अपनी key वाला Gemini/Groq/OpenRouter) को जा सकता है — इसलिए password, OTP या निजी जानकारी Wanda को मत लिखिए। Online AI बंद करके सिर्फ़ अंतर्निहित ज्ञान भी इस्तेमाल कर सकते हैं।"],"No job guarantee:":["","नौकरी की गारंटी नहीं:"],"Feedback ya galti mile to":["If you find feedback or a mistake,","प्रतिक्रिया या गलती मिले तो"],"par email karo — hum wahi dekh kar sudhaar karte hain.":["email us — we look there and make improvements.","पर email कीजिए — हम वहीं देखकर सुधार करते हैं।"],"se likho ya":["write from","से लिखिए या"],". This web edition is self-contained and keeps your DSA progress in this browser only.":[". This web edition is self-contained and keeps your DSA progress in this browser only.","। यह web संस्करण आत्मनिर्भर है और आपकी DSA प्रगति सिर्फ़ इसी ब्राउज़र में रखता है।"],"© 2026 Krish Raj Shukla · DhiTekhne Proprietary License — All Rights Reserved ·":["","© 2026 Krish Raj Shukla · DhiTekhne Proprietary License — सर्वाधिकार सुरक्षित ·"],"Computer science":["","कंप्यूटर विज्ञान"],"Electrical":["","विद्युत"],"Mechanical":["","यांत्रिक"],"Civil & infrastructure":["","Civil और बुनियादी ढाँचा"],"Keep a service fair during a traffic spike":["","Traffic उछाल के दौरान service को निष्पक्ष रखें"],"A small booking service gets a sudden burst of requests. Some customers are retrying again and again while others cannot get through.":["","एक छोटी booking service को अचानक अनुरोधों की बाढ़ आती है। कुछ ग्राहक बार-बार कोशिश कर रहे हैं जबकि दूसरे पहुँच नहीं पा रहे।"],"Starter":["","शुरुआती"],"Reliability · systems thinking":["","भरोसा · system सोच"],"Ek programming language ke basics, HTTP request/response ka idea, aur queue (FIFO) ki samajh.":["The basics of one programming language, the idea of HTTP request/response, and understanding of queues (FIFO).","एक programming भाषा की मूल बातें, HTTP request/response का विचार, और queue (FIFO) की समझ।"],"HTTP Archive — asal web traffic ke public aankde":["HTTP Archive — public figures of real web traffic","HTTP Archive — असली web traffic के सार्वजनिक आँकड़े"],"Khud ke synthetic request logs banao (sabse safe shuruaat)":["Make your own synthetic request logs (the safest start)","खुद के synthetic request logs बनाइए (सबसे सुरक्षित शुरुआत)"],"Python ya Node.js, ek chhota load-test script (khud likha hua), spreadsheet ya matplotlib graph ke liye.":["Python or Node.js, a small load-test script (written yourself), a spreadsheet or matplotlib for graphs.","Python या Node.js, एक छोटा load-test script (खुद लिखा हुआ), spreadsheet या matplotlib graph के लिए।"],"Ek chhota simulation/demo jo spike ke dauraan queue, rate limit aur retry policy ka asar graph me dikhaye, saath me 1-page note: kya measure kiya, kya seekha.":["A small simulation/demo that shows the effect of queue, rate limit and retry policy during a spike in a graph, with a 1-page note: what was measured, what was learned.","एक छोटा simulation/demo जो उछाल के दौरान queue, rate limit और retry नीति का असर graph में दिखाए, साथ में 1-पेज note: क्या नापा, क्या सीखा।"],"Kya spike ke baad system bina manual restart ke recover hua? Kya kuch users ko lagataar bhool-bhulaiya (starvation) mili? Retry se load badha ya ghata — aankdo se dikhao, daave se nahi.":["Did the system recover after the spike without a manual restart? Did some users face continuous starvation? Did retry increase or decrease the load — show with figures, not claims.","क्या उछाल के बाद system बिना manual restart के ठीक हुआ? क्या कुछ उपयोगकर्ताओं को लगातार भूख (starvation) मिली? Retry से load बढ़ा या घटा — आँकड़ों से दिखाइए, दावे से नहीं।"],"Measure the request rate and identify the bottleneck before changing code.":["","कोड बदलने से पहले अनुरोध दर नापिए और अड़चन पहचानिए।"],"Compare a queue, a rate limit and a retry policy; make overload visible instead of hiding it.":["","Queue, rate limit और retry नीति की तुलना कीजिए; overload को छिपाने के बजाय दिखाइए।"],"Test burst traffic and confirm that requests recover cleanly after the spike.":["","Burst traffic आज़माइए और पक्का कीजिए कि उछाल के बाद अनुरोध साफ़ ठीक होते हैं।"],"Open source":["","Open source"],"Spot a motor fault before a shutdown":["","बंद होने से पहले motor ख़राबी पकड़िए"],"A factory has vibration and temperature readings from healthy machines, plus a few labelled maintenance events. The goal is an early, explainable warning.":["","एक factory में स्वस्थ मशीनों के vibration और तापमान readings हैं, साथ में कुछ labelled maintenance घटनाएँ। लक्ष्य है जल्दी, समझाई जा सकने वाली चेतावनी।"],"Intermediate":["","मध्यम"],"Signals · machine learning · safety":["","संकेत · machine learning · सुरक्षा"],"Python basics, mean/standard deviation, aur train/test split ka matlab.":["Python basics, mean/standard deviation, and the meaning of train/test split.","Python मूल बातें, mean/standard deviation, और train/test split का मतलब।"],"NASA Prognostics Data Repository (public)":["","NASA Prognostics Data Repository (सार्वजनिक)"],"UCI AI4I 2020 Predictive Maintenance dataset (public)":["","UCI AI4I 2020 Predictive Maintenance dataset (सार्वजनिक)"],"Python, pandas, scikit-learn, Jupyter notebook ya Google Colab (free).":["","Python, pandas, scikit-learn, Jupyter notebook या Google Colab (मुफ़्त)।"],"Ek notebook: data ki safai, simple threshold baseline, ek ML model, aur precision/recall ki tulna — saath me model ki seemaon (limitations) ki saaf list.":["A notebook: data cleaning, a simple threshold baseline, one ML model, and a precision/recall comparison — with a clear list of the model's limitations.","एक notebook: डेटा की सफ़ाई, सरल threshold baseline, एक ML मॉडल, और precision/recall की तुलना — साथ में मॉडल की सीमाओं की साफ़ सूची।"],"Baseline se behtar hai kya? False alarm kitne hain — factory me har jhootha alarm samay khaata hai. Data leakage to nahi (future ki jaankari feature me)?":["Is it better than the baseline? How many false alarms are there — in a factory every false alarm eats time. Is there data leakage (future information in features)?","Baseline से बेहतर है क्या? झूठे alarm कितने हैं — factory में हर झूठा alarm समय खाता है। Data leakage तो नहीं (भविष्य की जानकारी feature में)?"],"Plot sensor windows and check for missing values, drift and label leakage.":["","Sensor windows plot कीजिए और गुम मान, drift और label leakage जाँचिए।"],"Build a simple threshold or logistic-regression baseline before trying a larger model.":["","बड़ा मॉडल आज़माने से पहले सरल threshold या logistic-regression baseline बनाइए।"],"Compare precision and recall at realistic alert rates; document what the model cannot know.":["","वास्तविक alert दरों पर precision और recall की तुलना कीजिए; लिखिए कि मॉडल क्या नहीं जान सकता।"],"Course":["","पाठ्यक्रम"],"Reference":["","संदर्भ"],"Catch a battery pack drifting out of its safe range":["","सुरक्षित सीमा से बाहर जाती battery pack पकड़िए"],"A battery monitor sees voltage and temperature changes as a device works. A missed thermal warning can shorten pack life or create a safety risk.":["","Battery monitor उपकरण के काम करते समय voltage और तापमान बदलाव देखता है। छूटी हुई ताप चेतावनी pack की आयु घटा सकती है या सुरक्षा जोखिम बना सकती है।"],"Embedded systems · testing · safety":["","Embedded systems · testing · सुरक्षा"],"Voltage, current, temperature ki basic samajh; sensor reading me noise ka idea. Hardware chhune se pehle simulation.":["Basic understanding of voltage, current, temperature; the idea of noise in sensor readings. Simulation before touching hardware.","Voltage, current, तापमान की मूल समझ; sensor reading में noise का विचार। Hardware छूने से पहले simulation।"],"Battery Archive — public battery test data":["Battery Archive — public battery test data","Battery Archive — सार्वजनिक battery परीक्षण डेटा"],"NASA Battery Dataset (public repository)":["NASA Battery Dataset (public repository)","NASA Battery Dataset (सार्वजनिक repository)"],"Python simulation pehle; baad me Arduino + temperature sensor (sirf surakshit, chhoti battery par, bado ki dekh-rekh me).":["Python simulation first; later Arduino + temperature sensor (only on a safe, small battery, under elders' supervision).","Python simulation पहले; बाद में Arduino + तापमान sensor (सिर्फ़ सुरक्षित, छोटी battery पर, बड़ों की देखरेख में)।"],"Safe-range ke niyam, noisy reading par alert rule, aur simulated normal/boundary/fault test ke result ki table.":["Safe-range rules, an alert rule on noisy readings, and a table of simulated normal/boundary/fault test results.","सुरक्षित-सीमा नियम, noisy reading पर alert नियम, और simulated सामान्य/सीमा/ख़राबी परीक्षण परिणामों की तालिका।"],"Sensor fail ho jaye to system kya karega — chup rahega ya surakshit alert dega? Galat alarm aur chooka hua alarm, dono gine gaye kya? Asli battery pack par bina suraksha jaankari ke prayog kabhi nahi.":["If the sensor fails, what will the system do — stay silent or give a safe alert? Were both wrong alarms and missed alarms counted? Never experiment on a real battery pack without safety knowledge.","Sensor fail हो जाए तो system क्या करेगा — चुप रहेगा या सुरक्षित alert देगा? ग़लत alarm और छूटा हुआ alarm, दोनों गिने गए क्या? असली battery pack पर बिना सुरक्षा जानकारी के प्रयोग कभी नहीं।"],"Write down the safe operating limits and the sensors needed to observe them.":["","सुरक्षित संचालन सीमाएँ और उन्हें देखने के लिए ज़रूरी sensor लिखिए।"],"Design a sampling and alert rule that accounts for noisy measurements and sensor failure.":["","Noisy माप और sensor विफलता को ध्यान में रखकर sampling और alert नियम बनाइए।"],"Test normal, boundary and fault conditions with simulated inputs before connecting hardware.":["","Hardware जोड़ने से पहले simulated inputs से सामान्य, सीमा और ख़राबी स्थितियाँ आज़माइए।"],"Find the source of a fan that suddenly vibrates":["","अचानक कंपन करने वाले fan का स्रोत खोजिए"],"After a bearing replacement, a ventilation fan is louder and draws more power. The team needs a safe, repeatable way to diagnose the change.":["","Bearing बदलने के बाद, ventilation fan ज़्यादा शोर करता है और ज़्यादा बिजली लेता है। Team को बदलाव की सुरक्षित, दोहराई जा सकने वाली जाँच चाहिए।"],"Measurement · design · maintenance":["","माप · design · रखरखाव"],"Speed (RPM), vibration aur power ka basic sambandh; ek samay par ek cheez badalne (controlled change) ki soch.":["The basic relation of speed (RPM), vibration and power; the idea of changing one thing at a time (controlled change).","गति (RPM), vibration और power का मूल संबंध; एक समय पर एक चीज़ बदलने (controlled change) की सोच।"],"Case Western Reserve University Bearing Data Center (public)":["Case Western Reserve University Bearing Data Center (public)","Case Western Reserve University Bearing Data Center (सार्वजनिक)"],"Spreadsheet, phone ka accelerometer app (sirf andaza ke liye), aur surakshit doori se observation — chalte fan ke paas haath kabhi nahi.":["A spreadsheet, a phone accelerometer app (only for estimation), and observation from a safe distance — never a hand near a running fan.","Spreadsheet, फ़ोन का accelerometer app (सिर्फ़ अंदाज़े के लिए), और सुरक्षित दूरी से अवलोकन — चलते fan के पास हाथ कभी नहीं।"],"Ek diagnosis note: kya measure kiya, kaunsi wajah (imbalance/alignment/bearing) sabse zyada sambhav lagi, aur saboot kya hai.":["A diagnosis note: what was measured, which cause (imbalance/alignment/bearing) seemed most likely, and what the evidence is.","एक diagnosis note: क्या नापा, कौनसी वजह (imbalance/alignment/bearing) सबसे ज़्यादा संभावित लगी, और सबूत क्या है।"],"Kya tumne ek samay par ek hi cheez badli? Measurement dohraane par wahi result aaya? Maintenance threshold kis aadhar par rakha — andaze par ya baseline par?":["Did you change only one thing at a time? Did repeating the measurement give the same result? On what basis was the maintenance threshold set — guesswork or baseline?","क्या आपने एक समय पर एक ही चीज़ बदली? माप दोहराने पर वही परिणाम आया? रखरखाव सीमा किस आधार पर रखी — अंदाज़े पर या baseline पर?"],"Record operating speed, vibration, sound and power under the same conditions.":["","एक जैसी स्थितियों में संचालन गति, vibration, आवाज़ और power दर्ज कीजिए।"],"Separate likely imbalance, alignment and bearing causes with one controlled change at a time.":["","एक समय पर एक नियंत्रित बदलाव से संभावित imbalance, alignment और bearing वजहें अलग कीजिए।"],"Compare the measured result with the service baseline and set a clear maintenance threshold.":["","नापे परिणाम की service baseline से तुलना कीजिए और स्पष्ट रखरखाव सीमा रखिए।"],"Reduce flooding after a street is repaved":["","सड़क फिर बनने के बाद बाढ़ घटाइए"],"Residents report water pooling after a road upgrade. You need to understand how slope, runoff and drain capacity interact before proposing a fix.":["","सड़क सुधार के बाद निवासी पानी भरने की शिकायत करते हैं। हल सुझाने से पहले समझना होगा कि ढलान, runoff और drain क्षमता कैसे जुड़ते हैं।"],"Stretch":["","विस्तार"],"Public infrastructure · data · resilience":["","सार्वजनिक बुनियादी ढाँचा · डेटा · लचीलापन"],"Slope, runoff aur drain capacity ka basic idea; map padhna.":["The basic idea of slope, runoff and drain capacity; reading a map.","ढलान, runoff और drain क्षमता का मूल विचार; नक्शा पढ़ना।"],"OpenStreetMap — khula map data":["OpenStreetMap — open map data","OpenStreetMap — खुला नक्शा डेटा"],"data.gov.in — Bharat sarkar ka open data portal":["data.gov.in — the Government of India's open data portal","data.gov.in — भारत सरकार का open data पोर्टल"],"OpenStreetMap, spreadsheet me runoff ka hisaab, maidan me jaakar (surakshit jagah se) paani bharne wale sthanon ki photo/note.":["OpenStreetMap, runoff calculation in a spreadsheet, and going to the field (from a safe place) for photos/notes of water-pooling spots.","OpenStreetMap, spreadsheet में runoff का हिसाब, मैदान में जाकर (सुरक्षित जगह से) पानी भरने वाले स्थानों की photo/note।"],"Ek map + hisaab: paani kahan bharta hai, kitni baarish me kitna runoff, aur 2-3 vikalp (safai, drain, permeable surface) laagat aur suraksha ke saath.":["A map + calculation: where water pools, how much runoff in how much rain, and 2-3 options (cleaning, drain, permeable surface) with cost and safety.","एक नक्शा + हिसाब: पानी कहाँ भरता है, कितनी बारिश में कितना runoff, और 2-3 विकल्प (सफ़ाई, drain, permeable surface) लागत और सुरक्षा के साथ।"],"Ek se zyada baarish scenario test kiye? Sabse badi uncertainty (anjaan cheez) saaf likhi? Vikalp ki poori umar ki laagat (lifecycle cost) sochi, sirf pehle din ki nahi?":["Did you test more than one rain scenario? Did you clearly write the biggest uncertainty? Did you think of the option's full-life cost (lifecycle cost), not just the first day's?","एक से ज़्यादा बारिश परिदृश्य आज़माए? सबसे बड़ी अनिश्चितता साफ़ लिखी? विकल्प की पूरी उम्र की लागत (lifecycle cost) सोची, सिर्फ़ पहले दिन की नहीं?"],"Map the low points, catchments and existing drains; check rainfall assumptions and field observations.":["","नीचे स्थान, जलग्रहण और मौजूद drain का नक्शा बनाइए; बारिश की धारणाएँ और मैदानी अवलोकन जाँचिए।"],"Estimate runoff under more than one storm scenario and identify the biggest uncertainty.":["","एक से ज़्यादा तूफ़ान परिदृश्य में runoff का अनुमान लगाइए और सबसे बड़ी अनिश्चितता पहचानिए।"],"Compare maintenance, drainage and permeable-surface options with safety and lifecycle cost in mind.":["","सुरक्षा और lifecycle लागत ध्यान में रखकर रखरखाव, drainage और permeable-surface विकल्पों की तुलना कीजिए।"],"FHWA hydraulics resources":["","FHWA hydraulics संसाधन"],"OpenStreetMap data tools":["","OpenStreetMap डेटा साधन"],"All":["","सब"],"Data Science":["","डेटा विज्ञान"],"Official guide":["","आधिकारिक मार्गदर्शिका"],"A hands-on introduction to Python syntax, data structures, modules, and errors.":["","Python syntax, data structures, modules और errors का व्यावहारिक परिचय।"],"Python beginner course videos":["","Python शुरुआती पाठ्यक्रम वीडियो"],"Video search":["","वीडियो खोज"],"Choose a recent beginner lesson or full course at your own pace.":["","अपनी गति से हाल का शुरुआती पाठ या पूरा पाठ्यक्रम चुनिए।"],"Python exercises":["","Python अभ्यास"],"Short coding challenges for building fluency with core concepts.":["","मुख्य अवधारणाओं में सहजता के लिए छोटे कोडिंग चुनौती।"],"The language guide from MDN, from first steps through asynchronous code.":["","MDN की भाषा मार्गदर्शिका, पहले कदम से asynchronous कोड तक।"],"JavaScript beginner course videos":["","JavaScript शुरुआती पाठ्यक्रम वीडियो"],"Browse project-led JavaScript lessons and pick a course that fits your level.":["","प्रोजेक्ट-आधारित JavaScript पाठ देखिए और अपने स्तर का पाठ्यक्रम चुनिए।"],"JavaScript exercises":["","JavaScript अभ्यास"],"Practice language fundamentals with browser-based challenges.":["","ब्राउज़र-आधारित चुनौतियों से भाषा की नींव का अभ्यास कीजिए।"],"Learn Java":["","Java सीखिए"],"Structured learning material from the Java developer community.":["","Java developer समुदाय से व्यवस्थित सीख सामग्री।"],"Java beginner course videos":["","Java शुरुआती पाठ्यक्रम वीडियो"],"Find beginner-friendly Java courses and guided coding examples.":["","शुरुआती-अनुकूल Java पाठ्यक्रम और मार्गदर्शित कोडिंग उदाहरण खोजिए।"],"Java practice":["","Java अभ्यास"],"Solve programming exercises and check your understanding.":["","Programming अभ्यास हल कीजिए और अपनी समझ जाँचिए।"],"Learn C++":["","C++ सीखिए"],"A clear, comprehensive tutorial covering modern C++ step by step.":["","आधुनिक C++ को कदम-दर-कदम समझाने वाला स्पष्ट, व्यापक tutorial।"],"C++ beginner course videos":["","C++ शुरुआती पाठ्यक्रम वीडियो"],"Browse full courses and focused explanations for C++ fundamentals.":["","C++ नींव के पूरे पाठ्यक्रम और केंद्रित व्याख्याएँ देखिए।"],"C++ practice":["","C++ अभ्यास"],"Build comfort with algorithms and language syntax through exercises.":["","अभ्यासों से algorithms और भाषा syntax में सहजता बनाइए।"],"HTML and CSS learning paths":["","HTML और CSS सीखने के रास्ते"],"MDN learning modules for accessible, semantic web pages and styling.":["","सुलभ, semantic web पेज और styling के लिए MDN सीख modules।"],"Build a web page with video lessons":["","वीडियो पाठों से web पेज बनाइए"],"Find project-based beginner videos and follow along in your editor.":["","प्रोजेक्ट-आधारित शुरुआती वीडियो खोजिए और अपने editor में साथ चलिए।"],"Frontend Mentor challenges":["","Frontend Mentor चुनौतियाँ"],"Practice turning real interface designs into responsive pages.":["","असली interface design को responsive पेज में बदलने का अभ्यास कीजिए।"],"Vibe Coding step 1: sahi prompt likho":["Vibe Coding step 1: write the right prompt","Vibe Coding चरण 1: सही prompt लिखिए"],"DhiTekhne guide":["DhiTekhne guide","DhiTekhne मार्गदर्शिका"],"Goal, context, file, expected output aur test saaf likho. Chhota kaam do, ek saath poora app mat maango. Prompt jitna saaf, jawab utna kaam ka.":["Write the goal, context, file, expected output and test clearly. Give a small task, do not ask for the whole app at once. The clearer the prompt, the more useful the answer.","लक्ष्य, संदर्भ, फ़ाइल, अपेक्षित output और test साफ़ लिखिए। छोटा काम दीजिए, एक साथ पूरा app मत माँगिए। Prompt जितना साफ़, जवाब उतना काम का।"],"Vibe Coding step 2: code jaancho, andha copy nahi":["Vibe Coding step 2: check the code, no blind copying","Vibe Coding चरण 2: कोड जाँचिए, अंधी कॉपी नहीं"],"AI ka code padho, samjho, security aur galti jaancho. Password/API key kabhi prompt me mat do. Samajh na aaye to AI se line-by-line samjhao.":["Read AI's code, understand it, check security and mistakes. Never give a password/API key in a prompt. If you do not understand, get AI to explain line by line.","AI का कोड पढ़िए, समझिए, सुरक्षा और गलती जाँचिए। Password/API key कभी prompt में मत दीजिए। समझ न आए तो AI से पंक्ति-दर-पंक्ति समझवाइए।"],"Vibe Coding step 3: test aur galti sudharo":["Vibe Coding step 3: test and fix mistakes","Vibe Coding चरण 3: test और गलती सुधारिए"],"Code chalao, error padho, chhota test banao. Error ka poora message AI ko do, phir fix jaanch kar lagao. Git me chhote commit rakho taaki galti wapas ho sake.":["Run the code, read the error, make a small test. Give AI the full error message, then check the fix before applying. Keep small commits in Git so a mistake can be undone.","कोड चलाइए, error पढ़िए, छोटा test बनाइए। Error का पूरा संदेश AI को दीजिए, फिर fix जाँचकर लगाइए। Git में छोटे commit रखिए ताकि गलती वापस हो सके।"],"Vibe Coding step 4: advanced banna":["Vibe Coding step 4: becoming advanced","Vibe Coding चरण 4: advanced बनना"],"AI se sirf jawab nahi, design, trade-off aur behtar tareeka poochho. Khud code likhne ki practice bhi rakho — interview me samajh kaam aayegi, copy nahi.":["Ask AI not only for answers, but design, trade-offs and better ways. Keep practising writing code yourself too — in interviews understanding helps, not copying.","AI से सिर्फ़ जवाब नहीं, design, trade-off और बेहतर तरीका पूछिए। खुद कोड लिखने का अभ्यास भी रखिए — interview में समझ काम आएगी, कॉपी नहीं।"],"AI pair programming ka official tareeka, prompt aur suraksha niyam.":["The official way of AI pair programming, prompts and safety rules.","AI pair programming का आधिकारिक तरीका, prompt और सुरक्षा नियम।"],"The Rust Programming Language (official book)":["","The Rust Programming Language (आधिकारिक किताब)"],"Ownership, borrowing, error handling — tez aur surakshit system code ke liye Rust seekho.":["Ownership, borrowing, error handling — learn Rust for fast and safe system code.","Ownership, borrowing, error handling — तेज़ और सुरक्षित system कोड के लिए Rust सीखिए।"],"Rustlings practice":["","Rustlings अभ्यास"],"Chhote Rust exercises karke compiler ki galtiyon se seekho.":["Learn from the compiler's mistakes by doing small Rust exercises.","छोटे Rust अभ्यास करके compiler की गलतियों से सीखिए।"],"Go official Learn":["","Go आधिकारिक Learn"],"Backend, API aur cloud tools ke liye Go — saaf bhasha, tez compile.":["Go for backend, APIs and cloud tools — a clean language, fast compile.","Backend, API और cloud साधनों के लिए Go — साफ़ भाषा, तेज़ compile।"],"Browser me Go ke chhote program chala kar seekho.":["Learn by running small Go programs in the browser.","ब्राउज़र में Go के छोटे program चलाकर सीखिए।"],"Kotlin official documentation":["","Kotlin आधिकारिक दस्तावेज़"],"Android aur backend ke liye Kotlin — null safety, coroutines, Compose ki neev.":["Kotlin for Android and backend — the foundation of null safety, coroutines, Compose.","Android और backend के लिए Kotlin — null safety, coroutines, Compose की नींव।"],"Browser me Kotlin code likho aur chalao, bina setup.":["Write and run Kotlin code in the browser, without setup.","ब्राउज़र में Kotlin कोड लिखिए और चलाइए, बिना setup।"],"TypeScript official handbook":["","TypeScript आधिकारिक handbook"],"JavaScript me type suraksha jodo — bade project me galti pehle pakdo.":["Add type safety to JavaScript — catch mistakes early in big projects.","JavaScript में type सुरक्षा जोड़िए — बड़े प्रोजेक्ट में गलती पहले पकड़िए।"],"Browser me TypeScript likho, type error turant dekho.":["Write TypeScript in the browser, see type errors at once.","ब्राउज़र में TypeScript लिखिए, type error तुरंत देखिए।"],"PostgreSQL official tutorial":["","PostgreSQL आधिकारिक tutorial"],"Join, index, transaction, window function — data kaam ke liye advanced SQL.":["Join, index, transaction, window functions — advanced SQL for data work.","Join, index, transaction, window function — डेटा काम के लिए advanced SQL।"],"SQLBolt practice":["","SQLBolt अभ्यास"],"Chhote sawalon se SQL query likhne ki practice karo.":["Practice writing SQL queries through small questions.","छोटे सवालों से SQL query लिखने का अभ्यास कीजिए।"],"Vibe Coding video lessons":["","Vibe Coding वीडियो पाठ"],"AI ke saath code karne ke video dekho, phir apne code par jaanch karke lagao.":["Watch videos of coding with AI, then check and apply on your own code.","AI के साथ कोड करने के वीडियो देखिए, फिर अपने कोड पर जाँच करके लगाइए।"],"Rust beginner course videos":["","Rust शुरुआती पाठ्यक्रम वीडियो"],"Rust ke project-led video lessons chuno.":["Choose Rust's project-led video lessons.","Rust के प्रोजेक्ट-आधारित वीडियो पाठ चुनिए।"],"Go beginner course videos":["","Go शुरुआती पाठ्यक्रम वीडियो"],"Go backend project video lessons chuno.":["Choose Go backend project video lessons.","Go backend प्रोजेक्ट वीडियो पाठ चुनिए।"],"Kotlin beginner course videos":["","Kotlin शुरुआती पाठ्यक्रम वीडियो"],"Kotlin Android video lessons chuno.":["Choose Kotlin Android video lessons.","Kotlin Android वीडियो पाठ चुनिए।"],"TypeScript beginner course videos":["","TypeScript शुरुआती पाठ्यक्रम वीडियो"],"TypeScript project video lessons chuno.":["Choose TypeScript project video lessons.","TypeScript प्रोजेक्ट वीडियो पाठ चुनिए।"],"SQL advanced video lessons":["","SQL advanced वीडियो पाठ"],"Window function, index aur query tuning ke video dekho.":["Watch videos on window functions, indexes and query tuning.","Window function, index और query tuning के वीडियो देखिए।"],"Machine Learning official guide":["","Machine Learning आधिकारिक मार्गदर्शिका"],"Google ka ML crash course — model, training, evaluation saaf shabdo me.":["Google's ML crash course — model, training, evaluation in clear words.","Google का ML crash course — मॉडल, training, evaluation साफ़ शब्दों में।"],"Machine Learning video lessons":["","Machine Learning वीडियो पाठ"],"ML ke beginner se advanced video lessons chuno.":["Choose ML video lessons from beginner to advanced.","ML के शुरुआती से advanced वीडियो पाठ चुनिए।"],"ML practice notebooks":["","ML अभ्यास notebooks"],"Kaggle par chhote dataset se model banana practice karo.":["Practice building models with small datasets on Kaggle.","Kaggle पर छोटे dataset से मॉडल बनाना अभ्यास कीजिए।"],"Data Science official guide":["","डेटा विज्ञान आधिकारिक मार्गदर्शिका"],"Pandas official guide — data saaf karna, groupby, merge seekho.":["Pandas official guide — learn to clean data, groupby, merge.","Pandas आधिकारिक मार्गदर्शिका — डेटा साफ़ करना, groupby, merge सीखिए।"],"Data Science video lessons":["","डेटा विज्ञान वीडियो पाठ"],"Python data analysis ke video lessons chuno.":["Choose Python data analysis video lessons.","Python डेटा विश्लेषण के वीडियो पाठ चुनिए।"],"Data Science practice":["","डेटा विज्ञान अभ्यास"],"Kaggle Learn par pandas aur data visualization practice karo.":["Practice pandas and data visualisation on Kaggle Learn.","Kaggle Learn पर pandas और डेटा visualisation अभ्यास कीजिए।"],"DSA official guide":["","DSA आधिकारिक मार्गदर्शिका"],"Data structures aur algorithms ki neev — array, tree, graph, sorting.":["The foundation of data structures and algorithms — arrays, trees, graphs, sorting.","Data structures और algorithms की नींव — array, tree, graph, sorting।"],"DSA video lessons":["","DSA वीडियो पाठ"],"DSA topic-wise video lessons chuno, phir khud solve karo.":["Choose DSA topic-wise video lessons, then solve yourself.","DSA विषय-अनुसार वीडियो पाठ चुनिए, फिर खुद हल कीजिए।"],"DSA practice problems":["","DSA अभ्यास समस्याएँ"],"LeetCode par topic-wise problem solve karo, DhiTekhne DSA section me progress rakho.":["Solve topic-wise problems on LeetCode, keep progress in DhiTekhne's DSA section.","LeetCode पर विषय-अनुसार समस्या हल कीजिए, DhiTekhne DSA अनुभाग में प्रगति रखिए।"],"Long-form courses and practical coding projects.":["","लंबे पाठ्यक्रम और व्यावहारिक कोडिंग प्रोजेक्ट।"],"Computer science foundations and guided problem solving.":["","कंप्यूटर विज्ञान नींव और मार्गदर्शित समस्या हल।"],"Focused web development tutorials and project series.":["","केंद्रित web development tutorials और प्रोजेक्ट श्रृंखला।"],"Arrays & hashing":["","Arrays और hashing"],"Two pointers":["","Two pointers"],"Sliding window":["","Sliding window"],"Stack":["","Stack"],"Binary search":["","Binary search"],"Linked lists":["","Linked lists"],"Trees":["","Trees"],"Heaps":["","Heaps"],"Backtracking & tries":["","Backtracking और tries"],"Graphs":["","Graphs"],"Dynamic programming":["","Dynamic programming"],"Greedy & intervals":["","Greedy और intervals"],"Bit & math":["","Bit और गणित"],"Software engineering":["","Software engineering"],"Turn core programming skills into reliable software that solves a real need.":["","मुख्य programming कौशल को भरोसेमंद software में बदलिए जो असली ज़रूरत हल करे।"],"Build your base":["","अपनी नींव बनाइए"],"Programming fundamentals, data structures and Git.":["","Programming नींव, data structures और Git।"],"Ship a small command-line tool with tests.":["","Tests के साथ छोटा command-line साधन भेजिए।"],"Think in systems":["","System में सोचिए"],"APIs, databases, networking and clear interfaces.":["","API, database, networking और स्पष्ट interfaces।"],"Design and build a small service end to end.":["","छोटी service को शुरू से अंत तक design और बनाइए।"],"Practice like a team":["","Team की तरह अभ्यास कीजिए"],"Code review, debugging, accessibility and deployment.":["","Code review, debugging, accessibility और deployment।"],"Improve an open-source issue or collaborate on a project.":["","Open-source issue सुधारिए या प्रोजेक्ट में सहयोग कीजिए।"],"Show your craft":["","अपना कौशल दिखाइए"],"Choose a domain and make trade-offs visible.":["","एक क्षेत्र चुनिए और trade-off सामने रखिए।"],"Publish a polished project with a short design note.":["","छोटे design note के साथ polished प्रोजेक्ट प्रकाशित कीजिए।"],"Make the foundations steady":["","नींव स्थिर कीजिए"],"Python, algebra, probability, data handling and notebooks.":["","Python, algebra, probability, डेटा संभालना और notebooks।"],"Explore a dataset and explain what it can and cannot tell you.":["","Dataset खोजिए और समझाइए कि वह क्या बता सकता है और क्या नहीं।"],"Learn classical ML":["","Classical ML सीखिए"],"Baselines, features, train/test splits and scikit-learn.":["","Baseline, features, train/test split और scikit-learn।"],"Compare two models and document a sensible baseline.":["","दो मॉडलों की तुलना कीजिए और समझदार baseline लिखिए।"],"Build with deep learning":["","Deep learning से बनाइए"],"Neural networks, embeddings and one focused PyTorch project.":["","Neural networks, embeddings और एक केंद्रित PyTorch प्रोजेक्ट।"],"Train a small model and track its experiments.":["","छोटा मॉडल train कीजिए और उसके प्रयोग दर्ज कीजिए।"],"Evaluate for the real world":["","असली दुनिया के लिए मूल्यांकन कीजिए"],"Error analysis, fairness, privacy, deployment and monitoring.":["","Error विश्लेषण, निष्पक्षता, गोपनीयता, deployment और निगरानी।"],"Publish a project card with limitations and next steps.":["","सीमाओं और अगले कदमों के साथ प्रोजेक्ट कार्ड प्रकाशित कीजिए।"],"Electrical & embedded systems":["","विद्युत और embedded systems"],"Connect circuit fundamentals to measured, dependable devices.":["","Circuit नींव को नापे हुए, भरोसेमंद उपकरणों से जोड़िए।"],"Read the signals":["","संकेत पढ़िए"],"Circuit basics, sensors, units and safe measurement.":["","Circuit मूल बातें, sensor, इकाइयाँ और सुरक्षित माप।"],"Record a sensor signal and explain its noise.":["","Sensor संकेत दर्ज कीजिए और उसका noise समझाइए।"],"Control a small system":["","छोटा system नियंत्रित कीजिए"],"Microcontrollers, sampling and simple feedback.":["","Microcontrollers, sampling और सरल feedback।"],"Build a sensor-to-action prototype.":["","Sensor-से-action prototype बनाइए।"],"Design for reliability":["","भरोसे के लिए design कीजिए"],"Power budgets, thermal behavior and fault handling.":["","Power budget, ताप व्यवहार और ख़राबी संभालना।"],"Add a safe failure mode and test it.":["","सुरक्षित विफलता रूप जोड़िए और आज़माइए।"],"Document the build":["","निर्माण लिखिए"],"Schematics, firmware structure and repeatable tests.":["","Schematics, firmware ढाँचा और दोहराए जा सकने वाले test।"],"Publish a build guide with measurements.":["","मापों के साथ निर्माण मार्गदर्शिका प्रकाशित कीजिए।"],"Mechanical engineering":["","यांत्रिक इंजीनियरिंग"],"Use physics, design and testing to make a mechanism work beyond the sketch.":["","भौतिकी, design और testing से mechanism को sketch से आगे काम कराइए।"],"Model the forces":["","बलों का मॉडल बनाइए"],"Statics, materials, free-body diagrams and units.":["","Statics, सामग्री, free-body diagrams और इकाइयाँ।"],"Check a simple load case by hand and in a model.":["","सरल load स्थिति हाथ से और मॉडल में जाँचिए।"],"Design the part":["","हिस्सा design कीजिए"],"CAD, tolerances, joints and manufacturability.":["","CAD, tolerances, जोड़ और निर्माण योग्यता।"],"Create a part and explain its key constraints.":["","हिस्सा बनाइए और उसकी मुख्य सीमाएँ समझाइए।"],"Test the behavior":["","व्यवहार आज़माइए"],"Thermal or fluid basics, instrumentation and iteration.":["","ताप या द्रव मूल बातें, उपकरण और दोहराव।"],"Compare one measured result with your prediction.":["","एक नापे परिणाम की अपनी भविष्यवाणी से तुलना कीजिए।"],"Tell the engineering story":["","इंजीनियरिंग कहानी कहिए"],"Trade-offs, safety factors and clear technical communication.":["","Trade-off, सुरक्षा गुणक और स्पष्ट तकनीकी संवाद।"],"Share a short case study of a design revision.":["","Design संशोधन का छोटा case study साझा कीजिए।"],"Civil & environmental engineering":["","Civil और पर्यावरण इंजीनियरिंग"],"Understand site conditions, model constraints and design for people and place.":["","स्थल स्थितियाँ समझिए, सीमाओं का मॉडल बनाइए और लोगों व जगह के लिए design कीजिए।"],"Understand the site":["","स्थल समझिए"],"Units, loads, material behavior and local context.":["","इकाइयाँ, load, सामग्री व्यवहार और स्थानीय संदर्भ।"],"Map the constraints for a small site problem.":["","छोटी स्थल समस्या की सीमाओं का नक्शा बनाइए।"],"Model the system":["","System का मॉडल बनाइए"],"Structures or water flow, assumptions and boundary conditions.":["","ढाँचे या पानी प्रवाह, धारणाएँ और सीमा स्थितियाँ।"],"Build a transparent first-pass calculation.":["","पारदर्शी पहला हिसाब बनाइए।"],"Check impact and safety":["","प्रभाव और सुरक्षा जाँचिए"],"Codes, uncertainty, sustainability and failure modes.":["","Code, अनिश्चितता, स्थिरता और विफलता रूप।"],"Run a sensitivity check and explain the limits.":["","Sensitivity जाँच चलाइए और सीमाएँ समझाइए।"],"Present a practical proposal":["","व्यावहारिक प्रस्ताव रखिए"],"Evidence, stakeholder needs and maintainability.":["","सबूत, हितधारक ज़रूरतें और रखरखाव योग्यता।"],"Create a concise proposal with a risk checklist.":["","जोखिम checklist के साथ संक्षिप्त प्रस्ताव बनाइए।"],"Tech leaders":["","Tech नेता"],"Reflections on building useful technology, learning continuously, and thinking at scale.":["","उपयोगी तकनीक बनाने, लगातार सीखने और बड़े पैमाने पर सोचने पर विचार।"],"Technology entrepreneur":["","तकनीक उद्यमी"],"Start with the constraint you can measure, test a small change, and let real results guide the next step.":["","उस सीमा से शुरू कीजिए जिसे नाप सकें, छोटा बदलाव आज़माइए, और असली परिणामों को अगला कदम तय करने दीजिए।"],"Technology leader":["","तकनीक नेता"],"Stay curious about everyday tools; thoughtful improvements can help people at enormous scale.":["","रोज़ के साधनों के बारे में जिज्ञासु रहिए; सोच-समझकर किए सुधार विशाल पैमाने पर लोगों की मदद कर सकते हैं।"],"Technology founder and philanthropist":["","तकनीक संस्थापक और परोपकारी"],"Keep learning beyond your current specialty, and make room for long-term research alongside delivery.":["","अपनी वर्तमान विशेषज्ञता से आगे सीखते रहिए, और delivery के साथ दीर्घकालिक शोध के लिए जगह बनाइए।"],"Innovators & visionaries":["","नवप्रवर्तक और दूरदर्शी"],"Different eras and disciplines, with a practical lesson to carry into your own work.":["","अलग युग और विषय, अपने काम में ले जाने लायक व्यावहारिक सीख के साथ।"],"Physicist":["","भौतिक विज्ञानी"],"Ask clear questions and make your assumptions visible; a simple model is easier to test and improve.":["","स्पष्ट सवाल पूछिए और अपनी धारणाएँ सामने रखिए; सरल मॉडल आज़माना और सुधारना आसान होता है।"],"Inventor and entrepreneur":["","आविष्कारक और उद्यमी"],"Treat experiments as a way to gather evidence, including when the first approach does not work.":["","प्रयोगों को सबूत जुटाने का तरीका मानिए, तब भी जब पहला तरीका काम न करे।"],"Mathematician and astronomer":["","गणितज्ञ और खगोलशास्त्री"],"Look for patterns, reason carefully, and explain methods so knowledge can travel beyond one person.":["","Pattern खोजिए, सावधानी से तर्क कीजिए, और तरीके समझाइए ताकि ज्ञान एक व्यक्ति से आगे जा सके।"],"Aerospace scientist and public servant":["","वैमानिकी वैज्ञानिक और लोकसेवक"],"Pair imagination with disciplined practice and direct your skills toward work that benefits people.":["","कल्पना को अनुशासित अभ्यास से जोड़िए और अपने कौशल को लोगों के लाभ के काम में लगाइए।"],"Teacher and philosopher":["","शिक्षक और दार्शनिक"],"Bring focus and purpose to the work in front of you, then keep showing up with care.":["","सामने के काम में ध्यान और उद्देश्य लाइए, फिर देखभाल के साथ आते रहिए।"],"Aviation and industry pioneer":["","विमानन और उद्योग अग्रणी"],"Hold high standards while remembering the people affected by the systems you build.":["","ऊँचे स्तर रखिए और उन लोगों को याद रखिए जिन पर आपके बनाए system असर डालते हैं।"],"Business leader and philanthropist":["","व्यवसाय नेता और परोपकारी"],"Let trust, humility, and responsibility shape how an organization grows.":["","भरोसा, विनम्रता और ज़िम्मेदारी तय करें कि संस्था कैसे बढ़े।"],"Industrialist and institution builder":["","उद्योगपति और संस्था निर्माता"],"Think beyond the next transaction; durable institutions can create value for generations.":["","अगले सौदे से आगे सोचिए; टिकाऊ संस्थाएँ पीढ़ियों के लिए मूल्य बना सकती हैं।"],"Entrepreneur":["","उद्यमी"],"Look for ways to make useful services accessible, while testing whether the economics can last.":["","उपयोगी सेवाओं को सुलभ बनाने के तरीके खोजिए, साथ में आज़माइए कि अर्थव्यवस्था टिक सकती है या नहीं।"],"Free":["","मुफ़्त"],"Core learning, hamesha free.":["Core learning, always free.","मुख्य सीख, हमेशा मुफ़्त।"],"Field Lab — saare engineering problems, poori detail ke saath":["Field Lab — all engineering problems, with full detail","Field Lab — सारी इंजीनियरिंग समस्याएँ, पूरी जानकारी के साथ"],"100 DSA starter problems + local progress":["","100 DSA शुरुआती समस्याएँ + स्थानीय प्रगति"],"Career Pathway builder":["","Career Pathway निर्माता"],"Refreshment — Legend cards, Mind Chill, playlist":["Refreshment — Legend cards, Mind Chill, playlist","मन-शांति — Legend कार्ड, Mind Chill, playlist"],"Wanda AI helper":["","Wanda AI सहायक"],"Seekhne ki har core cheez free hai. Account ki bhi zaroorat nahi — progress is browser me save hota hai, JSON export se dusre device tak ja sakta hai.":["Every core thing for learning is free. No account is needed either — progress is saved in this browser and can go to another device through JSON export.","सीखने की हर मुख्य चीज़ मुफ़्त है। खाते की भी ज़रूरत नहीं — प्रगति इसी ब्राउज़र में सहेजी जाती है, JSON निर्यात से दूसरे उपकरण तक जा सकती है।"],"Premium":["","Premium"],"Plan, measure, aur saboot banao.":["Plan, measure, and build proof.","योजना बनाइए, नापिए, और सबूत बनाइए।"],"Most useful next step":["","सबसे उपयोगी अगला कदम"],"Everything in Free":["","Free में सब कुछ"],"Weekly practice planner (plan banao + download)":["Weekly practice planner (make a plan + download)","साप्ताहिक अभ्यास planner (plan बनाइए + download)"],"DSA topic analytics (tumhare local progress se)":["DSA topic analytics (from your local progress)","DSA विषय analytics (आपकी स्थानीय प्रगति से)"],"Progress certificate (printable) — pehle profile share karo, naam/progress certificate par aayega":["Progress certificate (printable) — first share your profile; name/progress will appear on the certificate","प्रगति प्रमाणपत्र (छपने योग्य) — पहले profile साझा कीजिए, नाम/प्रगति प्रमाणपत्र पर आएगा"],"Offline pack (progress + plan file download)":["Offline pack (progress + plan file download)","Offline pack (प्रगति + plan फ़ाइल download)"],"Gehri engineering soch ke liye.":["For deep engineering thinking.","गहरी इंजीनियरिंग सोच के लिए।"],"Everything in Premium":["","Premium में सब कुछ"],"Field Lab deep playbooks (har problem ki gehri parat)":["Field Lab deep playbooks (the deep layer of every problem)","Field Lab गहरी playbook (हर समस्या की गहरी परत)"],"Advanced evaluation checklist (download ke saath)":["Advanced evaluation checklist (with download)","Advanced मूल्यांकन checklist (download के साथ)"],"Portfolio write-up ki roop-rekha har playbook me":["An outline for a portfolio write-up in every playbook","Portfolio write-up की रूपरेखा हर playbook में"],"Difficulty:":["","कठिनाई:"],"Prerequisites:":["","पूर्वापेक्षाएँ:"],"Datasets (legal, public sources):":["","Datasets (कानूनी, सार्वजनिक स्रोत):"],"Tools:":["","साधन:"],"Expected output:":["","अपेक्षित output:"],"Evaluation criteria:":["","मूल्यांकन मानदंड:"],"Hide full detail":["","पूरी जानकारी छिपाइए"],"Unpack: approach, datasets, evaluation":["","खोलिए: तरीका, datasets, मूल्यांकन"],"A useful first pass":["","उपयोगी पहला प्रयास"],"All topics":["","सभी विषय"],"No problems match your filters":["","आपके filters से कोई समस्या नहीं मिलती"],"No problems match your search or filters. Try clearing the search or choosing “All topics”.":["","आपकी खोज या filters से कोई समस्या नहीं मिलती। खोज साफ़ करके या “सभी विषय” चुनकर आज़माइए।"],"Showing":["","दिख रहे हैं"],"tum bilkul shuruaat par ho":["you are at the very beginning","आप बिल्कुल शुरुआत पर हैं"],"tumhare basics shuru ho chuke hain":["your basics have started","आपकी मूल बातें शुरू हो चुकी हैं"],"tum chhote projects bana chuke ho":["you have built small projects","आप छोटे प्रोजेक्ट बना चुके हैं"],"tumhe internship/job ka anubhav hai":["you have internship/job experience","आपको internship/नौकरी का अनुभव है"],"Kyunki":["Because","क्योंकि"],"Next skill recommendation:":["","अगला कौशल सुझाव:"],"me tumhara agla kadam hai —":["in this is your next step —","में आपका अगला कदम है —"],"Pehla practical project:":["First practical project:","पहला व्यावहारिक प्रोजेक्ट:"],"Milestone 0":["","Milestone 0"],"← tumhara agla kadam":["← your next step","← आपका अगला कदम"],"Practical project:":["","व्यावहारिक प्रोजेक्ट:"],"Assessment (khud ko jaancho):":["Assessment (check yourself):","मूल्यांकन (खुद को जाँचिए):"],"Aur project ke 3 sabse mushkil faisle likh sakte ho? Haan to milestone pakka.":["And can you write the project's 3 hardest decisions? If yes, the milestone is firm.","और प्रोजेक्ट के 3 सबसे मुश्किल फ़ैसले लिख सकते हैं? हाँ तो milestone पक्का।"],"Bina dekhe kisi dost ko samjha sakte ho ki":["Can you explain to a friend without looking that","बिना देखे किसी दोस्त को समझा सकते हैं कि"],"Portfolio output:":["","Portfolio output:"],"Project ka link/code + 5-6 line ka note: samasya kya thi, kya banaya, kya measure kiya, kya seekha. Yahi note interview me tumhari kahani banega.":["The project link/code + a 5-6 line note: what the problem was, what you built, what you measured, what you learned. This note will become your story in interviews.","प्रोजेक्ट का लिंक/कोड + 5-6 पंक्ति का note: समस्या क्या थी, क्या बनाया, क्या नापा, क्या सीखा। यही note interview में आपकी कहानी बनेगा।"],"Reflection:":["","विचार:"],"Enter a market or customer focus using at least 2 characters.":["","कम से कम 2 अक्षरों में बाज़ार या ग्राहक केंद्र डालिए।"],"Keep the market or customer focus under 80 characters.":["","बाज़ार या ग्राहक केंद्र 80 अक्षरों से कम रखिए।"],"Structured starter brief:":["","व्यवस्थित शुरुआती brief:"],"Ye ek structured starter brief hai, live scan nahi — is page ke paas koi search backend nahi hai. Neeche ke source links (news, papers, trends) se taaza tathya khud jaancho, phir brief ko apne saboot se bharo.":["This is a structured starter brief, not a live scan — this page has no search backend. Check the latest facts yourself from the source links below (news, papers, trends), then fill the brief with your evidence.","यह एक व्यवस्थित शुरुआती brief है, live scan नहीं — इस पेज के पास कोई search backend नहीं है। नीचे के स्रोत लिंक (ख़बरें, papers, trends) से ताज़ा तथ्य खुद जाँचिए, फिर brief को अपने सबूत से भरिए।"],"Frame the customer":["","ग्राहक को ढाँचे में रखिए"],"Who feels this problem most often, and what do they do today?":["","यह समस्या सबसे ज़्यादा किसे महसूस होती है, और आज वे क्या करते हैं?"],"What does the problem cost them in time, money or risk?":["","समस्या उन्हें समय, पैसे या जोखिम में कितनी पड़ती है?"],"Which constraints (budget, trust, regulation, access) matter most?":["","कौनसी सीमाएँ (budget, भरोसा, नियम, पहुँच) सबसे ज़्यादा मायने रखती हैं?"],"Low-cost validation":["","कम लागत जाँच"],"Talk to 5–10 potential customers before building anything.":["","कुछ भी बनाने से पहले 5–10 संभावित ग्राहकों से बात कीजिए।"],"Test one clear promise with a simple landing page or waitlist.":["","सरल landing पेज या waitlist से एक स्पष्ट वादा आज़माइए।"],"Run one manual or concierge pilot and measure whether people return.":["","एक manual या concierge pilot चलाइए और नापिए कि लोग लौटते हैं या नहीं।"],"Check current evidence":["","वर्तमान सबूत जाँचिए"],"View plan details":["","Plan जानकारी देखिए"],"Viewing this plan":["","यह plan देख रहे हैं"],"Viewing":["","देख रहे हैं"],"Phone par UPI app khul raha hai. Laptop par ho to neeche QR scan karo, phir Step 2 form me transaction ID bhejo.":["The UPI app is opening on your phone. On a laptop, scan the QR below, then send the transaction ID in the Step 2 form.","फ़ोन पर UPI app खुल रहा है। Laptop पर हों तो नीचे QR scan कीजिए, फिर चरण 2 form में transaction ID भेजिए।"],"Progress JSON download ho gaya (":["Progress JSON downloaded (","प्रगति JSON download हो गया ("],"solved). Dusre device par Import se wapas la sakte ho.":["solved). You can bring it back on another device through Import.","हल किए)। दूसरे उपकरण पर आयात से वापस ला सकते हैं।"],"Import ho gaya:":["Imported:","आयात हो गया:"],"ajnabee ID chhode gaye":["unknown IDs skipped","अनजान ID छोड़े गए"],"naye solved jude":["new solved added","नए हल किए जुड़े"],"Ye file DhiTekhne progress JSON nahi lagi. Export ki hui file hi chuno, phir dobara koshish karo.":["This file did not look like a DhiTekhne progress JSON. Choose only the exported file, then try again.","यह फ़ाइल DhiTekhne प्रगति JSON नहीं लगी। निर्यात की हुई फ़ाइल ही चुनिए, फिर दोबारा कोशिश कीजिए।"],"File padh nahi paaye. Dobara koshish karo.":["Could not read the file. Try again.","फ़ाइल पढ़ नहीं पाए। दोबारा कोशिश कीजिए।"],"5 minute bina phone ke baitho aur sirf saans ko aate-jaate dekho.":["Sit for 5 minutes without your phone and just watch the breath come and go.","5 मिनट बिना फ़ोन के बैठिए और सिर्फ़ साँस को आते-जाते देखिए।"],"AI shodhkarta — deep learning":["AI researcher — deep learning","AI शोधकर्ता — deep learning"],"AI shodhkarta — neural network":["AI researcher — neural networks","AI शोधकर्ता — neural network"],"Aaj aas-paas ki ek aam cheez par 'kyun' poochho aur jawab dhundho.":["Today ask 'why' about one common thing around you and find the answer.","आज आस-पास की एक आम चीज़ पर 'क्यों' पूछिए और जवाब खोजिए।"],"Aaj ek cheez chuno jo sab maan lete hain, aur poochho — iska saboot kya hai?":["Today choose one thing everyone accepts, and ask — what is its proof?","आज एक चीज़ चुनिए जो सब मान लेते हैं, और पूछिए — इसका सबूत क्या है?"],"Aaj ek concept ko bina shortcut ke gehraai se samjho.":["Today understand one concept deeply, without shortcuts.","आज एक concept को बिना shortcut के गहराई से समझिए।"],"Aaj ek topic khud se seekho, bina course ke — sirf kitaab ya notes se.":["Today learn one topic on your own, without a course — only from a book or notes.","आज एक विषय खुद से सीखिए, बिना पाठ्यक्रम के — सिर्फ़ किताब या notes से।"],"Aaj har jawab se pehle ek sawaal aur poochho — kyun?":["Today ask one more question before every answer — why?","आज हर जवाब से पहले एक सवाल और पूछिए — क्यों?"],"Aaj ki jaankari me kaam ki baat alag chhaanto.":["Separate the useful part from today's information.","आज की जानकारी में काम की बात अलग छाँटिए।"],"Aaj kisi ki baat poori suno, phir shaant mann se jawab do.":["Today listen to someone fully, then answer with a calm mind.","आज किसी की बात पूरी सुनिए, फिर शांत मन से जवाब दीजिए।"],"Aaj kuch haathon se banao ya theek karo, sirf padho mat.":["Today make or fix something with your hands, do not just read.","आज कुछ हाथों से बनाइए या ठीक कीजिए, सिर्फ़ पढ़िए मत।"],"Achhi takneek sahi daam par mile to karodo log judte hain.":["If good technology is available at the right price, crores of people join.","अच्छी तकनीक सही दाम पर मिले तो करोड़ों लोग जुड़ते हैं।"],"Aerospace Scientist & 11th President of India":["","वैमानिकी वैज्ञानिक और भारत के 11वें राष्ट्रपति"],"Agli peedhi ke liye sochna hi asal udyam hai. Sanstha banao, sirf sauda nahi.":["Thinking for the next generation is real enterprise. Build an institution, not just a deal.","अगली पीढ़ी के लिए सोचना ही असली उद्यम है। संस्था बनाइए, सिर्फ़ सौदा नहीं।"],"Alibaba ke sah-sansthapak":["Co-founder of Alibaba","Alibaba के सह-संस्थापक"],"Amazon ke sansthapak, e-commerce agrani":["Founder of Amazon, e-commerce pioneer","Amazon के संस्थापक, e-commerce अग्रणी"],"America":["","अमेरिका"],"Apna bada lakshya ek line me likho, phir uski taraf aaj ka ek chhota kadam uthao.":["Write your big goal in one line, then take one small step towards it today.","अपना बड़ा लक्ष्य एक पंक्ति में लिखिए, फिर उसकी ओर आज का एक छोटा कदम उठाइए।"],"Apna ek kaam aaj kisi ke saamne rakho aur raay lo.":["Put one of your works before someone today and take their opinion.","अपना एक काम आज किसी के सामने रखिए और राय लीजिए।"],"Apna ek purana kaam saaf aur saral banao.":["Make one old work of yours clean and simple.","अपना एक पुराना काम साफ़ और सरल बनाइए।"],"Apna kaam bhejne se pehle ek baar hisaab jaancho.":["Check your calculations once before sending your work.","अपना काम भेजने से पहले एक बार हिसाब जाँचिए।"],"Apna kaam duniya tak pahunchaana bhi seekho. Bose ne apna shodh sahi jagah bheja aur bhautiki ki nayi neev bani.":["Learn to take your work to the world too. Bose sent his research to the right place and a new foundation of physics was built.","अपना काम दुनिया तक पहुँचाना भी सीखिए। Bose ने अपना शोध सही जगह भेजा और भौतिकी की नई नींव बनी।"],"Apna seekha hua ek note sabke kaam ke liye saajha karo.":["Share one note of what you learned for everyone's use.","अपना सीखा हुआ एक note सबके काम के लिए साझा कीजिए।"],"Apna seekha kisi ek ko muft sikhao.":["Teach what you learned to one person for free.","अपना सीखा किसी एक को मुफ़्त सिखाइए।"],"Apne kaam ka ek hissa doosre ke liye aasan banao.":["Make one part of your work easier for another person.","अपने काम का एक हिस्सा दूसरे के लिए आसान बनाइए।"],"Apne kaam ka hisaab saaf aur likhit rakho.":["Keep your work accounts clean and written.","अपने काम का हिसाब साफ़ और लिखित रखिए।"],"Apne kaam ka star tay karo aur use likh lo.":["Decide the standard of your work and write it down.","अपने काम का स्तर तय कीजिए और उसे लिख लीजिए।"],"Apne kaam ki keemat aur fayda saaf likho.":["Write the price and benefit of your work clearly.","अपने काम की क़ीमत और फ़ायदा साफ़ लिखिए।"],"Apne kaam ko aam user ki nazar se dekho.":["Look at your work from an ordinary user's eyes.","अपने काम को आम उपयोगकर्ता की नज़र से देखिए।"],"Apne kaam ko naapne ka tareeka tay karo.":["Decide a way to measure your work.","अपने काम को नापने का तरीका तय कीजिए।"],"Apne kaam ko sasta aur behtar banane ka ek tareeka dhundho.":["Find one way to make your work cheaper and better.","अपने काम को सस्ता और बेहतर बनाने का एक तरीका खोजिए।"],"Apne kaam me ek bharose wala vaada nibhao.":["Keep one promise of trust in your work.","अपने काम में एक भरोसे वाला वादा निभाइए।"],"Apne kaam me ek galti pakadne ka jaanch-bindu jodo.":["Add one checkpoint to catch a mistake in your work.","अपने काम में एक गलती पकड़ने का जाँच-बिंदु जोड़िए।"],"Apne kaam par ek imaandaar raay maango.":["Ask for one honest opinion on your work.","अपने काम पर एक ईमानदार राय माँगिए।"],"Apne lakshya ko ek system me badlo: roz ka samay tay karo aur calendar me likho.":["Turn your goal into a system: fix a daily time and write it in the calendar.","अपने लक्ष्य को एक system में बदलिए: रोज़ का समय तय कीजिए और calendar में लिखिए।"],"Apne maksad ke liye ek saathi dhundho aur kaam baanto.":["Find a companion for your purpose and share the work.","अपने उद्देश्य के लिए एक साथी खोजिए और काम बाँटिए।"],"Apne user ki roz ki aadat samjho.":["Understand your user's daily habit.","अपने उपयोगकर्ता की रोज़ की आदत समझिए।"],"Apne vichaar ka chhota prayog aaj karo.":["Do a small experiment of your idea today.","अपने विचार का छोटा प्रयोग आज कीजिए।"],"Apni pragati naapne ka ek saaf tareeka banao.":["Make a clear way to measure your progress.","अपनी प्रगति नापने का एक साफ़ तरीका बनाइए।"],"Apni sabse badi problem ko 3 chhote hisson me baanto aur pehla hissa aaj khatam karo.":["Divide your biggest problem into 3 small parts and finish the first part today.","अपनी सबसे बड़ी समस्या को 3 छोटे हिस्सों में बाँटिए और पहला हिस्सा आज ख़त्म कीजिए।"],"Apni seekh me roz thoda samay nivesh karo.":["Invest a little time every day in your learning.","अपनी सीख में रोज़ थोड़ा समय निवेश कीजिए।"],"Apni soch ko ek chhote upkaran ya note me badlo.":["Turn your thinking into a small tool or note.","अपनी सोच को एक छोटे उपकरण या note में बदलिए।"],"Bada sapna tab sach hota hai jab use vyavastha me badla jaye. Vichaar ke saath prayog bhi karo.":["A big dream comes true when it is turned into a system. Along with the idea, do experiments too.","बड़ा सपना तब सच होता है जब उसे व्यवस्था में बदला जाए। विचार के साथ प्रयोग भी कीजिए।"],"Bade paimaane ki vyavastha tab kaam karti hai jab aam aadmi ke liye aasan ho.":["A large-scale system works when it is easy for the common person.","बड़े पैमाने की व्यवस्था तब काम करती है जब आम आदमी के लिए आसान हो।"],"Badi sanstha ek din me nahi banti; sahi log, saaf maksad aur dhairya se banti hai.":["A big institution is not built in a day; it is built with the right people, a clear purpose and patience.","बड़ी संस्था एक दिन में नहीं बनती; सही लोग, साफ़ उद्देश्य और धैर्य से बनती है।"],"Bharat":["India","भारत"],"Bharat / America":["India / America","भारत / अमेरिका"],"Bharat ke Legend":["Legends of India","भारत के Legend"],"Bharatiya aadhyatmik vicharak":["Indian spiritual thinker","भारतीय आध्यात्मिक विचारक"],"Bharosa aur zimmedari se badi sanstha banti hai. Munafa zaroori hai, par insaan aur desh pehle.":["A big institution is built with trust and responsibility. Profit is necessary, but people and country come first.","भरोसा और ज़िम्मेदारी से बड़ी संस्था बनती है। मुनाफ़ा ज़रूरी है, पर इंसान और देश पहले।"],"Biocon ki sansthapak, biotechnology udyami":["Founder of Biocon, biotechnology entrepreneur","Biocon की संस्थापक, biotechnology उद्यमी"],"Chemist — aadhunik rasayan ki neev":["Chemist — foundation of modern chemistry","Chemist — आधुनिक रसायन की नींव"],"Chhote sheher aur kam sadhan rukawat nahi hote. Kalam sir ne akhbaar baantne se shuru karke desh ko missile aur sapne dono diye. Bada lakshya, roz ki mehnat.":["A small town and few resources are not obstacles. Kalam sir went from delivering newspapers to giving the country both missiles and dreams. Big goal, daily hard work.","छोटा शहर और कम साधन रुकावट नहीं होते। Kalam sir ने अख़बार बाँटने से शुरू करके देश को missile और सपने दोनों दिए। बड़ा लक्ष्य, रोज़ की मेहनत।"],"Chhote vyapari ko duniya se jodna bada kaam hai. Haar ke baad bhi koshish jaari rakho.":["Connecting small traders to the world is big work. Keep trying even after defeat.","छोटे व्यापारी को दुनिया से जोड़ना बड़ा काम है। हार के बाद भी कोशिश जारी रखिए।"],"Chhoti si roshni bhi duniya badal sakti hai, agar uske peeche saalo ki lagan ho.":["Even a small light can change the world, if years of dedication stand behind it.","छोटी सी रोशनी भी दुनिया बदल सकती है, अगर उसके पीछे सालों की लगन हो।"],"China":["","चीन"],"Computer scientist — compiler agrani":["Computer scientist — compiler pioneer","Computer scientist — compiler अग्रणी"],"Do alag vigyaan me Nobel jeetna dikhata hai ki dhairya aur lagataar mehnat kisi bhi rukawat se badi hoti hai. Dar ko samajh me badlo.":["Winning the Nobel in two different sciences shows that patience and continuous hard work are bigger than any obstacle. Turn fear into understanding.","दो अलग विज्ञान में Nobel जीतना दिखाता है कि धैर्य और लगातार मेहनत किसी भी रुकावट से बड़ी होती है। डर को समझ में बदलिए।"],"Do alag vishayo ko jodkar ek naya sawaal banao.":["Join two different subjects and make a new question.","दो अलग विषयों को जोड़कर एक नया सवाल बनाइए।"],"Duniya jo dikhti hai, wahi sach nahi hoti. Aryabhata ne bina telescope ke hisaab se bataya ki Dharti ghoomti hai. Sawaal poochho, hisaab lagao, saboot do.":["The world as it looks is not the truth. Aryabhata told through calculation, without a telescope, that the Earth rotates. Ask questions, calculate, give proof.","दुनिया जो दिखती है, वही सच नहीं होती। Aryabhata ने बिना telescope के हिसाब से बताया कि धरती घूमती है। सवाल पूछिए, हिसाब लगाइए, सबूत दीजिए।"],"Ek achhi aadat chuno aur use aaj se 7 din bina tode nibhao.":["Choose one good habit and keep it from today for 7 days without breaking.","एक अच्छी आदत चुनिए और उसे आज से 7 दिन बिना तोड़े निभाइए।"],"Ek aisa kaam karo jiska fayda lambe samay tak mile.":["Do one work whose benefit lasts a long time.","एक ऐसा काम कीजिए जिसका फ़ायदा लंबे समय तक मिले।"],"Ek asafalta se seekh likho aur phir koshish karo.":["Write the lesson from one failure and then try again.","एक असफलता से सीख लिखिए और फिर कोशिश कीजिए।"],"Ek chhoti dikkat ko aaj poori lagan se suljhao.":["Solve one small difficulty today with full dedication.","एक छोटी दिक्कत को आज पूरी लगन से सुलझाइए।"],"Ek daave ko prayog ya data se parakho.":["Test one claim through experiment or data.","एक दावे को प्रयोग या डेटा से परखिए।"],"Ek hi jigyasa kai kshetro ko jod sakti hai. Sawaal ko seema me mat baandho, saboot se parakho.":["One curiosity can join many fields. Do not bind the question in limits; test it with proof.","एक ही जिज्ञासा कई क्षेत्रों को जोड़ सकती है। सवाल को सीमा में मत बाँधिए, सबूत से परखिए।"],"Ek jatil baat ko aasan shabdo me samjhao.":["Explain one complex thing in easy words.","एक जटिल बात को आसान शब्दों में समझाइए।"],"Ek mushkil cheez ki asal laagat aur asal rukawat alag-alag likho.":["Write the real cost and the real obstacle of one difficult thing separately.","एक मुश्किल चीज़ की असली लागत और असली रुकावट अलग-अलग लिखिए।"],"Ek mushkil problem ko aaj 25 minute bina phone dekhe suljhane ki koshish karo.":["Try to solve one difficult problem today for 25 minutes without looking at your phone.","एक मुश्किल समस्या को आज 25 मिनट बिना फ़ोन देखे सुलझाने की कोशिश कीजिए।"],"Ek mushkil topic ki neev aaj kagaz par saaf likho.":["Write the foundation of one difficult topic clearly on paper today.","एक मुश्किल विषय की नींव आज कागज़ पर साफ़ लिखिए।"],"Ek naye kshetra ki pehli jaankari aaj lo.":["Take the first information of one new field today.","एक नए क्षेत्र की पहली जानकारी आज लीजिए।"],"Ek naye vichaar ki chhoti jaanch karo.":["Do a small test of one new idea.","एक नए विचार की छोटी जाँच कीजिए।"],"Ek purane vichaar ko naye data se phir parakho.":["Test one old idea again with new data.","एक पुराने विचार को नए डेटा से फिर परखिए।"],"Ek purani baat ko naye saboot se jaancho.":["Check one old matter with new proof.","एक पुरानी बात को नए सबूत से जाँचिए।"],"Ek roz ki dikkat ka saral hal dhundho.":["Find a simple solution to one daily difficulty.","एक रोज़ की दिक्कत का सरल हल खोजिए।"],"Engineer — neeli LED":["Engineer — blue LED","इंजीनियर — नीली LED"],"Father of Computer Science & AI":["","Computer Science और AI के पिता"],"Finland":["","फ़िनलैंड"],"First Computer Programmer (1815-1852)":["","पहली Computer Programmer (1815-1852)"],"France":["","फ़्रांस"],"France / Canada":["","फ़्रांस / Canada"],"Galti hogi, ye maan kar vyavastha banao. Bharosemand software wahi jo mushkil ghadi me sambhale.":["Build the system assuming mistakes will happen. Trustworthy software is that which holds up in a difficult hour.","गलती होगी, यह मानकर व्यवस्था बनाइए। भरोसेमंद software वही जो मुश्किल घड़ी में संभाले।"],"Ganit aur machine ko jodna naye yug ki shuruaat thi. Soch ko upkaran me badlo.":["Joining mathematics and machines was the start of a new age. Turn thinking into a tool.","गणित और machine को जोड़ना नए युग की शुरुआत थी। सोच को उपकरण में बदलिए।"],"Gehri seekh ke liye gehra dhyaan chahiye. Chhote sudhaar lambe samay me badi taakat bante hain.":["Deep learning needs deep attention. Small improvements become big strength over a long time.","गहरी सीख के लिए गहरा ध्यान चाहिए। छोटे सुधार लंबे समय में बड़ी ताकत बनते हैं।"],"Germany / Switzerland / America":["","Germany / Switzerland / अमेरिका"],"Google ke CEO, Bharat se vishwa tech netritva":["CEO of Google, world tech leadership from India","Google के CEO, भारत से विश्व tech नेतृत्व"],"Government of India":["","भारत सरकार"],"Grahak ki suvidha ko kendra me rakhkar chhoti shuruaat ko vishal vyavastha banaya ja sakta hai. Lambi soch, roz ka sudhaar.":["By keeping the customer's convenience at the centre, a small start can be made into a vast system. Long thinking, daily improvement.","ग्राहक की सुविधा को केंद्र में रखकर छोटी शुरुआत को विशाल व्यवस्था बनाया जा सकता है। लंबी सोच, रोज़ का सुधार।"],"Greece":["","यूनान"],"Gyaan baantne se badhta hai. Web isiliye bada bana kyunki use sabke liye khula rakha gaya.":["Knowledge grows by sharing. The Web became big because it was kept open for everyone.","ज्ञान बाँटने से बढ़ता है। Web इसीलिए बड़ा बना क्योंकि उसे सबके लिए खुला रखा गया।"],"Haathon se kaam seekhna aur asafalta se na darna — Japan ke is engineer ne chhoti workshop se vishwa prasiddh company khadi ki.":["Learning work with your hands and not fearing failure — this engineer of Japan built a world-famous company from a small workshop.","हाथों से काम सीखना और असफलता से न डरना — Japan के इस इंजीनियर ने छोटी workshop से विश्व प्रसिद्ध कंपनी खड़ी की।"],"Har ghar tak computer pahunchaane ka sapna dekhna aur use vyavastha me badalna — badi soch tab kaam karti hai jab roz ka system use sambhale.":["Dreaming of taking a computer to every home and turning it into a system — big thinking works when a daily system supports it.","हर घर तक computer पहुँचाने का सपना देखना और उसे व्यवस्था में बदलना — बड़ी सोच तब काम करती है जब रोज़ का system उसे संभाले।"],"Hotmail ke sah-sansthapak":["Co-founder of Hotmail","Hotmail के सह-संस्थापक"],"Huawei ke sansthapak":["Founder of Huawei","Huawei के संस्थापक"],"Infosys ke sah-sansthapak":["Co-founder of Infosys","Infosys के सह-संस्थापक"],"Infosys sah-sansthapak, Aadhaar ke agrani":["Infosys co-founder, pioneer of Aadhaar","Infosys सह-संस्थापक, Aadhaar के अग्रणी"],"Inventor — AC bijli vyavastha":["Inventor — AC electricity system","आविष्कारक — AC बिजली व्यवस्था"],"Jaankari ko naapna seekh lo to shor aur sach alag dikhne lagte hain.":["Learn to measure information and noise and truth start looking separate.","जानकारी को नापना सीख लीजिए तो शोर और सच अलग दिखने लगते हैं।"],"Jab computer bana bhi nahi tha, Ada ne uske liye pehla program soch liya tha. Aane wale kal ko pehle dekh lena hi asli innovation hai.":["When computers were not even built, Ada thought of the first program for them. Seeing tomorrow in advance is real innovation.","जब computer बना भी नहीं था, Ada ने उसके लिए पहला program सोच लिया था। आने वाले कल को पहले देख लेना ही असली नवाचार है।"],"Jab sab rasta chhod dein, tab bhi saboot aur dhairya se apni baat parakhte raho. AI ki neev aise hi bani.":["When everyone leaves the path, still keep testing your point with proof and patience. AI's foundation was built this way.","जब सब रास्ता छोड़ दें, तब भी सबूत और धैर्य से अपनी बात परखते रहिए। AI की नींव ऐसे ही बनी।"],"Japan":["","Japan"],"Japan / America":["","Japan / अमेरिका"],"Japan ke engineer, Honda Motor ke sansthapak":["Engineer of Japan, founder of Honda Motor","Japan के इंजीनियर, Honda Motor के संस्थापक"],"Jis topic se dar lagta hai, uske pehle 2 page aaj hi padh lo.":["Read the first 2 pages today of the topic you fear.","जिस विषय से डर लगता है, उसके पहले 2 पेज आज ही पढ़ लीजिए।"],"Jiske liye kaam kar rahe ho, uski ek dikkat likho aur use aasan banao.":["Write one difficulty of the person you are working for, and make it easier.","जिसके लिए काम कर रहे हैं, उसकी एक दिक्कत लिखिए और उसे आसान बनाइए।"],"Jo dikhai na de, use bhi naapna seekho. Sahi upkaran aur dhairya adrishya sach ko saamne laate hain.":["Learn to measure even what is not visible. The right instrument and patience bring invisible truth forward.","जो दिखाई न दे, उसे भी नापना सीखिए। सही उपकरण और धैर्य अदृश्य सच को सामने लाते हैं।"],"Khula sahyog bade kaam ko aage badhata hai. Apna kaam dikhao, sudhaar suno, behtar banao.":["Open collaboration takes big work forward. Show your work, listen to improvements, make it better.","खुला सहयोग बड़े काम को आगे बढ़ाता है। अपना काम दिखाइए, सुधार सुनिए, बेहतर बनाइए।"],"Legal photo ki pakki jaanch baki hai, isliye imaandari se monogram rakha hai.":["A certain check of a legal photo is pending, so honestly a monogram is kept.","कानूनी photo की पक्की जाँच बाकी है, इसलिए ईमानदारी से monogram रखा है।"],"Legal photo pakki nahi mili: Commons par India public-domain hai par US tag missing hai, isliye monogram rakha hai.":["No certain legal photo was found: on Commons it is India public-domain but the US tag is missing, so a monogram is kept.","कानूनी photo पक्की नहीं मिली: Commons पर India public-domain है पर US tag गुम है, इसलिए monogram रखा है।"],"Legal photo pakki nahi mili: mili photo sirf Japan me public domain hai, duniya bhar ke liye pakki nahi, isliye monogram rakha hai.":["No certain legal photo was found: the photo found is public domain only in Japan, not certain for the whole world, so a monogram is kept.","कानूनी photo पक्की नहीं मिली: मिली photo सिर्फ़ Japan में public domain है, दुनिया भर के लिए पक्की नहीं, इसलिए monogram रखा है।"],"Linux kernel ke nirmata":["Creator of the Linux kernel","Linux kernel के निर्माता"],"Logon ko jodna aur roz ka upyog banana hi takneek ki taakat hai.":["Connecting people and making daily use is the power of technology.","लोगों को जोड़ना और रोज़ का उपयोग बनाना ही तकनीक की ताकत है।"],"Machine ko insaan ki bhasha samjhana hi asli pragati hai. Jatil cheez ko saral banana seekho.":["Making machines understand human language is real progress. Learn to make complex things simple.","Machine को इंसान की भाषा समझाना ही असली प्रगति है। जटिल चीज़ को सरल बनाना सीखिए।"],"Mann ki bhaag-daud ko dekhna seekho. Jo vichaar aaye, use pakdo mat — saans par dhyaan do, mann apne aap shaant hota hai.":["Learn to watch the mind's running around. Do not hold the thought that comes — pay attention to the breath, the mind becomes calm on its own.","मन की भाग-दौड़ को देखना सीखिए। जो विचार आए, उसे पकड़िए मत — साँस पर ध्यान दीजिए, मन अपने आप शांत होता है।"],"Mathematical Genius - Number Theory":["","गणितीय प्रतिभा - Number Theory"],"Mathematician & Astronomer (476-550 CE)":["","गणितज्ञ और खगोलशास्त्री (476-550 CE)"],"Mathematician aur aavishkarak — Pascaline calculator":["Mathematician and inventor — Pascaline calculator","गणितज्ञ और आविष्कारक — Pascaline calculator"],"Mathematician — NASA antariks yaan ganana":["Mathematician — NASA spacecraft calculations","गणितज्ञ — NASA अंतरिक्ष यान गणना"],"Mathematician — information theory":["Mathematician — information theory","गणितज्ञ — information theory"],"Microsoft ke sah-sansthapak, software udyami":["Co-founder of Microsoft, software entrepreneur","Microsoft के सह-संस्थापक, software उद्यमी"],"Mukerjee, IUCAA Pune statue":["","Mukerjee, IUCAA Pune मूर्ति"],"Murti ki photo hai — Aryabhata ke asal chehre ka koi aitihasik record nahi.":["It is a statue's photo — there is no historical record of Aryabhata's real face.","मूर्ति की photo है — Aryabhata के असली चेहरे का कोई ऐतिहासिक रिकॉर्ड नहीं।"],"Murti/bust ki photo hai.":["It is a statue/bust photo.","मूर्ति/bust की photo है।"],"Mushkil kshetra me neev rakhna sabse bada kaam hota hai. Pehle seekho, phir apne desh ke liye vyavastha banao.":["Laying the foundation in a difficult field is the biggest work. First learn, then build a system for your country.","मुश्किल क्षेत्र में नींव रखना सबसे बड़ा काम होता है। पहले सीखिए, फिर अपने देश के लिए व्यवस्था बनाइए।"],"Mushkil samasya ko pehle siddhanton se todna — rocket ho ya gaadi, pehle ye poochho ki asal me lagta kya hai, phir naya rasta banao.":["Breaking a difficult problem from first principles — be it a rocket or a vehicle, first ask what it really takes, then make a new path.","मुश्किल समस्या को पहले सिद्धांतों से तोड़ना — rocket हो या गाड़ी, पहले यह पूछिए कि असल में लगता क्या है, फिर नया रास्ता बनाइए।"],"Naap-tol ke bina vigyaan adhoora hai. Sahi maap hi sahi nishkarsh deta hai.":["Science is incomplete without measurement. Correct measurement gives the correct conclusion.","नाप-तौल के बिना विज्ञान अधूरा है। सही माप ही सही निष्कर्ष देता है।"],"Naye kshetra me pehla kadam mushkil hota hai, par wahi pehchan banata hai.":["The first step in a new field is difficult, but that makes identity.","नए क्षेत्र में पहला कदम मुश्किल होता है, पर वही पहचान बनाता है।"],"Nayi takneek par daav lagane ke liye himmat aur jaanch dono chahiye.":["Bets on new technology need both courage and checking.","नई तकनीक पर दाँव लगाने के लिए हिम्मत और जाँच दोनों चाहिए।"],"Netherlands":["","Netherlands"],"Nobel Laureate in Physics - Raman Effect":["","भौतिकी में Nobel पुरस्कार विजेता - Raman Effect"],"Physicist — Bharatiya parmanu karyakram ke agrani":["Physicist — pioneer of the Indian atomic programme","भौतिक विज्ञानी — भारतीय परमाणु कार्यक्रम के अग्रणी"],"Physicist — Bose-Einstein statistics":["Physicist — Bose-Einstein statistics","भौतिक विज्ञानी — Bose-Einstein statistics"],"Physicist — neutrino shodh":["Physicist — neutrino research","भौतिक विज्ञानी — neutrino शोध"],"Poland / France":["","Poland / फ़्रांस"],"Prachin Greek darshnik (470-399 BCE)":["Ancient Greek philosopher (470-399 BCE)","प्राचीन यूनानी दार्शनिक (470-399 BCE)"],"Prachin Greek darshnik aur vigyaan ke pita":["Ancient Greek philosopher and father of science","प्राचीन यूनानी दार्शनिक और विज्ञान के पिता"],"Pratibha se zyada kaam aati hai jigyasa. Mushkil sawaal ke saath der tak baithe rehna hi gehri samajh banata hai, turant haar maan lena nahi.":["Curiosity helps more than talent. Sitting with a difficult question for long makes deep understanding, not giving up at once.","प्रतिभा से ज़्यादा काम आती है जिज्ञासा। मुश्किल सवाल के साथ देर तक बैठे रहना ही गहरी समझ बनाता है, तुरंत हार मान लेना नहीं।"],"Public domain":["","सार्वजनिक domain"],"Purani jaankari ko naye vigyaan se parakhna jeevan bacha sakta hai. Dhairya se shodh karo.":["Testing old knowledge with new science can save lives. Research with patience.","पुरानी जानकारी को नए विज्ञान से परखना जीवन बचा सकता है। धैर्य से शोध कीजिए।"],"Python programming language ke nirmata":["Creator of the Python programming language","Python programming भाषा के निर्माता"],"Roz ki aadat hi charitra hai. Aristotle ki seekh hai ki uttamta ek kaam nahi, roz dohraayi jaane wali aadat hai.":["Daily habit is character. Aristotle's lesson is that excellence is not one act, but a habit repeated daily.","रोज़ की आदत ही चरित्र है। Aristotle की सीख है कि उत्तमता एक काम नहीं, रोज़ दोहराई जाने वाली आदत है।"],"Ruby programming language ke nirmata":["Creator of the Ruby programming language","Ruby programming भाषा के निर्माता"],"Saadharan parivar se vishwa ki sabse badi tech company tak ka safar shaant netritva aur gehri samajh se banta hai, shor se nahi.":["The journey from an ordinary family to the world's biggest tech company is built with calm leadership and deep understanding, not noise.","साधारण परिवार से विश्व की सबसे बड़ी tech कंपनी तक का सफ़र शांत नेतृत्व और गहरी समझ से बनता है, शोर से नहीं।"],"Saadharan shuruaat, saaf hisaab aur duniya bhar ke grahak — Bharatiya software aise khada hua.":["Ordinary start, clean accounts and customers worldwide — Indian software stood up this way.","साधारण शुरुआत, साफ़ हिसाब और दुनिया भर के ग्राहक — भारतीय software ऐसे खड़ा हुआ।"],"Saaf aur padhne layak kaam lambe samay tak chalta hai. Saralta kamzori nahi, taakat hai.":["Clean and readable work lasts a long time. Simplicity is not weakness, it is strength.","साफ़ और पढ़ने लायक काम लंबे समय तक चलता है। सरलता कमज़ोरी नहीं, ताकत है।"],"Sadhaaran parivar aur kam formal padhai ke baad bhi Ramanujan ne ganit ko nayi disha di. Apne aap seekhne ki aadat sabse badi degree hai.":["Even after an ordinary family and little formal education, Ramanujan gave mathematics a new direction. The habit of learning on your own is the biggest degree.","साधारण परिवार और कम औपचारिक पढ़ाई के बाद भी Ramanujan ने गणित को नई दिशा दी। अपने आप सीखने की आदत सबसे बड़ी degree है।"],"Safalta ke saath samaj ko lautana bhi seekho. Sampatti ka sahi upyog shiksha me hai.":["Along with success, learn to give back to society too. The right use of wealth is in education.","सफलता के साथ समाज को लौटाना भी सीखिए। संपत्ति का सही उपयोग शिक्षा में है।"],"Sahi hisaab par bharosa tab banta hai jab har kadam jaancha jaye. Dhyaan hi suraksha hai.":["Trust in correct calculation is built when every step is checked. Attention is safety.","सही हिसाब पर भरोसा तब बनता है जब हर कदम जाँचा जाए। ध्यान ही सुरक्षा है।"],"Sahi samay par saral upyog pehchanna badi baat hai. Email sabke liye aasan banana hi jeet thi.":["Recognising a simple use at the right time is a big thing. Making email easy for everyone was the win.","सही समय पर सरल उपयोग पहचानना बड़ी बात है। Email सबके लिए आसान बनाना ही जीत थी।"],"Sahi sawaal poochhna aadha jawab hai. Socrates ne sikhaaya ki apni agyaanta ko pehchanna hi gyaan ki shuruaat hai.":["Asking the right question is half the answer. Socrates taught that recognising your ignorance is the start of knowledge.","सही सवाल पूछना आधा जवाब है। Socrates ने सिखाया कि अपनी अज्ञानता को पहचानना ही ज्ञान की शुरुआत है।"],"Samundar ka neela rang dekh kar Raman ne sawaal poochha, aur Nobel mila. Roz ki cheezon me chhupa sawaal hi badi khoj banta hai.":["Seeing the blue colour of the sea, Raman asked a question, and got the Nobel. The question hidden in daily things becomes a big discovery.","समुद्र का नीला रंग देखकर Raman ने सवाल पूछा, और Nobel मिला। रोज़ की चीज़ों में छिपा सवाल ही बड़ी खोज बनता है।"],"Sasti aur sabke liye takneek bazaar badal deti hai. Grahak ka fayda pehle rakho.":["Cheap technology for everyone changes the market. Keep the customer's benefit first.","सस्ती और सबके लिए तकनीक बाज़ार बदल देती है। ग्राहक का फ़ायदा पहले रखिए।"],"Sawaal ko prayog se parakho. Chhota jeev bhi badi bimari ki jad ho sakta hai, saboot hi raasta hai.":["Test a question with experiment. Even a small organism can be the root of a big disease; proof is the path.","सवाल को प्रयोग से परखिए। छोटा जीव भी बड़ी बीमारी की जड़ हो सकता है, सबूत ही रास्ता है।"],"Science Legend":["","विज्ञान Legend"],"Scientist — artemisinin, malaria ki dawa":["Scientist — artemisinin, malaria medicine","वैज्ञानिक — artemisinin, malaria की दवा"],"Scientist — germ theory, pasteurization":["Scientist — germ theory, pasteurization","वैज्ञानिक — germ theory, pasteurization"],"Scientist — radio aur paudho par shodh":["Scientist — research on radio and plants","वैज्ञानिक — radio और पौधों पर शोध"],"Serbia / America":["","Serbia / अमेरिका"],"Shodh me lagataar nivesh aur dhairya se vishwa star ki takneek banti hai.":["World-class technology is built with continuous investment in research and patience.","शोध में लगातार निवेश और धैर्य से विश्व स्तर की तकनीक बनती है।"],"Sochho, tumhari skill 5 saal baad kaisi dikhegi — usi hisaab se aaj ek cheez seekho.":["Think, how will your skill look after 5 years — learn one thing today accordingly.","सोचिए, आपकी skill 5 साल बाद कैसी दिखेगी — उसी हिसाब से आज एक चीज़ सीखिए।"],"Sochne Wale":["Thinkers","सोचने वाले"],"Software engineer — Apollo margdarshan software":["Software engineer — Apollo guidance software","Software इंजीनियर — Apollo मार्गदर्शन software"],"South Africa / America":["","South Africa / अमेरिका"],"Space scientist — ISRO ke sansthapak":["Space scientist — founder of ISRO","अंतरिक्ष वैज्ञानिक — ISRO के संस्थापक"],"SpaceX aur Tesla ke netritva ke liye jaane jaate hain":["Known for the leadership of SpaceX and Tesla","SpaceX और Tesla के नेतृत्व के लिए जाने जाते हैं"],"Tech Legend":["","Tech Legend"],"Tencent ke sah-sansthapak":["Co-founder of Tencent","Tencent के सह-संस्थापक"],"Theoretical Physicist - Relativity":["","सैद्धांतिक भौतिक विज्ञानी - Relativity"],"Tool aisa banao jo insaan ko khushi de. Achha design sirf tez nahi, istemal me aasan bhi hota hai.":["Make a tool that gives people joy. Good design is not only fast, it is easy to use too.","साधन ऐसा बनाइए जो इंसान को ख़ुशी दे। अच्छा design सिर्फ़ तेज़ नहीं, इस्तेमाल में आसान भी होता है।"],"Turing ne mushkil ko chhote-chhote kadmon me toda, aur wahi soch aaj har computer ki neev hai. Badi problem matlab chhote hisse.":["Turing broke difficulty into small steps, and that thinking is today the foundation of every computer. A big problem means small parts.","Turing ने मुश्किल को छोटे-छोटे कदमों में तोड़ा, और वही सोच आज हर computer की नींव है। बड़ी समस्या मतलब छोटे हिस्से।"],"Two-Time Nobel Laureate - Physics & Chemistry":["","दो बार Nobel पुरस्कार विजेता - भौतिकी और रसायन"],"Udyami aur niveshak — Sun Microsystems sah-sansthapak":["Entrepreneur and investor — Sun Microsystems co-founder","उद्यमी और निवेशक — Sun Microsystems सह-संस्थापक"],"Udyami — Free/Iliad ke sansthapak":["Entrepreneur — founder of Free/Iliad","उद्यमी — Free/Iliad के संस्थापक"],"Udyogpati — Bharatiya vimanan ke agrani":["Industrialist — pioneer of Indian aviation","उद्योगपति — भारतीय विमानन के अग्रणी"],"Udyogpati — Tata samooh ke purv adhyaksh":["Industrialist — former chairman of the Tata group","उद्योगपति — Tata समूह के पूर्व अध्यक्ष"],"Udyogpati — Tata samooh ke sansthapak":["Industrialist — founder of the Tata group","उद्योगपति — Tata समूह के संस्थापक"],"Uncha star rakho aur logon ka khayal bhi. Sapna bada ho, par vyavastha roz ki mehnat se bane.":["Keep a high standard and care for people too. The dream should be big, but the system is built by daily hard work.","ऊँचा स्तर रखिए और लोगों का ख़याल भी। सपना बड़ा हो, पर व्यवस्था रोज़ की मेहनत से बने।"],"Wipro ke netritva aur shiksha daan ke liye jaane jaate hain":["Known for the leadership of Wipro and education donation","Wipro के नेतृत्व और शिक्षा दान के लिए जाने जाते हैं"],"World Wide Web ke aavishkarak":["Inventor of the World Wide Web","World Wide Web के आविष्कारक"],"Xiaomi ke sah-sansthapak":["Co-founder of Xiaomi","Xiaomi के सह-संस्थापक"],"Bansuri, piano aur baarish ki awaaz — mann shaant karne ke liye, sone se pehle bhi kaam aayegi.":["Flute, piano and rain sounds — to calm the mind, useful before sleep too.","बाँसुरी, piano और बारिश की आवाज़ — मन शांत करने के लिए, सोने से पहले भी काम आएगी।"],"Calm Mind":["","शांत मन"],"Focus Flow":["","Focus Flow"],"Lo-fi aur halki instrumental dhun, coding aur padhai ke liye. YouTube par official channels ke results khulenge.":["Lo-fi and light instrumental tunes, for coding and studies. Results from official channels will open on YouTube.","Lo-fi और हल्की instrumental धुन, coding और पढ़ाई के लिए। YouTube पर आधिकारिक channels के परिणाम खुलेंगे।"],"Motivation Charge":["","प्रेरणा ऊर्जा"],"Subah ya thakan ke time josh bharne wale gaane. Apne pasandeeda singer ke official channel se suno.":["Songs to fill energy in the morning or when tired. Listen from your favourite singer's official channel.","सुबह या थकान के समय जोश भरने वाले गाने। अपने पसंदीदा singer के आधिकारिक channel से सुनिए।"],"Sab":["All","सब"],"Photo:":["","Photo:"],"Desh:":["Country:","देश:"],"Aaj ka action:":["Today's action:","आज का action:"],"Seekh (hamare shabdon me):":["Lesson (in our words):","सीख (हमारे शब्दों में):"],"Seekh band karo ↑":["Close the lesson ↑","सीख बंद कीजिए ↑"],"Seekh padho ↓":["Read the lesson ↓","सीख पढ़िए ↓"],"YouTube search":["","YouTube खोज"],"Ruk gaya. Jab mann kare, phir shuru karo.":["Stopped. Start again whenever you feel like it.","रुक गया। जब मन करे, फिर शुरू कीजिए।"],"Saans andar lo…":["Breathe in…","साँस अंदर लीजिए…"],"Roko… shaant raho":["Hold… stay calm","रोकिए… शांत रहिए"],"Saans bahar chhodo…":["Breathe out…","साँस बाहर छोड़िए…"],"Stop breathing":["","साँस रोकिए"],"Timer ruk gaya.":["The timer stopped.","Timer रुक गया।"],"Stop eye-rest timer":["","आँख-आराम timer रोकिए"],"20 feet door dekho…":["Look 20 feet away…","20 feet दूर देखिए…"],"second bache.":["seconds left.","second बचे।"],"Ho gaya! Aankhen taazi, ab kaam par wapas.":["Done! Eyes fresh, now back to work.","हो गया! आँखें ताज़ा, अब काम पर वापस।"],"Tools khul gaye —":["Tools are open —","साधन खुल गए —"],"tak)":["until)","तक)"],"tumhare account par sakriya hai":["is active on your account","आपके खाते पर सक्रिय है"],"Provisional access shuru —":["Provisional access started —","अस्थायी पहुँच शुरू —"],"tools account par khul gaye hain":["tools are open on your account","साधन खाते पर खुल गए हैं"],"(Pro chahiye — Premium se ye nahi khulega)":["(Pro code needed — this will not open with a Premium code)","(Pro code चाहिए — Premium code से यह नहीं खुलेगा)"],"(Pro sakriya hai)":["(Pro is active)","(Pro सक्रिय है)"],"is browser me sakriya hai. Dhanyavaad!":["is active in this browser. Thank you!","इस ब्राउज़र में सक्रिय है। धन्यवाद!"],"Kul:":["Total:","कुल:"],"solved (":["solved (","हल किए ("],"Sabse pehle in par dhyaan do:":["Pay attention to these first:","सबसे पहले इन पर ध्यान दीजिए:"],"Budhvaar (Wed)":["Wednesday (Wed)","बुधवार (Wed)"],"Guruvaar (Thu)":["Thursday (Thu)","गुरुवार (Thu)"],"Mangalvaar (Tue)":["Tuesday (Tue)","मंगलवार (Tue)"],"Ravivaar (Sun)":["Sunday (Sun)","रविवार (Sun)"],"Shanivaar (Sat)":["Saturday (Sat)","शनिवार (Sat)"],"Shukravaar (Fri)":["Friday (Fri)","शुक्रवार (Fri)"],"Somvaar (Mon)":["Monday (Mon)","सोमवार (Mon)"],"Concept seekho:":["Learn the concept:","Concept सीखिए:"],"ke notes/video, phir 2 aasan problem":["notes/video, then 2 easy problems","के notes/video, फिर 2 आसान समस्या"],"Practice:":["","अभ्यास:"],"ke 3 problem, galtiyon ka note banao":["3 problems, make a note of mistakes","के 3 समस्या, गलतियों का note बनाइए"],"Revision: pichhle din ki galtiyan dobara solve karo":["Revision: solve the previous day's mistakes again","Revision: पिछले दिन की गलतियाँ दोबारा हल कीजिए"],"Gehraai:":["Depth:","गहराई:"],"ka 1 mushkil problem, 25-minute focus ke saath":["1 difficult problem, with 25-minute focus","का 1 मुश्किल समस्या, 25-मिनट focus के साथ"],"Mixed practice: purane topic +":["Mixed practice: old topic +","मिश्रित अभ्यास: पुराना विषय +"],"mila kar":["combined","मिलाकर"],"Project/portfolio: seekha hua chhote demo ya note me badlo":["Project/portfolio: turn what you learned into a small demo or note","Project/portfolio: सीखा हुआ छोटे demo या note में बदलिए"],"Halka din: sirf revision aur agle hafte ki yojana":["Light day: only revision and next week's plan","हल्का दिन: सिर्फ़ revision और अगले सप्ताह की योजना"],"Goal:":["","लक्ष्य:"],"din/week":["days/week","दिन/सप्ताह"],"minute/day ·":["minutes/day ·","मिनट/दिन ·"],"Aaram (rest day)":["Rest (rest day)","आराम (rest day)"],"min —":["min —","मिनट —"],"Niyam: chhota roz ka kaam, bade kabhi-kabhi wale kaam se jeet-ta hai. Ek din choot jaye to agle din se phir shuru, dugna bojh nahi.":["Rule: small daily work beats big occasional work. If a day is missed, start again from the next day, no double burden.","नियम: छोटा रोज़ का काम, बड़े कभी-कभी वाले काम से जीतता है। एक दिन छूट जाए तो अगले दिन से फिर शुरू, दुगना बोझ नहीं।"],"UPI ID copy ho gayi. Apne UPI app me paste karo, naam KRISHRAJ SHUKLA jaanch kar Premium ₹199 ya Pro ₹499 bhejo.":["UPI ID copied. Paste it in your UPI app, check the name KRISHRAJ SHUKLA and send Premium ₹199 or Pro ₹499.","UPI ID कॉपी हो गई। अपने UPI app में चिपकाइए, नाम KRISHRAJ SHUKLA जाँचकर Premium ₹199 या Pro ₹499 भेजिए।"],"Copy nahi hua — QR scan kar lo ya UPI button dabao.":["Could not copy — scan the QR or press the UPI button.","कॉपी नहीं हुआ — QR scan कर लीजिए या UPI बटन दबाइए।"],"(Field Lab)":["(Field Lab)","(Field Lab)"],"UPI transaction / UTR ID likho (kam se kam 6 akshar). Payment pehle Plans section ke UPI button se karo.":["Write the UPI transaction / UTR ID (at least 6 characters). First pay through the UPI button in the Plans section.","UPI transaction / UTR ID लिखिए (कम से कम 6 अक्षर)। भुगतान पहले योजना अनुभाग के UPI बटन से कीजिए।"],"Transaction ID account se jod rahe hain…":["Linking the transaction ID to your account…","Transaction ID खाते से जोड़ रहे हैं…"],"Ho gaya — provisional access tumhare account par turant shuru ho gaya hai (72 ghante). Bhugtan ki jaanch ke baad poora mahina usi account par sakriya ho jayega.":["Done — provisional access has started on your account immediately (72 hours). After payment checking, the full month will become active on the same account.","हो गया — अस्थायी पहुँच आपके खाते पर तुरंत शुरू हो गई है (72 घंटे)। भुगतान की जाँच के बाद पूरा महीना उसी खाते पर सक्रिय हो जाएगा।"],"Ye transaction ID pehle jama ho chuki hai. Agar ye tumhara bhugtan hai to Help & Feedback se batao.":["This transaction ID has already been submitted. If this is your payment, tell us through Help & Feedback.","यह transaction ID पहले जमा हो चुकी है। अगर यह आपका भुगतान है तो मदद और सुझाव से बताइए।"],"Pehle sign in karo — access tumhare account par sakriya hoga. Sign in ke baad wahi transaction ID phir jama karna.":["First sign in — access will become active on your account. After signing in, submit the same transaction ID again.","पहले साइन इन कीजिए — पहुँच आपके खाते पर सक्रिय होगी। साइन इन के बाद वही transaction ID फिर जमा कीजिए।"],"Transaction ID account me save ho gayi. Bhugtan ki jaanch ke baad access sakriya hoga.":["The transaction ID is saved in your account. Access will become active after payment checking.","Transaction ID खाते में सहेजी गई। भुगतान की जाँच के बाद पहुँच सक्रिय होगी।"],"Transaction ID jama nahi hui — internet jaanch kar phir koshish karo, ya Help & Feedback se batao.":["The transaction ID was not submitted — check the internet and try again, or tell us through Help & Feedback.","Transaction ID जमा नहीं हुई — internet जाँचकर फिर कोशिश कीजिए, या मदद और सुझाव से बताइए।"],"activation — transaction":["activation — transaction","सक्रियण — transaction"],"Namaste, Maine DhiTekhne":["Hello, I have made a UPI payment for DhiTekhne","नमस्ते, मैंने DhiTekhne"],"ke liye UPI payment kiya hai.":["for the plan.","के लिए UPI भुगतान किया है।"],"Mera email:":["My email:","मेरा email:"],"UPI transaction / UTR ID:":["","UPI transaction / UTR ID:"],"Kripya jaanch karke mere account par activation kar dijiye. Dhanyavaad.":["Please check and activate on my account. Thank you.","कृपया जाँचकर मेरे खाते पर सक्रियण कर दीजिए। धन्यवाद।"],"Account seva abhi load nahi hui — email app khul raha hai, email bhej do.":["The account service has not loaded yet — the email app is opening, send the email.","खाता सेवा अभी लोड नहीं हुई — email app खुल रहा है, email भेज दीजिए।"],"Certificate ke liye pehle Mera Profile bhar kar share karo, ya yahan naam likho — wahi naam certificate par aayega.":["For the certificate, first fill and share My Profile, or write the name here — that name will appear on the certificate.","प्रमाणपत्र के लिए पहले मेरा Profile भरकर साझा कीजिए, या यहाँ नाम लिखिए — वही नाम प्रमाणपत्र पर आएगा।"],"abhi shuruaat":["just starting","अभी शुरुआत"],"Certificate of Progress":["","प्रगति प्रमाणपत्र"],"Ye pramanit kiya jata hai ki":["This is to certify that","यह प्रमाणित किया जाता है कि"],"ne DhiTekhne par":["has on DhiTekhne","ने DhiTekhne पर"],"solve kiye hain.":["solved.","हल किए हैं।"],"Sabse mazboot topics:":["Strongest topics:","सबसे मज़बूत विषय:"],"· Ye self-progress certificate hai, kisi sanstha ki degree nahi.":["· This is a self-progress certificate, not any institution's degree.","· यह स्व-प्रगति प्रमाणपत्र है, किसी संस्था की degree नहीं।"],"Certificate taiyaar hai — Print / save as PDF dabao.":["The certificate is ready — press Print / save as PDF.","प्रमाणपत्र तैयार है — छापें / PDF सहेजें दबाइए।"],"(Planner se plan banao, phir pack download karo — plan isme jud jayega.)":["(Make a plan from the Planner, then download the pack — the plan will join it.)","(Planner से plan बनाइए, फिर pack download कीजिए — plan इसमें जुड़ जाएगा।)"],"Offline pack download ho gaya. Progress wapas laane ke liye DSA section ka Import use karo (pack ke andar ka progress bhi chalega).":["Offline pack downloaded. To bring progress back, use Import in the DSA section (the progress inside the pack will also work).","Offline pack download हो गया। प्रगति वापस लाने के लिए DSA अनुभाग का आयात इस्तेमाल कीजिए (pack के अंदर की प्रगति भी चलेगी)।"],"Situation:":["","स्थिति:"],"- Kaunsi cheez tum maan kar chal rahe ho jo galat ho sakti hai? Use likho.":["- What are you assuming that could be wrong? Write it.","- कौनसी चीज़ आप मानकर चल रहे हैं जो ग़लत हो सकती है? उसे लिखिए।"],"- Sabse sasta test kya hai jo is assumption ko tod ya saabit kare?":["- What is the cheapest test that will break or prove this assumption?","- सबसे सस्ता test क्या है जो इस धारणा को तोड़े या साबित करे?"],"- Sabse simple tareeka (threshold / niyam / haath ka hisaab) pehle banao aur measure karo.":["- Build the simplest way (threshold / rule / hand calculation) first and measure.","- सबसे सरल तरीका (threshold / नियम / हाथ का हिसाब) पहले बनाइए और नापिए।"],"- Bina baseline ke 'behtar' shabd ka koi matlab nahi.":["- Without a baseline, the word 'better' has no meaning.","- बिना baseline के 'बेहतर' शब्द का कोई मतलब नहीं।"],"- [ ] Galti ke dono prakar gine: jhootha alarm aur chooka hua case.":["- [ ] Counted both types of mistakes: false alarm and missed case.","- [ ] गलती के दोनों प्रकार गिने: झूठा alarm और छूटा हुआ मामला।"],"- [ ] Data leakage jaancha: future ki jaankari feature/note me to nahi?":["- [ ] Checked data leakage: is future information in a feature/note?","- [ ] Data leakage जाँचा: भविष्य की जानकारी feature/note में तो नहीं?"],"- [ ] Failure mode likha: sensor/data/system fail ho to kya hoga?":["- [ ] Wrote the failure mode: what will happen if sensor/data/system fails?","- [ ] विफलता रूप लिखा: sensor/data/system fail हो तो क्या होगा?"],"- [ ] Suraksha aur privacy: kisi ka niji data to nahi use ho raha?":["- [ ] Safety and privacy: is anyone's private data being used?","- [ ] सुरक्षा और गोपनीयता: किसी का निजी डेटा तो नहीं इस्तेमाल हो रहा?"],"- [ ] Doosra vyakti tumhare note se kaam dohra sakta hai?":["- [ ] Can another person repeat the work from your note?","- [ ] दूसरा व्यक्ति आपके note से काम दोहरा सकता है?"],"Samasya → kya measure kiya → baseline → kya banaya → result aur seema. Aankde wahi likho jo sach me measure kiye.":["Problem → what was measured → baseline → what was built → result and limits. Write only figures you truly measured.","समस्या → क्या नापा → baseline → क्या बनाया → परिणाम और सीमा। आँकड़े वही लिखिए जो सच में नापे।"],"Is browser me":["In this browser","इस ब्राउज़र में"],"pehle se sakriya hai.":["is already active.","पहले से सक्रिय है।"],"DhiTekhne guide: fields, problems, DSA, pathways and plans":["","DhiTekhne मार्गदर्शिका: क्षेत्र, समस्याएँ, DSA, मार्ग और योजनाएँ"],"Wanda (this site)":["Wanda (this site)","Wanda (यह site)"],"Yes — built-in knowledge works offline; online questions use free community AI endpoints or your own key. Knows DhiTekhne's 5 fields, 45 coding resources, 100 DSA problems and 5 pathway maps.":["","हाँ — अंतर्निहित ज्ञान offline काम करता है; online सवाल मुफ़्त समुदाय AI endpoints या आपकी अपनी key इस्तेमाल करते हैं। DhiTekhne के 5 क्षेत्र, 45 कोडिंग संसाधन, 100 DSA समस्याएँ और 5 मार्ग नक्शे जानती है।"],"Free tier + paid plans":["","मुफ़्त स्तर + भुगतान योजनाएँ"],"General chat, coding help, writing and brainstorming":["","सामान्य चैट, कोडिंग मदद, लिखना और विचार-मंथन"],"Online only; broad general assistant, not connected to DhiTekhne progress.":["","सिर्फ़ online; व्यापक सामान्य सहायक, DhiTekhne प्रगति से जुड़ा नहीं।"],"Google ecosystem, multimodal questions and research":["","Google ecosystem, multimodal सवाल और अनुसंधान"],"Online only; integrates with Google apps, not DhiTekhne content.":["","सिर्फ़ online; Google apps से जुड़ता है, DhiTekhne सामग्री से नहीं।"],"Long-form reasoning, coding and careful writing":["","लंबा तर्क, कोडिंग और सावधान लिखना"],"Online only; strong analysis and writing, not tied to DhiTekhne.":["","सिर्फ़ online; मज़बूत विश्लेषण और लिखना, DhiTekhne से जुड़ा नहीं।"],"Free tier + paid Pro":["","मुफ़्त स्तर + भुगतान Pro"],"Online only; good for current facts and cited links.":["","सिर्फ़ online; वर्तमान तथ्यों और उद्धृत लिंक के लिए अच्छा।"],"Web research with cited sources":["","उद्धृत स्रोतों के साथ web अनुसंधान"],"Guided tutoring for school and college subjects":["","स्कूल और कॉलेज विषयों के लिए मार्गदर्शित tutoring"],"Online only; tutor-style hints, not an engineering career explorer.":["","सिर्फ़ online; tutor-शैली संकेत, इंजीनियरिंग करियर अन्वेषक नहीं।"],"Paid (Khan Academy)":["","भुगतान (Khan Academy)"],"Code completion and chat inside your editor":["","आपके editor के अंदर code completion और चैट"],"Works in IDEs; best for writing code, not exploring fields or study maps.":["","IDE में काम करता है; कोड लिखने के लिए best, क्षेत्र या अध्ययन नक्शे खोजने के लिए नहीं।"],"Complementary — Coding Library links to freeCodeCamp videos.":["","पूरक — कोडिंग लाइब्रेरी freeCodeCamp वीडियो से जुड़ती है।"],"Free coding curriculum, projects and certifications":["","मुफ़्त कोडिंग पाठ्यक्रम, प्रोजेक्ट और प्रमाणपत्र"],"DSA interview practice":["","DSA interview अभ्यास"],"Embedded — every DSA Practice problem links to LeetCode.":["","अंतर्निहित — हर DSA अभ्यास समस्या LeetCode से जुड़ती है।"],"Coding practice and skill assessments":["","कोडिंग अभ्यास और कौशल मूल्यांकन"],"Linked from Coding Library and Field Explorer resources.":["","कोडिंग लाइब्रेरी और क्षेत्र अन्वेषक संसाधनों से जुड़ा।"],"Complementary for AI/ML portfolio projects.":["","AI/ML portfolio प्रोजेक्ट के लिए पूरक।"],"Datasets, notebooks and ML competitions":["","Datasets, notebooks और ML प्रतियोगिताएँ"],"Linked from Field Explorer as a self-study trail.":["","क्षेत्र अन्वेषक से स्व-अध्ययन रास्ते के रूप में जुड़ा।"],"Open-source computer science curriculum":["","Open-source कंप्यूटर विज्ञान पाठ्यक्रम"],"Complementary for deeper theory and credentials.":["","गहरे सिद्धांत और प्रमाणों के लिए पूरक।"],"Structured university-level courses":["","व्यवस्थित विश्वविद्यालय-स्तर पाठ्यक्रम"],"GATE exam questions and discussions":["","GATE exam सवाल और चर्चा"],"Useful for GATE CS/DA prep; the DhiTekhne Android app adds GATE drills.":["","GATE CS/DA तैयारी के लिए उपयोगी; DhiTekhne Android app GATE अभ्यास जोड़ता है।"],"GATE की तैयारी कैसे करूँ?":["How should I prepare for GATE?",""],"Python कैसे सीखूँ?":["How should I learn Python?",""],"तुम क्या कर सकती हो?":["What can you do?",""],"मुझे कौन-सी field शुरू करनी चाहिए?":["Which field should I start with?",""],"How do I learn Python?":["","GATE की तैयारी कैसे करूँ?"],"How do I prepare for GATE?":["","GATE की तैयारी कैसे करूँ?"],"What can you do?":["","तुम क्या कर सकती हो?"],"Which field should I start with?":["","मुझे कौन-सी field शुरू करनी चाहिए?"],"GATE ki taiyaari kaise karu?":["How should I prepare for GATE?","GATE की तैयारी कैसे करूँ?"],"Mujhe kaunsi field shuru karni chahiye?":["Which field should I start with?","मुझे कौन-सी field शुरू करनी चाहिए?"],"Python kaise seekhu?":["How should I learn Python?","Python कैसे सीखूँ?"],"Tum kya kar sakti ho?":["What can you do?","तुम क्या कर सकती हो?"],"Best:":["","Best:"],"Kab:":["When:","कब:"],"Keemat:":["Price:","क़ीमत:"],"Koi agent nahi mila, khoj badlo.":["No agent found, change the search.","कोई agent नहीं मिला, खोज बदलिए।"],"AI agent mile":["AI agents found","AI agent मिले"],"🔥 Trending ·":["","🔥 Trending ·"],"Taaza khabar official sroto se aa rahi hai…":["Fresh news is coming from official sources…","ताज़ा ख़बर आधिकारिक स्रोतों से आ रही है…"],"khabar · srot ka naam har card par hai":["news · the source name is on every card","ख़बर · स्रोत का नाम हर कार्ड पर है"],"🔥 Trending taaza khabar ·":["🔥 Trending fresh news ·","🔥 Trending ताज़ा ख़बर ·"],"DhiTekhne Learner":["","DhiTekhne शिक्षार्थी"],"Abhi shuruaat":["Just starting","अभी शुरुआत"],"Skills:":["","Skills:"],"Project:":["","प्रोजेक्ट:"],"Lakshya:":["Goal:","लक्ष्य:"],"Certificate ke liye ye profile share kiya hai — naam/progress certificate par aayega (Premium/Pro Plans).":["This profile is shared for the certificate — name/progress will appear on the certificate (Premium/Pro Plans).","प्रमाणपत्र के लिए यह profile साझा किया है — नाम/प्रगति प्रमाणपत्र पर आएगा (Premium/Pro योजनाएँ)।"],"DhiTekhne par seekh raha hu — From Learning to Engineering":["Learning on DhiTekhne — From Learning to Engineering","DhiTekhne पर सीख रहा हूँ — सीखने से इंजीनियरिंग तक"],"Certificate:":["","प्रमाणपत्र:"],"profile share karne par naam/progress certificate par aayega (Premium/Pro Plans, self-progress certificate).":["on sharing the profile, name/progress will appear on the certificate (Premium/Pro Plans, self-progress certificate).","profile साझा करने पर नाम/प्रगति प्रमाणपत्र पर आएगा (Premium/Pro योजनाएँ, स्व-प्रगति प्रमाणपत्र)।"],"Headline thodi saaf likho (kam se kam 8 akshar).":["Write the headline a little clearly (at least 8 characters).","Headline थोड़ी साफ़ लिखिए (कम से कम 8 अक्षर)।"],"Official source ka https link lazmi hai — bina source khabar approve nahi hoti.":["An https link of the official source is essential — news is not approved without a source.","आधिकारिक स्रोत का https लिंक ज़रूरी है — बिना स्रोत ख़बर approve नहीं होती।"],"DhiTekhne Khabar Jaanch:":["DhiTekhne News Check:","DhiTekhne ख़बर जाँच:"],"Headline:":["","शीर्षक:"],"Shreni:":["Category:","श्रेणी:"],"Source:":["","स्रोत:"],"Varnan:":["Description:","वर्णन:"],"Tumhara email app khul raha hai — wahan se bhejo. Khabar jaanch ke baad hi site par aayegi.":["Your email app is opening — send from there. News will come on the site only after checking.","आपका email app खुल रहा है — वहाँ से भेजिए। ख़बर जाँच के बाद ही site पर आएगी।"],"Sum:":["","जोड़:"],"Bahut galat koshish ho gayi.":["Too many wrong attempts.","बहुत ग़लत कोशिश हो गई।"],"second ruko, phir naya sum milega.":["seconds wait, then you will get a new sum.","second रुकिए, फिर नया जोड़ मिलेगा।"],"Ab naya sum try karo.":["Now try the new sum.","अब नया जोड़ आज़माइए।"],"Rukawat lagi hai.":["A block is in place.","रोक लगी है।"],"Naya sum diya hai. (":["A new sum is given. (","नया जोड़ दिया है। ("],"Ruko,":["Wait,","रुकिए,"],"second baki hain.":["seconds are left.","second बाकी हैं।"],"Pehle “I am not a robot” par tick karo.":["First tick “I am not a robot”.","पहले “I am not a robot” पर tick कीजिए।"],"Sum ka jawab galat hai.":["The answer to the sum is wrong.","जोड़ का जवाब ग़लत है।"],"Jaanch poori — swagat hai! ✅":["Check complete — welcome! ✅","जाँच पूरी — स्वागत है! ✅"],"Dark":["","Dark"],"Eye Comfort":["","Eye Comfort"],"Light":["","Light"],"Computer ki neev":["The foundation of computers","Computer की नींव"],"Ganit aur khagol ki neev":["The foundation of mathematics and astronomy","गणित और खगोल की नींव"],"Ganit ki pratibha":["Mathematical genius","गणित की प्रतिभा"],"Pehli programmer ki soch":["The first programmer's thinking","पहली programmer की सोच"],"Shodh me lagan":["Dedication in research","शोध में लगन"],"din ki lagan":["days of consistency","दिन की लगन"],"Ho gaya ✓":["Done ✓","हो गया ✓"],"Field Lab — asal problem":["Field Lab — real problems","Field Lab — असली समस्या"],"DSA Practice — 100 problem":["DSA Practice — 100 problems","DSA अभ्यास — 100 समस्या"],"Refreshment — Legend aur mann":["Refreshment — Legends and mind","मन-शांति — Legend और मन"],"Plans — Premium Pro":["Plans — Premium Pro","योजनाएँ — Premium Pro"],"AI Helper — 91 agent":["AI Helper — 91 agents","AI सहायक — 86 agent"],"News — taaza khabar":["News — fresh news","ख़बरें — ताज़ा ख़बर"],"Hackathon Guide":["","हैकाथॉन मार्गदर्शिका"],"Coding Lab — bhasha seekho":["Coding Lab — learn a language","Coding Lab — भाषा सीखिए"],"Startup aur Business":["Startup and Business","Startup और व्यवसाय"],"Wanda — AI dost":["Wanda — AI friend","Wanda — AI दोस्त"],"Ye nahi mila — Wanda se poochh lo, wo raasta batayegi.":["Not found — ask Wanda, she will show the way.","यह नहीं मिला — Wanda से पूछ लीजिए, वह रास्ता बताएगी।","Ye nahi mila — Wanda se poochh lijiye, wo raasta batayegi."],"Account banao":["Create an account","खाता बनाइए"],"Pehle upar “I am not a robot” tick karo aur sum ka jawab likho — phir sign in hoga.":["First tick “I am not a robot” above and write the sum's answer — then sign-in will happen.","पहले ऊपर “I am not a robot” tick कीजिए और जोड़ का जवाब लिखिए — फिर साइन इन होगा।"],"Firebase load ho raha hai — 2 second ruk kar phir dabao. Internet band ho to jaanch karo.":["Firebase is loading — wait 2 seconds and press again. If the internet is off, check it.","Firebase लोड हो रहा है — 2 second रुककर फिर दबाइए। Internet बंद हो तो जाँच कीजिए।"],"Ye email pehle se registered hai. Login karo, ya doosra email use karo.":["This email is already registered. Log in, or use another email.","यह email पहले से पंजीकृत है। Login कीजिए, या दूसरा email इस्तेमाल कीजिए।"],"Email ya password galat hai. Jaanch karke phir koshish karo.":["Email or password is wrong. Check and try again.","Email या password ग़लत है। जाँचकर फिर कोशिश कीजिए।"],"Password kamzor hai — kam se kam 6 akshar rakho.":["The password is weak — keep at least 6 characters.","Password कमज़ोर है — कम से कम 6 अक्षर रखिए।"],"Email sahi nahi laga.":["The email did not look correct.","Email सही नहीं लगा।"],"Bahut koshish ho gayi. Thodi der ruk kar phir aao.":["Too many attempts. Wait a little and come again.","बहुत कोशिश हो गई। थोड़ी देर रुककर फिर आइए।"],"Google window band ho gayi — koi baat nahi. Neeche wala “Google page par jaakar sign in karo” button dabao, ya phir se Google button dabao.":["The Google window closed — no problem. Press the “Go to the Google page and sign in” button below, or press the Google button again.","Google window बंद हो गई — कोई बात नहीं। नीचे वाला “Google पेज पर जाकर साइन इन कीजिए” बटन दबाइए, या फिर से Google बटन दबाइए।"],"Browser ne Google popup rok diya. Neeche wala “Google page par jaakar sign in karo” button dabao — wahi dusra raasta hai.":["The browser blocked the Google popup. Press the “Go to the Google page and sign in” button below — that is the other path.","ब्राउज़र ने Google popup रोक दिया। नीचे वाला “Google पेज पर जाकर साइन इन कीजिए” बटन दबाइए — वही दूसरा रास्ता है।"],"Google window pehle se khuli hai ya band ho gayi. Thoda ruk kar phir dabao, ya neeche wala redirect button use karo.":["The Google window is already open or has closed. Wait a little and press again, or use the redirect button below.","Google window पहले से खुली है या बंद हो गई। थोड़ा रुककर फिर दबाइए, या नीचे वाला redirect बटन इस्तेमाल कीजिए।"],"Internet ki dikkat hai. Connection jaanch karo.":["There is an internet problem. Check the connection.","Internet की दिक्कत है। Connection जाँच कीजिए।"],"Data save nahi hua — suraksha niyam ne roka. Owner ko batao, niyam publish karne honge.":["Data was not saved — security rules blocked it. Tell the owner; rules will have to be published.","डेटा सहेजा नहीं हुआ — सुरक्षा नियम ने रोका। मालिक को बताइए, नियम प्रकाशित करने होंगे।"],"Is website ka domain Firebase me anumati wala nahi hai. Owner: Firebase console > Authentication > Settings > Authorized domains me krishrajshukla-eng.github.io jodo.":["This website's domain is not an authorised one in Firebase. Owner: add krishrajshukla-eng.github.io in Firebase console > Authentication > Settings > Authorized domains.","इस website का domain Firebase में अनुमति वाला नहीं है। मालिक: Firebase console > Authentication > Settings > Authorized domains में krishrajshukla-eng.github.io जोड़िए।"],"Ye login tareeka Firebase me band hai. Owner: Authentication > Sign-in method me Email/Password aur Google chalu karo.":["This login method is off in Firebase. Owner: turn on Email/Password and Google in Authentication > Sign-in method.","यह login तरीका Firebase में बंद है। मालिक: Authentication > Sign-in method में Email/Password और Google चालू कीजिए।"],"Firebase apiKey sahi nahi hai. Owner: docs/firebase-config.js me apiKey jaanch karo.":["The Firebase apiKey is not correct. Owner: check the apiKey in docs/firebase-config.js.","Firebase apiKey सही नहीं है। मालिक: docs/firebase-config.js में apiKey जाँच कीजिए।"],"Ye web app Firebase me anumati wala nahi hai. Owner: appId aur authorized domain jaanch karo.":["This web app is not an authorised one in Firebase. Owner: check appId and authorised domain.","यह web app Firebase में अनुमति वाला नहीं है। मालिक: appId और अनुमति domain जाँच कीजिए।"],"Aaj ki muft seema poori ho gayi hai. Kal phir koshish karo.":["Today's free limit is complete. Try again tomorrow.","आज की मुफ़्त सीमा पूरी हो गई है। कल फिर कोशिश कीजिए।"],"Ye account band hai. Help & Feedback se batao.":["This account is closed. Tell us through Help & Feedback.","यह खाता बंद है। मदद और सुझाव से बताइए।"],"Ye email kisi aur login tareeke se juda hai. Usi tareeke se login karo.":["This email is linked to another login method. Log in with that method.","यह email किसी और login तरीके से जुड़ा है। उसी तरीके से login कीजिए।"],"Kuch gadbad hui. Phir koshish karo. (":["Something went wrong. Try again. (","कुछ गड़बड़ हुई। फिर कोशिश कीजिए। ("],"Web login ka Firebase config abhi adhoora hai —":["The web login Firebase config is still incomplete —","Web login का Firebase config अभी अधूरा है —"],"bharna baki hai (owner: FIREBASE-SETUP.md ke step se Web app jod kar docs/firebase-config.js me bharo). Tab tak app se login karo — account wahi chalega.":["is left to fill (owner: add the Web app through FIREBASE-SETUP.md steps and fill docs/firebase-config.js). Until then log in from the app — the same account will work.","भरना बाकी है (मालिक: FIREBASE-SETUP.md के चरण से Web app जोड़कर docs/firebase-config.js में भरिए)। तब तक app से login कीजिए — खाता वही चलेगा।"],"Username 3-20 akshar: sirf chhote English akshar, number, underscore.":["Username 3-20 characters: only small English letters, numbers, underscore.","Username 3-20 अक्षर: सिर्फ़ छोटे English अक्षर, number, underscore।"],"Ye username liya hua hai. Sujhaav:":["This username is taken. Suggestions:","यह username लिया हुआ है। सुझाव:"],"Ye username khali hai — tum le sakte ho.":["This username is free — you can take it.","यह username खाली है — आप ले सकते हैं।"],"Username jaanch abhi nahi ho payi, account banate samay pakki jaanch hogi.":["The username check could not happen yet; a firm check will happen when creating the account.","Username जाँच अभी नहीं हो पाई, खाता बनाते समय पक्की जाँच होगी।"],"Learner":["","शिक्षार्थी"],"Login ho gaya:":["Logged in:","Login हो गया:"],"— profile save baad me phir try hoga, account chal raha hai.":["— profile saving will be tried again later; the account is working.","— profile सहेजना बाद में फिर आज़माया जाएगा, खाता चल रहा है।"],"Account":["","खाता"],"— progress ab account se juda hai, app me bhi yahi account chalega.":["— progress is now linked to the account; the same account will work in the app too.","— प्रगति अब खाते से जुड़ी है, app में भी यही खाता चलेगा।"],"Apna naam likho.":["Write your name.","अपना नाम लिखिए।"],"Ye username abhi-abhi kisi aur ne le liya. Doosra username chuno.":["This username was just taken by someone else. Choose another username.","यह username अभी-अभी किसी और ने ले लिया। दूसरा username चुनिए।"],"Google page khul raha hai...":["The Google page is opening...","Google पेज खुल रहा है..."],"Google khul raha hai...":["Google is opening...","Google खुल रहा है..."],"Logout ho gaya.":["Logged out.","Logout हो गया।"],"Phir login karne ke liye email-password ya Google use karo.":["To log in again, use email-password or Google.","फिर login करने के लिए email-password या Google इस्तेमाल कीजिए।"],"Firebase load nahi hua — internet jaanch karo, phir page refresh karo. (":["Firebase did not load — check the internet, then refresh the page. (","Firebase लोड नहीं हुआ — internet जाँच कीजिए, फिर पेज refresh कीजिए। ("],"Coding":["","Coding"],"Code samjhna, bug dhoondhna, script likhna":["Understanding code, finding bugs, writing scripts","Code समझना, bug खोजना, script लिखना"],"Jab code ka matlab ya galti samajhni ho":["When you need to understand code's meaning or a mistake","जब code का मतलब या गलती समझनी हो"],"Free tier + Paid":["Free tier + Paid","मुफ़्त स्तर + भुगतान"],"Bada code padhna, saaf likhna, review":["Reading big code, clean writing, review","बड़ा code पढ़ना, साफ़ लिखना, review"],"Jab lambi file ya document dhyaan se padhna ho":["When a long file or document needs careful reading","जब लंबी फ़ाइल या दस्तावेज़ ध्यान से पढ़ना हो"],"Google tools ke saath kaam, multimodal sawal":["Work with Google tools, multimodal questions","Google साधनों के साथ काम, multimodal सवाल"],"Jab photo/document ke saath sawal ho":["When there is a question with a photo/document","जब photo/दस्तावेज़ के साथ सवाल हो"],"Editor me code sujhaav":["Code suggestions in the editor","Editor में code सुझाव"],"Jab VS Code me tez code likhna ho":["When you need to write code fast in VS Code","जब VS Code में तेज़ code लिखना हो"],"Paid, kuch logo ke liye free":["Paid, free for some people","भुगतान, कुछ लोगों के लिए मुफ़्त"],"AI-first code editor":["","AI-first code editor"],"Jab poore project me badlav karna ho":["When changes are needed across the whole project","जब पूरे प्रोजेक्ट में बदलाव करना हो"],"AI code editor, agent flow":["AI code editor, agent flow","AI code editor, agent flow"],"Jab editor ke andar agent chahiye":["When an agent is needed inside the editor","जब editor के अंदर agent चाहिए"],"Browser me app banana aur chalana":["Building and running apps in the browser","ब्राउज़र में app बनाना और चलाना"],"Jab bina setup chhota app banana ho":["When a small app is to be built without setup","जब बिना setup छोटा app बनाना हो"],"Software kaam ke liye agent":["Agent for software work","Software काम के लिए agent"],"Jab team ke coding kaam agent ko dene hon":["When a team's coding work is to be given to an agent","जब team के coding काम agent को देने हों"],"Paid":["","भुगतान"],"Code completion, privacy par zor":["Code completion, emphasis on privacy","Code completion, गोपनीयता पर ज़ोर"],"Jab company code ki privacy mahatvapurn ho":["When company code privacy is important","जब कंपनी code की गोपनीयता महत्वपूर्ण हो"],"AWS aur code me madad":["Help with AWS and code","AWS और code में मदद"],"Jab AWS par kaam ho":["When work is on AWS","जब AWS पर काम हो"],"Terminal se code badlav, open source":["Code changes from the terminal, open source","Terminal से code बदलाव, open source"],"Jab git repo me terminal se kaam ho":["When work is from the terminal in a git repo","जब git repo में terminal से काम हो"],"Free, apni API key lag sakti hai":["Free, your own API key may be needed","मुफ़्त, अपनी API key लग सकती है"],"Open source AI code assistant":["","Open source AI code सहायक"],"Jab apna model chun kar editor me lagana ho":["When you want to choose your model and put it in the editor","जब अपना मॉडल चुनकर editor में लगाना हो"],"Free, model ka kharch alag":["Free, model cost separate","मुफ़्त, मॉडल का ख़र्च अलग"],"Bade codebase me khoj aur jawab":["Search and answers in a big codebase","बड़े codebase में खोज और जवाब"],"Jab bade project me code dhoondhna ho":["When code needs finding in a big project","जब बड़े प्रोजेक्ट में code खोजना हो"],"Padhai":["Studies","पढ़ाई"],"Apne notes/PDF se sawal-jawab":["Question-answer from your notes/PDF","अपने notes/PDF से सवाल-जवाब"],"Jab apni kitab ke notes se padhna ho":["When you need to study from your book notes","जब अपनी किताब के notes से पढ़ना हो"],"Khan Academy ka tutor":["Khan Academy's tutor","Khan Academy का tutor"],"Jab step-by-step seekhna ho, jawab seedha na chahiye":["When you want to learn step by step, not direct answers","जब कदम-दर-कदम सीखना हो, जवाब सीधा न चाहिए"],"Paid, kuch jagah free":["Paid, free in some places","भुगतान, कुछ जगह मुफ़्त"],"Photo se homework madad":["Homework help from a photo","Photo से homework मदद"],"Jab sawal ki photo se samajhna ho":["When a question needs understanding from a photo","जब सवाल की photo से समझना हो"],"Maths sawal scan karke hal":["Scanning maths questions and solving","Maths सवाल scan करके हल"],"Jab ganit ke step dekhne hon":["When maths steps need seeing","जब गणित के चरण देखने हों"],"Ganit aur vigyaan ke pakke jawab":["Firm answers in mathematics and science","गणित और विज्ञान के पक्के जवाब"],"Jab hisaab-kitab sahi chahiye":["When calculations need to be correct","जब हिसाब-किताब सही चाहिए"],"Flashcard aur quiz banana":["Making flashcards and quizzes","Flashcard और quiz बनाना"],"Jab revision ke liye card banane hon":["When cards are needed for revision","जब revision के लिए कार्ड बनाने हों"],"Bhasha seekhna roz ke abhyaas se":["Learning a language through daily practice","भाषा सीखना रोज़ के अभ्यास से"],"Jab English ya nayi bhasha seekhni ho":["When English or a new language is to be learned","जब English या नई भाषा सीखनी हो"],"Likhna":["Writing","लिखना"],"English vyakaran aur saaf likhai":["English grammar and clean writing","English व्याकरण और साफ़ लिखाई"],"Jab email ya essay sudharna ho":["When an email or essay needs improving","जब email या essay सुधारना हो"],"Marketing copy likhna":["Writing marketing copy","Marketing copy लिखना"],"Jab vigyapan ya brand ki likhai ho":["When there is advertising or brand writing","जब विज्ञापन या brand की लिखाई हो"],"Chhoti marketing copy, vichaar":["Short marketing copy, ideas","छोटी marketing copy, विचार"],"Jab headline ya post ke vichaar chahiye":["When headline or post ideas are needed","जब headline या post के विचार चाहिए"],"Blog aur copy ka masuda":["A draft of a blog and copy","Blog और copy का मसौदा"],"Jab blog ka pehla masuda chahiye":["When a blog's first draft is needed","जब blog का पहला मसौदा चाहिए"],"Notes ka saar aur masuda":["A summary and draft of notes","Notes का सार और मसौदा"],"Jab Notion notes ko saaf karna ho":["When Notion notes need cleaning","जब Notion notes को साफ़ करना हो"],"Paid add-on":["","भुगतान add-on"],"Paraphrase aur vyakaran":["Paraphrase and grammar","Paraphrase और व्याकरण"],"Jab apni likhai dusre shabdo me karni ho":["When your writing needs other words","जब अपनी लिखाई दूसरे शब्दों में करनी हो"],"Tasveer":["Pictures","तस्वीर"],"Kalpanik tasveer banana":["Making imaginative pictures","काल्पनिक तस्वीर बनाना"],"Jab poster ya kala wali tasveer chahiye":["When a poster or art picture is needed","जब poster या कला वाली तस्वीर चाहिए"],"Baat se tasveer banana":["Making pictures from words","बात से तस्वीर बनाना"],"Jab ChatGPT ke andar tasveer banani ho":["When a picture is to be made inside ChatGPT","जब ChatGPT के अंदर तस्वीर बनानी हो"],"Paid plan me":["In a paid plan","भुगतान plan में"],"Open model se tasveer":["Pictures from an open model","खुले मॉडल से तस्वीर"],"Jab apne computer par tasveer banana ho":["When a picture is to be made on your computer","जब अपने computer पर तस्वीर बनानी हो"],"Free, computer chahiye":["Free, a computer is needed","मुफ़्त, computer चाहिए"],"Design ke liye tasveer aur badlav":["Pictures and changes for design","Design के लिए तस्वीर और बदलाव"],"Jab vyapaar ke design me istemal ho":["When it is to be used in business design","जब व्यापार के design में इस्तेमाल हो"],"Game aur design tasveerein":["Game and design pictures","Game और design तस्वीरें"],"Jab character ya game art chahiye":["When character or game art is needed","जब character या game art चाहिए"],"Tasveer me sahi akshar likhna":["Writing correct letters in a picture","तस्वीर में सही अक्षर लिखना"],"Jab poster me naam saaf chahiye":["When a name needs to be clear on a poster","जब poster में नाम साफ़ चाहिए"],"Khula tasveer model":["An open picture model","खुला तस्वीर मॉडल"],"Jab open model aazmana ho":["When an open model is to be tried","जब open model आज़माना हो"],"Free model, seva paid ho sakti hai":["Free model, the service may be paid","मुफ़्त मॉडल, सेवा भुगतान वाली हो सकती है"],"Video":["","Video"],"Baat se video banana, edit":["Making videos from words, editing","बात से video बनाना, edit"],"Jab chhota video banana ya badalna ho":["When a small video is to be made or changed","जब छोटा video बनाना या बदलना हो"],"Chhote AI video clip":["Short AI video clips","छोटे AI video clip"],"Jab reel jaisa clip banana ho":["When a reel-like clip is to be made","जब reel जैसा clip बनाना हो"],"Baat se asal jaisa video":["Real-like video from words","बात से असली जैसा video"],"Jab lamba drishya banana ho, uplabdhata desh par hai":["When a long scene is to be made; availability depends on country","जब लंबा दृश्य बनाना हो, उपलब्धता देश पर है"],"AI video banana":["Making AI videos","AI video बनाना"],"Jab harkat wala clip chahiye":["When a clip with movement is needed","जब हरकत वाला clip चाहिए"],"Video edit, caption, effect":["Video editing, captions, effects","Video edit, caption, effect"],"Jab phone par reel edit karni ho":["When a reel is to be edited on the phone","जब फ़ोन पर reel edit करनी हो"],"Bol kar video/podcast edit":["Editing video/podcasts by speaking","बोलकर video/podcast edit"],"Jab recording ka text sudhar kar edit ho":["When a recording's text needs fixing and editing","जब recording का text सुधारकर edit हो"],"Awaaz":["Voice","आवाज़"],"Asal jaisi awaaz banana":["Making real-like voices","असली जैसी आवाज़ बनाना"],"Jab video ke liye awaaz chahiye":["When a voice is needed for a video","जब video के लिए आवाज़ चाहिए"],"Boli ko text me badalna, open source":["Turning speech into text, open source","बोली को text में बदलना, open source"],"Jab recording likhni ho":["When a recording needs writing","जब recording लिखनी हो"],"Voiceover banana":["Making voiceovers","Voiceover बनाना"],"Jab prastuti ke liye awaaz chahiye":["When a voice is needed for a presentation","जब प्रस्तुति के लिए आवाज़ चाहिए"],"Baat se gaana banana":["Making a song from words","बात से गाना बनाना"],"Jab apna gaana aazmana ho":["When you want to try your own song","जब अपना गाना आज़माना हो"],"AI sangeet banana":["Making AI music","AI संगीत बनाना"],"Jab dhun aur gaana banana ho":["When a tune and song are to be made","जब धुन और गाना बनाना हो"],"Research":["","अनुसंधान"],"Srot ke saath jawab khojna":["Finding answers with sources","स्रोत के साथ जवाब खोजना"],"Jab jawab ke saath link chahiye":["When a link is needed with the answer","जब जवाब के साथ लिंक चाहिए"],"Shodh patra khojna aur saar":["Finding research papers and summaries","शोध पत्र खोजना और सार"],"Jab research paper padhne hon":["When research papers need reading","जब research paper पढ़ने हों"],"Shodh par aadharit jawab":["Answers based on research","शोध पर आधारित जवाब"],"Jab vigyaan ke sawal ka saboot chahiye":["When proof of a science question is needed","जब विज्ञान के सवाल का सबूत चाहिए"],"Shodh patra ki khoj":["Search for research papers","शोध पत्र की खोज"],"Jab paper aur uske hawale dhoondhne hon":["When papers and their citations need finding","जब paper और उनके हवाले खोजने हों"],"Data":["","डेटा"],"Data file se vishleshan aur chart":["Analysis and charts from data files","डेटा फ़ाइल से विश्लेषण और chart"],"Jab Excel/CSV se chart banana ho":["When a chart is to be made from Excel/CSV","जब Excel/CSV से chart बनाना हो"],"Spreadsheet me AI":["AI in spreadsheets","Spreadsheet में AI"],"Jab sheet ke andar vishleshan ho":["When analysis is inside a sheet","जब sheet के अंदर विश्लेषण हो"],"Data notebook aur dashboard":["Data notebooks and dashboards","डेटा notebook और dashboard"],"Jab team ke saath data ka kaam ho":["When data work is with a team","जब team के साथ डेटा का काम हो"],"Data me badlav ki khabar":["News of changes in data","डेटा में बदलाव की ख़बर"],"Jab dashboard ke badlav samajhne hon":["When dashboard changes need understanding","जब dashboard के बदलाव समझने हों"],"Report banana baat-cheet se":["Making reports through conversation","Report बनाना बातचीत से"],"Jab Microsoft Power BI me report ho":["When a report is in Microsoft Power BI","जब Microsoft Power BI में report हो"],"Paid license me":["In a paid licence","भुगतान license में"],"Khule model, code aur tark":["Open models, code and reasoning","खुले मॉडल, code और तर्क"],"Jab kam kharch me majboot model aazmana ho":["When a strong model is to be tried at low cost","जब कम ख़र्च में मज़बूत मॉडल आज़माना हो"],"Free tier + Paid API":["Free tier + Paid API","मुफ़्त स्तर + भुगतान API"],"Khule model, Europe ki company":["Open models, a European company","खुले मॉडल, Europe की कंपनी"],"Jab open model apne kaam me lagana ho":["When an open model is to be put to your work","जब open model अपने काम में लगाना हो"],"Roz ke sawal, WhatsApp/Instagram me":["Daily questions, in WhatsApp/Instagram","रोज़ के सवाल, WhatsApp/Instagram में"],"Jab phone app ke andar madad chahiye":["When help is needed inside a phone app","जब फ़ोन app के अंदर मदद चाहिए"],"Best HTML and CSS resources":["","HTML और CSS के best संसाधन"],"Best JavaScript resources":["","JavaScript के best संसाधन"],"Best Python resources":["","Python के best संसाधन"],"Build a 6-hour AI/ML study plan":["","6 घंटे का AI/ML अध्ययन plan बनाइए"],"Explain the motor fault problem":["","Motor ख़राबी समस्या समझाइए"],"Explain the street flooding problem":["","सड़क बाढ़ समस्या समझाइए"],"Explain the traffic spike problem":["","Traffic उछाल समस्या समझाइए"],"GATE ke liye study plan banao":["Make a study plan for GATE","GATE के लिए अध्ययन plan बनाइए"],"How is my DSA progress saved?":["","मेरी DSA प्रगति कैसे सहेजी जाती है?"],"How many DSA problems are there?":["","DSA समस्याएँ कितनी हैं?"],"Open the startup research section":["","Startup अनुसंधान अनुभाग खोलिए"],"Plan for AI/ML at 6 hours":["","6 घंटे पर AI/ML का plan"],"Plan for civil at 4 hours":["","4 घंटे पर civil का plan"],"Plan for computer science at 8 hours":["","8 घंटे पर computer science का plan"],"Plan for mechanical at 4 hours":["","4 घंटे पर mechanical का plan"],"Show DSA problems on arrays":["","Arrays पर DSA समस्याएँ दिखाइए"],"Show DSA problems on dynamic programming":["","Dynamic programming पर DSA समस्याएँ दिखाइए"],"Show DSA problems on graphs":["","Graphs पर DSA समस्याएँ दिखाइए"],"Show DSA problems on trees":["","Trees पर DSA समस्याएँ दिखाइए"],"Show all field problems":["","सारी क्षेत्र समस्याएँ दिखाइए"],"Show competitor comparison":["","प्रतिस्पर्धी तुलना दिखाइए"],"Show me another reflection":["","एक और विचार दिखाइए"],"What's in the free plan?":["","मुफ़्त plan में क्या है?"],"Who are your competitors?":["","आपके प्रतिस्पर्धी कौन हैं?"],"Using free keyless mode (best effort). Online answers may fall back to DhiTekhne's on-device knowledge when the public endpoint is busy.":["","मुफ़्त बिना-key mode इस्तेमाल हो रहा है (यथासंभव)। सार्वजनिक endpoint व्यस्त हो तो online जवाब DhiTekhne के उपकरण-पर ज्ञान पर लौट सकते हैं।"],"Key removed. Wanda now uses free keyless mode plus on-device DhiTekhne knowledge.":["","Key हटाई गई। Wanda अब मुफ़्त बिना-key mode और उपकरण-पर DhiTekhne ज्ञान इस्तेमाल करती है।"],"DhiTekhne — From Learning to Engineering":["","DhiTekhne — सीखने से इंजीनियरिंग तक"],"Official site ↗":["","आधिकारिक site ↗"],"Open YouTube channel":["","YouTube channel खोलिए"],"Open practice problem":["","अभ्यास समस्या खोलिए"],"Open resource":["","संसाधन खोलिए"],"Poori khabar official site par ↗":["Read the full news on the official site ↗","पूरी ख़बर आधिकारिक site पर ↗"],"Recent news":["","हाल की ख़बरें"],"Research papers":["","शोध पत्र"],"Search trends":["","Search trends"],"Web search":["","Web खोज"],"YouTube par khojo":["Search on YouTube","YouTube पर खोजिए"],"Open resource ↗":["","संसाधन खोलिए ↗"],"Open practice problem ↗":["","अभ्यास समस्या खोलिए ↗"],"Free keyless mode uses a public AI endpoint and can be busy. Paste a free key from Google AI Studio, Groq or OpenRouter for reliable online answers.":["","मुफ़्त बिना-key mode सार्वजनिक AI endpoint इस्तेमाल करता है और व्यस्त हो सकता है। भरोसेमंद online जवाबों के लिए Google AI Studio, Groq या OpenRouter से मुफ़्त key चिपकाइए।"],"Search":["","खोजिए"],"Ek DSA problem bina hint ke hal karo, phir apne shabdo me samjhao.":["Solve one DSA problem without a hint, then explain it in your own words.","एक DSA समस्या बिना hint के हल कीजिए, फिर अपने शब्दों में समझाइए।"],"Apne project ka ek chhota hissa aaj chalakar dikhao — screenshot lo.":["Run and show one small part of your project today — take a screenshot.","अपने प्रोजेक्ट का एक छोटा हिस्सा आज चलाकर दिखाइए — screenshot लीजिए।"],"SQL ki ek query likho jo do table jode, result jaancho.":["Write one SQL query that joins two tables; check the result.","SQL की एक query लिखिए जो दो table जोड़े, परिणाम जाँचिए।"],"Ek Legend card padho aur uski seekh apni copy me likho.":["Read one Legend card and write its lesson in your notebook.","एक Legend कार्ड पढ़िए और उसकी सीख अपनी copy में लिखिए।"],"GATE ke 5 sawal samay lagakar karo, galti ki wajah likho.":["Do 5 GATE questions with a timer; write the reason for mistakes.","GATE के 5 सवाल समय लगाकर कीजिए, गलती की वजह लिखिए।"],"GitHub par aaj ka kaam commit karo, saaf sandesh ke saath.":["Commit today's work on GitHub, with a clear message.","GitHub पर आज का काम commit कीजिए, साफ़ संदेश के साथ।"],"Ek AI agent ke baare me padho — wo kis kaam me sabse achha hai?":["Read about one AI agent — what work is it best at?","एक AI agent के बारे में पढ़िए — वह किस काम में सबसे अच्छा है?"],"Apne resume ki ek line sudharo: kaam, upkaran, parinaam.":["Improve one line of your resume: work, tool, result.","अपने resume की एक पंक्ति सुधारिए: काम, उपकरण, परिणाम।"],"Python me ek chhota function likho aur teen test chalao.":["Write one small function in Python and run three tests.","Python में एक छोटा function लिखिए और तीन test चलाइए।"],"News me ek technology khabar padho, srot par jaakar pakka karo.":["Read one technology news item in News; confirm it at the source.","ख़बरों में एक technology ख़बर पढ़िए, स्रोत पर जाकर पक्का कीजिए।"],"Field Lab ka ek problem chuno, uske dataset aur upkaran likho.":["Choose one Field Lab problem; write its dataset and tools.","Field Lab की एक समस्या चुनिए, उसके dataset और उपकरण लिखिए।"],"Ek dost ko aaj seekhi cheez 2 minute me samjhao.":["Explain today's learning to a friend in 2 minutes.","एक दोस्त को आज सीखी चीज़ 2 मिनट में समझाइए।"],"Interview ke ek sawal ka jawab bolkar abhyaas karo.":["Practise answering one interview question aloud.","Interview के एक सवाल का जवाब बोलकर अभ्यास कीजिए।"],"Apne kal ke lakshya ko ek line me likho aur samay tay karo.":["Write tomorrow's goal in one line and fix a time.","अपने कल के लक्ष्य को एक पंक्ति में लिखिए और समय तय कीजिए।"],"# DhiTekhne Weekly Practice Plan":["","# DhiTekhne साप्ताहिक अभ्यास Plan"],"## Pehle socho (assumptions)":["## Think first (assumptions)","## पहले सोचिए (धारणाएँ)"],"## Baseline pehle":["## Baseline first","## Baseline पहले"],"## Approach":["","## तरीका"],"## Datasets (legal, public)":["","## Datasets (कानूनी, सार्वजनिक)"],"## Tools":["","## साधन"],"## Expected output":["","## अपेक्षित output"],"## Advanced evaluation checklist":["","## Advanced मूल्यांकन checklist"],"## Portfolio kahani (5 line)":["## Portfolio story (5 lines)","## Portfolio कहानी (5 पंक्ति)"],"Choose a small test and make the assumptions visible.":["","एक छोटा परीक्षण चुनिए और धारणाओं को सामने लाइए।"],"Legend card":["Legend cards","Legend कार्ड"],"🤖 AI & Generative AI":["","🤖 AI और Generative AI"],"📊 Data Science Advanced":["","📊 Data Science Advanced"],"💹 Finance & FinTech":["","💹 Finance और FinTech"],"🛡️ Cybersecurity":["","🛡️ Cybersecurity"],"☁️ Cloud & DevOps":["","☁️ Cloud और DevOps"],"🦾 Robotics & IoT":["","🦾 Robotics और IoT"],"⛓️ Blockchain & Web3":["","⛓️ Blockchain और Web3"],"🧬 HealthTech & Bioinformatics":["","🧬 HealthTech और Bioinformatics"],"🚀 SpaceTech":["","🚀 SpaceTech"],"User reviews — asal, jaanch ke baad":["User reviews — real, shown after checking","उपयोगकर्ता reviews — असली, जाँच के बाद"],"Yahan sirf asal user ke review dikhte hain. Review pehle jaanch ki kataar me jata hai; owner approve kare tabhi yahan dikhta hai. Koi nakli review nahi hai.":["Only real user reviews are shown here. A review first goes to the checking queue; it appears here only after the owner approves it. There are no fake reviews.","यहाँ सिर्फ़ असली उपयोगकर्ताओं के reviews दिखते हैं। Review पहले जाँच की कतार में जाता है; मालिक approve करे तभी यहाँ दिखता है। कोई नकली review नहीं है।"],"Review load ho rahe hain…":["Reviews are loading…","Reviews load हो रहे हैं…"],"Review abhi load nahi hue — internet jaanch kar phir koshish karo.":["Reviews could not be loaded yet — check your internet and try again.","Reviews अभी load नहीं हुए — internet जाँचकर फिर कोशिश कीजिए।"],"Abhi koi review nahi — pehle aap dijiye.":["No reviews yet — be the first to give one.","अभी कोई review नहीं — पहले आप दीजिए।"],"Tumhara review":["Your review","आपका review"],"Tumhara review approve ho gaya hai — yahan sabko dikh raha hai.":["Your review is approved — everyone can see it here.","आपका review approve हो गया है — यहाँ सबको दिख रहा है।"],"Tumhara review approve nahi hua. Use hata kar naya review bhej sakte ho.":["Your review was not approved. You can remove it and send a new review.","आपका review approve नहीं हुआ। उसे हटाकर नया review भेज सकते हैं।"],"Tumhara review jaanch me hai — owner approve karega tab sabko dikhega.":["Your review is being checked — everyone will see it after the owner approves it.","आपका review जाँच में है — मालिक approve करेगा तब सबको दिखेगा।"],"Apna review hatao":["Remove my review","अपना review हटाइए"],"Review hat gaya. Ab naya review bhej sakte ho.":["Your review has been removed. You can now send a new review.","Review हट गया। अब नया review भेज सकते हैं।"],"Review hataya nahi gaya — phir koshish karo.":["Your review could not be removed — please try again.","Review हटाया नहीं गया — फिर कोशिश कीजिए।"],"Apna review do":["Give your review","अपना review दीजिए"],"Review dene ke liye pehle sign in karo. Ek account se ek hi review jata hai.":["Sign in first to give a review. One account can send only one review.","Review देने के लिए पहले sign in कीजिए। एक खाते से एक ही review जाता है।"],"Sign in karo":["Sign in","Sign in कीजिए"],"Star chuno":["Choose stars","Star चुनिए"],"Apna review likho":["Write your review","अपना review लिखिए"],"DhiTekhne me kya achha laga, kya sudharna chahiye — apne shabdo me likho":["What you liked in DhiTekhne and what should improve — write in your own words","DhiTekhne में क्या अच्छा लगा, क्या सुधारना चाहिए — अपने शब्दों में लिखिए"],"Star chuno aur review likho — dono zaroori hain.":["Choose stars and write your review — both are needed.","Star चुनिए और review लिखिए — दोनों ज़रूरी हैं।"],"Tumhara review pehle se hai — ek account se ek hi review jata hai. Naya dena ho to pehle purana hatao.":["You already have a review — one account can send only one review. Remove the old one first to give a new one.","आपका review पहले से है — एक खाते से एक ही review जाता है। नया देना हो तो पहले पुराना हटाइए।"],"Dhanyavaad! Tumhara review jaanch ki kataar me gaya — approve hone par yahan dikhega.":["Thank you! Your review has gone to the checking queue — it will appear here once approved.","धन्यवाद! आपका review जाँच की कतार में गया — approve होने पर यहाँ दिखेगा।"],"Review nahi gaya — suraksha niyam ne roka. Owner ko batao, niyam publish karne honge.":["Your review was not sent — the security rules blocked it. Tell the owner; the rules need to be published.","Review नहीं गया — सुरक्षा नियम ने रोका। मालिक को बताइए, नियम publish करने होंगे।"],"Review nahi gaya — internet ya sign-in jaanch kar phir koshish karo.":["Your review was not sent — check your internet or sign-in and try again.","Review नहीं गया — internet या sign-in जाँचकर फिर कोशिश कीजिए।"],"Bheja ja raha hai…":["Sending…","भेजा जा रहा है…"],"Review bhejo":["Send review","Review भेजिए"],"Sawaal khojo":["Search questions", "सवाल खोजिए"],"Koi sawaal nahi mila — neeche form se poochh lo.":["No question matched — ask using the form below.", "कोई सवाल नहीं मिला — नीचे form से पूछ लीजिए।"],"Jawab kab milega?":["When will I get a reply?", "जवाब कब मिलेगा?"],"Aam taur par 2–3 kaam wale din me jawab dene ki koshish karte hain. Ye pakka vaada nahi hai — chhoti team hai, par har sandesh padha jata hai.":["We usually try to reply within 2–3 working days. That is not a firm promise — we are a small team, but every message is read.", "आम तौर पर 2–3 काम वाले दिन में जवाब देने की कोशिश करते हैं। यह पक्का वादा नहीं है — छोटी team है, पर हर संदेश पढ़ा जाता है।"],"Bhejne se pehle":["Before you send", "भेजने से पहले"],"Kya hua, kahan hua aur kis device par — itna likho to sudhaar tez hoga. Password ya OTP kabhi mat bhejo.":["Write what happened, where, and on which device — that makes the fix faster. Never send a password or OTP.", "क्या हुआ, कहाँ हुआ और किस device पर — इतना लिखिए तो सुधार तेज़ होगा। Password या OTP कभी मत भेजिए।"],"⭐ Asal user reviews — jaanch ke baad hi dikhte hain, nakli testimonial nahi · Apna review do →":["⭐ Real user reviews — shown only after checking, never fake testimonials · Write your review →","⭐ असली user reviews — जाँच के बाद ही दिखते हैं, नकली testimonial नहीं · अपना review दीजिए →"],"LIVE NEWS":["LIVE NEWS","LIVE समाचार"],"Real engineering problem solve karo, guided practice karo, aur college se first job tak ka saaf raasta banao — ek hi jagah.":["Solve real engineering problems, practise with guidance, and build a clear path from college to your first job — in one place.", "असली engineering समस्या हल कीजिए, मार्गदर्शन के साथ अभ्यास कीजिए, और college से पहली नौकरी तक का साफ़ रास्ता बनाइए — एक ही जगह।"],"Start your first Field Lab":["Start your first Field Lab", "अपना पहला Field Lab शुरू कीजिए"],"About the name":["About the name", "नाम के बारे में"],"🧪 Real problem, real kaam":["🧪 Real problem, real work", "🧪 असली समस्या, असली काम"],"Field Lab me asal engineering problem se shuru karo, sirf theory nahi.":["Start with a real engineering problem in Field Lab, not just theory.", "Field Lab में असली engineering समस्या से शुरुआत कीजिए, सिर्फ़ theory नहीं।"],"🎯 Practice aur progress":["🎯 Practice and progress", "🎯 अभ्यास और प्रगति"],"DSA, coding aur GATE practice — progress save hota hai, report banti hai.":["DSA, coding and GATE practice — progress is saved and a report is built.", "DSA, coding और GATE अभ्यास — प्रगति सहेजी जाती है और report बनती है।"],"💼 Career raasta saaf":["💼 A clear career path", "💼 साफ़ career रास्ता"],"College se first job tak step-by-step pathway, hackathon aur khabar ke saath.":["A step-by-step pathway from college to your first job, with hackathons and news.", "College से पहली नौकरी तक चरण-दर-चरण रास्ता, hackathon और ख़बर के साथ।"],"1. Problem chuno":["1. Choose a problem", "1. समस्या चुनिए"],"Field Lab me apne field ki asal problem lo.":["Take a real problem from your field in Field Lab.", "Field Lab में अपने क्षेत्र की असली समस्या लीजिए।"],"2. Seekho aur practice karo":["2. Learn and practise", "2. सीखिए और अभ्यास कीजिए"],"Guide, video aur sawal — Wanda madad ke liye hai.":["Guides, videos and questions — Wanda is there to help.", "Guide, video और सवाल — Wanda मदद के लिए है।"],"3. Kaam dikhao":["3. Show your work", "3. अपना काम दिखाइए"],"Progress report aur project saboot ke roop me rakho.":["Keep your progress report and project as proof.", "अपनी progress report और project सबूत के रूप में रखिए।"],"Free ₹0 — core learning hamesha free · Premium ₹199/month · Pro ₹499/month · Plans dekho →":["Free ₹0 — core learning always free · Premium ₹199/month · Pro ₹499/month · See plans →", "Free ₹0 — core learning हमेशा मुफ़्त · Premium ₹199/महीना · Pro ₹499/महीना · योजनाएँ देखिए →"],"✅ Khabar sirf official srot se, source aur link ke saath":["✅ News only from official sources, with source and link", "✅ ख़बर सिर्फ़ आधिकारिक स्रोत से, source और link के साथ"],"✅ Review sirf asal user ka, jaanch ke baad — nakli testimonial, learner count ya partner logo nahi":["✅ Reviews only from real users, after checking — no fake testimonials, learner counts or partner logos", "✅ Review सिर्फ़ असली user का, जाँच के बाद — नकली testimonial, learner count या partner logo नहीं"],"✅ Password kabhi log nahi hota, data tumhara hai":["✅ Passwords are never logged, your data is yours", "✅ Password कभी log नहीं होता, data आपका है"],"✅ Refreshment matlab padhai ke beech mann halka — Legend seekh, Mind Chill aur playlist":["✅ Refreshment means a lighter mind between study — Legend lessons, Mind Chill and playlists", "✅ Refreshment मतलब पढ़ाई के बीच मन हल्का — Legend सीख, Mind Chill और playlist"],"Review kaise dikhta hai?":["How does a review appear?", "Review कैसे दिखता है?"],"Sirf asal user ka review, owner ki jaanch ke baad. Nakli testimonial kabhi nahi.":["Only a real user's review, after the owner's check. Never a fake testimonial.", "सिर्फ़ असल user का review, मालिक की जाँच के बाद। नकली testimonial कभी नहीं।"],"Apni baat thodi aur saaf likho — kam se kam 10 akshar.":["Please write a little more clearly — at least 10 characters.", "अपनी बात थोड़ी और साफ़ लिखिए — कम से कम 10 अक्षर।"],"Email app khul gaya — wahan Send dabana hai, tabhi sandesh jayega. Jawab aam taur par 2–3 kaam wale din me dene ki koshish karte hain.":["Your email app has opened — press Send there, only then will the message go. We usually try to reply within 2–3 working days.", "Email app खुल गया — वहाँ Send दबाना है, तभी संदेश जाएगा। जवाब आम तौर पर 2–3 काम वाले दिन में देने की कोशिश करते हैं।"]};
      /* Download/Plans sachchai wali nayi strings (2026-12-19): DF_TR me jod/override. */
      Object.assign(DF_TR, {"DhiTekhne ke interactive tools (DSA practice, Field Lab, Refreshment, Wanda) ke liye JavaScript chahiye. Android app ke liye latest release page kholo aur wahan maujood APK asset par tap karo:": ["DhiTekhne's interactive tools (DSA practice, Field Lab, Refreshment, Wanda) need JavaScript. For the Android app, open the latest release page and tap the APK asset there:", "DhiTekhne के इंटरैक्टिव साधनों (DSA अभ्यास, Field Lab, Refreshment, Wanda) के लिए JavaScript चाहिए। Android ऐप के लिए नवीनतम रिलीज़ पेज खोलिए और वहाँ मौजूद APK फ़ाइल पर टैप कीजिए:"], "DhiTekhne repository aur website isi naam se hain. Android app DhiTekhne-Android.apk naam se latest release page se download karein.": ["The DhiTekhne repository and website use this name. Download the Android app as DhiTekhne-Android.apk from the latest release page.", "DhiTekhne repository और website इसी नाम से हैं। Android ऐप DhiTekhne-Android.apk नाम से नवीनतम रिलीज़ पेज से डाउनलोड कीजिए।"], "📥 App download me dikkat hai?": ["📥 Trouble downloading the app?", "📥 ऐप डाउनलोड में दिक्कत है?"], "Download button latest release page kholta hai. Wahan Assets me maujood APK file par tap karke download karein — file lagbhag 6 MB hai. 1) Link ko Chrome browser me kholo (kisi app ke andar wale browser me download ruk sakta hai). 2) Download ke baad purana DhiTekhne app pehle hatao, phir naya lagao. 3) Phone \"unknown app\" poochhe to sirf is file ke liye anumati do. Phir bhi ruke to": ["The download button opens the latest release page. Tap the APK file under Assets there to download it — the file is about 6 MB. 1) Open the link in the Chrome browser (downloads can stop inside an in-app browser). 2) After downloading, remove the old DhiTekhne app first, then install the new one. 3) If the phone asks about an \"unknown app\", allow it only for this file. If it still stops, open the", "Download बटन नवीनतम रिलीज़ पेज खोलता है। वहाँ Assets में मौजूद APK फ़ाइल पर टैप करके डाउनलोड कीजिए — फ़ाइल लगभग 6 MB है। 1) लिंक को Chrome ब्राउज़र में खोलिए (किसी ऐप के अंदर वाले ब्राउज़र में डाउनलोड रुक सकता है)। 2) डाउनलोड के बाद पुराना DhiTekhne ऐप पहले हटाइए, फिर नया लगाइए। 3) फ़ोन \"unknown app\" पूछे तो सिर्फ़ इस फ़ाइल के लिए अनुमति दीजिए। फिर भी रुके तो"], "latest release page": ["", "नवीनतम रिलीज़ पेज"], "dobara kholo, ya Help & Feedback me batao.": ["again, or tell us in Help & Feedback.", "दोबारा खोलिए, या मदद और सुझाव में बताइए।"], "Core learning is free. Premium is ₹199/month and Pro is ₹499/month. Sign in, complete the manual UPI payment, then submit your transaction / UTR ID below: 72-hour provisional access starts on your account immediately (web + app). After the owner verifies the payment and approves, the full 30 days are activated on the same account. New customers do not need an activation code. Nothing is charged automatically, and no card checkout is connected yet (Razorpay is planned).": ["", "मुख्य सीख मुफ़्त है। Premium ₹199/महीना और Pro ₹499/महीना है। साइन इन कीजिए, manual UPI भुगतान पूरा कीजिए, फिर नीचे अपना transaction / UTR ID जमा कीजिए: 72 घंटे की अस्थायी पहुँच आपके खाते पर तुरंत शुरू हो जाती है (web + app)। मालिक के भुगतान जाँचकर approve करने पर पूरे 30 दिन उसी खाते पर सक्रिय हो जाते हैं। नए ग्राहक को activation code नहीं चाहिए। कुछ भी अपने आप नहीं कटता, और अभी कोई card checkout जुड़ा नहीं है (Razorpay की योजना है)।", "Core learning free hai. Premium ₹199/month aur Pro ₹499/month hai. Sign in karke manual UPI payment poora karein, phir neeche apna transaction / UTR ID jama karein: 72 ghante ka provisional access account par turant shuru ho jata hai (web + app). Owner ke bhugtan verify karke approve karne par poore 30 din usi account par sakriya ho jate hain. Naye grahak ko activation code nahi chahiye. Kuch bhi apne aap nahi kat-ta, aur abhi koi card checkout juda nahi hai (Razorpay ki yojana hai)."], "Galat bhugtan ho gaya ho, ya bhugtan ke baad account par access sakriya na hua ho, to 7 din ke andar Help & Feedback se transaction ID ke saath likhein — jaanch ke baad uchit refund UPI par wapas kiya jayega. Cancel karna ho to agle mahine renew na karein; core learning hamesha free rahegi, koi bandish nahi.": ["If a wrong payment was made, or access was not activated on your account after payment, write within 7 days through Help & Feedback with the transaction ID — after checking, an appropriate refund will be returned via UPI. To cancel, simply do not renew next month; core learning will always stay free, with no lock-in.", "ग़लत भुगतान हो गया हो, या भुगतान के बाद खाते पर पहुँच सक्रिय न हुई हो, तो 7 दिन के अंदर मदद और सुझाव से transaction ID के साथ लिखें — जाँच के बाद उचित वापसी UPI पर की जाएगी। रद्द करना हो तो अगले महीने renew न करें; मुख्य सीख हमेशा मुफ़्त रहेगी, कोई बंधन नहीं।"], "payment ke baad sign in karke neeche form me apna account email aur UPI transaction / UTR ID jama karo — 72 ghante ka provisional access account par turant shuru hoga (web + app).": ["after payment, sign in and submit your account email and UPI transaction / UTR ID in the form below — 72-hour provisional access will start on your account immediately (web + app).", "भुगतान के बाद साइन इन करके नीचे form में अपना खाता email और UPI transaction / UTR ID जमा कीजिए — 72 घंटे की अस्थायी पहुँच खाते पर तुरंत शुरू होगी (web + app)।"], "owner bhugtan verify karke approve karega to poore 30 din usi account par sakriya ho jayenge; naye grahak ko activation code nahi chahiye. Ye nakli checkout nahi, asal manual UPI raasta hai.": ["once the owner verifies the payment and approves, the full 30 days will be activated on the same account; new customers do not need an activation code. This is not a fake checkout, it is a real manual UPI path.", "मालिक भुगतान जाँचकर approve करेगा तो पूरे 30 दिन उसी खाते पर सक्रिय हो जाएँगे; नए ग्राहक को activation code नहीं चाहिए। यह नकली checkout नहीं, असली manual UPI रास्ता है।"], "Purana activation code (sirf legacy website unlock ke liye)": ["Old activation code (legacy website unlock only)", "पुराना activation code (सिर्फ़ legacy website unlock के लिए)"], "Purane code se is browser par tools kholo": ["Unlock tools on this browser with an old code", "पुराने code से इस ब्राउज़र पर साधन खोलिए"], "(Pro chahiye)": ["(Pro needed)", "(Pro चाहिए)"], "(Pro chahiye — Premium se ye nahi khulega)": ["(Pro needed — this will not open with Premium)", "(Pro चाहिए — Premium से यह नहीं खुलेगा)"], "Naye grahak ke liye activation code zaroori nahi hai — access sign-in account par milta hai (web + app): transaction ID jama karte hi 72 ghante ka provisional access, aur owner ke verify karke approve karne par poore 30 din usi account par. Upar wala purana code sirf legacy website unlock hai aur is browser me save hota hai. Razorpay checkout baad me judega — tab tak manual UPI + owner verification hi tareeka hai.": ["New customers do not need an activation code — access is given on the signed-in account (web + app): 72-hour provisional access as soon as the transaction ID is submitted, and the full 30 days on the same account after the owner verifies and approves. The old code above is only a legacy website unlock and is saved in this browser. Razorpay checkout will be added later — until then manual UPI + owner verification is the way.", "नए ग्राहक के लिए activation code ज़रूरी नहीं है — पहुँच साइन-इन खाते पर मिलती है (web + app): transaction ID जमा करते ही 72 घंटे की अस्थायी पहुँच, और मालिक के जाँचकर approve करने पर पूरे 30 दिन उसी खाते पर। ऊपर वाला पुराना code सिर्फ़ legacy website unlock है और इसी ब्राउज़र में सहेजा जाता है। Razorpay checkout बाद में जुड़ेगा — तब तक manual UPI + मालिक जाँच ही तरीका है।"], "DSA progress and planner are saved only in this browser (localStorage). Premium access aapke sign-in account se judta hai (web + app); purana legacy activation code sirf is browser me save hota hai.": ["DSA progress and planner are saved only in this browser (localStorage). Premium access is linked to your signed-in account (web + app); an old legacy activation code is saved only in this browser.", "DSA प्रगति और planner सिर्फ़ इसी ब्राउज़र में सहेजे जाते हैं (localStorage)। Premium पहुँच आपके साइन-इन खाते से जुड़ती है (web + app); पुराना legacy activation code सिर्फ़ इसी ब्राउज़र में सहेजा जाता है।", "DSA progress aur planner sirf is browser me save hote hain (localStorage). Premium access aapke sign-in account se judta hai (web + app); purana legacy activation code sirf is browser me save hota hai."], "DhiTekhne seekhne ka platform hai; hum naukri, placement ya internship ki koi guarantee nahi dete. Certificate self-progress ka saboot hai, degree nahi. Core learning free hai; Premium ₹199/month aur Pro ₹499/month hai. Premium payment manual UPI se hota hai — sign in karke transaction / UTR ID jama karte hi 72 ghante ka provisional access account par milta hai (web + app), aur owner ke bhugtan verify karke approve karne par poore 30 din usi account par sakriya hote hain. Naye grahak ko activation code nahi chahiye; purana code sirf legacy website unlock hai. Poori shartein:": ["DhiTekhne is a learning platform; we give no guarantee of a job, placement or internship. The certificate is proof of self-progress, not a degree. Core learning is free; Premium is ₹199/month and Pro is ₹499/month. Premium payment is by manual UPI — on signing in and submitting the transaction / UTR ID, 72-hour provisional access is given on the account (web + app), and after the owner verifies the payment and approves, the full 30 days are activated on the same account. New customers do not need an activation code; an old code is only a legacy website unlock. Full terms:", "DhiTekhne सीखने का मंच है; हम नौकरी, placement या internship की कोई गारंटी नहीं देते। प्रमाणपत्र स्व-प्रगति का सबूत है, degree नहीं। मुख्य सीख मुफ़्त है; Premium ₹199/महीना और Pro ₹499/महीना है। Premium भुगतान manual UPI से होता है — साइन इन करके transaction / UTR ID जमा करते ही 72 घंटे की अस्थायी पहुँच खाते पर मिलती है (web + app), और मालिक के भुगतान जाँचकर approve करने पर पूरे 30 दिन उसी खाते पर सक्रिय होते हैं। नए ग्राहक को activation code नहीं चाहिए; पुराना code सिर्फ़ legacy website unlock है। पूरी शर्तें:"], "Premium tools neeche isi page par chalte hain. Core learning free hai; Premium ₹199/month hai. Payment manual UPI se hota hai: sign in karke Plans section ke UPI button se bhugtan karo, phir transaction / UTR ID jama karo — 72 ghante ka provisional access account par turant shuru hoga (web + app). Owner bhugtan verify karke approve karega to poore 30 din usi account par sakriya ho jayenge. Naye grahak ko activation code nahi chahiye.": ["Premium tools run below on this same page. Core learning is free; Premium is ₹199/month. Payment is by manual UPI: sign in, pay through the UPI button in the Plans section, then submit the transaction / UTR ID — 72-hour provisional access will start on your account immediately (web + app). Once the owner verifies the payment and approves, the full 30 days will be activated on the same account. New customers do not need an activation code.", "Premium साधन नीचे इसी पेज पर चलते हैं। मुख्य सीख मुफ़्त है; Premium ₹199/महीना है। भुगतान manual UPI से होता है: साइन इन करके योजना अनुभाग के UPI बटन से भुगतान कीजिए, फिर transaction / UTR ID जमा कीजिए — 72 घंटे की अस्थायी पहुँच खाते पर तुरंत शुरू होगी (web + app)। मालिक भुगतान जाँचकर approve करेगा तो पूरे 30 दिन उसी खाते पर सक्रिय हो जाएँगे। नए ग्राहक को activation code नहीं चाहिए।"], "Pro me Field Lab ke har problem ka deep playbook aur advanced evaluation checklist milta hai — assumptions, baseline, metrics, failure modes aur portfolio kahani. Pro ₹499/month hai aur activation Premium jaisa hi hai: sign in, manual UPI, transaction / UTR ID jama karte hi 72 ghante ka provisional access account par (web + app), owner ke verify karke approve karne par poore 30 din usi account par. Naye grahak ko activation code nahi chahiye.": ["In Pro you get a deep playbook and advanced evaluation checklist for every Field Lab problem — assumptions, baseline, metrics, failure modes and portfolio story. Pro is ₹499/month and activation is like Premium: sign in, manual UPI, 72-hour provisional access on your account (web + app) as soon as the transaction / UTR ID is submitted, and the full 30 days on the same account after the owner verifies and approves. New customers do not need an activation code.", "Pro में Field Lab की हर समस्या की गहरी playbook और advanced मूल्यांकन checklist मिलती है — धारणाएँ, baseline, metrics, विफलता रूप और portfolio कहानी। Pro ₹499/महीना है और सक्रियण Premium जैसा ही है: साइन इन, manual UPI, transaction / UTR ID जमा करते ही 72 घंटे की अस्थायी पहुँच खाते पर (web + app), मालिक के जाँचकर approve करने पर पूरे 30 दिन उसी खाते पर। नए ग्राहक को activation code नहीं चाहिए।"], "Sahi account email likho — wahi email jo sign in me use kiya hai; access usi account par sakriya hoga.": ["Write the correct account email — the same email you used to sign in; access will be activated on that account.", "सही खाता email लिखिए — वही email जो साइन इन में इस्तेमाल किया है; पहुँच उसी खाते पर सक्रिय होगी।"], "Purane code ka format sahi nahi laga. Legacy website code aisa hota hai: DF-PREM-XXXXXX ya DF-PRO-XXXXXX. Naye grahak ko code nahi chahiye — sign in karke transaction ID jama karein.": ["The old code format did not look right. A legacy website code looks like: DF-PREM-XXXXXX or DF-PRO-XXXXXX. New customers do not need a code — sign in and submit the transaction ID.", "पुराने code का प्रारूप सही नहीं लगा। Legacy website code ऐसा होता है: DF-PREM-XXXXXX या DF-PRO-XXXXXX। नए ग्राहक को code नहीं चाहिए — साइन इन करके transaction ID जमा कीजिए।"], "Ye Pro tool hai — Pro access account par sakriya hone par khulega. Plans me sign in karke transaction ID jama karein; naye grahak ko activation code nahi chahiye.": ["This is a Pro tool — it will open when Pro access is active on your account. Sign in in Plans and submit the transaction ID; new customers do not need an activation code.", "यह Pro साधन है — Pro पहुँच खाते पर सक्रिय होने पर खुलेगा। योजना में साइन इन करके transaction ID जमा कीजिए; नए ग्राहक को activation code नहीं चाहिए।"], "Tools band hain. Sign in karke transaction ID jama karo — naye grahak ko activation code nahi chahiye; purana code sirf legacy website unlock hai.": ["Tools are closed. Sign in and submit the transaction ID — new customers do not need an activation code; an old code is only a legacy website unlock.", "साधन बंद हैं। साइन इन करके transaction ID जमा कीजिए — नए ग्राहक को activation code नहीं चाहिए; पुराना code सिर्फ़ legacy website unlock है।"]});
      /* AI Helper 91 agents (2026-12-19): naye agent strings ka anuvaad. */
      Object.assign(DF_TR, {"Baat-cheet se poora web app banana, hosting ke saath": ["Building a complete web app from chat, with hosting", "बातचीत से पूरा web app बनाना, hosting के साथ"], "Jab bina zyada code likhe app ka pehla roop banana ho": ["When you want a first version of an app without writing much code", "जब ज़्यादा code लिखे बिना app का पहला रूप बनाना हो"], "Browser me hi app banana aur chalana": ["Building and running an app right in the browser", "ब्राउज़र में ही app बनाना और चलाना"], "Jab jaldi prototype bana kar dekhna ho": ["When you want to build a quick prototype and see it", "जब जल्दी prototype बनाकर देखना हो"], "Website ka design aur React UI banana": ["Creating website designs and React UI", "Website का design और React UI बनाना"], "Jab page ka sundar interface jaldi chahiye": ["When you need a polished page interface quickly", "जब page का सुंदर interface जल्दी चाहिए"], "Terminal/editor me code likhna, test chalana, bug sudharna": ["Writing code, running tests and fixing bugs in the terminal/editor", "Terminal/editor में code लिखना, test चलाना, bug सुधारना"], "Jab poore project me agent se coding kaam karwana ho": ["When an agent should do coding work across a whole project", "जब पूरे project में agent से coding का काम करवाना हो"], "Coding kaam agent ko dekar review karna": ["Delegating coding tasks to an agent and reviewing them", "Coding का काम agent को देकर review करना"], "Jab bug fix ya feature ka masuda agent se banwana ho": ["When you want an agent to draft a bug fix or feature", "जब bug fix या feature का मसौदा agent से बनवाना हो"], "Gemini model aazmana, prompt aur API key banana": ["Trying Gemini models, building prompts and API keys", "Gemini model आज़माना, prompt और API key बनाना"], "Jab apne app ke liye Gemini API parikshan karna ho": ["When you want to test the Gemini API for your app", "जब अपने app के लिए Gemini API का परीक्षण करना हो"], "IntelliJ/PyCharm jaise IDE me code madad": ["Code help inside IDEs like IntelliJ and PyCharm", "IntelliJ/PyCharm जैसे IDE में code मदद"], "Jab JetBrains IDE me kaam karte hon": ["When you work in a JetBrains IDE", "जब JetBrains IDE में काम करते हों"], "Sawal-jawab, code aur taaza jaankari par baat": ["Questions, code and discussion of current information", "सवाल-जवाब, code और ताज़ा जानकारी पर बात"], "Jab X (Twitter) se judi taaza baat par sawal ho": ["When your question relates to current discussion on X (Twitter)", "जब X (Twitter) से जुड़ी ताज़ा बात पर सवाल हो"], "Roz ke sawal, likhna aur khoj me madad": ["Help with daily questions, writing and search", "रोज़ के सवाल, लिखना और खोज में मदद"], "Jab Windows/Edge ke andar madad chahiye": ["When you want help inside Windows or Edge", "जब Windows/Edge के अंदर मदद चाहिए"], "Photo se khoj, anuvaad aur pehchan": ["Search, translation and recognition from photos", "Photo से खोज, अनुवाद और पहचान"], "Jab tasveer me likha ya dikhai dene wala samajhna ho": ["When you want to understand text or objects in a picture", "जब तस्वीर में लिखा या दिखाई देने वाला समझना हो"], "DhiTekhne ke andar padhai, coding, GATE aur career madad, awaaz ke saath": ["Study, coding, GATE and career help inside DhiTekhne, with voice", "DhiTekhne के अंदर पढ़ाई, coding, GATE और career मदद, आवाज़ के साथ"], "Jab Hindi, Hinglish ya English me apne course se juda sawal poochhna ho": ["When you want to ask a course-related question in Hindi, Hinglish or English", "जब Hindi, Hinglish या English में अपने course से जुड़ा सवाल पूछना हो"], "Sateek anuvaad, khaas kar European bhashao me": ["Accurate translation, especially for European languages", "सटीक अनुवाद, ख़ासकर यूरोपीय भाषाओं में"], "Jab document ka bharosemand anuvaad chahiye": ["When you need a reliable document translation", "जब document का भरोसेमंद अनुवाद चाहिए"], "Chhoti copy, email aur post ka masuda": ["Drafts of short copy, emails and posts", "छोटी copy, email और post का मसौदा"], "Jab kam kharch me likhai ka pehla masuda chahiye": ["When you want a first writing draft at low cost", "जब कम खर्च में लिखाई का पहला मसौदा चाहिए"], "Kahani aur upanyas likhne me madad": ["Help with writing stories and novels", "कहानी और उपन्यास लिखने में मदद"], "Jab fiction ka drishya ya sanvaad atka ho": ["When a fiction scene or dialogue is stuck", "जब fiction का दृश्य या संवाद अटका हो"], "Poster, presentation aur social design banana": ["Making posters, presentations and social designs", "Poster, presentation और social design बनाना"], "Jab bina designer ke design taiyaar karna ho": ["When you need a design ready without a designer", "जब बिना designer के design तैयार करना हो"], "Tasveer banana aur asal samay me badlav": ["Generating images with real-time changes", "तस्वीर बनाना और वास्तविक समय में बदलाव"], "Jab design ke vichaar turant aazmane hon": ["When you want to try design ideas instantly", "जब design के विचार तुरंत आज़माने हों"], "Logo, icon aur vector design banana": ["Creating logos, icons and vector designs", "Logo, icon और vector design बनाना"], "Jab brand ke liye vector kala chahiye": ["When you need vector artwork for a brand", "जब brand के लिए vector कला चाहिए"], "App/website ke design me AI madad": ["AI help in app and website design", "App/website के design में AI मदद"], "Jab Figma me screen ka masuda banana ho": ["When you want to draft a screen in Figma", "जब Figma में screen का मसौदा बनाना हो"], "Avatar se prastuti video banana": ["Making presentation videos with an avatar", "Avatar से प्रस्तुति video बनाना"], "Jab bina camera ke bolta video chahiye": ["When you want a speaking video without a camera", "जब बिना camera के बोलता video चाहिए"], "Prashikshan aur company video avatar se": ["Training and company videos with avatars", "प्रशिक्षण और company video avatar से"], "Jab team ke liye seekhne wala video banana ho": ["When you need a learning video for a team", "जब team के लिए सीखने वाला video बनाना हो"], "Baat se cinematic video clip banana": ["Making cinematic video clips from text", "बात से cinematic video clip बनाना"], "Jab drishya wala chhota clip chahiye": ["When you want a short scenic clip", "जब दृश्य वाला छोटा clip चाहिए"], "Awaaz ke saath asal jaisa AI video": ["Realistic AI video with sound", "आवाज़ के साथ असली जैसा AI video"], "Jab Google ke video model se clip banana ho, uplabdhata plan par hai": ["When you want a clip from Google's video model; availability depends on the plan", "जब Google के video model से clip बनाना हो, उपलब्धता plan पर है"], "Likha hua sunna, PDF aur article awaaz me": ["Listening to text, PDFs and articles as audio", "लिखा हुआ सुनना, PDF और article आवाज़ में"], "Jab padhne ke bajaye sun kar seekhna ho": ["When you want to learn by listening instead of reading", "जब पढ़ने के बजाय सुनकर सीखना हो"], "Recording ki awaaz saaf karna": ["Cleaning up recorded voice audio", "Recording की आवाज़ साफ़ करना"], "Jab podcast ya lecture ki awaaz sudharni ho": ["When a podcast or lecture recording needs better sound", "जब podcast या lecture की आवाज़ सुधारनी हो"], "Shodh patra samajhna aur sawal poochhna": ["Understanding research papers and asking questions about them", "शोध पत्र समझना और सवाल पूछना"], "Jab kathin paper saral bhasha me samajhna ho": ["When a difficult paper needs explaining in simple language", "जब कठिन paper सरल भाषा में समझना हो"], "Paper se jude shodh ka naksha dekhna": ["Seeing a map of research connected to a paper", "Paper से जुड़े शोध का नक्शा देखना"], "Jab ek paper ke aas-paas ka shodh khojna ho": ["When you want to explore research around one paper", "जब एक paper के आस-पास का शोध खोजना हो"], "Pasandeeda paper se naye paper khojna": ["Discovering new papers from ones you like", "पसंदीदा paper से नए paper खोजना"], "Jab literature review ke liye sangrah banana ho": ["When building a collection for a literature review", "जब literature review के लिए संग्रह बनाना हो"], "Meeting ki baat likhna aur saar banana": ["Transcribing meetings and making summaries", "Meeting की बात लिखना और सार बनाना"], "Jab class ya meeting ke notes apne aap chahiye": ["When you want class or meeting notes automatically", "जब class या meeting के notes अपने आप चाहिए"], "Bina code ke data se anumaan model": ["Prediction models from data without code", "बिना code के data से अनुमान model"], "Jab spreadsheet se bhavishya ka anumaan lagana ho": ["When you want forecasts from a spreadsheet", "जब spreadsheet से भविष्य का अनुमान लगाना हो"], "Browser me Python notebook, GPU ke saath": ["Python notebooks in the browser, with GPU options", "Browser में Python notebook, GPU के साथ"], "Jab data science ya ML ka prayog chalana ho": ["When you want to run data science or ML experiments", "जब data science या ML का प्रयोग चलाना हो"], "Lambe document aur code samajhna, likhna, analysis aur coding madad": ["Understanding long documents and code, writing, analysis and coding help", "लंबे document और code समझना, लिखना, analysis और coding मदद"], "Jab lambi file dhyaan se padhkar saaf jawab ya review chahiye": ["When a long file needs careful reading for a clear answer or review", "जब लंबी file ध्यान से पढ़कर साफ़ जवाब या review चाहिए"], "Free (app ke andar)": ["Free (inside the app)", "मुफ़्त (app के अंदर)"]});
      Object.assign(DF_TR, {"Personal AI saathi — padhai, kaam, planning, yaad aur DhiTekhne banane me madad": ["A personal AI companion — help with studies, work, planning, memory and building DhiTekhne", "व्यक्तिगत AI साथी — पढ़ाई, काम, योजना, याद और DhiTekhne बनाने में मदद"], "Jab roz ke kaam aur seekhne me Hindi, Hinglish ya English me saathi chahiye": ["When you want a companion for daily work and learning in Hindi, Hinglish or English", "जब रोज़ के काम और सीखने में Hindi, Hinglish या English में साथी चाहिए"], "Site par jaancho": ["Check on the site", "Site पर जाँचिए"], "Baat se poora full-stack web app banana, database, login aur hosting ke saath": ["Building a complete full-stack web app from chat, with database, login and hosting", "बात से पूरा full-stack web app बनाना, database, login और hosting के साथ"], "Jab idea ko bina badi team ke asal web app banana ho": ["When you want to turn an idea into a real web app without a big team", "जब idea को बिना बड़ी team के असल web app बनाना हो"], "ChatGPT, Codex aur API models banane wali company": ["The company behind ChatGPT, Codex and API models", "ChatGPT, Codex और API models बनाने वाली company"], "Jab apne app ke liye AI model ya API chahiye": ["When you need an AI model or API for your app", "जब अपने app के लिए AI model या API चाहिए"], "Company data ke dashboard aur AI agent se sawal-jawab": ["Company data dashboards and question-answering with an AI agent", "Company data के dashboard और AI agent से सवाल-जवाब"], "Jab team ke data par bharosemand report aur chart chahiye": ["When you need trustworthy reports and charts on team data", "जब team के data पर भरोसेमंद report और chart चाहिए"], "Paid, trial uplabdh": ["Paid, trial available", "Paid, trial उपलब्ध"], "Apne AI agent banana aur chalana, kaam dekar PR ya report lena": ["Building and running your own AI agents, handing over work for a PR or report", "अपने AI agent बनाना और चलाना, काम देकर PR या report लेना"], "Jab coding kaam agent ko dekar review ke liye PR chahiye": ["When you want to hand coding work to an agent and get a PR for review", "जब coding काम agent को देकर review के लिए PR चाहिए"], "Free credit + Paid": ["Free credit + Paid", "Free credit + Paid"]});
      /* Login + payment gateway strings (2026-12-19). */
      Object.assign(DF_TR, {
        "Google se ek click me login karo, ya email-password use karo.": ["Sign in with Google in one click, or use email and password.", "Google से एक click में login कीजिए, या email-password उपयोग कीजिए।"],
        "ya email se": ["or with email", "या email से"],
        "Google popup na khule to": ["If the Google popup does not open", "Google popup न खुले तो"],
        "Password bhool gaye?": ["Forgot password?", "Password भूल गए?"],
        "↻ Naya sum": ["↻ New sum", "↻ नया sum"],
        "Step 1 — Payment:": ["Step 1 — Payment:", "Step 1 — भुगतान:"],
        "1 · Plan + coupon": ["1 · Plan + coupon", "1 · Plan + coupon"],
        "2 · Bhugtan karo → 10-minute QR": ["2 · Pay now → 10-minute QR", "2 · भुगतान कीजिए → 10-minute QR"],
        "3 · Transaction ID jama karo": ["3 · Submit transaction ID", "3 · Transaction ID जमा कीजिए"],
        "QR sakriya hai": ["QR is active", "QR सक्रिय है"],
        "Is QR me chuni rakam pehle se band hai. 10 minute ke andar scan karke bhugtan karo.": ["The chosen amount is locked into this QR. Scan and pay within 10 minutes.", "इस QR में चुनी राशि पहले से बंद है। 10 minute के अंदर scan करके भुगतान कीजिए।"],
        "QR band karo": ["Close QR", "QR बंद कीजिए"]
      });
      /* Demo-video coupon strings (2026-12-19). */
      Object.assign(DF_TR, {
        "Coupon code hai? Bhugtan se pehle yahan lagao": ["Have a coupon code? Apply it here before paying", "Coupon code है? भुगतान से पहले यहाँ लगाइए"],
        "Demo video wala coupon lagane par Premium ₹199 ki jagah ₹149 aur Pro ₹499 ki jagah ₹399 lagega — UPI button me kam rakam bhari milegi. Galat code par keemat nahi badlegi.": ["With the demo-video coupon, Premium costs ₹149 instead of ₹199 and Pro costs ₹399 instead of ₹499 — the UPI button will carry the lower amount. A wrong code will not change the price.", "Demo video वाला coupon लगाने पर Premium ₹199 की जगह ₹149 और Pro ₹499 की जगह ₹399 लगेगा — UPI button में कम राशि भरी मिलेगी। ग़लत code पर कीमत नहीं बदलेगी।"],
        "Coupon code": ["Coupon code", "Coupon code"],
        "Video me mila coupon code": ["Coupon code from the video", "Video में मिला coupon code"],
        "Coupon lagao": ["Apply coupon", "Coupon लगाइए"],
        "Coupon hatao": ["Remove coupon", "Coupon हटाइए"],
        "Coupon lag gaya — Premium ab ₹149, Pro ab ₹399. UPI button se kam rakam hi bhejo.": ["Coupon applied — Premium is now ₹149 and Pro is now ₹399. Pay only the lower amount from the UPI button.", "Coupon लग गया — Premium अब ₹149, Pro अब ₹399। UPI button से कम राशि ही भेजिए।"],
        "Ye coupon code sahi nahi laga — keemat wahi hai. Code jaanch kar phir koshish karo.": ["That coupon code did not look right — the price is unchanged. Check the code and try again.", "यह coupon code सही नहीं लगा — कीमत वही है। Code जाँचकर फिर कोशिश कीजिए।"],
        "Coupon hat gaya — keemat Premium ₹199, Pro ₹499 hai.": ["Coupon removed — the price is Premium ₹199 and Pro ₹499.", "Coupon हट गया — कीमत Premium ₹199, Pro ₹499 है।"],
        "Apna payment interface — coupon ke baad yahan se bhugtan chuno": ["Our payment interface — after the coupon, choose how to pay here", "अपना payment interface — coupon के बाद यहाँ से भुगतान चुनिए"],
        "Plan chuno": ["Choose a plan", "Plan चुनिए"],
        "Bhugtan ka tareeka": ["Payment method", "भुगतान का तरीका"],
        "UPI (asal)": ["UPI (real)", "UPI (असल)"],
        "Card — Razorpay DEMO": ["Card — Razorpay DEMO", "Card — Razorpay DEMO"],
        "Netbanking — Razorpay DEMO": ["Netbanking — Razorpay DEMO", "Netbanking — Razorpay DEMO"],
        "Bhugtan karo": ["Pay now", "भुगतान कीजिए"],
        "Purchase ki jaankari owner ko email karo": ["Email the purchase details to the owner", "Purchase की जानकारी owner को email कीजिए"],
        "DEMO bhugtan safal dikhao": ["Show DEMO payment success", "DEMO भुगतान सफल दिखाइए"],
        "Band karo": ["Close", "बंद कीजिए"],
        "Upgrade to Premium — ₹149/month (UPI)": ["Upgrade to Premium — ₹149/month (UPI)", "Premium पर जाएँ — ₹149/महीना (UPI)"],
        "Upgrade to Pro — ₹399/month (UPI)": ["Upgrade to Pro — ₹399/month (UPI)", "Pro पर जाएँ — ₹399/महीना (UPI)"],
        "Premium — ₹149/month": ["Premium — ₹149/month", "Premium — ₹149/महीना"],
        "Pro — ₹399/month": ["Pro — ₹399/month", "Pro — ₹399/महीना"]
      });
      /* Alag payment page strings (2026-12-19). */
      Object.assign(DF_TR, {
        "Payment page alag hai": ["The payment page is separate", "Payment page अलग है"],
        "Plan chuno aur click karo — alag payment page khulega. Coupon, bhugtan ka tareeka aur QR sirf usi payment page par dikhenge; Plans page par QR nahi dikhta.": ["Choose a plan and click — a separate payment page will open. The coupon, payment method and QR appear only on that payment page; no QR is shown on the Plans page.", "Plan चुनिए और click कीजिए — अलग payment page खुलेगा। Coupon, भुगतान का तरीका और QR सिर्फ़ उसी payment page पर दिखेंगे; Plans page पर QR नहीं दिखता।"],
        "Premium payment page kholo": ["Open the Premium payment page", "Premium payment page खोलिए"],
        "Pro payment page kholo": ["Open the Pro payment page", "Pro payment page खोलिए"],
        "Payment page": ["Payment page", "Payment page"],
        "Payment page band karo": ["Close the payment page", "Payment page बंद कीजिए"],
        "Ye alag payment page hai. Coupon yahi lagega aur QR sirf yahi dikhega — Bhugtan karo dabane par 10 minute ke liye.": ["This is the separate payment page. The coupon is applied here and the QR appears only here — for 10 minutes after you press Pay now.", "यह अलग payment page है। Coupon यहीं लगेगा और QR सिर्फ़ यहीं दिखेगा — भुगतान कीजिए दबाने पर 10 minute के लिए।"],
        "Plans par wapas": ["Back to Plans", "Plans पर वापस"]
      });
      Object.assign(DF_TR, {
        "Civil Services & Recruitment": ["Civil Services & Recruitment", "नागरिक सेवा और भर्ती"],
        "UPSC, SSC, Banking aur Income Tax bharti ki asal jaankari sirf official source se — News aur Hackathon se alag section. Neeche har adhikari ke role ki paribhasha hai. Naukri ke naam par paisa maange to woh dhokha hai.": ["Real information about UPSC, SSC, Banking and Income Tax recruitment, only from official sources — a separate section from News and Hackathon. Below is the definition of each officer's role. If anyone asks for money in the name of a job, that is fraud.", "UPSC, SSC, Banking और Income Tax भर्ती की असली जानकारी सिर्फ़ आधिकारिक स्रोत से — News और Hackathon से अलग section। नीचे हर अधिकारी के role की परिभाषा है। नौकरी के नाम पर पैसा माँगे तो वह धोखा है।"],
        "Official recruitment sources": ["Official recruitment sources", "आधिकारिक भर्ती स्रोत"],
        "Roadmap guide": ["Roadmap guide", "Roadmap मार्गदर्शिका"],
        "1) Ek lakshya chuno: UPSC / SSC / Banking. 2) Official syllabus aur pichhle paper dekho. 3) Roz quant/reasoning/English ya GS practice. 4) Hafte me mock test, galtiyon ki copy. 5) Interview/HR ke liye apni kahani taiyaar rakho. Form, tareekh aur fees sirf official site se pakki karo.": ["1) Choose one goal: UPSC / SSC / Banking. 2) Read the official syllabus and previous papers. 3) Practise quant/reasoning/English or GS daily. 4) Take a mock test every week and keep a notebook of mistakes. 5) Prepare your story for the interview/HR round. Confirm forms, dates and fees only from the official site.", "1) एक लक्ष्य चुनिए: UPSC / SSC / Banking। 2) आधिकारिक syllabus और पिछले paper देखिए। 3) रोज़ quant/reasoning/English या GS का अभ्यास कीजिए। 4) हफ़्ते में mock test दीजिए, गलतियों की copy रखिए। 5) Interview/HR के लिए अपनी कहानी तैयार रखिए। Form, तारीख़ और fees सिर्फ़ आधिकारिक site से पक्की कीजिए।"],
        "1) Ek lakshya chuno: UPSC / SSC / Banking. 2) Official syllabus aur pichhle paper dekho. 3) Roz quant/reasoning/English ya GS ki practice. 4) Hafte me mock test, galtiyon ki copy. 5) Interview/HR ke liye apni kahani taiyaar rakho. Form, tareekh aur fees sirf official site se pakki karo.": ["1) Choose one goal: UPSC / SSC / Banking. 2) Read the official syllabus and previous papers. 3) Practise quant/reasoning/English or GS daily. 4) Take a mock test every week and keep a notebook of mistakes. 5) Prepare your story for the interview/HR round. Confirm forms, dates and fees only from the official site.", "1) एक लक्ष्य चुनिए: UPSC / SSC / Banking। 2) आधिकारिक syllabus और पिछले paper देखिए। 3) रोज़ quant/reasoning/English या GS का अभ्यास कीजिए। 4) हफ़्ते में mock test दीजिए, गलतियों की copy रखिए। 5) Interview/HR के लिए अपनी कहानी तैयार रखिए। Form, तारीख़ और fees सिर्फ़ आधिकारिक site से पक्की कीजिए।"],
        "Banking guide": ["Banking guide", "Banking मार्गदर्शिका"],
        "IBPS/SBI/RBI ke official notification dekho, quant-reasoning speed banao, banking awareness (RBI, budget, yojana) roz padho.": ["Watch the official IBPS/SBI/RBI notifications, build quant-reasoning speed, and read banking awareness (RBI, budget, schemes) daily.", "IBPS/SBI/RBI के आधिकारिक notification देखिए, quant-reasoning की गति बनाइए, banking awareness (RBI, budget, योजना) रोज़ पढ़िए।"],
        "Banking guide: IBPS/SBI/RBI ke official notification dekho, quant-reasoning speed banao, banking awareness (RBI, budget, yojana) roz padho. Career section me Banking & Govt Exams ka poora approach bhi hai.": ["Banking guide: watch the official IBPS/SBI/RBI notifications, build quant-reasoning speed, and read banking awareness (RBI, budget, schemes) daily. The Career section also has the full Banking & Govt Exams approach.", "Banking मार्गदर्शिका: IBPS/SBI/RBI के आधिकारिक notification देखिए, quant-reasoning की गति बनाइए, banking awareness (RBI, budget, योजना) रोज़ पढ़िए। Career section में Banking & Govt Exams का पूरा approach भी है।"],
        "Bharat ki seva, imaandaari ke saath": ["Serving India, with honesty", "भारत की सेवा, ईमानदारी के साथ"],
        "Asal logo copy nahi kiya — naam badge sach me dikhana legal hai, jaankari official site se hi pakki karo.": ["The real logo is not copied — showing the name badge honestly is legal; confirm information only from the official site.", "असल logo copy नहीं किया — नाम badge सच में दिखाना legal है, जानकारी आधिकारिक site से ही पक्की कीजिए।"],
        "Samay ki pabandi aur official manner": ["Punctuality and official manner", "समय की पाबंदी और आधिकारिक व्यवहार"],
        "1) Samay se 15 minute pehle pahuncho — der matlab pehla impression kharab. 2) Dress saaf aur official rakho, jute chamke hue. 3) File me kagaz kram se: photo, ID, certificate ki copy. 4) Phone silent, baat shaant aur saaf shabdo me. 5) Kataar ka samman karo, kisi se behes nahi. 6) Kaam khatm par dhanyavaad kaho — yahi adhikari wala vyavhaar hai.": ["1) Reach 15 minutes early — being late spoils the first impression. 2) Keep your dress clean and official, shoes polished. 3) Keep papers in order in your file: photo, ID, certificate copies. 4) Phone on silent, speak calmly and clearly. 5) Respect the queue, do not argue with anyone. 6) Say thank you when the work is done — that is officer-like conduct.", "1) समय से 15 minute पहले पहुँचिए — देर मतलब पहला impression ख़राब। 2) Dress साफ़ और आधिकारिक रखिए, जूते चमके हुए। 3) File में काग़ज़ क्रम से रखिए: photo, ID, certificate की copy। 4) Phone silent रखिए, बात शांत और साफ़ शब्दों में कीजिए। 5) कतार का सम्मान कीजिए, किसी से बहस नहीं। 6) काम ख़त्म पर धन्यवाद कहिए — यही अधिकारी वाला व्यवहार है।"],
        "Har photo ke upar field work aur neeche office me baithe kaam dikhaya gaya hai.": ["Each photo shows field work on top and seated office work below.", "हर photo के ऊपर field work और नीचे office में बैठे काम दिखाया गया है।"],
        "Collector (DM) jile ka prashasanik pramukh hota hai — kanoon-vyavastha, vikas yojana, aapda prabandhan aur sarkari vibhagon ka samanvay uski zimmedari hai.": ["The Collector (DM) is the administrative head of the district — law and order, development schemes, disaster management and coordination of government departments are their responsibility.", "Collector (DM) ज़िले का प्रशासनिक प्रमुख होता है — कानून-व्यवस्था, विकास योजना, आपदा प्रबंधन और सरकारी विभागों का समन्वय उसकी ज़िम्मेदारी है।"],
        "IPS Officer police seva ka varishth adhikari hota hai — kanoon-vyavastha, apradh roktham, jaanch ki nigrani aur police bal ka netritva karta hai.": ["An IPS Officer is a senior officer of the police service — they lead law and order, crime prevention, supervision of investigations and the police force.", "IPS Officer पुलिस सेवा का वरिष्ठ अधिकारी होता है — कानून-व्यवस्था, अपराध रोकथाम, जाँच की निगरानी और पुलिस बल का नेतृत्व करता है।"],
        "DSP up-jile (sub-division) ki police vyavastha sambhalta hai — thano ki nigrani, jaanch ki dekh-rekh aur shanti-vyavastha banaye rakhna uska kaam hai.": ["A DSP manages policing in a sub-division — supervising police stations, overseeing investigations and maintaining peace and order is their work.", "DSP उप-ज़िले (sub-division) की पुलिस व्यवस्था संभालता है — थानों की निगरानी, जाँच की देख-रेख और शांति-व्यवस्था बनाए रखना उसका काम है।"],
        "SSP bade jile ki police ka pramukh hota hai — poore jile ki suraksha, thano ka niyantran aur badi ghatnaon me netritva uski zimmedari hai.": ["An SSP is the head of police in a large district — security of the whole district, control of police stations and leadership during major incidents are their responsibility.", "SSP बड़े ज़िले की पुलिस का प्रमुख होता है — पूरे ज़िले की सुरक्षा, थानों का नियंत्रण और बड़ी घटनाओं में नेतृत्व उसकी ज़िम्मेदारी है।"],
        "Divisional Commissioner kai jilon wale mandal ka varishth prashasak hota hai — jilon ke kaam ki nigrani, vikas yojanaon ka samanvay aur apeel sambandhi kaam dekhta hai.": ["A Divisional Commissioner is the senior administrator of a division of several districts — they supervise district work, coordinate development schemes and handle appeal-related matters.", "Divisional Commissioner कई ज़िलों वाले मंडल का वरिष्ठ प्रशासक होता है — ज़िलों के काम की निगरानी, विकास योजनाओं का समन्वय और अपील संबंधी काम देखता है।"],
        "Upcoming board — aane wali bhartiyan": ["Upcoming board — upcoming recruitments", "Upcoming board — आने वाली भर्तियाँ"],
        "Neeche woh bhartiyan hain jinpar nazar rakhni hai. Form, tareekh aur fees sirf official notification se pakki karo — yahan koi tareekh ka daava nahi hai.": ["These are the recruitments to watch. Confirm forms, dates and fees only from the official notification — no date is claimed here.", "नीचे वे भर्तियाँ हैं जिन पर नज़र रखनी है। Form, तारीख़ और fees सिर्फ़ आधिकारिक notification से पक्की कीजिए — यहाँ कोई तारीख़ का दावा नहीं है।"],
        "UPSC Civil Services — official notification ka intezaar karo": ["UPSC Civil Services — wait for the official notification", "UPSC Civil Services — आधिकारिक notification का इंतज़ार कीजिए"],
        "SSC CGL / CHSL / JE — official notification ka intezaar karo": ["SSC CGL / CHSL / JE — wait for the official notification", "SSC CGL / CHSL / JE — आधिकारिक notification का इंतज़ार कीजिए"],
        "IBPS PO / Clerk — official notification ka intezaar karo": ["IBPS PO / Clerk — wait for the official notification", "IBPS PO / Clerk — आधिकारिक notification का इंतज़ार कीजिए"],
        "SBI PO / Clerk — official notification ka intezaar karo": ["SBI PO / Clerk — wait for the official notification", "SBI PO / Clerk — आधिकारिक notification का इंतज़ार कीजिए"],
        "RBI Grade B / Assistant — official notification ka intezaar karo": ["RBI Grade B / Assistant — wait for the official notification", "RBI Grade B / Assistant — आधिकारिक notification का इंतज़ार कीजिए"],
        "Income Tax bharti — official notification ka intezaar karo": ["Income Tax recruitment — wait for the official notification", "Income Tax भर्ती — आधिकारिक notification का इंतज़ार कीजिए"],
        "UPSC, SSC, Banking, Income Tax — official source aur roadmap, News/Hackathon se alag section": ["UPSC, SSC, Banking, Income Tax — official sources and roadmap, a separate section from News/Hackathon", "UPSC, SSC, Banking, Income Tax — आधिकारिक स्रोत और roadmap, News/Hackathon से अलग section"],
        "Bharti ki asal jaankari sirf official site se": ["Real recruitment information only from the official site", "भर्ती की असली जानकारी सिर्फ़ आधिकारिक site से"],
        "Neeche official recruitment source, roadmap aur har adhikari ke role ki paribhasha hai. Naukri ke naam par paisa maange to woh dhokha hai.": ["Below are the official recruitment sources, the roadmap and the definition of each officer's role. If anyone asks for money in the name of a job, that is fraud.", "नीचे आधिकारिक भर्ती स्रोत, roadmap और हर अधिकारी के role की परिभाषा है। नौकरी के नाम पर पैसा माँगे तो वह धोखा है।"],
        "Roz ki trending khabar News me aur hackathon Hackathon section me alag milti hai.": ["Daily trending news is in News and hackathons are separate in the Hackathon section.", "रोज़ की trending ख़बर News में और hackathon Hackathon section में अलग मिलती है।"],
        "National Career Service (Govt Jobs)": ["National Career Service (Govt Jobs)", "National Career Service (सरकारी नौकरी)"]
      });
      /* Jude hue (number/naam wale) vakyaon ke pattern: [regex, english, hindi].
         Dono function (match, tr) lete hain; tr(s) dictionary se anuvaad
         deta hai. null lautane par pattern lagu nahi hota. */
      var DF_PATTERNS = [
        [/^Average rating: ([\d.]+) \/ 5 · (\d+) asal review$/,
          function (m) { return "Average rating: " + m[1] + " / 5 · " + m[2] + " real review(s)"; },
          function (m) { return "औसत rating: " + m[1] + " / 5 · " + m[2] + " असली review"; }],
        [/^(\d) star$/,
          function (m) { return m[1] === "1" ? "1 star" : m[1] + " stars"; },
          function (m) { return m[1] + " star"; }],
        [/^Showing (\d+)–(\d+) of (\d+)$/,
          function (m) { return "Showing " + m[1] + "–" + m[2] + " of " + m[3]; },
          function (m) { return "कुल " + m[3] + " में से " + m[1] + "–" + m[2] + " दिख रहे हैं"; }],
        [/^(\d+) AI agent mile$/,
          function (m) { return m[1] + " AI agents found"; },
          function (m) { return m[1] + " AI agent मिले"; }],
        [/^🔥 Trending taaza khabar · (\d+) khabar · srot ka naam har card par hai$/,
          function (m) { return "🔥 Trending fresh news · " + m[1] + " news items · the source name is on every card"; },
          function (m) { return "🔥 Trending ताज़ा ख़बर · " + m[1] + " ख़बर · स्रोत का नाम हर कार्ड पर है"; }],
        [/^🔥 Trending · (.+)$/,
          function (m, tr) { return "🔥 Trending · " + tr(m[1]); },
          function (m, tr) { return "🔥 Trending · " + tr(m[1]); }],
        [/^🔥 (\d+) din ki lagan$/,
          function (m) { return "🔥 " + m[1] + " days of consistency"; },
          function (m) { return "🔥 " + m[1] + " दिन की लगन"; }],
        [/^Kyunki (.+), (.+) me tumhara agla kadam hai —$/,
          function (m, tr) { return "Because " + tr(m[1]) + ", your next step in " + tr(m[2]) + " is —"; },
          function (m, tr) { return "क्योंकि " + tr(m[1]) + ", " + tr(m[2]) + " में आपका अगला कदम है —"; }],
        [/^Bina dekhe kisi dost ko samjha sakte ho ki (.+) Aur project ke 3 sabse mushkil faisle likh sakte ho\? Haan to milestone pakka\.$/,
          function (m, tr) { return "Can you explain to a friend without looking that " + tr(m[1].charAt(0).toUpperCase() + m[1].slice(1)) + " And can you write the project's 3 hardest decisions? If yes, the milestone is firm."; },
          function (m, tr) { return "बिना देखे किसी दोस्त को समझा सकते हैं कि " + tr(m[1].charAt(0).toUpperCase() + m[1].slice(1)) + " और प्रोजेक्ट के 3 सबसे मुश्किल फ़ैसले लिख सकते हैं? हाँ तो milestone पक्का।"; }],
        [/^Desh: (.+)$/,
          function (m, tr) { return "Country: " + tr(m[1]); },
          function (m, tr) { return "देश: " + tr(m[1]); }],
        [/^Photo: (.+)$/,
          function (m) { return "Photo: " + m[1]; },
          function (m) { return "फ़ोटो: " + m[1]; }],
        [/^Tools khul gaye — (Premium|Pro) tumhare account par sakriya hai(?: \((.+) tak\))?\. Dhanyavaad!$/,
          function (m) { return "Tools are open — " + m[1] + " is active on your account" + (m[2] ? " (until " + m[2] + ")" : "") + ". Thank you!"; },
          function (m) { return "साधन खुल गए — " + m[1] + " आपके खाते पर सक्रिय है" + (m[2] ? " (" + m[2] + " तक)" : "") + "। धन्यवाद!"; }],
        [/^Provisional access shuru — (Premium|Pro) tools account par khul gaye hain(?: \((.+) tak\))?\. Bhugtan ki jaanch ke baad poora mahina usi account par sakriya ho jayega\.$/,
          function (m) { return "Provisional access started — " + m[1] + " tools are open on your account" + (m[2] ? " (until " + m[2] + ")" : "") + ". After payment checking, the full month will become active on the same account."; },
          function (m) { return "अस्थायी पहुँच शुरू — " + m[1] + " साधन खाते पर खुल गए हैं" + (m[2] ? " (" + m[2] + " तक)" : "") + "। भुगतान की जाँच के बाद पूरा महीना उसी खाते पर सक्रिय हो जाएगा।"; }],
        [/^Tools khul gaye — (Premium|Pro) is browser me sakriya hai\. Dhanyavaad!$/,
          function (m) { return "Tools are open — " + m[1] + " is active in this browser. Thank you!"; },
          function (m) { return "साधन खुल गए — " + m[1] + " इस ब्राउज़र में सक्रिय है। धन्यवाद!"; }],
        [/^Is browser me (Premium|Pro) pehle se sakriya hai\.$/,
          function (m) { return m[1] + " is already active in this browser."; },
          function (m) { return "इस ब्राउज़र में " + m[1] + " पहले से सक्रिय है।"; }],
        [/^(\d+) \/ (\d+) solved \((\d+)%\)$/,
          function (m) { return m[1] + " / " + m[2] + " solved (" + m[3] + "%)"; },
          function (m) { return m[1] + " / " + m[2] + " हल किए (" + m[3] + "%)"; }],
        [/^Progress JSON download ho gaya \((\d+) solved\)\. Dusre device par Import se wapas la sakte ho\.$/,
          function (m) { return "Progress JSON downloaded (" + m[1] + " solved). You can bring it back on another device through Import."; },
          function (m) { return "प्रगति JSON download हो गया (" + m[1] + " हल किए)। दूसरे उपकरण पर आयात से वापस ला सकते हैं।"; }],
        [/^Import ho gaya: (\d+) naye solved jude(?:, (\d+) ajnabee ID chhode gaye)?\. Kul solved ab (\d+)\.$/,
          function (m) { return "Imported: " + m[1] + " new solved added" + (m[2] ? ", " + m[2] + " unknown IDs skipped" : "") + ". Total solved now " + m[3] + "."; },
          function (m) { return "आयात हो गया: " + m[1] + " नए हल किए जुड़े" + (m[2] ? ", " + m[2] + " अनजान ID छोड़े गए" : "") + "। कुल हल किए अब " + m[3] + "।"; }],
        [/^Concept seekho: (.+) ke notes\/video, phir 2 aasan problem$/,
          function (m, tr) { return "Learn the concept: notes/video of " + tr(m[1]) + ", then 2 easy problems"; },
          function (m, tr) { return "Concept सीखिए: " + tr(m[1]) + " के notes/video, फिर 2 आसान समस्या"; }],
        [/^Practice: (.+) ke 3 problem, galtiyon ka note banao$/,
          function (m, tr) { return "Practice: 3 problems of " + tr(m[1]) + ", make a note of mistakes"; },
          function (m, tr) { return "अभ्यास: " + tr(m[1]) + " के 3 समस्या, गलतियों का note बनाइए"; }],
        [/^Gehraai: (.+) ka 1 mushkil problem, 25-minute focus ke saath$/,
          function (m, tr) { return "Depth: 1 difficult problem of " + tr(m[1]) + ", with 25-minute focus"; },
          function (m, tr) { return "गहराई: " + tr(m[1]) + " का 1 मुश्किल समस्या, 25-मिनट focus के साथ"; }],
        [/^Mixed practice: purane topic \+ (.+) mila kar$/,
          function (m, tr) { return "Mixed practice: old topic + " + tr(m[1]) + " combined"; },
          function (m, tr) { return "मिश्रित अभ्यास: पुराना विषय + " + tr(m[1]) + " मिलाकर"; }],
        [/^Goal: (.+) · (\d+) minute\/day · (\d+) din\/week$/,
          function (m, tr) { return "Goal: " + tr(m[1]) + " · " + m[2] + " minutes/day · " + m[3] + " days/week"; },
          function (m, tr) { return "लक्ष्य: " + tr(m[1]) + " · " + m[2] + " मिनट/दिन · " + m[3] + " दिन/सप्ताह"; }],
        [/^- (.+): (\d+) min — (.+)$/,
          function (m, tr) { return "- " + tr(m[1]) + ": " + m[2] + " min — " + tr(m[3]); },
          function (m, tr) { return "- " + tr(m[1]) + ": " + m[2] + " मिनट — " + tr(m[3]); }],
        [/^- (.+): Aaram \(rest day\)$/,
          function (m, tr) { return "- " + tr(m[1]) + ": Rest (rest day)"; },
          function (m, tr) { return "- " + tr(m[1]) + ": आराम (rest day)"; }],
        [/^# Pro Deep Playbook — (.+)$/,
          function (m, tr) { return "# Pro Deep Playbook — " + tr(m[1]); },
          function (m, tr) { return "# Pro गहरी Playbook — " + tr(m[1]); }],
        [/^(Situation|Difficulty): (.+)$/,
          function (m, tr) { return m[1] + ": " + tr(m[2]); },
          function (m, tr) { return (m[1] === "Situation" ? "स्थिति" : "कठिनाई") + ": " + tr(m[2]); }],
        [/^- \[ \] (.+)$/,
          function (m, tr) { return "- [ ] " + tr(m[1]); },
          function (m, tr) { return "- [ ] " + tr(m[1]); }],
        [/^(\d+)\. (.+)$/,
          function (m, tr) { var t = tr(m[2]); return t === m[2] ? null : m[1] + ". " + t; },
          function (m, tr) { var t = tr(m[2]); return t === m[2] ? null : m[1] + ". " + t; }],
        [/^Sum: (\d+) ([+−]) (\d+) = \?$/,
          function (m) { return "Sum: " + m[1] + " " + m[2] + " " + m[3] + " = ?"; },
          function (m) { return "जोड़: " + m[1] + " " + m[2] + " " + m[3] + " = ?"; }],
        [/^Bahut galat koshish ho gayi\. (\d+) second ruko, phir naya sum milega\.$/,
          function (m) { return "Too many wrong attempts. Wait " + m[1] + " seconds, then you will get a new sum."; },
          function (m) { return "बहुत ग़लत कोशिश हो गई। " + m[1] + " second रुकिए, फिर नया जोड़ मिलेगा।"; }],
        [/^(.+) Naya sum diya hai\. \((\d+)\/3\)$/,
          function (m, tr) { return tr(m[1]) + " A new sum is given. (" + m[2] + "/3)"; },
          function (m, tr) { return tr(m[1]) + " नया जोड़ दिया है। (" + m[2] + "/3)"; }],
        [/^(.+) Rukawat lagi hai\.$/,
          function (m, tr) { return tr(m[1]) + " A block is in place."; },
          function (m, tr) { return tr(m[1]) + " रोक लगी है।"; }],
        [/^Ruko, (\d+) second baki hain\.$/,
          function (m) { return "Wait, " + m[1] + " seconds are left."; },
          function (m) { return "रुकिए, " + m[1] + " second बाकी हैं।"; }],
        [/^20 feet door dekho… (\d+) second bache\.$/,
          function (m) { return "Look 20 feet away… " + m[1] + " seconds left."; },
          function (m) { return "20 feet दूर देखिए… " + m[1] + " second बचे।"; }],
        [/^(.+) — profile save baad me phir try hoga, account chal raha hai\.$/,
          function (m) { return m[1] + " — profile saving will be tried again later; the account is working."; },
          function (m) { return m[1] + " — profile सहेजना बाद में फिर आज़माया जाएगा, खाता चल रहा है।"; }],
        [/^(.+) — progress ab account se juda hai, app me bhi yahi account chalega\.$/,
          function (m) { return m[1] + " — progress is now linked to the account; the same account will work in the app too."; },
          function (m) { return m[1] + " — प्रगति अब खाते से जुड़ी है, app में भी यही खाता चलेगा।"; }],
        [/^Ye username liya hua hai\. Sujhaav: (.+)$/,
          function (m) { return "This username is taken. Suggestions: " + m[1]; },
          function (m) { return "यह username लिया हुआ है। सुझाव: " + m[1]; }],
        [/^DhiTekhne AI helper · online via (.+) \(your key\)$/,
          function (m) { return "DhiTekhne AI helper · online via " + m[1] + " (your key)"; },
          function (m) { return "DhiTekhne AI सहायक · " + m[1] + " से online (आपकी key)"; }],
        [/^Paste a valid (.+) API key first \(it looks longer than that\)\.$/,
          function (m) { return "Paste a valid " + m[1] + " API key first (it looks longer than that)."; },
          function (m) { return "पहले सही " + m[1] + " API key चिपकाइए (वह इससे लंबी दिखती है)।"; }],
        [/^Saved\. Online questions will use (.+) with your key, stored only in this browser\.$/,
          function (m) { return "Saved. Online questions will use " + m[1] + " with your key, stored only in this browser."; },
          function (m) { return "सहेजा गया। Online सवाल आपकी key के साथ " + m[1] + " इस्तेमाल करेंगे, सिर्फ़ इसी ब्राउज़र में सहेजी है।"; }],
        [/^Paste your (.+) API key and press Save\. It stays in this browser and is sent only to (.+)\.$/,
          function (m) { return "Paste your " + m[1] + " API key and press Save. It stays in this browser and is sent only to " + m[2] + "."; },
          function (m) { return "अपनी " + m[1] + " API key चिपकाइए और सहेजिए दबाइए। यह इसी ब्राउज़र में रहती है और सिर्फ़ " + m[2] + " को भेजी जाती है।"; }],
        [/^(Pathway|Plan): (.+)$/,
          function (m, tr) { return m[1] + ": " + tr(m[2]); },
          function (m, tr) { return (m[1] === "Pathway" ? "मार्ग" : "योजना") + ": " + tr(m[2]); }],
        [/^(.+) progress$/,
          function (m, tr) { var t = tr(m[1]); return t === m[1] ? null : t + " progress"; },
          function (m, tr) { return tr(m[1]) + " प्रगति"; }],
        [/^(.+) · (\d+) \/ (\d+)$/,
          function (m, tr) { var t = tr(m[1]); return t === m[1] ? null : t + " · " + m[2] + " / " + m[3]; },
          function (m, tr) { var t = tr(m[1]); return t === m[1] ? null : t + " · " + m[2] + " / " + m[3]; }],
        [/^DSA — (.+)$/,
          function (m, tr) { return "DSA — " + tr(m[1]); },
          function (m, tr) { return "DSA — " + tr(m[1]); }],
        [/^Skills: (.+)$/,
          function (m) { return "Skills: " + m[1]; },
          function (m) { return "Skills: " + m[1]; }],
        [/^Project: (.+)$/,
          function (m) { return "Project: " + m[1]; },
          function (m) { return "प्रोजेक्ट: " + m[1]; }],
        [/^Lakshya: (.+)$/,
          function (m) { return "Goal: " + m[1]; },
          function (m) { return "लक्ष्य: " + m[1]; }],
        [/^Sabse mazboot topics: (.+)$/,
          function (m, tr) { return "Strongest topics: " + m[1].split(", ").map(tr).join(", "); },
          function (m, tr) { return "सबसे मज़बूत विषय: " + m[1].split(", ").map(tr).join(", "); }],
        [/^(.+) · Ye self-progress certificate hai, kisi sanstha ki degree nahi\.$/,
          function (m) { return m[1] + " · This is a self-progress certificate, not any institution's degree."; },
          function (m) { return m[1] + " · यह स्व-प्रगति प्रमाणपत्र है, किसी संस्था की degree नहीं।"; }],
        [/^Web login ka Firebase config abhi adhoora hai — (.+) bharna baki hai \(owner: FIREBASE-SETUP\.md ke step se Web app jod kar docs\/firebase-config\.js me bharo\)\. Tab tak app se login karo — account wahi chalega\.$/,
          function (m) { return "The web login Firebase config is still incomplete — " + m[1] + " is left to fill (owner: add the Web app through FIREBASE-SETUP.md steps and fill docs/firebase-config.js). Until then log in from the app — the same account will work."; },
          function (m) { return "Web login का Firebase config अभी अधूरा है — " + m[1] + " भरना बाकी है (मालिक: FIREBASE-SETUP.md के चरण से Web app जोड़कर docs/firebase-config.js में भरिए)। तब तक app से login कीजिए — खाता वही चलेगा।"; }]
      ];
      /* Excitement song card strings (2026-12-23). Bol asal Hindi me rehte hain. */
      Object.assign(DF_TR, {
        "Apna original gaana": ["Our own original song", "अपना मूल गाना"],
        "DhiTekhne Excitement Poetry Song": ["DhiTekhne Excitement Poetry Song", "DhiTekhne Excitement Poetry Song"],
        "Hamara apna original Hindi josh-geet — Play dabao, browser ki Hindi awaaz lay ke saath gaayegi aur halki beat yahin bajegi. Koi copyrighted gaana nahi, kuch download nahi hota.": ["Our own original Hindi excitement song — press Play and your browser's Hindi voice will sing it in rhythm with a light beat right here. No copyrighted song, nothing is downloaded.", "हमारा अपना मूल Hindi जोश-गीत — Play दबाइए, browser की Hindi आवाज़ लय के साथ गाएगी और हल्की beat यहीं बजेगी। कोई copyrighted गाना नहीं, कुछ download नहीं होता।"],
        "Pehle hamara apna original gaana yahin chalega; baaki gaane YouTube search links hain — wo official channel par hi chalenge, views aur credit unhi ko milega.": ["First our own original song plays right here; the rest are YouTube search links — those play only on the official channels, and the views and credit go to them.", "पहले हमारा अपना मूल गाना यहीं चलेगा; बाकी गाने YouTube search links हैं — वे आधिकारिक channel पर ही चलेंगे, views और credit उन्हीं को मिलेगा।"],
        "▶ Gaana chalao": ["▶ Play the song", "▶ गाना चलाइए"],
        "⏹ Gaana roko": ["⏹ Stop the song", "⏹ गाना रोकिए"],
        "Bol (lyrics) dekho": ["Show the lyrics", "बोल (lyrics) देखिए"],
        "Bol band karo": ["Hide the lyrics", "बोल बंद कीजिए"],
        "Gaana chal raha hai — awaaz aur beat dono yahin se.": ["The song is playing — both voice and beat come from here.", "गाना चल रहा है — आवाज़ और beat दोनों यहीं से।"],
        "Gaana ruk gaya. Jab mann kare, phir chalao.": ["The song stopped. Play it again whenever you like.", "गाना रुक गया। जब मन करे, फिर चलाइए।"],
        "Gaana poora hua — buddhi aur kaushal, apna raasta banao!": ["Song finished — wisdom and skill, make your own path!", "गाना पूरा हुआ — बुद्धि और कौशल, अपना रास्ता बनाओ!"],
        "Is browser me awaaz nahi hai, sirf beat baj rahi hai. Bol neeche padh sakte ho.": ["This browser has no voice, only the beat is playing. You can read the lyrics below.", "इस browser में आवाज़ नहीं है, सिर्फ़ beat बज रही है। बोल नीचे पढ़ सकते हैं।"]
      });
      var dfLang = "hinglish";
      var dfOrigText = new WeakMap();
      var dfOrigAttr = new WeakMap();
      var dfObserver = null;
      var dfOrigTitle = null;
      var DF_EXCLUDE = "#wanda-messages, #avatar-greeting, #time-greeting, " +
        "#hero-avatar-message, #avatar-pair-message, #lang-select, #wanda-lang, .df-lang-select, " +
        "#news-grid h3, #news-grid p, code, pre, script, style, [data-df-notr]";
      function dfLookup(s, lang) {
        var e = DF_TR[s];
        if (!e) return null;
        if (lang === "english") return e[0] || s;
        if (lang === "hindi") return e[1] || s;
        return e[2] || s;
      }
      function dfTranslateCore(core, lang) {
        if (lang === "hinglish") {
          var h = dfLookup(core, lang);
          return h === null ? core : h;
        }
        var direct = dfLookup(core, lang);
        if (direct !== null) return direct;
        var tr = function (s) {
          var t = dfLookup(s, lang);
          if (t !== null) return t;
          for (var i = 0; i < DF_PATTERNS.length; i++) {
            var mm = s.match(DF_PATTERNS[i][0]);
            if (mm) {
              var out = (lang === "hindi" ? DF_PATTERNS[i][2] : DF_PATTERNS[i][1])(mm, tr);
              if (out !== null && out !== undefined) return out;
            }
          }
          return s;
        };
        return tr(core);
      }
      function dfExcludedEl(el) {
        return !el || el.nodeType !== 1 || (el.closest && !!el.closest(DF_EXCLUDE));
      }
      function dfProcessText(node) {
        var parent = node.parentNode;
        if (!parent || parent.nodeType !== 1 || dfExcludedEl(parent)) return;
        if (parent.isContentEditable) return;
        var rec = dfOrigText.get(node);
        var cur = node.nodeValue;
        if (!rec || (cur !== rec.shown && cur !== rec.orig)) {
          rec = { orig: cur, shown: cur };
          dfOrigText.set(node, rec);
        }
        var full = rec.orig;
        var out;
        if (full.indexOf("\n") !== -1 && parent.classList && parent.classList.contains("tool-output")) {
          /* Planner/playbook jaisa multi-line output: har pankt alag badlo */
          out = full.split("\n").map(function (line) {
            var t = line.trim();
            return t ? dfTranslateCore(t.replace(/\s+/g, " "), dfLang) : line;
          }).join("\n");
        } else {
          var m = full.match(/^(\s*)([\s\S]*?)(\s*)$/);
          var core = m[2].replace(/\s+/g, " ");
          out = core ? m[1] + dfTranslateCore(core, dfLang) + m[3] : full;
        }
        rec.shown = out;
        if (node.nodeValue !== out) node.nodeValue = out;
      }
      var DF_ATTRS = ["placeholder", "title", "aria-label", "alt"];
      function dfProcessAttrs(el) {
        if (dfExcludedEl(el)) return;
        var rec = dfOrigAttr.get(el);
        if (!rec) { rec = {}; dfOrigAttr.set(el, rec); }
        DF_ATTRS.forEach(function (attr) {
          var cur = el.getAttribute(attr);
          if (cur === null) return;
          var r = rec[attr];
          if (!r || (cur !== r.shown && cur !== r.orig)) r = rec[attr] = { orig: cur, shown: cur };
          var core = r.orig.trim().replace(/\s+/g, " ");
          var out = core ? dfTranslateCore(core, dfLang) : r.orig;
          r.shown = out;
          if (cur !== out) el.setAttribute(attr, out);
        });
      }
      function dfProcessTree(root) {
        if (!root) return;
        if (root.nodeType === 3) { dfProcessText(root); return; }
        if (root.nodeType !== 1 || dfExcludedEl(root)) return;
        dfProcessAttrs(root);
        /* Option ka text badle to value na badle: value asal text par pakka karo,
           varna filter (jaise AI category) toot jayega. */
        var opts = root.tagName === "OPTION" ? [root] : root.querySelectorAll("option");
        Array.prototype.forEach.call(opts, function (o) {
          if (!o.hasAttribute("value") && !dfExcludedEl(o)) o.setAttribute("value", o.textContent.trim());
        });
        var attrEls = root.querySelectorAll("[placeholder],[title],[aria-label],[alt]");
        Array.prototype.forEach.call(attrEls, dfProcessAttrs);
        var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
          acceptNode: function (n) {
            return dfExcludedEl(n.parentNode) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
          }
        });
        var nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach(dfProcessText);
      }
      function dfObserve() {
        if (!window.MutationObserver || !document.body) return;
        if (dfObserver) {
          dfObserver.observe(document.body, {
            childList: true, subtree: true, characterData: true,
            attributes: true, attributeFilter: DF_ATTRS
          });
          return;
        }
        dfObserver = new MutationObserver(function (muts) {
          dfObserver.disconnect();
          try {
            muts.forEach(function (mu) {
              if (mu.type === "characterData") dfProcessText(mu.target);
              else if (mu.type === "attributes") dfProcessAttrs(mu.target);
              else mu.addedNodes.forEach(function (n) { dfProcessTree(n); });
            });
          } catch (e) { /* anuvaad ki galti site na roke */ }
          dfObserver.observe(document.body, {
            childList: true, subtree: true, characterData: true,
            attributes: true, attributeFilter: DF_ATTRS
          });
        });
        dfObserver.observe(document.body, {
          childList: true, subtree: true, characterData: true,
          attributes: true, attributeFilter: DF_ATTRS
        });
      }
      function dfApplySiteLang(lang) {
        dfLang = lang;
        var tirangaImg = document.getElementById("tiranga-ending-img");
        if (tirangaImg && window.DT_TIRANGA) {
          tirangaImg.src = lang === "english" ? window.DT_TIRANGA.english : window.DT_TIRANGA.hindi;
        }
        document.documentElement.lang = lang === "hindi" ? "hi" : "en";
        if (dfOrigTitle === null) dfOrigTitle = document.title;
        document.title = dfTranslateCore(dfOrigTitle, lang);
        if (dfObserver) dfObserver.disconnect();
        try { dfProcessTree(document.body); } catch (e) { /* site chalti rahe */ }
        dfObserve();
      }
      window.__dfSetLang = function (lang) {
        if (lang !== "english" && lang !== "hindi" && lang !== "hinglish") lang = "hinglish";
        try { localStorage.setItem("df-lang", lang); localStorage.setItem("df-wanda-lang", lang); } catch (e) {}
        var a = document.getElementById("lang-select"); if (a) a.value = lang;
        document.querySelectorAll(".df-lang-select").forEach(function (el) { el.value = lang; });
        var b = document.getElementById("wanda-lang"); if (b) { b.value = lang; b.dataset.synced = "1"; }
        /* Bhasha badli: purani bhasha ki Wanda history naye jawab ko
           usi bhasha me na kheenche; sujhav bhi nayi bhasha ke. */
        wandaHistory = wandaHistory.filter(function (m) { return m && m.lang === lang; });
        dfApplySiteLang(lang);
        var greetingsNow = {
          hinglish: "DhiTekhne me aapka swagat hai. Aaiye, aapke career growth ki shuruaat karte hain.",
          hindi: "DhiTekhne में आपका स्वागत है। आइए, आपके career की growth की शुरुआत करते हैं।",
          english: "Welcome to DhiTekhne. Let us begin your career growth, one honest step at a time."
        };
        var ag = document.getElementById("avatar-greeting");
        if (ag) ag.textContent = greetingsNow[lang] || greetingsNow.hinglish;
        if (window.__dfWelcomeRefresh) window.__dfWelcomeRefresh();
        if (document.getElementById("wanda-suggestions")) wandaSetSuggestions(wandaDefaultSuggestions());
        wandaRefreshWelcome();
        if (window.__dfAvatarRender) window.__dfAvatarRender();
      };

      function initAvatarGreeting() {
        var greetings = {
          hinglish: "DhiTekhne me aapka swagat hai. Aaiye, aapke career growth ki shuruaat karte hain.",
          hindi: "DhiTekhne में आपका स्वागत है। आइए, आपके career की growth की शुरुआत करते हैं।",
          english: "Welcome to DhiTekhne. Let us begin your career growth, one honest step at a time."
        };
        var sel = $("#lang-select");
        if (!sel) return;
        var saved = "hinglish";
        try { saved = localStorage.getItem("df-lang") || "hinglish"; } catch (e) {}
        sel.addEventListener("change", function () { window.__dfSetLang(sel.value); });
        document.querySelectorAll(".df-lang-select").forEach(function (el) {
          el.addEventListener("change", function () { window.__dfSetLang(el.value); });
        });
        window.__dfSetLang(saved);
        $("#avatar-greeting").textContent = greetings[saved] || greetings.hinglish;
      }

      function timeGreeting(lang, who) {
        var h = new Date().getHours();
        var part = h < 5 ? "night" : h < 12 ? "morning" : h < 17 ? "afternoon" : h < 21 ? "evening" : "night";
        if (lang === "english") return (part === "morning" ? "Good morning" : part === "afternoon" ? "Good afternoon" : part === "evening" ? "Good evening" : "Good evening") + ", " + who + ". Welcome to DhiTekhne, where small daily effort is forged into a career. Let us take today's first step.";
        if (lang === "hindi") return (part === "morning" ? "सुप्रभात" : part === "afternoon" ? "शुभ दोपहर" : "शुभ संध्या") + ", " + who + "। DhiTekhne में आपका स्वागत है — जहाँ रोज़ की छोटी मेहनत career में ढलती है। आइए, आज का पहला कदम लेते हैं।";
        return (part === "morning" ? "Good morning" : part === "afternoon" ? "Good afternoon" : "Good evening") + ", " + who + ". Aapka swagat hai DhiTekhne me — jahan roz ki chhoti mehnat career me dhalti hai. Aaiye, aaj ka pehla kadam lete hain.";
      }
      function avatarMessage(mins, lang, name) {
        /* Chatkaare greetings (app ke SpecialGreetings jaisi hi):
           aate hi samay ke hisaab se swagat, phir har 15 minute par
           naya hausla, 1 ghante par "lage raho malik, achha karoge",
           2 ghante par "aaj to mood me hi ho, dhoom macha doge" —
           chuni bhasha me, naam ke saath, user special feel kare. */
        var who = (name || "").trim().split(" ")[0] || (lang === "hindi" ? "दोस्त" : lang === "english" ? "friend" : "dost");
        var h = new Date().getHours();
        var part = h < 5 ? "night" : h < 12 ? "morning" : h < 17 ? "afternoon" : h < 21 ? "evening" : "night";
        if (mins >= 180) return lang === "english" ? "🌟 Three hours, " + who + "! Champions are made like this. Take a short break, stretch, drink water — then one more small step." : lang === "hindi" ? "🌟 तीन घंटे, " + who + "! चैंपियन ऐसे ही बनते हैं। थोड़ा विश्राम करो, पानी पियो — फिर एक छोटा कदम और।" : "🌟 Teen ghante, " + who + "! Champion aise hi bante hain. Thoda aaram karo, paani piyo — phir ek chhota kadam aur.";
        if (mins >= 120) return lang === "english" ? "🔥 Two hours already, " + who + " — you are in full mood today, you are going to rock it! Dhoom macha doge!" : lang === "hindi" ? "🔥 दो घंटे हो गए, " + who + " — आज तो तुम पूरे मूड में हो, धूम मचा दोगे!" : "🔥 Do ghante ho gaye, " + who + " — aaj to mood me hi ho, dhoom macha doge!";
        if (mins >= 90) return lang === "english" ? "☕ Ninety minutes of focus, " + who + ". A cup of tea, rest your eyes — the next half hour is yours." : lang === "hindi" ? "☕ नब्बे मिनट का ध्यान, " + who + "। एक कप चाय, आँखों को आराम — अगला आधा घंटा तुम्हारा है।" : "☕ Nabbe minute ka focus, " + who + ". Ek cup chai, aankhon ko aaram — agla aadha ghanta tumhara hai.";
        if (mins >= 60) return lang === "english" ? "💪 One hour done, " + who + " — keep going, boss, you will do great! Lage raho malik, achha karoge!" : lang === "hindi" ? "💪 एक घंटा पूरा, " + who + " — लगे रहो मालिक, अच्छा करोगे!" : "💪 Ek ghanta poora, " + who + " — lage raho malik, achha karoge!";
        if (mins >= 45) return lang === "english" ? "⭐ Forty-five minutes, " + who + "! The rhythm is set — one topic, full heart, no stopping." : lang === "hindi" ? "⭐ पैंतालीस मिनट, " + who + "! लय बन गई है — एक विषय, पूरा मन, रुकना नहीं।" : "⭐ Paintaalees minute, " + who + "! Lay ban gayi hai — ek topic, poora mann, rukna nahi.";
        if (mins >= 30) return lang === "english" ? "✨ Half an hour in, " + who + " — this is how toppers are quietly made. Proud of you." : lang === "hindi" ? "✨ आधा घंटा हो गया, " + who + " — टॉपर चुपचाप ऐसे ही बनते हैं। तुम पर गर्व है।" : "✨ Aadha ghanta ho gaya, " + who + " — topper chupchaap aise hi bante hain. Tum par garv hai.";
        if (mins >= 15) return lang === "english" ? "🚀 Fifteen minutes and already flying, " + who + "! Small steps daily, big name one day." : lang === "hindi" ? "🚀 पंद्रह मिनट और उड़ान शुरू, " + who + "! रोज़ छोटे कदम, एक दिन बड़ा नाम।" : "🚀 Pandrah minute aur udaan shuru, " + who + "! Roz chhote kadam, ek din bada naam.";
        if (lang === "english") return part === "morning" ? "☀️ Arre wah, " + who + "! Here so early in the morning — today something big will happen. Keep the tea ready and begin!" : part === "afternoon" ? "🌤️ Welcome, " + who + "! The afternoon is yours — one honest step now, and the day is won." : part === "evening" ? "🌆 Good evening, " + who + "! You came, and DT lit up. Let us make this evening count." : "🌙 Still awake, " + who + "? Night owls build empires quietly. One small step, then rest well.";
        if (lang === "hindi") return part === "morning" ? "☀️ अरे वाह, " + who + "! सुबह-सुबह हाज़िर — आज कुछ बड़ा होगा। चाय रखो और शुरू करो!" : part === "afternoon" ? "🌤️ स्वागत है, " + who + "! दोपहर तुम्हारी है — अभी एक ईमानदार कदम, और दिन तुम्हारा।" : part === "evening" ? "🌆 शुभ संध्या, " + who + "! तुम आए और DT में रोशनी हो गई। इस शाम को काम की बनाते हैं।" : "🌙 अभी जाग रहे हो, " + who + "? रात के मुसाफ़िर चुपचाप साम्राज्य बनाते हैं। एक छोटा कदम, फिर अच्छे से आराम।";
        return part === "morning" ? "☀️ Arre wah, " + who + "! Subah-subah haazir — aaj kuch bada hoga. Chai rakho aur shuru karo!" : part === "afternoon" ? "🌤️ Swagat hai, " + who + "! Dopahar tumhari hai — abhi ek imaandaar kadam, aur din tumhara." : part === "evening" ? "🌆 Good evening, " + who + "! Tum aaye aur DT me roshni ho gayi. Is shaam ko kaam ki banate hain." : "🌙 Abhi jaag rahe ho, " + who + "? Raat ke musaafir chupchaap saamraajya banate hain. Ek chhota kadam, phir achhe se aaram.";
      }
      function initTimeGreeting() {
        var start = Date.now();
        /* Avatar jodi sthir dikhegi — aakar gayab nahi hogi.
           Purani "band" pasand saaf kar do; band sirf isi baar ke liye, agle visit par dost phir aayenge. */
        try { localStorage.removeItem("df-avatar-off"); } catch (e) {}
        ["welcome-avatar-pair", "hero-avatar-pair"].forEach(function (id) {
          var el = document.getElementById(id);
          if (el) { el.hidden = false; el.style.display = ""; }
        });
        ["avatar-pair-close", "hero-avatar-close"].forEach(function (id) {
          var b = document.getElementById(id);
          if (b) b.addEventListener("click", function () {
            var card = b.closest(".avatar-pair-card");
            if (card) card.hidden = true;
          });
        });
        function render() {
          var mins = Math.floor((Date.now() - start) / 60000);
          var lang = "hinglish", name = "";
          try { lang = localStorage.getItem("df-lang") || "hinglish"; } catch (e) {}
          try { name = (JSON.parse(localStorage.getItem("df-profile") || "{}").name || localStorage.getItem("df-user-name") || "").split(" ")[0]; } catch (e) {}
          var msg = avatarMessage(mins, lang, name);
          ["#time-greeting", "#avatar-pair-message", "#hero-avatar-message"].forEach(function (sel) {
            var el = $(sel); if (el) el.textContent = msg;
          });
          var greet = $("#avatar-greeting"); if (greet) greet.textContent = msg;
        }
        window.__dfAvatarRender = render;
        render();
        setInterval(render, 60000);
      }
      function initProfile() {
        try {
          var saved = JSON.parse(localStorage.getItem("df-profile") || "{}");
          ["name", "headline", "skills", "goal", "project"].forEach(function (k) { if (saved[k]) $("#prof-" + k).value = saved[k]; });
        } catch (e) {}
        ["prof-name", "prof-headline", "prof-skills", "prof-goal", "prof-project"].forEach(function (id) {
          document.getElementById(id).addEventListener("input", renderProfile);
        });
        var dotsMenu = $("#dots-menu"), dotsBtn = $("#account-dots");
        function closeDots() { dotsMenu.hidden = true; dotsBtn.setAttribute("aria-expanded", "false"); }
        dotsBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          dotsMenu.hidden = !dotsMenu.hidden;
          dotsBtn.setAttribute("aria-expanded", String(!dotsMenu.hidden));
        });
        document.addEventListener("click", function (e) { if (!dotsMenu.hidden && !dotsMenu.contains(e.target)) closeDots(); });
        document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeDots(); });
        dotsMenu.querySelectorAll("[data-dots]").forEach(function (item) {
          item.addEventListener("click", function () {
            closeDots();
            var what = item.getAttribute("data-dots");
            if (what === "help") { location.hash = "#help-feedback"; return; }
            $("#account-modal").hidden = false; renderProfile();
            var target = what === "language" ? $("#account-lang-select")
              : what === "theme" ? $("#theme-toggle")
              : what === "zoom" ? $("#zoom-in") : null;
            if (target) { target.scrollIntoView({ block: "center" }); target.focus(); }
          });
        });
        var photoInput = $("#prof-photo-input");
        if (photoInput) {
          var avatarBtn = $("#prof-avatar"); if (avatarBtn) avatarBtn.addEventListener("click", function () { photoInput.click(); });
          $("#prof-photo-remove").addEventListener("click", function () {
            savePhotoEverywhere("");
            $("#prof-photo-status").textContent = "Photo hata di gayi — ab naam ke akshar wala avatar dikhega.";
          });
          photoInput.addEventListener("change", function () {
            var file = photoInput.files && photoInput.files[0];
            photoInput.value = "";
            if (!file) return;
            if (!/^image\//.test(file.type)) { $("#prof-photo-status").textContent = "Sirf photo (image) chuno."; return; }
            var img = new Image();
            img.onload = function () {
              var side = Math.min(img.width, img.height);
              var canvas = document.createElement("canvas");
              canvas.width = 256; canvas.height = 256;
              canvas.getContext("2d").drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, 256, 256);
              URL.revokeObjectURL(img.src);
              savePhotoEverywhere(canvas.toDataURL("image/jpeg", 0.82));
              $("#prof-photo-status").textContent = "Photo lag gayi — avatar ab tumhari photo dikhayega, app me bhi.";
            };
            img.onerror = function () { $("#prof-photo-status").textContent = "Photo nahi lagi. Doosri photo chun kar koshish karo."; };
            img.src = URL.createObjectURL(file);
          });
        }
        renderAvatar();
        var certProfileBtn = $("#cert-open-profile");
        if (certProfileBtn) certProfileBtn.addEventListener("click", function () { $("#account-modal").hidden = false; renderProfile(); });
        $("#account-close").addEventListener("click", function () { $("#account-modal").hidden = true; });
        $("#account-modal").addEventListener("click", function (e) { if (e.target === this) this.hidden = true; });
        $("#prof-share").addEventListener("click", function () {
          var text = profileText();
          if (navigator.share) { navigator.share({ title: "Mera DhiTekhne Profile", text: text }).catch(function () {}); }
          else { $("#prof-status").textContent = "Share yahan uplabdh nahi, Copy karo dabao."; }
        });
        $("#prof-copy").addEventListener("click", function () {
          var text = profileText();
          if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { $("#prof-status").textContent = "Profile copy ho gaya."; });
        });
        renderProfile();
        var d = profileData();
        $("#prof-history").innerHTML = "<p>DSA solve: " + d.solved + "/100 · Stars: " + d.stars + " · Plan: " + esc(d.plan) + "</p>" +
          "<p>" + (d.skills ? "Skills: " + esc(d.skills) : "Skills abhi nahi bhare") + "</p>";
      }
      /* ---------------- Boot ---------------- */
      renderFieldFilters();
      renderFieldGrid();
      renderCodingFilters();
      renderCodingGrid();
      renderCreators();
      fillDsaTopics();
      renderDsa();
      fillPathFields();
      $("#path-field").value = pathState.field;
      renderPathfinder();
      renderPeopleTabs();
      renderPeople();
      renderPlans();
      initSignin();
      initRefreshment();
      initPremium();
      initWanda();
      initLiveMovement();
      var helpForm = $("#help-feedback-form");
      if (helpForm) {
        helpForm.addEventListener("submit", function (e) {
          e.preventDefault();
          var type = $("#help-type").value;
          var name = $("#help-name").value.trim();
          var msg = $("#help-message").value.trim();
          var status = $("#help-form-status"), msgBox = $("#help-message");
          if (msg.length < 10) {
            status.className = "status-msg err";
            status.textContent = "Apni baat thodi aur saaf likho — kam se kam 10 akshar.";
            msgBox.setAttribute("aria-invalid", "true"); msgBox.focus(); return;
          }
          msgBox.removeAttribute("aria-invalid");
          var subject = encodeURIComponent("DhiTekhne " + type);
          var body = encodeURIComponent((name ? "Naam: " + name + "\n\n" : "") + msg);
          window.location.href = "mailto:live79584@gmail.com?subject=" + subject + "&body=" + body;
          status.className = "status-msg ok";
          status.textContent = "Email app khul gaya — wahan Send dabana hai, tabhi sandesh jayega. Jawab aam taur par 2–3 kaam wale din me dene ki koshish karte hain.";
        });
      }
      var faqSearch = $("#faq-search");
      if (faqSearch) {
        faqSearch.addEventListener("input", function () {
          var q = faqSearch.value.trim().toLowerCase(), shown = 0;
          document.querySelectorAll("#help-feedback .faq-item").forEach(function (item) {
            var hit = !q || item.textContent.toLowerCase().indexOf(q) !== -1;
            item.hidden = !hit; if (hit) shown++;
          });
          $("#faq-empty").hidden = shown !== 0;
        });
      }
      initWelcomeTheme();
      initAvatarGreeting();
      initTimeGreeting();
      initAiHelper();
      initPremiumNotes(); initNews();
      initNewsSubmit();
      initProfile();
      initSectionSlides();

      /* Aaj ka lakshya + asal streak (is browser me hi) + poori site khoj.
         Dusri learning site ki achhi baat apne tareeke se: roz ka kaam,
         lagan ka nishan, aur ek jagah se har cheez khojna. Copy kuch nahi. */
      function initDailyAndSearch() {
        var tasks = [
          "Ek DSA problem bina hint ke hal karo, phir apne shabdo me samjhao.",
          "Apne project ka ek chhota hissa aaj chalakar dikhao — screenshot lo.",
          "SQL ki ek query likho jo do table jode, result jaancho.",
          "Ek Legend card padho aur uski seekh apni copy me likho.",
          "GATE ke 5 sawal samay lagakar karo, galti ki wajah likho.",
          "GitHub par aaj ka kaam commit karo, saaf sandesh ke saath.",
          "Ek AI agent ke baare me padho — wo kis kaam me sabse achha hai?",
          "Apne resume ki ek line sudharo: kaam, upkaran, parinaam.",
          "Python me ek chhota function likho aur teen test chalao.",
          "News me ek technology khabar padho, srot par jaakar pakka karo.",
          "Field Lab ka ek problem chuno, uske dataset aur upkaran likho.",
          "Ek dost ko aaj seekhi cheez 2 minute me samjhao.",
          "Interview ke ek sawal ka jawab bolkar abhyaas karo.",
          "Apne kal ke lakshya ko ek line me likho aur samay tay karo."
        ];
        var now = new Date();
        var dayOfYear = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
        var taskEl = document.getElementById("daily-task");
        if (taskEl) taskEl.textContent = tasks[dayOfYear % tasks.length];
        var todayKey = now.toISOString().slice(0, 10);
        var yday = new Date(now.getTime() - 86400000).toISOString().slice(0, 10);
        var doneDate = null, streak = 0;
        try {
          doneDate = localStorage.getItem("df-daily-done");
          streak = parseInt(localStorage.getItem("df-daily-streak") || "0", 10) || 0;
        } catch (e) {}
        var streakEl = document.getElementById("daily-streak");
        var doneBtn = document.getElementById("daily-done");
        function paintDaily() {
          if (streakEl) streakEl.textContent = streak > 0 ? ("🔥 " + streak + " din ki lagan") : "Aaj se lagan shuru karo";
          if (doneBtn) {
            var done = doneDate === todayKey;
            doneBtn.disabled = done;
            doneBtn.textContent = done ? "Ho gaya ✓" : "Ho gaya, nishan lagao";
          }
        }
        paintDaily();
        if (doneBtn) doneBtn.addEventListener("click", function () {
          if (doneDate === todayKey) return;
          streak = doneDate === yday ? streak + 1 : 1;
          doneDate = todayKey;
          try {
            localStorage.setItem("df-daily-done", doneDate);
            localStorage.setItem("df-daily-streak", String(streak));
          } catch (e) {}
          paintDaily();
        });

        var index = [
          ["Field Lab — asal problem", "#field-lab", "field problem civil mechanical electrical computer ai"],
          ["DSA Practice — 100 problem", "#dsa-practice", "dsa coding problem leetcode tree array"],
          ["Career Pathway", "#pathfinder", "career job roadmap path naukri"],
          ["Refreshment — Legend aur mann", "#refreshment", "legend motivation refreshment gaane breathing kalam"],
          ["Plans — Premium Pro", "#plans", "premium pro price upi plan certificate"],
          ["AI Helper — 91 AI tool guide", "#ai-helper", "ai agent chatgpt gemini claude helper"],
          ["News — taaza khabar", "#news-live", "news khabar trading business technology"],
          ["Hackathon Guide", "#hackathon-news", "hackathon competition unstop devpost"],
          ["Help & Feedback", "#help-feedback", "help madad feedback contact shikayat"],
          ["Coding Lab — bhasha seekho", "#coding-lab", "python java javascript sql ml rust go kotlin typescript vibe coding"],
          ["Startup aur Business", "#startup-opportunities", "startup business entrepreneurship paisa company"],
          ["Wanda — AI dost", "#top", "wanda ai dost chat sawal hindi"]
        ];
        var input = document.getElementById("site-search-input");
        var results = document.getElementById("site-search-results");
        function paintSearch() {
          if (!input || !results) return;
          var q = input.value.trim().toLowerCase();
          var hits = index.filter(function (row) {
            return !q || (row[0] + " " + row[2]).toLowerCase().indexOf(q) !== -1;
          }).slice(0, 8);
          results.innerHTML = hits.length
            ? hits.map(function (row) { return '<a href="' + row[1] + '">' + row[0] + "</a>"; }).join("")
            : "<span>Ye nahi mila — Wanda se poochh lo, wo raasta batayegi.</span>";
        }
        if (input) { input.addEventListener("input", paintSearch); paintSearch(); }
      }

      initTopicDecor();
      initDailyAndSearch();
      /* Hackathon Raasta: pragati asal tick se, localStorage me save. */
      (function initHackathonPath() {
        var boxes = document.querySelectorAll("[data-hack-step]");
        if (!boxes.length) return;
        var saved = {};
        try { saved = JSON.parse(localStorage.getItem("df-hackathon-path") || "{}"); } catch (e) { saved = {}; }
        function render() {
          var done = 0;
          boxes.forEach(function (b) { if (b.checked) done++; });
          var el = document.getElementById("hackathon-progress");
          if (el) el.textContent = done + "/" + boxes.length;
        }
        boxes.forEach(function (b) {
          b.checked = !!saved[b.getAttribute("data-hack-step")];
          b.addEventListener("change", function () {
            saved[b.getAttribute("data-hack-step")] = b.checked;
            try { localStorage.setItem("df-hackathon-path", JSON.stringify(saved)); } catch (e) {}
            render();
          });
        });
        var reset = document.getElementById("hackathon-reset");
        if (reset) reset.addEventListener("click", function () {
          saved = {};
          boxes.forEach(function (b) { b.checked = false; });
          try { localStorage.removeItem("df-hackathon-path"); } catch (e) {}
          render();
        });
        render();
      })();
    })();
