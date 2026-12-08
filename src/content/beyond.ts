import type { IconName, PageContent, Section } from "./types";

function activity(p: {
  slug: string; title: string; navTitle?: string; icon: IconName; photo: string; lede: string; about: string[];
  highlights: string[]; outcomes: { title: string; text: string; icon: IconName }[]; schedule?: [string, string][];
  eyebrow?: string;
}): PageContent {
  return {
    slug: p.slug,
    title: p.title,
    navTitle: p.navTitle,
    eyebrow: p.eyebrow ?? "Beyond Academics",
    lede: p.lede,
    description: `${p.title} at Dankuni Modern Bharati Institute: programme, training and opportunities for students.`,
    icon: p.icon,
    photo: p.photo,
    blocks: [
      { type: "prose", heading: "The programme", paragraphs: p.about },
      { type: "list", heading: "What students do", items: p.highlights, columns: 2 },
      { type: "features", heading: "What students gain", items: p.outcomes },
      { type: "facts", heading: "Practical details", rows: p.schedule ?? [["Open to", "[CLASSES]"], ["Sessions", "[DAYS AND TIMES]"], ["Coach / mentor", "[NAME]"]] },
    ],
  };
}

export const beyond: Section = {
  slug: "beyond-academics",
  title: "Beyond Academics",
  eyebrow: "Co-curricular",
  headline: "Education happens on the field, on the stage and in the community.",
  lede: "Sport, the arts, clubs and service give every student a place to discover a talent, take a risk and learn to lead.",
  description: "Sports, performing arts, clubs, robotics, debate and community service at Dankuni Modern Bharati Institute.",
  photo: "Students performing on stage at the annual function",
  overview: [
    {
      type: "prose",
      heading: "Every student, every week",
      paragraphs: [
        "Co-curricular activity is timetabled for every student, not reserved for a few. Younger students rotate through a wide range of activities; older students choose areas to pursue in depth, often representing the school in inter-school competitions.",
      ],
    },
  ],
  pages: [
    activity({ slug: "sports-athletics", title: "Sports and Athletics", navTitle: "Sports & Athletics", icon: "trophy", photo: "Athletics track meet", lede: "A structured sports programme that develops fitness, skill and sporting character in every student.", about: ["Physical education lessons cover fundamental movement, athletics and a rotation of team and individual sports. Students with particular aptitude join school squads, train with coaches and compete in [DISTRICT / ZONAL / STATE] level events. The annual Sports Day brings the whole school together in house competition."], highlights: ["Timetabled PE for all classes", "Track and field athletics", "House competitions", "Annual Sports Day", "Inter-school tournaments", "Fitness assessments"], outcomes: [{ title: "Physical literacy", text: "Confidence and competence in movement.", icon: "dumbbell" }, { title: "Sportsmanship", text: "Fair play and grace in victory and defeat.", icon: "handshake" }, { title: "Grit", text: "Training through effort and setbacks.", icon: "target" }] }),
    activity({ slug: "football", title: "Football", icon: "trophy", photo: "Students playing football on the school field", lede: "Football training that builds teamwork, tactical understanding and fitness, from beginners to school team players.", about: ["Coaching sessions focus on ball control, passing, positional play and match fitness. School teams compete in [TOURNAMENTS] in [AGE CATEGORIES]."], highlights: ["Skill drills and small-sided games", "Age-group school teams", "Inter-house league", "Inter-school fixtures"], outcomes: [{ title: "Team play", text: "Communication and shared tactics.", icon: "users" }, { title: "Stamina", text: "Endurance and agility.", icon: "dumbbell" }, { title: "Decision-making", text: "Reading the game under pressure.", icon: "brain" }] }),
    activity({ slug: "cricket", title: "Cricket", icon: "trophy", photo: "Cricket practice in the nets", lede: "Cricket coaching in batting, bowling and fielding, with net practice and match play through the season.", about: ["Students learn technique in the nets and apply it in practice matches. The school team takes part in [TOURNAMENTS]. [DETAILS OF FACILITIES — turf / matting wicket, nets.]"], highlights: ["Net sessions with coaching", "Batting and bowling technique", "Fielding drills", "Inter-school matches"], outcomes: [{ title: "Concentration", text: "Sustained focus over long periods.", icon: "target" }, { title: "Technique", text: "Precise, practised skills.", icon: "star" }, { title: "Patience", text: "Strategy over the course of a match.", icon: "clock" }] }),
    activity({ slug: "basketball", title: "Basketball", icon: "trophy", photo: "Basketball game on the school court", lede: "Fast-paced basketball training that develops coordination, quick thinking and team spirit.", about: ["Sessions cover dribbling, shooting, passing and defence, progressing to structured plays and match situations. Teams compete in [TOURNAMENTS]."], highlights: ["Fundamentals and drills", "Boys’ and girls’ teams [EDIT AS APPLICABLE]", "Inter-house tournament", "Inter-school matches"], outcomes: [{ title: "Coordination", text: "Hand–eye skill and footwork.", icon: "dumbbell" }, { title: "Quick thinking", text: "Split-second decisions.", icon: "brain" }, { title: "Trust", text: "Relying on teammates.", icon: "users" }] }),
    activity({ slug: "yoga", title: "Yoga", icon: "leaf", photo: "Students practising yoga outdoors", lede: "Yoga practice that builds flexibility, balance, breath control and calm focus.", about: ["Yoga is part of the physical education programme and supports wellbeing across the school. Students learn asanas, pranayama and relaxation techniques under a trained instructor, and the school observes International Day of Yoga each June."], highlights: ["Asanas and sequences", "Breathing techniques", "Mindfulness and relaxation", "International Day of Yoga"], outcomes: [{ title: "Flexibility", text: "Strength and range of movement.", icon: "dumbbell" }, { title: "Calm", text: "Tools to manage stress.", icon: "feather" }, { title: "Focus", text: "Improved attention and posture.", icon: "target" }] }),
    activity({ slug: "martial-arts", title: "Martial Arts", icon: "shield", photo: "Martial arts training session", lede: "Martial arts training in [DISCIPLINE] that builds discipline, self-confidence and self-defence skills.", about: ["Taught by a certified instructor, the programme follows a graded belt system. Students learn technique, forms and controlled sparring with strong emphasis on respect and self-control."], highlights: ["Graded belt examinations", "Forms and technique", "Self-defence awareness", "Competitions [EDIT AS APPLICABLE]"], outcomes: [{ title: "Self-discipline", text: "Control of body and mind.", icon: "target" }, { title: "Confidence", text: "Assurance in one’s own ability.", icon: "shield" }, { title: "Respect", text: "Courtesy toward instructor and partner.", icon: "handshake" }] }),
    activity({ slug: "music", title: "Music", icon: "music", photo: "School orchestra rehearsing", lede: "Vocal and instrumental music, from the first songs of pre-primary to ensembles and solo performance.", about: ["Students learn [INDIAN CLASSICAL / WESTERN / BOTH] music, including voice and instruments such as [INSTRUMENTS]. The school choir and band perform at assemblies, the Annual Function and community events."], highlights: ["Vocal training and choir", "Instrumental lessons", "School band", "Performances and competitions"], outcomes: [{ title: "Listening", text: "Attentive, sensitive listening.", icon: "music" }, { title: "Practice", text: "Steady progress through rehearsal.", icon: "clock" }, { title: "Ensemble", text: "Making music together.", icon: "users" }] }),
    activity({ slug: "dance", title: "Dance", icon: "sparkles", photo: "Students performing a classical dance", lede: "Dance in classical, folk and contemporary forms, building grace, rhythm and cultural understanding.", about: ["Dance teachers introduce students to [DANCE FORMS]. Productions for the Annual Function and cultural celebrations give students the chance to perform before large audiences."], highlights: ["Classical dance", "Folk dance traditions", "Contemporary choreography", "Stage productions"], outcomes: [{ title: "Expression", text: "Storytelling through movement.", icon: "sparkles" }, { title: "Heritage", text: "Understanding cultural traditions.", icon: "landmark" }, { title: "Poise", text: "Coordination and stage presence.", icon: "star" }] }),
    activity({ slug: "art-craft", title: "Art and Craft", navTitle: "Art & Craft", icon: "palette", photo: "Student paintings on display", lede: "Visual art and craft that develop observation, technique and creative confidence.", about: ["Students work in drawing, painting, printmaking, clay and craft, studying artists and traditions from India and around the world. Work is displayed throughout the school and in an annual exhibition."], highlights: ["Drawing and painting", "Clay and sculpture", "Traditional crafts", "Annual art exhibition"], outcomes: [{ title: "Observation", text: "Looking closely and carefully.", icon: "eye" }, { title: "Craftsmanship", text: "Patience and fine motor skill.", icon: "pen" }, { title: "Originality", text: "Confidence in one’s own ideas.", icon: "lightbulb" }] }),
    activity({ slug: "debate", title: "Debate and Public Speaking", navTitle: "Debate & Public Speaking", icon: "mic", photo: "Debate competition in the auditorium", lede: "Debate, elocution and Model United Nations that teach students to reason, persuade and listen.", about: ["The debating society meets weekly to practise structured argument, research and rebuttal. Students take part in elocution, extempore, quiz and MUN events within and beyond the school."], highlights: ["Debating society", "Elocution and extempore", "Model United Nations", "Quiz club"], outcomes: [{ title: "Reasoning", text: "Building arguments from evidence.", icon: "brain" }, { title: "Articulation", text: "Clear and confident speech.", icon: "mic" }, { title: "Listening", text: "Engaging fairly with opposing views.", icon: "users" }] }),
    activity({ slug: "robotics", title: "Robotics and Innovation", navTitle: "Robotics & Innovation", icon: "bot", photo: "Students building a robot", lede: "A hands-on innovation programme in robotics, electronics and design thinking.", about: ["Students design, build and program robots and devices, learning electronics, coding and iterative design. Teams take part in [COMPETITIONS] and present projects at the school science exhibition."], highlights: ["Robotics kits and microcontrollers", "Coding and sensors", "Design-thinking challenges", "Competitions and showcases"], outcomes: [{ title: "Problem-solving", text: "Iterating toward a working design.", icon: "puzzle" }, { title: "Technical skill", text: "Electronics and programming.", icon: "cpu" }, { title: "Collaboration", text: "Working as an engineering team.", icon: "users" }] }),
    activity({ slug: "science-exhibitions", title: "Science Exhibitions", icon: "microscope", photo: "Student project at a science exhibition", lede: "An annual exhibition where students present original investigations, models and working prototypes.", about: ["Students work in teams over several weeks with teacher mentors to develop a project around a question of their choosing. Selected projects go on to [INTER-SCHOOL / DISTRICT] exhibitions."], highlights: ["Mentored project development", "Working models and investigations", "Presentation to judges and visitors", "Inter-school participation"], outcomes: [{ title: "Enquiry", text: "Asking and testing questions.", icon: "microscope" }, { title: "Communication", text: "Explaining science to an audience.", icon: "mic" }, { title: "Ownership", text: "Seeing a project through.", icon: "flag" }] }),
    activity({ slug: "clubs", title: "School Clubs", icon: "puzzle", photo: "Students at a club meeting", lede: "Student clubs that let every child pursue an interest alongside friends who share it.", about: ["Clubs meet [FREQUENCY] during the timetabled activity period. Each is guided by a teacher and led by student office-bearers. [EDIT THE CLUB LIST BELOW TO MATCH THE SCHOOL.]"], highlights: ["Eco Club", "Literary Club", "Quiz Club", "Heritage Club", "Photography Club", "Mathematics Club", "Coding Club", "Health & Wellness Club"], outcomes: [{ title: "Passion", text: "Time to go deeper into an interest.", icon: "heart" }, { title: "Leadership", text: "Student-led planning and events.", icon: "flag" }, { title: "Friendship", text: "Connections across classes.", icon: "users" }] }),
    activity({ slug: "competitions", title: "Inter-School Competitions", icon: "medal", photo: "Students receiving certificates at a competition", lede: "Opportunities to test skills against peers from other schools in academics, sport and the arts.", about: ["The school regularly sends teams to inter-school events and hosts its own [ANNUAL INTER-SCHOOL EVENT]. Results are published on the Achievements page only once verified."], highlights: ["Olympiads", "Sports tournaments", "Cultural festivals", "Debate and MUN", "Science and robotics contests"], outcomes: [{ title: "Benchmarking", text: "Learning from strong peers.", icon: "target" }, { title: "Composure", text: "Performing under pressure.", icon: "feather" }, { title: "School pride", text: "Representing the community.", icon: "flag" }] }),
    activity({ slug: "community-service", title: "Community Service", icon: "heart", photo: "Students volunteering in the community", lede: "Service projects that connect students with their community and teach responsibility to others.", about: ["Every class takes part in service learning each year — from environmental drives to partnerships with local organisations [PARTNER ORGANISATIONS]. Students reflect on what they learn and how they can contribute."], highlights: ["Environmental and cleanliness drives", "Literacy support programmes", "Donation and collection drives", "Partnerships with local NGOs"], outcomes: [{ title: "Empathy", text: "Understanding others’ lives.", icon: "heart" }, { title: "Responsibility", text: "Acting for the common good.", icon: "handshake" }, { title: "Citizenship", text: "Active participation in society.", icon: "globe" }] }),
  ],
};

