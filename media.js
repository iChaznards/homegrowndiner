// ============================================================
//  HAYBALE ADVENTURES WEBSITE: the only file you need to edit
// ============================================================
//
//  New screenshot?  Drop the picture in the images/ folder,
//                   put a copy 384 px wide in images/thumbs/,
//                   then add a line to "pictures" below.
//                   The first picture shows first.
//
//  Trailer ready?   Upload it to YouTube, copy the code after
//                   "v=" in its link (for example dQw4w9WgXcQ)
//                   and paste it into "youtube" below. The
//                   Trailer part and its menu link show up
//                   by themselves (add the link back to
//                   privacy.html's menu too).
//
//  Roadmap moved?   Change "state" to "done", "now", "next"
//                   or "later".
// ============================================================

window.SITE = {
  updated: "December 2026",

  trailers: [
    { title: "Announcement trailer", youtube: "" }
  ],

  pictures: [
    { file: "barn-and-friends.jpg", caption: "Welcome to the farm" },
    { file: "full-house.jpg",       caption: "A full house" },
    { file: "table-for-four.jpg",   caption: "Table for four" },
    { file: "farmhouse-path.jpg",   caption: "Home sweet farmhouse" },
    { file: "lunch-rush.jpg",       caption: "Lunch rush" },
    { file: "farm-truck.jpg",       caption: "The farm truck" },
    { file: "front-porch.jpg",      caption: "Front porch" },
    { file: "horse-and-cart.jpg",   caption: "Horse and cart" },
    { file: "golden-hour.jpg",      caption: "Golden hour" },
    { file: "into-town.jpg",        caption: "A trip into town" },
    { file: "evening-drive.jpg",    caption: "Evening on the farm" },
    { file: "winter-farm.jpg",      caption: "Snow season" }
  ],

  roadmap: [
    { stage: "Seeds planted", line: "The world takes root",       state: "done" },
    { stage: "Sprouting",     line: "The diner opens its doors",  state: "now" },
    { stage: "In bloom",      line: "More to grow, more to share", state: "next" },
    { stage: "Harvest",       line: "Open to everyone",           state: "later" }
  ]
};
