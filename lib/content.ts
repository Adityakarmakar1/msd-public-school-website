export const school = {
  name: "M.S.D. Public School",
  place: "Sidki, Saharanpur, U.P.",
  motto: "Enter to Learn, Depart to Serve",
  address: "Muzaffarnagar–Saharanpur Road, Sidki, Saharanpur, Uttar Pradesh",
  phoneDisplay: "+91-8439359002",
  phoneHref: "tel:+918439359002",
  email: "msdpschool@hotmail.com",
  affiliationNo: "2134233",
  schoolCode: "80187",
  principal: "Minakshi Dhiman",
  principalQualification: "MA, B.Ed",
};

export type Section = { heading?: string; paragraphs?: string[]; bullets?: string[] };
export type Page = {
  path: string; title: string; eyebrow: string; intro?: string;
  status: "keep" | "empty" | "archive";
  sections: Section[];
};

export const pages: Page[] = [
  { path: "about", title: "About", eyebrow: "About the school", status: "keep",
    intro: "A CBSE-affiliated, English-medium, co-educational school on Muzaffarnagar–Saharanpur Road, Sidki.",
    sections: [
      { heading: "Vision & Mission", bullets: [
        "Students develop a realistic approach to life — assuming responsibilities, accepting failures and living through tragedies without losing sight of an inspiring idealism.",
        "A balance between moral, spiritual and vocational instruction.",
        "Making extraordinary people out of ordinary human beings.",
        "A conducive learning environment for the child.",
        "A fountainhead of new ideas and innovation, and a continuing source for the community."] },
      { heading: "Aims", paragraphs: [
        "The school aims to instill in each student strong ethics and moral values, and to develop a technology-savvy personality that equips them with the best of what the world has to offer. We prepare the future in the way we live each day."] },
      { heading: "M.S.D.P.S. Advantage", bullets: [
        "Pioneering application of ‘Accelerated Learning’ education methodology.",
        "Innovative and enriching learning culture.",
        "Use of computer technology in every subject area.",
        "Enormous range of intellectual and physical development opportunities.",
        "Emphasis on personal enrichment activities like art-craft, music, theatre and outdoor/indoor sports.",
        "Talent incubation.", "Educational outings and trips.", "International exposure for children.",
        "A strong value system.", "Highly committed and well-qualified staff.",
        "World-class equipment and facilities.",
        "Every classroom is equipped with CC cameras for monitoring and recording classroom activities."] },
    ] },
  { path: "principal", title: "Principal’s Message", eyebrow: "From the desk", status: "keep",
    intro: "Welcome to M.S.D. Public School.",
    sections: [{ paragraphs: [
      "Mahatma Gandhiji said that by education he meant an all-round drawing out of the best in the child and man — in body, mind and spirit. Education aims at making children capable of becoming responsible, productive and useful members of society. Knowledge, skills and attitudes are built through learning experiences and opportunities created for the learner in school.",
      "We at M.S.D. Public School prepare students to meet the challenges of life and mould them into civilised and better citizens. We help students identify their talents and develop them to the optimum, in the right learning environment under the guidance of qualified and dynamic teachers.",
      "M.S.D. Public School believes in education with thinking BIG. Every small thought has weight of its own. We encourage our students to think and rethink in depth and come out with unique ideas that inspire them to live and grow big with a difference. Our activities give wide exposure and help students enhance their skills, with the confidence of “I can do it” and “we will do it”.",
      "Parental involvement in a child’s education is both a gift to their child and to the school. This partnership is strongly encouraged and highly valued at our school.",
      "We welcome your child to this valuable institution. We promise to provide all the facilities and opportunities possible to make your child successful in society."] }] },
  { path: "manager", title: "Manager’s Message", eyebrow: "From the desk", status: "keep",
    sections: [{ paragraphs: [
      "Care, Compassion, Commitment, Discipline and Creative Vision — these are the cornerstones of our institution.",
      "Today’s children are the most precious resource for a better tomorrow, hence it is of the utmost importance to nurture them by providing the best education possible. Learning does not only happen within the four walls of a classroom. We believe all the senses are required to grasp all that is happening around, and consequently great importance is laid on co-curricular activities.",
      "Warm regards."] }] },
  { path: "about-us/admission", title: "Admission", eyebrow: "Information", status: "keep",
    intro: "The academic session runs from April to March. Registration opens in December each year.",
    sections: [
      { heading: "Admission Information", paragraphs: [
        "The registration card is to be filled and submitted in the office. A written test is conducted on a specific date, followed by an interview of the child with his or her parents. Admission is granted on the basis of the child’s performance, purely on merit.",
        "The admission form has to be duly filled with all entries and signature. There is no written test for admission to Nursery. Registrations open from 1 December onwards."] },
      { heading: "Documents to submit at the time of admission", bullets: [
        "Aadhaar Card / Aadhaar No.",
        "Birth Certificate (from an authorised Municipal Body, for K.G.)",
        "Transfer Certificate (from the school last attended)",
        "Report Card (of the school last attended)",
        "Three passport-size photographs of the child",
        "One stamp-size photograph for the Identity Card",
        "Family photograph of parents with the child admitted",
        "Photograph of the designated guardian"] },
      { heading: "Please note", bullets: [
        "For admission to Nursery, the child should be three plus (3+) in April.",
        "For Pre-Nursery — two plus in April.",
        "A TC from an unaffiliated school must be countersigned by the local BSA’s office at G.I.C.",
        "If proper documentation is not submitted in the School’s Accounts Office by the given date, the admission stands cancelled with immediate effect, without any refund of fee."] },
      { heading: "Withdrawals", bullets: [
        "An application for TC should reach the Principal’s Office before 31 March.",
        "Six months’ fee is liable to be charged for withdrawal during mid-session.",
        "A Transfer Certificate is issued only on submission of an application and clearance of all dues payable to the school.",
        "All school dues must be cleared for the Transfer Certificate to be granted."] },
      { heading: "Dismissal", paragraphs: ["A student can be asked to leave the school on the following grounds:"], bullets: [
        "Indiscipline and issue of third yellow card",
        "Immoral influence, unsatisfactory performance and threat to security of school",
        "Non-payment of dues", "Repeated detention in the same class",
        "Shortage of attendance (less than 75%)", "Bunking of school",
        "Vandalising of school property",
        "Misdemeanour of guardians (physical and verbal violence) and forced entry as a mob into the school premises without providing identification and relationship to the student"] },
      { heading: "School Timings", bullets: [
        "Summer (April to October) — Classes I to VIII: 7:20 a.m. to 1:20 p.m.",
        "Winter (November to March) — Classes I to VIII: 7:50 a.m. to 1:50 p.m.",
        "Visiting hours — Principal: 12 noon to 1 p.m., strictly with prior appointment",
        "Supervisor: 9:00 a.m. to 10:00 a.m. (Monday, Tuesday and Wednesday)",
        "Accounts Office: 9:00 a.m. to 12 noon (no public dealing on Saturday and school holidays)"] },
    ] },
  { path: "school-rules", title: "School Rules", eyebrow: "Information", status: "keep",
    sections: [
      { heading: "General Rules", bullets: [
        "Students must come to school in proper school uniform. Uniform is compulsory at all school functions, Parent Teacher Meetings and on any visit the child may make to the school during working hours.",
        "Students must be punctual. Reporting time on all days is five minutes before the first bell; entry will not be permitted subsequently.",
        "At the first bell, students make their way to the place of assembly in absolute silence. At the second bell, the assembly commences.",
        "Changing of rooms between periods is done in silence and in an orderly way.",
        "Students are not allowed to receive visitors during school hours. Lunch/tiffin boxes will not be delivered to the child under any circumstances.",
        "Students are prohibited from carrying objectionable literature or material to school.",
        "Use of cell phones is strictly prohibited within the school premises. A confiscated cell phone will not be returned under any circumstance.",
        "Mehndi, jewellery, expensive watches and cosmetics including kajal are not permitted. Boys are expected to wear their hair short.",
        "School property must be taken care of. Writing or scribbling on walls, or causing damage to school property, is treated as a breach of discipline.",
        "A minimum of 60% marks throughout the session is mandatory to avail any fee concession (scholarship, teacher’s ward, management); failing this, all concessions are withdrawn with immediate effect.",
        "Choice or allotment of section is the prerogative of the school authorities alone, taken in the best interest of the student. Requests for change of section will not be entertained.",
        "Conversing in English is mandatory for all students on the school premises. Hindi conversation may lead to deduction of marks from the English examination paper.",
        "Disobedience, disrespect towards teachers, bad moral influence, issue of the third yellow card for indiscipline, or jeopardising the safety of the school at the student’s or guardian’s level justifies dismissal with immediate effect.",
        "Bunking school, by a student of any class irrespective of age, leads to immediate rustication and expulsion without explanation.",
        "The school is not responsible for any unforeseen accident, illness or mishap during school hours or school trips.",
        "Parents’ attendance is mandatory at all Parent Teacher Meetings. It is the parent’s/guardian’s responsibility to ensure correct, authentic signatures on the report card and all important notices.",
        "Only parents will be entertained at PTMs.",
        "Signing of the report card by parents within a week of result declaration is mandatory.",
        "The school discourages private tuitions. If absolutely essential, please contact the Principal.",
        "On promotion/detention, the decision of the Principal is final.",
        "Wearing a helmet and holding a learner’s licence is mandatory for all students riding a two-wheeler."] },
      { heading: "Request to Parents", paragraphs: [
        "Parents are requested to bear in mind that the school attaches great importance to building sound character in its pupils. They are expected to cooperate with the school authorities by making their children understand that a well-disciplined way of life is as important at home as in school.",
        "Punctuality and regularity in attendance, proper school uniform, an earnest effort towards completing homework assignments, and exemplary behaviour in and outside school are always insisted upon.",
        "Parents are required to sign their ward’s report cards and similar documents whenever requested, or when sent home for their perusal.",
        "Any change in the address or telephone number of parents or guardians must be intimated to the school in writing without delay. The school will not be responsible for non-receipt of any communication if changes are not intimated.",
        "Students are not allowed to go home during school hours. Parents are requested to ensure no social engagements or medical appointments are fixed during working hours, and not to send their wards to school on a day they require short leave.",
        "It is obligatory for students to participate wholeheartedly in excursions and picnics organised by the school, arranged in minute detail under staff supervision.",
        "Parents are advised to abstain from criticising the school authorities or staff in the presence of their wards. Students must be taught and encouraged to respect their teachers and elders.",
        "Parents are advised to attend all PTA meetings to know the progress of their wards and give valuable suggestions for further improvement.",
        "Parents are suggested to discourage their wards from driving any vehicle below sixteen years of age. Students over sixteen may drive gearless vehicles with a proper driving licence and crash helmet.",
        "To ensure the safety and well-being of your ward, kindly arrange a helmet for students coming to school on a two-wheeler.",
        "All parents are requested to complete the details of fee deposition as soon as payment is made, to facilitate the accounts office. Any discrepancy is resolved only on production of the fee booklet.",
        "Considering peer pressure and a major increase in bunking incidents at schools, parents are requested to monitor the whereabouts of their wards strictly and observe their friend circle minutely."] },
    ] },
  { path: "infrastructure", title: "Infrastructure", eyebrow: "Campus", status: "keep",
    sections: [{ paragraphs: [
      "M.S.D. Public School stands high with its fine architecture spread over lush green fields and impressive premises, providing students a silent, inspiring ambience for the pursuit of excellence. The spacious classrooms are well designed and subject-oriented, with plenty of natural light and ventilation, comfortably accommodating 45 students with ample working space.",
      "In addition to classrooms, the building has a huge library, art and craft room, computer lab, dance room, activity room, maths lab and much more."] },
      { heading: "From the 2026 disclosure", bullets: [
        "Total campus area: 6162 sq m",
        "Classrooms: 34, of 46.8 sq m",
        "Laboratories including computer labs: 5, of 46.8 sq m",
        "Internet facility: Yes"] }] },
  { path: "science-labs", title: "Science Labs", eyebrow: "Campus · Labs", status: "keep",
    sections: [{ paragraphs: ["The school has separate Physics, Chemistry and Biology labs, well equipped with the latest apparatus to facilitate the students."] }] },
  { path: "computer-lab", title: "Computer Lab", eyebrow: "Campus · Labs", status: "keep",
    sections: [{ paragraphs: ["In the modern era, computer literacy is a prerequisite for every child in the competitive world. To access the boundless world of knowledge with a single click, M.S.D. Public School provides a sophisticated internet facility for its students through a Wi-Fi system, for round-the-clock high connectivity."] }] },
  { path: "library", title: "Library", eyebrow: "Campus", status: "keep",
    sections: [{ paragraphs: ["A well-stocked library and reading room is open to students, with ample reading material — classics, fiction, encyclopedia, thesaurus and reference material on all subjects. The school regularly subscribes to good magazines, computer and science journals, and a host of national dailies."] }] },
  { path: "school-life/transport", title: "Transport", eyebrow: "Campus", status: "keep",
    sections: [{ paragraphs: ["The school operates its own fleet of buses from different places in the surrounding areas. The school buses are in excellent condition, fitted with all safety features and a GPRS-enabled system."] }] },
  { path: "news", title: "News", eyebrow: "Academics", status: "keep",
    intro: "School announcements, newest first. Older posts are kept as an archive with their original dates.",
    sections: [] },
  { path: "gallery", title: "Gallery", eyebrow: "Activities", status: "empty",
    intro: "Photographs from school life will appear here once the school’s approved originals are supplied for this website. No stock or substitute imagery is used.",
    sections: [] },
  { path: "tc", title: "Transfer Certificate", eyebrow: "CBSE documents", status: "empty",
    intro: "Transfer Certificate downloads are not available online at present. For a TC, please contact the school office — see the withdrawal conditions on the Admission page.",
    sections: [] },
  { path: "admission-2024-25", title: "Admission 2025/26", eyebrow: "News archive · 19 September 2024", status: "archive",
    intro: "This is an archived announcement from 19 September 2024. The original notice image is being restored from the school’s records. For current admission information, please see the Admission page or contact the school office.",
    sections: [] },
  { path: "430-2", title: "We Are Hiring!", eyebrow: "News archive · 20 January 2025", status: "archive",
    intro: "This archived post from 20 January 2025 carried no further details on the previous website. For any current vacancies, please contact the school office directly.",
    sections: [] },
  { path: "category/admission", title: "Admission — News", eyebrow: "News category", status: "archive", sections: [] },
  { path: "category/uncategorized", title: "News Archive", eyebrow: "News category", status: "archive", sections: [] },
];

