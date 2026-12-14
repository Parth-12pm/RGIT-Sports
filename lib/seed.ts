import type { Content } from "./schema";

const m = (name: string, branch = "") => ({ name, branch, photo: "", gender: "" as "" | "male" | "female" });
const role = (title: string, ...members: ReturnType<typeof m>[]) => ({ title, members });
const ev = (name: string, year: string, date: string, type: string, sports: string) => ({ name, year, date, type, sports, image: "" });
const win = (title: string, year: string, sport: string, players: string) => ({ title, year, sport, players, image: "" });
const seoOf = (title: string, description: string) => ({ title, description });

/* First-year members, from the 2026-27 committee list: name|branch|interests */
const firstYears = `Bhumi Chavan|COMPS|Kabaddi, Throwball, Badminton
Shreyash Shinde|IT|Box Cricket
Nidhi Nayak|COMPS|Chess, Marketing, Social Media
Om Gopal Mehta|MECH|Football, Basketball, Digital Creative
Vihaan Shah|MECH|Box Cricket, Production
Rahul Damania|MECH|Table Tennis, Technical
Angel Vaviya|EXTC|Box Cricket, Chess, Carrom
Krishan Yadav|COMPS|Cricket, Athletics, Marathon
Nitesh Kumar||Football, Box Cricket
Samar Narkar|EXTC|Football, Box Cricket
Nirbhay Shelke|EXTC|Box Cricket, Badminton, Marathon, BGMI
Pratyush Devadiya|EXTC|BGMI, Chess, Carrom
Vihaan Panchal|EXTC|Box Cricket, Carrom
Ankit Kumar|COMPS|Volleyball
Rohit Gajare|EXTC|Cricket, Badminton
Satyam Bind|EXTC|Cricket, Badminton
Rudra Jagtap|EXTC|Football, Box Cricket, BGMI
Vedant Navle|EXTC|Volleyball, Carrom, Football
Anurag Chauhan|EXTC|Kabaddi
Shrivardhan Rasal|MECH|Cricket, Volleyball, Athletics
Avishkar Shinde|COMPS|Cricket, Kabaddi, Marathon, BGMI
Chaitanya Patil||Kabaddi, Cricket, Reel Making
Neeraj Yelpale|EXTC|Badminton
Swaroop Poyrekar|IT|Cricket
Daksh Pakhale|AIDS|Cricket, Football
Tanishka Jadhav|COMPS|Badminton, Anchoring
Rachit Patel|MECH|Football, Volleyball, Athletics
Preet Kapadia|EXTC|Cricket, Free Fire
Sarthak Mandaskar|EXTC|Kabaddi, Free Fire
Manthan|IT|Football, Free Fire
Viraj Jadhav|EXTC|Football
Yash|EXTC|Football
Vishanth Varniar|EXTC|Football
Vedika Bharadiya|COMPS|Badminton
Sharvari Joshi|COMPS|Badminton, Anchoring
Priti Bhagwat|COMPS|Digital Creative
Sarthak|EXTC|Box Cricket, Free Fire
Tanaswi Kawale|COMPS|Badminton
Prathamesh Tatpurkar|MECH|Football, BGMI
Rayyan Mujawar|MECH|Volleyball, BGMI
Deepak Kumawat|IT|BGMI
Yuvraj Hatim|EXTC|Football
Manas Sonawane|AI&DS|Badminton
Bhumi Sable|EXTC|Social Media
Shreya Phadtare|EXTC|Social Media
Harsh Thorat|EXTC|Social Media
Janhavi Solankhe|EXTC|Social Media
Amit Yadav|EXTC|Social Media
Vaishnavi Devkar|EXTC|Digital Creative
Anirban Chanda|MECH|Marketing, Volleyball, Football
Bhushan Pawar|COMPS|Photography, Social Media
Aadit Sawant|EXTC|Social Media
Ishaan Kadiwala|COMPS|Football, Volleyball, Chess
Atharva Chandratre|IT|Badminton, Chess, Football
Parth Pujare|MECH|Cricket
Sanchit Raul|EXTC|Social Media
Shlok Zunjar|MECH|Chess, Football
Soham Patil|EXTC|Football, Volleyball
Tirth Dandekar|AIDS|Football
Atharva Londhe|IT|Football, Athletics
Mayuresh Patil|IT|Cricket, Kabaddi
Piyush Bhagwat|AIDS|Throwball, Free Fire
Aishwariy Khot|IT|Badminton, Table Tennis, Box Cricket
Aarushi Zade|EXTC|Social Media
Prabhsimar Singh|MECH|Badminton, Cricket
Om Ail|EXTC|Football, Cricket, Volleyball
Dikshith Poojary|AIDS|Football, Athletics
Harman Singh|IT|Chess
Vismay Thorat|MECH|Football, Volleyball, Athletics
Achyut Patil|IT|Chess, BGMI
Misbah Shaikh|AIDS|Badminton, Carrom, Chess, Swimming
Yashraj Manwar|COMPS|Football, Kabaddi
Yash Singh|COMPS|Badminton
Tanveer Kausar Shah|COMPS|Football, Chess, Badminton
Annika Madkaikar|IT|Badminton
Advait Dhavan|COMPS|Kabaddi, Cricket, Badminton
Ashrith Sheregar|COMPS|Cricket, Football, Volleyball
Jyoti Yadav|MECH|Badminton, Carrom
Harsh Jagtap|COMPS|Volleyball, Basketball, Athletics
Aditya Rajeshirke|AIDS|Football
Hanumant Bhalshankar|EXTC|Badminton, Carrom, Box Cricket
Atharva Wavare|EXTC|Badminton
Ayush Vaish|COMPS|Football
Aditya Sharma|COMPS|Football, Cricket
Samarth Ahire|EXTC|Football, Kabaddi, Athletics, Marathon
Aayush Patil|COMPS|Football, Dodgeball
Om Badwaik|COMPS|Football, Cricket, Badminton, Volleyball
Yadnya Nemade|EXTC|Dodgeball, Shot Put
Kalpana Gupta|EXTC|Badminton
Atharva Kharat|COMPS|Cricket, Kabaddi, Marathon, Free Fire
Isha Kahar|EXTC|Badminton
Atharv Acharekar|IT|Volleyball, Cricket
Asad Khan|EXTC|Football
Aryan Singh|COMPS|Football
Aneesh Rane|IT|Football, Badminton
Raghu Bollu|COMPS|Badminton, Chess
Aayush Naik|EXTC|Chess, Badminton, Volleyball
Kartik Shetty|EXTC|Chess, Volleyball
Akash Yadav|MECH|Box Cricket, Kabaddi, Chess
Heer Pandya|COMPS|Badminton
Yadav Ashish|COMPS|Free Fire, Chess
Harsh Naik|COMPS|Kabaddi, Box Cricket, Carrom, Chess
Mohammad Adnan|AI&DS|Football, Athletics`
  .split("\n").map((line) => {
    const [name = "", branch = "", interests = ""] = line.split("|");
    return m(name, [branch, interests].filter(Boolean).join(" · "));
  });

