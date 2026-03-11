// ENP Website Data - Structured for easy maintenance

export const siteSettings = {
  name: "National Polytechnic School of Algiers",
  shortName: "ENP",
  tagline: "The Best School for Engineering Formation",
  author: "Abderraouf Salmi",
  email: "abderaouf.salmi@g.enp.edu.dz",
  instagram: "https://instagram.com/abderaouf.sa",
};

// Navigation
export const navigation = [
  { label: "Home", href: "/" },
  { label: "ENP", href: "#about" },
  { label: "Resources", href: "/resources" },
  { label: "Success Guide", href: "/success-guide" },
];

// Timeline Data
export const timelineItems = [
  { year: "1925", event: "Institut Industriel d'Algerie founded", description: "The origins of engineering education in Algeria" },
  { year: "1926", event: "First engineering programs launched", description: "Establishing the foundation for technical excellence" },
  { year: "1950", event: "Expansion of technical facilities", description: "Modern laboratories and workshops introduced" },
  { year: "1955", event: "New campus development begins", description: "Growing infrastructure to meet increasing demand" },
  { year: "1958", event: "Enhanced curriculum standards", description: "Alignment with international engineering benchmarks" },
  { year: "1983", event: "Transformation to ENP", description: "Becoming the National Polytechnic School" },
  { year: "1984", event: "Graduate programs introduced", description: "Master's and doctoral studies launched" },
  { year: "2009", event: "Modernization initiative", description: "Digital transformation and research expansion" },
];

// Why ENP Cards
export const whyENPCards = [
  {
    title: "Academic Rigor",
    description: "A demanding curriculum that prepares students for real-world engineering challenges through theoretical depth and practical application.",
    icon: "graduation-cap",
  },
  {
    title: "Selective Excellence",
    description: "Admission based on merit ensures a cohort of highly motivated, intellectually curious students who push each other to excel.",
    icon: "award",
  },
  {
    title: "Strong Engineering Culture",
    description: "Century-old traditions of precision, innovation, and problem-solving permeate every aspect of campus life.",
    icon: "cog",
  },
  {
    title: "Historic Prestige",
    description: "Nearly a century of producing Algeria's finest engineers, leaders who have shaped industries and infrastructure nationwide.",
    icon: "landmark",
  },
  {
    title: "Industry Connection",
    description: "Deep partnerships with leading companies provide internships, projects, and direct pathways to employment.",
    icon: "building-2",
  },
  {
    title: "Research & Innovation",
    description: "Cutting-edge research centers and incubators foster entrepreneurial thinking and technological advancement.",
    icon: "lightbulb",
  },
];

// 5-Year Journey
export const engineeringJourney = [
  { year: "1st Year", title: "Common Preparatory", description: "Foundation in mathematics, physics, and computer science" },
  { year: "2nd Year", title: "Preparatory Cycle", description: "Advanced theoretical preparation for specialization" },
  { year: "3rd Year", title: "Engineering Cycle I", description: "Core engineering disciplines and methodology" },
  { year: "4th Year", title: "Engineering Cycle II", description: "Specialized training in chosen field" },
  { year: "5th Year", title: "Final Year", description: "Capstone projects, internships, and professional integration" },
];

// Departments
export const departments = [
  { name: "Automation", description: "Control systems, robotics, and industrial automation" },
  { name: "Electronics", description: "Electronic circuits, signal processing, and telecommunications" },
  { name: "Electrical Engineering", description: "Power systems, electrical machines, and energy" },
  { name: "Civil Engineering", description: "Structural design, construction, and infrastructure" },
  { name: "Mining", description: "Mineral extraction, mine planning, and safety" },
  { name: "Chemical Engineering", description: "Process design, chemical reactions, and materials" },
  { name: "Hydraulics", description: "Water resources, fluid mechanics, and environmental systems" },
  { name: "QHSE", description: "Quality, Health, Safety, and Environment management" },
  { name: "Process Engineering", description: "Industrial processes and manufacturing systems" },
  { name: "Environmental", description: "Environmental protection and sustainable development" },
  { name: "Data Science & AI", description: "Machine learning, data analytics, and artificial intelligence" },
  { name: "Industrial Management", description: "Operations, supply chain, and project management" },
];

