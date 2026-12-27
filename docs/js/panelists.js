// ============================================================
//  PANELISTS
//  Shown in this order within each group. Add, remove or reorder here.
//
//  group  : "main"  -> Main panelists who take part regularly
//           "guest" -> Guest panelists who join for specific slots//
//  name   : as it should appear on the card
//  style  : art or affiliation (shown under the name)
//  role   : one line about them
//  photo  : portrait path relative to docs/. Leave "" to show
//           initials instead.
//  url    : the member's website. Leave "" until you have one and
//           the card shows the name without a link.
//  events : convention tags, e.g. "SDCC 2024", "LACC 2025"
// ============================================================
const PANELIST_GROUPS = [
  { key: "main", title: "Main Panelists" },
  { key: "guest", title: "Guest Panelists" }
];

const PANELISTS = [
  // ----- Main panelists -----
  {
    name: "Arlene Pinpin Stevens",
    group: "main",
    style: "Pekiti Tirsia Kali",
    role: "Tuhon, U.S. Navy veteran, author of Visualizing Flow and Mapping Pekiti Tirsia Kali.",
    photo: "img/panelists/arlene-pinpin-stevens.jpg",
    url: "https://www.trainpekiti.com",
    events: ["SDCC 2024", "SDCC 2025"]
  },
  {
    name: "Ron Balicki",
    group: "main",
    style: "Martial Arts Research Systems",
    role: "Instructor under Dan Inosanto, actor and fight choreographer.",
    photo: "img/panelists/ron-balicki.jpg",
    url: "https://marsonline.ronbalicki.com/",
    events: ["SDCC 2024", "SDCC 2025"]
  },
  {
    name: "Alvin Catacutan",
    group: "main",
    style: "Pamana Kali",
    role: "Instructor and panelist.",
    photo: "img/panelists/alvin-catacutan.jpg",
    url: "https://www.pamanakali.com/",
    events: ["SDCC 2024", "SDCC 2025"]
  },
  {
    name: "Sachi Villareal",
    group: "main",
    style: "Lightning Scientific Arnis",
    role: "Instructor and panelist.",
    photo: "img/panelists/sachi-villareal.jpg",
    url: "",
    events: ["SDCC 2024"]
  },
  {
    name: "Alex Ercia",
    group: "main",
    style: "Kalis Ilustrisimo Repeticion Orihinal",
    role: "Instructor and panelist.",
    photo: "img/panelists/alex-ercia.jpg",
    url: "",
    events: ["SDCC 2025"]
  },
  {
    name: "Steven Barnes",
    group: "main",
    style: "Martial artist and author",
    role: "New York Times best-selling author and screenwriter.",
    photo: "img/panelists/steven-barnes.jpg",
    url: "https://www.steven-barnes.com",
    events: ["SDCC 2024"]
  },
  // ----- Guest panelists -----
  {
    name: "Aiodhan M. Cochrane",
    group: "guest",
    style: "Kalis Ilustrisimo, De Campo 1-2-3, Lameco",
    role: "Instructor and panelist.",
    photo: "img/panelists/aiodhan-cochrane.jpg",
    url: "",
    events: ["SDCC 2024"]
  },
  {
    name: "Clarrel Pope",
    group: "guest",
    style: "Stunts and fight coordination",
    role: "Hollywood stuntman and fight coordinator.",
    photo: "img/panelists/clarrel-pope.jpg",
    url: "https://www.imdb.com/name/nm4870123",
    events: ["SDCC 2025"]
  },
  {
    name: "Nelita Villezon",
    group: "guest",
    style: "Martial arts trainer and fitness coach",
    role: "Known online as Nelita V and \"Sensei Bae.\" Martial arts trainer, fitness coach, model and actress raised in Los Angeles.",
    photo: "img/panelists/nelita-villezon.jpg",
    url: "https://www.imdb.com/name/nm11656779/",
    events: ["LACC 2025"]
  }
];
