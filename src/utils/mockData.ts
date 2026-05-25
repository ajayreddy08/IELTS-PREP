import { VocabWord } from "../types";

export const IELTS_THEMES = [
  "Sustainable Architecture",
  "Technology & Automation",
  "Global Climate Shift",
  "Urban Development",
  "Cognitive Psychology",
  "History & Archaeology",
  "Space Exploration",
  "Macroeconomics",
  "Education Systems",
];

export const DAILY_IDIOMS = [
  { idiom: "At the eleventh hour", meaning: "At the last possible moment.", example: "He submitted his IELTS writing task at the eleventh hour." },
  { idiom: "A double-edged sword", meaning: "Something that has both advantages and disadvantages.", example: "Rapid industrial wealth is a double-edged sword for developing countries." },
  { idiom: "To burn the midnight oil", meaning: "To study or work late into the night.", example: "Focused students burn the midnight oil for that Band 9." },
  { idiom: "Go hand in hand", meaning: "To exist together or be closely connected.", example: "Economic expansion and energy production always go hand in hand." },
  { idiom: "Take something with a grain of salt", meaning: "To view assertion with skepticism.", example: "We should take these unproven statistics with a grain of salt." },
];

export const DAILY_GRAMMAR_LESSONS = [
  {
    level: "Band 9 Strategy",
    title: "Inversion for Strong Emphasis",
    description: "Start sentences with negative adverbials to emphasize key points in your writing task 2 or speaking module.",
    formula: "Not only + [auxiliary verb] + [subject] + [verb] + but also...",
    example: "Not only does industrial automation streamline production, but it also creates high-skilled jobs."
  },
  {
    level: "Writing Task 1",
    title: "Passive Voice in Process Diagrams",
    description: "In Task 1 process prompts, focus on actions rather than who does them.",
    formula: "Subject + is/are/has been + [past participle verb]",
    example: "Next, the raw clay is filtered twice before being subjected to heating chambers."
  },
  {
    level: "Band 8 Range",
    title: "Third Conditional for Speculation",
    description: "Show grammatical range in Task 2 by speculating about past events.",
    formula: "If + subject + had + participle, subject + would/might have + participle",
    example: "If governments had enacted these laws earlier, the species would not have been pushed to extinction."
  }
];

export const FLASHCARDS: VocabWord[] = [
  { word: "Ameliorate", type: "verb", definition: "To make something bad or unsatisfactory better.", example: "Proper welfare programs can ameliorate local poverty issues.", collocations: ["ameliorate conditions", "ameliorate problems"] },
  { word: "Pragmatic", type: "adjective", definition: "Dealing with things sensibly and realistically in a practical way.", example: "Cities need pragmatic guidelines to control traffic growth.", collocations: ["pragmatic approach", "pragmatic strategy"] },
  { word: "Pernicious", type: "adjective", definition: "Having a harmful effect, especially in a gradual or subtle way.", example: "The pernicious effect of false online statistics cannot be overlooked.", collocations: ["pernicious influence", "pernicious habit"] },
  { word: "Cognizant", type: "adjective", definition: "Having knowledge or being fully aware of something.", example: "Educators must remain cognizant of cognitive growth rates.", collocations: ["cognizant of risks", "fully cognizant"] },
  { word: "Substantiate", type: "verb", definition: "Provide evidence to support or prove the truth of.", example: "The student failed to substantiate their opinions with factual studies.", collocations: ["substantiate claims", "substantiate findings"] },
  { word: "Equivocal", type: "adjective", definition: "Open to more than one interpretation; ambiguous.", example: "The results of the secondary scientific study were equivocal.", collocations: ["equivocal stance", "equivocal results"] },
  { word: "Ubiquitous", type: "adjective", definition: "Present, appearing, or found everywhere.", example: "Mobile terminals are now ubiquitous in most modern households.", collocations: ["ubiquitous presence", "ubiquitous design"] },
];