// Partners
export const partners = [
  "Pratic Power", "Actemium", "Systain Algeria", "Holcim", "Elsewedy Cables",
  "AGM-Holding", "ANBT", "LNE", "ORFEE Spa", "ALSTOM", "KRCP Consulting",
  "GreenTech Innovation", "ECFERAL-Spa", "ENACTA", "Group ADAMING", "IFACT", "Siemens", "Naftal",
];

export const historicPartners = [
  "Sonatrach", "Sonelgaz", "Naftal", "Saidal", "Air Algérie", "ENICAB", "NAFTEC", "ENOF", "CRD",
];

// Leadership
export const leadership = [
  {
    name: "Pr. Abdelouahab Mekhaldi",
    role: "Director",
    description: "Leading ENP's strategic vision and academic excellence initiatives.",
  },
  {
    name: "Chems Eddine Chitour",
    role: "Former Minister of Energy",
    description: "Distinguished alumnus who shaped national energy policy.",
  },
  {
    name: "Noureddine Tayebi",
    role: "Research Director",
    description: "Pioneering research in sustainable engineering solutions.",
  },
  {
    name: "Lakhdar Rekhroukh",
    role: "Industry Advisor",
    description: "Bridging academia and industry through strategic partnerships.",
  },
  {
    name: "Hadji Baba Ammi",
    role: "Academic Dean",
    description: "Overseeing curriculum development and educational standards.",
  },
];

// Subject Types
export interface YouTubeChannel {
  name: string;
  url: string;
  stars: number;
  explanationScore: number;
  exercisesScore: number;
  solutionMethodScore: number;
}

export interface Subject {
  id: string;
  title: string;
  category: "mathematics" | "physics" | "chemistry" | "informatics";
  semester: "S1" | "S2";
  coefficient: number;
  shortDescription: string;
  longDescription?: string;
  hasCourses: boolean;
  hasTD: boolean;
  driveUrl: string;
  discordUrl: string;
  youtubeChannels: YouTubeChannel[];
  advice: string;
  iconType: string;
}

