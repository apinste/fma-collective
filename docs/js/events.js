// ============================================================
//  EVENTS (upcoming) and RECAPS (past)
//
//  EVENTS: panels that have not happened yet. Soonest first.
//    title, venue, date, description, url (tickets / schedule)
//
//  RECAPS: panels that already happened. Newest first.
//    title, venue, date
//    summary   -> a short write-up of what the panel covered
//    panelists -> names in the order they sat on the panel
//    video     -> a YouTube link (watch, youtu.be or shorts URL);
//                 leave "" until the video is up
//    links     -> extra links such as photos or a recap article
//
//  When a panel is over, move it from EVENTS to RECAPS and add
//  the summary and video.
// ============================================================
const EVENTS = [
  {
    title: "Filipino Martial Arts Panel",
    venue: "San Diego Comic-Con 2026",
    date: "Date and room TBA",
    description: "We're planning our return to San Diego. Check back for the panel slot and this year's lineup.",
    url: ""
  }
];

const RECAPS = [
  {
    title: "Camera, Culture, and Combat: Filipino Martial Arts in Comics, Film and Television",
    venue: "San Diego Comic-Con",
    date: "July 2025",
    summary: "Our second year on the SDCC stage. The panel picked up where 2024 left off, pairing master instructors with working stunt professionals to show how Kali, Arnis and Eskrima techniques get translated for the camera, and what gets lost or kept when a traditional art becomes a fight scene.",
    panelists: ["Julius V. Francisco (host)", "Ron Balicki", "Arlene Pinpin Stevens", "Alvin Catacutan", "Clarrel Pope", "Alex Ercia"],
    video: "",
    links: [
      { label: "Photos on Train Pekiti", url: "https://www.trainpekiti.com/fma-at-comic-cons" }
    ]
  },
  {
    title: "Camera, Culture, and Combat: Unveiling the Filipino Martial Arts Legacy in Comics, Film and Television",
    venue: "San Diego Comic-Con",
    date: "July 2024",
    summary: "The first-ever Filipino Martial Arts panel at San Diego Comic-Con. Instructors from several FMA lineages joined a best-selling author to trace the arts from the Philippines into Hollywood choreography, comic book pages and video games, and to talk about why the culture behind the techniques matters as much as the techniques themselves.",
    panelists: ["Julius V. Francisco (host)", "Arlene Pinpin Stevens", "Alvin Catacutan", "Aiodhan M. Cochrane", "Ron Balicki", "Steven Barnes", "Sachi Villareal"],
    video: "",
    links: [
      { label: "Photos on Train Pekiti", url: "https://www.trainpekiti.com/fma-at-comic-cons" }
    ]
  }
];
