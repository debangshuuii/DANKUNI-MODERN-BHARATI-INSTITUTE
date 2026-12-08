import type { IconName, PageContent, Section } from "./types";

function facility(p: {
  slug: string; title: string; navTitle?: string; icon: IconName; photo: string; lede: string;
  about: string[]; available: string[]; benefits: { title: string; text: string; icon: IconName }[]; safety: string[];
  facts?: [string, string][];
}): PageContent {
  return {
    slug: p.slug,
    title: p.title,
    navTitle: p.navTitle,
    eyebrow: "Campus & Facilities",
    lede: p.lede,
    description: `${p.title} at Dankuni Modern Bharati Institute: facilities, student benefits and safety.`,
    icon: p.icon,
    photo: p.photo,
    blocks: [
      { type: "prose", heading: "Overview", paragraphs: p.about },
      ...(p.facts ? [{ type: "facts" as const, heading: "At a glance", rows: p.facts }] : []),
      { type: "list", heading: "Facilities available", items: p.available, columns: 2 },
      { type: "features", heading: "How students benefit", items: p.benefits },
      { type: "list", heading: "Safety", items: p.safety },
    ],
  };
}

export const campus: Section = {
  slug: "campus",
  title: "Campus & Facilities",
  eyebrow: "The campus",
  headline: "Spaces designed for learning, wonder and wellbeing.",
  lede: "Every building, laboratory and playing field on our campus in Dankuni has been planned around a simple question: how does this help a child learn and grow?",
  description: "Campus, infrastructure and facilities at Dankuni Modern Bharati Institute: classrooms, laboratories, library, sports, transport and safety.",
  photo: "Aerial view of the school campus",
  overview: [
    {
      type: "prose",
      heading: "A campus for every kind of learning",
      paragraphs: [
        "The campus spreads across [CAMPUS AREA] and includes academic blocks, specialist laboratories, a library, an auditorium, sports grounds and dedicated spaces for the arts. Areas for younger children are separated from senior-school spaces so that each age group can learn and play safely.",
      ],
    },
    { type: "facts", heading: "Campus at a glance", rows: [["Campus area", "[CAMPUS AREA]"], ["Classrooms", "[NUMBER]"], ["Laboratories", "[NUMBER]"], ["Library collection", "[NUMBER] volumes"], ["Playing fields", "[NUMBER]"], ["CCTV coverage", "[COVERAGE DETAILS]"]] },
  ],
  pages: [
    facility({
      slug: "smart-classrooms", title: "Smart Classrooms", icon: "monitor", photo: "Smart classroom with interactive panel",
      lede: "Bright, well-ventilated classrooms equipped with interactive displays that teachers use to make abstract ideas visible.",
      about: ["Classrooms are designed for [MAXIMUM CLASS SIZE] students, with movable furniture that allows teachers to switch quickly between whole-class teaching, pair work and group discussion. Interactive panels connect to the school’s digital resource library, so that a diagram, simulation or video can be brought into a lesson at the moment it is most useful."],
      available: ["Interactive display panels", "Ergonomic, age-appropriate furniture", "Display boards for student work", "Class libraries in primary rooms", "Natural light and cross-ventilation", "[OTHER EQUIPMENT]"],
      benefits: [
        { title: "Visual learning", text: "Simulations and diagrams make difficult concepts concrete.", icon: "eye" },
        { title: "Flexible grouping", text: "Furniture rearranges for discussion and collaboration.", icon: "users" },
        { title: "Student voice", text: "Students present their own work on the classroom display.", icon: "mic" },
      ],
      safety: ["Child-safe electrical fittings and cable management", "Fire extinguishers and evacuation plans displayed on every floor", "Content filtering on all classroom devices"],
    }),
    facility({
      slug: "science-labs", title: "Science Laboratories", icon: "flask", photo: "Students conducting a chemistry experiment",
      lede: "Separate physics, chemistry and biology laboratories where students learn science the way scientists do: by observing, measuring and testing ideas.",
      about: ["Practical work is a regular part of science from middle school onwards. Each laboratory is equipped to WBCHSE & WBBSE specifications and supervised by a teacher and laboratory assistant. Students learn to plan experiments, record observations accurately and draw conclusions supported by evidence."],
      available: ["Physics laboratory", "Chemistry laboratory with fume extraction", "Biology laboratory with specimens and microscopes", "Composite science laboratory for middle school", "Preparation and storage rooms", "[OTHER EQUIPMENT]"],
      benefits: [
        { title: "Scientific method", text: "Students design and carry out real investigations.", icon: "microscope" },
        { title: "Board practicals", text: "Full preparation for practical examinations.", icon: "file" },
        { title: "Curiosity", text: "Experiments that spark questions beyond the syllabus.", icon: "lightbulb" },
      ],
      safety: ["Safety goggles, aprons and gloves provided", "Eye-wash station and first-aid kit in each laboratory", "Chemicals stored and labelled as per safety guidelines", "Students work only under teacher supervision"],
    }),
    facility({
      slug: "computer-labs", title: "Computer Laboratories", icon: "cpu", photo: "Students coding in the computer laboratory",
      lede: "Computer laboratories where students learn digital skills, programming and responsible technology use.",
      about: ["Students begin computing in the primary years and progress to programming, data handling and digital design. The laboratories are networked, filtered and maintained by the school’s IT team, and also support robotics and innovation activities."],
      available: ["[NUMBER] networked workstations", "High-speed filtered internet", "Programming and design software", "Projector and teacher console", "Robotics kits (shared with innovation lab)"],
      benefits: [
        { title: "Computational thinking", text: "Breaking problems into logical steps.", icon: "brain" },
        { title: "Digital citizenship", text: "Safe, ethical and responsible online behaviour.", icon: "shield" },
        { title: "Creative technology", text: "Building apps, games and digital media.", icon: "sparkles" },
      ],
      safety: ["Web filtering and monitored network access", "Acceptable use policy signed by students and parents", "Ergonomic seating and screen-break guidance"],
    }),
    facility({
      slug: "library", title: "Library", icon: "library", photo: "Library reading room with tall shelves",
      lede: "A quiet, welcoming library that is the intellectual heart of the school, open to every student throughout the day.",
      about: ["The library holds a collection of [NUMBER] books, periodicals and reference works across fiction, non-fiction and subject reference. Every class has a weekly library period, and the librarian runs reading programmes, author talks and research-skills sessions."],
      facts: [["Collection", "[NUMBER] volumes"], ["Periodicals", "[NUMBER] titles"], ["Seating", "[NUMBER] readers"], ["Hours", "[LIBRARY HOURS]"]],
      available: ["Separate junior and senior reading areas", "Reference and periodicals section", "Digital catalogue and e-resources", "Quiet study tables", "Reading programme and book clubs"],
      benefits: [
        { title: "Reading habit", text: "Regular, joyful reading from the earliest years.", icon: "book" },
        { title: "Research skills", text: "Finding, evaluating and citing sources.", icon: "search" },
        { title: "Quiet focus", text: "A calm space for independent study.", icon: "feather" },
      ],
      safety: ["Supervised at all times during school hours", "Age-appropriate collection reviewed regularly", "Clear evacuation routes and fire safety equipment"],
    }),
    facility({
      slug: "auditorium", title: "Auditorium", icon: "theater", photo: "School auditorium with stage lighting",
      lede: "The auditorium hosts assemblies, performances, guest lectures and ceremonies, bringing the whole school community together.",
      about: ["With seating for [NUMBER], the auditorium is equipped with stage lighting and sound systems for school productions, concerts and debates. Students gain experience in public speaking and performance in a professional setting."],
      available: ["Seating for [NUMBER]", "Stage lighting and sound system", "Green rooms and backstage area", "Projection facilities"],
      benefits: [
        { title: "Confidence on stage", text: "Every student performs or speaks to an audience.", icon: "mic" },
        { title: "Shared occasions", text: "Assemblies and ceremonies that build community.", icon: "users" },
        { title: "Production skills", text: "Students learn lighting, sound and stage management.", icon: "sparkles" },
      ],
      safety: ["Marked emergency exits and lighting", "Fire suppression equipment", "Supervised access to stage and technical areas"],
    }),
    facility({
      slug: "sports", title: "Sports Facilities", icon: "trophy", photo: "Students on the school playing field",
      lede: "Playing fields, courts and indoor spaces that support physical education, team sports and competitive athletics.",
      about: ["Physical education is a timetabled part of every student’s week. Trained coaches lead sessions across a range of sports, and students can join school teams that train after school and compete at inter-school level."],
      available: ["[FOOTBALL FIELD]", "[CRICKET GROUND / NETS]", "[BASKETBALL COURT]", "[ATHLETICS TRACK]", "[INDOOR GAMES HALL]", "Yoga and martial arts space"],
      benefits: [
        { title: "Fitness", text: "Regular activity for healthy growth.", icon: "dumbbell" },
        { title: "Teamwork", text: "Learning to win, lose and cooperate.", icon: "users" },
        { title: "Discipline", text: "Practice, punctuality and commitment.", icon: "target" },
      ],
      safety: ["Qualified coaches supervise all sessions", "First-aid kit and trained staff at all grounds", "Protective equipment provided for contact sports", "Hydration breaks and heat-safety guidelines"],
    }),
    facility({
      slug: "medical-room", title: "Medical Room", icon: "heart", photo: "School medical room with nurse",
      lede: "A medical room staffed by a qualified nurse during school hours, equipped for first aid and minor medical care.",
      about: ["The nurse handles first aid, monitors students who feel unwell and contacts parents when needed. Health check-ups are conducted [FREQUENCY], and the school maintains a health record for every student."],
      facts: [["Nurse on duty", "[HOURS]"], ["Doctor visits", "[FREQUENCY]"], ["Nearest hospital", "[HOSPITAL NAME, DISTANCE]"]],
      available: ["Beds for rest and observation", "First-aid and emergency supplies", "Student health records", "Tie-up with [HOSPITAL NAME] for emergencies"],
      benefits: [
        { title: "Immediate care", text: "Prompt attention for injuries and illness.", icon: "heart" },
        { title: "Health awareness", text: "Talks on nutrition, hygiene and wellbeing.", icon: "leaf" },
        { title: "Parent communication", text: "Families informed promptly when needed.", icon: "handshake" },
      ],
      safety: ["Medicines administered only with parental consent", "Emergency contact details verified each year", "Staff trained in first aid and CPR"],
    }),
    facility({
      slug: "canteen", title: "Canteen", icon: "utensils", photo: "Clean school canteen with students at lunch",
      lede: "A hygienic canteen serving freshly prepared, nutritious food in line with school health guidelines.",
      about: ["The canteen menu is planned with attention to nutrition and is free of carbonated drinks and fried junk food. Kitchen hygiene is inspected regularly and food handlers follow strict cleanliness protocols. [MENU / MEAL PLAN DETAILS]."],
      available: ["Freshly cooked vegetarian meals [EDIT AS APPLICABLE]", "Purified drinking water", "Seating area for [NUMBER] students", "Weekly menu published to parents"],
      benefits: [
        { title: "Healthy eating", text: "Balanced, wholesome meals and snacks.", icon: "leaf" },
        { title: "Social time", text: "Shared mealtimes build community.", icon: "users" },
        { title: "Good habits", text: "Hygiene and table manners reinforced daily.", icon: "sparkles" },
      ],
      safety: ["Regular food-safety and hygiene inspections", "Allergen information available on request", "RO-purified drinking water stations"],
    }),
    facility({
      slug: "transport", title: "Transportation", icon: "bus", photo: "School buses lined up at the campus",
      lede: "Safe, reliable school transport covering routes across Dankuni, operated in accordance with transport safety regulations.",
      about: ["Buses are fitted with GPS tracking, speed governors and CCTV, and each carries a trained attendant. Routes are reviewed every year based on student addresses. [ROUTE INFORMATION AND CHARGES — contact the transport desk.]"],
      facts: [["Fleet size", "[NUMBER] buses"], ["Areas covered", "[AREAS]"], ["Transport desk", "[TRANSPORT NUMBER]"]],
      available: ["GPS-tracked buses", "Lady attendant on every bus [EDIT AS APPLICABLE]", "Speed governors and CCTV", "First-aid kit and fire extinguisher on board"],
      benefits: [
        { title: "Peace of mind", text: "Parents can track buses in real time.", icon: "map" },
        { title: "Punctuality", text: "Reliable pick-up and drop-off times.", icon: "clock" },
        { title: "Supervision", text: "Trained attendants on every route.", icon: "shield" },
      ],
      safety: ["Drivers with verified licences and background checks", "Compliance with state school-bus safety guidelines", "Students handed over only to authorised adults"],
    }),
    facility({
      slug: "safety", title: "Safety and Security", icon: "shield", photo: "Security desk at the school entrance",
      lede: "A safe environment is the foundation of learning. Our safety systems protect students physically, emotionally and online.",
      about: ["Campus access is controlled at all gates, visitors are registered and escorted, and CCTV covers common areas. The school has a written child-protection policy, conducts regular evacuation drills and trains staff in safeguarding."],
      available: ["Controlled entry and visitor management", "CCTV surveillance in common areas", "Trained security personnel", "Fire safety systems and regular drills", "Child Protection and Anti-Bullying Committees"],
      benefits: [
        { title: "Physical safety", text: "Secure campus and supervised spaces.", icon: "shield" },
        { title: "Emotional safety", text: "Clear anti-bullying policies and counselling.", icon: "heart" },
        { title: "Online safety", text: "Filtered networks and digital citizenship lessons.", icon: "monitor" },
      ],
      safety: ["Background verification of all staff", "Fire NOC and building safety certificates: [DETAILS]", "Emergency response plan reviewed annually"],
    }),
    facility({
      slug: "play-areas", title: "Play Areas", icon: "tree", photo: "Pre-primary play area with soft flooring",
      lede: "Safe, imaginative play spaces for younger children, designed to develop movement, coordination and social skills.",
      about: ["The pre-primary and primary play areas include climbing structures, sand pits and open spaces, with soft-fall surfaces and shaded seating. Play is supervised by teachers and helpers at all times."],
      available: ["Age-appropriate play equipment", "Soft-fall flooring", "Sand and water play area", "Shaded outdoor seating", "Indoor activity room for monsoon months"],
      benefits: [
        { title: "Motor skills", text: "Climbing, balancing and running.", icon: "dumbbell" },
        { title: "Social play", text: "Sharing, turn-taking and friendship.", icon: "users" },
        { title: "Imagination", text: "Open-ended play that builds creativity.", icon: "sparkles" },
      ],
      safety: ["Equipment inspected regularly", "Separate zones for different age groups", "Constant adult supervision"],
    }),
    facility({
      slug: "art-music", title: "Art and Music Rooms", navTitle: "Art & Music Rooms", icon: "palette", photo: "Art studio with student paintings",
      lede: "Dedicated studios for visual art, music and dance where students explore their creative voices.",
      about: ["The art studio provides space for drawing, painting, clay and craft. The music room houses [INSTRUMENTS], and the dance studio has a sprung floor and mirrors. Specialist teachers guide students from early exploration to performance and exhibition."],
      available: ["Art studio with natural light", "Music room with [INSTRUMENTS]", "Dance studio with mirrors", "Exhibition and display spaces", "Storage for student portfolios"],
      benefits: [
        { title: "Self-expression", text: "Finding a personal creative voice.", icon: "palette" },
        { title: "Discipline of practice", text: "Skill built through regular rehearsal.", icon: "music" },
        { title: "Performance", text: "Exhibitions, concerts and recitals.", icon: "theater" },
      ],
      safety: ["Non-toxic art materials for younger students", "Supervised use of tools and kilns", "Acoustic treatment to protect hearing"],
    }),
    facility({
      slug: "facilities", title: "School Facilities", navTitle: "Other Facilities", icon: "building", photo: "Campus amenities and walkways",
      lede: "The supporting facilities that keep school life running smoothly every day.",
      about: ["Beyond classrooms and laboratories, the campus includes amenities that support comfort, health and convenience for students, staff and visiting families."],
      available: ["RO drinking water on every floor", "Clean, separate washrooms for each age group", "Power backup", "Accessible ramps [EDIT AS APPLICABLE]", "Parents’ waiting area", "Uniform and book store [EDIT AS APPLICABLE]"],
      benefits: [
        { title: "Comfort", text: "A well-maintained, hygienic campus.", icon: "home" },
        { title: "Accessibility", text: "Spaces planned for every member of the community.", icon: "users" },
        { title: "Continuity", text: "Power and water backup keep the day running.", icon: "clock" },
      ],
      safety: ["Daily housekeeping and hygiene checks", "Regular maintenance of electrical and water systems", "Accessible routes kept clear"],
    }),
  ],
};