export const studentLife: Section = {
  slug: "student-life",
  title: "Student Life",
  eyebrow: "Community",
  headline: "A school day full of friendship, tradition and belonging.",
  lede: "Life at Dankuni Modern Bharati Institute is shaped by the houses students belong to, the traditions they share and the responsibility they take for one another.",
  description: "Daily life, houses, student leadership, celebrations, excursions and alumni at Dankuni Modern Bharati Institute.",
  photo: "Students laughing together in the courtyard",
  overview: [
    { type: "prose", heading: "Belonging", paragraphs: ["Students spend more waking hours at school than anywhere else. We take seriously the responsibility of making that time safe, purposeful and joyful — through a clear daily rhythm, a strong house system and many chances to lead, celebrate and explore."] },
  ],
  pages: [
    { slug: "daily-life", title: "Daily School Experience", navTitle: "A Day at School", eyebrow: "Student Life", icon: "clock", photo: "Morning assembly", lede: "The rhythm of a school day, from morning assembly to the final bell.", description: "A typical day at Dankuni Modern Bharati Institute.", blocks: [
      { type: "timeline", heading: "A typical day — [CLASSES VI – X]", items: [
        { year: "[TIME]", title: "Arrival", text: "Students arrive by bus or are dropped at the gate and go to their classrooms." },
        { year: "[TIME]", title: "Assembly", text: "Prayer, thought for the day, news and student presentations." },
        { year: "[TIME]", title: "Lessons", text: "Morning periods with a short break." },
        { year: "[TIME]", title: "Lunch", text: "Lunch and free play." },
        { year: "[TIME]", title: "Afternoon", text: "Lessons, laboratories and co-curricular activities." },
        { year: "[TIME]", title: "Dispersal", text: "Supervised dispersal to buses and parents." },
      ] },
    ] },
    { slug: "houses", title: "School Houses", navTitle: "House System", eyebrow: "Student Life", icon: "flag", photo: "House captains with house flags", lede: "Every student belongs to one of four houses, creating friendships across classes and healthy competition throughout the year.", description: "The house system at Dankuni Modern Bharati Institute.", blocks: [
      { type: "component", name: "houses" },
      { type: "prose", heading: "How the house system works", paragraphs: ["Houses compete in sport, music, debate, quizzes and community service across the year, accumulating points toward the house trophy awarded at the Annual Function. Each house is led by student captains and mentored by house teachers."] },
    ] },
    { slug: "leadership", title: "Student Leadership", eyebrow: "Student Life", icon: "flag", photo: "Student council investiture ceremony", lede: "The student council gives students real responsibility for the life of their school.", description: "Student council and leadership roles at Dankuni Modern Bharati Institute.", blocks: [
      { type: "list", heading: "Leadership roles", columns: 2, items: ["Head Boy and Head Girl [EDIT AS APPLICABLE]", "House Captains and Vice-Captains", "Sports Captains", "Cultural Secretaries", "Club Presidents", "Class Monitors and Prefects"] },
      { type: "prose", heading: "Investiture", paragraphs: ["Student leaders are selected through [ELECTION / NOMINATION PROCESS] and formally take office at the Investiture Ceremony at the start of the academic year."] },
      { type: "people", heading: "Student council [ACADEMIC YEAR]", intro: "Published once appointments are confirmed.", people: [{ name: "[NAME]", role: "Head Girl" }, { name: "[NAME]", role: "Head Boy" }, { name: "[NAME]", role: "Sports Captain" }, { name: "[NAME]", role: "Cultural Secretary" }] },
    ] },
    { slug: "clubs-societies", title: "Clubs and Societies", navTitle: "Clubs & Societies", eyebrow: "Student Life", icon: "puzzle", photo: "Eco club planting saplings", lede: "Student societies are where interests become passions and friendships form across classes.", description: "Clubs and societies at Dankuni Modern Bharati Institute.", blocks: [
      { type: "prose", paragraphs: ["Clubs and societies are run by students with a teacher mentor. They organise talks, competitions, exhibitions and projects through the year. A complete list and meeting schedule is available on the School Clubs page."] },
      { type: "callout", title: "See all clubs", text: "Browse every club and society, with meeting times and mentors.", href: "/beyond-academics/clubs", cta: "School clubs" },
    ] },
    { slug: "annual-functions", title: "Annual Functions", eyebrow: "Student Life", icon: "theater", photo: "Annual function stage production", lede: "The Annual Function, Sports Day and Founders’ Day are the great shared occasions of the school year.", description: "Annual function, sports day and founders’ day at Dankuni Modern Bharati Institute.", blocks: [
      { type: "features", heading: "Signature occasions", items: [
        { title: "Annual Function", text: "A whole-school production of music, dance and drama, with prize distribution. Held in [MONTH].", icon: "theater" },
        { title: "Sports Day", text: "House competition in athletics and team events. Held in [MONTH].", icon: "trophy" },
        { title: "Founders’ Day", text: "Commemorating the school’s founding on [DATE].", icon: "landmark" },
        { title: "Graduation", text: "Farewell and graduation ceremony for the senior-most class.", icon: "graduation" },
      ] },
    ] },
    { slug: "celebrations", title: "Cultural Celebrations", eyebrow: "Student Life", icon: "sparkles", photo: "Students in traditional dress for a festival", lede: "Festivals and national days celebrated together, reflecting the diversity of India and the world.", description: "Cultural celebrations and festivals at Dankuni Modern Bharati Institute.", blocks: [
      { type: "list", heading: "Celebrated through the year", columns: 2, items: ["Independence Day", "Republic Day", "Teachers’ Day", "Children’s Day", "Gandhi Jayanti", "Diwali, Eid, Christmas and other festivals", "International Day of Yoga", "World Environment Day", "Hindi Diwas / Language Day", "[REGIONAL FESTIVALS]"] },
    ] },
    { slug: "excursions", title: "Excursions and Educational Tours", navTitle: "Excursions & Tours", eyebrow: "Student Life", icon: "map", photo: "Students on an educational field trip", lede: "Learning beyond the campus through field trips, heritage walks and residential tours.", description: "Educational excursions and tours at Dankuni Modern Bharati Institute.", blocks: [
      { type: "prose", paragraphs: ["Each class goes on [NUMBER] curriculum-linked visits a year — to museums, science centres, farms, heritage sites and industries. Senior students may join residential educational tours. All trips follow the school’s excursion safety policy, with parental consent and an appropriate staff-to-student ratio."] },
      { type: "list", heading: "Safety on excursions", items: ["Written parental consent for every trip", "Staff-to-student ratio of [RATIO]", "First-aid trained staff and kit on every trip", "Pre-visit risk assessment of venues and transport"] },
    ] },
    { slug: "publications", title: "Student Publications", eyebrow: "Student Life", icon: "feather", photo: "School magazine and newsletter", lede: "The school magazine and newsletters showcase student writing, art and photography.", description: "School magazine and student publications at Dankuni Modern Bharati Institute.", blocks: [
      { type: "prose", paragraphs: ["The annual school magazine, [MAGAZINE NAME], is edited by a student board with teacher guidance. Students contribute essays, poems, stories, artwork, interviews and reports on the year’s events. A [FREQUENCY] newsletter keeps families informed."] },
      { type: "component", name: "documents", props: { category: "publications" } },
    ] },
    { slug: "achievements", title: "Student Achievements", navTitle: "Achievements", eyebrow: "Student Life", icon: "medal", photo: "Students holding trophies", lede: "Achievements of our students in academics, sport, Olympiads, competitions and the arts. All entries are verified before publication.", description: "Verified achievements of students of Dankuni Modern Bharati Institute.", blocks: [
      { type: "component", name: "achievements" },
    ] },
    { slug: "alumni", title: "Alumni Community", navTitle: "Alumni", eyebrow: "Student Life", icon: "graduation", photo: "Alumni reunion on campus", lede: "Our alumni remain part of the school family. Reconnect, share your news and stay involved.", description: "Alumni community of Dankuni Modern Bharati Institute.", blocks: [
      { type: "prose", paragraphs: ["The alumni network connects former students across graduating years. Alumni return to speak to students, mentor seniors and join reunions. [ALUMNI ASSOCIATION DETAILS]."] },
      { type: "component", name: "alumni-form" },
    ] },
  ],
};