// Curated safe academic passages for reading module
export const CURATED_READING_PASSGES = [
  {
    id: "sericulture",
    title: "The History and Science of Sericulture",
    passage: `Sericulture, the intensive cultivation of silkworms for the production of silk, is an industry whose origins run deep within the annals of ancient human civilization. Archaeological evidence suggests that the practical domestication of the silkworm, Bombyx mori, began in China as early as 3000 BCE. For centuries, the secrets of silk production were guarded with extreme severity by Chinese imperial authorities; exporting silkworm eggs or revealing the technical process carried the ultimate penalty of public execution.

Silk is composed of a natural protein fiber produced by the silkworm larvae. The caterpillar spins a cocoon of fine, continuous filament surrounding itself to prepare for pupation. This filament, initially extruded as twin viscous threads from its salivary glands, is held together by a natural protein-gum called sericin. To obtain viable silk, these cocoons must be treated under high steam or boiling water. This process delicate dissolves a portion of the sericin, allowing the extremely long fiber to be unwound, or 'reeled', without breaking. Each cocoon can produce from 500 up to 1,500 meters of pristine filament thread.

While Chinese dominion over silk remained virtually absolute, trade routes known as the Silk Road emerged, bridging Asia to European realms. It was not until the sixth century CE that Roman Byzantine Emperor Justinian successfully commissioned two Nestorian monks to smuggle silkworm eggs from Khotan inside hollow bamboo walking staffs. This audacious act of early industrial espionage breached the eastern monopoly, spawning silk industries across the Mediterranean, which eventually blossomed in major European trade centers like Lyon and Venice during the late Middle Ages.`,
    tfQuestions: [
      { id: 1, questionText: "Revealing the methods of silk cultivation to foreigners in ancient China was punishable by death.", correctAnswer: "True", explanation: "The passage states that revealing the technical process carried the ultimate penalty of public execution." },
      { id: 2, questionText: "A silkworm cocoon is made of duplicate strands bound by a protein adhesive called sericin.", correctAnswer: "True", explanation: "The passage notes that the filament is extruded as twin viscous threads held together by a natural protein-gum called sericin." },
      { id: 3, questionText: "European merchants successfully manufactured synthetic silk mimicking Bombyx mori in Venice.", correctAnswer: "False", explanation: "The text explains they smuggled real silkworm eggs to establish natural silk industries, and does not mention synthetic silk cultivation." },
    ],
    gapFillQuestions: [
      { id: 4, sentenceWithGap: "The practice of sericulture is traced back to ancient [gap] around 3000 BCE.", correctAnswer: "China", explanation: "First paragraph states that domestication began in China as early as 3000 BCE." },
      { id: 5, sentenceWithGap: "The silkworm pupation cocoon must be treated with steam or raw [gap] water to unlock the silk strand.", correctAnswer: "boiling", explanation: "Second paragraph says cocoons must be treated under high steam or boiling water." },
      { id: 6, sentenceWithGap: "Two monks transported silkworm eggs inside walking canes made of [gap] to Justinian.", correctAnswer: "bamboo", explanation: "Third paragraph explicitly mentions hollow bamboo walking staffs." },
    ]
  },
  {
    id: "urban-planning",
    title: "The Evolution of Urban Green Spaces",
    passage: `The integration of scheduled greenery into metropolitan habitats is a key focal point of modern urban design. During the onset of the Industrial Revolution in the 19th century, European municipal layouts became severely congested, resulting in widespread sanitation problems and cognitive fatigue among manual laborers. It was during this period that visionaries pioneered the 'Garden City' concept, positioning centralized public parks as critical therapeutic buffers.

Physiologically, urban tree canopies alleviate the 'Urban Heat Island' effect by shielding asphalt and brick surfaces from direct thermal rays and fostering evapotranspiration. Research demonstrates that strategically planted woodlands can reduce localized ambient temperatures by as much as three degrees Celsius. Furthermore, green spaces absorb airborne particulate pollutants such as sulfur oxide and nitrogen dioxide, acting as giant mechanical filters.

While the primary ecological benefits are clear, modern planning incorporates psychological dynamics. Clinical tests consistently reveal that as little as fifteen minutes of immersion in natural environments lowers cortisol markers associated with chronic stress. Today, cutting-edge builders utilize 'biophilic design' — installing vertical gardens on skyscraper facades and pocket parks in high-density corridors, proving that foliage is not a cosmetic luxury, but a structural necessity.`,
    tfQuestions: [
      { id: 1, questionText: "The Garden City concept was first developed to address factory labor health issues in the 19th century.", correctAnswer: "True", explanation: "The text mentions Garden Cities were pioneered during the 19th century industrial congestion to address sanitation and cognitive fatigue among manual laborers." },
      { id: 2, questionText: "Urban canopies reduce heat index mostly by generating sulfur oxides in metropolitan zones.", correctAnswer: "False", explanation: "Trees absorb sulfur oxides to filter pollutants; they reduce heat via shade and evapotranspiration." },
      { id: 3, questionText: "Building vertical gardens is more costly than standard horizontal landscaping formulas.", correctAnswer: "Not Given", explanation: "The passage mentions vertical gardens as a biophilic design, but does not provide any economic costing comparisons." },
    ],
    gapFillQuestions: [
      { id: 4, sentenceWithGap: "Parks were historically established as a biological [gap] against industrial congestion.", correctAnswer: "buffer", explanation: "Centralized public parks were positioned as therapeutic buffers." },
      { id: 5, sentenceWithGap: "Strategic vegetation can cool down local city neighborhoods by three [gap] Celsius.", correctAnswer: "degrees", explanation: "Passage notes woodland can reduce temperatures by three degrees Celsius." },
      { id: 6, sentenceWithGap: "The integration of vertical greenery into building designs is called [gap] architecture.", correctAnswer: "biophilic", explanation: "The passage notes cutting-edge builders utilize 'biophilic design'." },
    ]
  }
];