// Subjects Data
export const subjects: Subject[] = [
  // Mathematics
  {
    id: "algebra-1",
    title: "Algebra 1",
    category: "mathematics",
    semester: "S1",
    coefficient: 3,
    shortDescription: "Algebra 1 introduces the student to the first rigorous tools of linear algebra and algebraic structure. It develops clean reasoning, symbolic control, and disciplined method.",
    hasCourses: true,
    hasTD: true,
    driveUrl: "https://drive.google.com/drive/folders/15SCuYy7jIZ1Dxr-rywXo6QFZGxncrgAY",
    discordUrl: "https://discord.com/channels/1036396978420068372/1036601528754131024",
    youtubeChannels: [
      { name: "El Miski", url: "https://youtube.com/@mohssineelmiski3785?si=QmmTNHttjJNpAPFL", stars: 4, explanationScore: 100, exercisesScore: 60, solutionMethodScore: 80 },
      { name: "15 Min Math", url: "https://youtube.com/@15minmathlr?si=W-QWzpCPw1owFQz4", stars: 3, explanationScore: 60, exercisesScore: 70, solutionMethodScore: 90 },
    ],
    advice: "Follow the course and TD carefully with your teacher. Do not multiply sources—focus on school sheets and past tests. Method is essential: write clearly, justify each step, and practice regularly. The key to success in Algebra 1 is disciplined reasoning and systematic practice.",
    iconType: "algebra",
  },
  {
    id: "algebra-2",
    title: "Algebra 2",
    category: "mathematics",
    semester: "S2",
    coefficient: 4,
    shortDescription: "Algebra 2 deepens algebraic maturity and requires stronger comfort with formal reasoning, structure, and disciplined solution writing.",
    hasCourses: true,
    hasTD: true,
    driveUrl: "https://drive.google.com/drive/folders/1EYu6AdZjmrUHALf4Wtuvn6RpjdzaH6Vk",
    discordUrl: "https://discord.com/channels/1036396978420068372/1067886089374797824",
    youtubeChannels: [
      { name: "El Miski", url: "https://youtube.com/@mohssineelmiski3785?si=QmmTNHttjJNpAPFL", stars: 4, explanationScore: 100, exercisesScore: 60, solutionMethodScore: 80 },
      { name: "15 Min Math", url: "https://youtube.com/@15minmathlr?si=W-QWzpCPw1owFQz4", stars: 3, explanationScore: 60, exercisesScore: 70, solutionMethodScore: 90 },
    ],
    advice: "Try to follow the course and TD with your teacher. Focus on TD sheets, school tests, and old CC exams. The transition from Algebra 1 to Algebra 2 requires increased attention to proof structure and formal mathematical language.",
    iconType: "algebra",
  },
  {
    id: "analysis-1",
    title: "Analysis 1",
    category: "mathematics",
    semester: "S1",
    coefficient: 6,
    shortDescription: "Analysis 1 builds the student's calculus foundation through limits, continuity, derivatives, integrals, and the first steps of rigorous analytical reasoning.",
    hasCourses: true,
    hasTD: true,
    driveUrl: "https://drive.google.com/drive/folders/1ORz1ACOGW_BAoI5O1kmDBpCwHEHGtD-2",
    discordUrl: "https://discord.com/channels/1036396978420068372/1036602221250498631",
    youtubeChannels: [],
    advice: "Analysis 1 requires daily continuity. Rewrite definitions until they are automatic. Practice epsilon-delta proofs repeatedly. Do not skip steps in limit calculations. The foundation you build here supports everything that follows. Work on understanding the geometric interpretation of every concept.",
    iconType: "calculus",
  },
  {
    id: "analysis-2",
    title: "Analysis 2",
    category: "mathematics",
    semester: "S2",
    coefficient: 5,
    shortDescription: "Analysis 2 extends first-semester foundations and usually demands more endurance, more exercise practice, and stronger control of method and structure.",
    hasCourses: true,
    hasTD: true,
    driveUrl: "https://drive.google.com/drive/folders/1RSM4mQYWJyH1ajMYSFt6f6mo3OqoK1HR",
    discordUrl: "https://discord.com/channels/1036396978420068372/1067886191325761647",
    youtubeChannels: [
      { name: "El Miski", url: "https://youtube.com/@mohssineelmiski3785?si=QmmTNHttjJNpAPFL", stars: 4, explanationScore: 80, exercisesScore: 80, solutionMethodScore: 100 },
      { name: "15 Min Math", url: "https://youtube.com/@15minmathlr?si=W-QWzpCPw1owFQz4", stars: 4, explanationScore: 90, exercisesScore: 80, solutionMethodScore: 90 },
    ],
    advice: "TD sheet alone is not enough. Practice a lot. Use books like Pascal Laine and Al Mortad. Analysis 2 covers series, multiple integrals, and differential equations—each topic requires dedicated practice. Build a problem-solving methodology and stick to it.",
    iconType: "calculus",
  },
  {
    id: "statistics",
    title: "Statistics",
    category: "mathematics",
    semester: "S1",
    coefficient: 3,
    shortDescription: "Statistics helps students summarize data, interpret numerical information, and build quantitative judgment.",
    hasCourses: true,
    hasTD: true,
    driveUrl: "https://drive.google.com/drive/folders/1HQF8YHSSJu1mOuR0zHF2ZxEsxrtaurn9",
    discordUrl: "https://discord.com/channels/1036396978420068372/1036604362534944778",
    youtubeChannels: [
      { name: "15 Min Math", url: "https://youtube.com/@15minmathlr?si=W-QWzpCPw1owFQz4", stars: 2.5, explanationScore: 60, exercisesScore: 50, solutionMethodScore: 90 },
      { name: "ExoMaroc", url: "https://youtube.com/@exomaroc?si=I0UmBh4-WxynQoVh", stars: 3, explanationScore: 80, exercisesScore: 50, solutionMethodScore: 75 },
    ],
    advice: "Follow your TD teacher carefully. Solve old school tests. Statistics requires understanding both the formulas and their practical meaning. Focus on interpretation—knowing how to calculate is not enough, you must understand what the results tell you.",
    iconType: "statistics",
  },
  {
    id: "probability",
    title: "Probability",
    category: "mathematics",
    semester: "S2",
    coefficient: 3,
    shortDescription: "Probability theory provides the mathematical framework for understanding randomness and uncertainty.",
    hasCourses: true,
    hasTD: true,
    driveUrl: "https://drive.google.com/drive/folders/1V_y-4LernHj2iLsRxF3dAr8xbxekjFC2",
    discordUrl: "https://discord.com/channels/1036396978420068372/1067887128815603832",
    youtubeChannels: [
      { name: "15 Min Math", url: "https://youtube.com/@15minmathlr?si=W-QWzpCPw1owFQz4", stars: 4, explanationScore: 60, exercisesScore: 50, solutionMethodScore: 90 },
      { name: "ExoMaroc", url: "https://youtube.com/@exomaroc?si=I0UmBh4-WxynQoVh", stars: 3, explanationScore: 80, exercisesScore: 50, solutionMethodScore: 75 },
    ],
    advice: "Memorizing key relations is important. Follow TD carefully. Probability builds on combinatorics and set theory—make sure those foundations are solid. Practice identifying the right distribution for each problem type.",
    iconType: "statistics",
  },
  // Physics
  {
    id: "physics-1",
    title: "Physics 1",
    category: "physics",
    semester: "S1",
    coefficient: 5,
    shortDescription: "Classical mechanics, thermodynamics, and wave physics fundamentals.",
    hasCourses: true,
    hasTD: true,
    driveUrl: "https://drive.google.com/drive/folders/1tb6q_I5pOd_38TD4Pd-C8KrDfDYndA1j",
    discordUrl: "https://discord.com/channels/1036396978420068372/1036603486068035604",
    youtubeChannels: [
      { name: "A Berbiche", url: "https://youtube.com/@aberbiche7350?si=S50Xc4FPUH62adVU", stars: 4.5, explanationScore: 80, exercisesScore: 90, solutionMethodScore: 90 },
      { name: "El Miski", url: "https://youtube.com/@mohssineelmiski3785?si=QmmTNHttjJNpAPFL", stars: 3.5, explanationScore: 80, exercisesScore: 80, solutionMethodScore: 80 },
    ],
    advice: "Physics 1 requires following TD seriously. Understand before memorizing. Draw diagrams for every problem. Physics is not about memorizing formulas—it's about understanding principles and applying them systematically. Work through derivations to understand where formulas come from.",
    iconType: "physics",
  },
  {
    id: "physics-2",
    title: "Physics 2",
    category: "physics",
    semester: "S2",
    coefficient: 5,
    shortDescription: "Electromagnetism, optics, and modern physics foundations.",
    hasCourses: true,
    hasTD: true,
    driveUrl: "https://drive.google.com/drive/folders/1tb6q_I5pOd_38TD4Pd-C8KrDfDYndA1j",
    discordUrl: "https://discord.com/channels/1036396978420068372/1067887021240102972",
    youtubeChannels: [
      { name: "Andrey K", url: "https://youtube.com/@aklectures?si=P_L5LdH-uvjEn274", stars: 4, explanationScore: 80, exercisesScore: 80, solutionMethodScore: 100 },
      { name: "El Miski", url: "https://youtube.com/@mohssineelmiski3785?si=QmmTNHttjJNpAPFL", stars: 4, explanationScore: 80, exercisesScore: 80, solutionMethodScore: 95 },
    ],
    advice: "YouTube is very important for Physics 2. Solve USTHB tests too. Electromagnetism requires visual intuition—use simulations and videos. Build a strong conceptual understanding before diving into calculations. The mathematical formalism follows naturally from physical understanding.",
    iconType: "physics",
  },
  // Chemistry
  {
    id: "chemistry-1",
    title: "Chemistry 1",
    category: "chemistry",
    semester: "S1",
    coefficient: 5,
    shortDescription: "General chemistry, atomic structure, and chemical bonding.",
    hasCourses: true,
    hasTD: true,
    driveUrl: "https://drive.google.com/drive/folders/1ePAPOy6KO4baYm2_ebhbs3HAA4d1b4T1",
    discordUrl: "https://discord.com/channels/1036396978420068372/1036602652684976148",
    youtubeChannels: [
      { name: "El Miski", url: "https://youtube.com/@mohssineelmiski3785?si=QmmTNHttjJNpAPFL", stars: 4, explanationScore: 80, exercisesScore: 80, solutionMethodScore: 100 },
      { name: "Prof Yazid", url: "https://youtube.com/@profyazid?si=Iw0WANMDfp01rgWt", stars: 3, explanationScore: 50, exercisesScore: 75, solutionMethodScore: 80 },
    ],
    advice: "Keep formulas organized in a dedicated notebook. Chemistry 1 covers a lot of ground—periodic trends, bonding, stoichiometry. Create summary sheets for each chapter. Practice balancing equations until it becomes automatic. Understand the periodic table deeply.",
    iconType: "chemistry",
  },
  {
    id: "chemistry-2",
    title: "Chemistry 2",
    category: "chemistry",
    semester: "S2",
    coefficient: 5,
    shortDescription: "Organic chemistry, chemical kinetics, and thermodynamics.",
    hasCourses: true,
    hasTD: true,
    driveUrl: "https://drive.google.com/drive/folders/1AQbGQO3AnjA1pVhxP2q0C6Gf6f3lxrKh",
    discordUrl: "https://discord.com/channels/1036396978420068372/1067886495144345621",
    youtubeChannels: [
      { name: "El Miski", url: "https://youtube.com/@mohssineelmiski3785?si=QmmTNHttjJNpAPFL", stars: 4.5, explanationScore: 90, exercisesScore: 80, solutionMethodScore: 100 },
      { name: "Prof Ourihane", url: "https://youtube.com/@profourihane?si=cwKetiNhP_YnnSvA", stars: 4, explanationScore: 80, exercisesScore: 75, solutionMethodScore: 70 },
    ],
    advice: "Solve exercises from the book Chimie 1. Organic chemistry requires pattern recognition—study reaction mechanisms carefully. Create flashcards for functional groups and their reactions. Practice retrosynthesis problems to build problem-solving intuition.",
    iconType: "chemistry",
  },
  // Informatics
  {
    id: "informatics-1",
    title: "Informatics 1",
    category: "informatics",
    semester: "S1",
    coefficient: 3,
    shortDescription: "Programming fundamentals, algorithms, and C language basics.",
    hasCourses: true,
    hasTD: true,
    driveUrl: "https://drive.google.com/drive/folders/1o9K6ftXJvwe6iUrCjvlFykYRd80gsBNd",
    discordUrl: "https://discord.com/channels/1036396978420068372/1036603002640928838",
    youtubeChannels: [
      { name: "HH-Elec", url: "https://youtube.com/@hh-elec?si=Lrmda4bVH6kfDCV8", stars: 4.5, explanationScore: 90, exercisesScore: 80, solutionMethodScore: 100 },
    ],
    advice: "Programming is learned by doing. Type out every example, don't just read. Debug your own code—it's the best teacher. Start with simple programs and gradually increase complexity. Understanding memory management in C is crucial.",
    iconType: "code",
  },
  {
    id: "informatics-2",
    title: "Informatics 2",
    category: "informatics",
    semester: "S2",
    coefficient: 3,
    shortDescription: "Data structures, advanced algorithms, and problem-solving.",
    hasCourses: true,
    hasTD: true,
    driveUrl: "https://drive.google.com/drive/folders/1sX_ol0ur21TfrcSM0dwdU7QGS9FYSeQx",
    discordUrl: "https://discord.com/channels/1036396978420068372/1067886894207221870",
    youtubeChannels: [
      { name: "Algo By Zair", url: "https://youtube.com/@algorithmicsbyzair?si=t_uUGsaBegOqUjuL", stars: 4, explanationScore: 100, exercisesScore: 80, solutionMethodScore: 70 },
    ],
    advice: "Data structures are the foundation of efficient programming. Understand time and space complexity. Implement every data structure from scratch at least once. Practice on platforms like LeetCode and HackerRank. Algorithm design requires both creativity and systematic thinking.",
    iconType: "code",
  },
];