const emptyPage = (path: string, title: string, eyebrow: string, note: string): Page => ({
  path, title, eyebrow, status: "empty",
  intro: `${note} This page is being prepared with the school; nothing is published here until the school supplies and approves the content. For anything urgent, please contact the school office.`,
  sections: [],
});

pages.push(
  emptyPage("math-lab", "Math Lab", "Campus · Labs", "Details of the mathematics laboratory have not yet been published."),
  emptyPage("music-room", "Music Room", "Campus", "Details of the music room have not yet been published."),
  emptyPage("sports-activities", "Sports Activities", "Campus", "Details of sports activities have not yet been published."),
  emptyPage("curriculum", "Curriculum", "Academics", "Curriculum details have not yet been published."),
  emptyPage("exam-schedule", "Exam Schedule", "Academics", "No examination schedule is published at present."),
  emptyPage("events", "Upcoming Events", "Academics", "There are no upcoming events listed at present."),
  emptyPage("staff", "Staff", "Academics", "The public staff directory is being confirmed with the school. The teacher list published in the school’s Mandatory Public Disclosure is available on the disclosure page."),
  emptyPage("school-life", "School Life", "Campus", "School-life pages are being prepared."),
);

export const newsPosts = [
  { title: "We Are Hiring!", date: "20 January 2025", category: "Uncategorized", href: "/430-2/" },
  { title: "Admission 2025/26", date: "19 September 2024", category: "Admission", href: "/admission-2024-25/" },
];