// Curated Audio transcripts and listening questions
export const CURATED_LISTENING_EXAMS = [
  {
    id: "listening-library",
    title: "Section 1: Academic Library Registration",
    accent: "British Male",
    transcript: `Librarian: Good morning! Welcome to the Oakridge University Main Library. How can I help you?
Student: Hello, yes. My name is Alex, and I would like to register for a library card. I'm a postgraduate student.
Librarian: Excellent. I can set that up immediately. First, can I get your full name?
Student: Yes, it's Alex Harrington. Spell Harrington as H-A-R-R-I-N-G-T-O-N.
Librarian: Got it. And what department are you affiliated with?
Student: I am doing a Master's program in Ecology, under the School of Environmental Sciences.
Librarian: Ah! Ecology, marvelous field. Okay. Now, what is your residential address here in town?
Student: I'm staying in the student residence halls at 42 Redwood Crescent. That is Redwood as the tree, and Crescent.
Librarian: Perfect. Do you have a contact telephone number?
Student: Yes, my mobile is 0-7-9-2, then double 4, 3, 1, 8.
Librarian: Clear: 0792 443 18. Perfect. Your library account will handle up to fifteen physical volumes on checkout in a single session. However, the standard return window is three weeks. If items are delayed, there is a small overdue fee of fifty pence per day.
Student: I'll make sure to bookmark the dates. Does the card also unlock the research database room?
Librarian: Yes, you just swipe the magnetic strip on the third-floor terminal.`,
    questions: [
      { id: 1, type: "gap-fill", questionText: "Student Name: Alex [gap]", correctAnswer: "Harrington", label: "Student last name: " },
      { id: 2, type: "gap-fill", questionText: "Department: School of [gap]", correctAnswer: "Ecology", label: "Student major field: " },
      { id: 3, type: "gap-fill", questionText: "Address: 42 [gap] Crescent", correctAnswer: "Redwood", label: "Street name: " },
      { id: 4, type: "gap-fill", questionText: "Total number of books allowed at once: [gap] books", correctAnswer: "15", label: "Borrow limit: " },
      { id: 5, type: "gap-fill", questionText: "Standard overdue fine per delayed day: [gap] pence", correctAnswer: "50", label: "Late fee: " },
    ]
  },
  {
    id: "listening-travel",
    title: "Section 2: Australian Regional Tourism Outline",
    accent: "Australian Female",
    transcript: `Speaker: G'day everyone, and welcome to this afternoon's briefing on tourism development along the stunning Coral Coast region. 
As coordinator for regional developments, I am thrilled to present our blueprint for the upcoming calendar year. Our key focus is to promote sustainable coastal stays that have a zero footprint on the local marine ecosystems. 
First of all, let me point you towards our eco-resort plans. The main resort node is positioned precisely near Sandy Point Reef. Guests can reach sandy reef by taking a scenic cruise from the jetty, which runs thrice daily starting at eight in the morning.
We have designed guided walking tours which run on Tuesdays and Saturdays. To reserve a place, you must purchase tickets at least twenty-four hours in advance from our visitor hub, and the standard fee is forty-five Australian dollars per tourist. 
In terms of bird watching, we have built a beautiful sheltered boardwalk, which winds over the Saltmarsh Reserve. Please note that binoculars are available to hire at the front gate for a tiny contribution of five dollars, which directly funds local bird rehabilitation programs.`,
    questions: [
      { id: 1, type: "gap-fill", questionText: "Main focus is promoting sustainable [gap] stays.", correctAnswer: "coastal", label: "Eco tourism type: " },
      { id: 2, type: "gap-fill", questionText: "Resort is placed adjacent to Sandy Point [gap].", correctAnswer: "Reef", label: "Geographical unit: " },
      { id: 3, type: "gap-fill", questionText: "Cost for walking tour per explorer: [gap] dollars", correctAnswer: "45", label: "Booking price: " },
      { id: 4, type: "gap-fill", questionText: "Binoculars can be rented at the desk for [gap] dollars.", correctAnswer: "5", label: "Equipment charge: " }
    ]
  }
];

