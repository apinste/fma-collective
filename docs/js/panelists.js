// ============================================================
//  PANELISTS
//  Add, remove or edit panelists here. Each entry renders as a
//  card in the Panelists section.
//
//  group: "host"  -> Host & lead organizer (shown first)
//         "main"  -> Main panelists who take part regularly
//         "guest" -> Guest panelists who join for specific slots
//
//  url: the member's website. Leave it "" until you have one and
//  the card shows the name without a link.
// ============================================================
const PANELIST_GROUPS = [
  {
    key: "host",
    title: "Host & Lead Organizer",
    blurb: "Runs the show, books the slots and brought Filipino Martial Arts to the Comic-Con stage."
  },
  {
    key: "main",
    title: "Main Panelists",
    blurb: "The core roster. These instructors and authors take part in every panel."
  },
  {
    key: "guest",
    title: "Guest Panelists",
    blurb: "Specialists who join us for specific panels and bring extra depth in their arts."
  }
];

const PANELISTS = [
  // ----- Host -----
  {
    name: "Julius V. Francisco",
    style: "Host and lead organizer",
    role: "Organizes and promotes the FMA panels and hosts every session. Took the panel to several conventions before its 2024 San Diego Comic-Con debut.",
    url: "",
    group: "host",
    years: [2024, 2025]
  },

  // ----- Main panelists -----
  {
    name: "Arlene Pinpin Stevens",
    style: "Pekiti Tirsia Kali",
    role: "Tuhon, U.S. Navy veteran, author of Visualizing Flow and Mapping Pekiti Tirsia Kali.",
    url: "https://www.trainpekiti.com",
    group: "main",
    years: [2024, 2025]
  },
  {
    name: "Sachi Villareal",
    style: "Lightning Scientific Arnis",
    role: "Instructor and panelist.",
    url: "",
    group: "main",
    years: [2024]
  },
  {
    name: "Alex Ercia",
    style: "Kalis Ilustrisimo Repeticion Orihinal",
    role: "Instructor and panelist.",
    url: "",
    group: "main",
    years: [2025]
  },
  {
    name: "Steven Barnes",
    style: "Martial artist and author",
    role: "New York Times best-selling author and screenwriter.",
    url: "https://www.steven-barnes.com",
    group: "main",
    years: [2024]
  },
  {
    name: "Ron Balicki",
    style: "Martial Arts Research Systems",
    role: "Instructor under Dan Inosanto, actor and fight choreographer.",
    url: "https://marsonline.ronbalicki.com/",
    group: "main",
    years: [2024, 2025]
  },
  {
    name: "Alvin Catacutan",
    style: "Pamana Kali",
    role: "Instructor and panelist.",
    url: "https://www.pamanakali.com/",
    group: "main",
    years: [2024, 2025]
  },

  // ----- Guest panelists -----
  {
    name: "Aiodhan M. Cochrane",
    style: "Kalis Ilustrisimo, De Campo 1-2-3, Lameco",
    role: "Instructor and panelist.",
    url: "",
    group: "guest",
    years: [2024]
  },
  {
    name: "Clarrel Pope",
    style: "Stunts and fight coordination",
    role: "Hollywood stuntman and fight coordinator.",
    url: "https://www.imdb.com/name/nm4870123",
    group: "guest",
    years: [2025]
  }
];