export const seed: Content = {
  site: {
    name: "RGIT Sports & Yoga", college: "MCT's Rajiv Gandhi Institute of Technology",
    logo: "/logo.png", // committee logo extracted from the 2026-27 committee PDF
    ogImage: "", // IMAGE SLOT: social share preview, 1200x630 px (club photo or banner with the logo)
    nav: [{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Activities", href: "/activities" }, { label: "Gallery", href: "/gallery" }, { label: "Team", href: "/team" }, { label: "Contact", href: "/contact" }],
    footerNote: "Run by students of the RGIT Sports and Yoga Committee.",
    footerLinks: [{ label: "Register for events", href: "/register" }, { label: "Past activities", href: "/activities" }, { label: "Photo gallery", href: "/gallery" }, { label: "Committee 2026-27", href: "/team" }, { label: "Contact us", href: "/contact" }],
  },
  seo: {
    home: seoOf("RGIT Sports & Yoga Committee, Mumbai", "Campus tournaments, yearly yoga camps and team trials at MCT's Rajiv Gandhi Institute of Technology, Mumbai. See Olympia, Ranangan, Impulse Marathon and past results."),
    about: seoOf("About the Committee", "What the Sports and Yoga Committee does at RGIT Mumbai: facilities, institute support and the sports we play."),
    activities: seoOf("Past Activities and Achievements", "Events organised by the RGIT sports committee and results from Mumbai University and intercollegiate tournaments, 2021 to 2025."),
    gallery: seoOf("Photo Gallery", "Photos from RGIT sports events: Olympia, Ranangan, Impulse Marathon, yoga camps and more."),
    team: seoOf("Committee 2026-27", "The RGIT Sports and Yoga Committee for 2026-27: faculty, core committee, heads and members."),
    register: seoOf("Register for Events and Trials", "Register online for RGIT sports events, Olympia, Ranangan, Impulse Marathon, yoga camp, team trials or volunteering."),
    contact: seoOf("Contact the Sports Committee", "Email or message the RGIT Sports and Yoga Committee about trials, events or volunteering."),
  },
  home: {
    eyebrow: "MCT's RGIT · Sports and Yoga Committee", headline: "Poore josh se,", headlineAccent: "khelo RGIT!",
    intro: "The Sports and Yoga Committee runs campus tournaments, yearly yoga camps and team trials at RGIT, and sends our teams to Mumbai University events.",
    heroImage: "", // IMAGE SLOT (optional): hero photo, portrait 4:5, e.g. a team group shot. Leave empty to keep the illustrated arch.
    primaryCta: { label: "Register for Events", href: "/register" },
    secondaryCta: { label: "Past Achievements", href: "/activities" },
    marquee: ["Olympia", "Ranangan", "Impulse Marathon", "SmashIT", "TPL", "FPL", "Yoga Day"],
    stats: [
      { value: "1+ acre", label: "campus playground" }, { value: "2nd", label: "women's chess team, MU Zone-II 2024-25" },
      { value: "10 km", label: "Impulse Marathon route, 2023" }, { value: "Every year", label: "yoga camp for students and faculty" },
    ],
    flagship: { eyebrow: "FLAGSHIP EVENTS", title: "Events on the RGIT calendar" },
    highlights: [
      { title: "Olympia", when: "March · even semester", text: "Our biggest tournament, with inter-department and intercollegiate events from powerlifting to BGMI." },
      { title: "Ranangan", when: "October · odd semester", text: "The inter-department league for chess, carrom, badminton, kabaddi, cricket and football." },
      { title: "Impulse Marathon", when: "March · even semester", text: "Our road race, with 5 km and 10 km routes." },
      { title: "Yoga Camp", when: "June and August · odd semester", text: "A yoga camp every year for students and faculty, plus a session on International Yoga Day." },
    ],
    notices: { title: "Upcoming Trials & Notices", items: [
      { tag: "Trials", text: "[Sport] team trials, [venue]", date: "[Date and time]", href: "/contact" },
      { tag: "Trials", text: "[Sport] team trials, [venue]", date: "[Date and time]", href: "/contact" },
      { tag: "Notice", text: "[Notice text, for example registration deadline]", date: "[Date]", href: "/contact" },
    ] },
    games: { eyebrow: "TRY IT", title: "Quick games" }, 
    badminton: { title: "Badminton: in or out?", text: "Watch where the shuttle lands, then call it IN or OUT. Keep a streak going." },
    chess: { title: "Chess: beat the computer", text: "You play white. Tap a piece, then tap a highlighted square. Pick Easy, Hard or Extreme, or watch a four-move checkmate demo." },
    wins: { eyebrow: "RECENT WINS", title: "Latest results" },
    leads: { title: "Sports Committee Leads", intro: "Contact the right person for trials, events or volunteering.", people: [
      { name: "[Name]", role: "[Role]", contact: "[Phone or email]" }, { name: "[Name]", role: "[Role]", contact: "[Phone or email]" },
      { name: "[Name]", role: "[Role]", contact: "[Phone or email]" }, { name: "[Name]", role: "[Role]", contact: "[Phone or email]" },
    ] },
    closingTitle: "Join team trials or volunteer for events",
    closingText: "Tell us which sport you play or which event you want to help with, and the committee will get back to you.",
    closingCta: { label: "Sign up for trials or volunteering", href: "/register" },
  },
  about: {
    title: "About the committee",
    intro: "The Sports and Yoga Committee organises sports and yoga at RGIT. Prof. Deepak Gaikar is the Sports Convener.",
    facilities: [
      { title: "Campus ground", text: "The campus has a playground of more than one acre. We use it for volleyball, cricket, kabaddi, football and other sports." },
      { title: "Hired venues", text: "We hire cricket and football turfs, and basketball and badminton courts, when we need them." },
    ],
    support: [
      { title: "Team funding", text: "The institute pays for our teams at Mumbai University and other Mumbai tournaments." },
      { title: "Tournaments", text: "The institute supports the inter-department and intercollegiate events we hold on campus." },
      { title: "Zone-II teams", text: "We send cricket, badminton, volleyball, football, kabaddi and chess teams to intercollegiate Zone-II." },
    ],
    sports: ["Cricket", "Football", "Kabaddi", "Volleyball", "Badminton", "Chess", "Carrom", "Table Tennis", "Basketball", "Throwball", "Tug of War", "Athletics", "Powerlifting", "BGMI", "Free Fire"],
    yogaTitle: "Yoga camps",
    yogaText: "We hold a yoga camp every year for students and faculty. We also run yoga sessions during induction and on International Yoga Day.",
    image: "", // IMAGE SLOT: wide photo of the campus ground or the committee, 16:9
  },
  activities: {
    title: "Past activities", intro: "Events we have organised, and results from university and intercollegiate tournaments.",
    events: [
      ev("International Yoga Day", "2023-24", "21 June 2024", "Yoga", "One-day yoga session"),
      ev("Olympia 2024 (Intercollegiate)", "2023-24", "9-16 March 2024", "Intercollegiate", "Boys cricket, powerlifting, badminton, kabaddi, carrom, chess, BGMI"),
      ev("Olympia 2024 (Inter-department)", "2023-24", "1-20 March 2024", "Inter-department", "Chess, carrom, table tennis, powerlifting, badminton, kabaddi, cricket, football, volleyball, tug of war, throwball"),
      ev("Impulse Marathon 2024", "2023-24", "10 March 2024", "Marathon", "5 km"),
      ev("Ranangan 2024", "2023-24", "11-17 October 2023", "Inter-department", "Chess, carrom, badminton, kabaddi, boys cricket, football"),
      ev("FE Induction Program 2023", "2023-24", "9 August 2023", "Yoga", "One-day yoga camp, carrom, chess"),
      ev("Impulse Marathon 2023", "2022-23", "19 March 2023", "Marathon", "10 km (men), 5 km (women)"),
      ev("Olympia 2023", "2022-23", "1-18 March 2023", "Inter-department", "Indoor and outdoor sports, including girls cricket and throwball"),
      ev("SmashIT", "2022-23", "9 October 2022", "Inter-department", "Badminton"),
      ev("Football Premier League (FPL)", "2022-23", "20 September 2022", "Inter-department", "Turf football"),
      ev("Cricket Tournament (TPL)", "2022-23", "September 2022", "Inter-department", "Turf cricket"),
      ev("Olympia 2022", "2021-22", "March-April 2022", "Inter-department", "Chess, carrom, badminton, table tennis, kabaddi, cricket, football, volleyball, throwball, tug of war, kho kho"),
      ev("Yoga Camp for Faculty", "2021-22", "17 March 2022", "Yoga", "One-day yoga camp"),
    ],
    achievements: [
      win("2nd, women's chess team, MU Zone-II", "2024-25", "Chess", "Garima Dwivedi, Arya Patil, Krutika Bhere, Aparna Jain, Dipti Mahajan"),
      win("4th, men's chess team, MU Zone-II", "2024-25", "Chess", "Kanishq Jondhale, Atharva Joshi, Preet Mhatre, Bhargav Raut, Umed Indulkar"),
      win("Zone-II team, 2nd at MU Inter-Zonal", "2024-25", "Chess", "Arya Patil, Krutika Bhere"),
      win("Gold, Thadomal Shahani College tournament", "2024-25", "Badminton", "Soham Pathak"),
      win("Men's singles champion, Kurukshetra", "2024-25", "Table Tennis", "Mayuresh Shinde"),
      win("Men's doubles runners-up, Kurukshetra", "2024-25", "Table Tennis", "Mehar Kapoor, Mayuresh Shinde"),
      win("3rd, women's chess team, MU Zone-II", "2023-24", "Chess", "Garima Dwivedi, Arya Patil, Krutika Bhere, Aparna Jain, Sharayu Nagre"),
      win("Winners, Atharva College tournament", "2023-24", "Football", "Men's team"),
      win("Winners, Olympia Intercollegiate", "2023-24", "Kabaddi", "RGIT team"),
      win("2nd at INGITRA 2024, SFIT", "2023-24", "Basketball", "RGIT team"),
      win("Gold, Krida Mahakumbh", "2023-24", "Arm Wrestling", "Nainesh Redkar"),
      win("Bronze, 74 kg, Mumbai Shahar Powerlifting", "2023-24", "Powerlifting", "Abdullah Shaikh"),
      win("Runner-up, TSEC and SPIT marathons", "2023-24", "Athletics", "Akanksha Singh"),
      win("Runners-up, Fury 2023, NMIMS", "2022-23", "Football", "RGIT team"),
      win("1st, 2nd, 3rd, Impulse 2023 Marathon", "2022-23", "Athletics", "Vishal Naikwadi, Nishant Gurav, Saif Hashmi"),
      win("1st, women, Impulse 2023 Marathon", "2022-23", "Athletics", "Akanksha Singh"),
    ],
    gallery: [],
  },
  team: {
    title: "Committee 2026-27", intro: "Faculty, core committee, heads and members for 2026-27.", year: "2026-2027",
    levels: [
      { name: "Faculty", layout: "cards", roles: [role("Sports Convener", m("Prof. Deepak Gaikar"))] },
      { name: "Core Committee", layout: "cards", roles: [
        role("General Sports Secretary", m("Shubham Mishra", "B.E. COMPS")),
        role("Joint General Sports Secretary", m("Prem Pashte", "B.E. COMPS")),
        role("Sports Secretary", m("Prapti Nagavkar", "B.E. EXTC"), m("Pranjal Bandkar", "B.E. MECH"), m("Harsh Sharma", "B.E. AI&DS"), m("Mihir Hambir", "B.E. EXTC")),
        role("Joint Sports Secretary", m("Pranjal Tiwari", "T.E. EXTC"), m("Sumit Chavan", "T.E. EXTC"), m("Tejas Naik", "T.E. MECH"), m("Ritesh Patil", "T.E. IT"), m("Parth Pimple", "T.E. COMPS")),
      ] },
      { name: "Heads", layout: "cards", roles: [
        role("Web Master Head", m("Parth Mahadik", "T.E. COMPS")),
        role("Social Media Head", m("Lokesh Khairnar", "S.E. EXTC"), m("Aadi Adlikar", "S.E. EXTC")),
        role("Photography Head", m("Sajjan Madane", "B.E. COMPS"), m("Simran Sardar", "T.E. EXTC")),
      ] },
      { name: "Secretaries", layout: "cards", roles: [
        role("Digital Creative", m("Shubhra Save", "T.E. EXTC")),
        role("Marketing", m("Sugam Sawant", "B.E. COMPS"), m("Utkarsh Yadav", "B.E. COMPS")),
        role("Technical", m("Rajashekhar Maduri", "B.E. COMPS"), m("Aryan Ajgavkar", "T.E. EXTC")),
        role("Publicity", m("Shreyas Sonar", "B.E. COMPS")),
        role("Production", m("Arunav Kutar", "T.E. COMPS")),
        role("Documentation", m("Rupesh Yadav", "B.E. COMPS"), m("Vinit Jadhav", "B.E. COMPS")),
      ] },
      { name: "Joint Secretaries", layout: "cards", roles: [
        role("Digital Creative", m("Varad Raval", "S.E. EXTC"), m("Suyash Bhure", "S.E. COMPS")),
        role("Marketing", m("Tanishq Suryavanshi", "S.E. AIDS"), m("Himanshu Shere", "S.E. EXTC")),
        role("Publicity", m("Ayushi Yadav", "T.E. COMPS"), m("Sakshi Lokhane", "S.E. COMPS"), m("Jigar Dav", "T.E. COMPS")),
        role("Technical", m("Devki Surve", "T.E. EXTC"), m("Aditya Pawar", "T.E. IT")),
      ] },
      { name: "Sports Event Heads", layout: "compact", roles: [
        role("Box Cricket", m("Prem Pashte", "B.E. COMPS"), m("Yash Chavan", "B.E. COMPS")),
        role("Box Cricket (Girls)", m("Pranjal Tiwari", "T.E. EXTC")),
        role("Cricket (Tennis)", m("Khan Kaif", "B.E. EXTC")),
        role("Cricket (Leather)", m("Viraj Tambe", "B.E. MECH")),
        role("Football", m("Saalim Khan", "B.E. EXTC"), m("Aditya Palan", "T.E. IT")),
        role("Kabaddi", m("Roshan Patil", "T.E. EXTC"), m("Sumit Chavan", "T.E. EXTC")),
        role("Volleyball", m("Mihir Hambir", "B.E. EXTC"), m("Hrishkesh Rane", "S.E. AIDS")),
        role("Basketball", m("Aman Sharma", "T.E. COMPS")),
        role("Throwball (Girls)", m("Pranjal Tiwari", "T.E. EXTC")),
        role("Badminton (Boys)", m("Kshitij Shetty", "T.E. COMPS")),
        role("Badminton (Girls)", m("Palak Rakesh Jain", "S.E. IT")),
        role("Chess (Boys)", m("Tanish Bhoir", "T.E. IT"), m("Tanish Dhongade", "T.E. AIDS"), m("Uday Bhangare", "T.E. IT")),
        role("Chess (Girls)", m("Gauri Redkar", "B.E. MECH")),
        role("Chess Member", m("Shreyash Dolare", "S.E. EXTC")),
        role("Carrom (Boys)", m("Parth Modak", "B.E. COMPS"), m("Harsh Sonawane", "B.E. MECH")),
        role("Carrom (Girls)", m("Kripa Mangela", "S.E. EXTC")),
        role("Table Tennis", m("Ameya Sawant", "B.E. IT"), m("Sarvesh Jadhav", "T.E. COMPS")),
        role("BGMI", m("Anjner Gaonkar", "T.E. COMPS")),
        role("Athletics", m("Prisha Kadam", "S.E. IT"), m("Shubhra Save", "T.E. EXTC")),
        role("Free Fire", m("Ayush Khetle", "T.E. EXTC"), m("Soham Mahadeshwar", "T.E. EXTC")),
      ] },
      { name: "First Year Members", layout: "compact", roles: [{ title: "Members", members: firstYears }] },
    ],
  },
  contact: {
    title: "Contact us", intro: "Questions about trials, events or volunteering? Send us a message or use the details below.",
    address: "Andheri (West), Mumbai", email: "[committee email]", phone: "[committee phone]", instagram: "[@instagram_handle]",
    gymkhana: "[Gymkhana room number and floor]", mapQuery: "Rajiv Gandhi Institute of Technology Andheri West Mumbai",
  },
};
