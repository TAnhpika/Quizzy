/** Ngân hàng câu hỏi: WDU (247 câu) — load on demand */
(function (global) {
    const bank = [
        {
                "id": 1,
                "text": "What is a common source of error in UX surveys that can affect data quality?",
                "options": [
                        "High response rates",
                        "Clear and concise questions",
                        "Ambiguous or leading questions",
                        "Use of multiple-choice questions"
                ],
                "answer": 2,
                "explanation": "Ambiguous or leading questions",
                "keywords": "Q: UX survey error source | A: ambiguous · leading questions"
        },
        {
                "id": 2,
                "text": "What is a primary goal when analyzing data from user tests?",
                "options": [
                        "To confirm that the design meets business objectives",
                        "To identify areas where users encounter difficulties",
                        "To validate the technical feasibility of the design",
                        "To assess the aesthetic appeal of the interface"
                ],
                "answer": 1,
                "explanation": "To identify areas where users encounter difficulties",
                "keywords": "Q: user test data analysis goal | A: identify areas · users encounter difficulties"
        },
        {
                "id": 3,
                "text": "What is a key criterion when evaluating low-fidelity prototypes?",
                "options": [
                        "Ability to test core user tasks",
                        "Visual style and branding",
                        "Use of advanced interaction patterns",
                        "Detailed animations"
                ],
                "answer": 0,
                "explanation": "Ability to test core user tasks",
                "keywords": "Q: low-fidelity prototype evaluation criterion | A: ability to test · core user tasks"
        },
        {
                "id": 4,
                "text": "What is a common challenge when conducting in-situ observations?",
                "options": [
                        "Participants behaving unnaturally due to being observed",
                        "Difficulty in accessing the user's environment",
                        "Collecting too much quantitative data",
                        "Lack of visual data"
                ],
                "answer": 0,
                "explanation": "Participants behaving unnaturally due to being observed",
                "keywords": "Q: in-situ observation challenge | A: participants behaving unnaturally · due to being observed"
        },
        {
                "id": 5,
                "text": "What is \"page depth\" in website analytics?",
                "options": [
                        "The number of pages visited during a single user session",
                        "The time spent on each page by a user",
                        "The number of visitors who return to the site regularly",
                        "The number of clicks on a page's primary button"
                ],
                "answer": 0,
                "explanation": "The number of pages visited during a single user session",
                "keywords": "Q: page depth definition | A: number of pages visited · single user session"
        },
        {
                "id": 6,
                "text": "What is the primary focus of Heuristic Evaluation?",
                "options": [
                        "To analyze system speed and performance",
                        "To review a UI using Nielsen's 10 heuristics",
                        "To conduct focus groups with real users",
                        "To test the visual appeal of the design"
                ],
                "answer": 1,
                "explanation": "To review a UI using Nielsen's 10 heuristics",
                "keywords": "Q: Heuristic Evaluation primary focus | A: review UI · Nielsen's 10 heuristics"
        },
        {
                "id": 7,
                "text": "What is the goal of labeling clusters in the affinity wall method?",
                "options": [
                        "To create catchy titles for each cluster",
                        "To summarize the common theme or issue represented by the notes in the cluster",
                        "To provide a detailed breakdown of each user's feedback",
                        "To list all the observations without organizing them"
                ],
                "answer": 1,
                "explanation": "To summarize the common theme or issue represented by the notes in the cluster",
                "keywords": "Q: affinity wall cluster labeling | A: summarize common theme · represented by notes"
        },
        {
                "id": 8,
                "text": "What is the primary purpose of conducting user interviews in UX research?",
                "options": [
                        "To test the final product",
                        "To gather quantitative data",
                        "To understand user needs and behaviors",
                        "To train new designers"
                ],
                "answer": 2,
                "explanation": "To understand user needs and behaviors",
                "keywords": "Q: UX research user interviews purpose | A: understand user needs · behaviors"
        },
        {
                "id": 9,
                "text": "What does the Gulf of Execution refer to?",
                "options": [
                        "The gap when users interpret the results of their actions",
                        "The difficulty in understanding the actions required to achieve a goal",
                        "The gap when the goal is too complex to reach",
                        "The failure of actions when feedback is not provided"
                ],
                "answer": 1,
                "explanation": "The difficulty in understanding the actions required to achieve a goal",
                "keywords": "Q: Gulf of Execution definition | A: difficulty in understanding · actions required · achieve goal"
        },
        {
                "id": 10,
                "text": "What are the benefits of brainstorming in group ideation?",
                "options": [
                        "Stimulates creativity and diverse perspectives",
                        "Ensures immediate solutions are found",
                        "Eliminates the need for further design steps",
                        "Focuses on individual expertise"
                ],
                "answer": 0,
                "explanation": "Stimulates creativity and diverse perspectives",
                "keywords": "Q: brainstorming benefits | A: stimulates creativity · diverse perspectives"
        },
        {
                "id": 11,
                "text": "Which of the following methods are effective for gathering user needs? (Select all that apply)",
                "options": [
                        "User interviews",
                        "Surveys",
                        "Ignoring negative feedback",
                        "Copying competitors' features"
                ],
                "answer": 0,
                "explanation": "User interviews · Surveys",
                "keywords": "Q: user needs gathering methods | A: user interviews · surveys",
                "answers": [
                        0,
                        1
                ]
        },
        {
                "id": 12,
                "text": "What method would you develop to boost survey response rates for a mobile app?",
                "options": [
                        "Use complex survey jargon",
                        "Offer incentives, clear opt-outs",
                        "Require all questions be answered",
                        "Hide the survey's purpose"
                ],
                "answer": 1,
                "explanation": "Offer incentives, clear opt-outs",
                "keywords": "Q: boost survey response rates | A: offer incentives · clear opt-outs"
        },
        {
                "id": 13,
                "text": "Which sampling method should be used when aiming to minimize bias and ensure generalizability in research findings?",
                "options": [
                        "Convenience sampling",
                        "Probability sampling",
                        "Purposeful sampling",
                        "Non-probability sampling"
                ],
                "answer": 1,
                "explanation": "Probability sampling",
                "keywords": "Q: minimize bias sampling method | A: probability sampling"
        },
        {
                "id": 14,
                "text": "Which of the following is not a question that can be answered by getting feedback on wireframes?",
                "options": [
                        "Do screens contain the right functional components?",
                        "Does the screen layout make sense?",
                        "Is the displayed content ordered correctly?",
                        "Do the screens provide adequate navigation?"
                ],
                "answer": 0,
                "explanation": "Do screens contain the right functional components?",
                "keywords": "Q: wireframes feedback limitation | A: right functional components"
        },
        {
                "id": 15,
                "text": "Which of the following best describes a \"persona\" in UX design?",
                "options": [
                        "A fictional character representing a user type",
                        "A real user interviewed during research",
                        "A list of product features",
                        "A prototype of the final product"
                ],
                "answer": 0,
                "explanation": "A fictional character representing a user type",
                "keywords": "Q: persona definition | A: fictional character · representing user type"
        },
        {
                "id": 16,
                "text": "Which of the following is an example of a tool commonly used for creating wireframes in UX design?",
                "options": [
                        "Blender",
                        "Figma",
                        "Unity",
                        "Maya"
                ],
                "answer": 1,
                "explanation": "Figma",
                "keywords": "Q: wireframe creation tool | A: Figma"
        },
        {
                "id": 17,
                "text": "Which of the following are types of user-entered inputs?",
                "options": [
                        "GPS",
                        "Text fields where users enter free-form responses",
                        "Widgets like calendar pickers or on/off switches",
                        "Voice input, like dictation typing",
                        "All options on this list except GPS"
                ],
                "answer": 4,
                "explanation": "All options on this list except GPS",
                "keywords": "Q: user-entered inputs types | A: all options · except GPS"
        },
        {
                "id": 18,
                "text": "Which of the following best describes the correct approach to note-taking?",
                "options": [
                        "Writing down only the main ideas using brief phrases and key details.",
                        "Recording only the information that won't be captured by audio or video.",
                        "Accepting that there isn't a single correct method for taking notes.",
                        "Noting only the follow-up questions you plan to ask later in the conversation."
                ],
                "answer": 2,
                "explanation": "Accepting that there isn't a single correct method for taking notes.",
                "keywords": "Q: note-taking approach | A: no single correct method · taking notes"
        },
        {
                "id": 19,
                "text": "Which of the following best describes a low-fidelity prototype?",
                "options": [
                        "A fully functional product",
                        "A detailed visual representation with interactive elements",
                        "A simple, often hand-drawn, representation of a design concept",
                        "A final version ready for deployment"
                ],
                "answer": 0,
                "explanation": "A fully functional product",
                "keywords": "Q: low-fidelity prototype description | A: fully functional product"
        },
        {
                "id": 20,
                "text": "A team proposes bypassing heuristic evaluation and moving directly to user testing for a website design. How would you assess this decision based on UX evaluation principles?",
                "options": [
                        "Support it, as user testing is always superior",
                        "Oppose it, as heuristic evaluation is faster and finds different issues",
                        "Support it, as heuristic evaluation is unnecessary",
                        "Oppose it, as user testing requires more evaluators"
                ],
                "answer": 1,
                "explanation": "Oppose it, as heuristic evaluation is faster and finds different issues",
                "keywords": "Q: bypass heuristic evaluation assessment | A: oppose it · faster · finds different issues"
        },
        {
                "id": 21,
                "text": "Besides usability testing, what is another research method that can be conducted remotely?",
                "options": [
                        "Product assembly",
                        "Diary studies",
                        "Server maintenance",
                        "Eye-tracking in physical stores"
                ],
                "answer": 1,
                "explanation": "Diary studies",
                "keywords": "Q: remote research method | A: diary studies"
        },
        {
                "id": 22,
                "text": "In-situ observation is particularly useful for",
                "options": [
                        "Understanding user behavior in their natural environment",
                        "Testing the technical performance of a product",
                        "Conducting large-scale surveys",
                        "Gathering statistical data on user preferences"
                ],
                "answer": 0,
                "explanation": "Understanding user behavior in their natural environment",
                "keywords": "Q: in-situ observation usefulness | A: user behavior · natural environment"
        },
        {
                "id": 23,
                "text": "Select all the benefits of conducting usability testing early in the UX design process. (Select all that apply)",
                "options": [
                        "Identify potential design flaws",
                        "Guarantees project success",
                        "Improves user satisfaction",
                        "Ensures compliance with industry standards"
                ],
                "answer": 0,
                "explanation": "Identify potential design flaws · Improves user satisfaction",
                "keywords": "Q: early usability testing benefits | A: identify design flaws · improves user satisfaction",
                "answers": [
                        0,
                        2
                ]
        },
        {
                "id": 24,
                "text": "A single designer can usually conduct a test of a lo-fi prototype by him/herself.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 0,
                "explanation": "True",
                "keywords": "Q: solo designer lo-fi test | A: True"
        },
        {
                "id": 25,
                "text": "Wireframes can test design concepts, as well as help designers decide among multiple ways of designing a piece of functionality.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 0,
                "explanation": "True",
                "keywords": "Q: wireframes test concepts | A: True"
        },
        {
                "id": 26,
                "text": "Creation of many alternative solutions increases the quality of the final design.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 0,
                "explanation": "True",
                "keywords": "Q: alternative solutions creation | A: True"
        },
        {
                "id": 27,
                "text": "Designers prototype to test their design ideas before resources are invested in expensive and time-consuming software development.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 0,
                "explanation": "True",
                "keywords": "Q: prototype before development | A: True"
        },
        {
                "id": 28,
                "text": "Granularity of the needed information is an important consideration when designing system inputs.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 0,
                "explanation": "True",
                "keywords": "Q: information granularity input design | A: True"
        },
        {
                "id": 29,
                "text": "Mode can change how multiple aspects of the system behave.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 0,
                "explanation": "True",
                "keywords": "Q: mode changes system behavior | A: True"
        },
        {
                "id": 30,
                "text": "It's possible to create a useful, functional interactive prototype with very simple tools, such as paper, post-it notes, and scotch tape.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 0,
                "explanation": "True",
                "keywords": "Q: simple interactive prototype tools | A: True"
        },
        {
                "id": 31,
                "text": "One of your goals in designing products with a good user experience should be to fail as early and often as possible.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 0,
                "explanation": "True",
                "keywords": "Q: fail early and often goal | A: True"
        },
        {
                "id": 32,
                "text": "\"Push\" output can time information delivery for maximum effectiveness.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 0,
                "explanation": "True",
                "keywords": "Q: Push output delivery timing | A: True"
        },
        {
                "id": 33,
                "text": "\"Pull\" output gives user high level of control of information access.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 0,
                "explanation": "True",
                "keywords": "Q: Pull output user control | A: True"
        },
        {
                "id": 34,
                "text": "Problem scoping is a fundamental part of the design process.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 0,
                "explanation": "True",
                "keywords": "Q: semi-structured interview definition | A: pre-determined questions · open-ended probing"
        },
        {
                "id": 35,
                "text": "Sketching is used both for generating and for communicating ideas.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 0,
                "explanation": "True",
                "keywords": "Q: user-centered design focus | A: user needs · throughout design process"
        },
        {
                "id": 36,
                "text": "Scenarios help designers reflect on user needs, how technology might address those needs, and potential issues that might arise with the use of the envisioned technology.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 0,
                "explanation": "True",
                "keywords": "Q: usability testing purpose | A: evaluate product · testing with users"
        },
        {
                "id": 37,
                "text": "Technical determinists believe that sometimes the properties of technologies almost necessitate certain kinds of consequences.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 0,
                "explanation": "True",
                "keywords": "Q: think-aloud protocol | A: verbalize thoughts · during task execution"
        },
        {
                "id": 38,
                "text": "Baseline statistics such as task completion rate, time spent on task, and/or error rates should be included in user test reports.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 0,
                "explanation": "True",
                "keywords": "Q: visual hierarchy purpose | A: arrange elements · indicate importance"
        },
        {
                "id": 39,
                "text": "When sketching to come up with different design solutions, you should stop the first time you run out of ideas.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 1,
                "explanation": "False",
                "keywords": "Q: formative vs summative evaluation | A: during development vs finished product"
        },
        {
                "id": 40,
                "text": "Affordances of user interface don't have much influence on how easily users learn to use the system.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 1,
                "explanation": "False",
                "keywords": "Q: card sorting technique | A: organize information · user mental models"
        },
        {
                "id": 41,
                "text": "Although there are different types of input, UX designers only need to focus on designing the information that users will explicitly enter into the system.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 1,
                "explanation": "False",
                "keywords": "Q: Nielsen aesthetic minimalist design | A: remove unnecessary elements · reduce cognitive load"
        },
        {
                "id": 42,
                "text": "Bill Buxton states that all design is \"compromise.\" By this he means that fundamentally no design is particularly good.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 1,
                "explanation": "False",
                "keywords": "Q: cognitive walkthrough focus | A: learnability · first-time users"
        },
        {
                "id": 43,
                "text": "Designers should aim to generate about half a dozen solutions when they ideate.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 1,
                "explanation": "False",
                "keywords": "Q: A/B testing definition | A: compare two versions · determine better performance"
        },
        {
                "id": 44,
                "text": "Designers usually solve the exact design problem they are initially presented with.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 1,
                "explanation": "False",
                "keywords": "Q: mental model definition | A: user's belief · how system works"
        },
        {
                "id": 45,
                "text": "Designers conduct formative research using a single, unified set of methods.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 1,
                "explanation": "False",
                "keywords": "Q: accessibility in UX design | A: usable by people · with disabilities"
        },
        {
                "id": 46,
                "text": "Excellent drawing skills are needed to create effective storyboards.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 1,
                "explanation": "False",
                "keywords": "Q: primary persona definition | A: main target user · design focus"
        },
        {
                "id": 47,
                "text": "Formal research methods are always preferable to informal methods for doing formative research.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 1,
                "explanation": "False",
                "keywords": "Q: user journey map | A: visual representation · user experience over time"
        },
        {
                "id": 48,
                "text": "You should always include a pre-test questionnaire in any user test you conduct.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 1,
                "explanation": "False",
                "keywords": "Q: Likert scale in surveys | A: measure attitudes · rating scale"
        },
        {
                "id": 49,
                "text": "In order to have a mental model of a system that enable them to use that system effectively, users need to understand the technical underpinnings of that system.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 1,
                "explanation": "False",
                "keywords": "Q: heuristic evaluation evaluator count | A: 3 to 5 evaluators · find most issues"
        },
        {
                "id": 50,
                "text": "In UX, \"Design\" is concerned only with the aesthetic (or beauty-related) aspects of products.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 1,
                "explanation": "False",
                "keywords": "Q: affordance definition | A: perceived properties · suggest how to use"
        },
        {
                "id": 51,
                "text": "Ideation mostly happens at the start of the design process when the designer is first coming up with possible solutions to the design problem.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 1,
                "explanation": "False",
                "keywords": "Q: micro-interaction purpose | A: single task feedback · enhance delight"
        },
        {
                "id": 52,
                "text": "It is important to be good at drawing to use sketching in UX Design",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 1,
                "explanation": "False",
                "keywords": "Q: quantitative UX metrics | A: task completion time · error rate"
        },
        {
                "id": 53,
                "text": "It's typically obvious which design solution, among alternatives they generated, designers should pursue.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 1,
                "explanation": "False",
                "keywords": "Q: qualitative UX research data | A: user feelings · thoughts · motivations"
        },
        {
                "id": 54,
                "text": "It doesn't matter whether you initially create a low- or high-fidelity prototype. You can get the same kind of feedback on either.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 1,
                "explanation": "False",
                "keywords": "Q: information architecture definition | A: structural design · shared information environments"
        },
        {
                "id": 55,
                "text": "Personas are purely fictional characters.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 1,
                "explanation": "False",
                "keywords": "Q: tree testing method | A: evaluate findability · website hierarchy"
        },
        {
                "id": 56,
                "text": "The primary concern of design is to create artifacts and systems that are aesthetically pleasing.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 1,
                "explanation": "False",
                "keywords": "Q: first-click testing | A: examine first click · task success rate"
        },
        {
                "id": 57,
                "text": "The many new technological trends we discussed means that UX design as a process is fundamentally changing and that what we discussed in this course is not going to be useful a year or two from now.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 1,
                "explanation": "False",
                "keywords": "Q: System Usability Scale SUS | A: 10-item questionnaire · usability score"
        },
        {
                "id": 58,
                "text": "It is not the role of the UX researcher to assign severity to problems found in user testing--this should be left up to the product owner.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 1,
                "explanation": "False",
                "keywords": "Q: responsive design principle | A: adapts layout · various screen sizes"
        },
        {
                "id": 59,
                "text": "If you take good notes, there is no reason to capture a screen recording of user test sessions for later review.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 1,
                "explanation": "False",
                "keywords": "Q: dark patterns in UX | A: deceptive UI design · manipulate users"
        },
        {
                "id": 60,
                "text": "\"User Experience\" only describes the experience that people have while actually using a product, and not other related experiences like acquiring the product or fixing it when it breaks.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 1,
                "explanation": "False",
                "keywords": "Q: context of use components | A: users · tasks · equipment · environment"
        },
        {
                "id": 61,
                "text": "You have to be good at drawing to create sketches that are useful for design.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 1,
                "explanation": "False",
                "keywords": "Q: empathy map quadrants | A: says · thinks · does · feels"
        },
        {
                "id": 62,
                "text": "You need to have a degree in psychology in order to understand the principles behind good UX.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 1,
                "explanation": "False",
                "keywords": "Q: task analysis purpose | A: understand user workflow · step-by-step"
        },
        {
                "id": 63,
                "text": "Wizard of Oz prototypes are most useful for prototyping screen-based applications",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 1,
                "explanation": "False",
                "keywords": "Q: user flow diagram | A: path taken by user · complete a task"
        },
        {
                "id": 64,
                "text": "While designers have to set defaults for many design elements, these default values rarely matter since users can just change them at any time.",
                "options": [
                        "True",
                        "False"
                ],
                "answer": 1,
                "explanation": "False",
                "keywords": "Q: Wizard of Oz testing | A: human simulates · system intelligence"
        },
        {
                "id": 65,
                "text": "Which of the following is not a characteristic of low-fidelity prototypes?",
                "options": [
                        "They should be quick to create",
                        "They should support the full sequence of actions needed to complete a task",
                        "They should be realistic",
                        "They should cover the functionality of the whole system."
                ],
                "answer": 2,
                "explanation": "They should be realistic",
                "keywords": "Q: rapid prototyping cycle | A: quick iterations · build · test · refine"
        },
        {
                "id": 66,
                "text": "Which of the following is NOT a type of sampling?",
                "options": [
                        "Census",
                        "Sampling Frame",
                        "Probability",
                        "Convenience"
                ],
                "answer": 1,
                "explanation": "Sampling Frame",
                "keywords": "Q: Guerilla usability testing | A: quick informal testing · public locations"
        },
        {
                "id": 67,
                "text": "When choosing an environment to conduct a user test session, which of the following is NOT an important characteristic of your chosen site?",
                "options": [
                        "Distraction-free",
                        "Private",
                        "Dedicated only for conducting user tests",
                        "Quiet"
                ],
                "answer": 2,
                "explanation": "Dedicated only for conducting user tests",
                "keywords": "Q: eye tracking heatmaps | A: visual attention hotspots · fixations"
        },
        {
                "id": 68,
                "text": "Which of the following is NOT an element of a typical scenario?",
                "options": [
                        "Agent",
                        "Actions",
                        "Location",
                        "Goals",
                        "Events"
                ],
                "answer": 2,
                "explanation": "Location",
                "keywords": "Q: Fitts's Law principle | A: target size · distance · movement time"
        },
        {
                "id": 69,
                "text": "Which of the following is NOT a method one would use to understand why people are using a product at certain times?",
                "options": [
                        "Surveys",
                        "Clickstream analytics",
                        "Concept Testing",
                        "Interviews",
                        "Remote testing"
                ],
                "answer": 2,
                "explanation": "Concept Testing",
                "keywords": "Q: Hick's Law principle | A: more choices · increases decision time"
        },
        {
                "id": 70,
                "text": "Which of the following does NOT impact the likelihood that something in long-term memory will be recalled?",
                "options": [
                        "Strength of association",
                        "Frequency of use",
                        "Recency of use",
                        "Accuracy of information"
                ],
                "answer": 3,
                "explanation": "Accuracy of information",
                "keywords": "Q: Miller's Law capacity | A: 7 plus minus 2 · short-term memory"
        },
        {
                "id": 71,
                "text": "Which of the following is NOT important to consider when defining your population?",
                "options": [
                        "Number of questions you want to ask",
                        "Characteristics of the people you're interested in",
                        "Survey mode",
                        "Relationship to the product"
                ],
                "answer": 0,
                "explanation": "Number of questions you want to ask",
                "keywords": "Q: Jakob's Law principle | A: users expect sites · work like other familiar sites"
        },
        {
                "id": 72,
                "text": "Which of the following is NOT something you should consider while writing questions?",
                "options": [
                        "Avoiding jargon.",
                        "Keeping language as simple as possible.",
                        "Ask one question at a time.",
                        "Making the question sound scientific."
                ],
                "answer": 3,
                "explanation": "Making the question sound scientific.",
                "keywords": "Q: signifier definition | A: signals where action · should take place"
        },
        {
                "id": 73,
                "text": "Which of the following should you NOT do when trying to establish rapport with an interview participant?",
                "options": [
                        "Talk about what other participants have been saying.",
                        "Make small talk at first.",
                        "Listen and observe how they respond.",
                        "Adopt a learning mindset."
                ],
                "answer": 0,
                "explanation": "Talk about what other participants have been saying.",
                "keywords": "Q: feedback heuristic rule | A: keep users informed · timely feedback"
        },
        {
                "id": 74,
                "text": "Which of the following is NOT a best practice when designing ordinal closed-ended questions?",
                "options": [
                        "Use direct labels",
                        "Use vague quantifiers rather than specific metrics",
                        "Provide a balanced scale",
                        "Provide scales that approximate the real world distribution"
                ],
                "answer": 1,
                "explanation": "Use vague quantifiers rather than specific metrics",
                "keywords": "Q: error prevention design | A: prevent problems · before they occur"
        },
        {
                "id": 75,
                "text": "Which of the following would NOT be an example of a sampling frame?",
                "options": [
                        "A social media site, like Twitter",
                        "An organization's email directory",
                        "All phone numbers in the U.S.",
                        "User names of everyone who logged into the site this month"
                ],
                "answer": 0,
                "explanation": "A social media site, like Twitter",
                "keywords": "Q: recognition over recall | A: make options visible · minimize memory load"
        },
        {
                "id": 76,
                "text": "Which of the following is NOT a way to match your UX goals to survey methods?",
                "options": [
                        "Launch an exploratory survey to determine UX goals.",
                        "Ask why you want to have the data.",
                        "Have a story for why surveys are the best way to meet this UX goal.",
                        "Define goals before choosing metrics."
                ],
                "answer": 0,
                "explanation": "Launch an exploratory survey to determine UX goals.",
                "keywords": "Q: user control and freedom | A: clear emergency exit · undo · redo"
        },
        {
                "id": 77,
                "text": "Which of the following topics are NOT a common part of the introduction to an interview?",
                "options": [
                        "How confidentiality will be handled",
                        "Expected duration of the interview",
                        "How many other interview participants there are",
                        "Overall goals of the interview"
                ],
                "answer": 2,
                "explanation": "How many other interview participants there are",
                "keywords": "Q: consistency and standards | A: follow platform conventions · predictable behavior"
        },
        {
                "id": 78,
                "text": "Which of the following is NOT something to think about if you are going to use Amazon's Mechanical Turk to recruit respondents?",
                "options": [
                        "How to pay a fair wage to Turkers",
                        "The shakiness of the demographic data about Turkers",
                        "How to check for the validity of responses",
                        "Response rates for Turkers"
                ],
                "answer": 3,
                "explanation": "Response rates for Turkers",
                "keywords": "Q: flexibility and efficiency | A: accelerators · customize frequent actions"
        },
        {
                "id": 79,
                "text": "Which of the following is NOT a way to increase the perceived benefit of participating in a survey?",
                "options": [
                        "Specify how the survey results will be used",
                        "Identify the trustworthiness of the sponsoring organization",
                        "Make the survey as short as possible",
                        "Stress that opportunities to respond are limited"
                ],
                "answer": 2,
                "explanation": "Make the survey as short as possible",
                "keywords": "Q: help and documentation | A: easy to search · concrete task steps"
        },
        {
                "id": 80,
                "text": "Which of the following is NOT a best practice in writing nominal closed-ended questions?",
                "options": [
                        "Avoid unequal response options",
                        "Use \"select all that apply\" responses rather than forced choices.",
                        "Constrain the number of response options that you provide",
                        "Randomize response options when necessary"
                ],
                "answer": 1,
                "explanation": "Use \"select all that apply\" responses rather than forced choices.",
                "keywords": "Q: error recovery message | A: plain language · indicate problem · suggest solution"
        },
        {
                "id": 81,
                "text": "Which of the following is NOT an example of convenience sampling?",
                "options": [
                        "Asking people on a street corner to answer some questions.",
                        "Posting flyers in a doctor's office asking for participants who have had a cold recently.",
                        "Asking your friends on Facebook or Twitter to answer questions for you.",
                        "Emailing all students at a university based on a random sample of email addresses provided by the administration."
                ],
                "answer": 3,
                "explanation": "Emailing all students at a university based on a random sample of email addresses provided by the administration.",
                "keywords": "Q: Double Diamond stages | A: discover · define · develop · deliver"
        },
        {
                "id": 82,
                "text": "Which of the following is NOT a reason you would want to have a high response rate?",
                "options": [
                        "If you want to be more confident that you've detected a difference/change.",
                        "If your population is very heterogeneous.",
                        "If you want to be able to conduct more complicated statistical analyses.",
                        "If you want to detect smaller, or more subtle differences/changes."
                ],
                "answer": 2,
                "explanation": "If you want to be able to conduct more complicated statistical analyses.",
                "keywords": "Q: design thinking mindset | A: human-centered · iterative · experimental"
        },
        {
                "id": 83,
                "text": "Which of the following is NOT a way of reducing the burden for a respondent to participate in your survey?",
                "options": [
                        "Asking people who use a site's shopping cart how they feel about that experience.",
                        "Keep the survey as short as you can without compromising quality.",
                        "Reduce the complexity of questions by making them easy to understand.",
                        "Asking one group of respondents to forward the survey invite to their social networks."
                ],
                "answer": 0,
                "explanation": "Asking people who use a site's shopping cart how they feel about that experience.",
                "keywords": "Q: stakeholder interview purpose | A: business goals · technical constraints"
        },
        {
                "id": 84,
                "text": "Which of the following is NOT an advantage of lo-fi prototyping?",
                "options": [
                        "You can identify problems before investing significant resources into a design direction.",
                        "You can work out aspects of graphic design such as fonts and color schemes, which have the largest impact on user experience.",
                        "Stakeholders are more likely to give honest feedback if they perceive that design ideas are \"sketchy\" rather than highly polished.",
                        "Lo-fi prototypes are easy to change, allowing you to iterate more rapidly than you could if you were creating more complex prototypes."
                ],
                "answer": 1,
                "explanation": "You can work out aspects of graphic design such as fonts and color schemes, which have the largest impact on user experience.",
                "keywords": "Q: competitive analysis focus | A: competitor strengths · weaknesses · gaps"
        },
        {
                "id": 85,
                "text": "Which of the following is typically NOT TRUE of user testing?",
                "options": [
                        "You should not know who the test participants are, and they should not know who you are.",
                        "You should observe test participants using the system directly.",
                        "You should recruit test participants who are representative of your target users.",
                        "You should give test participants specific tasks to carry out using the system."
                ],
                "answer": 0,
                "explanation": "You should not know who the test participants are, and they should not know who you are.",
                "keywords": "Q: focus group limitation | A: groupthink · dominant personalities"
        },
        {
                "id": 86,
                "text": "Which of the following data types is typically not collected in a user test?",
                "options": [
                        "Task completion",
                        "Task timing",
                        "Critical incidents",
                        "Expected purchase price"
                ],
                "answer": 3,
                "explanation": "Expected purchase price",
                "keywords": "Q: diary study duration | A: longitudinal research · over days or weeks"
        },
        {
                "id": 87,
                "text": "Which of the following is not part of a typical UX design process?",
                "options": [
                        "Understanding the problem.",
                        "Generating possible solutions",
                        "Establishing the sale price for a product",
                        "Assessing prototypes and finding new problems"
                ],
                "answer": 2,
                "explanation": "Establishing the sale price for a product",
                "keywords": "Q: remote unmoderated testing | A: participants complete tasks · own time · without facilitator"
        },
        {
                "id": 88,
                "text": "Which of the following would you typically not include in a debrief interview?",
                "options": [
                        "Review of problems encountered during tasks",
                        "General questions about perceived usefulness and comparisons to similar systems",
                        "Demographic questions like age, gender, and education level",
                        "A \"wrap-up\" question in which you ask participants for any additional thoughts that weren't covered already"
                ],
                "answer": 2,
                "explanation": "Demographic questions like age, gender, and education level",
                "keywords": "Q: usability benchmark metric | A: standard baseline · track improvements"
        },
        {
                "id": 89,
                "text": "Which of the following is not considered a primitive visual feature that is processed in the first, and fastest, stage of visual processing?",
                "options": [
                        "angle of intersection",
                        "proximity",
                        "shade/contrast",
                        "motion"
                ],
                "answer": 1,
                "explanation": "proximity",
                "keywords": "Q: Net Promoter Score NPS | A: likelihood to recommend · loyalty metric"
        },
        {
                "id": 90,
                "text": "Which of the following is not another name for the kind of qualitative research methodology you learned in this course?",
                "options": [
                        "Ethnographic research.",
                        "Contextual inquiry.",
                        "User needs assessment.",
                        "Socio-technical extraction."
                ],
                "answer": 3,
                "explanation": "Socio-technical extraction.",
                "keywords": "Q: Customer Effort Score CES | A: ease of interaction · resolving issues"
        },
        {
                "id": 91,
                "text": "Which of the following is not one of the three things you learned in this course?",
                "options": [
                        "Conducting semi-structured interviews",
                        "Observing users",
                        "Coding of qualitative texts",
                        "Analyzing data with affinity walls"
                ],
                "answer": 2,
                "explanation": "Coding of qualitative texts",
                "keywords": "Q: high-fidelity prototype use | A: usability testing · stakeholder presentations"
        },
        {
                "id": 92,
                "text": "About how long does an item remain in short-term memory if it is not actively maintained through rehearsal?",
                "options": [
                        "Less than one second",
                        "A few seconds",
                        "A few minutes",
                        "Up to an hour"
                ],
                "answer": 1,
                "explanation": "A few seconds",
                "keywords": "Q: paper prototype advantage | A: rapid creation · low cost · early feedback"
        },
        {
                "id": 93,
                "text": "Bill Buxton claims that sketching is not just a byproduct of design, but is central to design thinking and learning.",
                "options": [
                        "Sketching",
                        "Beauty",
                        "Functionality",
                        "User Testing"
                ],
                "answer": 0,
                "explanation": "Sketching",
                "keywords": "Q: moodboard purpose | A: visual inspiration · tone · aesthetic direction"
        },
        {
                "id": 94,
                "text": "Designing thoughtful defaults is important for several reasons. Which of the following is not a reason for designing good defaults.",
                "options": [
                        "Defaults define out-of-the-box experience",
                        "Defaults are easily changed.",
                        "Defaults decrease onboarding time",
                        "Defaults can have large consequences."
                ],
                "answer": 1,
                "explanation": "Defaults are easily changed.",
                "keywords": "Q: style guide vs design system | A: visual rules vs reusable components · code standards"
        },
        {
                "id": 95,
                "text": "In user testing, we generally ask test participants to verbalize what they are thinking as they perform tasks. What is this called?",
                "options": [
                        "Debriefing",
                        "The Think-Aloud Protocol",
                        "What You See Is What You Get",
                        "Screening"
                ],
                "answer": 1,
                "explanation": "The Think-Aloud Protocol",
                "keywords": "Q: design sprint duration | A: 5-day structured process · validate ideas"
        },
        {
                "id": 96,
                "text": "Which of the following is MOST true about offering a \"Don't Know\" option in your response categories?",
                "options": [
                        "Research shows people don't choose the \"Don't Know\" option when it's offered.",
                        "You should always include a \"Don't Know\" option in your written surveys.",
                        "It's best to do when the question asks for recall, not when asking for opinions.",
                        "The \"Don't Know\" option should only be used for opinion questions."
                ],
                "answer": 2,
                "explanation": "It's best to do when the question asks for recall, not when asking for opinions.",
                "keywords": "Q: service blueprint scope | A: frontstage · backstage processes · support systems"
        },
        {
                "id": 97,
                "text": "Which of the following is the MOST TRUE statement?",
                "options": [
                        "It can be hard to operationalize abstract concepts in a way that every respondent understands.",
                        "The best way to start a survey is by writing some questions, and then iterating on them.",
                        "People are very consistent in how they answer questions over time.",
                        "Pre-testing a survey is rarely worth the time it takes."
                ],
                "answer": 0,
                "explanation": "It can be hard to operationalize abstract concepts in a way that every respondent understands.",
                "keywords": "Q: customer journey vs user journey | A: end-to-end brand experience vs specific product interaction"
        },
        {
                "id": 98,
                "text": "Which of the following is the MOST TRUE about social exchange theory?",
                "options": [
                        "People consider the economic value to themselves of any given social exchange.",
                        "People think about the risk to themselves primarily in considering social exchanges.",
                        "People are really bad at guessing the cost/benefit of any given social exchange.",
                        "People use trust as a basis to make a cost/benefit guess on the value of a social exchange."
                ],
                "answer": 3,
                "explanation": "People use trust as a basis to make a cost/benefit guess on the value of a social exchange.",
                "keywords": "Q: storytelling in UX | A: communicate user needs · build stakeholder empathy"
        },
        {
                "id": 99,
                "text": "Which of the following is the MOST TRUE statement about how people remember things?",
                "options": [
                        "People remember their past behavior well enough to give accurate survey responses.",
                        "Memory can be guided back to accuracy through careful prompts.",
                        "Memory fades over time, but people are good at remembering routine actions.",
                        "Memory fades over time, and often doesn't capture routine actions."
                ],
                "answer": 3,
                "explanation": "Memory fades over time, and often doesn't capture routine actions.",
                "keywords": "Q: accessibility contrast ratio WCAG AA | A: 4.5 to 1 · normal text"
        },
        {
                "id": 100,
                "text": "Which of the following is the MOST TRUE statement?",
                "options": [
                        "It's better to get a low response rate from a small sample than it is to get a high response rate from a big sample.",
                        "Response rates are only important for national, probability studies.",
                        "Response rates are not connected to survey quality.",
                        "It's better to get a high response rate from a small sample than a low response rate from a big sample."
                ],
                "answer": 3,
                "explanation": "It's better to get a high response rate from a small sample than a low response rate from a big sample.",
                "keywords": "Q: inclusive design principle | A: design for diverse abilities · benefits everyone"
        },
        {
                "id": 101,
                "text": "Which of the following is the MOST IMPORTANT consideration in picking what type of question type to use?",
                "options": [
                        "The demographic makeup of your population",
                        "The type of analysis you plan on doing",
                        "The type of sampling you're using",
                        "The mode your survey will be delivered in"
                ],
                "answer": 1,
                "explanation": "The type of analysis you plan on doing",
                "keywords": "Q: progressive disclosure | A: show necessary details · reveal complex info on demand"
        },
        {
                "id": 102,
                "text": "Which of the following statement about open-ended questions is most FALSE?",
                "options": [
                        "They are the easiest type of question to analyze.",
                        "They allow respondents to answer without limiting the range of responses.",
                        "They are more frequently skipped than other types of questions.",
                        "They are often used when we haven't pre-defined response categories."
                ],
                "answer": 0,
                "explanation": "They are the easiest type of question to analyze.",
                "keywords": "Q: cognitive load reduction | A: chunk information · clear visual hierarchy"
        },
        {
                "id": 103,
                "text": "Factors that capture the ways in which you expect your users to differ can be expressed as:",
                "options": [
                        "Recruiting criterial",
                        "Diversity criteria",
                        "Success criteria",
                        "Tasks"
                ],
                "answer": 1,
                "explanation": "Diversity criteria",
                "keywords": "Q: microcopy in UI | A: small instructional text · guide user actions"
        },
        {
                "id": 104,
                "text": "When reporting an issue found through user testing you should report all of the following EXCEPT:",
                "options": [
                        "Recommendation",
                        "Severity",
                        "Evidence",
                        "Clear description of the problem",
                        "The names of the participants who encountered them"
                ],
                "answer": 4,
                "explanation": "The names of the participants who encountered them",
                "keywords": "Q: empty state design | A: guide users · next steps · onboarding"
        },
        {
                "id": 105,
                "text": "All of the following are important to do when observing a user testing session, EXCEPT for:",
                "options": [
                        "Capture recordings of the user's screen",
                        "Capture audio recordings of the user thinking aloud",
                        "Notify participants as soon as they have met each task's success criteria",
                        "Use a logging sheet to capture when critical incidents occur"
                ],
                "answer": 2,
                "explanation": "Notify participants as soon as they have met each task's success criteria",
                "keywords": "Q: onboarding UX goal | A: teach core value · facilitate initial success"
        },
        {
                "id": 106,
                "text": "When making a recommendation for how to address a problem, you should consider all of the following EXCEPT:",
                "options": [
                        "Identifying best practices from competitors' products",
                        "Declining to provide a recommendation, admitting you have no good ideas",
                        "Suggesting further research to better characterize the problem",
                        "Recommending an iterative design process to find the best solution"
                ],
                "answer": 1,
                "explanation": "Declining to provide a recommendation, admitting you have no good ideas",
                "keywords": "Q: breadcrumbs navigation | A: show current location · hierarchical trail"
        },
        {
                "id": 107,
                "text": "Neilsen's set of 10 heuristics was designed to meet all of the following criteria EXCEPT:",
                "options": [
                        "The heuristics are exhaustive and detailed enough to tell a designer exactly what elements to include in every possible part of every possible user interface",
                        "The heuristics are applicable to a wide range of different platforms and interaction modalities (e.g., mouse-and-keyboard, touch-based mobile, speech)",
                        "The heuristics are compact enough to be taught to a non-expert within a few hours",
                        "The heuristics are backed up by systematic research showing that the set of heuristics could explain a range of usability problems observed across numerous usability tests with multiple systems"
                ],
                "answer": 0,
                "explanation": "The heuristics are exhaustive and detailed enough to tell a designer exactly what elements to include in every possible part of every possible user interface",
                "keywords": "Q: call to action CTA | A: prompt immediate user action · clear button"
        },
        {
                "id": 108,
                "text": "Which of the following is a BAD question to ask during a user needs assessment interview?",
                "options": [
                        "Could you tell me about a recent time when you used the \"undo\" feature?",
                        "Tell me more--what was the context when you used the \"undo\" feature?",
                        "What functionality would you have liked to have to complete the task?",
                        "Was it because you didn't know about the \"undo\" feature that you were unable to complete the task?"
                ],
                "answer": 3,
                "explanation": "Was it because you didn't know about the \"undo\" feature that you were unable to complete the task?",
                "keywords": "Q: infinite scroll vs pagination | A: content discovery vs search and retrieval"
        },
        {
                "id": 109,
                "text": "Which of the following is the LEAST true statement about open-ended questions?",
                "options": [
                        "Responses require effort for coding and analysis.",
                        "Respondents are more likely to skip open-ended questions.",
                        "They can require more data cleaning.",
                        "They provide bad data because responses are not standardized."
                ],
                "answer": 3,
                "explanation": "They provide bad data because responses are not standardized.",
                "keywords": "Q: skeleton screens purpose | A: perceive faster load times · content placeholder"
        },
        {
                "id": 110,
                "text": "Which of the following is LEAST true about extrinsic, or material, incentives?",
                "options": [
                        "You should frame incentives as gifts, not as payment.",
                        "Incentives given *before* the survey are more effective.",
                        "The more money you offer, the more likely people are to participate.",
                        "Lotteries (a chance to win a larger reward) are not very effective as incentives."
                ],
                "answer": 2,
                "explanation": "The more money you offer, the more likely people are to participate.",
                "keywords": "Q: optimistic UI updates | A: update interface instantly · before server responds"
        },
        {
                "id": 111,
                "text": "Which of the following is a STRENGTH of surveys as a UX method?",
                "options": [
                        "Measuring Behaviors",
                        "Understanding why people do things",
                        "Describing Opinions of a Group of People",
                        "Conducting Exploratory Work"
                ],
                "answer": 2,
                "explanation": "Describing Opinions of a Group of People",
                "keywords": "Q: mobile-first design approach | A: design smallest screen first · scale up"
        },
        {
                "id": 112,
                "text": "Which of these aspects make the key findings section particularly good? (Select all that apply)",
                "options": [
                        "It lists UX issues ranked by priority based on evidence of actual user testing feedback",
                        "It includes actionable recommendations of how to fix the UX issues",
                        "It includes visuals of possible designs that would fix the UX issues",
                        "It only focuses on two main UX issues"
                ],
                "answer": 0,
                "explanation": "It lists UX issues ranked by priority based on evidence of actual user testing feedback · It includes actionable recommendations of how to fix the UX issues",
                "keywords": "Q: touch target size minimum | A: 44 by 44 pixels · touch accuracy",
                "answers": [
                        0,
                        1
                ]
        },
        {
                "id": 113,
                "text": "If this was the full test plan, which of the following suggestions might help clarify the plan? (Select all that apply)",
                "options": [
                        "Specify Recruiting Criteria",
                        "Complete the Test Script",
                        "Add task instructions for users to replicate",
                        "Include Follow-Up Questions"
                ],
                "answer": 1,
                "explanation": "Complete the Test Script · Add task instructions for users to replicate",
                "keywords": "Q: thumb zone in mobile UX | A: easy-to-reach area · single-handed use",
                "answers": [
                        1,
                        2
                ]
        },
        {
                "id": 114,
                "text": "For each UX issue, the report includes the: (Select all that apply)",
                "options": [
                        "Severity",
                        "Evidence",
                        "Clear description of the problem",
                        "Name of the participant who encountered the issue"
                ],
                "answer": 0,
                "explanation": "Severity · Evidence · Clear description of the problem",
                "keywords": "Q: hamburger menu drawback | A: low discoverability · hides navigation items",
                "answers": [
                        0,
                        1,
                        2
                ]
        },
        {
                "id": 115,
                "text": "Which of the following components of UX were discussed in this week's lectures? (Select all that apply)",
                "options": [
                        "Value",
                        "Usability",
                        "Desirability",
                        "Adoptability",
                        "Scrollability",
                        "Monetizability"
                ],
                "answer": 0,
                "explanation": "Value · Usability · Desirability · Adoptability",
                "keywords": "Q: tab bar navigation role | A: top-level destinations · 3 to 5 items",
                "answers": [
                        0,
                        1,
                        2,
                        3
                ]
        },
        {
                "id": 116,
                "text": "What makes these good research questions for a needs-finding study? (Select all that apply)",
                "options": [
                        "They're open ended, not leading",
                        "They seek to learn about what problems there are with existing solutions",
                        "They are questions that can be answered by interviewing the target user population",
                        "They will help the researcher learn how users currently complete the activity that their design will try to improve"
                ],
                "answer": 0,
                "explanation": "They're open ended, not leading · They seek to learn about what problems there are with existing solutions · They are questions that can be answered by interviewing the target user population · They will help the researcher learn how users currently complete the activity that their design will try to improve",
                "keywords": "Q: bottom sheet UI pattern | A: contextual options · accessible mobile surface",
                "answers": [
                        0,
                        1,
                        2,
                        3
                ]
        },
        {
                "id": 117,
                "text": "What alternative approaches can you use to engage people in research results? (Select all that apply)",
                "options": [
                        "Extensive report",
                        "Have stakeholders attend study sessions and participate in analyzing and interpreting data.",
                        "Create and show videos of critical moments during tests",
                        "Emails that include bullet point findings",
                        "Brief executive summary"
                ],
                "answer": 1,
                "explanation": "Have stakeholders attend study sessions and participate in analyzing and interpreting data. · Create and show videos of critical moments during tests · Emails that include bullet point findings · Brief executive summary",
                "keywords": "Q: modal dialog usage | A: critical decisions · interrupts workflow",
                "answers": [
                        1,
                        2,
                        3,
                        4
                ]
        },
        {
                "id": 118,
                "text": "What elements should a script include for a remote moderated test? (Select all that apply)",
                "options": [
                        "Obtain Consent",
                        "Make introductions",
                        "Build rapport",
                        "Exact instructions for how to complete tasks",
                        "Set expectations for duration and content of test",
                        "Set expectations for role of moderator and observer"
                ],
                "answer": 0,
                "explanation": "Obtain Consent · Make introductions · Build rapport · Set expectations for duration and content of test · Set expectations for role of moderator and observer",
                "keywords": "Q: toast notification behavior | A: non-intrusive feedback · auto dismisses",
                "answers": [
                        0,
                        1,
                        2,
                        4,
                        5
                ]
        },
        {
                "id": 119,
                "text": "What kinds of information might be part of qualitative data analysis? I. Quotations from interviews. II. Observed actions or events. III. Inferred facts from interviews.",
                "options": [
                        "I only",
                        "I and II only",
                        "II only",
                        "I, II and III"
                ],
                "answer": 3,
                "explanation": "I, II and III",
                "keywords": "Q: inline form validation | A: instant feedback · upon field completion"
        },
        {
                "id": 120,
                "text": "Which of the following steps will you be learning about in this user needs assessment course? I. Preparing for and conducting interviews. II. Observing users using a product or service. III. Analyzing qualitative data to arrive at insights.",
                "options": [
                        "I and II",
                        "I and III",
                        "II and III",
                        "I, II, and III"
                ],
                "answer": 3,
                "explanation": "I, II, and III",
                "keywords": "Q: accordion UI pattern | A: expand collapse sections · conserve space"
        },
        {
                "id": 121,
                "text": "In which of the following contexts can you use qualitative data analysis? I. Understanding user needs II. Making sense of non-quantitative data III. Condensing complex information",
                "options": [
                        "I only",
                        "I and II",
                        "I and III",
                        "I, II, and III"
                ],
                "answer": 3,
                "explanation": "I, II, and III",
                "keywords": "Q: carousel slider drawback | A: low interaction rate · banner blindness"
        },
        {
                "id": 122,
                "text": "Which of the following is worth noticing in an observation? I. The physical context where the user is. II. Pauses or missteps the user makes. III. Comments the user makes during a task.",
                "options": [
                        "II only",
                        "III only",
                        "II and III",
                        "I, II and III"
                ],
                "answer": 3,
                "explanation": "I, II and III",
                "keywords": "Q: dropdown menu usability | A: hide options · slower selection than radio buttons"
        },
        {
                "id": 123,
                "text": "Which of the following should you aim for when arranging interviews? I. The participant should be a user or potential user of the product or service. II. The interview should be held where the product or service would normally be used. III. The time should be when the product or service would normally be used.",
                "options": [
                        "I and II",
                        "I and III",
                        "II and III",
                        "I, II and III"
                ],
                "answer": 3,
                "explanation": "I, II and III",
                "keywords": "Q: radio button vs checkbox | A: single select vs multiple select"
        },
        {
                "id": 124,
                "text": "In a semi-structured interview, why would you want to avoid a question such as \"Was it because you didn't know about the 'undo' feature that you were unable to complete the task?\" I. It is leading -- you are feeding a possible answer to the participant. II. It is closed-ended -- this is a yes-or-no question. III. It is judgmental -- you are suggesting that the participant's lack of knowledge was a problem.",
                "options": [
                        "I and II",
                        "I and III",
                        "II and III",
                        "I, II and III"
                ],
                "answer": 3,
                "explanation": "I, II and III",
                "keywords": "Q: toggle switch usage | A: binary state change · immediate effect"
        },
        {
                "id": 125,
                "text": "What consideration is not important when deciding what platform or technology solution you will use for testing? I. Metrics that may be collected II. Panel access III. Network speed requirements IV. Screen, Audio, or other data collection, as appropriate for test V. None of the above",
                "options": [
                        "I, II, III",
                        "I, II",
                        "II, IV",
                        "I, III, IV",
                        "V"
                ],
                "answer": 4,
                "explanation": "V",
                "keywords": "Q: tooltip UI component | A: brief explanatory text · on hover or focus"
        },
        {
                "id": 126,
                "text": "Which of the following are good guidelines for using an interview protocol? I. Memorize the protocol, so that you don't have to refer to it that much during the interview itself. II. Avoid asking any questions that are not open-ended. III. Ask the questions exactly as they are written and in the order they are written.",
                "options": [
                        "I only",
                        "II only",
                        "III only",
                        "I and III"
                ],
                "answer": 0,
                "explanation": "I only",
                "keywords": "Q: stepper UI component | A: multi-step progress · guided sequence"
        },
        {
                "id": 127,
                "text": "Which of the following are techniques that might be used in qualitative data analysis? I. Clustering II. Running a statistical regression III. Finding patterns",
                "options": [
                        "I only",
                        "III only",
                        "I and III",
                        "I, II and III"
                ],
                "answer": 2,
                "explanation": "I and III",
                "keywords": "Q: sticky navigation bar | A: remains visible · during scrolling"
        },
        {
                "id": 128,
                "text": "Which of the following is a method one would use to learn more about users' attitudes, preferences, context, and needs? I. Interviews (Remote or in-person) II. Clickstream analytics III. Behavioral analytics (surveys) IV. A/B Testing",
                "options": [
                        "I and II",
                        "I and III",
                        "I, II, and IV",
                        "I, II, III, and IV"
                ],
                "answer": 1,
                "explanation": "I and III",
                "keywords": "Q: mega menu usage | A: large multi-category sites · visual navigation"
        },
        {
                "id": 129,
                "text": "At what point in a product or service's life-cycle should one conduct a user needs assessment? I. Before designing a new product or service. II. Before considering a re-design of an existing product or service. III. Just before releasing a new product or service that has already been designed.",
                "options": [
                        "I only",
                        "II only",
                        "I and II",
                        "II and III"
                ],
                "answer": 2,
                "explanation": "I and II",
                "keywords": "Q: search autocomplete benefit | A: speeds up typing · suggests relevant queries"
        },
        {
                "id": 130,
                "text": "Under what circumstances is remote testing appropriate? I. It is difficult to access the product/experience. II. Participants from a variety of geographic locations are needed. III. Time is limited. IV. There is a lot of Personally Identifiable Information required. V. All of the above",
                "options": [
                        "I, II, III",
                        "I, IV",
                        "I, III, IV",
                        "II, III",
                        "V"
                ],
                "answer": 3,
                "explanation": "II, III",
                "keywords": "Q: faceted search filters | A: refine results · multiple dimensions"
        },
        {
                "id": 131,
                "text": "When is it most appropriate to conduct remote moderated testing? I. Redirection and discussion are required II. Users can complete tasks without instruction III. Finding participants local to your lab is challenging IV. You want to see and explore user's digital contexts V. All of the above",
                "options": [
                        "I, II, III",
                        "I, IV",
                        "I, III",
                        "I, III, IV",
                        "V"
                ],
                "answer": 3,
                "explanation": "I, III, IV",
                "keywords": "Q: zero search results page | A: suggest alternatives · spelling corrections"
        },
        {
                "id": 132,
                "text": "Which of the following are the hallmarks of good research questions? I. Clarity II. Consistency III. Ability to be answered IV. Ethical excellence V. Significance",
                "options": [
                        "I, II, and III",
                        "I, II, and V",
                        "IV and V",
                        "II, IV, and V",
                        "I, III, IV, and V"
                ],
                "answer": 4,
                "explanation": "I, III, IV, and V",
                "keywords": "Q: gamification in UX | A: game mechanics · increase engagement"
        },
        {
                "id": 133,
                "text": "What preparations should you make ahead of both remote moderated as well as unmoderated testing? I. Review alternate paths II. Be online 10-15 minutes early III. Determine what metrics to collect and how IV. Obtain informed consent V. Overrecruit VI. All of the above",
                "options": [
                        "I, II, III",
                        "I, III, IV, V",
                        "II, IV, V",
                        "I, IV",
                        "VI"
                ],
                "answer": 1,
                "explanation": "I, III, IV, V",
                "keywords": "Q: voice user interface VUI | A: speech interaction · conversational commands"
        },
        {
                "id": 134,
                "text": "Write the stages of action in the correct order: I. Interpreting the State of the World II. Selecting the Action III. Evaluating the Outcome IV. Executing the Action V. Forming the Intention VI. Perceiving the State of the World",
                "options": [
                        "V, II, IV, VI, I, III",
                        "I, II, III, IV, V, VI"
                ],
                "answer": 0,
                "explanation": "V, II, IV, VI, I, III",
                "keywords": "Q: conversational AI UI | A: natural language prompts · contextual replies"
        },
        {
                "id": 135,
                "text": "___ means \"to make an idea real or concrete.\"",
                "options": [
                        "Assessment",
                        "Communication",
                        "Reification",
                        "Reflection"
                ],
                "answer": 2,
                "explanation": "Reification",
                "keywords": "Q: augmented reality AR UX | A: digital overlay · physical environment"
        },
        {
                "id": 136,
                "text": "What is another name for the affinity wall technique?",
                "options": [
                        "The KJ Method",
                        "Relatedness clustering",
                        "Holmes deduction",
                        "Jiro Dreams of Sushi"
                ],
                "answer": 0,
                "explanation": "The KJ Method",
                "keywords": "Q: haptic feedback role | A: tactile confirmation · enhances realism"
        },
        {
                "id": 137,
                "text": "What kind of interviews are you learning about in this course?",
                "options": [
                        "Group, remote, semi-structured.",
                        "Individual, remote, structured.",
                        "Individual, in-person, semi-structured.",
                        "Group, in-person, unstructured."
                ],
                "answer": 2,
                "explanation": "Individual, in-person, semi-structured.",
                "keywords": "Q: dark mode benefit | A: reduces eye strain · battery efficiency"
        },
        {
                "id": 138,
                "text": "What does the System Usability Scale measure?",
                "options": [
                        "Perceived usability",
                        "Number of tasks successfully completed",
                        "Frequency of errors",
                        "Number of usability principles violated"
                ],
                "answer": 0,
                "explanation": "Perceived usability",
                "keywords": "Q: micro-animations purpose | A: guide focus · smooth state transitions"
        },
        {
                "id": 139,
                "text": "What term is used to describe the actual questions you ask people?",
                "options": [
                        "Respondent",
                        "Instrument",
                        "Frame",
                        "Population"
                ],
                "answer": 1,
                "explanation": "Instrument",
                "keywords": "Q: skeuomorphism vs flat design | A: realistic textures vs clean minimalist shapes"
        },
        {
                "id": 140,
                "text": "What type of question is the following survey question: How much do you like or dislike participating in surveys? (Extremely like – Extremely dislike, 1–5)",
                "options": [
                        "Bipolar ordinal",
                        "Unipolar ordinal",
                        "Nominal",
                        "Open-ended"
                ],
                "answer": 0,
                "explanation": "Bipolar ordinal",
                "keywords": "Q: neumorphism aesthetic | A: soft extruded shapes · subtle drop shadows"
        },
        {
                "id": 141,
                "text": "What was the title of this course?",
                "options": [
                        "Understanding User Needs",
                        "Designing User Experience",
                        "Surveying Users at Scale",
                        "Analyzing User Data"
                ],
                "answer": 0,
                "explanation": "Understanding User Needs",
                "keywords": "Q: course title | A: Understanding User Needs"
        },
        {
                "id": 142,
                "text": "Which of the following research techniques were taught in this specific course?",
                "options": [
                        "Experience sampling",
                        "A/B testing",
                        "Semi-structured interviews",
                        "Surveys and questionnaires"
                ],
                "answer": 2,
                "explanation": "Semi-structured interviews",
                "keywords": "Q: course research techniques | A: Semi-structured interviews"
        },
        {
                "id": 143,
                "text": "Which of the following is not a phase in the iterative design process?",
                "options": [
                        "Build",
                        "Design",
                        "Stylize",
                        "Assess"
                ],
                "answer": 2,
                "explanation": "Stylize",
                "keywords": "Q: not iterative design phase | A: Stylize"
        },
        {
                "id": 144,
                "text": "Which of the following is not a method for doing ideation?",
                "options": [
                        "Brainstorming",
                        "Mind-mapping",
                        "Timed idea generation",
                        "Tradeoff analysis",
                        "Sketching"
                ],
                "answer": 3,
                "explanation": "Tradeoff analysis",
                "keywords": "Q: not ideation method | A: Timed idea generation"
        },
        {
                "id": 145,
                "text": "Which of the following observation methodologies did you learn in this course?",
                "options": [
                        "Sit-and-stare methodology",
                        "Shock-and-awe technique",
                        "Think-aloud protocol",
                        "Poke-or-nudge routine"
                ],
                "answer": 2,
                "explanation": "Think-aloud protocol",
                "keywords": "Q: observation methodology | A: Sit-and-stare methodology"
        },
        {
                "id": 146,
                "text": "Which of the following data types is arguably the most important to capture when conducting a formative, problem-finding user test?",
                "options": [
                        "Critical incidents",
                        "Perceived usability",
                        "Suggested improvements",
                        "Participant demographics"
                ],
                "answer": 0,
                "explanation": "Critical incidents",
                "keywords": "Q: data type interview notes | A: Qualitative data"
        },
        {
                "id": 147,
                "text": "Which position on the social effects of technology claims that technological adoption is primarily governed by the needs of different social groups and that it has little to do with the properties of the actual technology?",
                "options": [
                        "Social determinists",
                        "Technical determinists",
                        "Interactionists"
                ],
                "answer": 0,
                "explanation": "Social determinists",
                "keywords": "Q: primary purpose of interview | A: develop understanding · user needs"
        },
        {
                "id": 148,
                "text": "Which component of the QOC framework articulates conditions or constraints that the design needs to meet?",
                "options": [
                        "Questions",
                        "Options",
                        "Criteria",
                        "None of the others"
                ],
                "answer": 2,
                "explanation": "Criteria",
                "keywords": "Q: Criteria in QOC framework | A: standards used · evaluate design options"
        },
        {
                "id": 149,
                "text": "Which type of recruiting criteria would the following question screen for? \"In the past week, how many hours did you spend completing coursework on edX? 0, 1-2, 3-5, or more than 5\"",
                "options": [
                        "Expertise",
                        "Behavioral",
                        "Characteristic",
                        "Attitudinal"
                ],
                "answer": 1,
                "explanation": "Behavioral",
                "keywords": "Q: think-aloud test administrator | A: remind participant · say thoughts aloud"
        },
        {
                "id": 150,
                "text": "Which type of question asks the respondent to compare categories where there is no inherent order between the choices?",
                "options": [
                        "Ordinal closed-ended",
                        "Descriptive open-ended",
                        "Nominal closed-ended",
                        "List-of-items open-ended"
                ],
                "answer": 2,
                "explanation": "Nominal closed-ended",
                "keywords": "Q: Bill Buxton design quote | A: Sketching"
        },
        {
                "id": 151,
                "text": "About how many \"key findings\" should be included in a typical user test report?",
                "options": [
                        "1",
                        "2-3",
                        "5-10",
                        "20-50"
                ],
                "answer": 1,
                "explanation": "2-3",
                "keywords": "Q: not open-ended question | A: How many cups of coffee · drink per day"
        },
        {
                "id": 152,
                "text": "A collection of associated concepts in long-term memory is called what?",
                "options": [
                        "A thought",
                        "A schema",
                        "A mule",
                        "A gestalt"
                ],
                "answer": 1,
                "explanation": "A schema",
                "keywords": "Q: Bill Buxton compromise quote | A: True"
        },
        {
                "id": 153,
                "text": "According to Bill Moggridge, \"A representation of a design, made before the final solution exists\" is called a:",
                "options": [
                        "Design representation",
                        "Time capsule",
                        "Prototype",
                        "Brainstorm"
                ],
                "answer": 2,
                "explanation": "Prototype",
                "keywords": "Q: Bill Buxton all design good quote | A: False"
        },
        {
                "id": 154,
                "text": "A feature of an environment or system that communicates through verbiage or imagery what will happen if an action is taken is called:",
                "options": [
                        "A signifier",
                        "A signal",
                        "Feedback",
                        "An icon"
                ],
                "answer": 0,
                "explanation": "A signifier",
                "keywords": "Q: Lo-fi prototype requirement | A: False"
        },
        {
                "id": 155,
                "text": "A change in an environment or system that indicates that a user's action was recognized and communicates the result of that action is called:",
                "options": [
                        "Response time",
                        "A signal",
                        "Feedback",
                        "A dialogue box"
                ],
                "answer": 2,
                "explanation": "Feedback",
                "keywords": "Q: drawing skills for sketches | A: False"
        },
        {
                "id": 156,
                "text": "By helping users form effective conceptual models, we can help users to predict the results of actions they haven't yet performed using a system.",
                "options": [
                        "System images",
                        "Assumptions",
                        "Feedback",
                        "Conceptual models"
                ],
                "answer": 3,
                "explanation": "Conceptual models",
                "keywords": "Q: personas purely fictional | A: False"
        },
        {
                "id": 157,
                "text": "Bill Buxton claims that __________ is not just a byproduct of design, but is central to design thinking and learning.",
                "options": [
                        "Sketching",
                        "Beauty",
                        "Functionality",
                        "User Testing"
                ],
                "answer": 0,
                "explanation": "Sketching",
                "keywords": "Q: defaults rarely matter | A: False"
        },
        {
                "id": 158,
                "text": "Reducing the set of available actions to only those that are possible given a particular state of the system would be an example of applying:",
                "options": [
                        "Feedback",
                        "Constraints",
                        "Conceptual Models",
                        "Mapping"
                ],
                "answer": 1,
                "explanation": "Constraints",
                "keywords": "Q: Wizard of Oz screen apps | A: False"
        },
        {
                "id": 159,
                "text": "A model of the design process that shows both the iterative nature and also how it progresses towards an end goal is:",
                "options": [
                        "The spiral model",
                        "The waterfall model",
                        "The hub-and-spoke model",
                        "The wave model"
                ],
                "answer": 0,
                "explanation": "The spiral model",
                "keywords": "Q: 10 heuristics exhaustive | A: False"
        },
        {
                "id": 160,
                "text": "According to the original research on short-term memory, how many \"items\" can a person retain in short-term memory at one time?",
                "options": [
                        "One or two",
                        "About 7",
                        "About 10",
                        "There is no measurable limit"
                ],
                "answer": 1,
                "explanation": "About 7",
                "keywords": "Q: central vision angle | A: 5 degrees"
        },
        {
                "id": 161,
                "text": "According to Wikipedia, a \"direct manipulation interface\" is one that features \"continuous representation of objects of interest and rapid, reversible, and incremental actions and feedback.\" The \"continuous representation of objects of interest\" is best aligned with which principle of good UI design?",
                "options": [
                        "Prevent errors before they happen",
                        "Support recognition over recall",
                        "Employ aesthetic and minimalist design",
                        "Support user control and freedom"
                ],
                "answer": 1,
                "explanation": "Support recognition over recall",
                "keywords": "Q: instantaneous response time | A: 100 milliseconds"
        },
        {
                "id": 162,
                "text": "Critical incidents and verbal reports are both examples of what kind of user testing data?",
                "options": [
                        "Quantitative",
                        "Qualitative",
                        "Insignificant",
                        "Performance"
                ],
                "answer": 1,
                "explanation": "Qualitative",
                "keywords": "Q: eye tracking pattern | A: The letter 'F'"
        },
        {
                "id": 163,
                "text": "For a system's response to user input to be perceived as \"instantaneous\" by the user, what is the maximum time that can elapse between the user's action and the system response?",
                "options": [
                        "10 milliseconds",
                        "100 milliseconds",
                        "1 second",
                        "1 minute"
                ],
                "answer": 1,
                "explanation": "100 milliseconds",
                "keywords": "Q: Pop-out effect | A: Pop-out"
        },
        {
                "id": 164,
                "text": "Multiple choice questions like this are really just survey questions! What type of survey question is this?",
                "options": [
                        "Nominal closed-ended, choice unforced",
                        "Nominal closed-ended, choice forced",
                        "Ordinal closed-ended, choice unforced",
                        "Ordinal closed-ended, choice forced"
                ],
                "answer": 1,
                "explanation": "Nominal closed-ended, choice forced",
                "keywords": "Q: KJ Method affinity wall | A: The KJ Method"
        },
        {
                "id": 165,
                "text": "If a user of a system is unable to determine whether an action they took helped to move them closer to achieving their goal, we would say that the system fails to bridge:",
                "options": [
                        "The Gulf of Inspection",
                        "The Gulf of Expectation",
                        "The Gulf of Execution",
                        "The Gulf of Evaluation"
                ],
                "answer": 3,
                "explanation": "The Gulf of Evaluation",
                "keywords": "Q: Reification definition | A: Reification"
        },
        {
                "id": 166,
                "text": "If a user of a system is unable to find an option for action that they believe will move them closer to achieving their goal, we would say that the system fails to bridge:",
                "options": [
                        "The Gulf of Inspection",
                        "The Gulf of Expectation",
                        "The Gulf of Execution",
                        "The Gulf of Evaluation"
                ],
                "answer": 2,
                "explanation": "The Gulf of Execution",
                "keywords": "Q: short-term memory items count | A: About 7"
        },
        {
                "id": 167,
                "text": "Interviews, Observations, Surveys, User Testing, and Inspection Methods are all examples of:",
                "options": [
                        "Common UX mistakes",
                        "UX Design methods",
                        "UX Research methods",
                        "UX Marketing methods"
                ],
                "answer": 2,
                "explanation": "UX Research methods",
                "keywords": "Q: short-term memory duration | A: A few seconds"
        },
        {
                "id": 168,
                "text": "Rank these prototypes in order of fidelity, from low to high.",
                "options": [
                        "1, 2, 3",
                        "3, 2, 1",
                        "1, 3, 2",
                        "2, 1, 3"
                ],
                "answer": 0,
                "explanation": "1, 2, 3",
                "keywords": "Q: Bill Moggridge prototype quote | A: Prototype"
        },
        {
                "id": 169,
                "text": "The \"central vision\" portion of the human field of view, in which people can read text and recognize details in images, is approximately how wide?",
                "options": [
                        "5°",
                        "18°",
                        "30°",
                        "180°"
                ],
                "answer": 0,
                "explanation": "5°",
                "keywords": "Q: UX needs assessment scope device | A: on/off switch · better designed"
        },
        {
                "id": 170,
                "text": "The effect that makes it easy to recognize objects in a visual field that differ from their background and all other objects in simple visual features like color and texture is called:",
                "options": [
                        "saccade",
                        "gestalt",
                        "brightness",
                        "Pop-out"
                ],
                "answer": 3,
                "explanation": "Pop-out",
                "keywords": "Q: UX needs assessment scope course | A: people who take course · want out of it"
        },
        {
                "id": 171,
                "text": "The person who greets participants and communicates with them throughout a user test session is called the:",
                "options": [
                        "Logger",
                        "Moderator",
                        "Interviewer",
                        "Technician"
                ],
                "answer": 1,
                "explanation": "Moderator",
                "keywords": "Q: UX needs assessment scope store | A: local grocery store · accommodate customers"
        },
        {
                "id": 172,
                "text": "This term describes the total set of people you want to be able to represent with your survey.",
                "options": [
                        "Sample",
                        "Response Rate",
                        "Respondents",
                        "Population"
                ],
                "answer": 3,
                "explanation": "Population",
                "keywords": "Q: UX needs assessment scope website | A: Coursera interface · for quizzes"
        },
        {
                "id": 173,
                "text": "The pattern of eye fixations that people perform when processing a web page has been show what shape?",
                "options": [
                        "A circle",
                        "A spiral",
                        "The letter 'F'",
                        "The letter 'Z'"
                ],
                "answer": 2,
                "explanation": "The letter 'F'",
                "keywords": "Q: survey error type missed population | A: Coverage error"
        },
        {
                "id": 174,
                "text": "This is error that is introduced when your questions somehow don't actually get to the concept you're interested in.",
                "options": [
                        "Coverage Error",
                        "Sampling Error",
                        "Measurement error",
                        "Nonresponse Error"
                ],
                "answer": 2,
                "explanation": "Measurement error",
                "keywords": "Q: survey error type refusal | A: Nonresponse error"
        },
        {
                "id": 175,
                "text": "This is the error that is introduced because some portion of the population is refusing to answer your questions.",
                "options": [
                        "Coverage error",
                        "Nonresponse error",
                        "Sampling error",
                        "Measurement error"
                ],
                "answer": 1,
                "explanation": "Nonresponse error",
                "keywords": "Q: survey error type wrong questions | A: Measurement error"
        },
        {
                "id": 176,
                "text": "This is the error that is introduced because the way you are asking questions is going to miss some big chunk of your population of interest.",
                "options": [
                        "Measurement error",
                        "Nonresponse error",
                        "Sampling frame",
                        "Sampling error"
                ],
                "answer": 3,
                "explanation": "Sampling error",
                "keywords": "Q: survey error type random sample | A: Sampling error"
        },
        {
                "id": 177,
                "text": "Your client wants you to conduct a user test of their pre-release prototype to find the most important user interface problems to be fixed before the product is released. What kind of user test is your client asking you to perform?",
                "options": [
                        "Summative",
                        "Formative",
                        "Competitive",
                        "A/B"
                ],
                "answer": 1,
                "explanation": "Formative",
                "keywords": "Q: formative testing purpose | A: pre-release prototype · find UI problems"
        },
        {
                "id": 178,
                "text": "You are working on assessing the usability of a medical device. For regulatory reasons, you need to demonstrate that 99% of medical professionals can perform a certain task in under one minute. What kind of user test should you perform?",
                "options": [
                        "Comparative",
                        "Formative",
                        "Benchmark",
                        "Microusability"
                ],
                "answer": 2,
                "explanation": "Benchmark",
                "keywords": "Q: summative testing purpose | A: evaluate usability · finished product"
        },
        {
                "id": 179,
                "text": "What makes a problem \"wicked\" in design?",
                "options": [
                        "It has no single clear solution",
                        "It relates to app performance issues",
                        "It requires coding expertise",
                        "It is solved through visual design"
                ],
                "answer": 0,
                "explanation": "It has no single clear solution",
                "keywords": "Q: benchmark testing purpose | A: demonstrate 99 percent · perform task under 1 min"
        },
        {
                "id": 180,
                "text": "What makes the example shown effective at conveying the navigation flow?",
                "options": [
                        "It specifies where the user should click to progress to the next screen.",
                        "It is a digital prototype",
                        "It contains placeholder text"
                ],
                "answer": 0,
                "explanation": "It specifies where the user should click to progress to the next screen.",
                "keywords": "Q: comparative testing purpose | A: compare two systems · or prototypes"
        },
        {
                "id": 181,
                "text": "What makes these good research questions for a needs-finding study?",
                "options": [
                        "They're open ended, not leading",
                        "They seek to learn about what problems there are with existing solutions",
                        "They are questions that can be answered by interviewing the target user population",
                        "They will help the researcher learn how users currently complete the activity that their design will try to improve",
                        "All of the others"
                ],
                "answer": 4,
                "explanation": "All of the others",
                "keywords": "Q: semi-structured interview tone | A: conversational tone"
        },
        {
                "id": 182,
                "text": "Could you run user tests with this prototype and receive useful data to inform your designs?",
                "options": [
                        "Yes, any type of prototype can be used for user testing",
                        "No, only fully interactive digital prototypes will give you useful data",
                        "No, user testing is most effective when you use hand-drawn prototypes rather than ones created with graphic design software",
                        "No, you shouldn't use a prototype to conduct user testing"
                ],
                "answer": 0,
                "explanation": "Yes, any type of prototype can be used for user testing",
                "keywords": "Q: leading question in interview | A: Was it because you did not know · about X"
        },
        {
                "id": 183,
                "text": "Is this a good scope for a user test?",
                "options": [
                        "No, a user test must focus on only one task",
                        "Yes, it has users test the core functions of the app",
                        "No, a user test needs to compare two different systems",
                        "No, a user test needs to include testing every single task in the application to deliver valuable data"
                ],
                "answer": 1,
                "explanation": "Yes, it has users test the core functions of the app",
                "keywords": "Q: user test scope quality | A: Yes · test core functions · of app"
        },
        {
                "id": 184,
                "text": "What heuristic does this violate?",
                "options": [
                        "Visibility of system status",
                        "User control and freedom",
                        "Error prevention",
                        "Recognition vs recall"
                ],
                "answer": 1,
                "explanation": "User control and freedom",
                "keywords": "Q: test participant completed task | A: participant declares done · avoid moderator bias"
        },
        {
                "id": 185,
                "text": "Which of the following are among key tasks that were identified?",
                "options": [
                        "Customize automatic functions, Help, Log Out",
                        "Check map, Create a post, Log Out",
                        "Change security code, Create a post, Check recent events",
                        "Check map, Help, Activate function \"Robbery\""
                ],
                "answer": 3,
                "explanation": "Check map, Help, Activate function \"Robbery\"",
                "keywords": "Q: critical incidents in test | A: severe usability problems · encountered by users"
        },
        {
                "id": 186,
                "text": "This example would most likely be an example of (choose the BEST response):",
                "options": [
                        "Wireframes",
                        "Lo-Fi Prototype",
                        "Hi-Fi Prototype",
                        "Yes, wireframes need to look like a completely finished product"
                ],
                "answer": 0,
                "explanation": "Wireframes",
                "keywords": "Q: test report findings count | A: 2 to 3 · 5 to 10 findings"
        },
        {
                "id": 187,
                "text": "What is the problem with the following task description? \"Go to coursera.org. Hover over the button \"Explore\", then click \"Explore all of Coursera\". Scroll until you find the link to \"User Experience (UX) Research and Design\" Specialization. Click on it. On the resulting page, find the first course and enroll in it.\"",
                "options": [
                        "It is not realistic",
                        "It is not verifiable",
                        "It \"leads the witness\"",
                        "It is not the most efficient way of enrolling in a Coursera course"
                ],
                "answer": 2,
                "explanation": "It \"leads the witness\"",
                "keywords": "Q: Stage 1 visual primitives | A: color · contrast · orientation · motion"
        },
        {
                "id": 188,
                "text": "What is the problem with the following task description? \"Go to coursera.org and find a course that looks interesting to you. Find out more about it.\"",
                "options": [
                        "It is not realistic",
                        "It is not verifiable",
                        "It \"leads the witness\"",
                        "It is not the most efficient way of learning about a Coursera course"
                ],
                "answer": 1,
                "explanation": "It is not verifiable",
                "keywords": "Q: not Stage 1 visual primitive | A: Proximity"
        },
        {
                "id": 189,
                "text": "What is the main problem with the \"Agree/Disagree\" response scale?",
                "options": [
                        "Overly familiar to respondents, leading to satisficing",
                        "Leads to acquiescence bias",
                        "Cognitively burdensome",
                        "Not understood by most respondents"
                ],
                "answer": 1,
                "explanation": "Leads to acquiescence bias",
                "keywords": "Q: long-term memory retrieval factors | A: frequency · recency · strength of association"
        },
        {
                "id": 190,
                "text": "What is qualitative data analysis?",
                "options": [
                        "The formal analysis of data that is not all quantified or quantifiable.",
                        "The formal analysis of numerical information.",
                        "The formal analysis of product quality.",
                        "The formal analysis of how good something is."
                ],
                "answer": 0,
                "explanation": "The formal analysis of data that is not all quantified or quantifiable.",
                "keywords": "Q: not retrieval factor long-term memory | A: Accuracy"
        },
        {
                "id": 191,
                "text": "What is user testing particularly well suited to tell you?",
                "options": [
                        "How many people will buy your product.",
                        "Users' most critical unmet needs.",
                        "Whether users can successfully perform the tasks that you designed the system to support.",
                        "What users will do with the system once they have it in their own hands."
                ],
                "answer": 2,
                "explanation": "Whether users can successfully perform the tasks that you designed the system to support.",
                "keywords": "Q: nominal closed-ended question | A: categories · no natural order"
        },
        {
                "id": 192,
                "text": "What is a key benefit of collecting qualitative data during user testing?",
                "options": [
                        "It helps you \"prove\" statistically that the system being studied is better than competitors'",
                        "It doesn't require any analysis, so it saves time compared to other types of data",
                        "It helps you understand why test participants had difficulties when using the system",
                        "It allows you to assess the overall quality of the system being tested"
                ],
                "answer": 2,
                "explanation": "It helps you understand why test participants had difficulties when using the system",
                "keywords": "Q: ordinal closed-ended question | A: ordered categories · rating scale"
        },
        {
                "id": 193,
                "text": "What is the main problem with the following survey question? \"How likely are you to participate in an online course in the future?\" [Very likely] [Somewhat likely] [Neutral] [Somewhat unlikely] [Very unlikely]",
                "options": [
                        "The response categories don't match the question stem.",
                        "The question stem doesn't include both poles of the scale.",
                        "This should be framed as a unipolar scale.",
                        "There's nothing wrong with this question."
                ],
                "answer": 1,
                "explanation": "The question stem doesn't include both poles of the scale.",
                "keywords": "Q: bipolar scale survey | A: two opposite extremes · positive and negative"
        },
        {
                "id": 194,
                "text": "What is the first step in conducting a Heuristic Evaluation?",
                "options": [
                        "Create a prioritized list of issues",
                        "Choose specific screens or interactions to focus on",
                        "Conduct user interviews",
                        "Test the system's speed"
                ],
                "answer": 1,
                "explanation": "Choose specific screens or interactions to focus on",
                "keywords": "Q: unforced choice survey question | A: neutral or don't know · option provided"
        },
        {
                "id": 195,
                "text": "What can UX researchers do to minimize the impact of confirmation bias?",
                "options": [
                        "Wherever possible, have user tests conducted by neutral third parties who have no investment in the outcome of the test",
                        "Recruit only family and friends as participants, since they will be more honest about their feelings",
                        "Researchers should trust their intuition when analyzing test results, rather than seeking to be systematic and impartial",
                        "Ask participants the same questions at least 3 times, in order to confirm that the answers accurately reflect their feelings"
                ],
                "answer": 0,
                "explanation": "Wherever possible, have user tests conducted by neutral third parties who have no investment in the outcome of the test",
                "keywords": "Q: forced choice survey question | A: no neutral option · must choose side"
        },
        {
                "id": 196,
                "text": "What does the concept of \"demand characteristics\" warn us about when applied to user testing?",
                "options": [
                        "Participants will perform differently when observed than they would if they were on their own",
                        "Participants are likely to tell us what they think we want to hear",
                        "Participants who receive monetary compensation will typically perform better on tasks than those who don't",
                        "Researchers shouldn't ask participants to do anything in particular, rather they should let participants decide what to do"
                ],
                "answer": 1,
                "explanation": "Participants are likely to tell us what they think we want to hear",
                "keywords": "Q: Acquiescence bias survey | A: agree with statements · regardless of content"
        },
        {
                "id": 197,
                "text": "What should you keep in mind throughout the interview?",
                "options": [
                        "Your overarching question(s).",
                        "\"The Force\" from Star Wars.",
                        "The name of the interview participant.",
                        "The next question in your interview protocol."
                ],
                "answer": 0,
                "explanation": "Your overarching question(s).",
                "keywords": "Q: Social desirability bias | A: answer favorably · gain social approval"
        },
        {
                "id": 198,
                "text": "What should you do when clustering data for qualitative data analysis?",
                "options": [
                        "Ensure each cluster is the same size.",
                        "Make clusters out of related information.",
                        "Throw out data that doesn't fit in any cluster.",
                        "Focus on the arrangement of items in each cluster."
                ],
                "answer": 1,
                "explanation": "Make clusters out of related information.",
                "keywords": "Q: probability sampling definition | A: every member · known chance of selection"
        },
        {
                "id": 199,
                "text": "What should be your approach in conducting a semi-structured interview?",
                "options": [
                        "Maintain a conversational tone and use the interview protocol as a loose guideline.",
                        "Maintain a formal tone and read the interview protocol questions exactly in the listed order.",
                        "Maintain a relaxed tone and discuss whatever the interview participant feels is relevant.",
                        "Maintain a professional tone and never refer to the interview protocol."
                ],
                "answer": 0,
                "explanation": "Maintain a conversational tone and use the interview protocol as a loose guideline.",
                "keywords": "Q: convenience sampling definition | A: easily accessible participants · friends social media"
        },
        {
                "id": 200,
                "text": "What should a new note you write (after data extraction is completed) during construction of an affinity wall contain?",
                "options": [
                        "A self-contained summary of the knowledge in the associated cluster.",
                        "Spelling or grammar corrections for affinity notes.",
                        "A new question to ask in a future user needs assessment.",
                        "A salience ranking of the affinity notes in the associated cluster."
                ],
                "answer": 0,
                "explanation": "A self-contained summary of the knowledge in the associated cluster.",
                "keywords": "Q: snowball sampling definition | A: participants recruit · other participants"
        },
        {
                "id": 201,
                "text": "What should you do during the think-aloud protocol?",
                "options": [
                        "Let the participant hear what you're thinking while you observe them.",
                        "Prompt the user to convey their thinking out loud with short questions.",
                        "Respond to the participant by telling whether what they're saying is correct or not.",
                        "Sit quietly and observe, even if the participant says nothing."
                ],
                "answer": 1,
                "explanation": "Prompt the user to convey their thinking out loud with short questions.",
                "keywords": "Q: purposive sampling definition | A: selected based on · specific characteristics"
        },
        {
                "id": 202,
                "text": "Which of the following questions would be most relevant to the UX criterion of \"Adoptability\"?",
                "options": [
                        "Where do users currently look for products or services like the one we will offer?",
                        "Do users prefer bright or muted colors for graphics in this product category?",
                        "How much would people be willing to pay for the product or service we plan to offer?",
                        "What percentage of people succeed in completing key tasks using the product?"
                ],
                "answer": 0,
                "explanation": "Where do users currently look for products or services like the one we will offer?",
                "keywords": "Q: survey measurement accuracy | A: broad group descriptions · not precise metrics"
        },
        {
                "id": 203,
                "text": "Which of the following would be a good reason for using a high-end usability testing lab with separate control and observation room?",
                "options": [
                        "You will be providing a computer for participants to use during the test",
                        "You will be using the think-aloud protocol",
                        "You plan to administer a post-test questionnaire",
                        "You plan to invite multiple stakeholders to observe the test sessions"
                ],
                "answer": 3,
                "explanation": "You plan to invite multiple stakeholders to observe the test sessions",
                "keywords": "Q: post-test questionnaire use | A: quantified subjective reactions · after system use"
        },
        {
                "id": 204,
                "text": "Which of the following best describes the social desirability outcomes in interview-led survey modes?",
                "options": [
                        "Results can be biased because people want to be agreeable with an interviewer.",
                        "Results can be biased because interviewers will avoid questions that could be embarrassing.",
                        "Results can be biased because some interviewers are more able to get people to do surveys.",
                        "Results can be biased because people semi-consciously will try to look acceptable to the interviewer."
                ],
                "answer": 3,
                "explanation": "Results can be biased because people semi-consciously will try to look acceptable to the interviewer.",
                "keywords": "Q: social desirability interview mode | A: try to look acceptable · to interviewer"
        },
        {
                "id": 205,
                "text": "Which of the following represents the system's state:",
                "options": [
                        "Information about the user's current location",
                        "User profile information",
                        "Rules for providing feedback to the user",
                        "Current values of all system inputs and variables, and rules for operating on those values"
                ],
                "answer": 3,
                "explanation": "Current values of all system inputs and variables, and rules for operating on those values",
                "keywords": "Q: system state representation | A: current values of inputs · variables · operating rules"
        },
        {
                "id": 206,
                "text": "Which of the following is a good open-ended question to ask in a semi-structured interview?",
                "options": [
                        "How many times a week do you use a GPS device recently?",
                        "Can you tell me about the most recent time when you used a GPS device?",
                        "Was the GPS interface poorly designed?",
                        "Why didn't you use the landmark feature on your GPS device?"
                ],
                "answer": 1,
                "explanation": "Can you tell me about the most recent time when you used a GPS device?",
                "keywords": "Q: good open-ended interview question | A: tell me most recent time · used GPS device"
        },
        {
                "id": 207,
                "text": "Which of the following is an example of purposive sampling?",
                "options": [
                        "Asking your female friends to respond to a survey via Facebook and Twitter requests.",
                        "Asking people who use a site's shopping cart how they feel about that experience.",
                        "Emailing a random sample of employees who started at the company this year based on a list provided by HR.",
                        "Asking one group of respondents to forward the survey invite to their social networks."
                ],
                "answer": 1,
                "explanation": "Asking people who use a site's shopping cart how they feel about that experience.",
                "keywords": "Q: purposive sampling example | A: asking shopping cart users · about experience"
        },
        {
                "id": 208,
                "text": "Which of the following is the most accurate statement?",
                "options": [
                        "Error can be reduced by designing surveys as well as possible within resource constraints.",
                        "Error should be reduced to zero before launching a survey.",
                        "It's impossible to affect error one way or another.",
                        "Surveys should never be trusted because of how much error they involve."
                ],
                "answer": 0,
                "explanation": "Error can be reduced by designing surveys as well as possible within resource constraints.",
                "keywords": "Q: survey error reduction | A: reduce error · within resource constraints"
        },
        {
                "id": 209,
                "text": "Which of the following is most accurate?",
                "options": [
                        "Surveys are good at broad descriptions of groups, but not at precise measurements.",
                        "Surveys have largely been abandoned in modern research because they are so inaccurate.",
                        "Surveys should never be combined with other types of methods.",
                        "Surveys are good at measuring behavioral outcomes."
                ],
                "answer": 0,
                "explanation": "Surveys are good at broad descriptions of groups, but not at precise measurements.",
                "keywords": "Q: survey measurement capability | A: broad descriptions of groups · not precise measurements"
        },
        {
                "id": 210,
                "text": "Which of the following is an example of a good use of a post-test questionnaire?",
                "options": [
                        "Asking open-ended questions where participants can give any answer that comes to mind",
                        "Asking follow-up questions to understand why participants gave answers that they did",
                        "Obtaining quantified measures of participants subjective reactions to using a system",
                        "Measuring the time it takes participants to complete a task"
                ],
                "answer": 2,
                "explanation": "Obtaining quantified measures of participants subjective reactions to using a system",
                "keywords": "Q: post-test questionnaire good use | A: quantified measures · subjective reactions"
        },
        {
                "id": 211,
                "text": "Which of the following is the best definition of a probability sample?",
                "options": [
                        "Almost every member of your population has some chance to be selected for the survey.",
                        "Only those people who will probably answer the survey are sampled from the population.",
                        "Every member of your population has some chance to be selected for the survey.",
                        "You invite every member of the population to participate in the survey."
                ],
                "answer": 2,
                "explanation": "Every member of your population has some chance to be selected for the survey.",
                "keywords": "Q: probability sample definition | A: every member of population · some chance to be selected"
        },
        {
                "id": 212,
                "text": "Which of the following best describes the role of a participant in a user test?",
                "options": [
                        "They are being evaluated to see if they are competent enough to use the system tested",
                        "Once they have agreed to participate, they are obligated to complete all tasks and answer all questions, regardless of their discomfort",
                        "They are partners with the researchers administering the test, working with together to find flaws in the system design",
                        "They should remain ignorant of the goals of the test, so that they can offer more creative feedback and design suggestions"
                ],
                "answer": 2,
                "explanation": "They are partners with the researchers administering the test, working with together to find flaws in the system design",
                "keywords": "Q: user test participant role | A: partners with researchers · find flaws in design"
        },
        {
                "id": 213,
                "text": "How do you get to Carnegie Hall?",
                "options": [
                        "Practice, practice, practice!",
                        "Go down three blocks and take a right.",
                        "Buy a ticket online.",
                        "Use a GPS device."
                ],
                "answer": 0,
                "explanation": "Practice, practice, practice!",
                "keywords": "Q: Carnegie Hall directions | A: Practice, practice, practice!"
        },
        {
                "id": 214,
                "text": "How many personas should designers create for a design project?",
                "options": [
                        "Often one or two personas are all that's needed",
                        "As many personas as it takes to represent everything designers have learned in the formative work",
                        "The number of personas should match the number of classes of target users that the designers have identified in the formative work",
                        "The more personas, the better",
                        "Three to four personas are usually a sweet spot"
                ],
                "answer": 2,
                "explanation": "The number of personas should match the number of classes of target users that the designers have identified in the formative work",
                "keywords": "Q: personas count for project | A: match number of classes · target users identified"
        },
        {
                "id": 215,
                "text": "When using questionnaires to collect characteristic, behavioral, and attitudinal data about your test participants, it is best to:",
                "options": [
                        "Ask all the questions you can think of, because you never know what will be useful.",
                        "Ask no questions, because it will distract from the test and annoy your participants.",
                        "Focus on collecting data that could help explain differences in task outcomes.",
                        "Focus on getting users to rate the quality of your system on a five-point scale."
                ],
                "answer": 2,
                "explanation": "Focus on collecting data that could help explain differences in task outcomes.",
                "keywords": "Q: participant questionnaire data | A: explain differences · in task outcomes"
        },
        {
                "id": 216,
                "text": "When designing the set of tasks you will use in a test, it's a good idea to:",
                "options": [
                        "Order them from hardest to easiest, to get the hard stuff out of the way.",
                        "Order them from easiest to hardest, so that your participants feel more comfortable.",
                        "Ask individual participants to perform several very similar tasks one after another, to ensure that they perform consistently.",
                        "Exhaustively test every possible path a user could take through the interface, even if it means testing with dozens of users."
                ],
                "answer": 1,
                "explanation": "Order them from easiest to hardest, so that your participants feel more comfortable.",
                "keywords": "Q: test task order design | A: easiest to hardest · participants feel comfortable"
        },
        {
                "id": 217,
                "text": "Why is it important to have a facilitator for a brainstorming session?",
                "options": [
                        "To make sure people don't go on excessive tangents",
                        "To notice when session participants feel stuck or are have hit a dead end, and to redirect the session by bringing up a new topic for brainstorming",
                        "To keep in check critiquing of ideas",
                        "To flag if participants end up diving too deeply into a single idea",
                        "All of the others"
                ],
                "answer": 4,
                "explanation": "All of the others",
                "keywords": "Q: brainstorming facilitator importance | A: All of the others"
        },
        {
                "id": 218,
                "text": "Why is it important to ask participants to announce when they believe they are done with a task?",
                "options": [
                        "Otherwise there is no way to know if they've finished",
                        "Allowing the moderator to declare a task \"done\" could give the participant more information than they would have if conducting the task outside the test environment",
                        "Saying \"I'm done\" gives the participant a sense of accomplishment",
                        "It allows the moderator to pay less attention to the current task and start to prepare for the next one"
                ],
                "answer": 1,
                "explanation": "Allowing the moderator to declare a task \"done\" could give the participant more information than they would have if conducting the task outside the test environment",
                "keywords": "Q: participant announces done task | A: moderator declaring done · gives participant extra information"
        },
        {
                "id": 219,
                "text": "Why does ideation emphasize the speed of idea generation?",
                "options": [
                        "Because the ideas that first come to mind are usually the best ones",
                        "Because the quality of the initial ideas doesn't matter since a design solution gets iteratively refined many times anyway",
                        "Because designers often work on tight schedules",
                        "Because quick idea generation helps designers generate a lot of ideas"
                ],
                "answer": 3,
                "explanation": "Because quick idea generation helps designers generate a lot of ideas",
                "keywords": "Q: ideation speed emphasis | A: quick idea generation · generate lot of ideas"
        },
        {
                "id": 220,
                "text": "Why would a designer create storyboards as opposed to write scenarios?",
                "options": [
                        "To better represent physical environment in which the technology would be used",
                        "To better represent relationships among multiple people",
                        "To better envision size or other physical constraints of the technology and its use",
                        "All of the others"
                ],
                "answer": 3,
                "explanation": "All of the others",
                "keywords": "Q: storyboards vs scenarios | A: All of the others"
        },
        {
                "id": 221,
                "text": "A recommended technique for supporting \"flexibility and efficiency of use\" is:",
                "options": [
                        "The use of keyboard \"accelerator\" shortcuts",
                        "Make sure all commands are represented graphically on the screen",
                        "Streamline the design to minimize page load times",
                        "Eliminate as many commands as possible to prevent possible errors"
                ],
                "answer": 0,
                "explanation": "The use of keyboard \"accelerator\" shortcuts",
                "keywords": "Q: flexibility efficiency technique | A: keyboard accelerator shortcuts"
        },
        {
                "id": 222,
                "text": "Among responses by interview participants that are relevant to your overarching question, what should you be paying particular attention to?",
                "options": [
                        "Answers that confirm what you know.",
                        "Answers that are surprising or unexpected.",
                        "Answers delivered without emotion.",
                        "Answers that show off the participant's cleverness."
                ],
                "answer": 1,
                "explanation": "Answers that are surprising or unexpected.",
                "keywords": "Q: interview responses attention | A: answers surprising · unexpected"
        },
        {
                "id": 223,
                "text": "According to Nielsen's heuristics, \"platform standards\" are important to support in user interface design because:",
                "options": [
                        "Platform standards are always better than anything you could come up with on your own.",
                        "Supporting standards allows users to leverage \"schemas\" they have developed through prior experiences with similar systems",
                        "Platform owners may refuse to allow your system to run on their platform if you do not conform",
                        "You can use pre-existing code libraries, which saves development time"
                ],
                "answer": 1,
                "explanation": "Supporting standards allows users to leverage \"schemas\" they have developed through prior experiences with similar systems",
                "keywords": "Q: Nielsen platform standards importance | A: leverage schemas · prior experiences with similar systems"
        },
        {
                "id": 224,
                "text": "Because some users learn how to use a system through trial and error, it is important to:",
                "options": [
                        "provide extensive documentation to ensure that users always do the right thing",
                        "force users to undergo training before using a system so they don't break anything",
                        "provide users with only one option at a time so that they cannot make mistakes",
                        "support \"undo\" and \"redo\" to help users recover from mistakes"
                ],
                "answer": 3,
                "explanation": "support \"undo\" and \"redo\" to help users recover from mistakes",
                "keywords": "Q: trial and error learning support | A: support undo · redo · recover from mistakes"
        },
        {
                "id": 225,
                "text": "From a usability point of view, it's important to use an \"aesthetic and minimalist design\" because:",
                "options": [
                        "a pleasing design can increase brand awareness, which can increase sales",
                        "reducing clutter and organizing information makes it easier for people to find what they are looking for",
                        "a simpler design is more cost-effective to develop and maintain",
                        "an ugly design will provoke users to make errors on purpose, as a form of protest"
                ],
                "answer": 1,
                "explanation": "reducing clutter and organizing information makes it easier for people to find what they are looking for",
                "keywords": "Q: aesthetic minimalist design reason | A: reducing clutter · easier to find info"
        },
        {
                "id": 226,
                "text": "For the purposes of this course, which of the following is the best-scoped question for a small user needs assessment project?",
                "options": [
                        "How could the \"on/off\" switch of the device you are using be better designed to accommodate users?",
                        "How could the local grocery store be designed better to accommodate customers?",
                        "How could the city/town/village you live in be designed better to accommodate residents?",
                        "How could the customer queue at the local post office be designed better to accommodate customers?"
                ],
                "answer": 3,
                "explanation": "How could the customer queue at the local post office be designed better to accommodate customers?",
                "keywords": "Q: needs assessment post office queue | A: customer queue · local post office"
        },
        {
                "id": 227,
                "text": "For the purposes of this course, which of the following is the best-scoped question for a small user needs assessment project?",
                "options": [
                        "How do users feel about MOOCs (massive open online courses)?",
                        "How do users feel about the interface for this particular question in this quiz?",
                        "How do users feel about websites in general?",
                        "How do users feel about Coursera's interface for quizzes?"
                ],
                "answer": 3,
                "explanation": "How do users feel about Coursera's interface for quizzes?",
                "keywords": "Q: needs assessment Coursera quiz | A: Coursera interface · for quizzes"
        },
        {
                "id": 228,
                "text": "For the purposes of this course, which of the following is the best-scoped question for a small user needs assessment project?",
                "options": [
                        "How can the world economy be improved for human beings?",
                        "What do people who take this course want out of it?",
                        "How could the solar system be better designed for alien visitors?",
                        "What do sentient beings expect from the universe?"
                ],
                "answer": 1,
                "explanation": "What do people who take this course want out of it?",
                "keywords": "Q: needs assessment course takers | A: what people want · out of this course"
        },
        {
                "id": 229,
                "text": "Gulf of evaluation refers to which of the following?",
                "options": [
                        "The user's ability to understand the system's output (e.g., the graphs that the system presents the user)",
                        "The ability of the user to tell if the system did what the user was trying to do.",
                        "The user's ability to evaluate if the system is a good match for his/her needs.",
                        "The difference between user ratings of an app in the app store and the actual quality of the app."
                ],
                "answer": 1,
                "explanation": "The ability of the user to tell if the system did what the user was trying to do.",
                "keywords": "Q: Gulf of Evaluation definition | A: tell if system did · what user was trying to do"
        },
        {
                "id": 230,
                "text": "Gulf of execution refers to which of the following?",
                "options": [
                        "The time it takes an application to execute some computationally-intensive task, such as running a statistical model.",
                        "The difference between the output the system provided and the output the user wanted.",
                        "The discrepancy between what the user is trying to do and what he/she is able to do using the system's interface.",
                        "The time between when the user gives the system a command and when the system executes that command (e.g., the delay in responding to a button press)"
                ],
                "answer": 2,
                "explanation": "The discrepancy between what the user is trying to do and what he/she is able to do using the system's interface.",
                "keywords": "Q: Gulf of Execution definition | A: discrepancy between goal · interface actions"
        },
        {
                "id": 231,
                "text": "In the context of this lesson, the use of consistency, standards, and metaphor is recommended because:",
                "options": [
                        "people are afraid of things that are new and different.",
                        "they allow a design to take advantage of users' existing schema.",
                        "they are typically required by platform guideline documents.",
                        "borrowing ideas from others is easier than coming up with your own."
                ],
                "answer": 1,
                "explanation": "they allow a design to take advantage of users' existing schema.",
                "keywords": "Q: consistency standards metaphors | A: take advantage · users existing schema"
        },
        {
                "id": 232,
                "text": "In the \"Questions, Options, Criteria\" framework, what does \"Criteria\" refer to?",
                "options": [
                        "The possible solutions to a design problem",
                        "The questions that need answers",
                        "The standards used to evaluate different design options",
                        "The tools used in prototyping"
                ],
                "answer": 2,
                "explanation": "The standards used to evaluate different design options",
                "keywords": "Q: QOC framework Criteria | A: standards used · evaluate design options"
        },
        {
                "id": 233,
                "text": "In the affinity wall demo video about toaster ovens, why were the two affinity notes related to \"burning\" eventually separated?",
                "options": [
                        "Because \"burning toast\" and \"burning fingers\" were associated with two different concepts that went better with other affinity notes.",
                        "Because that cluster grew to exceed seven affinity notes.",
                        "Because they were about two different interview participants.",
                        "Because \"burning toast\" tends to happen before \"burning fingers.\""
                ],
                "answer": 0,
                "explanation": "Because \"burning toast\" and \"burning fingers\" were associated with two different concepts that went better with other affinity notes.",
                "keywords": "Q: affinity wall burning notes | A: burning toast and burning fingers · different concepts"
        },
        {
                "id": 234,
                "text": "One of the questions a wireframe cannot answer is:",
                "options": [
                        "Does the overall layout make sense?",
                        "Are proper navigation elements provided?",
                        "Which components should appear on the screen?",
                        "Is the color scheme visually appealing?"
                ],
                "answer": 3,
                "explanation": "Is the color scheme visually appealing?",
                "keywords": "Q: wireframe cannot answer | A: color scheme · visually appealing"
        },
        {
                "id": 235,
                "text": "Personas represent target users and are, thus, primarily a distillation of the findings from formative work. Scenarios begin to move designers toward a design solution. How do scenarios do this?",
                "options": [
                        "By envisioning how a technology might address the needs identified in formative work",
                        "By enumerating features of the technology being designed",
                        "By articulating tradeoffs of different design solutions",
                        "By providing stories that can be put into the ads for the product being designed"
                ],
                "answer": 0,
                "explanation": "By envisioning how a technology might address the needs identified in formative work",
                "keywords": "Q: scenarios move toward solution | A: envisioning technology · address needs in formative work"
        },
        {
                "id": 236,
                "text": "Personas include different types of information, from demographics to motivations and sociocultural context. How should designers decide what information to include?",
                "options": [
                        "They should focus on making the information as complete as possible",
                        "They should focus on idiosyncratic characteristics of people they encountered in the formative research that will make personas as vivid as possible",
                        "They should focus mostly on demographic information; other types of information are secondary",
                        "They should focus on information that contributes to the distinct needs and potential barriers to and motivations for use that each class of target users has in relation to the technology being developed"
                ],
                "answer": 3,
                "explanation": "They should focus on information that contributes to the distinct needs and potential barriers to and motivations for use that each class of target users has in relation to the technology being developed",
                "keywords": "Q: persona information decision | A: distinct needs · barriers · motivations for use"
        },
        {
                "id": 237,
                "text": "Some web forms give instantaneous feedback about the validity of data entered into a form field every time a user types a character. This type of \"in-process feedback\" helps usability because:",
                "options": [
                        "It can be used to manipulate users into providing data they didn't intend to provide",
                        "It encourages users to look up help and documentation to understand how the system works",
                        "It helps prevent errors before they happen",
                        "It keeps users focused on the current task rather than getting distracted"
                ],
                "answer": 2,
                "explanation": "It helps prevent errors before they happen",
                "keywords": "Q: in-process form feedback benefit | A: prevent errors · before they happen"
        },
        {
                "id": 238,
                "text": "The design process is highly iterative. Which of the following are iterative loops that a designer might do in the course of a project?",
                "options": [
                        "From ideation to problem framing",
                        "From creation of scenarios and storyboards to ideation",
                        "From creation of scenarios and storyboards to problem framing",
                        "From prototyping to ideation",
                        "All of the others",
                        "None of the others"
                ],
                "answer": 4,
                "explanation": "All of the others",
                "keywords": "Q: iterative design loops | A: All of the others"
        },
        {
                "id": 239,
                "text": "The recommendation \"keep lists of options short\" is given because:",
                "options": [
                        "short lists load faster on a web page.",
                        "designing long lists of options is a waste of time because most users will only ever choose one or two of them.",
                        "due to the limits of short-term memory, users will have forgotten the first items by the time they've gotten to the end of a long list.",
                        "long lists exceed users' useful field of view, and they aren't able to scan them effectively using"
                ],
                "answer": 2,
                "explanation": "due to the limits of short-term memory, users will have forgotten the first items by the time they've gotten to the end of a long list.",
                "keywords": "Q: keep lists short reason | A: short-term memory limits · forgotten first items"
        },
        {
                "id": 240,
                "text": "The methodology you learned in this course is often labeled \"human-centered.\" Why?",
                "options": [
                        "Because it cannot be applied to animals.",
                        "Because it requires mindfulness training and centeredness to execute well.",
                        "Because it focuses on the needs, preferences, and perspectives of a human user (or potential user).",
                        "Because it focuses only on the human user and ignores the user's environment."
                ],
                "answer": 2,
                "explanation": "Because it focuses on the needs, preferences, and perspectives of a human user (or potential user).",
                "keywords": "Q: human-centered methodology reason | A: focuses on needs · preferences · perspectives of user"
        },
        {
                "id": 241,
                "text": "Which of the following best represents the key stages of the design process?",
                "options": [
                        "Sketching, coding, testing, launching",
                        "Framing, exploring, refining, finalizing",
                        "Planning, wireframing, prototyping, feedback",
                        "Researching, modeling, developing, shipping"
                ],
                "answer": 1,
                "explanation": "Framing, exploring, refining, finalizing",
                "keywords": "Q: design process key stages | A: Framing · exploring · refining · finalizing"
        },
        {
                "id": 242,
                "text": "What does the designer need to know in order to design effective output?",
                "options": [
                        "What information the user needs to accomplish the task",
                        "Context in which the information will be accessed",
                        "User's knowledge base",
                        "All of the others"
                ],
                "answer": 3,
                "explanation": "All of the others",
                "keywords": "Q: design effective output requirements | A: All of the others"
        },
        {
                "id": 243,
                "text": "What are the stages of visual perception?",
                "options": [
                        "Perception, Memory, Response",
                        "Feature detection, pattern recognition, object recognition",
                        "Visual search, cognitive processing, feedback",
                        "Short-term memory, long-term memory, object recall."
                ],
                "answer": 1,
                "explanation": "Feature detection, pattern recognition, object recognition",
                "keywords": "Q: visual perception stages | A: Feature detection · pattern recognition · object recognition"
        },
        {
                "id": 244,
                "text": "What is the 4-point severity scale used for in Heuristic Evaluation?",
                "options": [
                        "To assess the cost of resolving an issue",
                        "To prioritize usability issues based on their severity",
                        "To track the amount of user feedback received",
                        "To measure the visual appeal of the UI"
                ],
                "answer": 1,
                "explanation": "To prioritize usability issues based on their severity",
                "keywords": "Q: heuristic evaluation severity scale | A: prioritize usability issues · based on severity"
        },
        {
                "id": 245,
                "text": "A website's help documentation is lengthy and not task-focused. How would you assess this based on the course's principles?",
                "options": [
                        "It is acceptable, as long documentation covers all scenarios",
                        "It violates help and documentation heuristic, as it should be concise and task-oriented",
                        "It supports aesthetic and minimalist design by providing details",
                        "It aligns with flexibility and efficiency of use for expert users"
                ],
                "answer": 1,
                "explanation": "It violates help and documentation heuristic, as it should be concise and task-oriented",
                "keywords": "Q: lengthy help documentation assessment | A: violates help and documentation · should be concise and task-oriented"
        },
        {
                "id": 246,
                "text": "What does a prototype help designers achieve?",
                "options": [
                        "Testing ideas, assessing user needs, and reflecting on the design",
                        "Defining user personas",
                        "Creating high-quality visuals",
                        "Avoiding the design process"
                ],
                "answer": 0,
                "explanation": "Testing ideas, assessing user needs, and reflecting on the design",
                "keywords": "Q: prototype purpose | A: testing ideas · assessing user needs · reflecting on design"
        },
        {
                "id": 247,
                "text": "How does remote testing improve participant diversity?",
                "options": [
                        "By only testing users from one geographic location",
                        "By allowing researchers to gather feedback from participants across multiple locations",
                        "By ensuring that all participants use the same device",
                        "By limiting participant access to users with specific skills"
                ],
                "answer": 1,
                "explanation": "By allowing researchers to gather feedback from participants across multiple locations",
                "keywords": "Q: remote testing participant diversity | A: gather feedback · participants across multiple locations"
        }
];
    global.QUIZ_BANKS = global.QUIZ_BANKS || {};
    global.QUIZ_BANKS["wdu"] = bank;
})(typeof window !== "undefined" ? window : globalThis);