// Success Guide Sections
export const successGuideSections = [
  {
    id: "introduction",
    title: "Introduction",
    content: `The first preparatory year at ENP is designed to be challenging. It serves as a filter, separating those who are truly committed to engineering from those who are not. The workload is intense, the concepts are abstract, and the pace is relentless. Many students who excelled in high school find themselves struggling for the first time.

This is normal. The transition from secondary education to preparatory classes is one of the most significant academic jumps you will ever make. Success requires not just intelligence, but discipline, resilience, and effective strategies. This guide is built from the experiences of students who have succeeded before you.`,
  },
  {
    id: "mindset",
    title: "The Right Mindset from Day One",
    content: `Your mindset determines your trajectory. From the first day, adopt these principles:

**Embrace the struggle**: Difficulty is not a sign that you don't belong—it's a sign that you're growing. Engineering is supposed to be hard.

**Long-term thinking**: Your goal is not just to pass exams, but to build a foundation for five years of engineering education and a lifetime of problem-solving.

**Consistency over intensity**: Studying 3 hours every day beats cramming for 10 hours before an exam. Build sustainable habits.

**Active learning**: Passively reading is not enough. Solve problems, explain concepts to others, question everything.`,
  },
  {
    id: "time-management",
    title: "How to Manage Time Every Week",
    content: `Time is your most limited resource. Manage it deliberately:

**Weekly planning**: Every Sunday, plan your week. Block time for classes, TD sessions, self-study, and rest. Be realistic about what you can accomplish.

**Prioritize by coefficient**: Allocate more time to high-coefficient subjects (Analysis, Physics, Chemistry) while ensuring you don't neglect others.

**The 2-hour rule**: For every hour of class, plan at least 2 hours of independent study. This includes reviewing notes, solving exercises, and reading ahead.

**Protect your sleep**: 7-8 hours of sleep is non-negotiable. Sleep deprivation destroys memory consolidation and problem-solving ability.`,
  },
  {
    id: "study-mathematics",
    title: "How to Study Mathematics Effectively",
    content: `Mathematics is not a spectator sport. Here's how to master it:

**Understand, then memorize**: Never memorize a formula without understanding its derivation. If you understand where a formula comes from, you'll never forget it.

**Proofs matter**: In preparatory classes, proving theorems is as important as applying them. Practice writing rigorous proofs.

**Solve, don't read**: Reading solutions is not the same as solving problems. Attempt every problem before looking at the solution. Struggle is where learning happens.

**Build a formula book**: Create a personal reference with all key formulas, theorems, and their conditions. Review it regularly.`,
  },
  {
    id: "study-physics",
    title: "How to Study Physics and Chemistry Effectively",
    content: `Physical sciences require both intuition and rigor:

**Start with concepts**: Before any calculation, ask: What is the physical situation? What principles apply? What are we trying to find?

**Draw diagrams**: Every physics problem deserves a diagram. Visual representation clarifies thinking and reveals relationships.

**Dimensional analysis**: Check units at every step. If your final answer has the wrong units, you know there's an error.

**Connect to reality**: Physics describes the real world. Relate abstract concepts to everyday experiences. Chemistry becomes easier when you visualize molecules and reactions.`,
  },
  {
    id: "study-informatics",
    title: "How to Study Informatics Effectively",
    content: `Programming is a craft learned through practice:

**Code daily**: Even 30 minutes of coding every day is better than 5 hours once a week. Consistency builds muscle memory.

**Type, don't copy**: Never copy-paste code. Type every line yourself. The physical act of typing reinforces learning.

**Debug systematically**: When code doesn't work, use print statements, debuggers, and systematic elimination. Debugging is a core programming skill.

**Read others' code**: Study well-written programs. Understand why they are structured the way they are.`,
  },
  {
    id: "td-sheets",
    title: "The Role of TD Sheets, Correction, and Repetition",
    content: `TD (Travaux Dirigés) sessions are where real learning happens:

**Prepare before class**: Attempt TD problems before the session. Come with specific questions. You'll get 10x more from the session.

**Review corrections carefully**: Don't just check if your answer is right. Understand every step of the correction. Note where your approach differed.

**Repetition is key**: Solve the same problem multiple times until the method is automatic. Top students solve hundreds of problems per subject.

**Build a problem bank**: Keep organized solutions to all problems you've solved. Review them before exams.`,
  },
  {
    id: "cc-exams",
    title: "How to Prepare for CC Exams",
    content: `Contrôle Continu (CC) exams test your ongoing understanding:

**Start early**: Begin reviewing at least 2 weeks before CCs. Cramming doesn't work for conceptual subjects.

**Focus on past papers**: Solve CC exams from previous years. Patterns repeat. Understand what types of questions are asked.

**Simulate exam conditions**: Time yourself when practicing. Work without notes. Build exam stamina.

**Identify weak areas**: Use practice to find gaps in your understanding. Focus your final review on these areas.`,
  },
  {
    id: "final-exams",
    title: "How to Prepare for Final Exams",
    content: `Final exams are comprehensive and demanding:

**Create a study schedule**: Plan your revision across all subjects. Allocate time based on exam dates and your confidence levels.

**Synthesize knowledge**: Create summary sheets for each chapter. Connect concepts across chapters. See the big picture.

**Practice under pressure**: Do full exam simulations. Build your ability to perform under time constraints.

**Take care of yourself**: Sleep, nutrition, and exercise directly impact exam performance. Don't sacrifice health for study time.`,
  },
  {
    id: "falling-behind",
    title: "What to Do When You Fall Behind",
    content: `Falling behind is common. Recovery is possible:

**Don't panic**: Panic leads to poor decisions. Take a deep breath and assess the situation objectively.

**Prioritize ruthlessly**: You can't catch up on everything. Focus on high-coefficient subjects and foundational concepts.

**Seek help**: Talk to your professors, ask classmates, use Discord channels. Don't struggle alone.

**Adjust your approach**: Falling behind often signals ineffective study methods. Be willing to change how you work.`,
  },
  {
    id: "choose-sources",
    title: "How to Choose Sources Without Getting Lost",
    content: `Information overload is real. Be selective:

**Master your course first**: Your professor's course and TD sheets are your primary resources. Everything else is supplementary.

**One good book per subject**: Don't collect 10 books. Find one comprehensive reference and study it deeply.

**YouTube as supplement**: Videos can clarify difficult concepts, but don't rely on them exclusively. Active practice beats passive watching.

**Quality over quantity**: It's better to deeply understand 100 problems than to superficially attempt 1000.`,
  },
  {
    id: "consistency",
    title: "Why Consistency Beats Panic Studying",
    content: `The mathematics of learning favors consistency:

**Spaced repetition**: Reviewing material at increasing intervals dramatically improves retention. Cramming creates short-term memory only.

**Compound growth**: Studying 2 hours daily for 100 days equals 200 hours. That's more effective than 50 hours in the final week.

**Mental health**: Consistent study reduces stress. You enter exams confident and prepared, not anxious and exhausted.

**Deep understanding**: Concepts need time to sink in. Consistent exposure allows for deeper processing and connection-making.`,
  },
  {
    id: "health",
    title: "Sleep, Health, and Stress Management",
    content: `Your brain is a biological organ. Treat it well:

**Sleep is sacred**: During sleep, your brain consolidates memories and clears waste. Sleep deprivation is cognitive poison.

**Move your body**: Regular exercise improves blood flow to the brain, reduces stress, and enhances mood. Even 20 minutes helps.

**Eat for brain function**: Omega-3s, antioxidants, and complex carbohydrates support cognitive performance. Avoid excessive sugar.

**Manage stress**: Meditation, deep breathing, and social connection reduce cortisol. Chronic stress impairs learning.`,
  },
  {
    id: "study-groups",
    title: "How to Study in Groups Intelligently",
    content: `Group study can multiply or divide your effectiveness:

**Choose partners carefully**: Study with people at or slightly above your level. Avoid groups that become social gatherings.

**Have a clear agenda**: Before meeting, decide what you will cover. Stay focused on the agenda.

**Teach each other**: Explaining concepts to others is one of the best ways to solidify your own understanding.

**Solve problems together**: Work through difficult problems as a team, discussing different approaches. Then solve similar problems individually.`,
  },
  {
    id: "common-mistakes",
    title: "Common Mistakes First-Year Students Make",
    content: `Learn from others' errors:

**Passive reading**: Reading and highlighting feels productive but creates illusions of competence. Active practice is required.

**Multitasking**: Your brain cannot multitask. Turn off notifications, close unnecessary tabs, focus deeply.

**Ignoring TD sessions**: Skipping TD or not preparing for them is academic suicide. TD is where concepts become skills.

**Comparing yourself**: Everyone learns at different speeds. Focus on your own progress, not others'.

**Giving up too soon**: Concepts that seem impossible today will be obvious in a month. Persistence beats initial aptitude.`,
  },
  {
    id: "weekly-plan",
    title: "A Realistic Weekly Study Plan",
    content: `Here's a template to adapt to your schedule:

**Monday-Friday**:
- Morning: Classes (attend all, take notes)
- Afternoon: TD sessions + immediate review
- Evening: 3-4 hours self-study (problem solving)

**Saturday**:
- Morning: 4 hours focused study (weak subjects)
- Afternoon: Review week, organize notes
- Evening: Rest and social time

**Sunday**:
- Morning: 3 hours study + plan next week
- Afternoon: Free time, hobbies, exercise
- Evening: Light review, early sleep

**Weekly totals**: ~25-30 hours self-study + classes/TD`,
  },
  {
    id: "daily-session",
    title: "A Sample Daily Study Session Structure",
    content: `Structure your study sessions for maximum effectiveness:

**Pomodoro technique**: 25 minutes focused work, 5-minute break. After 4 cycles, take a 15-30 minute break.

**Start with review**: Begin each session by reviewing what you studied yesterday. Reinforces memory.

**Alternate subjects**: Don't study one subject for 4 hours. Alternate between 2-3 subjects to maintain freshness.

**End with summary**: Before finishing, summarize what you learned in 2-3 sentences. Creates closure and aids retention.

**Example 3-hour session**:
- 0-25 min: Review yesterday's Analysis
- 25-30 min: Break
- 30-55 min: New Analysis problems
- 55-60 min: Break
- 60-85 min: Physics TD review
- 85-90 min: Break
- 90-115 min: New Physics problems
- 115-120 min: Break
- 120-145 min: Chemistry reading
- 145-150 min: Break
- 150-175 min: Informatics practice
- 175-180 min: Session summary`,
  },
  {
    id: "exam-recovery",
    title: "An Exam-Season Recovery Plan",
    content: `Surviving and thriving during exam periods:

**One week before**: Complete all major revisions. Focus on weak areas. Maintain normal sleep schedule.

**Two days before**: Light review only. Focus on summary sheets and key formulas. Ensure you know exam logistics.

**Day before**: Minimal studying. Organize materials, prepare calculator, confirm location. Relax in the evening.

**Exam day**: Good breakfast, arrive early, stay calm. Read all questions before starting. Manage time carefully.

**Between exams**: Don't dwell on what you can't change. Brief rest, then begin preparing for next exam.`,
  },
  {
    id: "comeback-plan",
    title: "A 30-Day Comeback Plan",
    content: `If you're significantly behind, this plan can save your semester:

**Days 1-7: Assessment and foundation**
- Identify exactly what you don't know
- Review basic concepts from first chapters
- Catch up on current TD sheets

**Days 8-14: Core content**
- Focus on high-coefficient subjects
- Solve fundamental problems in each topic
- Attend all current classes and TDs

**Days 15-21: Practice and integration**
- Solve past exam problems
- Connect concepts across chapters
- Build summary sheets

**Days 22-30: Exam preparation**
- Intensive practice under timed conditions
- Final review of weak areas
- Build confidence through repetition`,
  },
  {
    id: "final-encouragement",
    title: "Final Encouragement",
    content: `The first preparatory year is difficult by design. It is meant to transform you from a high school student into an engineering student. The struggle you experience is the furnace that forges capable engineers.

Thousands of students have walked this path before you. They faced the same challenges, felt the same doubts, and emerged stronger. You have the capacity to succeed. What remains is to apply that capacity consistently, day after day.

Remember why you chose engineering. Remember the problems you want to solve, the infrastructure you want to build, the technology you want to create. This difficult year is the first step toward that future.

Work hard, work smart, take care of yourself, and never give up. The engineering community awaits your contribution.

Welcome to ENP.`,
  },
];