// Curated Writing tasks
export const CURATED_WRITING_TASKS = {
  task1: [
    {
      id: "chart-population",
      title: "Task 1: Population Share Comparison",
      type: "Chart",
      chartDesc: "The bar chart compares the percentage of the population living in urban areas in three global regions between 1990 and 2026, with forecast points for 2035.",
      promptText: "Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
      dataSample: {
        labels: ["1990", "2008", "2026", "2035 (Forecast)"],
        series: [
          { region: "North America", values: [75, 79, 82, 85] },
          { region: "South America", values: [62, 69, 75, 80] },
          { region: "Asia Pacific", values: [32, 45, 56, 63] },
        ]
      }
    },
    {
      id: "map-urban",
      title: "Task 2: Municipal Infrastructure Layout",
      type: "Map",
      chartDesc: "These physical maps outline changes in the layout of a local seaside village called Oakhaven before (2000) and after (2026) the construction of heavy tourist facilities.",
      promptText: "Compare the historical layout maps and summarize the infrastructure developments.",
      dataSample: {
        developments: [
          "Destruction of farmland to construct 3 luxury hotels",
          "Building of an eastern pedestrian coastal boardwalk",
          "Addition of a dual roundabout system connecting state highways directly to beaches"
        ]
      }
    }
  ],
  task2: [
    {
      id: "opinion-tech",
      title: "Task 2: AI Automation Impacts",
      type: "Opinion Essay",
      promptText: "Some argue that rapid improvements in Artificial Intelligence will lead to job losses and a lack of meaning in human lives, whereas others claim it will foster unprecedented scientific breakthroughs and eradicate poverty. Discuss both views and give your opinion.",
      suggestedVocabulary: ["ameliorate", "pragmatic", "ubiquitous", "pernicious", "unprecedented", "catalyst"],
      recommendedStructure: [
        "Paragraph 1: Introduction - Hook, Paraphrase statement, Outline clear stance",
        "Paragraph 2: Discuss AI's threat (automation bias, unemployment risk, pernicious psychological drift)",
        "Paragraph 3: Discuss AI's potential (solving complex pathology, material abundance, pragmatic benefits)",
        "Paragraph 4: Conclusion - Reiterate thesis and end with a predictive, balanced forward speculation"
      ]
    },
    {
      id: "opinion-education",
      title: "Task 2: Free Graduate Education",
      type: "Discussion/Opinion Essay",
      promptText: "Certain nations provide free university tuition for all graduate students. Many believe it enables equal opportunity, while others claim it wastes taxpayer resources because too many students attend without academic drive. Discuss both views and give your opinion.",
      suggestedVocabulary: ["egalitarian", "substantiate", "cognizant", "fiscal constraints", "disincentivize"],
      recommendedStructure: [
        "Paragraph 1: Introduction - Paraphrase tuition debate, present personal stance.",
        "Paragraph 2: Benefits (social flexibility, eradication of barriers for impoverished geniuses).",
        "Paragraph 3: Issues (diploma devaluation, major strain on fiscal budgets).",
        "Paragraph 4: Conclusion - Synthesize points and assert final prediction."
      ]
    }
  ]
};