export const nav: { label: string; href?: string; children?: { label: string; href: string }[] }[] = [
  { label: "About", children: [
    { label: "About the School", href: "/about/" },
    { label: "Principal’s Message", href: "/principal/" },
    { label: "Manager’s Message", href: "/manager/" }] },
  { label: "Information", children: [
    { label: "Admission", href: "/about-us/admission/" },
    { label: "School Rules", href: "/school-rules/" }] },
  { label: "Campus", children: [
    { label: "Infrastructure", href: "/infrastructure/" },
    { label: "Science Labs", href: "/science-labs/" },
    { label: "Computer Lab", href: "/computer-lab/" },
    { label: "Math Lab", href: "/math-lab/" },
    { label: "Library", href: "/library/" },
    { label: "Music Room", href: "/music-room/" },
    { label: "Sports Activities", href: "/sports-activities/" },
    { label: "Transport", href: "/school-life/transport/" }] },
  { label: "Academics", children: [
    { label: "News", href: "/news/" },
    { label: "Calendar", href: "/events/" },
    { label: "Curriculum", href: "/curriculum/" },
    { label: "Exam Schedule", href: "/exam-schedule/" },
    { label: "Staff", href: "/staff/" }] },
  { label: "Gallery", href: "/gallery/" },
  { label: "CBSE Documents", children: [
    { label: "Transfer Certificate", href: "/tc/" },
    { label: "Mandatory Public Disclosure", href: "/mandatory-public-disclosure/" }] },
  { label: "Contact", href: "/contact-us/" },
];