// Curated speaking cue cards
export const CURATED_SPEAKING_PROMPTS = {
  part1: [
    "Tell me about your home country and hometown. What attracts tourists to your city?",
    "Do you prefer to study in the morning or late at night? Why?",
    "How often do you read books, and what genres do you find most appealing?"
  ],
  part2: [
    {
      topic: "Describe an environmental concern in your country.",
      bullets: [
        "What specific concern it is",
        "How long it has been in existence",
        "What measures are currently being taken to ameliorate this problem",
        "And explain why this topic is highly relevant for your future generation."
      ]
    },
    {
      topic: "Describe a modern piece of technology you enjoy using.",
      bullets: [
        "What the device or software is",
        "How often you interface with it",
        "What pragmatic problems it helps you solve",
        "And explain how it has reformed your daily study workflow."
      ]
    }
  ],
  part3: [
    "How does heavy reliance on industrial tech redefine the workforce structure?",
    "Do you think governments or private corporations should shoulder the cost of environmental preservation?",
    "In what ways has the speed of modern globalization influenced localized cultural traditions?"
  ]
};

// Mock leaderboards to drive gamification
export const SH_LEADERBOARD = [
  { name: "Siddharth Chen", country: "Singapore", xp: 12450, badgeCount: 12, band: "8.5" },
  { name: "Fatima Al-Sudairy", country: "United Arab Emirates", xp: 11900, badgeCount: 10, band: "8.5" },
  { name: "Igor Smirnov", country: "Kazakhstan", xp: 10800, badgeCount: 9, band: "8.0" },
  { name: "Yuki Tanaka", country: "Japan", xp: 9540, badgeCount: 8, band: "8.0" },
  { name: "Marie Dubois", country: "France", xp: 8200, badgeCount: 6, band: "7.5" }
];

export const SH_BADGES = [
  { id: "pioneer", name: "Roadmap Pioneer", description: "Completed onboarding & initialized a Band 9 roadmap.", icon: "Compass", color: "text-blue-500 bg-blue-100 dark:bg-blue-900/30" },
  { id: "streak3", name: "Midnight Oil", description: "Maintained a 3-day continuous study run.", icon: "Flame", color: "text-amber-500 bg-amber-100 dark:bg-amber-900/30" },
  { id: "writingMaster", name: "Grand Essayist", description: "Successfully submitted a Writing Task with AI Band > 8.0.", icon: "PenTool", color: "text-emerald-500 bg-emerald-100 dark:bg-emerald-900/30" },
  { id: "orator", name: "Fluent Orator", description: "Graded on speaking cue cards with direct pronunciation reviews.", icon: "Mic", color: "text-purple-500 bg-purple-100 dark:bg-purple-900/30" },
  { id: "mockExpert", name: "Exam Crusader", description: "Completed an end-to-end simulated mock exam session.", icon: "ShieldCheck", color: "text-rose-500 bg-rose-100 dark:bg-rose-900/30" },
];
