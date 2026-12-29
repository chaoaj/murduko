// Made by tools/build-levels.js from tools/floorplans.js. Do not edit by hand.
const LEVELS = [
 {
  "id": 1,
  "building": "Shenandoah Hall",
  "scene": "Third Floor",
  "kind": "Residence hall",
  "difficulty": "Very easy",
  "story": "It is 2 a.m. in Shenandoah Hall. The laundry is done, the common room is quiet, and Vera has missed her study group.",
  "size": 5,
  "rooms": [
   { "id": "A", "name": "Room 301", "floor": "wood", "prep": "in" },
   { "id": "B", "name": "Study Lounge", "floor": "lilac" },
   { "id": "C", "name": "Common Room", "floor": "tile" },
   { "id": "D", "name": "Room 302", "floor": "mint", "prep": "in" }
  ],
  "map": [
   "AABBB",
   "AABBB",
   "AACCC",
   "DDCCC",
   "DDCCC"
  ],
  "empty": [],
  "objects": [
   { "t": "bed", "r": 0, "c": 0, "h": 2, "w": 1 },
   { "t": "desk", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "dresser", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "bed", "r": 4, "c": 0, "h": 1, "w": 2 },
   { "t": "chair", "r": 0, "c": 2, "h": 1, "w": 1 },
   { "t": "table", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 4, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 1, "c": 4, "h": 1, "w": 1 },
   { "t": "carpet", "r": 3, "c": 2, "h": 2, "w": 2 },
   { "t": "sofa", "r": 2, "c": 3, "h": 1, "w": 2 },
   { "t": "plant", "r": 4, "c": 4, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Anthony",
    "clues": [
     { "k": "on", "t": "chair" }
    ]
   },
   {
    "name": "Dorothy",
    "clues": [
     { "k": "room", "room": "C" },
     { "k": "col", "n": 2 }
    ]
   },
   {
    "name": "James",
    "clues": [
     { "k": "room", "room": "D" }
    ]
   },
   {
    "name": "Samuel",
    "clues": [
     { "k": "beside", "t": "dresser" },
     { "k": "on", "t": "bed" }
    ]
   }
  ],
  "victim": "Vera",
  "par": { "tier": 1, "score": 0 }
 },
 {
  "id": 2,
  "building": "King Hall",
  "scene": "Computer Science Wing",
  "kind": "Academic building",
  "difficulty": "Very easy",
  "story": "The night before the final project is due, every workstation in King Hall is busy. Victor never got to click Submit.",
  "size": 6,
  "rooms": [
   { "id": "A", "name": "Computer Lab", "floor": "sky" },
   { "id": "B", "name": "Classroom", "floor": "wood" },
   { "id": "C", "name": "Faculty Office", "floor": "lilac" },
   { "id": "D", "name": "Hallway", "floor": "tile" }
  ],
  "map": [
   "AAABBB",
   "AAABBB",
   "AAABBB",
   "DDDDDD",
   "CCCDDD",
   "CCCDDD"
  ],
  "empty": [],
  "objects": [
   { "t": "workstation", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "workstation", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "workstation", "r": 0, "c": 2, "h": 1, "w": 1 },
   { "t": "printer", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "workstation", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "plant", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "desk", "r": 0, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "plant", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "bench", "r": 3, "c": 3, "h": 1, "w": 1 },
   { "t": "vending", "r": 4, "c": 5, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 4, "c": 0, "h": 1, "w": 1 },
   { "t": "desk", "r": 5, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 1, "h": 1, "w": 1 },
   { "t": "carpet", "r": 5, "c": 2, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Charles",
    "clues": [
     { "k": "on", "t": "chair" },
     { "k": "beside", "t": "desk" }
    ]
   },
   {
    "name": "Dorothy",
    "clues": [
     { "k": "row", "n": 5 },
     { "k": "room", "room": "D" }
    ]
   },
   {
    "name": "Julian",
    "clues": [
     { "k": "on", "t": "workstation" }
    ]
   },
   {
    "name": "Linda",
    "clues": [
     { "k": "room", "room": "B" },
     { "k": "beside", "t": "plant" }
    ]
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "beside", "t": "vending" }
    ]
   }
  ],
  "victim": "Victor",
  "par": { "tier": 2, "score": 2 }
 },
 {
  "id": 3,
  "building": "Carrier Library",
  "scene": "Main Floor",
  "kind": "Library",
  "difficulty": "Easy",
  "story": "A hush falls over Carrier Library, and then a much longer hush. Violet was found just before closing.",
  "size": 6,
  "rooms": [
   { "id": "A", "name": "Stacks", "floor": "wood" },
   { "id": "B", "name": "Reading Room", "floor": "rose" },
   { "id": "C", "name": "Study Room", "floor": "mint" },
   { "id": "D", "name": "Lobby", "floor": "tile" }
  ],
  "map": [
   "AABBBB",
   "AABBBB",
   "AABBBB",
   "AACCDD",
   "AACCDD",
   "DDDDDD"
  ],
  "empty": [],
  "objects": [
   { "t": "bookshelf", "r": 0, "c": 1, "h": 2, "w": 1 },
   { "t": "bookshelf", "r": 3, "c": 0, "h": 2, "w": 1 },
   { "t": "chair", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "table", "r": 1, "c": 3, "h": 1, "w": 2 },
   { "t": "chair", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 4, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "carpet", "r": 1, "c": 2, "h": 2, "w": 1 },
   { "t": "table", "r": 3, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 3, "h": 1, "w": 1 },
   { "t": "workstation", "r": 3, "c": 4, "h": 1, "w": 1 },
   { "t": "workstation", "r": 3, "c": 5, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 4, "c": 5, "h": 1, "w": 1 },
   { "t": "plant", "r": 5, "c": 0, "h": 1, "w": 1 },
   { "t": "carpet", "r": 5, "c": 2, "h": 1, "w": 2 }
  ],
  "people": [
   {
    "name": "Anthony",
    "clues": [
     { "k": "beside", "t": "bookshelf" },
     { "k": "row", "n": 4 }
    ]
   },
   {
    "name": "Edith",
    "clues": [
     { "k": "corner" },
     { "k": "on", "t": "carpet" }
    ]
   },
   {
    "name": "Julian",
    "clues": [
     { "k": "room", "room": "A" }
    ]
   },
   {
    "name": "Martha",
    "clues": [
     { "k": "room", "room": "B" },
     { "k": "cols", "p": "Ronald", "d": -1 }
    ]
   },
   {
    "name": "Ronald",
    "clues": [
     { "k": "beside", "t": "sculpture" }
    ]
   }
  ],
  "victim": "Violet",
  "par": { "tier": 3, "score": 5 }
 },
 {
  "id": 4,
  "building": "D-Hall",
  "scene": "Dinner Rush",
  "kind": "Dining hall",
  "difficulty": "Easy",
  "story": "Dinner at D-Hall is all you care to eat. Vince did not make it back for seconds.",
  "size": 6,
  "rooms": [
   { "id": "A", "name": "Dining Room", "floor": "wood" },
   { "id": "B", "name": "Serving Line", "floor": "tile", "prep": "at the" },
   { "id": "C", "name": "Kitchen", "floor": "sky" },
   { "id": "D", "name": "Entrance", "floor": "concrete", "prep": "at the" }
  ],
  "map": [
   "AAAABB",
   "AAAABB",
   "AAAABB",
   "AAAABB",
   "CCCCDD",
   "CCCCDD"
  ],
  "empty": [],
  "objects": [
   { "t": "chair", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "table", "r": 1, "c": 1, "h": 1, "w": 2 },
   { "t": "chair", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "plant", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "table", "r": 3, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 2, "h": 1, "w": 1 },
   { "t": "counter", "r": 0, "c": 5, "h": 3, "w": 1 },
   { "t": "stove", "r": 4, "c": 0, "h": 1, "w": 2 },
   { "t": "fridge", "r": 4, "c": 3, "h": 1, "w": 1 },
   { "t": "table", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "turnstile", "r": 4, "c": 4, "h": 1, "w": 1 },
   { "t": "register", "r": 4, "c": 5, "h": 1, "w": 1 },
   { "t": "plant", "r": 5, "c": 5, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "George",
    "clues": [
     { "k": "room", "room": "C" }
    ]
   },
   {
    "name": "Helen",
    "clues": [
     { "k": "row", "n": 1 },
     { "k": "room", "room": "A" }
    ]
   },
   {
    "name": "James",
    "clues": [
     { "k": "on", "t": "chair" }
    ]
   },
   {
    "name": "Nellie",
    "clues": [
     { "k": "cols", "p": "George", "d": 3 },
     { "k": "corner" }
    ]
   },
   {
    "name": "Walter",
    "clues": [
     { "k": "beside", "t": "fridge" }
    ]
   }
  ],
  "victim": "Vince",
  "par": { "tier": 3, "score": 11 }
 },
 {
  "id": 5,
  "building": "UREC",
  "scene": "Closing Time",
  "kind": "Recreation center",
  "difficulty": "Easy",
  "story": "The last whistle has blown at UREC. Six people were still working out, and Vanessa was not working out at all.",
  "size": 7,
  "rooms": [
   { "id": "A", "name": "Weight Room", "floor": "concrete" },
   { "id": "B", "name": "Pool Deck", "floor": "sky", "prep": "on the" },
   { "id": "C", "name": "Court", "floor": "court", "prep": "on the" },
   { "id": "D", "name": "Locker Room", "floor": "lilac" },
   { "id": "E", "name": "Lobby", "floor": "tile" }
  ],
  "map": [
   "AAABBBB",
   "AAABBBB",
   "AAABBBB",
   "EEECCCC",
   "EEECCCC",
   "DDDCCCC",
   "DDDCCCC"
  ],
  "empty": [],
  "objects": [
   { "t": "weights", "r": 0, "c": 0, "h": 1, "w": 2 },
   { "t": "bench", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "treadmill", "r": 1, "c": 2, "h": 1, "w": 1 },
   { "t": "treadmill", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "pool", "r": 0, "c": 4, "h": 2, "w": 2 },
   { "t": "bench", "r": 2, "c": 4, "h": 1, "w": 2 },
   { "t": "plant", "r": 2, "c": 6, "h": 1, "w": 1 },
   { "t": "turnstile", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "turnstile", "r": 4, "c": 0, "h": 1, "w": 1 },
   { "t": "plant", "r": 4, "c": 2, "h": 1, "w": 1 },
   { "t": "hoop", "r": 3, "c": 5, "h": 1, "w": 1 },
   { "t": "hoop", "r": 6, "c": 5, "h": 1, "w": 1 },
   { "t": "bleachers", "r": 4, "c": 3, "h": 2, "w": 1 },
   { "t": "lockers", "r": 5, "c": 0, "h": 2, "w": 1 },
   { "t": "bench", "r": 6, "c": 1, "h": 1, "w": 2 }
  ],
  "people": [
   {
    "name": "Alexander",
    "clues": [
     { "k": "beside", "t": "hoop" },
     { "k": "rows", "p": "Katherine", "d": 3 }
    ]
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "room", "room": "C" },
     { "k": "cols", "p": "Alexander", "d": 1 }
    ]
   },
   {
    "name": "Julian",
    "clues": [
     { "k": "beside", "t": "treadmill" }
    ]
   },
   {
    "name": "Katherine",
    "clues": [
     { "k": "on", "t": "pool" }
    ]
   },
   {
    "name": "Otto",
    "clues": [
     { "k": "on", "t": "bench" },
     { "k": "corner" }
    ]
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "room", "room": "E" }
    ]
   }
  ],
  "victim": "Vanessa",
  "par": { "tier": 3, "score": 14 }
 },
 {
  "id": 6,
  "building": "Planetarium at Miller Hall",
  "scene": "Star Show",
  "kind": "Academic building",
  "difficulty": "Medium",
  "story": "The lights go down in the planetarium and the stars come out. When the lights come up, Vivian does not.",
  "size": 7,
  "rooms": [
   { "id": "A", "name": "Star Theater", "floor": "night" },
   { "id": "B", "name": "Control Booth", "floor": "rose" },
   { "id": "C", "name": "Telescope Storage", "floor": "concrete" },
   { "id": "D", "name": "Lobby", "floor": "tile" },
   { "id": "E", "name": "Astronomy Lab", "floor": "mint" }
  ],
  "map": [
   "AAAAABB",
   "AAAAABB",
   "AAAAABB",
   "AAAAACC",
   "DDDDDCC",
   "DDDEEEE",
   "DDDEEEE"
  ],
  "empty": [],
  "objects": [
   { "t": "seat", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "seat", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "seat", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "projector", "r": 1, "c": 2, "h": 1, "w": 1 },
   { "t": "seat", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "seat", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "seat", "r": 3, "c": 3, "h": 1, "w": 1 },
   { "t": "seat", "r": 3, "c": 4, "h": 1, "w": 1 },
   { "t": "desk", "r": 0, "c": 6, "h": 1, "w": 1 },
   { "t": "workstation", "r": 1, "c": 5, "h": 1, "w": 1 },
   { "t": "workstation", "r": 2, "c": 6, "h": 1, "w": 1 },
   { "t": "telescope", "r": 3, "c": 6, "h": 1, "w": 1 },
   { "t": "telescope", "r": 4, "c": 5, "h": 1, "w": 1 },
   { "t": "plant", "r": 4, "c": 0, "h": 1, "w": 1 },
   { "t": "carpet", "r": 4, "c": 2, "h": 1, "w": 2 },
   { "t": "bench", "r": 5, "c": 1, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "labtable", "r": 5, "c": 4, "h": 1, "w": 2 },
   { "t": "workstation", "r": 6, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 4, "h": 1, "w": 1 },
   { "t": "plant", "r": 6, "c": 3, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Anthony",
    "clues": [
     { "k": "same", "p": "Joanne" },
     { "k": "cols", "p": "Dorothy", "d": -2 }
    ]
   },
   {
    "name": "Clyde",
    "clues": [
     { "k": "room", "room": "E" }
    ]
   },
   {
    "name": "Dorothy",
    "clues": [
     { "k": "beside", "t": "projector" }
    ]
   },
   {
    "name": "Joanne",
    "clues": [
     { "k": "on", "t": "carpet" }
    ]
   },
   {
    "name": "Russell",
    "clues": [
     { "k": "beside", "t": "seat" },
     { "k": "corner" }
    ]
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "room", "room": "B" },
     { "k": "beside", "t": "workstation" }
    ]
   }
  ],
  "victim": "Vivian",
  "par": { "tier": 3, "score": 21 }
 },
 {
  "id": 7,
  "building": "The Union",
  "scene": "Late Night",
  "kind": "Student center",
  "difficulty": "Medium",
  "story": "The Union is open late, the campus store is having a sale, and somebody has broken more than the bank shot in the game room. Poor Vernon.",
  "size": 7,
  "rooms": [
   { "id": "A", "name": "Lounge", "floor": "lilac" },
   { "id": "B", "name": "Campus Store", "floor": "wood" },
   { "id": "C", "name": "Meeting Room", "floor": "rose" },
   { "id": "D", "name": "Atrium", "floor": "tile" },
   { "id": "E", "name": "Game Room", "floor": "mint" }
  ],
  "map": [
   "AAAABBB",
   "AAAABBB",
   "AAAABBB",
   "DDDDCCC",
   "DDDDCCC",
   "DDDDEEE",
   "DDDDEEE"
  ],
  "empty": [],
  "objects": [
   { "t": "sofa", "r": 0, "c": 0, "h": 1, "w": 2 },
   { "t": "plant", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "carpet", "r": 1, "c": 1, "h": 2, "w": 2 },
   { "t": "chair", "r": 2, "c": 3, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 0, "c": 4, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 0, "c": 6, "h": 2, "w": 1 },
   { "t": "register", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "table", "r": 3, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 5, "h": 1, "w": 1 },
   { "t": "plant", "r": 4, "c": 6, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 4, "c": 1, "h": 1, "w": 1 },
   { "t": "bench", "r": 3, "c": 2, "h": 1, "w": 2 },
   { "t": "plant", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 2, "h": 1, "w": 1 },
   { "t": "table", "r": 6, "c": 3, "h": 1, "w": 1 },
   { "t": "arcade", "r": 5, "c": 6, "h": 1, "w": 1 },
   { "t": "pooltable", "r": 6, "c": 5, "h": 1, "w": 2 },
   { "t": "chair", "r": 5, "c": 4, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Edith",
    "clues": [
     { "k": "east", "p": "Sheary" },
     { "k": "on", "t": "chair" }
    ]
   },
   {
    "name": "James",
    "clues": [
     { "k": "room", "room": "C" }
    ]
   },
   {
    "name": "Linwood",
    "clues": [
     { "k": "beside", "t": "bookshelf" }
    ]
   },
   {
    "name": "Margaret",
    "clues": [
     { "k": "cols", "p": "Paul", "d": 3 },
     { "k": "bare" }
    ]
   },
   {
    "name": "Paul",
    "clues": [
     { "k": "room", "room": "D" },
     { "k": "rows", "p": "Sheary", "d": -2 }
    ]
   },
   {
    "name": "Sheary",
    "clues": [
     { "k": "beside", "t": "table" }
    ]
   }
  ],
  "victim": "Vernon",
  "par": { "tier": 4, "score": 27 }
 },
 {
  "id": 8,
  "building": "Edith J. Carrier Arboretum",
  "scene": "Garden Party",
  "kind": "Outdoors",
  "difficulty": "Medium",
  "story": "Spring at the arboretum: the pond is still, the trilliums are up, and Valerie has been found among the greenery.",
  "size": 8,
  "rooms": [
   { "id": "A", "name": "Pond Garden", "floor": "mint" },
   { "id": "B", "name": "Oak Forest", "floor": "grass" },
   { "id": "C", "name": "Picnic Lawn", "floor": "path", "prep": "on the" },
   { "id": "D", "name": "Education Center", "floor": "wood" },
   { "id": "E", "name": "Wildflower Trail", "floor": "rose", "prep": "on the" }
  ],
  "map": [
   "AAAABBBB",
   "AAAABBBB",
   "AAAABBBB",
   "EEEEEBBB",
   "EEEEECCC",
   "DDDEECCC",
   "DDDEECCC",
   "DDDEECCC"
  ],
  "empty": [],
  "objects": [
   { "t": "flowers", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "pond", "r": 0, "c": 1, "h": 2, "w": 2 },
   { "t": "bench", "r": 1, "c": 3, "h": 1, "w": 1 },
   { "t": "bridge", "r": 2, "c": 1, "h": 1, "w": 2 },
   { "t": "tree", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "bench", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "tree", "r": 1, "c": 7, "h": 1, "w": 1 },
   { "t": "flowers", "r": 2, "c": 4, "h": 1, "w": 1 },
   { "t": "tree", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "tree", "r": 3, "c": 6, "h": 1, "w": 1 },
   { "t": "flowers", "r": 3, "c": 1, "h": 1, "w": 2 },
   { "t": "bench", "r": 4, "c": 0, "h": 1, "w": 1 },
   { "t": "tree", "r": 4, "c": 3, "h": 1, "w": 1 },
   { "t": "bridge", "r": 5, "c": 3, "h": 1, "w": 1 },
   { "t": "flowers", "r": 7, "c": 4, "h": 1, "w": 1 },
   { "t": "bench", "r": 4, "c": 6, "h": 1, "w": 1 },
   { "t": "table", "r": 5, "c": 6, "h": 1, "w": 1 },
   { "t": "bench", "r": 6, "c": 6, "h": 1, "w": 1 },
   { "t": "tree", "r": 7, "c": 7, "h": 1, "w": 1 },
   { "t": "flowers", "r": 5, "c": 5, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 5, "c": 0, "h": 1, "w": 1 },
   { "t": "plant", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "desk", "r": 6, "c": 2, "h": 1, "w": 1 },
   { "t": "carpet", "r": 7, "c": 0, "h": 1, "w": 2 }
  ],
  "people": [
   {
    "name": "Agness",
    "clues": [
     { "k": "rows", "p": "George", "d": 5 }
    ]
   },
   {
    "name": "Doris",
    "clues": [
     { "k": "alone" }
    ]
   },
   {
    "name": "Edith",
    "clues": [
     { "k": "room", "room": "E" }
    ]
   },
   {
    "name": "George",
    "clues": [
     { "k": "cols", "p": "Edith", "d": 3 }
    ]
   },
   {
    "name": "Julian",
    "clues": [
     { "k": "beside", "t": "table" }
    ]
   },
   {
    "name": "Ronald",
    "clues": [
     { "k": "on", "t": "carpet" }
    ]
   },
   {
    "name": "Wallace",
    "clues": [
     { "k": "beside", "t": "chair" }
    ]
   }
  ],
  "victim": "Valerie",
  "par": { "tier": 4, "score": 36 }
 },
 {
  "id": 9,
  "building": "Forbes Center for the Performing Arts",
  "scene": "Dress Rehearsal",
  "kind": "Theater",
  "difficulty": "Hard",
  "story": "Dress rehearsal at the Forbes Center was running perfectly until Vaughn missed his cue. Vaughn never misses a cue.",
  "size": 8,
  "rooms": [
   { "id": "A", "name": "Main Stage", "floor": "wood", "prep": "on the" },
   { "id": "B", "name": "Audience", "floor": "rose" },
   { "id": "C", "name": "Backstage", "floor": "concrete" },
   { "id": "D", "name": "Lobby", "floor": "tile" },
   { "id": "E", "name": "Rehearsal Room", "floor": "sky" },
   { "id": "F", "name": "Costume Shop", "floor": "lilac" }
  ],
  "map": [
   "CCAAAAEE",
   "CCAAAAEE",
   "CCAAAAEE",
   "CCBBBBEE",
   "BBBBBBDD",
   "BBBBBBDD",
   "FFFDDDDD",
   "FFFDDDDD"
  ],
  "empty": [],
  "objects": [
   { "t": "piano", "r": 0, "c": 2, "h": 1, "w": 2 },
   { "t": "spotlight", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "carpet", "r": 1, "c": 3, "h": 2, "w": 2 },
   { "t": "spotlight", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 1, "h": 1, "w": 1 },
   { "t": "costumes", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "seat", "r": 3, "c": 3, "h": 1, "w": 1 },
   { "t": "seat", "r": 3, "c": 4, "h": 1, "w": 1 },
   { "t": "seat", "r": 4, "c": 1, "h": 1, "w": 1 },
   { "t": "seat", "r": 4, "c": 2, "h": 1, "w": 1 },
   { "t": "seat", "r": 4, "c": 4, "h": 1, "w": 1 },
   { "t": "seat", "r": 5, "c": 0, "h": 1, "w": 1 },
   { "t": "seat", "r": 5, "c": 3, "h": 1, "w": 1 },
   { "t": "piano", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 7, "h": 1, "w": 1 },
   { "t": "carpet", "r": 2, "c": 6, "h": 1, "w": 1 },
   { "t": "plant", "r": 3, "c": 6, "h": 1, "w": 1 },
   { "t": "bench", "r": 4, "c": 7, "h": 1, "w": 1 },
   { "t": "register", "r": 5, "c": 6, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 6, "c": 4, "h": 1, "w": 1 },
   { "t": "carpet", "r": 6, "c": 6, "h": 1, "w": 2 },
   { "t": "plant", "r": 7, "c": 7, "h": 1, "w": 1 },
   { "t": "bench", "r": 7, "c": 3, "h": 1, "w": 1 },
   { "t": "costumes", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "table", "r": 7, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 1, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Bruce",
    "clues": [
     { "k": "same", "p": "James" }
    ]
   },
   {
    "name": "Dorothy",
    "clues": [
     { "k": "rows", "p": "Walter", "d": 2 },
     { "k": "beside", "t": "bench" }
    ]
   },
   {
    "name": "Helen",
    "clues": [
     { "k": "cols", "p": "Dorothy", "d": -4 }
    ]
   },
   {
    "name": "James",
    "clues": [
     { "k": "beside", "t": "spotlight" }
    ]
   },
   {
    "name": "Lois",
    "clues": [
     { "k": "cols", "p": "James", "d": -2 },
     { "k": "on", "t": "seat" }
    ]
   },
   {
    "name": "Nellie",
    "clues": [
     { "k": "beside", "t": "seat" }
    ]
   },
   {
    "name": "Walter",
    "clues": [
     { "k": "rows", "p": "Bruce", "d": 2 }
    ]
   }
  ],
  "victim": "Vaughn",
  "par": { "tier": 4, "score": 50 }
 },
 {
  "id": 10,
  "building": "Bridgeforth Stadium",
  "scene": "Game Day",
  "kind": "Stadium",
  "difficulty": "Hard",
  "story": "The streamers are flying at Bridgeforth Stadium, but Virgil will not be singing the fight song. The crowd saw nothing. The press box was empty.",
  "size": 9,
  "rooms": [
   { "id": "A", "name": "Field", "floor": "turf", "prep": "on the" },
   { "id": "B", "name": "North Stands", "floor": "concrete" },
   { "id": "C", "name": "Concessions", "floor": "court" },
   { "id": "D", "name": "Main Gate", "floor": "tile", "prep": "at the" },
   { "id": "E", "name": "Locker Room", "floor": "lilac" },
   { "id": "F", "name": "Press Box", "floor": "sky" },
   { "id": "G", "name": "Statue Plaza", "floor": "path" }
  ],
  "map": [
   "FFFBBBBBB",
   "FFFBBBBBB",
   "AAAAAAACC",
   "AAAAAAACC",
   "AAAAAAACC",
   "AAAAAAADD",
   "EEEEGGGDD",
   "EEEEGGGDD",
   "EEEEGGGDD"
  ],
  "empty": [
   "F"
  ],
  "objects": [
   { "t": "workstation", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "workstation", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "desk", "r": 1, "c": 2, "h": 1, "w": 1 },
   { "t": "bleachers", "r": 0, "c": 4, "h": 1, "w": 4 },
   { "t": "bench", "r": 1, "c": 5, "h": 1, "w": 1 },
   { "t": "cooler", "r": 1, "c": 7, "h": 1, "w": 1 },
   { "t": "goalpost", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "goalpost", "r": 3, "c": 6, "h": 1, "w": 1 },
   { "t": "bench", "r": 5, "c": 2, "h": 1, "w": 2 },
   { "t": "cooler", "r": 5, "c": 4, "h": 1, "w": 1 },
   { "t": "counter", "r": 2, "c": 8, "h": 2, "w": 1 },
   { "t": "table", "r": 4, "c": 7, "h": 1, "w": 1 },
   { "t": "turnstile", "r": 6, "c": 8, "h": 1, "w": 1 },
   { "t": "turnstile", "r": 7, "c": 8, "h": 1, "w": 1 },
   { "t": "turnstile", "r": 8, "c": 8, "h": 1, "w": 1 },
   { "t": "plant", "r": 5, "c": 7, "h": 1, "w": 1 },
   { "t": "plant", "r": 8, "c": 7, "h": 1, "w": 1 },
   { "t": "lockers", "r": 6, "c": 0, "h": 2, "w": 1 },
   { "t": "bench", "r": 7, "c": 2, "h": 1, "w": 1 },
   { "t": "lockers", "r": 6, "c": 3, "h": 1, "w": 1 },
   { "t": "carpet", "r": 8, "c": 1, "h": 1, "w": 2 },
   { "t": "plant", "r": 6, "c": 4, "h": 1, "w": 1 },
   { "t": "statue", "r": 7, "c": 5, "h": 1, "w": 1 },
   { "t": "bench", "r": 8, "c": 5, "h": 1, "w": 1 },
   { "t": "flowers", "r": 8, "c": 6, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Anthony",
    "clues": [
     { "k": "beside", "t": "table" }
    ]
   },
   {
    "name": "Conrad",
    "clues": [
     { "k": "beside", "t": "bleachers" }
    ]
   },
   {
    "name": "Dorothy",
    "clues": [
     { "k": "rows", "p": "James", "d": -3 }
    ]
   },
   {
    "name": "Emmert",
    "clues": [
     { "k": "rows", "p": "Dorothy", "d": 4 }
    ]
   },
   {
    "name": "James",
    "clues": [
     { "k": "beside", "t": "lockers" },
     { "k": "cols", "p": "Dorothy", "d": -3 }
    ]
   },
   {
    "name": "Mills",
    "clues": [
     { "k": "on", "t": "bleachers" }
    ]
   },
   {
    "name": "Robert",
    "clues": [
     { "k": "cols", "p": "Conrad", "d": 3 }
    ]
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "cols", "p": "Emmert", "d": -3 }
    ]
   }
  ],
  "victim": "Virgil",
  "par": { "tier": 5, "score": 58 }
 },
 {
  "id": 11,
  "building": "King Hall",
  "scene": "First Floor",
  "kind": "Academic building",
  "difficulty": "Easy",
  "story": "An 8 a.m. lecture in 136, and half the class is asleep. Verna is not asleep.",
  "size": 6,
  "rooms": [
   { "id": "A", "name": "Room 136", "floor": "wood", "prep": "in" },
   { "id": "B", "name": "Room 140", "floor": "lilac", "prep": "in" },
   { "id": "C", "name": "Room 148", "floor": "mint", "prep": "in" },
   { "id": "D", "name": "Hallway", "floor": "tile" }
  ],
  "map": [
   "AAAABB",
   "AAAABB",
   "AAAADD",
   "DDDDDD",
   "CCCDDD",
   "CCCDDD"
  ],
  "floor": [
   1,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "lectern", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 0, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 3, "h": 1, "w": 1 },
   { "t": "desk", "r": 0, "c": 4, "h": 1, "w": 1 },
   { "t": "workstation", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "plant", "r": 1, "c": 5, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 4, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 0, "h": 1, "w": 1 },
   { "t": "desk", "r": 5, "c": 1, "h": 1, "w": 1 },
   { "t": "bench", "r": 3, "c": 1, "h": 1, "w": 2 },
   { "t": "plant", "r": 3, "c": 5, "h": 1, "w": 1 },
   { "t": "vending", "r": 5, "c": 5, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Althea",
    "clues": [
     { "k": "room", "room": "B" }
    ]
   },
   {
    "name": "Charles",
    "clues": [
     { "k": "notroom", "room": "C" }
    ]
   },
   {
    "name": "Henry",
    "clues": [
     { "k": "corner" },
     { "k": "beside", "t": "whiteboard" }
    ]
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "on", "t": "bench" }
    ]
   },
   {
    "name": "Pearl",
    "clues": [
     { "k": "cols", "p": "Henry", "d": -1 },
     { "k": "rows", "p": "Charles", "d": 2 }
    ]
   }
  ],
  "victim": "Verna",
  "par": { "tier": 3, "score": 9 }
 },
 {
  "id": 12,
  "building": "King Hall",
  "scene": "Second Floor",
  "kind": "Academic building",
  "difficulty": "Easy",
  "story": "TA hours are running late in 248. The line is long, the code will not compile, and Vito will not be needing help after all.",
  "size": 7,
  "rooms": [
   { "id": "A", "name": "Room 248", "floor": "sky", "prep": "in" },
   { "id": "B", "name": "Room 250", "floor": "mint", "prep": "in" },
   { "id": "C", "name": "Room 236", "floor": "wood", "prep": "in" },
   { "id": "D", "name": "Room 246", "floor": "lilac", "prep": "in" },
   { "id": "E", "name": "Hallway", "floor": "tile" }
  ],
  "map": [
   "AAAABBB",
   "AAAABBB",
   "AAAABBB",
   "EEEEEEE",
   "CCCEDDD",
   "CCCEDDD",
   "CCCEDDD"
  ],
  "floor": [
   2,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "workstation", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "workstation", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "workstation", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "workstation", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "workstation", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 0, "c": 2, "h": 1, "w": 1 },
   { "t": "printer", "r": 2, "c": 3, "h": 1, "w": 1 },
   { "t": "workstation", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "workstation", "r": 0, "c": 6, "h": 1, "w": 1 },
   { "t": "lectern", "r": 1, "c": 4, "h": 1, "w": 1 },
   { "t": "server", "r": 2, "c": 6, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 4, "c": 1, "h": 1, "w": 1 },
   { "t": "plant", "r": 4, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "desk", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "desk", "r": 4, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 6, "h": 1, "w": 1 },
   { "t": "carpet", "r": 5, "c": 4, "h": 1, "w": 2 },
   { "t": "bookshelf", "r": 6, "c": 6, "h": 1, "w": 1 },
   { "t": "plant", "r": 6, "c": 4, "h": 1, "w": 1 },
   { "t": "bench", "r": 3, "c": 2, "h": 1, "w": 2 },
   { "t": "plant", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "vending", "r": 3, "c": 6, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Bernice",
    "clues": [
     { "k": "room", "room": "A" }
    ]
   },
   {
    "name": "Dorothy",
    "clues": [
     { "k": "on", "t": "carpet" }
    ]
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "cols", "p": "Dorothy", "d": -1 },
     { "k": "rows", "p": "Bernice", "d": 6 }
    ]
   },
   {
    "name": "John",
    "clues": [
     { "k": "room", "room": "B" }
    ]
   },
   {
    "name": "Linwood",
    "clues": [
     { "k": "notsame", "p": "Zane" },
     { "k": "corner" }
    ]
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "beside", "t": "whiteboard" }
    ]
   }
  ],
  "victim": "Vito",
  "par": { "tier": 3, "score": 13 }
 },
 {
  "id": 13,
  "building": "King Hall",
  "scene": "Third Floor",
  "kind": "Academic building",
  "difficulty": "Easy",
  "story": "All 32 machines in 336 are updating at once. In the dark between reboots, somebody finds Vicky.",
  "size": 7,
  "rooms": [
   { "id": "A", "name": "Room 336", "floor": "sky", "prep": "in" },
   { "id": "B", "name": "Room 343", "floor": "mint", "prep": "in" },
   { "id": "C", "name": "Room 348", "floor": "wood", "prep": "in" },
   { "id": "D", "name": "Room 337", "floor": "rose", "prep": "in" },
   { "id": "E", "name": "Hallway", "floor": "tile" }
  ],
  "map": [
   "AAAEBBB",
   "AAAEBBB",
   "AAAEBBB",
   "EEEEBBB",
   "CCCEEEE",
   "CCCEDDD",
   "CCCEDDD"
  ],
  "floor": [
   3,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "workstation", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "workstation", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "workstation", "r": 0, "c": 2, "h": 1, "w": 1 },
   { "t": "workstation", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "workstation", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "server", "r": 1, "c": 2, "h": 1, "w": 1 },
   { "t": "labtable", "r": 0, "c": 4, "h": 1, "w": 2 },
   { "t": "plant", "r": 0, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 5, "h": 1, "w": 1 },
   { "t": "labtable", "r": 2, "c": 5, "h": 1, "w": 2 },
   { "t": "workstation", "r": 3, "c": 6, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 4, "c": 0, "h": 1, "w": 1 },
   { "t": "lectern", "r": 4, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 0, "h": 1, "w": 1 },
   { "t": "desk", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 2, "h": 1, "w": 1 },
   { "t": "desk", "r": 5, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 5, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 6, "c": 6, "h": 1, "w": 1 },
   { "t": "sofa", "r": 4, "c": 4, "h": 1, "w": 2 },
   { "t": "plant", "r": 4, "c": 6, "h": 1, "w": 1 },
   { "t": "vending", "r": 3, "c": 0, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Anthony",
    "clues": [
     { "k": "beside", "t": "server" }
    ]
   },
   {
    "name": "Julian",
    "clues": [
     { "k": "room", "room": "E" },
     { "k": "rows", "p": "Katherine", "d": -1 }
    ]
   },
   {
    "name": "Katherine",
    "clues": [
     { "k": "notbeside", "t": "chair" }
    ]
   },
   {
    "name": "Mills",
    "clues": [
     { "k": "notsame", "p": "Katherine" },
     { "k": "cols", "p": "Katherine", "d": -1 }
    ]
   },
   {
    "name": "Samuel",
    "clues": [
     { "k": "on", "t": "sofa" }
    ]
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "beside", "t": "lectern" }
    ]
   }
  ],
  "victim": "Vicky",
  "par": { "tier": 3, "score": 19 }
 },
 {
  "id": 14,
  "building": "Hillside Hall",
  "scene": "First Floor",
  "kind": "Residence hall",
  "difficulty": "Easy",
  "story": "Move-in day at Hillside. Boxes in the lobby, somebody else's laundry in the washer, and Velma in no shape to unpack.",
  "size": 7,
  "rooms": [
   { "id": "A", "name": "Lobby", "floor": "tile" },
   { "id": "B", "name": "Lounge", "floor": "lilac" },
   { "id": "C", "name": "Room 136", "floor": "wood", "prep": "in" },
   { "id": "D", "name": "Laundry Room", "floor": "sky" },
   { "id": "E", "name": "Kitchen", "floor": "court" },
   { "id": "F", "name": "Room 138", "floor": "mint", "prep": "in" }
  ],
  "map": [
   "CCBBBFF",
   "CCBBBFF",
   "CCBBBFF",
   "AAAAAAA",
   "DDDAEEE",
   "DDDAEEE",
   "DDDAEEE"
  ],
  "floor": [
   1,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "bed", "r": 0, "c": 0, "h": 2, "w": 1 },
   { "t": "wardrobe", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "desk", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "sofa", "r": 0, "c": 2, "h": 1, "w": 2 },
   { "t": "plant", "r": 0, "c": 4, "h": 1, "w": 1 },
   { "t": "table", "r": 1, "c": 3, "h": 1, "w": 1 },
   { "t": "carpet", "r": 2, "c": 2, "h": 1, "w": 2 },
   { "t": "desk", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "bed", "r": 0, "c": 6, "h": 2, "w": 1 },
   { "t": "wardrobe", "r": 2, "c": 6, "h": 1, "w": 1 },
   { "t": "vending", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "bench", "r": 3, "c": 1, "h": 1, "w": 2 },
   { "t": "plant", "r": 3, "c": 6, "h": 1, "w": 1 },
   { "t": "washer", "r": 4, "c": 0, "h": 1, "w": 1 },
   { "t": "washer", "r": 4, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "table", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "washer", "r": 6, "c": 2, "h": 1, "w": 1 },
   { "t": "stove", "r": 4, "c": 4, "h": 1, "w": 1 },
   { "t": "fridge", "r": 4, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 6, "h": 1, "w": 1 },
   { "t": "table", "r": 6, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 4, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Agness",
    "clues": [
     { "k": "corner" },
     { "k": "beside", "t": "table" }
    ]
   },
   {
    "name": "Conrad",
    "clues": [
     { "k": "alone" },
     { "k": "rows", "p": "Helen", "d": -1 }
    ]
   },
   {
    "name": "Edith",
    "clues": [
     { "k": "notsame", "p": "Helen" }
    ]
   },
   {
    "name": "Helen",
    "clues": [
     { "k": "on", "t": "bench" }
    ]
   },
   {
    "name": "Raus",
    "clues": [
     { "k": "room", "room": "A" }
    ]
   },
   {
    "name": "Wallace",
    "clues": [
     { "k": "cols", "p": "Edith", "d": 2 },
     { "k": "room", "room": "F" }
    ]
   }
  ],
  "victim": "Velma",
  "par": { "tier": 3, "score": 22 }
 },
 {
  "id": 15,
  "building": "Hillside Hall",
  "scene": "Second Floor",
  "kind": "Residence hall",
  "difficulty": "Medium",
  "story": "Quiet hours began at midnight. On the second floor, Vinny is taking them very seriously.",
  "size": 8,
  "rooms": [
   { "id": "A", "name": "Room 248", "floor": "wood", "prep": "in" },
   { "id": "B", "name": "Room 250", "floor": "rose", "prep": "in" },
   { "id": "C", "name": "Room 252", "floor": "mint", "prep": "in" },
   { "id": "D", "name": "Hallway", "floor": "tile" },
   { "id": "E", "name": "Room 237", "floor": "sky", "prep": "in" },
   { "id": "F", "name": "Study Room", "floor": "lilac" }
  ],
  "map": [
   "AAABBCCC",
   "AAABBCCC",
   "AAABBCCC",
   "DDDDDDDD",
   "EEEDFFFF",
   "EEEDFFFF",
   "EEEDFFFF",
   "EEEDFFFF"
  ],
  "floor": [
   2,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "bed", "r": 0, "c": 0, "h": 2, "w": 1 },
   { "t": "desk", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "bed", "r": 0, "c": 2, "h": 2, "w": 1 },
   { "t": "wardrobe", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "desk", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 3, "h": 1, "w": 1 },
   { "t": "bed", "r": 0, "c": 4, "h": 2, "w": 1 },
   { "t": "wardrobe", "r": 2, "c": 4, "h": 1, "w": 1 },
   { "t": "desk", "r": 0, "c": 6, "h": 1, "w": 1 },
   { "t": "bed", "r": 0, "c": 7, "h": 2, "w": 1 },
   { "t": "bed", "r": 2, "c": 5, "h": 1, "w": 2 },
   { "t": "dresser", "r": 2, "c": 7, "h": 1, "w": 1 },
   { "t": "plant", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "bench", "r": 3, "c": 3, "h": 1, "w": 1 },
   { "t": "cooler", "r": 3, "c": 7, "h": 1, "w": 1 },
   { "t": "bed", "r": 4, "c": 0, "h": 2, "w": 1 },
   { "t": "desk", "r": 4, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "carpet", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "bed", "r": 7, "c": 0, "h": 1, "w": 2 },
   { "t": "wardrobe", "r": 7, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 5, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 4, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 4, "h": 1, "w": 1 },
   { "t": "table", "r": 5, "c": 5, "h": 1, "w": 2 },
   { "t": "chair", "r": 6, "c": 6, "h": 1, "w": 1 },
   { "t": "plant", "r": 7, "c": 4, "h": 1, "w": 1 },
   { "t": "sofa", "r": 7, "c": 5, "h": 1, "w": 2 },
   { "t": "whiteboard", "r": 7, "c": 7, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Bruce",
    "clues": [
     { "k": "rows", "p": "James", "d": -1 }
    ]
   },
   {
    "name": "Dorothy",
    "clues": [
     { "k": "beside", "t": "wardrobe" }
    ]
   },
   {
    "name": "George",
    "clues": [
     { "k": "cols", "p": "Lois", "d": -2 },
     { "k": "same", "p": "Bruce" }
    ]
   },
   {
    "name": "James",
    "clues": [
     { "k": "room", "room": "D" },
     { "k": "corner" }
    ]
   },
   {
    "name": "Lois",
    "clues": [
     { "k": "notbeside", "t": "bench" },
     { "k": "notroom", "room": "A" }
    ]
   },
   {
    "name": "Otto",
    "clues": [
     { "k": "beside", "t": "bookshelf" }
    ]
   },
   {
    "name": "Pearl",
    "clues": [
     { "k": "beside", "t": "dresser" }
    ]
   }
  ],
  "victim": "Vinny",
  "par": { "tier": 4, "score": 31 }
 },
 {
  "id": 16,
  "building": "Hillside Hall",
  "scene": "Third Floor",
  "kind": "Residence hall",
  "difficulty": "Medium",
  "story": "The fire alarm has cleared the third floor of Hillside twice tonight. Virginia only made it out once.",
  "size": 8,
  "rooms": [
   { "id": "A", "name": "Room 336", "floor": "wood", "prep": "in" },
   { "id": "B", "name": "Room 334", "floor": "mint", "prep": "in" },
   { "id": "C", "name": "Room 338", "floor": "rose", "prep": "in" },
   { "id": "D", "name": "Hallway", "floor": "tile" },
   { "id": "E", "name": "Room 333", "floor": "lilac", "prep": "in" },
   { "id": "F", "name": "Room 335", "floor": "sky", "prep": "in" },
   { "id": "G", "name": "Room 337", "floor": "court", "prep": "in" }
  ],
  "map": [
   "BBBAAACC",
   "BBBAAACC",
   "BBBAAACC",
   "DDDAAACC",
   "DDDDDDDD",
   "EEEFFGGG",
   "EEEFFGGG",
   "EEEFFGGG"
  ],
  "floor": [
   3,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "bed", "r": 0, "c": 3, "h": 2, "w": 1 },
   { "t": "desk", "r": 0, "c": 4, "h": 1, "w": 1 },
   { "t": "bed", "r": 0, "c": 5, "h": 2, "w": 1 },
   { "t": "chair", "r": 2, "c": 4, "h": 1, "w": 1 },
   { "t": "dresser", "r": 3, "c": 5, "h": 1, "w": 1 },
   { "t": "bed", "r": 0, "c": 0, "h": 2, "w": 1 },
   { "t": "desk", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 1, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 2, "h": 1, "w": 1 },
   { "t": "wardrobe", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "wardrobe", "r": 0, "c": 6, "h": 1, "w": 1 },
   { "t": "bed", "r": 0, "c": 7, "h": 2, "w": 1 },
   { "t": "desk", "r": 2, "c": 7, "h": 1, "w": 1 },
   { "t": "carpet", "r": 3, "c": 6, "h": 1, "w": 2 },
   { "t": "vending", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "bench", "r": 4, "c": 1, "h": 1, "w": 1 },
   { "t": "cooler", "r": 4, "c": 4, "h": 1, "w": 1 },
   { "t": "plant", "r": 4, "c": 7, "h": 1, "w": 1 },
   { "t": "desk", "r": 5, "c": 0, "h": 1, "w": 1 },
   { "t": "bed", "r": 5, "c": 1, "h": 1, "w": 2 },
   { "t": "bed", "r": 6, "c": 0, "h": 2, "w": 1 },
   { "t": "wardrobe", "r": 7, "c": 2, "h": 1, "w": 1 },
   { "t": "desk", "r": 5, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 3, "h": 1, "w": 1 },
   { "t": "bed", "r": 6, "c": 4, "h": 2, "w": 1 },
   { "t": "bed", "r": 5, "c": 5, "h": 2, "w": 1 },
   { "t": "desk", "r": 5, "c": 7, "h": 1, "w": 1 },
   { "t": "carpet", "r": 6, "c": 6, "h": 1, "w": 1 },
   { "t": "dresser", "r": 7, "c": 5, "h": 1, "w": 1 },
   { "t": "bed", "r": 7, "c": 6, "h": 1, "w": 2 }
  ],
  "people": [
   {
    "name": "Alexander",
    "clues": [
     { "k": "room", "room": "A" }
    ]
   },
   {
    "name": "Emmert",
    "clues": [
     { "k": "rows", "p": "Jonathan", "d": 6 }
    ]
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "same", "p": "Emmert" },
     { "k": "beside", "t": "desk" }
    ]
   },
   {
    "name": "Jonathan",
    "clues": [
     { "k": "on", "t": "bed" },
     { "k": "notsame", "p": "Alexander" }
    ]
   },
   {
    "name": "Nellie",
    "clues": [
     { "k": "beside", "t": "carpet" }
    ]
   },
   {
    "name": "Ronald",
    "clues": [
     { "k": "cols", "p": "Emmert", "d": 6 }
    ]
   },
   {
    "name": "Walter",
    "clues": [
     { "k": "on", "t": "chair" }
    ]
   }
  ],
  "victim": "Virginia",
  "par": { "tier": 4, "score": 29 }
 },
 {
  "id": 17,
  "building": "E-Hall Dining",
  "scene": "First Floor",
  "kind": "Dining hall",
  "difficulty": "Medium",
  "story": "Pizza night at E-Hall. The oven is hot, the rotunda is packed, and Val has gone cold.",
  "size": 8,
  "rooms": [
   { "id": "A", "name": "Main Dining Room", "floor": "wood" },
   { "id": "B", "name": "Rotunda", "floor": "tile" },
   { "id": "C", "name": "Kitchen", "floor": "sky" },
   { "id": "D", "name": "Pizza Station", "floor": "rose", "prep": "at the" },
   { "id": "E", "name": "Dessert Bar", "floor": "lilac", "prep": "at the" }
  ],
  "map": [
   "CCCCDDDD",
   "CCCCDDDD",
   "CCCCDDDD",
   "AAAAAAEE",
   "AAAAAAEE",
   "AAAAAAEE",
   "AAABBBBB",
   "AAABBBBB"
  ],
  "floor": [
   1,
   2
  ],
  "empty": [],
  "objects": [
   { "t": "stove", "r": 0, "c": 0, "h": 1, "w": 2 },
   { "t": "fridge", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "table", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "oven", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "oven", "r": 0, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 7, "h": 1, "w": 1 },
   { "t": "counter", "r": 2, "c": 4, "h": 1, "w": 2 },
   { "t": "plant", "r": 2, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 0, "h": 1, "w": 1 },
   { "t": "table", "r": 4, "c": 1, "h": 1, "w": 2 },
   { "t": "chair", "r": 4, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 4, "h": 1, "w": 1 },
   { "t": "table", "r": 5, "c": 5, "h": 1, "w": 1 },
   { "t": "table", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "plant", "r": 7, "c": 0, "h": 1, "w": 1 },
   { "t": "icecream", "r": 3, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 6, "h": 1, "w": 1 },
   { "t": "counter", "r": 5, "c": 7, "h": 1, "w": 1 },
   { "t": "turnstile", "r": 6, "c": 4, "h": 1, "w": 1 },
   { "t": "register", "r": 6, "c": 5, "h": 1, "w": 1 },
   { "t": "plant", "r": 6, "c": 7, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 7, "c": 6, "h": 1, "w": 1 },
   { "t": "bench", "r": 7, "c": 7, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Althea",
    "clues": [
     { "k": "room", "room": "B" }
    ]
   },
   {
    "name": "Clyde",
    "clues": [
     { "k": "rows", "p": "Helen", "d": 5 }
    ]
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "cols", "p": "Helen", "d": 1 },
     { "k": "rows", "p": "Joanne", "d": -5 }
    ]
   },
   {
    "name": "Helen",
    "clues": [
     { "k": "beside", "t": "table" }
    ]
   },
   {
    "name": "Joanne",
    "clues": [
     { "k": "notsame", "p": "Althea" }
    ]
   },
   {
    "name": "Martha",
    "clues": [
     { "k": "west", "p": "Tyler" },
     { "k": "on", "t": "chair" }
    ]
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "corner" }
    ]
   }
  ],
  "victim": "Val",
  "par": { "tier": 4, "score": 37 }
 },
 {
  "id": 18,
  "building": "E-Hall Dining",
  "scene": "Second Floor",
  "kind": "Dining hall",
  "difficulty": "Medium",
  "story": "Upstairs at E-Hall, the donors are at dinner and the fireplace is lit. Vesper stepped out for some air and did not step back in.",
  "size": 8,
  "rooms": [
   { "id": "A", "name": "Executive Dining Room", "floor": "wood" },
   { "id": "B", "name": "Pantry", "floor": "sky" },
   { "id": "C", "name": "Upper Lobby", "floor": "lilac" },
   { "id": "D", "name": "Balcony", "floor": "path", "prep": "on the" },
   { "id": "E", "name": "Rotunda Overlook", "floor": "tile", "prep": "at the" }
  ],
  "map": [
   "DDDDDDDD",
   "DDDDDDDD",
   "AAAAACCC",
   "AAAAACCC",
   "AAAAACCC",
   "AAAAAEEE",
   "BBBBBEEE",
   "BBBBBEEE"
  ],
  "floor": [
   2,
   2
  ],
  "empty": [],
  "objects": [
   { "t": "flowers", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "bench", "r": 0, "c": 2, "h": 1, "w": 2 },
   { "t": "plant", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 4, "h": 1, "w": 1 },
   { "t": "table", "r": 1, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 6, "h": 1, "w": 1 },
   { "t": "fireplace", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "plant", "r": 2, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 0, "h": 1, "w": 1 },
   { "t": "table", "r": 4, "c": 1, "h": 1, "w": 3 },
   { "t": "chair", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "sofa", "r": 2, "c": 6, "h": 1, "w": 2 },
   { "t": "carpet", "r": 3, "c": 5, "h": 2, "w": 2 },
   { "t": "sculpture", "r": 4, "c": 7, "h": 1, "w": 1 },
   { "t": "bench", "r": 5, "c": 6, "h": 1, "w": 1 },
   { "t": "statue", "r": 6, "c": 7, "h": 1, "w": 1 },
   { "t": "plant", "r": 7, "c": 5, "h": 1, "w": 1 },
   { "t": "sofa", "r": 7, "c": 6, "h": 1, "w": 2 },
   { "t": "fridge", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "stove", "r": 6, "c": 2, "h": 1, "w": 1 },
   { "t": "counter", "r": 7, "c": 1, "h": 1, "w": 2 },
   { "t": "table", "r": 6, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 4, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Bernice",
    "clues": [
     { "k": "on", "t": "chair" }
    ]
   },
   {
    "name": "Edith",
    "clues": [
     { "k": "rows", "p": "Margaret", "d": -6 },
     { "k": "on", "t": "chair" }
    ]
   },
   {
    "name": "Henry",
    "clues": [
     { "k": "alone" }
    ]
   },
   {
    "name": "Julian",
    "clues": [
     { "k": "beside", "t": "counter" }
    ]
   },
   {
    "name": "Margaret",
    "clues": [
     { "k": "cols", "p": "Russell", "d": 4 }
    ]
   },
   {
    "name": "Russell",
    "clues": [
     { "k": "beside", "t": "table" }
    ]
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "notroom", "room": "E" },
     { "k": "cols", "p": "Margaret", "d": 1 }
    ]
   }
  ],
  "victim": "Vesper",
  "par": { "tier": 4, "score": 41 }
 },
 {
  "id": 19,
  "building": "Festival Conference Center",
  "scene": "Lower Level",
  "kind": "Conference center",
  "difficulty": "Hard",
  "story": "A museum opening, two meetings, and a pool tournament, all on the lower level of Festival. Victoria was on every guest list.",
  "size": 9,
  "rooms": [
   { "id": "A", "name": "Highlands Room", "floor": "wood" },
   { "id": "B", "name": "Lisanby Museum", "floor": "rose" },
   { "id": "C", "name": "Room 1021", "floor": "mint", "prep": "in" },
   { "id": "D", "name": "Lower Drum", "floor": "tile" },
   { "id": "E", "name": "Room 1001", "floor": "sky", "prep": "in" },
   { "id": "F", "name": "Cave", "floor": "concrete" },
   { "id": "G", "name": "Room 1113", "floor": "court", "prep": "in" }
  ],
  "map": [
   "AAAABBBBB",
   "AAAABBBBB",
   "AAAABBBBB",
   "AAAADDDCC",
   "DDDDDDDCC",
   "DDDDDDDCC",
   "FFFFEEEGG",
   "FFFFEEEGG",
   "FFFFEEEGG"
  ],
  "floor": [
   1,
   2
  ],
  "empty": [],
  "objects": [
   { "t": "lectern", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "table", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 1, "h": 1, "w": 1 },
   { "t": "display", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "display", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "bench", "r": 1, "c": 6, "h": 1, "w": 1 },
   { "t": "statue", "r": 1, "c": 8, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 2, "c": 4, "h": 1, "w": 1 },
   { "t": "display", "r": 2, "c": 6, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 3, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 8, "h": 1, "w": 1 },
   { "t": "table", "r": 4, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 8, "h": 1, "w": 1 },
   { "t": "plant", "r": 3, "c": 4, "h": 1, "w": 1 },
   { "t": "cooler", "r": 4, "c": 0, "h": 1, "w": 1 },
   { "t": "carpet", "r": 4, "c": 2, "h": 2, "w": 1 },
   { "t": "sofa", "r": 4, "c": 4, "h": 1, "w": 2 },
   { "t": "bench", "r": 5, "c": 1, "h": 1, "w": 1 },
   { "t": "table", "r": 5, "c": 4, "h": 1, "w": 1 },
   { "t": "plant", "r": 5, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 4, "h": 1, "w": 1 },
   { "t": "table", "r": 7, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 6, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 8, "c": 4, "h": 1, "w": 1 },
   { "t": "arcade", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 3, "h": 1, "w": 1 },
   { "t": "pooltable", "r": 7, "c": 1, "h": 1, "w": 2 },
   { "t": "sofa", "r": 8, "c": 0, "h": 1, "w": 2 },
   { "t": "arcade", "r": 8, "c": 3, "h": 1, "w": 1 },
   { "t": "stove", "r": 6, "c": 8, "h": 1, "w": 1 },
   { "t": "table", "r": 7, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 7, "h": 1, "w": 1 },
   { "t": "fridge", "r": 8, "c": 8, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Anthony",
    "clues": [
     { "k": "cols", "p": "Linda", "d": 2 },
     { "k": "same", "p": "Charles" }
    ]
   },
   {
    "name": "Charles",
    "clues": [
     { "k": "beside", "t": "lectern" }
    ]
   },
   {
    "name": "Dorothy",
    "clues": [
     { "k": "on", "t": "sofa" }
    ]
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "beside", "t": "sculpture" }
    ]
   },
   {
    "name": "John",
    "clues": [
     { "k": "rows", "p": "Linda", "d": -2 }
    ]
   },
   {
    "name": "Linda",
    "clues": [
     { "k": "rows", "p": "Anthony", "d": 3 }
    ]
   },
   {
    "name": "Otto",
    "clues": [
     { "k": "notroom", "room": "B" }
    ]
   },
   {
    "name": "Wallace",
    "clues": [
     { "k": "rows", "p": "Otto", "d": -1 },
     { "k": "cols", "p": "Anthony", "d": -1 }
    ]
   }
  ],
  "victim": "Victoria",
  "par": { "tier": 5, "score": 51 }
 },
 {
  "id": 20,
  "building": "Festival Conference Center",
  "scene": "Upper Level",
  "kind": "Conference center",
  "difficulty": "Hard",
  "story": "The banquet in the Grand Ballroom had three courses, two speeches, and one body. Vic had been about to give the third speech.",
  "size": 9,
  "rooms": [
   { "id": "A", "name": "Grand Ballroom", "floor": "wood" },
   { "id": "B", "name": "Food Court", "floor": "court" },
   { "id": "C", "name": "Room 2012", "floor": "mint", "prep": "in" },
   { "id": "D", "name": "Upper Drum", "floor": "tile" },
   { "id": "E", "name": "Board Room", "floor": "rose" },
   { "id": "F", "name": "Catering Kitchen", "floor": "sky" },
   { "id": "G", "name": "Room 2001", "floor": "lilac", "prep": "in" }
  ],
  "map": [
   "AAAAAABBB",
   "AAAAAABBB",
   "AAAAAABBB",
   "AAAAAABBB",
   "DDDDDDDDD",
   "FFFDDCCCC",
   "FFFDDCCCC",
   "FFFEEEGGG",
   "FFFEEEGGG"
  ],
  "floor": [
   2,
   2
  ],
  "empty": [],
  "objects": [
   { "t": "piano", "r": 0, "c": 0, "h": 1, "w": 2 },
   { "t": "lectern", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "spotlight", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "carpet", "r": 1, "c": 2, "h": 2, "w": 2 },
   { "t": "chair", "r": 1, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "table", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 4, "h": 1, "w": 1 },
   { "t": "table", "r": 3, "c": 5, "h": 1, "w": 1 },
   { "t": "counter", "r": 0, "c": 7, "h": 1, "w": 2 },
   { "t": "register", "r": 1, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 7, "h": 1, "w": 1 },
   { "t": "table", "r": 2, "c": 8, "h": 1, "w": 1 },
   { "t": "vending", "r": 3, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 8, "h": 1, "w": 1 },
   { "t": "sofa", "r": 4, "c": 0, "h": 1, "w": 2 },
   { "t": "plant", "r": 4, "c": 3, "h": 1, "w": 1 },
   { "t": "bench", "r": 4, "c": 6, "h": 1, "w": 2 },
   { "t": "cooler", "r": 4, "c": 8, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 5, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 6, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 5, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 5, "h": 1, "w": 1 },
   { "t": "table", "r": 6, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 7, "h": 1, "w": 1 },
   { "t": "stove", "r": 5, "c": 0, "h": 1, "w": 1 },
   { "t": "fridge", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "table", "r": 7, "c": 1, "h": 1, "w": 1 },
   { "t": "counter", "r": 7, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 3, "h": 1, "w": 1 },
   { "t": "table", "r": 7, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 4, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 8, "c": 5, "h": 1, "w": 1 },
   { "t": "desk", "r": 7, "c": 7, "h": 1, "w": 1 },
   { "t": "workstation", "r": 7, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 6, "h": 1, "w": 1 },
   { "t": "plant", "r": 8, "c": 8, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Bruce",
    "clues": [
     { "k": "notroom", "room": "E" }
    ]
   },
   {
    "name": "Conrad",
    "clues": [
     { "k": "cols", "p": "Emmert", "d": -4 },
     { "k": "beside", "t": "chair" }
    ]
   },
   {
    "name": "Emmert",
    "clues": [
     { "k": "notroom", "room": "B" }
    ]
   },
   {
    "name": "George",
    "clues": [
     { "k": "beside", "t": "vending" },
     { "k": "same", "p": "Katherine" }
    ]
   },
   {
    "name": "James",
    "clues": [
     { "k": "rows", "p": "Samuel", "d": -2 },
     { "k": "cols", "p": "Emmert", "d": -3 }
    ]
   },
   {
    "name": "Katherine",
    "clues": [
     { "k": "cols", "p": "Bruce", "d": 4 }
    ]
   },
   {
    "name": "Nellie",
    "clues": [
     { "k": "room", "room": "D" }
    ]
   },
   {
    "name": "Samuel",
    "clues": [
     { "k": "beside", "t": "table" },
     { "k": "cols", "p": "Emmert", "d": 2 }
    ]
   }
  ],
  "victim": "Vic",
  "par": { "tier": 5, "score": 54 }
 },
 {
  "id": 21,
  "building": "Shenandoah Hall",
  "scene": "First Floor",
  "kind": "Residence hall",
  "difficulty": "Easy",
  "story": "The front desk has run out of guest passes, and Vada has run out of luck.",
  "size": 7,
  "rooms": [
   { "id": "A", "name": "Room 136", "floor": "wood", "prep": "in" },
   { "id": "B", "name": "Lobby", "floor": "tile" },
   { "id": "C", "name": "Multipurpose Room", "floor": "lilac" },
   { "id": "D", "name": "Laundry Room", "floor": "sky" },
   { "id": "E", "name": "Community Kitchen", "floor": "mint" }
  ],
  "map": [
   "AAABBBB",
   "AAABBBB",
   "AAABBBB",
   "CCCDDEE",
   "CCCDDEE",
   "CCCDDEE",
   "CCCDDEE"
  ],
  "floor": [
   1,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "washer", "r": 4, "c": 4, "h": 1, "w": 1 },
   { "t": "table", "r": 6, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 4, "h": 1, "w": 1 },
   { "t": "stove", "r": 4, "c": 6, "h": 1, "w": 1 },
   { "t": "fridge", "r": 3, "c": 5, "h": 1, "w": 1 },
   { "t": "table", "r": 6, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 6, "h": 1, "w": 1 },
   { "t": "bed", "r": 0, "c": 2, "h": 2, "w": 1 },
   { "t": "desk", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "wardrobe", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 2, "c": 4, "h": 1, "w": 1 },
   { "t": "bench", "r": 2, "c": 5, "h": 1, "w": 2 },
   { "t": "turnstile", "r": 0, "c": 4, "h": 1, "w": 1 },
   { "t": "carpet", "r": 1, "c": 4, "h": 1, "w": 2 },
   { "t": "sofa", "r": 6, "c": 1, "h": 1, "w": 2 },
   { "t": "carpet", "r": 4, "c": 1, "h": 2, "w": 1 },
   { "t": "table", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "plant", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 0, "h": 1, "w": 1 },
   { "t": "tv", "r": 4, "c": 2, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Dorothy",
    "clues": [
     { "k": "on", "t": "sofa" }
    ]
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "beside", "t": "stove" }
    ]
   },
   {
    "name": "George",
    "clues": [
     { "k": "on", "t": "bed" },
     { "k": "rows", "p": "John", "d": -1 }
    ]
   },
   {
    "name": "John",
    "clues": [
     { "k": "beside", "t": "sculpture" }
    ]
   },
   {
    "name": "Katherine",
    "clues": [
     { "k": "alone" }
    ]
   },
   {
    "name": "Mills",
    "clues": [
     { "k": "room", "room": "E" },
     { "k": "corner" }
    ]
   }
  ],
  "victim": "Vada",
  "every": true,
  "par": { "tier": 3, "score": 16 }
 },
 {
  "id": 22,
  "building": "Shenandoah Hall",
  "scene": "Second Floor",
  "kind": "Residence hall",
  "difficulty": "Easy",
  "story": "Quiet hours on the second floor. Vadim is the quietest of all.",
  "size": 7,
  "rooms": [
   { "id": "A", "name": "Room 248", "floor": "wood", "prep": "in" },
   { "id": "B", "name": "Hallway", "floor": "tile" },
   { "id": "C", "name": "Study Lounge", "floor": "lilac" },
   { "id": "D", "name": "Room 246", "floor": "mint", "prep": "in" },
   { "id": "E", "name": "Room 250", "floor": "rose", "prep": "in" }
  ],
  "map": [
   "AAABCCC",
   "AAABCCC",
   "AAABCCC",
   "AAABDDD",
   "EEEBDDD",
   "EEEBDDD",
   "EEEBDDD"
  ],
  "floor": [
   2,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "bench", "r": 2, "c": 3, "h": 2, "w": 1 },
   { "t": "plant", "r": 1, "c": 3, "h": 1, "w": 1 },
   { "t": "table", "r": 0, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 2, "c": 6, "h": 1, "w": 1 },
   { "t": "bed", "r": 4, "c": 1, "h": 1, "w": 2 },
   { "t": "desk", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "wardrobe", "r": 5, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "bed", "r": 1, "c": 2, "h": 2, "w": 1 },
   { "t": "desk", "r": 3, "c": 1, "h": 1, "w": 1 },
   { "t": "bed", "r": 1, "c": 0, "h": 2, "w": 1 },
   { "t": "wardrobe", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 2, "h": 1, "w": 1 },
   { "t": "dresser", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "bed", "r": 4, "c": 6, "h": 2, "w": 1 },
   { "t": "desk", "r": 4, "c": 4, "h": 1, "w": 1 },
   { "t": "bed", "r": 3, "c": 4, "h": 1, "w": 2 },
   { "t": "wardrobe", "r": 6, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 5, "h": 1, "w": 1 },
   { "t": "dresser", "r": 3, "c": 6, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Agness",
    "clues": [
     { "k": "beside", "t": "dresser" }
    ]
   },
   {
    "name": "Clyde",
    "clues": [
     { "k": "room", "room": "C" },
     { "k": "west", "p": "Ronald" }
    ]
   },
   {
    "name": "Helen",
    "clues": [
     { "k": "beside", "t": "chair" },
     { "k": "cols", "p": "Nellie", "d": -2 }
    ]
   },
   {
    "name": "Joanne",
    "clues": [
     { "k": "on", "t": "bench" }
    ]
   },
   {
    "name": "Nellie",
    "clues": [
     { "k": "on", "t": "bed" }
    ]
   },
   {
    "name": "Ronald",
    "clues": [
     { "k": "beside", "t": "dresser" }
    ]
   }
  ],
  "victim": "Vadim",
  "every": true,
  "par": { "tier": 5, "score": 21 }
 },
 {
  "id": 23,
  "building": "Student Success Center",
  "scene": "First Floor",
  "kind": "Student center",
  "difficulty": "Medium",
  "story": "Midterms have packed the learning centers. Valentina came in for help with an essay and never got to the conclusion.",
  "size": 8,
  "rooms": [
   { "id": "A", "name": "Writing Center", "floor": "lilac" },
   { "id": "B", "name": "Science and Math Learning Center", "floor": "court" },
   { "id": "C", "name": "Atrium", "floor": "concrete" },
   { "id": "D", "name": "Hallway", "floor": "tile" },
   { "id": "E", "name": "Room 1075", "floor": "rose", "prep": "in" },
   { "id": "F", "name": "Pharmacy", "floor": "wood" }
  ],
  "map": [
   "AABBBCCC",
   "AABBBCCC",
   "AABBBCCC",
   "AABBBCCC",
   "DDDDDDDD",
   "EEEDFFFF",
   "EEEDFFFF",
   "EEEDFFFF"
  ],
  "floor": [
   1,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "table", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 1, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "table", "r": 6, "c": 0, "h": 1, "w": 2 },
   { "t": "chair", "r": 5, "c": 0, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 1, "h": 1, "w": 1 },
   { "t": "bench", "r": 4, "c": 3, "h": 2, "w": 1 },
   { "t": "plant", "r": 4, "c": 7, "h": 1, "w": 1 },
   { "t": "lectern", "r": 3, "c": 3, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 4, "h": 1, "w": 1 },
   { "t": "desk", "r": 1, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 3, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 5, "c": 6, "h": 1, "w": 1 },
   { "t": "register", "r": 7, "c": 7, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 5, "c": 4, "h": 1, "w": 2 },
   { "t": "fridge", "r": 6, "c": 4, "h": 1, "w": 1 },
   { "t": "plant", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "bench", "r": 0, "c": 5, "h": 2, "w": 1 },
   { "t": "turnstile", "r": 1, "c": 7, "h": 1, "w": 1 },
   { "t": "carpet", "r": 1, "c": 6, "h": 2, "w": 1 },
   { "t": "sofa", "r": 3, "c": 6, "h": 1, "w": 2 }
  ],
  "people": [
   {
    "name": "Althea",
    "clues": [
     { "k": "beside", "t": "register" }
    ]
   },
   {
    "name": "Bruce",
    "clues": [
     { "k": "rows", "p": "Samuel", "d": -3 }
    ]
   },
   {
    "name": "Henry",
    "clues": [
     { "k": "alone" }
    ]
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "room", "room": "D" }
    ]
   },
   {
    "name": "Jonathan",
    "clues": [
     { "k": "beside", "t": "table" },
     { "k": "corner" }
    ]
   },
   {
    "name": "Pearl",
    "clues": [
     { "k": "rows", "p": "Inez", "d": -7 },
     { "k": "cols", "p": "Jonathan", "d": 4 }
    ]
   },
   {
    "name": "Samuel",
    "clues": [
     { "k": "on", "t": "chair" }
    ]
   }
  ],
  "victim": "Valentina",
  "every": true,
  "par": { "tier": 3, "score": 20 }
 },
 {
  "id": 24,
  "building": "Student Success Center",
  "scene": "Second Floor",
  "kind": "Student center",
  "difficulty": "Medium",
  "story": "Bistro 1908 is out of soup, Card Services has a line, and Valentine is out cold.",
  "size": 8,
  "rooms": [
   { "id": "A", "name": "Peer Educator Room", "floor": "lilac" },
   { "id": "B", "name": "Bistro Kitchen", "floor": "sky" },
   { "id": "C", "name": "Atrium Overlook", "floor": "path" },
   { "id": "D", "name": "Bistro 1908", "floor": "wood", "prep": "in" },
   { "id": "E", "name": "Card Services", "floor": "tile", "prep": "at the" },
   { "id": "F", "name": "Orientation Office", "floor": "rose" }
  ],
  "map": [
   "AAAAAABB",
   "AAAAAABB",
   "CCCDDDBB",
   "CCCDDDBB",
   "CCCDDDEE",
   "FFFDDDEE",
   "FFFDDDEE",
   "FFFDDDEE"
  ],
  "floor": [
   2,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "desk", "r": 6, "c": 6, "h": 1, "w": 1 },
   { "t": "register", "r": 6, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 6, "h": 1, "w": 1 },
   { "t": "stove", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "fridge", "r": 3, "c": 7, "h": 1, "w": 1 },
   { "t": "table", "r": 2, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 6, "h": 1, "w": 1 },
   { "t": "desk", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 6, "c": 2, "h": 1, "w": 1 },
   { "t": "statue", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "bench", "r": 3, "c": 0, "h": 2, "w": 1 },
   { "t": "sofa", "r": 0, "c": 0, "h": 1, "w": 2 },
   { "t": "carpet", "r": 1, "c": 1, "h": 1, "w": 2 },
   { "t": "table", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "plant", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 3, "h": 1, "w": 1 },
   { "t": "tv", "r": 1, "c": 5, "h": 1, "w": 1 },
   { "t": "table", "r": 4, "c": 4, "h": 2, "w": 1 },
   { "t": "chair", "r": 4, "c": 3, "h": 1, "w": 1 },
   { "t": "table", "r": 2, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 3, "h": 1, "w": 1 },
   { "t": "plant", "r": 4, "c": 5, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Alexander",
    "clues": [
     { "k": "beside", "t": "bookshelf" }
    ]
   },
   {
    "name": "Edith",
    "clues": [
     { "k": "rows", "p": "Alexander", "d": -1 },
     { "k": "cols", "p": "Tyler", "d": 3 }
    ]
   },
   {
    "name": "Julian",
    "clues": [
     { "k": "rows", "p": "Sheary", "d": -2 },
     { "k": "beside", "t": "tv" }
    ]
   },
   {
    "name": "Linwood",
    "clues": [
     { "k": "beside", "t": "chair" }
    ]
   },
   {
    "name": "Raus",
    "clues": [
     { "k": "corner" }
    ]
   },
   {
    "name": "Sheary",
    "clues": [
     { "k": "beside", "t": "bench" }
    ]
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "on", "t": "chair" },
     { "k": "beside", "t": "chair" }
    ]
   }
  ],
  "victim": "Valentine",
  "every": true,
  "par": { "tier": 4, "score": 25 }
 },
 {
  "id": 25,
  "building": "Student Success Center",
  "scene": "Third Floor",
  "kind": "Student center",
  "difficulty": "Medium",
  "story": "The career fair is tomorrow. Vandy had a perfect resume and a terrible evening.",
  "size": 8,
  "rooms": [
   { "id": "A", "name": "Career Center", "floor": "rose" },
   { "id": "B", "name": "Hallway", "floor": "tile" },
   { "id": "C", "name": "Dean of Students Office", "floor": "lilac" },
   { "id": "D", "name": "Waiting Area", "floor": "mint" },
   { "id": "E", "name": "Room 3240", "floor": "wood", "prep": "in" },
   { "id": "F", "name": "Interview Room", "floor": "sky" }
  ],
  "map": [
   "AAABCCCC",
   "AAABCCCC",
   "AAABDDDD",
   "EEEBDDDD",
   "EEEBDDDD",
   "EEEBFFFF",
   "EEEBFFFF",
   "EEEBFFFF"
  ],
  "floor": [
   3,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "desk", "r": 1, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 4, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 1, "c": 7, "h": 1, "w": 1 },
   { "t": "bench", "r": 4, "c": 3, "h": 2, "w": 1 },
   { "t": "plant", "r": 6, "c": 3, "h": 1, "w": 1 },
   { "t": "desk", "r": 0, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 2, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "sofa", "r": 4, "c": 6, "h": 1, "w": 2 },
   { "t": "carpet", "r": 3, "c": 5, "h": 1, "w": 2 },
   { "t": "table", "r": 2, "c": 7, "h": 1, "w": 1 },
   { "t": "plant", "r": 3, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 6, "h": 1, "w": 1 },
   { "t": "tv", "r": 4, "c": 5, "h": 1, "w": 1 },
   { "t": "table", "r": 6, "c": 5, "h": 1, "w": 2 },
   { "t": "chair", "r": 5, "c": 5, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 5, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 6, "h": 1, "w": 1 },
   { "t": "plant", "r": 7, "c": 7, "h": 1, "w": 1 },
   { "t": "lectern", "r": 7, "c": 2, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 3, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 1, "h": 1, "w": 1 },
   { "t": "desk", "r": 5, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "plant", "r": 3, "c": 0, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Anthony",
    "clues": [
     { "k": "room", "room": "F" }
    ]
   },
   {
    "name": "Doris",
    "clues": [
     { "k": "on", "t": "chair" }
    ]
   },
   {
    "name": "Emmert",
    "clues": [
     { "k": "corner" },
     { "k": "rows", "p": "James", "d": 4 }
    ]
   },
   {
    "name": "Henry",
    "clues": [
     { "k": "notroom", "room": "D" }
    ]
   },
   {
    "name": "James",
    "clues": [
     { "k": "south", "p": "Henry" },
     { "k": "on", "t": "carpet" }
    ]
   },
   {
    "name": "Linda",
    "clues": [
     { "k": "cols", "p": "Henry", "d": 4 }
    ]
   },
   {
    "name": "Otto",
    "clues": [
     { "k": "cols", "p": "James", "d": 1 },
     { "k": "beside", "t": "chair" }
    ]
   }
  ],
  "victim": "Vandy",
  "every": true,
  "par": { "tier": 3, "score": 26 }
 },
 {
  "id": 26,
  "building": "Godwin Hall Gym",
  "scene": "First Floor",
  "kind": "Recreation center",
  "difficulty": "Medium",
  "story": "Practice ran late on the ground floor of Godwin. Vashti was supposed to lock up.",
  "size": 9,
  "rooms": [
   { "id": "A", "name": "Practice Court", "floor": "court" },
   { "id": "B", "name": "Gymnastics Room", "floor": "wood" },
   { "id": "C", "name": "Combatives Room", "floor": "lilac" },
   { "id": "D", "name": "Hallway", "floor": "tile" },
   { "id": "E", "name": "Training Room", "floor": "concrete" },
   { "id": "F", "name": "Locker Room", "floor": "sky" }
  ],
  "map": [
   "AAABBBCCC",
   "AAABBBCCC",
   "AAABBBCCC",
   "AAABBBCCC",
   "AAABBBCCC",
   "DDDDDDDDD",
   "EEEEEFFFF",
   "EEEEEFFFF",
   "EEEEEFFFF"
  ],
  "floor": [
   1,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "bench", "r": 5, "c": 4, "h": 1, "w": 2 },
   { "t": "plant", "r": 5, "c": 6, "h": 1, "w": 1 },
   { "t": "lockers", "r": 8, "c": 7, "h": 1, "w": 2 },
   { "t": "bench", "r": 7, "c": 6, "h": 1, "w": 2 },
   { "t": "mat", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "cooler", "r": 4, "c": 5, "h": 1, "w": 1 },
   { "t": "mat", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "piano", "r": 2, "c": 5, "h": 2, "w": 1 },
   { "t": "tv", "r": 1, "c": 5, "h": 1, "w": 1 },
   { "t": "bench", "r": 3, "c": 3, "h": 2, "w": 1 },
   { "t": "mat", "r": 0, "c": 8, "h": 1, "w": 1 },
   { "t": "cooler", "r": 3, "c": 8, "h": 1, "w": 1 },
   { "t": "mat", "r": 3, "c": 7, "h": 1, "w": 1 },
   { "t": "mat", "r": 2, "c": 8, "h": 1, "w": 1 },
   { "t": "tv", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "bench", "r": 1, "c": 6, "h": 2, "w": 1 },
   { "t": "hoop", "r": 1, "c": 2, "h": 1, "w": 1 },
   { "t": "bench", "r": 4, "c": 1, "h": 1, "w": 2 },
   { "t": "cooler", "r": 4, "c": 0, "h": 1, "w": 1 },
   { "t": "mat", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "weights", "r": 6, "c": 3, "h": 1, "w": 2 },
   { "t": "treadmill", "r": 7, "c": 4, "h": 1, "w": 1 },
   { "t": "treadmill", "r": 6, "c": 2, "h": 1, "w": 1 },
   { "t": "mat", "r": 8, "c": 4, "h": 1, "w": 1 },
   { "t": "cooler", "r": 8, "c": 2, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Bernice",
    "clues": [
     { "k": "on", "t": "bench" }
    ]
   },
   {
    "name": "Dorothy",
    "clues": [
     { "k": "beside", "t": "hoop" }
    ]
   },
   {
    "name": "Edith",
    "clues": [
     { "k": "beside", "t": "plant" }
    ]
   },
   {
    "name": "George",
    "clues": [
     { "k": "beside", "t": "bench" },
     { "k": "cols", "p": "Dorothy", "d": -1 }
    ]
   },
   {
    "name": "Julian",
    "clues": [
     { "k": "beside", "t": "treadmill" }
    ]
   },
   {
    "name": "Nellie",
    "clues": [
     { "k": "cols", "p": "Julian", "d": 4 },
     { "k": "alone" }
    ]
   },
   {
    "name": "Russell",
    "clues": [
     { "k": "beside", "t": "lockers" }
    ]
   },
   {
    "name": "Sheary",
    "clues": [
     { "k": "corner" }
    ]
   }
  ],
  "victim": "Vashti",
  "every": true,
  "par": { "tier": 4, "score": 30 }
 },
 {
  "id": 27,
  "building": "Godwin Hall Gym",
  "scene": "Second Floor",
  "kind": "Recreation center",
  "difficulty": "Medium",
  "story": "It is match point in Sinclair Gym, and the crowd is on its feet. Vasily is not.",
  "size": 9,
  "rooms": [
   { "id": "A", "name": "Room 208", "floor": "wood", "prep": "in" },
   { "id": "B", "name": "Sinclair Gym", "floor": "court", "prep": "in" },
   { "id": "C", "name": "Trophy Hall", "floor": "rose" },
   { "id": "D", "name": "Savage Natatorium", "floor": "sky", "prep": "in" },
   { "id": "E", "name": "Ticket Lobby", "floor": "concrete" },
   { "id": "F", "name": "Coaches' Office", "floor": "lilac" }
  ],
  "map": [
   "AABBBCCCC",
   "AABBBCCCC",
   "AABBBCCCC",
   "AABBBDDDD",
   "AABBBDDDD",
   "AABBBDDDD",
   "AABBBDDDD",
   "EEEEFFFFF",
   "EEEEFFFFF"
  ],
  "floor": [
   2,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "vending", "r": 8, "c": 0, "h": 1, "w": 1 },
   { "t": "bench", "r": 8, "c": 2, "h": 1, "w": 2 },
   { "t": "turnstile", "r": 8, "c": 1, "h": 1, "w": 1 },
   { "t": "desk", "r": 7, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 8, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 7, "c": 7, "h": 1, "w": 1 },
   { "t": "display", "r": 2, "c": 8, "h": 1, "w": 1 },
   { "t": "bench", "r": 1, "c": 6, "h": 1, "w": 2 },
   { "t": "sculpture", "r": 1, "c": 5, "h": 1, "w": 1 },
   { "t": "statue", "r": 0, "c": 8, "h": 1, "w": 1 },
   { "t": "lectern", "r": 1, "c": 1, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "desk", "r": 4, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 1, "h": 1, "w": 1 },
   { "t": "plant", "r": 5, "c": 1, "h": 1, "w": 1 },
   { "t": "pool", "r": 5, "c": 7, "h": 2, "w": 2 },
   { "t": "bench", "r": 4, "c": 5, "h": 2, "w": 1 },
   { "t": "lockers", "r": 6, "c": 5, "h": 1, "w": 2 },
   { "t": "plant", "r": 4, "c": 8, "h": 1, "w": 1 },
   { "t": "hoop", "r": 0, "c": 2, "h": 1, "w": 1 },
   { "t": "bleachers", "r": 6, "c": 2, "h": 1, "w": 2 },
   { "t": "bench", "r": 2, "c": 4, "h": 2, "w": 1 },
   { "t": "cooler", "r": 1, "c": 2, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Doris",
    "clues": [
     { "k": "beside", "t": "plant" },
     { "k": "rows", "p": "Jonathan", "d": 5 }
    ]
   },
   {
    "name": "Helen",
    "clues": [
     { "k": "alone" },
     { "k": "on", "t": "bench" }
    ]
   },
   {
    "name": "Jonathan",
    "clues": [
     { "k": "room", "room": "B" },
     { "k": "east", "p": "Martha" }
    ]
   },
   {
    "name": "Martha",
    "clues": [
     { "k": "north", "p": "Otto" },
     { "k": "corner" }
    ]
   },
   {
    "name": "Otto",
    "clues": [
     { "k": "beside", "t": "bench" }
    ]
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "cols", "p": "Helen", "d": 1 },
     { "k": "rows", "p": "Otto", "d": 1 }
    ]
   },
   {
    "name": "Walter",
    "clues": [
     { "k": "on", "t": "bench" }
    ]
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "beside", "t": "statue" }
    ]
   }
  ],
  "victim": "Vasily",
  "every": true,
  "par": { "tier": 4, "score": 45 }
 },
 {
  "id": 28,
  "building": "Godwin Hall Gym",
  "scene": "Third Floor",
  "kind": "Recreation center",
  "difficulty": "Hard",
  "story": "Dance recital tonight on the third floor. Veda knew every step except the last one.",
  "size": 9,
  "rooms": [
   { "id": "A", "name": "Room 337", "floor": "court", "prep": "in" },
   { "id": "B", "name": "Hallway", "floor": "tile" },
   { "id": "C", "name": "Dance Studio", "floor": "wood" },
   { "id": "D", "name": "Room 342", "floor": "sky", "prep": "in" },
   { "id": "E", "name": "Dressing Room", "floor": "concrete" },
   { "id": "F", "name": "Room 353", "floor": "mint", "prep": "in" }
  ],
  "map": [
   "AAABCCCCC",
   "AAABCCCCC",
   "AAABCCCCC",
   "AAABDDDDD",
   "AAABDDDDD",
   "EEEBDDDDD",
   "EEEBFFFFF",
   "EEEBFFFFF",
   "EEEBFFFFF"
  ],
  "floor": [
   3,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "bench", "r": 3, "c": 3, "h": 2, "w": 1 },
   { "t": "plant", "r": 1, "c": 3, "h": 1, "w": 1 },
   { "t": "vending", "r": 2, "c": 3, "h": 1, "w": 1 },
   { "t": "costumes", "r": 5, "c": 1, "h": 1, "w": 2 },
   { "t": "chair", "r": 7, "c": 0, "h": 1, "w": 1 },
   { "t": "dresser", "r": 7, "c": 2, "h": 1, "w": 1 },
   { "t": "crate", "r": 8, "c": 1, "h": 1, "w": 1 },
   { "t": "mat", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "cooler", "r": 2, "c": 4, "h": 1, "w": 1 },
   { "t": "mat", "r": 2, "c": 8, "h": 1, "w": 1 },
   { "t": "mat", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "tv", "r": 0, "c": 6, "h": 1, "w": 1 },
   { "t": "bench", "r": 0, "c": 4, "h": 2, "w": 1 },
   { "t": "lectern", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "desk", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "plant", "r": 4, "c": 1, "h": 1, "w": 1 },
   { "t": "workstation", "r": 3, "c": 7, "h": 1, "w": 1 },
   { "t": "printer", "r": 5, "c": 8, "h": 1, "w": 1 },
   { "t": "workstation", "r": 3, "c": 5, "h": 1, "w": 1 },
   { "t": "workstation", "r": 5, "c": 7, "h": 1, "w": 1 },
   { "t": "server", "r": 4, "c": 8, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 3, "c": 4, "h": 1, "w": 1 },
   { "t": "plant", "r": 3, "c": 8, "h": 1, "w": 1 },
   { "t": "labtable", "r": 6, "c": 4, "h": 1, "w": 2 },
   { "t": "chair", "r": 7, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 6, "h": 1, "w": 1 },
   { "t": "workstation", "r": 8, "c": 4, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 8, "c": 6, "h": 1, "w": 1 },
   { "t": "plant", "r": 6, "c": 8, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Dorothy",
    "clues": [
     { "k": "beside", "t": "whiteboard" }
    ]
   },
   {
    "name": "Emmert",
    "clues": [
     { "k": "beside", "t": "lectern" }
    ]
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "cols", "p": "Dorothy", "d": -2 },
     { "k": "bare" }
    ]
   },
   {
    "name": "George",
    "clues": [
     { "k": "room", "room": "C" },
     { "k": "south", "p": "Emmert" }
    ]
   },
   {
    "name": "John",
    "clues": [
     { "k": "beside", "t": "chair" }
    ]
   },
   {
    "name": "Paul",
    "clues": [
     { "k": "rows", "p": "Emmert", "d": 6 }
    ]
   },
   {
    "name": "Samuel",
    "clues": [
     { "k": "beside", "t": "costumes" }
    ]
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "cols", "p": "Paul", "d": -1 },
     { "k": "beside", "t": "mat" }
    ]
   }
  ],
  "victim": "Veda",
  "every": true,
  "par": { "tier": 5, "score": 46 }
 },
 {
  "id": 29,
  "building": "Mr Chips Convenience Store",
  "scene": "Midnight Snack Run",
  "kind": "Store",
  "difficulty": "Hard",
  "story": "It is five minutes to closing at Mr Chips. Vega only came in for a slushie.",
  "size": 9,
  "rooms": [
   { "id": "A", "name": "Snack Aisle", "floor": "wood" },
   { "id": "B", "name": "Checkout", "floor": "tile" },
   { "id": "C", "name": "Frozen Aisle", "floor": "court" },
   { "id": "D", "name": "Hot Food Counter", "floor": "rose" },
   { "id": "E", "name": "Front Patio", "floor": "path" },
   { "id": "F", "name": "Stock Room", "floor": "concrete" }
  ],
  "map": [
   "AAAAABBBB",
   "AAAAABBBB",
   "AAAAABBBB",
   "CCCCCDDDD",
   "CCCCCDDDD",
   "CCCCCDDDD",
   "EEEEEFFFF",
   "EEEEEFFFF",
   "EEEEEFFFF"
  ],
  "empty": [],
  "objects": [
   { "t": "register", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "turnstile", "r": 2, "c": 7, "h": 1, "w": 1 },
   { "t": "bench", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "counter", "r": 3, "c": 5, "h": 2, "w": 1 },
   { "t": "register", "r": 5, "c": 5, "h": 1, "w": 1 },
   { "t": "oven", "r": 4, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 6, "h": 1, "w": 1 },
   { "t": "crate", "r": 7, "c": 5, "h": 1, "w": 1 },
   { "t": "crate", "r": 8, "c": 6, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 6, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 5, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "register", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 2, "c": 4, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 1, "c": 0, "h": 2, "w": 1 },
   { "t": "fridge", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "crate", "r": 2, "c": 3, "h": 1, "w": 1 },
   { "t": "carpet", "r": 0, "c": 1, "h": 1, "w": 2 },
   { "t": "bookshelf", "r": 4, "c": 1, "h": 1, "w": 1 },
   { "t": "register", "r": 3, "c": 1, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 3, "c": 3, "h": 1, "w": 2 },
   { "t": "fridge", "r": 5, "c": 3, "h": 1, "w": 1 },
   { "t": "crate", "r": 5, "c": 1, "h": 1, "w": 1 },
   { "t": "table", "r": 8, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 1, "h": 1, "w": 1 },
   { "t": "flowers", "r": 7, "c": 0, "h": 1, "w": 1 },
   { "t": "plant", "r": 8, "c": 4, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Althea",
    "clues": [
     { "k": "room", "room": "A" },
     { "k": "beside", "t": "fridge" }
    ]
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "rows", "p": "Katherine", "d": -3 }
    ]
   },
   {
    "name": "Joanne",
    "clues": [
     { "k": "beside", "t": "crate" }
    ]
   },
   {
    "name": "Katherine",
    "clues": [
     { "k": "beside", "t": "crate" }
    ]
   },
   {
    "name": "Lois",
    "clues": [
     { "k": "cols", "p": "Inez", "d": -1 }
    ]
   },
   {
    "name": "Nellie",
    "clues": [
     { "k": "beside", "t": "bench" }
    ]
   },
   {
    "name": "Wallace",
    "clues": [
     { "k": "alone" },
     { "k": "beside", "t": "plant" }
    ]
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "cols", "p": "Lois", "d": -3 },
     { "k": "same", "p": "Joanne" }
    ]
   }
  ],
  "victim": "Vega",
  "every": true,
  "par": { "tier": 4, "score": 47 }
 },
 {
  "id": 30,
  "building": "The Quad",
  "scene": "Kite Day",
  "kind": "Outdoors",
  "difficulty": "Hard",
  "story": "A bright, breezy afternoon, a sky full of kites, and Venetia flat on the grass.",
  "size": 10,
  "rooms": [
   { "id": "A", "name": "Oak Grove", "floor": "moss" },
   { "id": "B", "name": "Kissing Rock Garden", "floor": "mint" },
   { "id": "C", "name": "Wilson Steps", "floor": "path", "prep": "on the" },
   { "id": "D", "name": "South Lawn", "floor": "grass", "prep": "on the" },
   { "id": "E", "name": "North Lawn", "floor": "meadow", "prep": "on the" },
   { "id": "F", "name": "Bluestone Courtyard", "floor": "tile" },
   { "id": "G", "name": "Alumnae Terrace", "floor": "court", "prep": "on the" }
  ],
  "map": [
   "AAAABBBCCC",
   "AAAABBBCCC",
   "AAAABBBCCC",
   "AAAABBBCCC",
   "DDDEEEFFFF",
   "DDDEEEFFFF",
   "DDDEEEFFFF",
   "DDDEEEGGGG",
   "DDDEEEGGGG",
   "DDDEEEGGGG"
  ],
  "empty": [],
  "objects": [
   { "t": "statue", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "bench", "r": 1, "c": 9, "h": 2, "w": 1 },
   { "t": "flowers", "r": 0, "c": 8, "h": 1, "w": 1 },
   { "t": "plant", "r": 3, "c": 9, "h": 1, "w": 1 },
   { "t": "flowers", "r": 1, "c": 4, "h": 1, "w": 2 },
   { "t": "bench", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "flowers", "r": 0, "c": 6, "h": 1, "w": 1 },
   { "t": "tree", "r": 0, "c": 4, "h": 1, "w": 1 },
   { "t": "bridge", "r": 2, "c": 4, "h": 2, "w": 1 },
   { "t": "statue", "r": 6, "c": 8, "h": 1, "w": 1 },
   { "t": "bench", "r": 5, "c": 9, "h": 2, "w": 1 },
   { "t": "flowers", "r": 5, "c": 7, "h": 1, "w": 1 },
   { "t": "plant", "r": 4, "c": 6, "h": 1, "w": 1 },
   { "t": "table", "r": 8, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 6, "h": 1, "w": 1 },
   { "t": "flowers", "r": 7, "c": 6, "h": 1, "w": 1 },
   { "t": "plant", "r": 8, "c": 9, "h": 1, "w": 1 },
   { "t": "tree", "r": 1, "c": 1, "h": 1, "w": 1 },
   { "t": "bench", "r": 3, "c": 1, "h": 1, "w": 1 },
   { "t": "tree", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "tree", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "flowers", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "bridge", "r": 0, "c": 2, "h": 1, "w": 1 },
   { "t": "tree", "r": 4, "c": 0, "h": 1, "w": 1 },
   { "t": "bench", "r": 4, "c": 2, "h": 2, "w": 1 },
   { "t": "flowers", "r": 9, "c": 2, "h": 1, "w": 1 },
   { "t": "tree", "r": 7, "c": 3, "h": 1, "w": 1 },
   { "t": "bench", "r": 8, "c": 3, "h": 1, "w": 2 },
   { "t": "flowers", "r": 9, "c": 4, "h": 1, "w": 1 },
   { "t": "table", "r": 9, "c": 5, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Agness",
    "clues": [
     { "k": "same", "p": "James" },
     { "k": "west", "p": "Doris" }
    ]
   },
   {
    "name": "Charles",
    "clues": [
     { "k": "room", "room": "E" },
     { "k": "cols", "p": "James", "d": 2 }
    ]
   },
   {
    "name": "Doris",
    "clues": [
     { "k": "beside", "t": "tree" },
     { "k": "rows", "p": "Charles", "d": -3 }
    ]
   },
   {
    "name": "Emmert",
    "clues": [
     { "k": "beside", "t": "bench" },
     { "k": "room", "room": "F" }
    ]
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "beside", "t": "bridge" }
    ]
   },
   {
    "name": "James",
    "clues": [
     { "k": "rows", "p": "Emmert", "d": 2 }
    ]
   },
   {
    "name": "Linwood",
    "clues": [
     { "k": "rows", "p": "Francis", "d": -1 }
    ]
   },
   {
    "name": "Pearl",
    "clues": [
     { "k": "cols", "p": "Francis", "d": 1 },
     { "k": "on", "t": "chair" }
    ]
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "on", "t": "bench" }
    ]
   }
  ],
  "victim": "Venetia",
  "every": true,
  "par": { "tier": 4, "score": 50 }
 },
 {
  "id": 31,
  "building": "Rose Library",
  "scene": "First Floor",
  "kind": "Library",
  "difficulty": "Easy",
  "story": "The 24/7 space never closes. For Venus, everything just did.",
  "size": 8,
  "rooms": [
   { "id": "A", "name": "24/7 Space", "floor": "lilac" },
   { "id": "B", "name": "Starbucks Cafe", "floor": "wood" },
   { "id": "C", "name": "Entrance Hall", "floor": "tile" },
   { "id": "D", "name": "Library Desk", "floor": "court", "prep": "at the" },
   { "id": "E", "name": "Makery", "floor": "concrete" },
   { "id": "F", "name": "Anatomy Room", "floor": "mint" }
  ],
  "map": [
   "AAAABBBB",
   "AAAABBBB",
   "CCCCBBBB",
   "CCCCDDDD",
   "CCCCDDDD",
   "EEEEFFFF",
   "EEEEFFFF",
   "EEEEFFFF"
  ],
  "floor": [
   1,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "table", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 1, "c": 2, "h": 1, "w": 1 },
   { "t": "desk", "r": 4, "c": 5, "h": 1, "w": 1 },
   { "t": "register", "r": 4, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 5, "h": 1, "w": 1 },
   { "t": "table", "r": 6, "c": 2, "h": 1, "w": 1 },
   { "t": "workstation", "r": 7, "c": 0, "h": 1, "w": 1 },
   { "t": "printer", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "crate", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "table", "r": 2, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 4, "h": 1, "w": 1 },
   { "t": "counter", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "plant", "r": 2, "c": 7, "h": 1, "w": 1 },
   { "t": "labtable", "r": 5, "c": 6, "h": 2, "w": 1 },
   { "t": "chair", "r": 6, "c": 7, "h": 1, "w": 1 },
   { "t": "workstation", "r": 5, "c": 4, "h": 1, "w": 1 },
   { "t": "plant", "r": 4, "c": 0, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "bench", "r": 3, "c": 3, "h": 2, "w": 1 },
   { "t": "turnstile", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "carpet", "r": 3, "c": 1, "h": 1, "w": 2 }
  ],
  "people": [
   {
    "name": "Alexander",
    "clues": [
     { "k": "sameobj", "p": "Bruce" },
     { "k": "cols", "p": "Helen", "d": 2 }
    ]
   },
   {
    "name": "Bruce",
    "clues": [
     { "k": "on", "t": "chair" }
    ]
   },
   {
    "name": "George",
    "clues": [
     { "k": "beside", "t": "bench" }
    ]
   },
   {
    "name": "Helen",
    "clues": [
     { "k": "beside", "t": "whiteboard" }
    ]
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "sameobj", "p": "Nellie" }
    ]
   },
   {
    "name": "John",
    "clues": [
     { "k": "alone" }
    ]
   },
   {
    "name": "Nellie",
    "clues": [
     { "k": "rows", "p": "John", "d": 7 }
    ]
   }
  ],
  "victim": "Venus",
  "par": { "tier": 3, "score": 22 }
 },
 {
  "id": 32,
  "building": "Rose Library",
  "scene": "Second Floor",
  "kind": "Library",
  "difficulty": "Medium",
  "story": "Every group study room is reserved until midnight, and one of them is now a crime scene. Verena had the four o'clock slot.",
  "size": 8,
  "rooms": [
   { "id": "A", "name": "Quiet Stacks", "floor": "wood" },
   { "id": "B", "name": "Hallway", "floor": "tile" },
   { "id": "C", "name": "Room 2300", "floor": "lilac", "prep": "in" },
   { "id": "D", "name": "Computer Commons", "floor": "sky" },
   { "id": "E", "name": "Reading Lounge", "floor": "rose" },
   { "id": "F", "name": "Room 2302", "floor": "mint", "prep": "in" }
  ],
  "map": [
   "AAAABCCC",
   "AAAABCCC",
   "AAAABCCC",
   "DDDDBEEE",
   "DDDDBEEE",
   "DDDDBEEE",
   "FFFFBEEE",
   "FFFFBEEE"
  ],
  "floor": [
   2,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "table", "r": 7, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 6, "c": 3, "h": 1, "w": 1 },
   { "t": "bench", "r": 3, "c": 4, "h": 2, "w": 1 },
   { "t": "plant", "r": 5, "c": 4, "h": 1, "w": 1 },
   { "t": "table", "r": 1, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 2, "c": 7, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 2, "c": 0, "h": 1, "w": 2 },
   { "t": "chair", "r": 1, "c": 2, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 0, "c": 0, "h": 1, "w": 2 },
   { "t": "bookshelf", "r": 2, "c": 3, "h": 1, "w": 1 },
   { "t": "workstation", "r": 4, "c": 0, "h": 1, "w": 1 },
   { "t": "printer", "r": 3, "c": 3, "h": 1, "w": 1 },
   { "t": "workstation", "r": 5, "c": 0, "h": 1, "w": 1 },
   { "t": "workstation", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "table", "r": 4, "c": 6, "h": 2, "w": 1 },
   { "t": "chair", "r": 4, "c": 7, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 3, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 5, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 5, "c": 7, "h": 1, "w": 1 },
   { "t": "carpet", "r": 6, "c": 7, "h": 2, "w": 1 },
   { "t": "plant", "r": 3, "c": 7, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Conrad",
    "clues": [
     { "k": "on", "t": "bench" }
    ]
   },
   {
    "name": "Doris",
    "clues": [
     { "k": "beside", "t": "carpet" },
     { "k": "cols", "p": "Francis", "d": 4 }
    ]
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "sameobj", "p": "Joanne" }
    ]
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "east", "p": "Francis" }
    ]
   },
   {
    "name": "Joanne",
    "clues": [
     { "k": "sameobj", "p": "Francis" }
    ]
   },
   {
    "name": "Katherine",
    "clues": [
     { "k": "cols", "p": "Conrad", "d": 3 }
    ]
   },
   {
    "name": "Robert",
    "clues": [
     { "k": "rows", "p": "Inez", "d": -1 }
    ]
   }
  ],
  "victim": "Verena",
  "par": { "tier": 3, "score": 26 }
 },
 {
  "id": 33,
  "building": "Rose Library",
  "scene": "Third Floor",
  "kind": "Library",
  "difficulty": "Medium",
  "story": "The Flex Space has the best view on East Campus. It was the last thing Verity saw.",
  "size": 8,
  "rooms": [
   { "id": "A", "name": "Flex Space", "floor": "rose" },
   { "id": "B", "name": "Hallway", "floor": "tile" },
   { "id": "C", "name": "Science Stacks", "floor": "wood" },
   { "id": "D", "name": "Window Nook", "floor": "concrete" },
   { "id": "E", "name": "Room 3310", "floor": "lilac", "prep": "in" },
   { "id": "F", "name": "Room 3312", "floor": "mint", "prep": "in" }
  ],
  "map": [
   "AAABCCCC",
   "AAABCCCC",
   "AAABCCCC",
   "AAABDDDD",
   "AAABDDDD",
   "EEEBDDDD",
   "EEEBFFFF",
   "EEEBFFFF"
  ],
  "floor": [
   3,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "table", "r": 6, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 6, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 6, "c": 5, "h": 1, "w": 1 },
   { "t": "bench", "r": 1, "c": 3, "h": 2, "w": 1 },
   { "t": "plant", "r": 5, "c": 3, "h": 1, "w": 1 },
   { "t": "table", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 1, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 0, "c": 7, "h": 2, "w": 1 },
   { "t": "chair", "r": 2, "c": 7, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "workstation", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "sofa", "r": 3, "c": 7, "h": 2, "w": 1 },
   { "t": "carpet", "r": 4, "c": 5, "h": 1, "w": 2 },
   { "t": "table", "r": 5, "c": 5, "h": 1, "w": 1 },
   { "t": "plant", "r": 3, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 6, "h": 1, "w": 1 },
   { "t": "tv", "r": 5, "c": 7, "h": 1, "w": 1 },
   { "t": "table", "r": 2, "c": 1, "h": 2, "w": 1 },
   { "t": "chair", "r": 1, "c": 1, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 1, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 0, "c": 2, "h": 1, "w": 1 },
   { "t": "carpet", "r": 2, "c": 2, "h": 2, "w": 1 },
   { "t": "plant", "r": 1, "c": 0, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Anthony",
    "clues": [
     { "k": "sameobj", "p": "Bernice" }
    ]
   },
   {
    "name": "Bernice",
    "clues": [
     { "k": "on", "t": "chair" }
    ]
   },
   {
    "name": "Henry",
    "clues": [
     { "k": "cols", "p": "Paul", "d": -1 }
    ]
   },
   {
    "name": "James",
    "clues": [
     { "k": "beside", "t": "table" },
     { "k": "north", "p": "Anthony" }
    ]
   },
   {
    "name": "Paul",
    "clues": [
     { "k": "rows", "p": "Tyler", "d": 5 },
     { "k": "beside", "t": "plant" }
    ]
   },
   {
    "name": "Russell",
    "clues": [
     { "k": "beside", "t": "chair" },
     { "k": "room", "room": "A" }
    ]
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "sameobj", "p": "Anthony" }
    ]
   }
  ],
  "victim": "Verity",
  "par": { "tier": 3, "score": 24 }
 },
 {
  "id": 34,
  "building": "Hanson Hall",
  "scene": "First Floor",
  "kind": "Residence hall",
  "difficulty": "Medium",
  "story": "Somebody pulled the fire alarm at Hanson. Vernie was the only one who did not leave.",
  "size": 9,
  "rooms": [
   { "id": "A", "name": "Suite 101", "floor": "wood", "prep": "in" },
   { "id": "B", "name": "Entry Hall", "floor": "tile" },
   { "id": "C", "name": "Laundry Room", "floor": "sky" },
   { "id": "D", "name": "Hall Office", "floor": "rose" },
   { "id": "E", "name": "Suite 103", "floor": "mint", "prep": "in" },
   { "id": "F", "name": "TV Lounge", "floor": "lilac" },
   { "id": "G", "name": "Vending Nook", "floor": "concrete" }
  ],
  "map": [
   "AAABCCCCC",
   "AAABCCCCC",
   "AAABDDDDD",
   "AAABDDDDD",
   "AAABEEEEE",
   "FFFBEEEEE",
   "FFFBEEEEE",
   "FFFBGGGGG",
   "FFFBGGGGG"
  ],
  "floor": [
   1,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "bench", "r": 3, "c": 3, "h": 2, "w": 1 },
   { "t": "plant", "r": 1, "c": 3, "h": 1, "w": 1 },
   { "t": "washer", "r": 1, "c": 7, "h": 1, "w": 1 },
   { "t": "table", "r": 0, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 8, "h": 1, "w": 1 },
   { "t": "washer", "r": 0, "c": 4, "h": 1, "w": 1 },
   { "t": "vending", "r": 7, "c": 4, "h": 1, "w": 1 },
   { "t": "bench", "r": 8, "c": 4, "h": 1, "w": 2 },
   { "t": "plant", "r": 8, "c": 8, "h": 1, "w": 1 },
   { "t": "turnstile", "r": 7, "c": 8, "h": 1, "w": 1 },
   { "t": "desk", "r": 3, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 7, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 3, "c": 4, "h": 1, "w": 1 },
   { "t": "plant", "r": 2, "c": 8, "h": 1, "w": 1 },
   { "t": "pooltable", "r": 6, "c": 1, "h": 2, "w": 1 },
   { "t": "arcade", "r": 8, "c": 1, "h": 1, "w": 1 },
   { "t": "sofa", "r": 5, "c": 0, "h": 2, "w": 1 },
   { "t": "chair", "r": 8, "c": 0, "h": 1, "w": 1 },
   { "t": "bed", "r": 3, "c": 0, "h": 2, "w": 1 },
   { "t": "tv", "r": 3, "c": 2, "h": 1, "w": 1 },
   { "t": "bed", "r": 0, "c": 0, "h": 1, "w": 2 },
   { "t": "sofa", "r": 1, "c": 0, "h": 2, "w": 1 },
   { "t": "dresser", "r": 4, "c": 1, "h": 1, "w": 1 },
   { "t": "carpet", "r": 1, "c": 1, "h": 2, "w": 1 },
   { "t": "bed", "r": 4, "c": 8, "h": 2, "w": 1 },
   { "t": "tv", "r": 4, "c": 6, "h": 1, "w": 1 },
   { "t": "sofa", "r": 6, "c": 6, "h": 1, "w": 2 },
   { "t": "dresser", "r": 6, "c": 4, "h": 1, "w": 1 },
   { "t": "carpet", "r": 5, "c": 5, "h": 1, "w": 2 },
   { "t": "plant", "r": 6, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 8, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Agness",
    "clues": [
     { "k": "beside", "t": "bookshelf" }
    ]
   },
   {
    "name": "Bernice",
    "clues": [
     { "k": "beside", "t": "chair" }
    ]
   },
   {
    "name": "Dorothy",
    "clues": [
     { "k": "room", "room": "B" }
    ]
   },
   {
    "name": "Henry",
    "clues": [
     { "k": "room", "room": "A" }
    ]
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "room", "room": "E" },
     { "k": "on", "t": "carpet" }
    ]
   },
   {
    "name": "Julian",
    "clues": [
     { "k": "rows", "p": "Henry", "d": -3 }
    ]
   },
   {
    "name": "Katherine",
    "clues": [
     { "k": "sameobj", "p": "Inez" }
    ]
   },
   {
    "name": "Wallace",
    "clues": [
     { "k": "sameobj", "p": "Dorothy" }
    ]
   }
  ],
  "victim": "Vernie",
  "par": { "tier": 4, "score": 26 }
 },
 {
  "id": 35,
  "building": "Hanson Hall",
  "scene": "Second Floor",
  "kind": "Residence hall",
  "difficulty": "Medium",
  "story": "Six roommates, one living room, and a very long argument about dishes. Verne lost.",
  "size": 9,
  "rooms": [
   { "id": "A", "name": "Room 201", "floor": "wood", "prep": "in" },
   { "id": "B", "name": "Hallway", "floor": "tile" },
   { "id": "C", "name": "Living Room", "floor": "lilac" },
   { "id": "D", "name": "Room 203", "floor": "rose", "prep": "in" },
   { "id": "E", "name": "Study Nook", "floor": "mint" },
   { "id": "F", "name": "Room 205", "floor": "sky", "prep": "in" },
   { "id": "G", "name": "Room 207", "floor": "court", "prep": "in" }
  ],
  "map": [
   "AAAABCCCC",
   "AAAABCCCC",
   "AAAABCCCC",
   "DDDDBEEEE",
   "DDDDBEEEE",
   "DDDDBBBBB",
   "FFFFBGGGG",
   "FFFFBGGGG",
   "FFFFBGGGG"
  ],
  "floor": [
   2,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "table", "r": 3, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 6, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 4, "c": 6, "h": 1, "w": 1 },
   { "t": "bed", "r": 0, "c": 0, "h": 1, "w": 2 },
   { "t": "desk", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "bed", "r": 0, "c": 3, "h": 2, "w": 1 },
   { "t": "wardrobe", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "dresser", "r": 2, "c": 3, "h": 1, "w": 1 },
   { "t": "bed", "r": 4, "c": 0, "h": 2, "w": 1 },
   { "t": "desk", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "bed", "r": 4, "c": 3, "h": 2, "w": 1 },
   { "t": "wardrobe", "r": 3, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 1, "h": 1, "w": 1 },
   { "t": "dresser", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "bed", "r": 6, "c": 0, "h": 2, "w": 1 },
   { "t": "desk", "r": 6, "c": 3, "h": 1, "w": 1 },
   { "t": "bed", "r": 8, "c": 1, "h": 1, "w": 2 },
   { "t": "wardrobe", "r": 6, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 3, "h": 1, "w": 1 },
   { "t": "dresser", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "sofa", "r": 2, "c": 6, "h": 1, "w": 2 },
   { "t": "carpet", "r": 1, "c": 6, "h": 1, "w": 2 },
   { "t": "table", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "plant", "r": 2, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 5, "h": 1, "w": 1 },
   { "t": "tv", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "bed", "r": 7, "c": 5, "h": 2, "w": 1 },
   { "t": "desk", "r": 6, "c": 5, "h": 1, "w": 1 },
   { "t": "bed", "r": 6, "c": 7, "h": 1, "w": 2 },
   { "t": "wardrobe", "r": 7, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 6, "h": 1, "w": 1 },
   { "t": "dresser", "r": 8, "c": 8, "h": 1, "w": 1 },
   { "t": "bench", "r": 6, "c": 4, "h": 2, "w": 1 },
   { "t": "plant", "r": 0, "c": 4, "h": 1, "w": 1 },
   { "t": "vending", "r": 5, "c": 8, "h": 1, "w": 1 },
   { "t": "cooler", "r": 5, "c": 4, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Charles",
    "clues": [
     { "k": "beside", "t": "vending" },
     { "k": "west", "p": "Edith" }
    ]
   },
   {
    "name": "Edith",
    "clues": [
     { "k": "beside", "t": "carpet" }
    ]
   },
   {
    "name": "Helen",
    "clues": [
     { "k": "sameobj", "p": "Raus" }
    ]
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "on", "t": "chair" }
    ]
   },
   {
    "name": "Jonathan",
    "clues": [
     { "k": "rows", "p": "Raus", "d": -2 }
    ]
   },
   {
    "name": "Linda",
    "clues": [
     { "k": "corner" },
     { "k": "cols", "p": "Inez", "d": 4 }
    ]
   },
   {
    "name": "Paul",
    "clues": [
     { "k": "room", "room": "D" }
    ]
   },
   {
    "name": "Raus",
    "clues": [
     { "k": "sameobj", "p": "Linda" }
    ]
   }
  ],
  "victim": "Verne",
  "par": { "tier": 5, "score": 41 }
 },
 {
  "id": 36,
  "building": "Hanson Hall",
  "scene": "Third Floor",
  "kind": "Residence hall",
  "difficulty": "Hard",
  "story": "The third floor talent show had a magician, a tuba, and a disappearing act by Veronica that nobody can explain.",
  "size": 9,
  "rooms": [
   { "id": "A", "name": "Common Room", "floor": "wood" },
   { "id": "B", "name": "Hallway", "floor": "tile" },
   { "id": "C", "name": "Room 305", "floor": "rose", "prep": "in" },
   { "id": "D", "name": "Room 301", "floor": "lilac", "prep": "in" },
   { "id": "E", "name": "Room 307", "floor": "court", "prep": "in" },
   { "id": "F", "name": "Room 303", "floor": "mint", "prep": "in" },
   { "id": "G", "name": "Kitchenette", "floor": "sky" }
  ],
  "map": [
   "AAAABCCCC",
   "AAAABCCCC",
   "AAAABCCCC",
   "DDDDBEEEE",
   "DDDDBEEEE",
   "DDDDBEEEE",
   "FFFFBGGGG",
   "FFFFBGGGG",
   "FFFFBGGGG"
  ],
  "floor": [
   3,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "bench", "r": 5, "c": 4, "h": 2, "w": 1 },
   { "t": "plant", "r": 7, "c": 4, "h": 1, "w": 1 },
   { "t": "cooler", "r": 1, "c": 4, "h": 1, "w": 1 },
   { "t": "bed", "r": 3, "c": 1, "h": 1, "w": 2 },
   { "t": "desk", "r": 4, "c": 0, "h": 1, "w": 1 },
   { "t": "bed", "r": 4, "c": 3, "h": 2, "w": 1 },
   { "t": "wardrobe", "r": 5, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 1, "h": 1, "w": 1 },
   { "t": "dresser", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "bed", "r": 8, "c": 0, "h": 1, "w": 2 },
   { "t": "desk", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "bed", "r": 6, "c": 2, "h": 1, "w": 2 },
   { "t": "wardrobe", "r": 7, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 0, "h": 1, "w": 1 },
   { "t": "dresser", "r": 8, "c": 2, "h": 1, "w": 1 },
   { "t": "bed", "r": 0, "c": 5, "h": 2, "w": 1 },
   { "t": "desk", "r": 1, "c": 8, "h": 1, "w": 1 },
   { "t": "bed", "r": 2, "c": 7, "h": 1, "w": 2 },
   { "t": "wardrobe", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 8, "h": 1, "w": 1 },
   { "t": "dresser", "r": 2, "c": 6, "h": 1, "w": 1 },
   { "t": "piano", "r": 2, "c": 2, "h": 1, "w": 2 },
   { "t": "spotlight", "r": 0, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "stove", "r": 6, "c": 6, "h": 1, "w": 1 },
   { "t": "fridge", "r": 8, "c": 5, "h": 1, "w": 1 },
   { "t": "table", "r": 7, "c": 6, "h": 1, "w": 1 },
   { "t": "counter", "r": 6, "c": 7, "h": 1, "w": 2 },
   { "t": "chair", "r": 8, "c": 6, "h": 1, "w": 1 },
   { "t": "bed", "r": 5, "c": 6, "h": 1, "w": 2 },
   { "t": "desk", "r": 3, "c": 5, "h": 1, "w": 1 },
   { "t": "bed", "r": 3, "c": 6, "h": 1, "w": 2 },
   { "t": "wardrobe", "r": 5, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 5, "h": 1, "w": 1 },
   { "t": "dresser", "r": 5, "c": 5, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Edith",
    "clues": [
     { "k": "sameobj", "p": "Otto" }
    ]
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "cols", "p": "Katherine", "d": 2 },
     { "k": "rows", "p": "Margaret", "d": -3 }
    ]
   },
   {
    "name": "Henry",
    "clues": [
     { "k": "room", "room": "D" }
    ]
   },
   {
    "name": "Julian",
    "clues": [
     { "k": "beside", "t": "dresser" },
     { "k": "sameobj", "p": "Edith" }
    ]
   },
   {
    "name": "Katherine",
    "clues": [
     { "k": "room", "room": "F" }
    ]
   },
   {
    "name": "Margaret",
    "clues": [
     { "k": "beside", "t": "stove" },
     { "k": "west", "p": "Julian" }
    ]
   },
   {
    "name": "Otto",
    "clues": [
     { "k": "north", "p": "Katherine" },
     { "k": "sameobj", "p": "Henry" }
    ]
   },
   {
    "name": "Pearl",
    "clues": [
     { "k": "beside", "t": "spotlight" }
    ]
   }
  ],
  "victim": "Veronica",
  "par": { "tier": 5, "score": 44 }
 },
 {
  "id": 37,
  "building": "Dukes Dining",
  "scene": "First Floor",
  "kind": "Dining hall",
  "difficulty": "Hard",
  "story": "Breakfast for dinner has filled every table at Dukes Dining. Vickie asked for eggs over easy and got something harder.",
  "size": 9,
  "rooms": [
   { "id": "A", "name": "Noodle Counter", "floor": "court", "prep": "at the" },
   { "id": "B", "name": "Kitchen", "floor": "sky" },
   { "id": "C", "name": "Front Patio", "floor": "path", "prep": "on the" },
   { "id": "D", "name": "Entrance Hall", "floor": "concrete" },
   { "id": "E", "name": "Main Dining Area", "floor": "wood" },
   { "id": "F", "name": "Pizza Counter", "floor": "rose", "prep": "at the" },
   { "id": "G", "name": "Walk-In Pantry", "floor": "tile" }
  ],
  "map": [
   "AAABBBCCC",
   "AAABBBCCC",
   "AAABBBCCC",
   "DDDBBBCCC",
   "DDDEEEEFF",
   "DDDEEEEFF",
   "GGGEEEEFF",
   "GGGEEEEFF",
   "GGGEEEEFF"
  ],
  "floor": [
   1,
   2
  ],
  "empty": [],
  "objects": [
   { "t": "counter", "r": 1, "c": 2, "h": 2, "w": 1 },
   { "t": "register", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 2, "h": 1, "w": 1 },
   { "t": "vending", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "bench", "r": 3, "c": 1, "h": 1, "w": 2 },
   { "t": "plant", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "turnstile", "r": 4, "c": 0, "h": 1, "w": 1 },
   { "t": "crate", "r": 7, "c": 2, "h": 1, "w": 1 },
   { "t": "crate", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 7, "c": 0, "h": 1, "w": 1 },
   { "t": "counter", "r": 4, "c": 8, "h": 2, "w": 1 },
   { "t": "register", "r": 7, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 8, "h": 1, "w": 1 },
   { "t": "stove", "r": 1, "c": 3, "h": 1, "w": 1 },
   { "t": "fridge", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "table", "r": 3, "c": 4, "h": 1, "w": 1 },
   { "t": "counter", "r": 2, "c": 5, "h": 2, "w": 1 },
   { "t": "chair", "r": 2, "c": 4, "h": 1, "w": 1 },
   { "t": "table", "r": 1, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 8, "h": 1, "w": 1 },
   { "t": "flowers", "r": 3, "c": 6, "h": 1, "w": 1 },
   { "t": "table", "r": 5, "c": 4, "h": 2, "w": 1 },
   { "t": "chair", "r": 6, "c": 5, "h": 1, "w": 1 },
   { "t": "table", "r": 8, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 4, "h": 1, "w": 1 },
   { "t": "plant", "r": 4, "c": 6, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Althea",
    "clues": [
     { "k": "north", "p": "Nellie" }
    ]
   },
   {
    "name": "Bruce",
    "clues": [
     { "k": "room", "room": "G" }
    ]
   },
   {
    "name": "Conrad",
    "clues": [
     { "k": "rows", "p": "Tyler", "d": -2 },
     { "k": "sameobj", "p": "Tyler" }
    ]
   },
   {
    "name": "Jonathan",
    "clues": [
     { "k": "room", "room": "D" },
     { "k": "cols", "p": "Bruce", "d": -1 }
    ]
   },
   {
    "name": "Nellie",
    "clues": [
     { "k": "beside", "t": "chair" },
     { "k": "cols", "p": "Tyler", "d": -1 }
    ]
   },
   {
    "name": "Otto",
    "clues": [
     { "k": "room", "room": "A" }
    ]
   },
   {
    "name": "Ronald",
    "clues": [
     { "k": "same", "p": "Althea" }
    ]
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "sameobj", "p": "Althea" }
    ]
   }
  ],
  "victim": "Vickie",
  "par": { "tier": 5, "score": 36 }
 },
 {
  "id": 38,
  "building": "Dukes Dining",
  "scene": "Second Floor",
  "kind": "Dining hall",
  "difficulty": "Hard",
  "story": "Upstairs is where people go to eat in peace. Viggo found all the peace there is.",
  "size": 10,
  "rooms": [
   { "id": "A", "name": "Booth Corner", "floor": "rose" },
   { "id": "B", "name": "Roof Deck", "floor": "path", "prep": "on the" },
   { "id": "C", "name": "Upstairs Dining Room", "floor": "wood" },
   { "id": "D", "name": "Private Dining Room", "floor": "lilac" },
   { "id": "E", "name": "Dish Room", "floor": "sky" },
   { "id": "F", "name": "Stair Landing", "floor": "tile" },
   { "id": "G", "name": "Study Tables", "floor": "mint" }
  ],
  "map": [
   "AAAABBBBBB",
   "AAAABBBBBB",
   "AAAACCCCCC",
   "AAAACCCCCC",
   "DDDDCCCCCC",
   "DDDDCCCCCC",
   "DDDDEEEEEE",
   "FFFFEEEEEE",
   "FFFFGGGGGG",
   "FFFFGGGGGG"
  ],
  "floor": [
   2,
   2
  ],
  "empty": [],
  "objects": [
   { "t": "table", "r": 1, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 8, "h": 1, "w": 1 },
   { "t": "flowers", "r": 1, "c": 4, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "table", "r": 5, "c": 1, "h": 1, "w": 2 },
   { "t": "chair", "r": 5, "c": 0, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 4, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 2, "h": 1, "w": 1 },
   { "t": "tv", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "stove", "r": 6, "c": 5, "h": 1, "w": 1 },
   { "t": "fridge", "r": 7, "c": 6, "h": 1, "w": 1 },
   { "t": "table", "r": 7, "c": 5, "h": 1, "w": 1 },
   { "t": "counter", "r": 6, "c": 4, "h": 2, "w": 1 },
   { "t": "chair", "r": 7, "c": 8, "h": 1, "w": 1 },
   { "t": "statue", "r": 9, "c": 1, "h": 1, "w": 1 },
   { "t": "bench", "r": 7, "c": 0, "h": 1, "w": 2 },
   { "t": "flowers", "r": 8, "c": 3, "h": 1, "w": 1 },
   { "t": "plant", "r": 7, "c": 3, "h": 1, "w": 1 },
   { "t": "table", "r": 9, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 5, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 9, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 6, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 8, "c": 9, "h": 1, "w": 1 },
   { "t": "table", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "counter", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "table", "r": 2, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 3, "h": 1, "w": 1 },
   { "t": "register", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "plant", "r": 3, "c": 2, "h": 1, "w": 1 },
   { "t": "table", "r": 3, "c": 7, "h": 2, "w": 1 },
   { "t": "chair", "r": 3, "c": 6, "h": 1, "w": 1 },
   { "t": "table", "r": 3, "c": 5, "h": 2, "w": 1 },
   { "t": "table", "r": 5, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "plant", "r": 4, "c": 9, "h": 1, "w": 1 },
   { "t": "register", "r": 5, "c": 7, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Anthony",
    "clues": [
     { "k": "same", "p": "Mills" }
    ]
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "bare" }
    ]
   },
   {
    "name": "George",
    "clues": [
     { "k": "south", "p": "Tyler" }
    ]
   },
   {
    "name": "John",
    "clues": [
     { "k": "cols", "p": "Tyler", "d": 9 },
     { "k": "rows", "p": "Mills", "d": 7 }
    ]
   },
   {
    "name": "Lois",
    "clues": [
     { "k": "sameobj", "p": "Anthony" },
     { "k": "room", "room": "A" }
    ]
   },
   {
    "name": "Mills",
    "clues": [
     { "k": "east", "p": "Robert" },
     { "k": "corner" }
    ]
   },
   {
    "name": "Robert",
    "clues": [
     { "k": "rows", "p": "Francis", "d": 7 },
     { "k": "notbeside", "t": "plant" }
    ]
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "sameobj", "p": "Lois" }
    ]
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "beside", "t": "chair" }
    ]
   }
  ],
  "victim": "Viggo",
  "par": { "tier": 5, "score": 46 }
 },
 {
  "id": 39,
  "building": "Alumnae Hall",
  "scene": "First Floor",
  "kind": "Historic hall",
  "difficulty": "Hard",
  "story": "Homecoming brunch in Alumnae Hall, with silver trays, old friends, and older grudges. Vilma had one of each.",
  "size": 10,
  "rooms": [
   { "id": "A", "name": "East Porch", "floor": "path", "prep": "on the" },
   { "id": "B", "name": "Reception Room", "floor": "wood" },
   { "id": "C", "name": "Dining Room", "floor": "court" },
   { "id": "D", "name": "Entry Hall", "floor": "tile" },
   { "id": "E", "name": "Front Parlor", "floor": "lilac" },
   { "id": "F", "name": "Portrait Gallery", "floor": "rose" },
   { "id": "G", "name": "Pantry", "floor": "sky" }
  ],
  "map": [
   "AABBBBCCCC",
   "AABBBBCCCC",
   "AABBBBCCCC",
   "AABBBBCCCC",
   "AABBBBCCCC",
   "DDDDDDDDDD",
   "EEEFFFDGGG",
   "EEEFFFDGGG",
   "EEEFFFDGGG",
   "EEEFFFDGGG"
  ],
  "floor": [
   1,
   2
  ],
  "empty": [],
  "objects": [
   { "t": "table", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 1, "h": 1, "w": 1 },
   { "t": "sofa", "r": 7, "c": 2, "h": 2, "w": 1 },
   { "t": "carpet", "r": 7, "c": 1, "h": 2, "w": 1 },
   { "t": "table", "r": 7, "c": 0, "h": 1, "w": 1 },
   { "t": "plant", "r": 6, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "tv", "r": 9, "c": 2, "h": 1, "w": 1 },
   { "t": "display", "r": 9, "c": 3, "h": 1, "w": 1 },
   { "t": "bench", "r": 7, "c": 4, "h": 2, "w": 1 },
   { "t": "sculpture", "r": 8, "c": 3, "h": 1, "w": 1 },
   { "t": "statue", "r": 9, "c": 4, "h": 1, "w": 1 },
   { "t": "stove", "r": 7, "c": 7, "h": 1, "w": 1 },
   { "t": "fridge", "r": 8, "c": 7, "h": 1, "w": 1 },
   { "t": "table", "r": 8, "c": 8, "h": 1, "w": 1 },
   { "t": "counter", "r": 8, "c": 9, "h": 2, "w": 1 },
   { "t": "chair", "r": 9, "c": 8, "h": 1, "w": 1 },
   { "t": "bench", "r": 6, "c": 6, "h": 2, "w": 1 },
   { "t": "plant", "r": 9, "c": 6, "h": 1, "w": 1 },
   { "t": "vending", "r": 5, "c": 3, "h": 1, "w": 1 },
   { "t": "cooler", "r": 5, "c": 8, "h": 1, "w": 1 },
   { "t": "table", "r": 3, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "table", "r": 3, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 5, "h": 1, "w": 1 },
   { "t": "piano", "r": 4, "c": 2, "h": 1, "w": 2 },
   { "t": "carpet", "r": 1, "c": 3, "h": 2, "w": 2 },
   { "t": "lectern", "r": 1, "c": 2, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "table", "r": 1, "c": 7, "h": 2, "w": 1 },
   { "t": "chair", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "table", "r": 3, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 9, "h": 1, "w": 1 },
   { "t": "plant", "r": 4, "c": 7, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Alexander",
    "clues": [
     { "k": "corner" },
     { "k": "cols", "p": "Doris", "d": -4 }
    ]
   },
   {
    "name": "Clyde",
    "clues": [
     { "k": "sameobj", "p": "Katherine" }
    ]
   },
   {
    "name": "Doris",
    "clues": [
     { "k": "same", "p": "Walter" }
    ]
   },
   {
    "name": "Emmert",
    "clues": [
     { "k": "sameobj", "p": "Nellie" },
     { "k": "cols", "p": "Walter", "d": -7 }
    ]
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "west", "p": "Alexander" }
    ]
   },
   {
    "name": "James",
    "clues": [
     { "k": "rows", "p": "Alexander", "d": -1 }
    ]
   },
   {
    "name": "Katherine",
    "clues": [
     { "k": "beside", "t": "lectern" },
     { "k": "same", "p": "Francis" }
    ]
   },
   {
    "name": "Nellie",
    "clues": [
     { "k": "on", "t": "carpet" }
    ]
   },
   {
    "name": "Walter",
    "clues": [
     { "k": "sameobj", "p": "Francis" }
    ]
   }
  ],
  "victim": "Vilma",
  "par": { "tier": 4, "score": 54 }
 },
 {
  "id": 40,
  "building": "Alumnae Hall",
  "scene": "Second Floor",
  "kind": "Historic hall",
  "difficulty": "Expert",
  "story": "The offices upstairs have been locked since five. That did not help Vincent.",
  "size": 10,
  "rooms": [
   { "id": "A", "name": "Room 205", "floor": "wood", "prep": "in" },
   { "id": "B", "name": "Archive Closet", "floor": "concrete" },
   { "id": "C", "name": "Sitting Room", "floor": "mint" },
   { "id": "D", "name": "Room 201", "floor": "rose", "prep": "in" },
   { "id": "E", "name": "Hallway", "floor": "tile" },
   { "id": "F", "name": "Room 203", "floor": "lilac", "prep": "in" },
   { "id": "G", "name": "Room 207", "floor": "sky", "prep": "in" }
  ],
  "map": [
   "AAAAABBCCC",
   "AAAAABBCCC",
   "AAAAABBCCC",
   "DDDDDBBCCC",
   "DDDDDBBCCC",
   "DDDDDBBCCC",
   "EEEEEEEEEE",
   "FFFFFGGGGG",
   "FFFFFGGGGG",
   "FFFFFGGGGG"
  ],
  "floor": [
   2,
   2
  ],
  "empty": [],
  "objects": [
   { "t": "bench", "r": 6, "c": 1, "h": 1, "w": 2 },
   { "t": "plant", "r": 6, "c": 9, "h": 1, "w": 1 },
   { "t": "vending", "r": 6, "c": 8, "h": 1, "w": 1 },
   { "t": "cooler", "r": 6, "c": 3, "h": 1, "w": 1 },
   { "t": "crate", "r": 1, "c": 5, "h": 1, "w": 1 },
   { "t": "crate", "r": 3, "c": 5, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 5, "h": 1, "w": 1 },
   { "t": "desk", "r": 4, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 3, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 5, "c": 4, "h": 1, "w": 1 },
   { "t": "desk", "r": 3, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "plant", "r": 4, "c": 4, "h": 1, "w": 1 },
   { "t": "printer", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "carpet", "r": 4, "c": 1, "h": 2, "w": 1 },
   { "t": "desk", "r": 9, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 4, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 7, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 3, "h": 1, "w": 1 },
   { "t": "plant", "r": 8, "c": 0, "h": 1, "w": 1 },
   { "t": "printer", "r": 7, "c": 0, "h": 1, "w": 1 },
   { "t": "carpet", "r": 8, "c": 1, "h": 1, "w": 2 },
   { "t": "table", "r": 1, "c": 1, "h": 1, "w": 2 },
   { "t": "chair", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 3, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "tv", "r": 2, "c": 4, "h": 1, "w": 1 },
   { "t": "desk", "r": 7, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 7, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 9, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 8, "h": 1, "w": 1 },
   { "t": "plant", "r": 9, "c": 9, "h": 1, "w": 1 },
   { "t": "printer", "r": 9, "c": 8, "h": 1, "w": 1 },
   { "t": "carpet", "r": 8, "c": 6, "h": 1, "w": 2 },
   { "t": "sofa", "r": 1, "c": 9, "h": 2, "w": 1 },
   { "t": "carpet", "r": 1, "c": 8, "h": 2, "w": 1 },
   { "t": "sofa", "r": 2, "c": 7, "h": 2, "w": 1 },
   { "t": "table", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 7, "h": 1, "w": 1 },
   { "t": "tv", "r": 3, "c": 9, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Anthony",
    "clues": [
     { "k": "rows", "p": "Bernice", "d": -1 },
     { "k": "cols", "p": "Otto", "d": 6 }
    ]
   },
   {
    "name": "Bernice",
    "clues": [
     { "k": "cols", "p": "Edith", "d": -6 }
    ]
   },
   {
    "name": "Dorothy",
    "clues": [
     { "k": "notbeside", "t": "chair" },
     { "k": "sameobj", "p": "Katherine" }
    ]
   },
   {
    "name": "Edith",
    "clues": [
     { "k": "notsame", "p": "Joanne" }
    ]
   },
   {
    "name": "Joanne",
    "clues": [
     { "k": "north", "p": "Dorothy" },
     { "k": "corner" }
    ]
   },
   {
    "name": "Katherine",
    "clues": [
     { "k": "cols", "p": "Anthony", "d": -1 }
    ]
   },
   {
    "name": "Otto",
    "clues": [
     { "k": "sameobj", "p": "Dorothy" },
     { "k": "beside", "t": "table" }
    ]
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "beside", "t": "sofa" }
    ]
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "beside", "t": "desk" }
    ]
   }
  ],
  "victim": "Vincent",
  "par": { "tier": 4, "score": 60 }
 },
 {
  "id": 41,
  "building": "Apartments on Grace",
  "scene": "First Floor",
  "kind": "Apartments",
  "difficulty": "Medium",
  "story": "The lease says no parties. The party says otherwise. Vincenzo says nothing at all.",
  "size": 8,
  "rooms": [
   { "id": "A", "name": "Mail Room", "floor": "mint" },
   { "id": "B", "name": "Lobby", "floor": "path" },
   { "id": "C", "name": "Game Room", "floor": "lilac" },
   { "id": "D", "name": "Hallway", "floor": "tile" },
   { "id": "E", "name": "Management Office", "floor": "rose" },
   { "id": "F", "name": "Fitness Room", "floor": "concrete" }
  ],
  "map": [
   "AABBBCCC",
   "AABBBCCC",
   "AABBBCCC",
   "AABBBCCC",
   "DDDDDDDD",
   "EEEDFFFF",
   "EEEDFFFF",
   "EEEDFFFF"
  ],
  "floor": [
   1,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "crate", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "crate", "r": 1, "c": 1, "h": 1, "w": 1 },
   { "t": "desk", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 2, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 7, "c": 2, "h": 1, "w": 1 },
   { "t": "bench", "r": 4, "c": 4, "h": 1, "w": 2 },
   { "t": "plant", "r": 4, "c": 3, "h": 1, "w": 1 },
   { "t": "cooler", "r": 4, "c": 2, "h": 1, "w": 1 },
   { "t": "plant", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "bench", "r": 1, "c": 4, "h": 2, "w": 1 },
   { "t": "turnstile", "r": 1, "c": 3, "h": 1, "w": 1 },
   { "t": "carpet", "r": 2, "c": 3, "h": 2, "w": 1 },
   { "t": "pooltable", "r": 1, "c": 6, "h": 2, "w": 1 },
   { "t": "arcade", "r": 2, "c": 7, "h": 1, "w": 1 },
   { "t": "sofa", "r": 2, "c": 5, "h": 2, "w": 1 },
   { "t": "chair", "r": 0, "c": 6, "h": 1, "w": 1 },
   { "t": "weights", "r": 5, "c": 5, "h": 1, "w": 2 },
   { "t": "treadmill", "r": 6, "c": 7, "h": 1, "w": 1 },
   { "t": "mat", "r": 6, "c": 6, "h": 1, "w": 1 },
   { "t": "cooler", "r": 7, "c": 6, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Emmert",
    "clues": [
     { "k": "beside", "t": "plant" },
     { "k": "cols", "p": "Nellie", "d": -4 }
    ],
    "role": "student"
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "rows", "p": "Joanne", "d": 4 }
    ],
    "role": "staff"
   },
   {
    "name": "Joanne",
    "clues": [
     { "k": "north", "p": "Inez" }
    ],
    "role": "staff"
   },
   {
    "name": "Nellie",
    "clues": [
     { "k": "beside", "t": "treadmill" }
    ],
    "role": "professor"
   },
   {
    "name": "Paul",
    "clues": [
     { "k": "beside", "t": "desk" },
     { "k": "on", "t": "chair" }
    ],
    "role": "staff"
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "on", "t": "sofa" },
     { "k": "north", "p": "Emmert" }
    ],
    "role": "student"
   },
   {
    "name": "Wallace",
    "clues": [
     { "k": "beside", "t": "bench" }
    ],
    "role": "staff"
   }
  ],
  "victim": "Vincenzo",
  "only": { "A": "staff", "E": "staff" },
  "victimRole": "staff",
  "par": { "tier": 3, "score": 23 }
 },
 {
  "id": 42,
  "building": "Apartments on Grace",
  "scene": "Second Floor",
  "kind": "Apartments",
  "difficulty": "Medium",
  "story": "Somebody has burned the popcorn again. By the time the smoke clears, Viola is on the floor.",
  "size": 9,
  "rooms": [
   { "id": "A", "name": "Study Room", "floor": "lilac" },
   { "id": "B", "name": "Kitchen 210", "floor": "sky", "prep": "in" },
   { "id": "C", "name": "Apartment 210", "floor": "wood", "prep": "in" },
   { "id": "D", "name": "Supply Closet", "floor": "concrete" },
   { "id": "E", "name": "Hallway", "floor": "tile" },
   { "id": "F", "name": "Apartment 212", "floor": "rose", "prep": "in" },
   { "id": "G", "name": "Kitchen 212", "floor": "mint", "prep": "in" }
  ],
  "map": [
   "AAAAABBBB",
   "AAAAABBBB",
   "CCCCCBBBB",
   "CCCCCDDDD",
   "CCCCCDDDD",
   "EEEEEEEEE",
   "FFFFFGGGG",
   "FFFFFGGGG",
   "FFFFFGGGG"
  ],
  "floor": [
   2,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "crate", "r": 3, "c": 6, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 3, "c": 7, "h": 1, "w": 1 },
   { "t": "bench", "r": 5, "c": 7, "h": 1, "w": 2 },
   { "t": "plant", "r": 5, "c": 0, "h": 1, "w": 1 },
   { "t": "table", "r": 0, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 2, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "stove", "r": 2, "c": 6, "h": 1, "w": 1 },
   { "t": "fridge", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "table", "r": 1, "c": 7, "h": 1, "w": 1 },
   { "t": "counter", "r": 0, "c": 8, "h": 2, "w": 1 },
   { "t": "chair", "r": 1, "c": 6, "h": 1, "w": 1 },
   { "t": "stove", "r": 8, "c": 5, "h": 1, "w": 1 },
   { "t": "fridge", "r": 6, "c": 5, "h": 1, "w": 1 },
   { "t": "table", "r": 8, "c": 8, "h": 1, "w": 1 },
   { "t": "counter", "r": 6, "c": 7, "h": 1, "w": 2 },
   { "t": "chair", "r": 7, "c": 8, "h": 1, "w": 1 },
   { "t": "bed", "r": 4, "c": 0, "h": 1, "w": 2 },
   { "t": "tv", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "bed", "r": 2, "c": 3, "h": 1, "w": 2 },
   { "t": "sofa", "r": 4, "c": 2, "h": 1, "w": 2 },
   { "t": "dresser", "r": 3, "c": 4, "h": 1, "w": 1 },
   { "t": "carpet", "r": 3, "c": 1, "h": 1, "w": 2 },
   { "t": "bed", "r": 6, "c": 3, "h": 1, "w": 2 },
   { "t": "tv", "r": 8, "c": 2, "h": 1, "w": 1 },
   { "t": "sofa", "r": 8, "c": 0, "h": 1, "w": 2 },
   { "t": "dresser", "r": 7, "c": 0, "h": 1, "w": 1 },
   { "t": "carpet", "r": 7, "c": 1, "h": 1, "w": 2 },
   { "t": "plant", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 3, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Althea",
    "clues": [
     { "k": "beside", "t": "fridge" }
    ],
    "role": "student"
   },
   {
    "name": "James",
    "clues": [
     { "k": "east", "p": "Walter" },
     { "k": "beside", "t": "chair" }
    ],
    "role": "student"
   },
   {
    "name": "Nellie",
    "clues": [
     { "k": "cols", "p": "Otto", "d": 3 }
    ],
    "role": "staff"
   },
   {
    "name": "Otto",
    "clues": [
     { "k": "beside", "t": "sofa" }
    ],
    "role": "student"
   },
   {
    "name": "Pearl",
    "clues": [
     { "k": "on", "t": "sofa" }
    ],
    "role": "student"
   },
   {
    "name": "Sheary",
    "clues": [
     { "k": "cols", "p": "Otto", "d": 2 },
     { "k": "rows", "p": "Walter", "d": 5 }
    ],
    "role": "student"
   },
   {
    "name": "Walter",
    "clues": [
     { "k": "notbeside", "t": "crate" },
     { "k": "corner" }
    ],
    "role": "staff"
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "beside", "t": "stove" }
    ],
    "role": "student"
   }
  ],
  "victim": "Viola",
  "only": { "D": "staff" },
  "victimRole": "professor",
  "par": { "tier": 4, "score": 35 }
 },
 {
  "id": 43,
  "building": "Apartments on Grace",
  "scene": "Third Floor",
  "kind": "Apartments",
  "difficulty": "Medium",
  "story": "Laundry day on the third floor. Violeta left the dryer running and never came back for the towels.",
  "size": 9,
  "rooms": [
   { "id": "A", "name": "Boiler Room", "floor": "concrete" },
   { "id": "B", "name": "Apartment 310", "floor": "wood", "prep": "in" },
   { "id": "C", "name": "Apartment 314", "floor": "mint", "prep": "in" },
   { "id": "D", "name": "Laundry Room", "floor": "sky" },
   { "id": "E", "name": "Hallway", "floor": "tile" },
   { "id": "F", "name": "Apartment 312", "floor": "rose", "prep": "in" },
   { "id": "G", "name": "Sky Lounge", "floor": "lilac" }
  ],
  "map": [
   "AAAABBBBB",
   "AAAABBBBB",
   "CCCCBBBBB",
   "CCCCDDDDD",
   "CCCCDDDDD",
   "EEEEEEEEE",
   "FFFFFGGGG",
   "FFFFFGGGG",
   "FFFFFGGGG"
  ],
  "floor": [
   3,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "crate", "r": 0, "c": 2, "h": 1, "w": 1 },
   { "t": "crate", "r": 1, "c": 3, "h": 1, "w": 1 },
   { "t": "bench", "r": 5, "c": 2, "h": 1, "w": 2 },
   { "t": "plant", "r": 5, "c": 5, "h": 1, "w": 1 },
   { "t": "vending", "r": 5, "c": 1, "h": 1, "w": 1 },
   { "t": "washer", "r": 3, "c": 5, "h": 1, "w": 1 },
   { "t": "table", "r": 3, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 7, "h": 1, "w": 1 },
   { "t": "washer", "r": 4, "c": 6, "h": 1, "w": 1 },
   { "t": "bed", "r": 3, "c": 0, "h": 2, "w": 1 },
   { "t": "tv", "r": 4, "c": 1, "h": 1, "w": 1 },
   { "t": "sofa", "r": 4, "c": 2, "h": 1, "w": 2 },
   { "t": "dresser", "r": 2, "c": 3, "h": 1, "w": 1 },
   { "t": "carpet", "r": 3, "c": 1, "h": 1, "w": 2 },
   { "t": "sofa", "r": 7, "c": 5, "h": 2, "w": 1 },
   { "t": "carpet", "r": 7, "c": 6, "h": 1, "w": 2 },
   { "t": "table", "r": 8, "c": 6, "h": 1, "w": 1 },
   { "t": "plant", "r": 8, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 7, "h": 1, "w": 1 },
   { "t": "tv", "r": 6, "c": 6, "h": 1, "w": 1 },
   { "t": "bed", "r": 0, "c": 4, "h": 1, "w": 2 },
   { "t": "tv", "r": 0, "c": 6, "h": 1, "w": 1 },
   { "t": "sofa", "r": 1, "c": 4, "h": 2, "w": 1 },
   { "t": "dresser", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "carpet", "r": 1, "c": 6, "h": 1, "w": 2 },
   { "t": "plant", "r": 1, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 7, "h": 1, "w": 1 },
   { "t": "bed", "r": 6, "c": 4, "h": 2, "w": 1 },
   { "t": "tv", "r": 6, "c": 3, "h": 1, "w": 1 },
   { "t": "sofa", "r": 7, "c": 0, "h": 2, "w": 1 },
   { "t": "dresser", "r": 8, "c": 2, "h": 1, "w": 1 },
   { "t": "carpet", "r": 7, "c": 1, "h": 1, "w": 2 },
   { "t": "plant", "r": 8, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 1, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Dorothy",
    "clues": [
     { "k": "bare" }
    ],
    "role": "staff"
   },
   {
    "name": "George",
    "clues": [
     { "k": "same", "p": "Samuel" }
    ],
    "role": "staff"
   },
   {
    "name": "Helen",
    "clues": [
     { "k": "on", "t": "carpet" }
    ],
    "role": "staff"
   },
   {
    "name": "Jonathan",
    "clues": [
     { "k": "beside", "t": "washer" },
     { "k": "corner" }
    ],
    "role": "professor"
   },
   {
    "name": "Katherine",
    "clues": [
     { "k": "beside", "t": "dresser" }
    ],
    "role": "professor"
   },
   {
    "name": "Lois",
    "clues": [
     { "k": "beside", "t": "sofa" }
    ],
    "role": "professor"
   },
   {
    "name": "Otto",
    "clues": [
     { "k": "cols", "p": "Dorothy", "d": -6 },
     { "k": "same", "p": "Helen" }
    ],
    "role": "student"
   },
   {
    "name": "Samuel",
    "clues": [
     { "k": "room", "room": "A" },
     { "k": "rows", "p": "Katherine", "d": -2 }
    ],
    "role": "staff"
   }
  ],
  "victim": "Violeta",
  "only": { "A": "staff" },
  "victimRole": "professor",
  "par": { "tier": 5, "score": 35 }
 },
 {
  "id": 44,
  "building": "Zane Showker Hall",
  "scene": "First Floor",
  "kind": "Academic building",
  "difficulty": "Medium",
  "story": "The final round of the case competition is under way. Vita had the winning slide deck.",
  "size": 9,
  "rooms": [
   { "id": "A", "name": "Room 1121", "floor": "mint", "prep": "in" },
   { "id": "B", "name": "Hallway", "floor": "tile" },
   { "id": "C", "name": "Copy Room", "floor": "path" },
   { "id": "D", "name": "Atrium", "floor": "concrete" },
   { "id": "E", "name": "Room 1103", "floor": "wood", "prep": "in" },
   { "id": "F", "name": "Room 1105", "floor": "court", "prep": "in" },
   { "id": "G", "name": "Judges' Room", "floor": "rose" }
  ],
  "map": [
   "AAABCCDDD",
   "AAABCCDDD",
   "AAABCCDDD",
   "AAABCCDDD",
   "EEEBFFFFF",
   "EEEBFFFFF",
   "EEEBFFFFF",
   "EEEBGGGGG",
   "EEEBGGGGG"
  ],
  "floor": [
   1,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "crate", "r": 2, "c": 4, "h": 1, "w": 1 },
   { "t": "bench", "r": 3, "c": 3, "h": 2, "w": 1 },
   { "t": "plant", "r": 8, "c": 3, "h": 1, "w": 1 },
   { "t": "table", "r": 7, "c": 7, "h": 1, "w": 2 },
   { "t": "chair", "r": 7, "c": 6, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 8, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 8, "h": 1, "w": 1 },
   { "t": "lectern", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 3, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "desk", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 8, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "bench", "r": 1, "c": 6, "h": 2, "w": 1 },
   { "t": "turnstile", "r": 3, "c": 6, "h": 1, "w": 1 },
   { "t": "carpet", "r": 1, "c": 7, "h": 2, "w": 1 },
   { "t": "sofa", "r": 1, "c": 8, "h": 2, "w": 1 },
   { "t": "lectern", "r": 5, "c": 0, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 4, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 2, "h": 1, "w": 1 },
   { "t": "desk", "r": 4, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 1, "h": 1, "w": 1 },
   { "t": "plant", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "lectern", "r": 4, "c": 6, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 6, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 8, "h": 1, "w": 1 },
   { "t": "desk", "r": 6, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 4, "h": 1, "w": 1 },
   { "t": "plant", "r": 4, "c": 4, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Alexander",
    "clues": [
     { "k": "beside", "t": "chair" },
     { "k": "north", "p": "Doris" }
    ],
    "role": "professor"
   },
   {
    "name": "Doris",
    "clues": [
     { "k": "bare" },
     { "k": "corner" }
    ],
    "role": "professor"
   },
   {
    "name": "Emmert",
    "clues": [
     { "k": "beside", "t": "plant" }
    ],
    "role": "student"
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "same", "p": "Alexander" },
     { "k": "rows", "p": "Emmert", "d": 3 }
    ],
    "role": "staff"
   },
   {
    "name": "John",
    "clues": [
     { "k": "beside", "t": "chair" }
    ],
    "role": "student"
   },
   {
    "name": "Margaret",
    "clues": [
     { "k": "on", "t": "turnstile" }
    ],
    "role": "professor"
   },
   {
    "name": "Paul",
    "clues": [
     { "k": "beside", "t": "crate" }
    ],
    "role": "staff"
   },
   {
    "name": "Walter",
    "clues": [
     { "k": "cols", "p": "Emmert", "d": 1 }
    ],
    "role": "staff"
   }
  ],
  "victim": "Vita",
  "only": { "C": "staff", "G": "professor" },
  "victimRole": "staff",
  "par": { "tier": 5, "score": 42 }
 },
 {
  "id": 45,
  "building": "Zane Showker Hall",
  "scene": "Second Floor",
  "kind": "Academic building",
  "difficulty": "Hard",
  "story": "Office hours end at five. So, it turns out, did Vitale.",
  "size": 9,
  "rooms": [
   { "id": "A", "name": "Student Lounge", "floor": "mint" },
   { "id": "B", "name": "Room 2101", "floor": "path", "prep": "in" },
   { "id": "C", "name": "Room 2129", "floor": "rose", "prep": "in" },
   { "id": "D", "name": "Room 2105", "floor": "wood", "prep": "in" },
   { "id": "E", "name": "Hallway", "floor": "tile" },
   { "id": "F", "name": "Room 2120", "floor": "sky", "prep": "in" },
   { "id": "G", "name": "Room 2121", "floor": "lilac", "prep": "in" }
  ],
  "map": [
   "AABBCCCCC",
   "AABBCCCCC",
   "AABBDDDDD",
   "AABBDDDDD",
   "AABBDDDDD",
   "EEEEEEEEE",
   "FFFFEGGGG",
   "FFFFEGGGG",
   "FFFFEGGGG"
  ],
  "floor": [
   2,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "desk", "r": 0, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 1, "c": 5, "h": 1, "w": 1 },
   { "t": "plant", "r": 1, "c": 4, "h": 1, "w": 1 },
   { "t": "sofa", "r": 0, "c": 0, "h": 2, "w": 1 },
   { "t": "carpet", "r": 3, "c": 1, "h": 2, "w": 1 },
   { "t": "plant", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "table", "r": 3, "c": 2, "h": 2, "w": 1 },
   { "t": "chair", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 1, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 3, "h": 1, "w": 1 },
   { "t": "workstation", "r": 6, "c": 3, "h": 1, "w": 1 },
   { "t": "printer", "r": 8, "c": 0, "h": 1, "w": 1 },
   { "t": "workstation", "r": 8, "c": 2, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 6, "c": 2, "h": 1, "w": 1 },
   { "t": "plant", "r": 8, "c": 3, "h": 1, "w": 1 },
   { "t": "workstation", "r": 6, "c": 8, "h": 1, "w": 1 },
   { "t": "printer", "r": 8, "c": 8, "h": 1, "w": 1 },
   { "t": "workstation", "r": 8, "c": 5, "h": 1, "w": 1 },
   { "t": "workstation", "r": 7, "c": 5, "h": 1, "w": 1 },
   { "t": "server", "r": 6, "c": 7, "h": 1, "w": 1 },
   { "t": "bench", "r": 5, "c": 6, "h": 1, "w": 2 },
   { "t": "plant", "r": 5, "c": 1, "h": 1, "w": 1 },
   { "t": "vending", "r": 6, "c": 4, "h": 1, "w": 1 },
   { "t": "cooler", "r": 5, "c": 4, "h": 1, "w": 1 },
   { "t": "lectern", "r": 4, "c": 6, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 4, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 7, "h": 1, "w": 1 },
   { "t": "desk", "r": 4, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 5, "h": 1, "w": 1 },
   { "t": "plant", "r": 2, "c": 8, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Bruce",
    "clues": [
     { "k": "room", "room": "G" }
    ],
    "role": "staff"
   },
   {
    "name": "Clyde",
    "clues": [
     { "k": "west", "p": "Julian" }
    ],
    "role": "professor"
   },
   {
    "name": "George",
    "clues": [
     { "k": "beside", "t": "carpet" }
    ],
    "role": "professor"
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "on", "t": "bench" }
    ],
    "role": "staff"
   },
   {
    "name": "Julian",
    "clues": [
     { "k": "beside", "t": "chair" }
    ],
    "role": "professor"
   },
   {
    "name": "Pearl",
    "clues": [
     { "k": "cols", "p": "Bruce", "d": -7 },
     { "k": "beside", "t": "plant" }
    ],
    "role": "staff"
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "on", "t": "workstation" }
    ],
    "role": "staff"
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "corner" },
     { "k": "rows", "p": "Tyler", "d": 2 }
    ],
    "role": "staff"
   }
  ],
  "victim": "Vitale",
  "only": { "B": "professor", "C": "professor" },
  "victimRole": "student",
  "par": { "tier": 4, "score": 34 }
 },
 {
  "id": 46,
  "building": "Zane Showker Hall",
  "scene": "Third Floor",
  "kind": "Academic building",
  "difficulty": "Hard",
  "story": "The faculty vote was supposed to be a secret. Vittoria counted the ballots.",
  "size": 10,
  "rooms": [
   { "id": "A", "name": "Room 3143", "floor": "rose", "prep": "in" },
   { "id": "B", "name": "Room 3112", "floor": "mint", "prep": "in" },
   { "id": "C", "name": "Kitchenette", "floor": "sky" },
   { "id": "D", "name": "Room 3110", "floor": "lilac", "prep": "in" },
   { "id": "E", "name": "Student Workroom", "floor": "court" },
   { "id": "F", "name": "Hallway", "floor": "tile" },
   { "id": "G", "name": "Room 3105", "floor": "wood", "prep": "in" },
   { "id": "H", "name": "Trading Room", "floor": "concrete" }
  ],
  "map": [
   "AAAABBBCCC",
   "AAAABBBCCC",
   "AAAABBBCCC",
   "DDDDBBBCCC",
   "DDDDEEEEEE",
   "DDDDEEEEEE",
   "FFFFFFFFFF",
   "GGGGGHHHHH",
   "GGGGGHHHHH",
   "GGGGGHHHHH"
  ],
  "floor": [
   3,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "bench", "r": 6, "c": 3, "h": 1, "w": 2 },
   { "t": "plant", "r": 6, "c": 6, "h": 1, "w": 1 },
   { "t": "vending", "r": 6, "c": 9, "h": 1, "w": 1 },
   { "t": "cooler", "r": 6, "c": 8, "h": 1, "w": 1 },
   { "t": "table", "r": 1, "c": 1, "h": 1, "w": 2 },
   { "t": "chair", "r": 0, "c": 2, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "desk", "r": 3, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 1, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 4, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 2, "h": 1, "w": 1 },
   { "t": "plant", "r": 5, "c": 3, "h": 1, "w": 1 },
   { "t": "printer", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "carpet", "r": 4, "c": 1, "h": 2, "w": 1 },
   { "t": "desk", "r": 1, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 0, "c": 6, "h": 1, "w": 1 },
   { "t": "plant", "r": 3, "c": 5, "h": 1, "w": 1 },
   { "t": "printer", "r": 2, "c": 4, "h": 1, "w": 1 },
   { "t": "carpet", "r": 0, "c": 4, "h": 2, "w": 1 },
   { "t": "stove", "r": 2, "c": 7, "h": 1, "w": 1 },
   { "t": "fridge", "r": 2, "c": 9, "h": 1, "w": 1 },
   { "t": "table", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "counter", "r": 3, "c": 8, "h": 1, "w": 2 },
   { "t": "chair", "r": 0, "c": 8, "h": 1, "w": 1 },
   { "t": "table", "r": 4, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 9, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 5, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 8, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 4, "c": 4, "h": 1, "w": 1 },
   { "t": "plant", "r": 5, "c": 6, "h": 1, "w": 1 },
   { "t": "lectern", "r": 9, "c": 1, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 7, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 0, "h": 1, "w": 1 },
   { "t": "desk", "r": 7, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 2, "h": 1, "w": 1 },
   { "t": "plant", "r": 9, "c": 0, "h": 1, "w": 1 },
   { "t": "workstation", "r": 7, "c": 5, "h": 1, "w": 1 },
   { "t": "printer", "r": 9, "c": 6, "h": 1, "w": 1 },
   { "t": "workstation", "r": 7, "c": 8, "h": 1, "w": 1 },
   { "t": "workstation", "r": 7, "c": 9, "h": 1, "w": 1 },
   { "t": "server", "r": 9, "c": 8, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 9, "c": 7, "h": 1, "w": 1 },
   { "t": "plant", "r": 7, "c": 6, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Agness",
    "clues": [
     { "k": "on", "t": "chair" }
    ],
    "role": "professor"
   },
   {
    "name": "Doris",
    "clues": [
     { "k": "rows", "p": "Julian", "d": 6 }
    ],
    "role": "student"
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "beside", "t": "bookshelf" }
    ],
    "role": "staff"
   },
   {
    "name": "Julian",
    "clues": [
     { "k": "beside", "t": "chair" }
    ],
    "role": "student"
   },
   {
    "name": "Martha",
    "clues": [
     { "k": "beside", "t": "plant" },
     { "k": "corner" }
    ],
    "role": "professor"
   },
   {
    "name": "Nellie",
    "clues": [
     { "k": "cols", "p": "Otto", "d": -2 }
    ],
    "role": "student"
   },
   {
    "name": "Otto",
    "clues": [
     { "k": "beside", "t": "plant" }
    ],
    "role": "professor"
   },
   {
    "name": "Russell",
    "clues": [
     { "k": "beside", "t": "workstation" }
    ],
    "role": "professor"
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "beside", "t": "printer" }
    ],
    "role": "student"
   }
  ],
  "victim": "Vittoria",
  "only": { "A": "professor", "B": "professor", "D": "professor" },
  "victimRole": "professor",
  "par": { "tier": 5, "score": 39 }
 },
 {
  "id": 47,
  "building": "Greek Row",
  "scene": "First Floor",
  "kind": "Chapter house",
  "difficulty": "Hard",
  "story": "Philanthropy week kicks off with a spaghetti dinner. Vivek brought the garlic bread and an enemy.",
  "size": 10,
  "rooms": [
   { "id": "A", "name": "Kitchen", "floor": "sky" },
   { "id": "B", "name": "Entry Hall", "floor": "tile" },
   { "id": "C", "name": "Game Room", "floor": "concrete" },
   { "id": "D", "name": "Front Porch", "floor": "path" },
   { "id": "E", "name": "Living Room", "floor": "lilac" },
   { "id": "F", "name": "House Office", "floor": "mint" },
   { "id": "G", "name": "Dining Room", "floor": "wood" },
   { "id": "H", "name": "Trophy Room", "floor": "rose" }
  ],
  "map": [
   "AAAAABCCCC",
   "AAAAABCCCC",
   "DDDDDBCCCC",
   "DDDDDBEEEE",
   "FFFFFBEEEE",
   "FFFFFBEEEE",
   "GGGGGBBBBB",
   "GGGGGBHHHH",
   "GGGGGBHHHH",
   "GGGGGBHHHH"
  ],
  "floor": [
   1,
   2
  ],
  "empty": [],
  "objects": [
   { "t": "stove", "r": 0, "c": 4, "h": 1, "w": 1 },
   { "t": "fridge", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "table", "r": 1, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 3, "h": 1, "w": 1 },
   { "t": "table", "r": 2, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 3, "h": 1, "w": 1 },
   { "t": "flowers", "r": 2, "c": 4, "h": 1, "w": 1 },
   { "t": "desk", "r": 4, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 4, "c": 3, "h": 1, "w": 1 },
   { "t": "plant", "r": 5, "c": 3, "h": 1, "w": 1 },
   { "t": "sofa", "r": 5, "c": 6, "h": 1, "w": 2 },
   { "t": "carpet", "r": 4, "c": 7, "h": 1, "w": 2 },
   { "t": "table", "r": 5, "c": 8, "h": 1, "w": 1 },
   { "t": "plant", "r": 3, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 9, "h": 1, "w": 1 },
   { "t": "tv", "r": 3, "c": 7, "h": 1, "w": 1 },
   { "t": "pooltable", "r": 1, "c": 7, "h": 1, "w": 2 },
   { "t": "arcade", "r": 0, "c": 9, "h": 1, "w": 1 },
   { "t": "sofa", "r": 2, "c": 8, "h": 1, "w": 2 },
   { "t": "chair", "r": 0, "c": 6, "h": 1, "w": 1 },
   { "t": "tv", "r": 0, "c": 8, "h": 1, "w": 1 },
   { "t": "display", "r": 9, "c": 7, "h": 1, "w": 1 },
   { "t": "bench", "r": 8, "c": 7, "h": 1, "w": 2 },
   { "t": "sculpture", "r": 7, "c": 7, "h": 1, "w": 1 },
   { "t": "statue", "r": 8, "c": 9, "h": 1, "w": 1 },
   { "t": "bench", "r": 6, "c": 5, "h": 1, "w": 2 },
   { "t": "plant", "r": 8, "c": 5, "h": 1, "w": 1 },
   { "t": "vending", "r": 4, "c": 5, "h": 1, "w": 1 },
   { "t": "cooler", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "table", "r": 8, "c": 1, "h": 1, "w": 2 },
   { "t": "chair", "r": 8, "c": 0, "h": 1, "w": 1 },
   { "t": "table", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 1, "h": 1, "w": 1 },
   { "t": "plant", "r": 7, "c": 4, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Dorothy",
    "clues": [
     { "k": "corner" },
     { "k": "beside", "t": "display" }
    ],
    "role": "student"
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "east", "p": "Linda" }
    ],
    "role": "staff"
   },
   {
    "name": "James",
    "clues": [
     { "k": "cols", "p": "Samuel", "d": 1 }
    ],
    "role": "student"
   },
   {
    "name": "Katherine",
    "clues": [
     { "k": "beside", "t": "tv" },
     { "k": "cols", "p": "James", "d": 3 }
    ],
    "role": "staff"
   },
   {
    "name": "Linda",
    "clues": [
     { "k": "notsame", "p": "Francis" },
     { "k": "beside", "t": "fridge" }
    ],
    "role": "staff"
   },
   {
    "name": "Paul",
    "clues": [
     { "k": "beside", "t": "sculpture" }
    ],
    "role": "professor"
   },
   {
    "name": "Samuel",
    "clues": [
     { "k": "rows", "p": "Tyler", "d": 4 }
    ],
    "role": "staff"
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "west", "p": "Katherine" }
    ],
    "role": "professor"
   },
   {
    "name": "Wallace",
    "clues": [
     { "k": "room", "room": "H" }
    ],
    "role": "professor"
   }
  ],
  "victim": "Vivek",
  "only": { "A": "staff", "F": "staff" },
  "victimRole": "staff",
  "par": { "tier": 4, "score": 46 }
 },
 {
  "id": 48,
  "building": "Greek Row",
  "scene": "Second Floor",
  "kind": "Chapter house",
  "difficulty": "Hard",
  "story": "Formal is in an hour, and everyone upstairs is fighting for the mirror. Viveca is already dressed for the occasion.",
  "size": 10,
  "rooms": [
   { "id": "A", "name": "Room 203", "floor": "sky", "prep": "in" },
   { "id": "B", "name": "Room 205", "floor": "court", "prep": "in" },
   { "id": "C", "name": "Hallway", "floor": "tile" },
   { "id": "D", "name": "Room 201", "floor": "mint", "prep": "in" },
   { "id": "E", "name": "Upstairs Lounge", "floor": "lilac" },
   { "id": "F", "name": "Room 207", "floor": "concrete", "prep": "in" },
   { "id": "G", "name": "Adviser's Office", "floor": "wood" },
   { "id": "H", "name": "Chapter Room", "floor": "rose" }
  ],
  "map": [
   "AAABBBCDDD",
   "AAABBBCDDD",
   "AAABBBCDDD",
   "AAABBBCDDD",
   "EEFFFFCDDD",
   "EEFFFFCCCC",
   "EEFFFFCGGG",
   "EEHHHHCGGG",
   "EEHHHHCGGG",
   "EEHHHHCGGG"
  ],
  "floor": [
   2,
   2
  ],
  "empty": [],
  "objects": [
   { "t": "bed", "r": 0, "c": 2, "h": 2, "w": 1 },
   { "t": "desk", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "bed", "r": 0, "c": 0, "h": 2, "w": 1 },
   { "t": "wardrobe", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 1, "h": 1, "w": 1 },
   { "t": "dresser", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "bed", "r": 3, "c": 3, "h": 1, "w": 2 },
   { "t": "desk", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "bed", "r": 0, "c": 3, "h": 2, "w": 1 },
   { "t": "wardrobe", "r": 2, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 5, "h": 1, "w": 1 },
   { "t": "dresser", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "table", "r": 8, "c": 3, "h": 1, "w": 2 },
   { "t": "chair", "r": 7, "c": 3, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 7, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 4, "h": 1, "w": 1 },
   { "t": "plant", "r": 9, "c": 3, "h": 1, "w": 1 },
   { "t": "sofa", "r": 4, "c": 0, "h": 2, "w": 1 },
   { "t": "carpet", "r": 4, "c": 1, "h": 2, "w": 1 },
   { "t": "table", "r": 7, "c": 0, "h": 1, "w": 1 },
   { "t": "plant", "r": 8, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 1, "h": 1, "w": 1 },
   { "t": "tv", "r": 9, "c": 0, "h": 1, "w": 1 },
   { "t": "desk", "r": 7, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 8, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 9, "c": 9, "h": 1, "w": 1 },
   { "t": "plant", "r": 8, "c": 7, "h": 1, "w": 1 },
   { "t": "carpet", "r": 8, "c": 8, "h": 2, "w": 1 },
   { "t": "bed", "r": 4, "c": 4, "h": 1, "w": 2 },
   { "t": "desk", "r": 5, "c": 5, "h": 1, "w": 1 },
   { "t": "bed", "r": 6, "c": 4, "h": 1, "w": 2 },
   { "t": "wardrobe", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 4, "h": 1, "w": 1 },
   { "t": "dresser", "r": 4, "c": 2, "h": 1, "w": 1 },
   { "t": "bench", "r": 5, "c": 7, "h": 1, "w": 2 },
   { "t": "plant", "r": 8, "c": 6, "h": 1, "w": 1 },
   { "t": "vending", "r": 7, "c": 6, "h": 1, "w": 1 },
   { "t": "cooler", "r": 1, "c": 6, "h": 1, "w": 1 },
   { "t": "bed", "r": 4, "c": 8, "h": 1, "w": 2 },
   { "t": "desk", "r": 1, "c": 7, "h": 1, "w": 1 },
   { "t": "bed", "r": 0, "c": 7, "h": 1, "w": 2 },
   { "t": "desk", "r": 3, "c": 7, "h": 1, "w": 1 },
   { "t": "wardrobe", "r": 0, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 7, "h": 1, "w": 1 },
   { "t": "dresser", "r": 1, "c": 9, "h": 1, "w": 1 },
   { "t": "carpet", "r": 2, "c": 8, "h": 2, "w": 1 }
  ],
  "people": [
   {
    "name": "Althea",
    "clues": [
     { "k": "on", "t": "bench" }
    ],
    "role": "staff"
   },
   {
    "name": "Bruce",
    "clues": [
     { "k": "rows", "p": "Tyler", "d": -5 }
    ],
    "role": "professor"
   },
   {
    "name": "Doris",
    "clues": [
     { "k": "rows", "p": "Althea", "d": -4 },
     { "k": "beside", "t": "wardrobe" }
    ],
    "role": "staff"
   },
   {
    "name": "Edith",
    "clues": [
     { "k": "corner" },
     { "k": "room", "room": "A" }
    ],
    "role": "staff"
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "beside", "t": "table" }
    ],
    "role": "student"
   },
   {
    "name": "John",
    "clues": [
     { "k": "cols", "p": "Bruce", "d": -2 },
     { "k": "beside", "t": "plant" }
    ],
    "role": "professor"
   },
   {
    "name": "Nellie",
    "clues": [
     { "k": "south", "p": "Edith" }
    ],
    "role": "student"
   },
   {
    "name": "Sheary",
    "clues": [
     { "k": "beside", "t": "dresser" },
     { "k": "cols", "p": "Nellie", "d": 2 }
    ],
    "role": "student"
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "same", "p": "Althea" }
    ],
    "role": "staff"
   }
  ],
  "victim": "Viveca",
  "only": { "G": "professor", "H": "student" },
  "victimRole": "student",
  "par": { "tier": 5, "score": 44 }
 },
 {
  "id": 49,
  "building": "E-Hall Dining",
  "scene": "First Floor",
  "kind": "Dining hall",
  "difficulty": "Expert",
  "story": "Taco Tuesday at E-Hall. Vivienne asked who was hungry, and somebody was hungry for revenge.",
  "size": 10,
  "rooms": [
   { "id": "A", "name": "Main Dining Room", "floor": "wood" },
   { "id": "B", "name": "Walk-In Freezer", "floor": "path" },
   { "id": "C", "name": "Taco Bar", "floor": "rose", "prep": "at the" },
   { "id": "D", "name": "Kitchen", "floor": "sky" },
   { "id": "E", "name": "Rotunda", "floor": "tile" },
   { "id": "F", "name": "Dessert Bar", "floor": "court", "prep": "at the" },
   { "id": "G", "name": "Loading Dock", "floor": "concrete" },
   { "id": "H", "name": "Side Dining Room", "floor": "mint" }
  ],
  "map": [
   "AAAABBBBCC",
   "AAAABBBBCC",
   "AAAADDDDCC",
   "AAAADDDDCC",
   "AAAADDDDCC",
   "EEEFFGGHHH",
   "EEEFFGGHHH",
   "EEEFFGGHHH",
   "EEEFFGGHHH",
   "EEEFFGGHHH"
  ],
  "floor": [
   1,
   2
  ],
  "empty": [],
  "objects": [
   { "t": "crate", "r": 0, "c": 6, "h": 1, "w": 1 },
   { "t": "counter", "r": 2, "c": 8, "h": 2, "w": 1 },
   { "t": "register", "r": 3, "c": 9, "h": 1, "w": 1 },
   { "t": "oven", "r": 2, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 9, "h": 1, "w": 1 },
   { "t": "counter", "r": 9, "c": 3, "h": 1, "w": 2 },
   { "t": "register", "r": 8, "c": 4, "h": 1, "w": 1 },
   { "t": "oven", "r": 6, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 3, "h": 1, "w": 1 },
   { "t": "vending", "r": 8, "c": 5, "h": 1, "w": 1 },
   { "t": "bench", "r": 6, "c": 5, "h": 1, "w": 2 },
   { "t": "plant", "r": 5, "c": 5, "h": 1, "w": 1 },
   { "t": "turnstile", "r": 7, "c": 5, "h": 1, "w": 1 },
   { "t": "stove", "r": 2, "c": 4, "h": 1, "w": 1 },
   { "t": "fridge", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "table", "r": 3, "c": 6, "h": 1, "w": 1 },
   { "t": "counter", "r": 4, "c": 5, "h": 1, "w": 2 },
   { "t": "chair", "r": 3, "c": 7, "h": 1, "w": 1 },
   { "t": "plant", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 9, "c": 0, "h": 1, "w": 1 },
   { "t": "bench", "r": 6, "c": 2, "h": 2, "w": 1 },
   { "t": "turnstile", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "carpet", "r": 6, "c": 1, "h": 2, "w": 1 },
   { "t": "sofa", "r": 7, "c": 0, "h": 2, "w": 1 },
   { "t": "table", "r": 5, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 8, "h": 1, "w": 1 },
   { "t": "counter", "r": 8, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 7, "h": 1, "w": 1 },
   { "t": "register", "r": 9, "c": 9, "h": 1, "w": 1 },
   { "t": "plant", "r": 8, "c": 7, "h": 1, "w": 1 },
   { "t": "table", "r": 3, "c": 1, "h": 1, "w": 2 },
   { "t": "chair", "r": 4, "c": 1, "h": 1, "w": 1 },
   { "t": "table", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 2, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 3, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Alexander",
    "clues": [
     { "k": "beside", "t": "chair" },
     { "k": "cols", "p": "Samuel", "d": 3 }
    ],
    "role": "student"
   },
   {
    "name": "Conrad",
    "clues": [
     { "k": "rows", "p": "Joanne", "d": 2 }
    ],
    "role": "student"
   },
   {
    "name": "Dorothy",
    "clues": [
     { "k": "room", "room": "H" }
    ],
    "role": "professor"
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "cols", "p": "Conrad", "d": -1 }
    ],
    "role": "student"
   },
   {
    "name": "Joanne",
    "clues": [
     { "k": "room", "room": "G" },
     { "k": "beside", "t": "bench" }
    ],
    "role": "staff"
   },
   {
    "name": "Linwood",
    "clues": [
     { "k": "rows", "p": "Inez", "d": -5 },
     { "k": "corner" }
    ],
    "role": "staff"
   },
   {
    "name": "Otto",
    "clues": [
     { "k": "room", "room": "D" },
     { "k": "beside", "t": "counter" }
    ],
    "role": "staff"
   },
   {
    "name": "Samuel",
    "clues": [
     { "k": "beside", "t": "table" },
     { "k": "notroom", "room": "A" }
    ],
    "role": "staff"
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "cols", "p": "Otto", "d": -2 }
    ],
    "role": "student"
   }
  ],
  "victim": "Vivienne",
  "only": { "B": "staff", "D": "staff", "G": "staff" },
  "victimRole": "student",
  "par": { "tier": 4, "score": 47 }
 },
 {
  "id": 50,
  "building": "E-Hall Dining",
  "scene": "Second Floor",
  "kind": "Dining hall",
  "difficulty": "Expert",
  "story": "The provost's dinner has seven courses. Vladimir made it to the fourth.",
  "size": 11,
  "rooms": [
   { "id": "A", "name": "Pantry", "floor": "sky" },
   { "id": "B", "name": "Hearth Room", "floor": "mint" },
   { "id": "C", "name": "Rotunda Overlook", "floor": "rose" },
   { "id": "D", "name": "Executive Dining Room", "floor": "wood" },
   { "id": "E", "name": "Coat Room", "floor": "concrete" },
   { "id": "F", "name": "Balcony", "floor": "path", "prep": "on the" },
   { "id": "G", "name": "Upper Lobby", "floor": "tile" },
   { "id": "H", "name": "Faculty Parlor", "floor": "lilac" }
  ],
  "map": [
   "AAABBBBBBCC",
   "AAABBBBBBCC",
   "AAABBBBBBCC",
   "AAADDDDDDCC",
   "EEEDDDDDDCC",
   "EEEDDDDDDCC",
   "EEEDDDDDDCC",
   "FFFGGGGHHHH",
   "FFFGGGGHHHH",
   "FFFGGGGHHHH",
   "FFFGGGGHHHH"
  ],
  "floor": [
   2,
   2
  ],
  "empty": [],
  "objects": [
   { "t": "crate", "r": 4, "c": 2, "h": 1, "w": 1 },
   { "t": "crate", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "stove", "r": 1, "c": 2, "h": 1, "w": 1 },
   { "t": "fridge", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "table", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "counter", "r": 3, "c": 1, "h": 1, "w": 2 },
   { "t": "chair", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "table", "r": 9, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 0, "h": 1, "w": 1 },
   { "t": "flowers", "r": 9, "c": 2, "h": 1, "w": 1 },
   { "t": "statue", "r": 4, "c": 9, "h": 1, "w": 1 },
   { "t": "bench", "r": 4, "c": 10, "h": 2, "w": 1 },
   { "t": "bench", "r": 0, "c": 9, "h": 2, "w": 1 },
   { "t": "flowers", "r": 3, "c": 9, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 10, "h": 1, "w": 1 },
   { "t": "plant", "r": 10, "c": 5, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 9, "c": 5, "h": 1, "w": 1 },
   { "t": "bench", "r": 7, "c": 3, "h": 2, "w": 1 },
   { "t": "turnstile", "r": 7, "c": 5, "h": 1, "w": 1 },
   { "t": "carpet", "r": 8, "c": 4, "h": 1, "w": 2 },
   { "t": "sofa", "r": 9, "c": 6, "h": 2, "w": 1 },
   { "t": "sofa", "r": 7, "c": 8, "h": 1, "w": 2 },
   { "t": "carpet", "r": 8, "c": 9, "h": 2, "w": 1 },
   { "t": "sofa", "r": 10, "c": 7, "h": 1, "w": 2 },
   { "t": "table", "r": 9, "c": 10, "h": 1, "w": 1 },
   { "t": "plant", "r": 10, "c": 10, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 10, "h": 1, "w": 1 },
   { "t": "tv", "r": 7, "c": 7, "h": 1, "w": 1 },
   { "t": "table", "r": 1, "c": 4, "h": 1, "w": 2 },
   { "t": "chair", "r": 0, "c": 4, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 2, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 3, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 2, "c": 3, "h": 1, "w": 1 },
   { "t": "carpet", "r": 2, "c": 7, "h": 1, "w": 2 },
   { "t": "plant", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "table", "r": 4, "c": 5, "h": 2, "w": 1 },
   { "t": "chair", "r": 6, "c": 5, "h": 1, "w": 1 },
   { "t": "table", "r": 4, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 5, "h": 1, "w": 1 },
   { "t": "plant", "r": 6, "c": 7, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Charles",
    "clues": [
     { "k": "beside", "t": "chair" }
    ],
    "role": "staff"
   },
   {
    "name": "George",
    "clues": [
     { "k": "cols", "p": "Katherine", "d": 4 },
     { "k": "rows", "p": "Tyler", "d": -6 }
    ],
    "role": "student"
   },
   {
    "name": "Helen",
    "clues": [
     { "k": "corner" }
    ],
    "role": "staff"
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "room", "room": "C" }
    ],
    "role": "professor"
   },
   {
    "name": "Jonathan",
    "clues": [
     { "k": "rows", "p": "Charles", "d": 10 }
    ],
    "role": "professor"
   },
   {
    "name": "Katherine",
    "clues": [
     { "k": "cols", "p": "Jonathan", "d": -7 }
    ],
    "role": "professor"
   },
   {
    "name": "Pearl",
    "clues": [
     { "k": "on", "t": "sofa" }
    ],
    "role": "professor"
   },
   {
    "name": "Raus",
    "clues": [
     { "k": "beside", "t": "sculpture" },
     { "k": "south", "p": "Inez" }
    ],
    "role": "student"
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "cols", "p": "Walter", "d": -2 }
    ],
    "role": "professor"
   },
   {
    "name": "Walter",
    "clues": [
     { "k": "beside", "t": "sculpture" },
     { "k": "notbeside", "t": "table" }
    ],
    "role": "student"
   }
  ],
  "victim": "Vladimir",
  "only": { "A": "staff", "H": "professor" },
  "victimRole": "professor",
  "par": { "tier": 5, "score": 48 }
 },
 {
  "id": 51,
  "building": "Holland Yates Hall Admissions",
  "scene": "First Floor",
  "kind": "Administration",
  "difficulty": "Medium",
  "story": "The 10 o'clock campus tour has gone in with 20 guests and come out with 19. Vonda was wearing the name tag.",
  "size": 9,
  "rooms": [
   { "id": "A", "name": "Welcome Center", "floor": "concrete" },
   { "id": "B", "name": "Hallway", "floor": "tile" },
   { "id": "C", "name": "Front Desk", "floor": "lilac", "prep": "at the" },
   { "id": "D", "name": "Family Lounge", "floor": "court" },
   { "id": "E", "name": "Gift Shop", "floor": "wood" },
   { "id": "F", "name": "Tour Theater", "floor": "rose" },
   { "id": "G", "name": "Room 1053", "floor": "mint", "prep": "in" }
  ],
  "map": [
   "AAAABCCCC",
   "AAAABCCCC",
   "AAAABDDDD",
   "EEEEBDDDD",
   "EEEEBDDDD",
   "EEEEBFFFF",
   "GGGGBFFFF",
   "GGGGBFFFF",
   "GGGGBFFFF"
  ],
  "floor": [
   1,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "desk", "r": 0, "c": 8, "h": 1, "w": 1 },
   { "t": "register", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 8, "h": 1, "w": 1 },
   { "t": "bench", "r": 4, "c": 4, "h": 2, "w": 1 },
   { "t": "plant", "r": 6, "c": 4, "h": 1, "w": 1 },
   { "t": "cooler", "r": 0, "c": 4, "h": 1, "w": 1 },
   { "t": "plant", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "bench", "r": 0, "c": 2, "h": 1, "w": 2 },
   { "t": "turnstile", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "carpet", "r": 1, "c": 1, "h": 1, "w": 2 },
   { "t": "bookshelf", "r": 4, "c": 2, "h": 1, "w": 1 },
   { "t": "register", "r": 5, "c": 1, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 3, "c": 0, "h": 2, "w": 1 },
   { "t": "fridge", "r": 4, "c": 3, "h": 1, "w": 1 },
   { "t": "labtable", "r": 6, "c": 1, "h": 1, "w": 2 },
   { "t": "chair", "r": 7, "c": 2, "h": 1, "w": 1 },
   { "t": "workstation", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "plant", "r": 8, "c": 3, "h": 1, "w": 1 },
   { "t": "sofa", "r": 2, "c": 8, "h": 2, "w": 1 },
   { "t": "carpet", "r": 3, "c": 6, "h": 1, "w": 2 },
   { "t": "table", "r": 2, "c": 6, "h": 1, "w": 1 },
   { "t": "plant", "r": 2, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "tv", "r": 4, "c": 5, "h": 1, "w": 1 },
   { "t": "seat", "r": 8, "c": 6, "h": 1, "w": 1 },
   { "t": "seat", "r": 6, "c": 7, "h": 1, "w": 1 },
   { "t": "seat", "r": 5, "c": 8, "h": 1, "w": 1 },
   { "t": "seat", "r": 5, "c": 7, "h": 1, "w": 1 },
   { "t": "seat", "r": 8, "c": 7, "h": 1, "w": 1 },
   { "t": "spotlight", "r": 6, "c": 8, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Doris",
    "clues": [
     { "k": "cols", "p": "Zane", "d": 2 }
    ]
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "rows", "p": "George", "d": 3 },
     { "k": "corner" }
    ]
   },
   {
    "name": "George",
    "clues": [
     { "k": "beside", "t": "spotlight" }
    ]
   },
   {
    "name": "Henry",
    "clues": [
     { "k": "beside", "t": "bench" }
    ]
   },
   {
    "name": "Joanne",
    "clues": [
     { "k": "on", "t": "carpet" }
    ]
   },
   {
    "name": "Otto",
    "clues": [
     { "k": "cols", "p": "Henry", "d": 2 },
     { "k": "room", "room": "C" }
    ]
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "on", "t": "turnstile" }
    ]
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "on", "t": "bench" }
    ]
   }
  ],
  "victim": "Vonda",
  "counts": { "F": 2, "B": 1 },
  "par": { "tier": 4, "score": 24 }
 },
 {
  "id": 52,
  "building": "Holland Yates Hall Admissions",
  "scene": "Second Floor",
  "kind": "Administration",
  "difficulty": "Medium",
  "story": "The Center for Global Engagement is hosting a farewell party. It has turned out to be Vonetta's.",
  "size": 9,
  "rooms": [
   { "id": "A", "name": "Conference Room", "floor": "wood" },
   { "id": "B", "name": "Global Engagement Center", "floor": "rose" },
   { "id": "C", "name": "Passport Office", "floor": "lilac" },
   { "id": "D", "name": "Language Lab", "floor": "sky" },
   { "id": "E", "name": "Hallway", "floor": "tile" },
   { "id": "F", "name": "Map Gallery", "floor": "path" },
   { "id": "G", "name": "Tea Room", "floor": "court" }
  ],
  "map": [
   "AABBCCDDD",
   "AABBCCDDD",
   "AABBCCDDD",
   "AABBCCDDD",
   "AABBCCDDD",
   "EEEEEEEEE",
   "FFFFEGGGG",
   "FFFFEGGGG",
   "FFFFEGGGG"
  ],
  "floor": [
   2,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "desk", "r": 4, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 3, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 1, "c": 3, "h": 1, "w": 1 },
   { "t": "plant", "r": 4, "c": 2, "h": 1, "w": 1 },
   { "t": "desk", "r": 0, "c": 4, "h": 1, "w": 1 },
   { "t": "register", "r": 1, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 4, "h": 1, "w": 1 },
   { "t": "bench", "r": 4, "c": 4, "h": 1, "w": 2 },
   { "t": "table", "r": 3, "c": 0, "h": 2, "w": 1 },
   { "t": "chair", "r": 4, "c": 1, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 3, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "bench", "r": 5, "c": 1, "h": 1, "w": 2 },
   { "t": "plant", "r": 5, "c": 7, "h": 1, "w": 1 },
   { "t": "vending", "r": 5, "c": 5, "h": 1, "w": 1 },
   { "t": "cooler", "r": 5, "c": 4, "h": 1, "w": 1 },
   { "t": "display", "r": 8, "c": 0, "h": 1, "w": 1 },
   { "t": "bench", "r": 7, "c": 1, "h": 1, "w": 2 },
   { "t": "sculpture", "r": 6, "c": 3, "h": 1, "w": 1 },
   { "t": "statue", "r": 8, "c": 1, "h": 1, "w": 1 },
   { "t": "table", "r": 7, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 7, "h": 1, "w": 1 },
   { "t": "counter", "r": 8, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 7, "h": 1, "w": 1 },
   { "t": "workstation", "r": 3, "c": 6, "h": 1, "w": 1 },
   { "t": "printer", "r": 4, "c": 6, "h": 1, "w": 1 },
   { "t": "workstation", "r": 3, "c": 8, "h": 1, "w": 1 },
   { "t": "workstation", "r": 1, "c": 6, "h": 1, "w": 1 },
   { "t": "server", "r": 0, "c": 8, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 6, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Anthony",
    "clues": [
     { "k": "on", "t": "chair" }
    ]
   },
   {
    "name": "Bernice",
    "clues": [
     { "k": "beside", "t": "workstation" },
     { "k": "same", "p": "Wallace" }
    ]
   },
   {
    "name": "Dorothy",
    "clues": [
     { "k": "beside", "t": "chair" },
     { "k": "cols", "p": "Bernice", "d": 1 }
    ]
   },
   {
    "name": "Emmert",
    "clues": [
     { "k": "beside", "t": "whiteboard" }
    ]
   },
   {
    "name": "Jonathan",
    "clues": [
     { "k": "alone" }
    ]
   },
   {
    "name": "Robert",
    "clues": [
     { "k": "beside", "t": "bookshelf" }
    ]
   },
   {
    "name": "Wallace",
    "clues": [
     { "k": "north", "p": "Emmert" }
    ]
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "east", "p": "Jonathan" },
     { "k": "beside", "t": "bench" }
    ]
   }
  ],
  "victim": "Vonetta",
  "counts": { "B": 1, "E": 1 },
  "par": { "tier": 5, "score": 27 }
 },
 {
  "id": 53,
  "building": "Holland Yates Hall Admissions",
  "scene": "Third Floor",
  "kind": "Administration",
  "difficulty": "Hard",
  "story": "Decision day in Admissions. Thirty thousand letters, one paper cutter, and Vivica.",
  "size": 9,
  "rooms": [
   { "id": "A", "name": "Admissions Office", "floor": "rose" },
   { "id": "B", "name": "Mail Room", "floor": "path" },
   { "id": "C", "name": "Hallway", "floor": "tile" },
   { "id": "D", "name": "Counselors' Office", "floor": "lilac" },
   { "id": "E", "name": "Reading Committee Room", "floor": "wood" },
   { "id": "F", "name": "Break Room", "floor": "sky" },
   { "id": "G", "name": "File Room", "floor": "concrete" }
  ],
  "map": [
   "AAABBCDDD",
   "AAABBCDDD",
   "AAABBCDDD",
   "AAABBCDDD",
   "EEEEECCCC",
   "EEEEECFFF",
   "EEEEECFFF",
   "GGGGGCFFF",
   "GGGGGCFFF"
  ],
  "floor": [
   3,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "crate", "r": 0, "c": 4, "h": 1, "w": 1 },
   { "t": "crate", "r": 7, "c": 1, "h": 1, "w": 1 },
   { "t": "crate", "r": 8, "c": 3, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 8, "c": 4, "h": 1, "w": 1 },
   { "t": "desk", "r": 1, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 2, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "plant", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "printer", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "carpet", "r": 1, "c": 1, "h": 2, "w": 1 },
   { "t": "bench", "r": 6, "c": 5, "h": 2, "w": 1 },
   { "t": "plant", "r": 4, "c": 5, "h": 1, "w": 1 },
   { "t": "vending", "r": 3, "c": 5, "h": 1, "w": 1 },
   { "t": "cooler", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "desk", "r": 3, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 7, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 1, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 6, "h": 1, "w": 1 },
   { "t": "plant", "r": 1, "c": 8, "h": 1, "w": 1 },
   { "t": "printer", "r": 2, "c": 8, "h": 1, "w": 1 },
   { "t": "stove", "r": 6, "c": 6, "h": 1, "w": 1 },
   { "t": "fridge", "r": 6, "c": 8, "h": 1, "w": 1 },
   { "t": "table", "r": 7, "c": 7, "h": 1, "w": 1 },
   { "t": "counter", "r": 8, "c": 7, "h": 1, "w": 2 },
   { "t": "chair", "r": 7, "c": 6, "h": 1, "w": 1 },
   { "t": "table", "r": 5, "c": 1, "h": 1, "w": 2 },
   { "t": "chair", "r": 4, "c": 1, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 6, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 2, "h": 1, "w": 1 },
   { "t": "plant", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "tv", "r": 4, "c": 3, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Edith",
    "clues": [
     { "k": "beside", "t": "plant" }
    ]
   },
   {
    "name": "George",
    "clues": [
     { "k": "room", "room": "B" },
     { "k": "cols", "p": "Inez", "d": 2 }
    ]
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "beside", "t": "desk" }
    ]
   },
   {
    "name": "Julian",
    "clues": [
     { "k": "notsame", "p": "Edith" },
     { "k": "beside", "t": "cooler" }
    ]
   },
   {
    "name": "Martha",
    "clues": [
     { "k": "north", "p": "Nellie" }
    ]
   },
   {
    "name": "Nellie",
    "clues": [
     { "k": "beside", "t": "fridge" }
    ]
   },
   {
    "name": "Sheary",
    "clues": [
     { "k": "beside", "t": "table" },
     { "k": "rows", "p": "Martha", "d": 5 }
    ]
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "cols", "p": "Sheary", "d": -2 }
    ]
   }
  ],
  "victim": "Vivica",
  "counts": { "A": 1, "F": 2 },
  "par": { "tier": 4, "score": 34 }
 },
 {
  "id": 54,
  "building": "Carrier Library",
  "scene": "First Floor",
  "kind": "Library",
  "difficulty": "Hard",
  "story": "The new wing smells of fresh paint and coffee. Valeria was browsing the Patrons' Bookshelf when the lights flickered.",
  "size": 10,
  "rooms": [
   { "id": "A", "name": "Jones Wing Lobby", "floor": "path" },
   { "id": "B", "name": "Starbucks Cafe", "floor": "rose" },
   { "id": "C", "name": "24-Hour Study Space", "floor": "lilac" },
   { "id": "D", "name": "Hallway", "floor": "tile" },
   { "id": "E", "name": "Help Desk", "floor": "court", "prep": "at the" },
   { "id": "F", "name": "Patrons' Bookshelf", "floor": "wood" },
   { "id": "G", "name": "Vending Area", "floor": "concrete" },
   { "id": "H", "name": "Microform Room", "floor": "sky" }
  ],
  "map": [
   "AAAABBBCCC",
   "AAAABBBCCC",
   "AAAABBBCCC",
   "AAAABBBCCC",
   "DDDDDDDDDD",
   "EEFFFGGHHH",
   "EEFFFGGHHH",
   "EEFFFGGHHH",
   "EEFFFGGHHH",
   "EEFFFGGHHH"
  ],
  "floor": [
   1,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "bench", "r": 4, "c": 6, "h": 1, "w": 2 },
   { "t": "plant", "r": 4, "c": 3, "h": 1, "w": 1 },
   { "t": "desk", "r": 9, "c": 0, "h": 1, "w": 1 },
   { "t": "register", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 1, "h": 1, "w": 1 },
   { "t": "bench", "r": 8, "c": 0, "h": 1, "w": 2 },
   { "t": "vending", "r": 5, "c": 6, "h": 1, "w": 1 },
   { "t": "bench", "r": 6, "c": 5, "h": 1, "w": 2 },
   { "t": "plant", "r": 9, "c": 6, "h": 1, "w": 1 },
   { "t": "turnstile", "r": 8, "c": 6, "h": 1, "w": 1 },
   { "t": "table", "r": 1, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 4, "h": 1, "w": 1 },
   { "t": "counter", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 6, "h": 1, "w": 1 },
   { "t": "table", "r": 3, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 8, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 3, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 9, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 8, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 5, "c": 2, "h": 1, "w": 2 },
   { "t": "chair", "r": 8, "c": 2, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 6, "c": 2, "h": 1, "w": 2 },
   { "t": "bookshelf", "r": 8, "c": 4, "h": 1, "w": 1 },
   { "t": "table", "r": 7, "c": 3, "h": 1, "w": 1 },
   { "t": "workstation", "r": 7, "c": 2, "h": 1, "w": 1 },
   { "t": "workstation", "r": 9, "c": 8, "h": 1, "w": 1 },
   { "t": "printer", "r": 8, "c": 9, "h": 1, "w": 1 },
   { "t": "workstation", "r": 7, "c": 9, "h": 1, "w": 1 },
   { "t": "workstation", "r": 5, "c": 8, "h": 1, "w": 1 },
   { "t": "server", "r": 5, "c": 9, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 8, "c": 7, "h": 1, "w": 1 },
   { "t": "plant", "r": 5, "c": 7, "h": 1, "w": 1 },
   { "t": "plant", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 3, "c": 2, "h": 1, "w": 1 },
   { "t": "bench", "r": 3, "c": 0, "h": 1, "w": 2 },
   { "t": "turnstile", "r": 3, "c": 3, "h": 1, "w": 1 },
   { "t": "carpet", "r": 1, "c": 2, "h": 2, "w": 1 },
   { "t": "sofa", "r": 0, "c": 0, "h": 2, "w": 1 }
  ],
  "people": [
   {
    "name": "Agness",
    "clues": [
     { "k": "beside", "t": "sculpture" }
    ]
   },
   {
    "name": "Bruce",
    "clues": [
     { "k": "corner" }
    ]
   },
   {
    "name": "Charles",
    "clues": [
     { "k": "beside", "t": "table" }
    ]
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "same", "p": "Charles" }
    ]
   },
   {
    "name": "James",
    "clues": [
     { "k": "beside", "t": "register" },
     { "k": "rows", "p": "Zane", "d": -2 }
    ]
   },
   {
    "name": "Nellie",
    "clues": [
     { "k": "room", "room": "G" }
    ]
   },
   {
    "name": "Paul",
    "clues": [
     { "k": "cols", "p": "Zane", "d": 1 }
    ]
   },
   {
    "name": "Samuel",
    "clues": [
     { "k": "rows", "p": "Francis", "d": 1 }
    ]
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "beside", "t": "plant" }
    ]
   }
  ],
  "victim": "Valeria",
  "counts": { "D": 1, "F": 2 },
  "par": { "tier": 4, "score": 38 }
 },
 {
  "id": 55,
  "building": "Carrier Library",
  "scene": "Second Floor",
  "kind": "Library",
  "difficulty": "Hard",
  "story": "The Makery is printing in three dimensions, the Book Lab is gluing spines, and Vinay has come unglued.",
  "size": 10,
  "rooms": [
   { "id": "A", "name": "Video Studio", "floor": "rose" },
   { "id": "B", "name": "Makery", "floor": "sky" },
   { "id": "C", "name": "Book Lab", "floor": "path" },
   { "id": "D", "name": "Hallway", "floor": "tile" },
   { "id": "E", "name": "Audio Studio", "floor": "concrete" },
   { "id": "F", "name": "Quiet Pods", "floor": "lilac" },
   { "id": "G", "name": "Language Stacks", "floor": "wood" },
   { "id": "H", "name": "Futures Classroom", "floor": "court" }
  ],
  "map": [
   "AAAABBBCCC",
   "AAAABBBCCC",
   "AAAABBBCCC",
   "AAAABBBCCC",
   "DDDDDDDDDD",
   "EEFFFFFGGG",
   "EEFFFFFGGG",
   "EEHHHHHGGG",
   "EEHHHHHGGG",
   "EEHHHHHGGG"
  ],
  "floor": [
   2,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "costumes", "r": 6, "c": 0, "h": 2, "w": 1 },
   { "t": "chair", "r": 9, "c": 0, "h": 1, "w": 1 },
   { "t": "dresser", "r": 8, "c": 1, "h": 1, "w": 1 },
   { "t": "crate", "r": 9, "c": 1, "h": 1, "w": 1 },
   { "t": "bench", "r": 4, "c": 3, "h": 1, "w": 2 },
   { "t": "plant", "r": 4, "c": 6, "h": 1, "w": 1 },
   { "t": "vending", "r": 4, "c": 5, "h": 1, "w": 1 },
   { "t": "cooler", "r": 4, "c": 2, "h": 1, "w": 1 },
   { "t": "table", "r": 6, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 4, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 5, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 6, "h": 1, "w": 1 },
   { "t": "table", "r": 2, "c": 4, "h": 1, "w": 1 },
   { "t": "workstation", "r": 3, "c": 6, "h": 1, "w": 1 },
   { "t": "printer", "r": 3, "c": 4, "h": 1, "w": 1 },
   { "t": "crate", "r": 2, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "easel", "r": 0, "c": 9, "h": 1, "w": 1 },
   { "t": "table", "r": 2, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 9, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 3, "c": 8, "h": 1, "w": 1 },
   { "t": "lectern", "r": 9, "c": 2, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 7, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 6, "h": 1, "w": 1 },
   { "t": "desk", "r": 7, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 4, "h": 1, "w": 1 },
   { "t": "plant", "r": 7, "c": 6, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 5, "c": 9, "h": 2, "w": 1 },
   { "t": "chair", "r": 7, "c": 9, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 8, "c": 7, "h": 1, "w": 2 },
   { "t": "bookshelf", "r": 5, "c": 8, "h": 1, "w": 1 },
   { "t": "table", "r": 7, "c": 8, "h": 1, "w": 1 },
   { "t": "workstation", "r": 9, "c": 9, "h": 1, "w": 1 },
   { "t": "seat", "r": 1, "c": 1, "h": 1, "w": 1 },
   { "t": "seat", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "seat", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "seat", "r": 1, "c": 2, "h": 1, "w": 1 },
   { "t": "seat", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "spotlight", "r": 3, "c": 2, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Bernice",
    "clues": [
     { "k": "beside", "t": "bookshelf" },
     { "k": "north", "p": "Margaret" }
    ]
   },
   {
    "name": "Conrad",
    "clues": [
     { "k": "corner" }
    ]
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "beside", "t": "easel" }
    ]
   },
   {
    "name": "John",
    "clues": [
     { "k": "on", "t": "chair" }
    ]
   },
   {
    "name": "Margaret",
    "clues": [
     { "k": "beside", "t": "whiteboard" }
    ]
   },
   {
    "name": "Nellie",
    "clues": [
     { "k": "beside", "t": "chair" },
     { "k": "room", "room": "F" }
    ]
   },
   {
    "name": "Ronald",
    "clues": [
     { "k": "same", "p": "John" },
     { "k": "north", "p": "Zane" }
    ]
   },
   {
    "name": "Sheary",
    "clues": [
     { "k": "bare" },
     { "k": "rows", "p": "Zane", "d": 6 }
    ]
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "notroom", "room": "B" }
    ]
   }
  ],
  "victim": "Vinay",
  "counts": { "B": 2, "A": 1 },
  "par": { "tier": 5, "score": 39 }
 },
 {
  "id": 56,
  "building": "Carrier Library",
  "scene": "Third Floor",
  "kind": "Library",
  "difficulty": "Hard",
  "story": "You could hear a pin drop in the Grand Reading Room. Instead, everyone heard Vianne.",
  "size": 10,
  "rooms": [
   { "id": "A", "name": "Room 301", "floor": "mint", "prep": "in" },
   { "id": "B", "name": "Grand Reading Room", "floor": "rose" },
   { "id": "C", "name": "Hallway", "floor": "tile" },
   { "id": "D", "name": "Relaxation Room", "floor": "lilac" },
   { "id": "E", "name": "Rare Books", "floor": "path" },
   { "id": "F", "name": "Room 303", "floor": "sky", "prep": "in" },
   { "id": "G", "name": "Literature Stacks", "floor": "wood" },
   { "id": "H", "name": "Room 305", "floor": "court", "prep": "in" }
  ],
  "map": [
   "AABBBCDDDD",
   "AABBBCDDDD",
   "AABBBCDDDD",
   "AABBBCEEEE",
   "AABBBCEEEE",
   "FFFFFCEEEE",
   "FFFFFCCCCC",
   "GGGGGCHHHH",
   "GGGGGCHHHH",
   "GGGGGCHHHH"
  ],
  "floor": [
   3,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "table", "r": 4, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 1, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "table", "r": 6, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 4, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 2, "h": 1, "w": 1 },
   { "t": "sofa", "r": 0, "c": 7, "h": 1, "w": 2 },
   { "t": "carpet", "r": 1, "c": 7, "h": 1, "w": 2 },
   { "t": "table", "r": 2, "c": 6, "h": 1, "w": 1 },
   { "t": "plant", "r": 1, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 6, "h": 1, "w": 1 },
   { "t": "tv", "r": 0, "c": 9, "h": 1, "w": 1 },
   { "t": "display", "r": 5, "c": 7, "h": 1, "w": 1 },
   { "t": "bench", "r": 4, "c": 7, "h": 1, "w": 2 },
   { "t": "sculpture", "r": 3, "c": 6, "h": 1, "w": 1 },
   { "t": "statue", "r": 3, "c": 8, "h": 1, "w": 1 },
   { "t": "table", "r": 8, "c": 7, "h": 1, "w": 2 },
   { "t": "chair", "r": 9, "c": 8, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 7, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 6, "h": 1, "w": 1 },
   { "t": "bench", "r": 5, "c": 5, "h": 2, "w": 1 },
   { "t": "plant", "r": 3, "c": 5, "h": 1, "w": 1 },
   { "t": "vending", "r": 7, "c": 5, "h": 1, "w": 1 },
   { "t": "cooler", "r": 6, "c": 8, "h": 1, "w": 1 },
   { "t": "table", "r": 2, "c": 3, "h": 2, "w": 1 },
   { "t": "chair", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 3, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 4, "c": 2, "h": 1, "w": 1 },
   { "t": "carpet", "r": 0, "c": 2, "h": 2, "w": 1 },
   { "t": "plant", "r": 2, "c": 4, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 8, "c": 1, "h": 2, "w": 1 },
   { "t": "chair", "r": 8, "c": 0, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 8, "c": 3, "h": 1, "w": 2 },
   { "t": "bookshelf", "r": 7, "c": 0, "h": 1, "w": 1 },
   { "t": "table", "r": 9, "c": 0, "h": 1, "w": 1 },
   { "t": "workstation", "r": 7, "c": 1, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Agness",
    "clues": [
     { "k": "bare" },
     { "k": "beside", "t": "bookshelf" }
    ]
   },
   {
    "name": "Bruce",
    "clues": [
     { "k": "beside", "t": "bench" }
    ]
   },
   {
    "name": "Doris",
    "clues": [
     { "k": "cols", "p": "Zane", "d": 2 },
     { "k": "same", "p": "George" }
    ]
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "north", "p": "Agness" },
     { "k": "alone" }
    ]
   },
   {
    "name": "George",
    "clues": [
     { "k": "beside", "t": "whiteboard" }
    ]
   },
   {
    "name": "Helen",
    "clues": [
     { "k": "room", "room": "C" },
     { "k": "cols", "p": "Bruce", "d": -1 }
    ]
   },
   {
    "name": "Jonathan",
    "clues": [
     { "k": "rows", "p": "Nellie", "d": -2 },
     { "k": "beside", "t": "sofa" }
    ]
   },
   {
    "name": "Nellie",
    "clues": [
     { "k": "beside", "t": "sculpture" }
    ]
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "beside", "t": "carpet" }
    ]
   }
  ],
  "victim": "Vianne",
  "counts": { "H": 1, "A": 0 },
  "par": { "tier": 4, "score": 44 }
 },
 {
  "id": 57,
  "building": "Convocation Center",
  "scene": "Arena Level",
  "kind": "Arena",
  "difficulty": "Expert",
  "story": "Sound check for tonight's concert. The bass drops, and so does Vikram.",
  "size": 10,
  "rooms": [
   { "id": "A", "name": "Main Stage", "floor": "wood" },
   { "id": "B", "name": "South Bleachers", "floor": "concrete" },
   { "id": "C", "name": "Concert Floor", "floor": "court" },
   { "id": "D", "name": "Loading Dock", "floor": "tile" },
   { "id": "E", "name": "Visitors' Locker Room", "floor": "lilac" },
   { "id": "F", "name": "Control Room", "floor": "sky" },
   { "id": "G", "name": "Green Room", "floor": "rose" },
   { "id": "H", "name": "Equipment Room", "floor": "path" }
  ],
  "map": [
   "AAAAAABBBB",
   "AAAAAABBBB",
   "CCCCCCBBBB",
   "CCCCCCDDDD",
   "CCCCCCDDDD",
   "CCCCCCEEEE",
   "FFFFFFEEEE",
   "FFFFFFEEEE",
   "GGGGGGHHHH",
   "GGGGGGHHHH"
  ],
  "floor": [
   1,
   2
  ],
  "empty": [],
  "objects": [
   { "t": "vending", "r": 3, "c": 8, "h": 1, "w": 1 },
   { "t": "bench", "r": 3, "c": 6, "h": 1, "w": 2 },
   { "t": "plant", "r": 4, "c": 9, "h": 1, "w": 1 },
   { "t": "turnstile", "r": 4, "c": 7, "h": 1, "w": 1 },
   { "t": "crate", "r": 8, "c": 7, "h": 1, "w": 1 },
   { "t": "piano", "r": 0, "c": 0, "h": 1, "w": 2 },
   { "t": "spotlight", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "lectern", "r": 1, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 3, "h": 1, "w": 1 },
   { "t": "sofa", "r": 8, "c": 0, "h": 1, "w": 2 },
   { "t": "carpet", "r": 8, "c": 2, "h": 2, "w": 1 },
   { "t": "table", "r": 8, "c": 4, "h": 1, "w": 1 },
   { "t": "plant", "r": 9, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 3, "h": 1, "w": 1 },
   { "t": "tv", "r": 9, "c": 3, "h": 1, "w": 1 },
   { "t": "lockers", "r": 7, "c": 6, "h": 1, "w": 2 },
   { "t": "bench", "r": 6, "c": 7, "h": 1, "w": 2 },
   { "t": "workstation", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "printer", "r": 6, "c": 2, "h": 1, "w": 1 },
   { "t": "workstation", "r": 7, "c": 5, "h": 1, "w": 1 },
   { "t": "workstation", "r": 6, "c": 3, "h": 1, "w": 1 },
   { "t": "server", "r": 7, "c": 1, "h": 1, "w": 1 },
   { "t": "bleachers", "r": 2, "c": 6, "h": 1, "w": 2 },
   { "t": "bleachers", "r": 0, "c": 8, "h": 2, "w": 1 },
   { "t": "hoop", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "bleachers", "r": 2, "c": 4, "h": 1, "w": 2 },
   { "t": "bench", "r": 2, "c": 1, "h": 1, "w": 2 },
   { "t": "cooler", "r": 4, "c": 0, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Anthony",
    "clues": [
     { "k": "room", "room": "E" },
     { "k": "cols", "p": "Walter", "d": 1 }
    ]
   },
   {
    "name": "Bernice",
    "clues": [
     { "k": "beside", "t": "bench" }
    ]
   },
   {
    "name": "Dorothy",
    "clues": [
     { "k": "room", "room": "A" }
    ]
   },
   {
    "name": "Emmert",
    "clues": [
     { "k": "on", "t": "bleachers" },
     { "k": "room", "room": "B" }
    ]
   },
   {
    "name": "George",
    "clues": [
     { "k": "beside", "t": "plant" },
     { "k": "on", "t": "sofa" }
    ]
   },
   {
    "name": "James",
    "clues": [
     { "k": "alone" }
    ]
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "rows", "p": "James", "d": -3 },
     { "k": "cols", "p": "Bernice", "d": 1 }
    ]
   },
   {
    "name": "Walter",
    "clues": [
     { "k": "bare" }
    ]
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "cols", "p": "Dorothy", "d": 8 },
     { "k": "beside", "t": "bench" }
    ]
   }
  ],
  "victim": "Vikram",
  "counts": { "D": 0, "A": 1 },
  "par": { "tier": 4, "score": 44 }
 },
 {
  "id": 58,
  "building": "Convocation Center",
  "scene": "Concourse Level",
  "kind": "Arena",
  "difficulty": "Expert",
  "story": "Commencement rehearsal. Valencia was seated under W, for Withdrawn.",
  "size": 11,
  "rooms": [
   { "id": "A", "name": "North Stands", "floor": "concrete" },
   { "id": "B", "name": "West Stands", "floor": "wood" },
   { "id": "C", "name": "Main Concourse", "floor": "tile" },
   { "id": "D", "name": "Press Room", "floor": "path" },
   { "id": "E", "name": "Hall of Fame", "floor": "sky" },
   { "id": "F", "name": "Souvenir Shop", "floor": "mint" },
   { "id": "G", "name": "Ticket Office", "floor": "lilac" },
   { "id": "H", "name": "Snack Bar", "floor": "rose" },
   { "id": "I", "name": "East Stands", "floor": "court" }
  ],
  "map": [
   "AAABBBCDDDD",
   "AAABBBCDDDD",
   "AAABBBCDDDD",
   "AAABBBCDDDD",
   "EEEFFFCCCCC",
   "EEEFFFCGGGG",
   "EEEFFFCGGGG",
   "EEEFFFCGGGG",
   "EEEFFFCHHHH",
   "IIIIIICHHHH",
   "IIIIIICHHHH"
  ],
  "floor": [
   2,
   2
  ],
  "empty": [],
  "objects": [
   { "t": "bleachers", "r": 1, "c": 0, "h": 1, "w": 2 },
   { "t": "bleachers", "r": 2, "c": 1, "h": 1, "w": 2 },
   { "t": "bench", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "bleachers", "r": 2, "c": 5, "h": 2, "w": 1 },
   { "t": "bleachers", "r": 1, "c": 4, "h": 1, "w": 2 },
   { "t": "bleachers", "r": 2, "c": 4, "h": 2, "w": 1 },
   { "t": "bench", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "desk", "r": 6, "c": 9, "h": 1, "w": 1 },
   { "t": "register", "r": 6, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 9, "h": 1, "w": 1 },
   { "t": "plant", "r": 5, "c": 10, "h": 1, "w": 1 },
   { "t": "bench", "r": 5, "c": 8, "h": 1, "w": 2 },
   { "t": "counter", "r": 10, "c": 7, "h": 1, "w": 2 },
   { "t": "register", "r": 9, "c": 10, "h": 1, "w": 1 },
   { "t": "oven", "r": 8, "c": 9, "h": 1, "w": 1 },
   { "t": "icecream", "r": 8, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 8, "h": 1, "w": 1 },
   { "t": "bleachers", "r": 10, "c": 2, "h": 1, "w": 2 },
   { "t": "bleachers", "r": 9, "c": 1, "h": 2, "w": 1 },
   { "t": "bench", "r": 10, "c": 5, "h": 1, "w": 1 },
   { "t": "bench", "r": 7, "c": 6, "h": 2, "w": 1 },
   { "t": "plant", "r": 4, "c": 8, "h": 1, "w": 1 },
   { "t": "vending", "r": 0, "c": 6, "h": 1, "w": 1 },
   { "t": "cooler", "r": 2, "c": 6, "h": 1, "w": 1 },
   { "t": "display", "r": 5, "c": 1, "h": 1, "w": 1 },
   { "t": "bench", "r": 6, "c": 1, "h": 2, "w": 1 },
   { "t": "sculpture", "r": 5, "c": 0, "h": 1, "w": 1 },
   { "t": "statue", "r": 8, "c": 1, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 6, "c": 3, "h": 1, "w": 1 },
   { "t": "register", "r": 4, "c": 3, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 4, "c": 5, "h": 2, "w": 1 },
   { "t": "fridge", "r": 5, "c": 3, "h": 1, "w": 1 },
   { "t": "crate", "r": 7, "c": 5, "h": 1, "w": 1 },
   { "t": "lectern", "r": 3, "c": 9, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 10, "h": 1, "w": 1 },
   { "t": "desk", "r": 2, "c": 8, "h": 1, "w": 1 },
   { "t": "desk", "r": 0, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 8, "h": 1, "w": 1 },
   { "t": "plant", "r": 1, "c": 10, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Alexander",
    "clues": [
     { "k": "beside", "t": "chair" }
    ]
   },
   {
    "name": "Bernice",
    "clues": [
     { "k": "beside", "t": "display" }
    ]
   },
   {
    "name": "Doris",
    "clues": [
     { "k": "rows", "p": "Inez", "d": 1 },
     { "k": "cols", "p": "Inez", "d": 7 }
    ]
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "beside", "t": "plant" }
    ]
   },
   {
    "name": "George",
    "clues": [
     { "k": "same", "p": "Doris" },
     { "k": "cols", "p": "Doris", "d": -4 }
    ]
   },
   {
    "name": "Henry",
    "clues": [
     { "k": "on", "t": "bench" },
     { "k": "notbeside", "t": "bleachers" }
    ]
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "notroom", "room": "D" }
    ]
   },
   {
    "name": "Joanne",
    "clues": [
     { "k": "room", "room": "D" }
    ]
   },
   {
    "name": "Otto",
    "clues": [
     { "k": "on", "t": "bleachers" },
     { "k": "rows", "p": "Ronald", "d": 1 }
    ]
   },
   {
    "name": "Ronald",
    "clues": [
     { "k": "corner" }
    ]
   }
  ],
  "victim": "Valencia",
  "counts": { "G": 2, "A": 2 },
  "par": { "tier": 4, "score": 45 }
 },
 {
  "id": 59,
  "building": "Grafton-Stovall Theatre",
  "scene": "Movie Night",
  "kind": "Theater",
  "difficulty": "Expert",
  "story": "The feature is a murder mystery. Vaida guessed the ending far too loudly.",
  "size": 11,
  "rooms": [
   { "id": "A", "name": "Lobby", "floor": "tile" },
   { "id": "B", "name": "Backstage", "floor": "concrete" },
   { "id": "C", "name": "Stage", "floor": "wood", "prep": "on the" },
   { "id": "D", "name": "Right Seats", "floor": "night" },
   { "id": "E", "name": "Left Seats", "floor": "rose" },
   { "id": "F", "name": "Film Vault", "floor": "path" },
   { "id": "G", "name": "Popcorn Counter", "floor": "court", "prep": "at the" },
   { "id": "H", "name": "Projection Booth", "floor": "sky" }
  ],
  "map": [
   "AAAABBBCCCC",
   "AAAABBBCCCC",
   "AAAABBBCCCC",
   "AAAABBBCCCC",
   "DDDDDEEEFFF",
   "DDDDDEEEFFF",
   "DDDDDEEEFFF",
   "DDDDDEEEGGG",
   "HHHHHEEEGGG",
   "HHHHHEEEGGG",
   "HHHHHEEEGGG"
  ],
  "empty": [],
  "objects": [
   { "t": "crate", "r": 6, "c": 10, "h": 1, "w": 1 },
   { "t": "crate", "r": 5, "c": 8, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 6, "c": 9, "h": 1, "w": 1 },
   { "t": "counter", "r": 8, "c": 8, "h": 2, "w": 1 },
   { "t": "register", "r": 10, "c": 8, "h": 1, "w": 1 },
   { "t": "oven", "r": 7, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 10, "h": 1, "w": 1 },
   { "t": "costumes", "r": 3, "c": 5, "h": 1, "w": 2 },
   { "t": "chair", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "dresser", "r": 2, "c": 4, "h": 1, "w": 1 },
   { "t": "crate", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "spotlight", "r": 2, "c": 6, "h": 1, "w": 1 },
   { "t": "workstation", "r": 8, "c": 0, "h": 1, "w": 1 },
   { "t": "printer", "r": 10, "c": 3, "h": 1, "w": 1 },
   { "t": "workstation", "r": 8, "c": 4, "h": 1, "w": 1 },
   { "t": "workstation", "r": 10, "c": 1, "h": 1, "w": 1 },
   { "t": "server", "r": 10, "c": 2, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 8, "c": 1, "h": 1, "w": 1 },
   { "t": "plant", "r": 8, "c": 3, "h": 1, "w": 1 },
   { "t": "piano", "r": 0, "c": 10, "h": 2, "w": 1 },
   { "t": "spotlight", "r": 2, "c": 7, "h": 1, "w": 1 },
   { "t": "lectern", "r": 2, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 8, "h": 1, "w": 1 },
   { "t": "plant", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 3, "c": 3, "h": 1, "w": 1 },
   { "t": "bench", "r": 0, "c": 0, "h": 2, "w": 1 },
   { "t": "turnstile", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "carpet", "r": 2, "c": 1, "h": 1, "w": 2 },
   { "t": "sofa", "r": 3, "c": 0, "h": 1, "w": 2 },
   { "t": "seat", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "seat", "r": 4, "c": 4, "h": 1, "w": 1 },
   { "t": "seat", "r": 6, "c": 3, "h": 1, "w": 1 },
   { "t": "seat", "r": 7, "c": 4, "h": 1, "w": 1 },
   { "t": "seat", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "plant", "r": 4, "c": 1, "h": 1, "w": 1 },
   { "t": "spotlight", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "seat", "r": 10, "c": 7, "h": 1, "w": 1 },
   { "t": "seat", "r": 4, "c": 6, "h": 1, "w": 1 },
   { "t": "seat", "r": 4, "c": 7, "h": 1, "w": 1 },
   { "t": "seat", "r": 5, "c": 6, "h": 1, "w": 1 },
   { "t": "seat", "r": 4, "c": 5, "h": 1, "w": 1 },
   { "t": "seat", "r": 9, "c": 7, "h": 1, "w": 1 },
   { "t": "seat", "r": 7, "c": 6, "h": 1, "w": 1 },
   { "t": "plant", "r": 7, "c": 5, "h": 1, "w": 1 },
   { "t": "spotlight", "r": 10, "c": 6, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Bruce",
    "clues": [
     { "k": "rows", "p": "Zane", "d": -7 }
    ]
   },
   {
    "name": "Edith",
    "clues": [
     { "k": "on", "t": "bench" }
    ]
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "cols", "p": "Mills", "d": -2 },
     { "k": "beside", "t": "plant" }
    ]
   },
   {
    "name": "Julian",
    "clues": [
     { "k": "room", "room": "D" },
     { "k": "on", "t": "seat" }
    ]
   },
   {
    "name": "Mills",
    "clues": [
     { "k": "cols", "p": "Julian", "d": 1 }
    ]
   },
   {
    "name": "Pearl",
    "clues": [
     { "k": "room", "room": "C" },
     { "k": "corner" }
    ]
   },
   {
    "name": "Raus",
    "clues": [
     { "k": "south", "p": "Julian" }
    ]
   },
   {
    "name": "Sheary",
    "clues": [
     { "k": "alone" }
    ]
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "cols", "p": "Bruce", "d": 8 },
     { "k": "beside", "t": "register" }
    ]
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "room", "room": "H" }
    ]
   }
  ],
  "victim": "Vaida",
  "counts": { "A": 2, "B": 0 },
  "par": { "tier": 5, "score": 56 }
 },
 {
  "id": 60,
  "building": "UPARK",
  "scene": "Ropes Course",
  "kind": "Outdoors",
  "difficulty": "Expert",
  "story": "Team-building day at University Park. The trust fall did not go well for Virginie.",
  "size": 11,
  "rooms": [
   { "id": "A", "name": "Creek Garden", "floor": "meadow" },
   { "id": "B", "name": "Equipment Shed", "floor": "concrete" },
   { "id": "C", "name": "Pavilion", "floor": "path" },
   { "id": "D", "name": "Picnic Lawn", "floor": "grass", "prep": "on the" },
   { "id": "E", "name": "Basketball Courts", "floor": "court" },
   { "id": "F", "name": "Climbing Yard", "floor": "mint" },
   { "id": "G", "name": "Pine Woods", "floor": "moss" },
   { "id": "H", "name": "Turf Field", "floor": "turf", "prep": "on the" }
  ],
  "map": [
   "AAAABBBCCCC",
   "AAAABBBCCCC",
   "AAAABBBCCCC",
   "DDDDDDEEEEE",
   "DDDDDDEEEEE",
   "DDDDDDEEEEE",
   "FFFGGGHHHHH",
   "FFFGGGHHHHH",
   "FFFGGGHHHHH",
   "FFFGGGHHHHH",
   "FFFGGGHHHHH"
  ],
  "empty": [],
  "objects": [
   { "t": "crate", "r": 1, "c": 6, "h": 1, "w": 1 },
   { "t": "crate", "r": 2, "c": 4, "h": 1, "w": 1 },
   { "t": "table", "r": 2, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 10, "h": 1, "w": 1 },
   { "t": "flowers", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "flowers", "r": 0, "c": 0, "h": 1, "w": 2 },
   { "t": "bench", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "flowers", "r": 1, "c": 3, "h": 1, "w": 1 },
   { "t": "tree", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "bridge", "r": 1, "c": 2, "h": 2, "w": 1 },
   { "t": "hoop", "r": 5, "c": 7, "h": 1, "w": 1 },
   { "t": "bench", "r": 3, "c": 10, "h": 2, "w": 1 },
   { "t": "cooler", "r": 3, "c": 8, "h": 1, "w": 1 },
   { "t": "mat", "r": 5, "c": 8, "h": 1, "w": 1 },
   { "t": "climbwall", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "mat", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "mat", "r": 6, "c": 2, "h": 1, "w": 1 },
   { "t": "crate", "r": 9, "c": 2, "h": 1, "w": 1 },
   { "t": "bench", "r": 10, "c": 0, "h": 1, "w": 2 },
   { "t": "tree", "r": 7, "c": 4, "h": 1, "w": 1 },
   { "t": "bench", "r": 6, "c": 5, "h": 1, "w": 1 },
   { "t": "tree", "r": 10, "c": 4, "h": 1, "w": 1 },
   { "t": "tree", "r": 9, "c": 3, "h": 1, "w": 1 },
   { "t": "flowers", "r": 9, "c": 5, "h": 1, "w": 1 },
   { "t": "bridge", "r": 9, "c": 4, "h": 1, "w": 1 },
   { "t": "tree", "r": 5, "c": 0, "h": 1, "w": 1 },
   { "t": "bench", "r": 4, "c": 4, "h": 1, "w": 2 },
   { "t": "flowers", "r": 3, "c": 3, "h": 1, "w": 1 },
   { "t": "table", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "goal", "r": 7, "c": 10, "h": 1, "w": 1 },
   { "t": "bench", "r": 6, "c": 6, "h": 1, "w": 2 },
   { "t": "cooler", "r": 9, "c": 6, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Althea",
    "clues": [
     { "k": "rows", "p": "John", "d": -6 },
     { "k": "on", "t": "bridge" }
    ]
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "cols", "p": "Wallace", "d": -4 }
    ]
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "alone" }
    ]
   },
   {
    "name": "John",
    "clues": [
     { "k": "beside", "t": "bench" }
    ]
   },
   {
    "name": "Linwood",
    "clues": [
     { "k": "on", "t": "bench" },
     { "k": "cols", "p": "John", "d": 4 }
    ]
   },
   {
    "name": "Martha",
    "clues": [
     { "k": "cols", "p": "Francis", "d": 5 },
     { "k": "rows", "p": "Althea", "d": 9 }
    ]
   },
   {
    "name": "Pearl",
    "clues": [
     { "k": "beside", "t": "cooler" }
    ]
   },
   {
    "name": "Robert",
    "clues": [
     { "k": "beside", "t": "tree" }
    ]
   },
   {
    "name": "Samuel",
    "clues": [
     { "k": "beside", "t": "table" }
    ]
   },
   {
    "name": "Wallace",
    "clues": [
     { "k": "bare" }
    ]
   }
  ],
  "victim": "Virginie",
  "counts": { "E": 2, "H": 1 },
  "par": { "tier": 4, "score": 53 }
 },
 {
  "id": 61,
  "building": "Memorial Hall",
  "scene": "First Floor",
  "kind": "Academic building",
  "difficulty": "Medium",
  "story": "The old high school gym still has its scoreboard. Tonight it reads Home 0, Visitors 0, Vada minus 1.",
  "size": 9,
  "rooms": [
   { "id": "A", "name": "Auditorium", "floor": "rose" },
   { "id": "B", "name": "Old Gymnasium", "floor": "court" },
   { "id": "C", "name": "Room 1105", "floor": "wood", "prep": "in" },
   { "id": "D", "name": "Hallway", "floor": "tile" },
   { "id": "E", "name": "Room 1120", "floor": "path", "prep": "in" },
   { "id": "F", "name": "Corner Bistro", "floor": "concrete" },
   { "id": "G", "name": "Trophy Case Lobby", "floor": "lilac" }
  ],
  "map": [
   "AAABBBBCC",
   "AAABBBBCC",
   "AAABBBBCC",
   "AAABBBBCC",
   "AAABBBBCC",
   "DDDDDDDDD",
   "EEEFFFGGG",
   "EEEFFFGGG",
   "EEEFFFGGG"
  ],
  "floor": [
   1,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "easel", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "table", "r": 7, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 1, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "bench", "r": 5, "c": 6, "h": 1, "w": 2 },
   { "t": "plant", "r": 5, "c": 5, "h": 1, "w": 1 },
   { "t": "cooler", "r": 5, "c": 3, "h": 1, "w": 1 },
   { "t": "table", "r": 6, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 3, "h": 1, "w": 1 },
   { "t": "counter", "r": 7, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 5, "h": 1, "w": 1 },
   { "t": "display", "r": 6, "c": 6, "h": 1, "w": 1 },
   { "t": "bench", "r": 7, "c": 6, "h": 1, "w": 2 },
   { "t": "lectern", "r": 0, "c": 8, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 3, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 7, "h": 1, "w": 1 },
   { "t": "desk", "r": 3, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 7, "h": 1, "w": 1 },
   { "t": "seat", "r": 4, "c": 0, "h": 1, "w": 1 },
   { "t": "seat", "r": 4, "c": 1, "h": 1, "w": 1 },
   { "t": "seat", "r": 3, "c": 2, "h": 1, "w": 1 },
   { "t": "seat", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "seat", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "spotlight", "r": 4, "c": 2, "h": 1, "w": 1 },
   { "t": "hoop", "r": 0, "c": 4, "h": 1, "w": 1 },
   { "t": "bleachers", "r": 4, "c": 5, "h": 1, "w": 2 },
   { "t": "bench", "r": 1, "c": 3, "h": 2, "w": 1 },
   { "t": "cooler", "r": 0, "c": 3, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Alexander",
    "clues": [
     {
      "k": "or",
      "a": { "k": "beside", "t": "seat" },
      "b": { "k": "beside", "t": "cooler" }
     }
    ]
   },
   {
    "name": "Dorothy",
    "clues": [
     { "k": "on", "t": "bench" },
     {
      "k": "or",
      "a": { "k": "room", "room": "E" },
      "b": { "k": "room", "room": "G" }
     }
    ]
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "beside", "t": "bleachers" },
     { "k": "cols", "p": "Zane", "d": 4 }
    ]
   },
   {
    "name": "Jonathan",
    "clues": [
     {
      "k": "or",
      "a": { "k": "on", "t": "chair" },
      "b": { "k": "beside", "t": "lectern" }
     }
    ]
   },
   {
    "name": "Lois",
    "clues": [
     { "k": "cols", "p": "Sheary", "d": -1 }
    ]
   },
   {
    "name": "Nellie",
    "clues": [
     { "k": "beside", "t": "bench" }
    ]
   },
   {
    "name": "Sheary",
    "clues": [
     { "k": "bare" }
    ]
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "rows", "p": "Nellie", "d": -3 },
     { "k": "east", "p": "Sheary" }
    ]
   }
  ],
  "victim": "Vada",
  "par": { "tier": 3, "score": 27 }
 },
 {
  "id": 62,
  "building": "Memorial Hall",
  "scene": "Second Floor",
  "kind": "Academic building",
  "difficulty": "Hard",
  "story": "The design studio is open all night, and the glue guns are hot. Vadim had come to critique.",
  "size": 10,
  "rooms": [
   { "id": "A", "name": "Woodshop", "floor": "concrete" },
   { "id": "B", "name": "Print Room", "floor": "sky" },
   { "id": "C", "name": "Hallway", "floor": "tile" },
   { "id": "D", "name": "Design Studio", "floor": "path" },
   { "id": "E", "name": "Room 2110", "floor": "wood", "prep": "in" },
   { "id": "F", "name": "Student Gallery", "floor": "rose" },
   { "id": "G", "name": "Room 2125", "floor": "lilac", "prep": "in" }
  ],
  "map": [
   "AAABBBCDDD",
   "AAABBBCDDD",
   "AAABBBCDDD",
   "AAABBBCDDD",
   "AAABBBCDDD",
   "EEEEEECFFF",
   "EEEEEECFFF",
   "EEEEEECFFF",
   "GGGGGGCFFF",
   "GGGGGGCFFF"
  ],
  "floor": [
   2,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "bench", "r": 3, "c": 6, "h": 2, "w": 1 },
   { "t": "plant", "r": 7, "c": 6, "h": 1, "w": 1 },
   { "t": "desk", "r": 8, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 2, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 9, "c": 2, "h": 1, "w": 1 },
   { "t": "plant", "r": 8, "c": 4, "h": 1, "w": 1 },
   { "t": "printer", "r": 9, "c": 4, "h": 1, "w": 1 },
   { "t": "easel", "r": 2, "c": 9, "h": 1, "w": 1 },
   { "t": "table", "r": 1, "c": 7, "h": 1, "w": 1 },
   { "t": "easel", "r": 0, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 9, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 4, "c": 8, "h": 1, "w": 1 },
   { "t": "crate", "r": 4, "c": 7, "h": 1, "w": 1 },
   { "t": "table", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "workstation", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "printer", "r": 0, "c": 2, "h": 1, "w": 1 },
   { "t": "crate", "r": 4, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "easel", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "workstation", "r": 1, "c": 3, "h": 1, "w": 1 },
   { "t": "printer", "r": 1, "c": 5, "h": 1, "w": 1 },
   { "t": "workstation", "r": 3, "c": 5, "h": 1, "w": 1 },
   { "t": "workstation", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "server", "r": 4, "c": 3, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "plant", "r": 4, "c": 5, "h": 1, "w": 1 },
   { "t": "display", "r": 6, "c": 8, "h": 1, "w": 1 },
   { "t": "bench", "r": 7, "c": 8, "h": 2, "w": 1 },
   { "t": "sculpture", "r": 9, "c": 9, "h": 1, "w": 1 },
   { "t": "statue", "r": 7, "c": 9, "h": 1, "w": 1 },
   { "t": "plant", "r": 5, "c": 8, "h": 1, "w": 1 },
   { "t": "lectern", "r": 5, "c": 3, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 7, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 3, "h": 1, "w": 1 },
   { "t": "desk", "r": 5, "c": 1, "h": 1, "w": 1 },
   { "t": "desk", "r": 5, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "plant", "r": 7, "c": 0, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Dorothy",
    "clues": [
     {
      "k": "or",
      "a": { "k": "room", "room": "F" },
      "b": { "k": "room", "room": "A" }
     }
    ]
   },
   {
    "name": "George",
    "clues": [
     {
      "k": "or",
      "a": { "k": "beside", "t": "lectern" },
      "b": { "k": "beside", "t": "plant" }
     },
     { "k": "cols", "p": "Russell", "d": -7 }
    ]
   },
   {
    "name": "Helen",
    "clues": [
     { "k": "north", "p": "Nellie" }
    ]
   },
   {
    "name": "James",
    "clues": [
     { "k": "beside", "t": "server" }
    ]
   },
   {
    "name": "Margaret",
    "clues": [
     { "k": "corner" }
    ]
   },
   {
    "name": "Nellie",
    "clues": [
     { "k": "beside", "t": "printer" }
    ]
   },
   {
    "name": "Russell",
    "clues": [
     {
      "k": "or",
      "a": { "k": "beside", "t": "statue" },
      "b": { "k": "room", "room": "A" }
     }
    ]
   },
   {
    "name": "Samuel",
    "clues": [
     { "k": "same", "p": "Dorothy" },
     { "k": "beside", "t": "printer" }
    ]
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "on", "t": "chair" }
    ]
   }
  ],
  "victim": "Vadim",
  "par": { "tier": 4, "score": 32 }
 },
 {
  "id": 63,
  "building": "Memorial Hall",
  "scene": "Third Floor",
  "kind": "Academic building",
  "difficulty": "Hard",
  "story": "Student teachers are practicing on each other in 3245. Valentina gave out one too many low grades.",
  "size": 10,
  "rooms": [
   { "id": "A", "name": "Room 3230", "floor": "court", "prep": "in" },
   { "id": "B", "name": "Hallway", "floor": "tile" },
   { "id": "C", "name": "Room 3250", "floor": "lilac", "prep": "in" },
   { "id": "D", "name": "Curriculum Library", "floor": "wood" },
   { "id": "E", "name": "Room 3315", "floor": "mint", "prep": "in" },
   { "id": "F", "name": "Faculty Lounge", "floor": "rose" },
   { "id": "G", "name": "Room 3245", "floor": "sky", "prep": "in" }
  ],
  "map": [
   "AAAABCCCCC",
   "AAAABCCCCC",
   "AAAABCCCCC",
   "AAAABDDDDD",
   "EEEEBDDDDD",
   "EEEEBDDDDD",
   "EEEEBBBBBB",
   "FFFFBGGGGG",
   "FFFFBGGGGG",
   "FFFFBGGGGG"
  ],
  "floor": [
   3,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "labtable", "r": 5, "c": 1, "h": 2, "w": 1 },
   { "t": "chair", "r": 5, "c": 0, "h": 1, "w": 1 },
   { "t": "workstation", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "sofa", "r": 9, "c": 0, "h": 1, "w": 2 },
   { "t": "carpet", "r": 8, "c": 1, "h": 1, "w": 2 },
   { "t": "table", "r": 7, "c": 2, "h": 1, "w": 1 },
   { "t": "plant", "r": 7, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 1, "h": 1, "w": 1 },
   { "t": "tv", "r": 7, "c": 0, "h": 1, "w": 1 },
   { "t": "workstation", "r": 9, "c": 9, "h": 1, "w": 1 },
   { "t": "printer", "r": 8, "c": 5, "h": 1, "w": 1 },
   { "t": "workstation", "r": 9, "c": 6, "h": 1, "w": 1 },
   { "t": "workstation", "r": 7, "c": 9, "h": 1, "w": 1 },
   { "t": "server", "r": 7, "c": 6, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 9, "c": 5, "h": 1, "w": 1 },
   { "t": "plant", "r": 7, "c": 8, "h": 1, "w": 1 },
   { "t": "lectern", "r": 2, "c": 9, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 0, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 8, "h": 1, "w": 1 },
   { "t": "desk", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 6, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "bench", "r": 4, "c": 4, "h": 2, "w": 1 },
   { "t": "plant", "r": 8, "c": 4, "h": 1, "w": 1 },
   { "t": "vending", "r": 6, "c": 7, "h": 1, "w": 1 },
   { "t": "cooler", "r": 1, "c": 4, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 4, "c": 5, "h": 2, "w": 1 },
   { "t": "chair", "r": 3, "c": 5, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 5, "c": 6, "h": 1, "w": 2 },
   { "t": "bookshelf", "r": 5, "c": 8, "h": 1, "w": 1 },
   { "t": "table", "r": 4, "c": 9, "h": 1, "w": 1 },
   { "t": "workstation", "r": 5, "c": 9, "h": 1, "w": 1 },
   { "t": "lectern", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "desk", "r": 2, "c": 3, "h": 1, "w": 1 },
   { "t": "desk", "r": 1, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 3, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 3, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Anthony",
    "clues": [
     {
      "k": "or",
      "a": { "k": "beside", "t": "bookshelf" },
      "b": { "k": "beside", "t": "lectern" }
     }
    ]
   },
   {
    "name": "Doris",
    "clues": [
     { "k": "on", "t": "workstation" },
     { "k": "cols", "p": "Anthony", "d": 1 }
    ]
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "beside", "t": "workstation" }
    ]
   },
   {
    "name": "Julian",
    "clues": [
     {
      "k": "or",
      "a": { "k": "beside", "t": "sofa" },
      "b": { "k": "room", "room": "G" }
     },
     { "k": "corner" }
    ]
   },
   {
    "name": "Nellie",
    "clues": [
     { "k": "cols", "p": "Paul", "d": 1 }
    ]
   },
   {
    "name": "Otto",
    "clues": [
     { "k": "corner" },
     { "k": "rows", "p": "Paul", "d": 1 }
    ]
   },
   {
    "name": "Paul",
    "clues": [
     { "k": "on", "t": "chair" }
    ]
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "same", "p": "Anthony" }
    ]
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "corner" }
    ]
   }
  ],
  "victim": "Valentina",
  "par": { "tier": 4, "score": 39 }
 },
 {
  "id": 64,
  "building": "King Hall",
  "scene": "First Floor",
  "kind": "Academic building",
  "difficulty": "Hard",
  "story": "The robots in 146 can sort blocks, climb stairs, and follow orders. Valentine was asking who gave the last order.",
  "size": 10,
  "rooms": [
   { "id": "A", "name": "Room 136", "floor": "court", "prep": "in" },
   { "id": "B", "name": "Room 143", "floor": "mint", "prep": "in" },
   { "id": "C", "name": "Room 146", "floor": "concrete", "prep": "in" },
   { "id": "D", "name": "Student Commons", "floor": "rose" },
   { "id": "E", "name": "Hallway", "floor": "tile" },
   { "id": "F", "name": "Room 159", "floor": "wood", "prep": "in" },
   { "id": "G", "name": "Help Desk", "floor": "lilac" }
  ],
  "map": [
   "AAAAABBBBB",
   "AAAAABBBBB",
   "AAAAABBBBB",
   "CCCCCDDDDD",
   "CCCCCDDDDD",
   "CCCCCDDDDD",
   "EEEEEEEEEE",
   "FFFFFFGGGG",
   "FFFFFFGGGG",
   "FFFFFFGGGG"
  ],
  "floor": [
   1,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "bench", "r": 6, "c": 4, "h": 1, "w": 2 },
   { "t": "plant", "r": 6, "c": 2, "h": 1, "w": 1 },
   { "t": "vending", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "desk", "r": 9, "c": 8, "h": 1, "w": 1 },
   { "t": "register", "r": 9, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 8, "h": 1, "w": 1 },
   { "t": "plant", "r": 7, "c": 7, "h": 1, "w": 1 },
   { "t": "bench", "r": 9, "c": 6, "h": 1, "w": 2 },
   { "t": "lectern", "r": 0, "c": 2, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "desk", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 4, "h": 1, "w": 1 },
   { "t": "plant", "r": 2, "c": 3, "h": 1, "w": 1 },
   { "t": "labtable", "r": 0, "c": 6, "h": 1, "w": 2 },
   { "t": "chair", "r": 1, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 8, "h": 1, "w": 1 },
   { "t": "workstation", "r": 2, "c": 8, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 1, "c": 9, "h": 1, "w": 1 },
   { "t": "plant", "r": 2, "c": 7, "h": 1, "w": 1 },
   { "t": "table", "r": 4, "c": 2, "h": 1, "w": 1 },
   { "t": "workstation", "r": 3, "c": 1, "h": 1, "w": 1 },
   { "t": "printer", "r": 3, "c": 4, "h": 1, "w": 1 },
   { "t": "crate", "r": 4, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "easel", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "sofa", "r": 5, "c": 8, "h": 1, "w": 2 },
   { "t": "carpet", "r": 4, "c": 7, "h": 1, "w": 2 },
   { "t": "table", "r": 4, "c": 9, "h": 1, "w": 1 },
   { "t": "plant", "r": 3, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 5, "h": 1, "w": 1 },
   { "t": "tv", "r": 5, "c": 7, "h": 1, "w": 1 },
   { "t": "lectern", "r": 9, "c": 3, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 9, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 2, "h": 1, "w": 1 },
   { "t": "desk", "r": 9, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 2, "h": 1, "w": 1 },
   { "t": "plant", "r": 7, "c": 3, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Althea",
    "clues": [
     {
      "k": "or",
      "a": { "k": "room", "room": "G" },
      "b": { "k": "on", "t": "carpet" }
     }
    ]
   },
   {
    "name": "Bernice",
    "clues": [
     { "k": "rows", "p": "Zane", "d": -2 }
    ]
   },
   {
    "name": "Henry",
    "clues": [
     {
      "k": "or",
      "a": { "k": "beside", "t": "labtable" },
      "b": { "k": "beside", "t": "plant" }
     }
    ]
   },
   {
    "name": "John",
    "clues": [
     { "k": "corner" },
     { "k": "on", "t": "chair" }
    ]
   },
   {
    "name": "Katherine",
    "clues": [
     { "k": "on", "t": "chair" },
     {
      "k": "or",
      "a": { "k": "beside", "t": "lectern" },
      "b": { "k": "beside", "t": "desk" }
     }
    ]
   },
   {
    "name": "Mills",
    "clues": [
     { "k": "cols", "p": "Henry", "d": -1 },
     {
      "k": "or",
      "a": { "k": "room", "room": "B" },
      "b": { "k": "beside", "t": "labtable" }
     }
    ]
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "beside", "t": "whiteboard" }
    ]
   },
   {
    "name": "Wallace",
    "clues": [
     { "k": "cols", "p": "Katherine", "d": 6 }
    ]
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "beside", "t": "workstation" }
    ]
   }
  ],
  "victim": "Valentine",
  "par": { "tier": 5, "score": 44 }
 },
 {
  "id": 65,
  "building": "King Hall",
  "scene": "Second Floor",
  "kind": "Academic building",
  "difficulty": "Hard",
  "story": "It worked on Vandy's machine. Then Vandy stopped working.",
  "size": 10,
  "rooms": [
   { "id": "A", "name": "Room 243", "floor": "mint", "prep": "in" },
   { "id": "B", "name": "Room 236", "floor": "wood", "prep": "in" },
   { "id": "C", "name": "Student Lounge", "floor": "path" },
   { "id": "D", "name": "Hallway", "floor": "tile" },
   { "id": "E", "name": "Room 246", "floor": "rose", "prep": "in" },
   { "id": "F", "name": "Room 248", "floor": "sky", "prep": "in" },
   { "id": "G", "name": "Room 250", "floor": "lilac", "prep": "in" },
   { "id": "H", "name": "Server Room", "floor": "concrete" }
  ],
  "map": [
   "AAABBBBCCC",
   "AAABBBBCCC",
   "AAABBBBCCC",
   "AAABBBBCCC",
   "DDDDDDDDDD",
   "EEEEFFFGGG",
   "EEEEFFFGGG",
   "EEEEFFFGGG",
   "HHHHFFFGGG",
   "HHHHFFFGGG"
  ],
  "floor": [
   2,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "server", "r": 9, "c": 3, "h": 1, "w": 1 },
   { "t": "workstation", "r": 8, "c": 0, "h": 1, "w": 1 },
   { "t": "bench", "r": 4, "c": 7, "h": 1, "w": 2 },
   { "t": "plant", "r": 4, "c": 4, "h": 1, "w": 1 },
   { "t": "vending", "r": 4, "c": 1, "h": 1, "w": 1 },
   { "t": "cooler", "r": 4, "c": 3, "h": 1, "w": 1 },
   { "t": "labtable", "r": 2, "c": 1, "h": 2, "w": 1 },
   { "t": "chair", "r": 3, "c": 2, "h": 1, "w": 1 },
   { "t": "workstation", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 2, "h": 1, "w": 1 },
   { "t": "desk", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 1, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 7, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "plant", "r": 7, "c": 2, "h": 1, "w": 1 },
   { "t": "carpet", "r": 5, "c": 2, "h": 2, "w": 1 },
   { "t": "sofa", "r": 0, "c": 8, "h": 1, "w": 2 },
   { "t": "carpet", "r": 1, "c": 8, "h": 2, "w": 1 },
   { "t": "table", "r": 2, "c": 9, "h": 1, "w": 1 },
   { "t": "plant", "r": 3, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 9, "h": 1, "w": 1 },
   { "t": "tv", "r": 3, "c": 9, "h": 1, "w": 1 },
   { "t": "workstation", "r": 5, "c": 5, "h": 1, "w": 1 },
   { "t": "printer", "r": 8, "c": 4, "h": 1, "w": 1 },
   { "t": "workstation", "r": 7, "c": 4, "h": 1, "w": 1 },
   { "t": "workstation", "r": 6, "c": 4, "h": 1, "w": 1 },
   { "t": "workstation", "r": 6, "c": 6, "h": 1, "w": 1 },
   { "t": "server", "r": 9, "c": 6, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 7, "c": 6, "h": 1, "w": 1 },
   { "t": "plant", "r": 9, "c": 4, "h": 1, "w": 1 },
   { "t": "workstation", "r": 9, "c": 8, "h": 1, "w": 1 },
   { "t": "printer", "r": 9, "c": 9, "h": 1, "w": 1 },
   { "t": "workstation", "r": 9, "c": 7, "h": 1, "w": 1 },
   { "t": "workstation", "r": 6, "c": 7, "h": 1, "w": 1 },
   { "t": "server", "r": 5, "c": 7, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 5, "c": 8, "h": 1, "w": 1 },
   { "t": "plant", "r": 5, "c": 9, "h": 1, "w": 1 },
   { "t": "lectern", "r": 3, "c": 6, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 1, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 3, "h": 1, "w": 1 },
   { "t": "desk", "r": 1, "c": 5, "h": 1, "w": 1 },
   { "t": "desk", "r": 1, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 5, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Agness",
    "clues": [
     { "k": "cols", "p": "Emmert", "d": 4 },
     { "k": "north", "p": "Joanne" }
    ]
   },
   {
    "name": "Bruce",
    "clues": [
     { "k": "beside", "t": "whiteboard" }
    ]
   },
   {
    "name": "Emmert",
    "clues": [
     { "k": "cols", "p": "Francis", "d": -2 },
     { "k": "beside", "t": "whiteboard" }
    ]
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "corner" }
    ]
   },
   {
    "name": "Inez",
    "clues": [
     {
      "k": "or",
      "a": { "k": "beside", "t": "plant" },
      "b": { "k": "beside", "t": "labtable" }
     },
     { "k": "beside", "t": "carpet" }
    ]
   },
   {
    "name": "Joanne",
    "clues": [
     {
      "k": "or",
      "a": { "k": "beside", "t": "workstation" },
      "b": { "k": "beside", "t": "sofa" }
     }
    ]
   },
   {
    "name": "Linda",
    "clues": [
     { "k": "corner" }
    ]
   },
   {
    "name": "Margaret",
    "clues": [
     { "k": "beside", "t": "bench" }
    ]
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "same", "p": "Joanne" },
     { "k": "cols", "p": "Inez", "d": 1 }
    ]
   }
  ],
  "victim": "Vandy",
  "par": { "tier": 4, "score": 43 }
 },
 {
  "id": 66,
  "building": "King Hall",
  "scene": "Third Floor",
  "kind": "Academic building",
  "difficulty": "Expert",
  "story": "Capstone demos on the third floor. Vashti's project was about home security.",
  "size": 11,
  "rooms": [
   { "id": "A", "name": "Demo Hall", "floor": "rose" },
   { "id": "B", "name": "Room 348", "floor": "wood", "prep": "in" },
   { "id": "C", "name": "Room 350", "floor": "court", "prep": "in" },
   { "id": "D", "name": "Hallway", "floor": "tile" },
   { "id": "E", "name": "Room 336", "floor": "lilac", "prep": "in" },
   { "id": "F", "name": "Room 337", "floor": "mint", "prep": "in" },
   { "id": "G", "name": "Room 343", "floor": "concrete", "prep": "in" },
   { "id": "H", "name": "Room 340", "floor": "sky", "prep": "in" }
  ],
  "map": [
   "AAABBBBCCCC",
   "AAABBBBCCCC",
   "AAABBBBCCCC",
   "AAABBBBCCCC",
   "DDDDDDDDDDD",
   "EEEEEDFFFFF",
   "EEEEEDFFFFF",
   "EEEEEDFFFFF",
   "GGGGGDHHHHH",
   "GGGGGDHHHHH",
   "GGGGGDHHHHH"
  ],
  "floor": [
   3,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "display", "r": 3, "c": 2, "h": 1, "w": 1 },
   { "t": "bench", "r": 1, "c": 1, "h": 2, "w": 1 },
   { "t": "sculpture", "r": 1, "c": 2, "h": 1, "w": 1 },
   { "t": "statue", "r": 0, "c": 2, "h": 1, "w": 1 },
   { "t": "workstation", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "printer", "r": 7, "c": 4, "h": 1, "w": 1 },
   { "t": "workstation", "r": 7, "c": 0, "h": 1, "w": 1 },
   { "t": "workstation", "r": 6, "c": 4, "h": 1, "w": 1 },
   { "t": "server", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 5, "c": 3, "h": 1, "w": 1 },
   { "t": "plant", "r": 5, "c": 1, "h": 1, "w": 1 },
   { "t": "labtable", "r": 5, "c": 8, "h": 2, "w": 1 },
   { "t": "chair", "r": 5, "c": 9, "h": 1, "w": 1 },
   { "t": "workstation", "r": 6, "c": 10, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 7, "c": 10, "h": 1, "w": 1 },
   { "t": "plant", "r": 5, "c": 6, "h": 1, "w": 1 },
   { "t": "labtable", "r": 8, "c": 9, "h": 1, "w": 2 },
   { "t": "chair", "r": 9, "c": 10, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 8, "h": 1, "w": 1 },
   { "t": "workstation", "r": 10, "c": 8, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 10, "c": 7, "h": 1, "w": 1 },
   { "t": "plant", "r": 9, "c": 6, "h": 1, "w": 1 },
   { "t": "workstation", "r": 8, "c": 1, "h": 1, "w": 1 },
   { "t": "printer", "r": 10, "c": 3, "h": 1, "w": 1 },
   { "t": "workstation", "r": 8, "c": 3, "h": 1, "w": 1 },
   { "t": "workstation", "r": 8, "c": 0, "h": 1, "w": 1 },
   { "t": "server", "r": 8, "c": 2, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 9, "c": 4, "h": 1, "w": 1 },
   { "t": "plant", "r": 10, "c": 4, "h": 1, "w": 1 },
   { "t": "lectern", "r": 2, "c": 3, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 0, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 3, "h": 1, "w": 1 },
   { "t": "desk", "r": 2, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 6, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "lectern", "r": 3, "c": 9, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 0, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 8, "h": 1, "w": 1 },
   { "t": "desk", "r": 3, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 8, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 8, "h": 1, "w": 1 },
   { "t": "bench", "r": 8, "c": 5, "h": 2, "w": 1 },
   { "t": "plant", "r": 4, "c": 0, "h": 1, "w": 1 },
   { "t": "vending", "r": 10, "c": 5, "h": 1, "w": 1 },
   { "t": "cooler", "r": 4, "c": 2, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Bernice",
    "clues": [
     { "k": "beside", "t": "chair" }
    ]
   },
   {
    "name": "Clyde",
    "clues": [
     { "k": "rows", "p": "Raus", "d": -2 },
     {
      "k": "or",
      "a": { "k": "beside", "t": "sculpture" },
      "b": { "k": "room", "room": "D" }
     }
    ]
   },
   {
    "name": "Dorothy",
    "clues": [
     {
      "k": "or",
      "a": { "k": "beside", "t": "lectern" },
      "b": { "k": "room", "room": "A" }
     }
    ]
   },
   {
    "name": "Edith",
    "clues": [
     { "k": "same", "p": "Clyde" },
     { "k": "beside", "t": "plant" }
    ]
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "beside", "t": "whiteboard" },
     {
      "k": "or",
      "a": { "k": "beside", "t": "chair" },
      "b": { "k": "room", "room": "B" }
     }
    ]
   },
   {
    "name": "Joanne",
    "clues": [
     {
      "k": "or",
      "a": { "k": "room", "room": "A" },
      "b": { "k": "beside", "t": "labtable" }
     },
     { "k": "notbeside", "t": "labtable" }
    ]
   },
   {
    "name": "Lois",
    "clues": [
     { "k": "alone" }
    ]
   },
   {
    "name": "Paul",
    "clues": [
     {
      "k": "or",
      "a": { "k": "beside", "t": "bench" },
      "b": { "k": "room", "room": "C" }
     },
     { "k": "beside", "t": "whiteboard" }
    ]
   },
   {
    "name": "Raus",
    "clues": [
     { "k": "room", "room": "E" }
    ]
   },
   {
    "name": "Sheary",
    "clues": [
     { "k": "cols", "p": "Dorothy", "d": -6 },
     { "k": "on", "t": "workstation" }
    ]
   }
  ],
  "victim": "Vashti",
  "par": { "tier": 4, "score": 47 }
 },
 {
  "id": 67,
  "building": "D-Hall",
  "scene": "First Floor",
  "kind": "Dining hall",
  "difficulty": "Expert",
  "story": "The late-night window is open, and the milkshakes are cold. So is Vasily.",
  "size": 11,
  "rooms": [
   { "id": "A", "name": "Commons Patio", "floor": "path", "prep": "on the" },
   { "id": "B", "name": "Salad Counter", "floor": "mint" },
   { "id": "C", "name": "Food Court Seating", "floor": "wood" },
   { "id": "D", "name": "Burrito Counter", "floor": "court", "prep": "at the" },
   { "id": "E", "name": "Burger Window", "floor": "sky", "prep": "at the" },
   { "id": "F", "name": "Main Entrance", "floor": "concrete" },
   { "id": "G", "name": "Storage Room", "floor": "tile" },
   { "id": "H", "name": "Chicken Counter", "floor": "rose", "prep": "at the" }
  ],
  "map": [
   "AAAAABBBBBB",
   "AAAAABBBBBB",
   "AAAAABBBBBB",
   "CCCCCDDDEEE",
   "CCCCCDDDEEE",
   "CCCCCDDDEEE",
   "CCCCCDDDEEE",
   "CCCCCFFFGGG",
   "HHHHHFFFGGG",
   "HHHHHFFFGGG",
   "HHHHHFFFGGG"
  ],
  "floor": [
   1,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "counter", "r": 6, "c": 5, "h": 1, "w": 2 },
   { "t": "register", "r": 4, "c": 7, "h": 1, "w": 1 },
   { "t": "oven", "r": 5, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 7, "h": 1, "w": 1 },
   { "t": "counter", "r": 6, "c": 8, "h": 1, "w": 2 },
   { "t": "register", "r": 5, "c": 9, "h": 1, "w": 1 },
   { "t": "oven", "r": 3, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 8, "h": 1, "w": 1 },
   { "t": "vending", "r": 10, "c": 7, "h": 1, "w": 1 },
   { "t": "bench", "r": 8, "c": 5, "h": 2, "w": 1 },
   { "t": "plant", "r": 8, "c": 7, "h": 1, "w": 1 },
   { "t": "turnstile", "r": 9, "c": 7, "h": 1, "w": 1 },
   { "t": "crate", "r": 8, "c": 9, "h": 1, "w": 1 },
   { "t": "crate", "r": 7, "c": 8, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 7, "c": 10, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 10, "h": 1, "w": 1 },
   { "t": "counter", "r": 8, "c": 0, "h": 2, "w": 1 },
   { "t": "register", "r": 10, "c": 4, "h": 1, "w": 1 },
   { "t": "oven", "r": 10, "c": 1, "h": 1, "w": 1 },
   { "t": "icecream", "r": 10, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 2, "h": 1, "w": 1 },
   { "t": "table", "r": 1, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "flowers", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "table", "r": 1, "c": 10, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 10, "h": 1, "w": 1 },
   { "t": "counter", "r": 0, "c": 9, "h": 1, "w": 1 },
   { "t": "table", "r": 0, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 10, "h": 1, "w": 1 },
   { "t": "register", "r": 1, "c": 5, "h": 1, "w": 1 },
   { "t": "plant", "r": 2, "c": 8, "h": 1, "w": 1 },
   { "t": "table", "r": 5, "c": 1, "h": 1, "w": 2 },
   { "t": "chair", "r": 6, "c": 2, "h": 1, "w": 1 },
   { "t": "table", "r": 5, "c": 4, "h": 1, "w": 1 },
   { "t": "table", "r": 3, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 4, "h": 1, "w": 1 },
   { "t": "plant", "r": 5, "c": 0, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Francis",
    "clues": [
     { "k": "beside", "t": "counter" }
    ]
   },
   {
    "name": "George",
    "clues": [
     {
      "k": "or",
      "a": { "k": "beside", "t": "vending" },
      "b": { "k": "beside", "t": "table" }
     },
     { "k": "beside", "t": "chair" }
    ]
   },
   {
    "name": "Helen",
    "clues": [
     { "k": "bare" },
     { "k": "cols", "p": "Nellie", "d": 3 }
    ]
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "same", "p": "James" }
    ]
   },
   {
    "name": "James",
    "clues": [
     { "k": "cols", "p": "Inez", "d": -3 }
    ]
   },
   {
    "name": "Katherine",
    "clues": [
     { "k": "on", "t": "chair" },
     { "k": "rows", "p": "Francis", "d": -6 }
    ]
   },
   {
    "name": "Linda",
    "clues": [
     {
      "k": "or",
      "a": { "k": "beside", "t": "crate" },
      "b": { "k": "room", "room": "C" }
     }
    ]
   },
   {
    "name": "Nellie",
    "clues": [
     {
      "k": "or",
      "a": { "k": "room", "room": "H" },
      "b": { "k": "on", "t": "bench" }
     },
     { "k": "corner" }
    ]
   },
   {
    "name": "Samuel",
    "clues": [
     {
      "k": "or",
      "a": { "k": "room", "room": "A" },
      "b": { "k": "room", "room": "B" }
     },
     { "k": "south", "p": "James" }
    ]
   },
   {
    "name": "Tyler",
    "clues": [
     {
      "k": "or",
      "a": { "k": "on", "t": "chair" },
      "b": { "k": "beside", "t": "chair" }
     }
    ]
   }
  ],
  "victim": "Vasily",
  "par": { "tier": 5, "score": 44 }
 },
 {
  "id": 68,
  "building": "D-Hall",
  "scene": "Second Floor",
  "kind": "Dining hall",
  "difficulty": "Expert",
  "story": "Chicken nugget Thursday is the busiest night of the week. Veda took the last nugget.",
  "size": 11,
  "rooms": [
   { "id": "A", "name": "Buffet Dining Room", "floor": "wood" },
   { "id": "B", "name": "Stair Lobby", "floor": "concrete" },
   { "id": "C", "name": "Window Seating", "floor": "path" },
   { "id": "D", "name": "Central Kitchen", "floor": "sky" },
   { "id": "E", "name": "Quiet Dining Room", "floor": "mint" },
   { "id": "F", "name": "Grill Station", "floor": "rose", "prep": "at the" },
   { "id": "G", "name": "Dish Room", "floor": "tile" },
   { "id": "H", "name": "Bakery Station", "floor": "court", "prep": "at the" }
  ],
  "map": [
   "AAAAABBBCCC",
   "AAAAABBBCCC",
   "AAAAABBBCCC",
   "AAAAABBBCCC",
   "AAAAABBBCCC",
   "DDDDEEEFFFF",
   "DDDDEEEFFFF",
   "DDDDEEEFFFF",
   "GGGGEEEHHHH",
   "GGGGEEEHHHH",
   "GGGGEEEHHHH"
  ],
  "floor": [
   2,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "counter", "r": 5, "c": 9, "h": 1, "w": 2 },
   { "t": "register", "r": 7, "c": 8, "h": 1, "w": 1 },
   { "t": "oven", "r": 5, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 8, "h": 1, "w": 1 },
   { "t": "counter", "r": 9, "c": 10, "h": 2, "w": 1 },
   { "t": "register", "r": 10, "c": 7, "h": 1, "w": 1 },
   { "t": "oven", "r": 8, "c": 8, "h": 1, "w": 1 },
   { "t": "icecream", "r": 8, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 7, "h": 1, "w": 1 },
   { "t": "stove", "r": 7, "c": 0, "h": 1, "w": 1 },
   { "t": "fridge", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "table", "r": 5, "c": 3, "h": 1, "w": 1 },
   { "t": "counter", "r": 7, "c": 2, "h": 1, "w": 2 },
   { "t": "chair", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "stove", "r": 8, "c": 1, "h": 1, "w": 1 },
   { "t": "fridge", "r": 10, "c": 3, "h": 1, "w": 1 },
   { "t": "table", "r": 9, "c": 3, "h": 1, "w": 1 },
   { "t": "counter", "r": 10, "c": 1, "h": 1, "w": 2 },
   { "t": "chair", "r": 9, "c": 2, "h": 1, "w": 1 },
   { "t": "table", "r": 4, "c": 10, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 10, "h": 1, "w": 1 },
   { "t": "counter", "r": 0, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 9, "h": 1, "w": 1 },
   { "t": "register", "r": 0, "c": 10, "h": 1, "w": 1 },
   { "t": "plant", "r": 4, "c": 8, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 0, "c": 6, "h": 1, "w": 1 },
   { "t": "bench", "r": 0, "c": 7, "h": 2, "w": 1 },
   { "t": "turnstile", "r": 2, "c": 6, "h": 1, "w": 1 },
   { "t": "carpet", "r": 1, "c": 5, "h": 1, "w": 2 },
   { "t": "sofa", "r": 2, "c": 7, "h": 2, "w": 1 },
   { "t": "table", "r": 8, "c": 5, "h": 2, "w": 1 },
   { "t": "chair", "r": 9, "c": 4, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 7, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 4, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 10, "c": 6, "h": 1, "w": 1 },
   { "t": "carpet", "r": 6, "c": 5, "h": 1, "w": 2 },
   { "t": "plant", "r": 7, "c": 6, "h": 1, "w": 1 },
   { "t": "table", "r": 3, "c": 2, "h": 1, "w": 2 },
   { "t": "chair", "r": 4, "c": 3, "h": 1, "w": 1 },
   { "t": "table", "r": 1, "c": 2, "h": 1, "w": 2 },
   { "t": "table", "r": 0, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "plant", "r": 4, "c": 2, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Althea",
    "clues": [
     {
      "k": "or",
      "a": { "k": "room", "room": "H" },
      "b": { "k": "on", "t": "carpet" }
     },
     { "k": "beside", "t": "plant" }
    ]
   },
   {
    "name": "Bruce",
    "clues": [
     { "k": "alone" },
     { "k": "north", "p": "Emmert" }
    ]
   },
   {
    "name": "Emmert",
    "clues": [
     { "k": "cols", "p": "Henry", "d": 3 }
    ]
   },
   {
    "name": "George",
    "clues": [
     { "k": "notbeside", "t": "table" },
     { "k": "beside", "t": "sculpture" }
    ]
   },
   {
    "name": "Henry",
    "clues": [
     {
      "k": "or",
      "a": { "k": "beside", "t": "fridge" },
      "b": { "k": "beside", "t": "chair" }
     }
    ]
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "cols", "p": "Katherine", "d": -7 },
     { "k": "rows", "p": "Russell", "d": 3 }
    ]
   },
   {
    "name": "John",
    "clues": [
     { "k": "beside", "t": "sofa" }
    ]
   },
   {
    "name": "Katherine",
    "clues": [
     {
      "k": "or",
      "a": { "k": "beside", "t": "icecream" },
      "b": { "k": "beside", "t": "carpet" }
     }
    ]
   },
   {
    "name": "Martha",
    "clues": [
     {
      "k": "or",
      "a": { "k": "beside", "t": "register" },
      "b": { "k": "room", "room": "A" }
     },
     { "k": "rows", "p": "Katherine", "d": -1 }
    ]
   },
   {
    "name": "Russell",
    "clues": [
     { "k": "beside", "t": "chair" }
    ]
   }
  ],
  "victim": "Veda",
  "par": { "tier": 4, "score": 48 }
 },
 {
  "id": 69,
  "building": "D-Hall",
  "scene": "Third Floor",
  "kind": "Dining hall",
  "difficulty": "Expert",
  "story": "The holiday dinner has carols, candles, and a carving station. Vega should have stayed away from the last one.",
  "size": 11,
  "rooms": [
   { "id": "A", "name": "Catering Kitchen", "floor": "sky" },
   { "id": "B", "name": "Dining Services Office", "floor": "rose" },
   { "id": "C", "name": "East Banquet Room", "floor": "court" },
   { "id": "D", "name": "Hallway", "floor": "tile" },
   { "id": "E", "name": "Terrace", "floor": "path", "prep": "on the" },
   { "id": "F", "name": "Coat Check", "floor": "lilac" },
   { "id": "G", "name": "Banquet Hall", "floor": "wood" },
   { "id": "H", "name": "Linen Closet", "floor": "concrete" }
  ],
  "map": [
   "AAABBBCCCCC",
   "AAABBBCCCCC",
   "AAABBBCCCCC",
   "AAABBBCCCCC",
   "DDDDDDDDDDD",
   "EEEEEEDFFFF",
   "EEEEEEDFFFF",
   "GGGGGGDFFFF",
   "GGGGGGDHHHH",
   "GGGGGGDHHHH",
   "GGGGGGDHHHH"
  ],
  "floor": [
   3,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "stove", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "fridge", "r": 1, "c": 2, "h": 1, "w": 1 },
   { "t": "table", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "counter", "r": 2, "c": 0, "h": 2, "w": 1 },
   { "t": "chair", "r": 1, "c": 1, "h": 1, "w": 1 },
   { "t": "desk", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 4, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 3, "c": 3, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "printer", "r": 3, "c": 5, "h": 1, "w": 1 },
   { "t": "carpet", "r": 1, "c": 3, "h": 1, "w": 2 },
   { "t": "desk", "r": 6, "c": 10, "h": 1, "w": 1 },
   { "t": "register", "r": 5, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 9, "h": 1, "w": 1 },
   { "t": "plant", "r": 5, "c": 10, "h": 1, "w": 1 },
   { "t": "bench", "r": 7, "c": 8, "h": 1, "w": 2 },
   { "t": "table", "r": 5, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 3, "h": 1, "w": 1 },
   { "t": "flowers", "r": 5, "c": 5, "h": 1, "w": 1 },
   { "t": "plant", "r": 6, "c": 4, "h": 1, "w": 1 },
   { "t": "crate", "r": 10, "c": 10, "h": 1, "w": 1 },
   { "t": "crate", "r": 9, "c": 8, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 9, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 10, "c": 7, "h": 1, "w": 1 },
   { "t": "bench", "r": 4, "c": 6, "h": 2, "w": 1 },
   { "t": "plant", "r": 4, "c": 9, "h": 1, "w": 1 },
   { "t": "plant", "r": 4, "c": 7, "h": 1, "w": 1 },
   { "t": "vending", "r": 4, "c": 1, "h": 1, "w": 1 },
   { "t": "cooler", "r": 4, "c": 8, "h": 1, "w": 1 },
   { "t": "table", "r": 1, "c": 9, "h": 2, "w": 1 },
   { "t": "chair", "r": 0, "c": 9, "h": 1, "w": 1 },
   { "t": "table", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 9, "h": 1, "w": 1 },
   { "t": "plant", "r": 3, "c": 7, "h": 1, "w": 1 },
   { "t": "table", "r": 8, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 5, "h": 1, "w": 1 },
   { "t": "table", "r": 7, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 3, "h": 1, "w": 1 },
   { "t": "piano", "r": 7, "c": 0, "h": 1, "w": 2 },
   { "t": "carpet", "r": 8, "c": 2, "h": 2, "w": 2 },
   { "t": "lectern", "r": 9, "c": 5, "h": 1, "w": 1 },
   { "t": "plant", "r": 10, "c": 0, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Conrad",
    "clues": [
     { "k": "beside", "t": "vending" }
    ]
   },
   {
    "name": "Doris",
    "clues": [
     { "k": "east", "p": "Katherine" }
    ]
   },
   {
    "name": "Helen",
    "clues": [
     { "k": "beside", "t": "carpet" }
    ]
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "on", "t": "chair" }
    ]
   },
   {
    "name": "Julian",
    "clues": [
     { "k": "beside", "t": "plant" }
    ]
   },
   {
    "name": "Katherine",
    "clues": [
     { "k": "alone" },
     { "k": "on", "t": "bench" }
    ]
   },
   {
    "name": "Nellie",
    "clues": [
     { "k": "cols", "p": "Zane", "d": 5 }
    ]
   },
   {
    "name": "Pearl",
    "clues": [
     { "k": "rows", "p": "Helen", "d": 1 },
     { "k": "beside", "t": "chair" }
    ]
   },
   {
    "name": "Walter",
    "clues": [
     {
      "k": "or",
      "a": { "k": "beside", "t": "vending" },
      "b": { "k": "room", "room": "H" }
     },
     { "k": "rows", "p": "Julian", "d": 6 }
    ]
   },
   {
    "name": "Zane",
    "clues": [
     {
      "k": "or",
      "a": { "k": "beside", "t": "vending" },
      "b": { "k": "beside", "t": "carpet" }
     },
     { "k": "north", "p": "Doris" }
    ]
   }
  ],
  "victim": "Vega",
  "par": { "tier": 5, "score": 59 }
 },
 {
  "id": 70,
  "building": "Bookstore",
  "scene": "Textbook Rush",
  "kind": "Bookstore",
  "difficulty": "Expert",
  "story": "First week of classes. The line is out the door, the used copies are gone, and Venetia has been marked down for good.",
  "size": 12,
  "rooms": [
   { "id": "A", "name": "Art Supplies", "floor": "sky" },
   { "id": "B", "name": "Loading Dock", "floor": "concrete" },
   { "id": "C", "name": "Stock Room", "floor": "path" },
   { "id": "D", "name": "Reading Corner", "floor": "rose" },
   { "id": "E", "name": "Checkout", "floor": "tile" },
   { "id": "F", "name": "Textbook Aisles", "floor": "wood" },
   { "id": "G", "name": "Computer Corner", "floor": "lilac" },
   { "id": "H", "name": "Apparel", "floor": "court" },
   { "id": "I", "name": "Gifts", "floor": "mint" }
  ],
  "map": [
   "AAAAABBCCCCC",
   "AAAAABBCCCCC",
   "AAAAABBDDDDD",
   "EEEEEBBDDDDD",
   "EEEEEBBDDDDD",
   "EEEEEBBDDDDD",
   "FFFGGGHHHIII",
   "FFFGGGHHHIII",
   "FFFGGGHHHIII",
   "FFFGGGHHHIII",
   "FFFGGGHHHIII",
   "FFFGGGHHHIII"
  ],
  "empty": [],
  "objects": [
   { "t": "crate", "r": 0, "c": 10, "h": 1, "w": 1 },
   { "t": "crate", "r": 1, "c": 9, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 0, "c": 8, "h": 1, "w": 1 },
   { "t": "vending", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "bench", "r": 2, "c": 5, "h": 1, "w": 2 },
   { "t": "plant", "r": 4, "c": 5, "h": 1, "w": 1 },
   { "t": "turnstile", "r": 5, "c": 5, "h": 1, "w": 1 },
   { "t": "register", "r": 4, "c": 2, "h": 1, "w": 1 },
   { "t": "turnstile", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "register", "r": 5, "c": 3, "h": 1, "w": 1 },
   { "t": "plant", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "bench", "r": 5, "c": 1, "h": 1, "w": 1 },
   { "t": "easel", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "table", "r": 1, "c": 3, "h": 1, "w": 1 },
   { "t": "easel", "r": 2, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 1, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "crate", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 10, "c": 0, "h": 2, "w": 1 },
   { "t": "chair", "r": 8, "c": 2, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 6, "c": 0, "h": 2, "w": 1 },
   { "t": "bookshelf", "r": 6, "c": 2, "h": 1, "w": 1 },
   { "t": "table", "r": 10, "c": 2, "h": 1, "w": 1 },
   { "t": "workstation", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 6, "c": 6, "h": 1, "w": 1 },
   { "t": "register", "r": 10, "c": 6, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 6, "c": 7, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 10, "c": 8, "h": 2, "w": 1 },
   { "t": "fridge", "r": 6, "c": 8, "h": 1, "w": 1 },
   { "t": "crate", "r": 7, "c": 8, "h": 1, "w": 1 },
   { "t": "carpet", "r": 8, "c": 7, "h": 1, "w": 2 },
   { "t": "bookshelf", "r": 6, "c": 9, "h": 1, "w": 1 },
   { "t": "register", "r": 11, "c": 9, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 7, "c": 10, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 8, "c": 9, "h": 2, "w": 1 },
   { "t": "fridge", "r": 7, "c": 9, "h": 1, "w": 1 },
   { "t": "crate", "r": 11, "c": 11, "h": 1, "w": 1 },
   { "t": "carpet", "r": 10, "c": 10, "h": 2, "w": 1 },
   { "t": "workstation", "r": 11, "c": 4, "h": 1, "w": 1 },
   { "t": "printer", "r": 9, "c": 3, "h": 1, "w": 1 },
   { "t": "workstation", "r": 8, "c": 3, "h": 1, "w": 1 },
   { "t": "workstation", "r": 8, "c": 5, "h": 1, "w": 1 },
   { "t": "workstation", "r": 7, "c": 3, "h": 1, "w": 1 },
   { "t": "server", "r": 11, "c": 5, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 10, "c": 3, "h": 1, "w": 1 },
   { "t": "plant", "r": 11, "c": 3, "h": 1, "w": 1 },
   { "t": "table", "r": 3, "c": 10, "h": 2, "w": 1 },
   { "t": "chair", "r": 4, "c": 11, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 2, "c": 11, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 11, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 5, "c": 8, "h": 1, "w": 1 },
   { "t": "carpet", "r": 2, "c": 7, "h": 1, "w": 2 },
   { "t": "plant", "r": 3, "c": 7, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Anthony",
    "clues": [
     { "k": "beside", "t": "bookshelf" },
     { "k": "rows", "p": "George", "d": 4 }
    ]
   },
   {
    "name": "Dorothy",
    "clues": [
     { "k": "beside", "t": "bookshelf" },
     { "k": "alone" }
    ]
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "cols", "p": "Katherine", "d": 1 },
     { "k": "beside", "t": "crate" }
    ]
   },
   {
    "name": "George",
    "clues": [
     { "k": "rows", "p": "Nellie", "d": 2 }
    ]
   },
   {
    "name": "Jonathan",
    "clues": [
     { "k": "room", "room": "F" },
     { "k": "cols", "p": "Francis", "d": -7 }
    ]
   },
   {
    "name": "Katherine",
    "clues": [
     { "k": "bare" },
     {
      "k": "or",
      "a": { "k": "on", "t": "turnstile" },
      "b": { "k": "room", "room": "D" }
     }
    ]
   },
   {
    "name": "Mills",
    "clues": [
     {
      "k": "or",
      "a": { "k": "room", "room": "E" },
      "b": { "k": "room", "room": "A" }
     },
     { "k": "corner" }
    ]
   },
   {
    "name": "Nellie",
    "clues": [
     { "k": "beside", "t": "register" },
     { "k": "east", "p": "Paul" }
    ]
   },
   {
    "name": "Paul",
    "clues": [
     { "k": "beside", "t": "bookshelf" }
    ]
   },
   {
    "name": "Samuel",
    "clues": [
     { "k": "beside", "t": "crate" }
    ]
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "beside", "t": "chair" },
     { "k": "room", "room": "F" }
    ]
   }
  ],
  "victim": "Venetia",
  "par": { "tier": 5, "score": 65 }
 },
 {
  "id": 71,
  "building": "The Union",
  "scene": "First Floor",
  "kind": "Student center",
  "difficulty": "Hard",
  "story": "Open mic at Taylor Down Under. Venus was reading a poem about betrayal.",
  "size": 10,
  "rooms": [
   { "id": "A", "name": "Resource Center", "floor": "lilac" },
   { "id": "B", "name": "Hallway", "floor": "tile" },
   { "id": "C", "name": "Late-Night Lounge", "floor": "concrete" },
   { "id": "D", "name": "Coffee Counter", "floor": "sky" },
   { "id": "E", "name": "Taylor Down Under", "floor": "rose", "prep": "in" },
   { "id": "F", "name": "TDU Stage", "floor": "wood", "prep": "on the" },
   { "id": "G", "name": "Pantry", "floor": "court" }
  ],
  "map": [
   "AAAABCCCCC",
   "AAAABCCCCC",
   "AAAABCCCCC",
   "DDDDBEEEEE",
   "DDDDBEEEEE",
   "DDDDBEEEEE",
   "FFFFBBBBBB",
   "FFFFBGGGGG",
   "FFFFBGGGGG",
   "FFFFBGGGGG"
  ],
  "floor": [
   1,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "counter", "r": 3, "c": 2, "h": 1, "w": 2 },
   { "t": "register", "r": 3, "c": 1, "h": 1, "w": 1 },
   { "t": "oven", "r": 5, "c": 1, "h": 1, "w": 1 },
   { "t": "icecream", "r": 4, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "desk", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 0, "c": 2, "h": 1, "w": 1 },
   { "t": "plant", "r": 2, "c": 3, "h": 1, "w": 1 },
   { "t": "printer", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "table", "r": 4, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 6, "h": 1, "w": 1 },
   { "t": "counter", "r": 3, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 7, "h": 1, "w": 1 },
   { "t": "register", "r": 3, "c": 5, "h": 1, "w": 1 },
   { "t": "plant", "r": 5, "c": 5, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 7, "c": 6, "h": 1, "w": 1 },
   { "t": "register", "r": 7, "c": 8, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 7, "c": 9, "h": 2, "w": 1 },
   { "t": "fridge", "r": 9, "c": 7, "h": 1, "w": 1 },
   { "t": "crate", "r": 8, "c": 7, "h": 1, "w": 1 },
   { "t": "carpet", "r": 8, "c": 5, "h": 1, "w": 2 },
   { "t": "bench", "r": 3, "c": 4, "h": 2, "w": 1 },
   { "t": "plant", "r": 6, "c": 5, "h": 1, "w": 1 },
   { "t": "vending", "r": 2, "c": 4, "h": 1, "w": 1 },
   { "t": "cooler", "r": 6, "c": 7, "h": 1, "w": 1 },
   { "t": "pooltable", "r": 1, "c": 6, "h": 1, "w": 2 },
   { "t": "arcade", "r": 2, "c": 7, "h": 1, "w": 1 },
   { "t": "sofa", "r": 0, "c": 7, "h": 1, "w": 2 },
   { "t": "chair", "r": 1, "c": 9, "h": 1, "w": 1 },
   { "t": "tv", "r": 2, "c": 6, "h": 1, "w": 1 },
   { "t": "piano", "r": 9, "c": 1, "h": 1, "w": 2 },
   { "t": "spotlight", "r": 9, "c": 3, "h": 1, "w": 1 },
   { "t": "lectern", "r": 6, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 0, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Bruce",
    "clues": [
     { "k": "room", "room": "E" }
    ]
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "diag", "p": "Katherine" }
    ]
   },
   {
    "name": "Joanne",
    "clues": [
     { "k": "cols", "p": "Linwood", "d": 1 }
    ]
   },
   {
    "name": "Katherine",
    "clues": [
     { "k": "beside", "t": "crate" }
    ]
   },
   {
    "name": "Linwood",
    "clues": [
     { "k": "cols", "p": "Margaret", "d": -6 }
    ]
   },
   {
    "name": "Margaret",
    "clues": [
     { "k": "beside", "t": "pooltable" }
    ]
   },
   {
    "name": "Robert",
    "clues": [
     { "k": "beside", "t": "vending" },
     { "k": "on", "t": "bench" }
    ]
   },
   {
    "name": "Sheary",
    "clues": [
     { "k": "beside", "t": "bookshelf" }
    ]
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "beside", "t": "icecream" },
     { "k": "diag", "p": "Linwood" }
    ]
   }
  ],
  "victim": "Venus",
  "par": { "tier": 4, "score": 33 }
 },
 {
  "id": 72,
  "building": "The Union",
  "scene": "Second Floor",
  "kind": "Student center",
  "difficulty": "Hard",
  "story": "Forty clubs, forty tables, one signup sheet. Verena joined the wrong one.",
  "size": 10,
  "rooms": [
   { "id": "A", "name": "Second Floor Lounge", "floor": "mint" },
   { "id": "B", "name": "Hallway", "floor": "tile" },
   { "id": "C", "name": "Room 256", "floor": "wood", "prep": "in" },
   { "id": "D", "name": "Room 206", "floor": "rose", "prep": "in" },
   { "id": "E", "name": "Event Services Desk", "floor": "lilac", "prep": "at the" },
   { "id": "F", "name": "Clubhouse", "floor": "concrete" },
   { "id": "G", "name": "Room 203", "floor": "court", "prep": "in" }
  ],
  "map": [
   "AAAABCCCCC",
   "AAAABCCCCC",
   "AAAABCCCCC",
   "DDDDBCCCCC",
   "DDDDBBBBBB",
   "DDDDBEEFFF",
   "GGGGBEEFFF",
   "GGGGBEEFFF",
   "GGGGBEEFFF",
   "GGGGBEEFFF"
  ],
  "floor": [
   2,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "desk", "r": 8, "c": 5, "h": 1, "w": 1 },
   { "t": "register", "r": 5, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 5, "h": 1, "w": 1 },
   { "t": "plant", "r": 5, "c": 6, "h": 1, "w": 1 },
   { "t": "bench", "r": 6, "c": 5, "h": 1, "w": 2 },
   { "t": "table", "r": 4, "c": 1, "h": 1, "w": 2 },
   { "t": "chair", "r": 3, "c": 2, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 4, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 1, "h": 1, "w": 1 },
   { "t": "tv", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "sofa", "r": 1, "c": 0, "h": 2, "w": 1 },
   { "t": "carpet", "r": 1, "c": 1, "h": 1, "w": 2 },
   { "t": "table", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "plant", "r": 2, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "tv", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "pooltable", "r": 6, "c": 8, "h": 2, "w": 1 },
   { "t": "arcade", "r": 9, "c": 7, "h": 1, "w": 1 },
   { "t": "sofa", "r": 5, "c": 7, "h": 2, "w": 1 },
   { "t": "chair", "r": 5, "c": 9, "h": 1, "w": 1 },
   { "t": "tv", "r": 6, "c": 9, "h": 1, "w": 1 },
   { "t": "bench", "r": 6, "c": 4, "h": 2, "w": 1 },
   { "t": "plant", "r": 1, "c": 4, "h": 1, "w": 1 },
   { "t": "vending", "r": 4, "c": 6, "h": 1, "w": 1 },
   { "t": "cooler", "r": 3, "c": 4, "h": 1, "w": 1 },
   { "t": "lectern", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 8, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 2, "h": 1, "w": 1 },
   { "t": "desk", "r": 9, "c": 3, "h": 1, "w": 1 },
   { "t": "desk", "r": 8, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 2, "h": 1, "w": 1 },
   { "t": "plant", "r": 6, "c": 2, "h": 1, "w": 1 },
   { "t": "table", "r": 3, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 9, "h": 1, "w": 1 },
   { "t": "table", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 8, "h": 1, "w": 1 },
   { "t": "piano", "r": 1, "c": 5, "h": 2, "w": 1 },
   { "t": "carpet", "r": 1, "c": 6, "h": 2, "w": 2 },
   { "t": "lectern", "r": 3, "c": 7, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 8, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Bernice",
    "clues": [
     { "k": "south", "p": "Pearl" }
    ]
   },
   {
    "name": "Clyde",
    "clues": [
     { "k": "bare" }
    ]
   },
   {
    "name": "Doris",
    "clues": [
     { "k": "beside", "t": "chair" }
    ]
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "beside", "t": "vending" }
    ]
   },
   {
    "name": "Jonathan",
    "clues": [
     { "k": "notsame", "p": "Samuel" }
    ]
   },
   {
    "name": "Linwood",
    "clues": [
     { "k": "diag", "p": "Francis" }
    ]
   },
   {
    "name": "Nellie",
    "clues": [
     { "k": "on", "t": "bench" },
     { "k": "cols", "p": "Clyde", "d": 2 }
    ]
   },
   {
    "name": "Pearl",
    "clues": [
     { "k": "diag", "p": "Bernice" }
    ]
   },
   {
    "name": "Samuel",
    "clues": [
     { "k": "beside", "t": "arcade" },
     { "k": "rows", "p": "Pearl", "d": 3 }
    ]
   }
  ],
  "victim": "Verena",
  "par": { "tier": 4, "score": 40 }
 },
 {
  "id": 73,
  "building": "The Union",
  "scene": "Third Floor",
  "kind": "Student center",
  "difficulty": "Hard",
  "story": "The student senate has been debating the same bill for six hours. Verity moved to adjourn, permanently.",
  "size": 10,
  "rooms": [
   { "id": "A", "name": "Room 311", "floor": "sky", "prep": "in" },
   { "id": "B", "name": "Third Floor Lounge", "floor": "mint" },
   { "id": "C", "name": "Student Government Office", "floor": "rose" },
   { "id": "D", "name": "Room 302", "floor": "wood", "prep": "in" },
   { "id": "E", "name": "Hallway", "floor": "tile" },
   { "id": "F", "name": "Room 305", "floor": "court", "prep": "in" },
   { "id": "G", "name": "Room 307", "floor": "lilac", "prep": "in" }
  ],
  "map": [
   "AAAABBBBBB",
   "AAAABBBBBB",
   "AAAABBBBBB",
   "CCCCDDDDDD",
   "CCCCDDDDDD",
   "CCCCDDDDDD",
   "EEEEEEEEEE",
   "FFFFFGGGGG",
   "FFFFFGGGGG",
   "FFFFFGGGGG"
  ],
  "floor": [
   3,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "bench", "r": 6, "c": 4, "h": 1, "w": 2 },
   { "t": "plant", "r": 6, "c": 6, "h": 1, "w": 1 },
   { "t": "cooler", "r": 6, "c": 3, "h": 1, "w": 1 },
   { "t": "desk", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 3, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 3, "c": 1, "h": 1, "w": 1 },
   { "t": "plant", "r": 3, "c": 2, "h": 1, "w": 1 },
   { "t": "printer", "r": 4, "c": 3, "h": 1, "w": 1 },
   { "t": "table", "r": 1, "c": 1, "h": 1, "w": 2 },
   { "t": "chair", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 2, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 3, "h": 1, "w": 1 },
   { "t": "plant", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "tv", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "lectern", "r": 8, "c": 0, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 8, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 4, "h": 1, "w": 1 },
   { "t": "desk", "r": 8, "c": 3, "h": 1, "w": 1 },
   { "t": "desk", "r": 7, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 1, "h": 1, "w": 1 },
   { "t": "plant", "r": 9, "c": 1, "h": 1, "w": 1 },
   { "t": "sofa", "r": 8, "c": 9, "h": 2, "w": 1 },
   { "t": "carpet", "r": 8, "c": 6, "h": 1, "w": 2 },
   { "t": "sofa", "r": 7, "c": 5, "h": 1, "w": 2 },
   { "t": "table", "r": 9, "c": 5, "h": 1, "w": 1 },
   { "t": "plant", "r": 7, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 6, "h": 1, "w": 1 },
   { "t": "tv", "r": 7, "c": 9, "h": 1, "w": 1 },
   { "t": "lectern", "r": 3, "c": 6, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 5, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 6, "h": 1, "w": 1 },
   { "t": "desk", "r": 5, "c": 4, "h": 1, "w": 1 },
   { "t": "desk", "r": 3, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 8, "h": 1, "w": 1 },
   { "t": "plant", "r": 3, "c": 5, "h": 1, "w": 1 },
   { "t": "table", "r": 1, "c": 5, "h": 1, "w": 2 },
   { "t": "chair", "r": 2, "c": 6, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 0, "c": 9, "h": 1, "w": 1 },
   { "t": "carpet", "r": 0, "c": 4, "h": 2, "w": 1 },
   { "t": "plant", "r": 0, "c": 7, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Agness",
    "clues": [
     { "k": "beside", "t": "sofa" }
    ]
   },
   {
    "name": "Bruce",
    "clues": [
     { "k": "diag", "p": "Linda" }
    ]
   },
   {
    "name": "Dorothy",
    "clues": [
     { "k": "notroom", "room": "B" }
    ]
   },
   {
    "name": "Edith",
    "clues": [
     { "k": "rows", "p": "Bruce", "d": -7 }
    ]
   },
   {
    "name": "Henry",
    "clues": [
     { "k": "on", "t": "chair" },
     { "k": "diag", "p": "Sheary" }
    ]
   },
   {
    "name": "John",
    "clues": [
     { "k": "cols", "p": "Linda", "d": -4 }
    ]
   },
   {
    "name": "Linda",
    "clues": [
     { "k": "rows", "p": "Henry", "d": 2 },
     { "k": "beside", "t": "whiteboard" }
    ]
   },
   {
    "name": "Pearl",
    "clues": [
     { "k": "beside", "t": "chair" },
     { "k": "same", "p": "Dorothy" }
    ]
   },
   {
    "name": "Sheary",
    "clues": [
     { "k": "notbeside", "t": "printer" }
    ]
   }
  ],
  "victim": "Verity",
  "par": { "tier": 4, "score": 35 }
 },
 {
  "id": 74,
  "building": "Planetarium at Miller Hall",
  "scene": "Ground Floor",
  "kind": "Academic building",
  "difficulty": "Expert",
  "story": "There is a rock lab in the basement of Miller Hall. Vernie did not have a rock-solid alibi, or a pulse.",
  "size": 11,
  "rooms": [
   { "id": "A", "name": "Room G025", "floor": "lilac", "prep": "in" },
   { "id": "B", "name": "Rock Storage", "floor": "concrete" },
   { "id": "C", "name": "Hallway", "floor": "tile" },
   { "id": "D", "name": "Mineral Display", "floor": "path" },
   { "id": "E", "name": "Room G006", "floor": "rose", "prep": "in" },
   { "id": "F", "name": "Room G004", "floor": "mint", "prep": "in" },
   { "id": "G", "name": "Room G002", "floor": "wood", "prep": "in" },
   { "id": "H", "name": "Seismograph Room", "floor": "sky" }
  ],
  "map": [
   "AAABBCDDDDD",
   "AAABBCDDDDD",
   "AAABBCDDDDD",
   "AAABBCEEEEE",
   "AAABBCEEEEE",
   "FFFFFCEEEEE",
   "FFFFFCCCCCC",
   "FFFFFCGGGGG",
   "HHHHHCGGGGG",
   "HHHHHCGGGGG",
   "HHHHHCGGGGG"
  ],
  "floor": [
   1,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "crate", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "crate", "r": 4, "c": 3, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 2, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 3, "h": 1, "w": 1 },
   { "t": "labtable", "r": 7, "c": 1, "h": 1, "w": 2 },
   { "t": "chair", "r": 7, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "workstation", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 5, "c": 1, "h": 1, "w": 1 },
   { "t": "plant", "r": 5, "c": 4, "h": 1, "w": 1 },
   { "t": "workstation", "r": 0, "c": 2, "h": 1, "w": 1 },
   { "t": "printer", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "workstation", "r": 4, "c": 0, "h": 1, "w": 1 },
   { "t": "workstation", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "workstation", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "server", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "plant", "r": 1, "c": 2, "h": 1, "w": 1 },
   { "t": "table", "r": 4, "c": 8, "h": 1, "w": 2 },
   { "t": "chair", "r": 4, "c": 10, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 4, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 9, "h": 1, "w": 1 },
   { "t": "plant", "r": 3, "c": 7, "h": 1, "w": 1 },
   { "t": "tv", "r": 3, "c": 6, "h": 1, "w": 1 },
   { "t": "labtable", "r": 8, "c": 2, "h": 2, "w": 1 },
   { "t": "chair", "r": 9, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 1, "h": 1, "w": 1 },
   { "t": "workstation", "r": 8, "c": 3, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 9, "c": 0, "h": 1, "w": 1 },
   { "t": "plant", "r": 10, "c": 2, "h": 1, "w": 1 },
   { "t": "display", "r": 2, "c": 10, "h": 1, "w": 1 },
   { "t": "bench", "r": 1, "c": 7, "h": 1, "w": 2 },
   { "t": "sculpture", "r": 1, "c": 6, "h": 1, "w": 1 },
   { "t": "statue", "r": 2, "c": 9, "h": 1, "w": 1 },
   { "t": "bench", "r": 3, "c": 5, "h": 2, "w": 1 },
   { "t": "plant", "r": 6, "c": 9, "h": 1, "w": 1 },
   { "t": "vending", "r": 5, "c": 5, "h": 1, "w": 1 },
   { "t": "cooler", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "lectern", "r": 7, "c": 9, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 10, "c": 10, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 7, "h": 1, "w": 1 },
   { "t": "desk", "r": 7, "c": 10, "h": 1, "w": 1 },
   { "t": "desk", "r": 9, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 7, "h": 1, "w": 1 },
   { "t": "plant", "r": 10, "c": 9, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Alexander",
    "clues": [
     { "k": "rows", "p": "Francis", "d": -1 }
    ]
   },
   {
    "name": "Bernice",
    "clues": [
     { "k": "beside", "t": "bench" }
    ]
   },
   {
    "name": "Charles",
    "clues": [
     { "k": "on", "t": "chair" },
     { "k": "east", "p": "Henry" }
    ]
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "beside", "t": "cooler" }
    ]
   },
   {
    "name": "George",
    "clues": [
     { "k": "diag", "p": "Julian" }
    ]
   },
   {
    "name": "Henry",
    "clues": [
     { "k": "notbeside", "t": "vending" }
    ]
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "beside", "t": "table" }
    ]
   },
   {
    "name": "Julian",
    "clues": [
     { "k": "diag", "p": "Inez" }
    ]
   },
   {
    "name": "Wallace",
    "clues": [
     { "k": "rows", "p": "Henry", "d": 8 }
    ]
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "room", "room": "A" },
     { "k": "on", "t": "workstation" }
    ]
   }
  ],
  "victim": "Vernie",
  "par": { "tier": 5, "score": 49 }
 },
 {
  "id": 75,
  "building": "Planetarium at Miller Hall",
  "scene": "First Floor",
  "kind": "Academic building",
  "difficulty": "Expert",
  "story": "Tonight's show is about black holes. Verne went in and did not come out.",
  "size": 11,
  "rooms": [
   { "id": "A", "name": "Telescope Closet", "floor": "concrete" },
   { "id": "B", "name": "Planetarium", "floor": "night" },
   { "id": "C", "name": "Room 1109", "floor": "rose", "prep": "in" },
   { "id": "D", "name": "Hallway", "floor": "tile" },
   { "id": "E", "name": "Room 1101", "floor": "wood", "prep": "in" },
   { "id": "F", "name": "Lobby", "floor": "path" },
   { "id": "G", "name": "Room 1107", "floor": "court", "prep": "in" },
   { "id": "H", "name": "Room 1111", "floor": "sky", "prep": "in" }
  ],
  "map": [
   "AAABBBBBCCC",
   "AAABBBBBCCC",
   "AAABBBBBCCC",
   "AAABBBBBCCC",
   "DDDDDDDDDDD",
   "EEEEEDFFFFF",
   "EEEEEDFFFFF",
   "EEEEEDFFFFF",
   "GGGGGDHHHHH",
   "GGGGGDHHHHH",
   "GGGGGDHHHHH"
  ],
  "floor": [
   2,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "table", "r": 1, "c": 9, "h": 2, "w": 1 },
   { "t": "chair", "r": 2, "c": 8, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 3, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 10, "h": 1, "w": 1 },
   { "t": "telescope", "r": 3, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "workstation", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "crate", "r": 1, "c": 2, "h": 1, "w": 1 },
   { "t": "lectern", "r": 7, "c": 4, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 5, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 2, "h": 1, "w": 1 },
   { "t": "desk", "r": 7, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 3, "h": 1, "w": 1 },
   { "t": "plant", "r": 5, "c": 1, "h": 1, "w": 1 },
   { "t": "workstation", "r": 10, "c": 7, "h": 1, "w": 1 },
   { "t": "printer", "r": 8, "c": 9, "h": 1, "w": 1 },
   { "t": "workstation", "r": 8, "c": 10, "h": 1, "w": 1 },
   { "t": "workstation", "r": 10, "c": 10, "h": 1, "w": 1 },
   { "t": "server", "r": 9, "c": 10, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 8, "c": 6, "h": 1, "w": 1 },
   { "t": "plant", "r": 10, "c": 8, "h": 1, "w": 1 },
   { "t": "plant", "r": 5, "c": 6, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 5, "c": 10, "h": 1, "w": 1 },
   { "t": "bench", "r": 7, "c": 9, "h": 1, "w": 2 },
   { "t": "turnstile", "r": 6, "c": 7, "h": 1, "w": 1 },
   { "t": "carpet", "r": 6, "c": 8, "h": 1, "w": 2 },
   { "t": "sofa", "r": 7, "c": 6, "h": 1, "w": 2 },
   { "t": "lectern", "r": 8, "c": 0, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 9, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 2, "h": 1, "w": 1 },
   { "t": "desk", "r": 9, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 3, "h": 1, "w": 1 },
   { "t": "plant", "r": 10, "c": 2, "h": 1, "w": 1 },
   { "t": "bench", "r": 4, "c": 6, "h": 1, "w": 2 },
   { "t": "plant", "r": 9, "c": 5, "h": 1, "w": 1 },
   { "t": "vending", "r": 4, "c": 0, "h": 1, "w": 1 },
   { "t": "cooler", "r": 4, "c": 10, "h": 1, "w": 1 },
   { "t": "projector", "r": 2, "c": 4, "h": 1, "w": 1 },
   { "t": "seat", "r": 1, "c": 4, "h": 1, "w": 1 },
   { "t": "seat", "r": 1, "c": 7, "h": 1, "w": 1 },
   { "t": "seat", "r": 0, "c": 4, "h": 1, "w": 1 },
   { "t": "seat", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "seat", "r": 3, "c": 7, "h": 1, "w": 1 },
   { "t": "desk", "r": 0, "c": 7, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Agness",
    "clues": [
     { "k": "beside", "t": "bench" }
    ]
   },
   {
    "name": "Conrad",
    "clues": [
     { "k": "beside", "t": "turnstile" }
    ]
   },
   {
    "name": "Doris",
    "clues": [
     { "k": "diag", "p": "Agness" }
    ]
   },
   {
    "name": "George",
    "clues": [
     { "k": "cols", "p": "Conrad", "d": -5 }
    ]
   },
   {
    "name": "Helen",
    "clues": [
     { "k": "diag", "p": "James" }
    ]
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "on", "t": "chair" }
    ]
   },
   {
    "name": "James",
    "clues": [
     { "k": "room", "room": "E" },
     { "k": "beside", "t": "whiteboard" }
    ]
   },
   {
    "name": "Samuel",
    "clues": [
     { "k": "beside", "t": "telescope" }
    ]
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "room", "room": "H" }
    ]
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "rows", "p": "Helen", "d": -6 },
     { "k": "cols", "p": "Agness", "d": -3 }
    ]
   }
  ],
  "victim": "Verne",
  "par": { "tier": 5, "score": 44 }
 },
 {
  "id": 76,
  "building": "Planetarium at Miller Hall",
  "scene": "Second Floor",
  "kind": "Academic building",
  "difficulty": "Expert",
  "story": "A meteor shower is due at midnight. Up on the observing deck, Veronica is seeing stars.",
  "size": 11,
  "rooms": [
   { "id": "A", "name": "Astronomy Office", "floor": "rose" },
   { "id": "B", "name": "Room 2180", "floor": "court", "prep": "in" },
   { "id": "C", "name": "Room 2101", "floor": "sky", "prep": "in" },
   { "id": "D", "name": "Hallway", "floor": "tile" },
   { "id": "E", "name": "Observing Deck", "floor": "night", "prep": "on the" },
   { "id": "F", "name": "Map Room", "floor": "mint" },
   { "id": "G", "name": "Star Lounge", "floor": "lilac" },
   { "id": "H", "name": "Room 2110", "floor": "wood", "prep": "in" }
  ],
  "map": [
   "AAABBBBCCCC",
   "AAABBBBCCCC",
   "AAABBBBCCCC",
   "AAABBBBCCCC",
   "DDDDDDDDDDD",
   "EEEEEFFFFFF",
   "EEEEEFFFFFF",
   "EEEEEFFFFFF",
   "GGGGGHHHHHH",
   "GGGGGHHHHHH",
   "GGGGGHHHHHH"
  ],
  "floor": [
   3,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "bench", "r": 4, "c": 7, "h": 1, "w": 2 },
   { "t": "plant", "r": 4, "c": 3, "h": 1, "w": 1 },
   { "t": "vending", "r": 4, "c": 1, "h": 1, "w": 1 },
   { "t": "cooler", "r": 4, "c": 0, "h": 1, "w": 1 },
   { "t": "desk", "r": 1, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 2, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 3, "c": 1, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "printer", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "carpet", "r": 2, "c": 2, "h": 2, "w": 1 },
   { "t": "telescope", "r": 7, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 4, "h": 1, "w": 1 },
   { "t": "telescope", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 1, "h": 1, "w": 1 },
   { "t": "workstation", "r": 5, "c": 0, "h": 1, "w": 1 },
   { "t": "crate", "r": 5, "c": 3, "h": 1, "w": 1 },
   { "t": "sofa", "r": 8, "c": 2, "h": 1, "w": 2 },
   { "t": "carpet", "r": 9, "c": 1, "h": 1, "w": 2 },
   { "t": "table", "r": 8, "c": 0, "h": 1, "w": 1 },
   { "t": "plant", "r": 8, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 0, "h": 1, "w": 1 },
   { "t": "tv", "r": 10, "c": 4, "h": 1, "w": 1 },
   { "t": "workstation", "r": 1, "c": 10, "h": 1, "w": 1 },
   { "t": "printer", "r": 2, "c": 7, "h": 1, "w": 1 },
   { "t": "workstation", "r": 1, "c": 7, "h": 1, "w": 1 },
   { "t": "workstation", "r": 3, "c": 8, "h": 1, "w": 1 },
   { "t": "workstation", "r": 3, "c": 7, "h": 1, "w": 1 },
   { "t": "server", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 0, "c": 10, "h": 1, "w": 1 },
   { "t": "plant", "r": 3, "c": 10, "h": 1, "w": 1 },
   { "t": "lectern", "r": 2, "c": 6, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 1, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 3, "h": 1, "w": 1 },
   { "t": "desk", "r": 3, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 5, "h": 1, "w": 1 },
   { "t": "plant", "r": 3, "c": 6, "h": 1, "w": 1 },
   { "t": "lectern", "r": 10, "c": 10, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 8, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 5, "h": 1, "w": 1 },
   { "t": "desk", "r": 10, "c": 5, "h": 1, "w": 1 },
   { "t": "desk", "r": 8, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 10, "c": 6, "h": 1, "w": 1 },
   { "t": "plant", "r": 8, "c": 5, "h": 1, "w": 1 },
   { "t": "table", "r": 6, "c": 7, "h": 1, "w": 2 },
   { "t": "chair", "r": 7, "c": 8, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 5, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 8, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 5, "c": 5, "h": 1, "w": 1 },
   { "t": "carpet", "r": 6, "c": 10, "h": 2, "w": 1 },
   { "t": "plant", "r": 5, "c": 7, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Doris",
    "clues": [
     { "k": "beside", "t": "chair" }
    ]
   },
   {
    "name": "Emmert",
    "clues": [
     { "k": "cols", "p": "Helen", "d": -1 }
    ]
   },
   {
    "name": "Helen",
    "clues": [
     { "k": "diag", "p": "Emmert" },
     { "k": "on", "t": "bench" }
    ]
   },
   {
    "name": "Julian",
    "clues": [
     { "k": "room", "room": "B" }
    ]
   },
   {
    "name": "Lois",
    "clues": [
     { "k": "cols", "p": "Julian", "d": 2 }
    ]
   },
   {
    "name": "Nellie",
    "clues": [
     { "k": "beside", "t": "chair" },
     { "k": "room", "room": "E" }
    ]
   },
   {
    "name": "Otto",
    "clues": [
     { "k": "diag", "p": "Tyler" }
    ]
   },
   {
    "name": "Sheary",
    "clues": [
     { "k": "beside", "t": "plant" },
     { "k": "diag", "p": "Walter" }
    ]
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "rows", "p": "Helen", "d": -4 }
    ]
   },
   {
    "name": "Walter",
    "clues": [
     { "k": "beside", "t": "sofa" }
    ]
   }
  ],
  "victim": "Veronica",
  "par": { "tier": 4, "score": 47 }
 },
 {
  "id": 77,
  "building": "UREC",
  "scene": "First Floor",
  "kind": "Recreation center",
  "difficulty": "Expert",
  "story": "The free-standing wall in the Adventure Center is 33 feet high. Vickie took the fast way down.",
  "size": 11,
  "rooms": [
   { "id": "A", "name": "Adventure Center", "floor": "mint" },
   { "id": "B", "name": "Atrium", "floor": "concrete" },
   { "id": "C", "name": "Hallway", "floor": "tile" },
   { "id": "D", "name": "Locker Room", "floor": "lilac" },
   { "id": "E", "name": "Welcome Center", "floor": "court" },
   { "id": "F", "name": "Aquatics Center", "floor": "sky" },
   { "id": "G", "name": "Equipment Center", "floor": "path" },
   { "id": "H", "name": "Room 124", "floor": "rose", "prep": "in" }
  ],
  "map": [
   "AAABBBCDDDD",
   "AAABBBCDDDD",
   "AAABBBCDDDD",
   "AAABBBCEEEE",
   "AAABBBCEEEE",
   "AAABBBCEEEE",
   "FFFFGGCCCCC",
   "FFFFGGCHHHH",
   "FFFFGGCHHHH",
   "FFFFGGCHHHH",
   "FFFFGGCHHHH"
  ],
  "floor": [
   1,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "crate", "r": 8, "c": 4, "h": 1, "w": 1 },
   { "t": "crate", "r": 6, "c": 5, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 7, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 10, "c": 4, "h": 1, "w": 1 },
   { "t": "desk", "r": 3, "c": 9, "h": 1, "w": 1 },
   { "t": "register", "r": 4, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 10, "h": 1, "w": 1 },
   { "t": "plant", "r": 4, "c": 10, "h": 1, "w": 1 },
   { "t": "bench", "r": 5, "c": 9, "h": 1, "w": 2 },
   { "t": "lockers", "r": 1, "c": 7, "h": 2, "w": 1 },
   { "t": "bench", "r": 1, "c": 8, "h": 1, "w": 2 },
   { "t": "bench", "r": 5, "c": 6, "h": 2, "w": 1 },
   { "t": "plant", "r": 10, "c": 6, "h": 1, "w": 1 },
   { "t": "vending", "r": 9, "c": 6, "h": 1, "w": 1 },
   { "t": "cooler", "r": 6, "c": 9, "h": 1, "w": 1 },
   { "t": "table", "r": 8, "c": 8, "h": 1, "w": 2 },
   { "t": "chair", "r": 9, "c": 9, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 7, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 10, "h": 1, "w": 1 },
   { "t": "plant", "r": 10, "c": 8, "h": 1, "w": 1 },
   { "t": "tv", "r": 10, "c": 9, "h": 1, "w": 1 },
   { "t": "climbwall", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "mat", "r": 4, "c": 0, "h": 1, "w": 1 },
   { "t": "climbwall", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "mat", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "crate", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "bench", "r": 2, "c": 2, "h": 2, "w": 1 },
   { "t": "plant", "r": 3, "c": 3, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 2, "c": 3, "h": 1, "w": 1 },
   { "t": "plant", "r": 1, "c": 5, "h": 1, "w": 1 },
   { "t": "bench", "r": 5, "c": 4, "h": 1, "w": 2 },
   { "t": "turnstile", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "carpet", "r": 2, "c": 4, "h": 2, "w": 1 },
   { "t": "sofa", "r": 4, "c": 3, "h": 2, "w": 1 },
   { "t": "pool", "r": 6, "c": 2, "h": 2, "w": 2 },
   { "t": "bench", "r": 9, "c": 0, "h": 2, "w": 1 },
   { "t": "bench", "r": 10, "c": 2, "h": 1, "w": 2 },
   { "t": "lockers", "r": 6, "c": 0, "h": 1, "w": 2 },
   { "t": "plant", "r": 10, "c": 1, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Anthony",
    "clues": [
     { "k": "rows", "p": "Charles", "d": -5 },
     { "k": "beside", "t": "plant" }
    ]
   },
   {
    "name": "Bruce",
    "clues": [
     { "k": "diag", "p": "Katherine" }
    ]
   },
   {
    "name": "Charles",
    "clues": [
     { "k": "beside", "t": "whiteboard" }
    ]
   },
   {
    "name": "Dorothy",
    "clues": [
     { "k": "beside", "t": "vending" }
    ]
   },
   {
    "name": "George",
    "clues": [
     { "k": "on", "t": "bench" }
    ]
   },
   {
    "name": "Jonathan",
    "clues": [
     { "k": "east", "p": "Ronald" }
    ]
   },
   {
    "name": "Katherine",
    "clues": [
     { "k": "beside", "t": "mat" }
    ]
   },
   {
    "name": "Martha",
    "clues": [
     { "k": "beside", "t": "tv" }
    ]
   },
   {
    "name": "Ronald",
    "clues": [
     { "k": "beside", "t": "bench" },
     { "k": "cols", "p": "Tyler", "d": 1 }
    ]
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "south", "p": "Jonathan" },
     { "k": "diag", "p": "Katherine" }
    ]
   }
  ],
  "victim": "Vickie",
  "par": { "tier": 5, "score": 47 }
 },
 {
  "id": 78,
  "building": "UREC",
  "scene": "Second Floor",
  "kind": "Recreation center",
  "difficulty": "Expert",
  "story": "Intramural finals in the Main Gym. The whistle blows, and only Viggo fails to stop.",
  "size": 12,
  "rooms": [
   { "id": "A", "name": "Cycle Studio", "floor": "lilac" },
   { "id": "B", "name": "Main Gym", "floor": "court" },
   { "id": "C", "name": "Demonstration Kitchen", "floor": "sky" },
   { "id": "D", "name": "Basketball Court", "floor": "mint" },
   { "id": "E", "name": "Training Room", "floor": "wood" },
   { "id": "F", "name": "Hallway", "floor": "tile" },
   { "id": "G", "name": "Fitness Center", "floor": "concrete" },
   { "id": "H", "name": "Wellness Center", "floor": "path" },
   { "id": "I", "name": "Club Room", "floor": "rose" }
  ],
  "map": [
   "AAAABBBBCCCC",
   "AAAABBBBCCCC",
   "AAAABBBBCCCC",
   "DDDDBBBBEEEE",
   "DDDDBBBBEEEE",
   "DDDDBBBBEEEE",
   "DDDDBBBBEEEE",
   "FFFFFFFFFFFF",
   "GGGGFHHHIIII",
   "GGGGFHHHIIII",
   "GGGGFHHHIIII",
   "GGGGFHHHIIII"
  ],
  "floor": [
   2,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "treadmill", "r": 1, "c": 2, "h": 1, "w": 1 },
   { "t": "tv", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "treadmill", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "mat", "r": 1, "c": 3, "h": 1, "w": 1 },
   { "t": "stove", "r": 2, "c": 8, "h": 1, "w": 1 },
   { "t": "fridge", "r": 0, "c": 11, "h": 1, "w": 1 },
   { "t": "table", "r": 0, "c": 9, "h": 1, "w": 1 },
   { "t": "counter", "r": 2, "c": 9, "h": 1, "w": 2 },
   { "t": "chair", "r": 1, "c": 9, "h": 1, "w": 1 },
   { "t": "desk", "r": 10, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 10, "c": 6, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 8, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 11, "c": 5, "h": 1, "w": 1 },
   { "t": "plant", "r": 9, "c": 5, "h": 1, "w": 1 },
   { "t": "printer", "r": 8, "c": 7, "h": 1, "w": 1 },
   { "t": "weights", "r": 8, "c": 0, "h": 1, "w": 2 },
   { "t": "treadmill", "r": 10, "c": 3, "h": 1, "w": 1 },
   { "t": "treadmill", "r": 10, "c": 0, "h": 1, "w": 1 },
   { "t": "mat", "r": 10, "c": 2, "h": 1, "w": 1 },
   { "t": "cooler", "r": 11, "c": 1, "h": 1, "w": 1 },
   { "t": "sofa", "r": 9, "c": 8, "h": 2, "w": 1 },
   { "t": "carpet", "r": 9, "c": 10, "h": 2, "w": 1 },
   { "t": "sofa", "r": 11, "c": 9, "h": 1, "w": 2 },
   { "t": "table", "r": 11, "c": 8, "h": 1, "w": 1 },
   { "t": "plant", "r": 8, "c": 10, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 8, "h": 1, "w": 1 },
   { "t": "tv", "r": 8, "c": 11, "h": 1, "w": 1 },
   { "t": "bench", "r": 7, "c": 10, "h": 1, "w": 2 },
   { "t": "plant", "r": 7, "c": 1, "h": 1, "w": 1 },
   { "t": "vending", "r": 7, "c": 7, "h": 1, "w": 1 },
   { "t": "cooler", "r": 7, "c": 3, "h": 1, "w": 1 },
   { "t": "hoop", "r": 6, "c": 3, "h": 1, "w": 1 },
   { "t": "bench", "r": 4, "c": 0, "h": 2, "w": 1 },
   { "t": "cooler", "r": 5, "c": 3, "h": 1, "w": 1 },
   { "t": "mat", "r": 3, "c": 2, "h": 1, "w": 1 },
   { "t": "mat", "r": 5, "c": 8, "h": 1, "w": 1 },
   { "t": "cooler", "r": 4, "c": 11, "h": 1, "w": 1 },
   { "t": "mat", "r": 3, "c": 10, "h": 1, "w": 1 },
   { "t": "mat", "r": 5, "c": 11, "h": 1, "w": 1 },
   { "t": "tv", "r": 3, "c": 11, "h": 1, "w": 1 },
   { "t": "bench", "r": 6, "c": 9, "h": 1, "w": 2 },
   { "t": "hoop", "r": 6, "c": 5, "h": 1, "w": 1 },
   { "t": "bleachers", "r": 5, "c": 7, "h": 2, "w": 1 },
   { "t": "bench", "r": 1, "c": 7, "h": 2, "w": 1 },
   { "t": "cooler", "r": 6, "c": 6, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Alexander",
    "clues": [
     { "k": "on", "t": "bench" }
    ]
   },
   {
    "name": "Bernice",
    "clues": [
     { "k": "diag", "p": "Linwood" }
    ]
   },
   {
    "name": "Doris",
    "clues": [
     { "k": "diag", "p": "Alexander" }
    ]
   },
   {
    "name": "Edith",
    "clues": [
     { "k": "beside", "t": "weights" }
    ]
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "cols", "p": "Inez", "d": 8 }
    ]
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "room", "room": "G" },
     { "k": "corner" }
    ]
   },
   {
    "name": "Joanne",
    "clues": [
     { "k": "beside", "t": "table" },
     { "k": "corner" }
    ]
   },
   {
    "name": "Katherine",
    "clues": [
     { "k": "same", "p": "Francis" },
     { "k": "rows", "p": "Francis", "d": -2 }
    ]
   },
   {
    "name": "Linwood",
    "clues": [
     { "k": "room", "room": "F" }
    ]
   },
   {
    "name": "Otto",
    "clues": [
     { "k": "north", "p": "Tyler" },
     { "k": "bare" }
    ]
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "rows", "p": "Francis", "d": -6 },
     { "k": "on", "t": "bench" }
    ]
   }
  ],
  "victim": "Viggo",
  "par": { "tier": 4, "score": 61 }
 },
 {
  "id": 79,
  "building": "UREC",
  "scene": "Third Floor",
  "kind": "Recreation center",
  "difficulty": "Expert",
  "story": "The six o'clock yoga class ended in corpse pose. Vilma has held it for an hour.",
  "size": 12,
  "rooms": [
   { "id": "A", "name": "Cardio Deck", "floor": "concrete" },
   { "id": "B", "name": "Spin Studio", "floor": "lilac" },
   { "id": "C", "name": "Trainers' Office", "floor": "path" },
   { "id": "D", "name": "Stretching Area", "floor": "rose" },
   { "id": "E", "name": "Indoor Track", "floor": "tile" },
   { "id": "F", "name": "Room 372", "floor": "wood", "prep": "in" },
   { "id": "G", "name": "Meditation Studio", "floor": "mint" },
   { "id": "H", "name": "Room 378", "floor": "court", "prep": "in" },
   { "id": "I", "name": "Mezzanine", "floor": "sky" }
  ],
  "map": [
   "AAABBBCCCDDD",
   "AAABBBCCCDDD",
   "AAABBBCCCDDD",
   "AAABBBCCCDDD",
   "AAABBBCCCDDD",
   "EEEEEEEEEEEE",
   "FFFFFFGGGGGG",
   "FFFFFFGGGGGG",
   "FFFFFFGGGGGG",
   "HHHHHHIIIIII",
   "HHHHHHIIIIII",
   "HHHHHHIIIIII"
  ],
  "floor": [
   3,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "bench", "r": 5, "c": 5, "h": 1, "w": 2 },
   { "t": "plant", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "vending", "r": 5, "c": 0, "h": 1, "w": 1 },
   { "t": "cooler", "r": 5, "c": 10, "h": 1, "w": 1 },
   { "t": "treadmill", "r": 1, "c": 1, "h": 1, "w": 1 },
   { "t": "tv", "r": 4, "c": 2, "h": 1, "w": 1 },
   { "t": "treadmill", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "mat", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "cooler", "r": 4, "c": 1, "h": 1, "w": 1 },
   { "t": "treadmill", "r": 1, "c": 4, "h": 1, "w": 1 },
   { "t": "tv", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "treadmill", "r": 4, "c": 5, "h": 1, "w": 1 },
   { "t": "treadmill", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "mat", "r": 3, "c": 4, "h": 1, "w": 1 },
   { "t": "cooler", "r": 4, "c": 4, "h": 1, "w": 1 },
   { "t": "desk", "r": 2, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 7, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 3, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 8, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "printer", "r": 1, "c": 6, "h": 1, "w": 1 },
   { "t": "carpet", "r": 3, "c": 7, "h": 2, "w": 1 },
   { "t": "lockers", "r": 0, "c": 10, "h": 1, "w": 2 },
   { "t": "bench", "r": 2, "c": 10, "h": 2, "w": 1 },
   { "t": "lockers", "r": 4, "c": 10, "h": 1, "w": 2 },
   { "t": "carpet", "r": 1, "c": 10, "h": 1, "w": 1 },
   { "t": "cooler", "r": 0, "c": 9, "h": 1, "w": 1 },
   { "t": "mat", "r": 7, "c": 1, "h": 1, "w": 1 },
   { "t": "cooler", "r": 6, "c": 4, "h": 1, "w": 1 },
   { "t": "mat", "r": 8, "c": 2, "h": 1, "w": 1 },
   { "t": "mat", "r": 7, "c": 4, "h": 1, "w": 1 },
   { "t": "piano", "r": 8, "c": 3, "h": 1, "w": 2 },
   { "t": "tv", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "bench", "r": 6, "c": 2, "h": 1, "w": 2 },
   { "t": "mat", "r": 9, "c": 0, "h": 1, "w": 1 },
   { "t": "cooler", "r": 9, "c": 4, "h": 1, "w": 1 },
   { "t": "mat", "r": 9, "c": 2, "h": 1, "w": 1 },
   { "t": "mat", "r": 9, "c": 5, "h": 1, "w": 1 },
   { "t": "piano", "r": 11, "c": 0, "h": 1, "w": 2 },
   { "t": "tv", "r": 10, "c": 0, "h": 1, "w": 1 },
   { "t": "bench", "r": 10, "c": 5, "h": 2, "w": 1 },
   { "t": "mat", "r": 6, "c": 10, "h": 1, "w": 1 },
   { "t": "cooler", "r": 7, "c": 6, "h": 1, "w": 1 },
   { "t": "mat", "r": 8, "c": 7, "h": 1, "w": 1 },
   { "t": "mat", "r": 8, "c": 10, "h": 1, "w": 1 },
   { "t": "piano", "r": 6, "c": 8, "h": 1, "w": 2 },
   { "t": "tv", "r": 7, "c": 11, "h": 1, "w": 1 },
   { "t": "bench", "r": 8, "c": 8, "h": 1, "w": 2 },
   { "t": "weights", "r": 9, "c": 9, "h": 1, "w": 2 },
   { "t": "treadmill", "r": 9, "c": 7, "h": 1, "w": 1 },
   { "t": "treadmill", "r": 9, "c": 11, "h": 1, "w": 1 },
   { "t": "mat", "r": 11, "c": 10, "h": 1, "w": 1 },
   { "t": "cooler", "r": 11, "c": 9, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Bernice",
    "clues": [
     { "k": "diag", "p": "Tyler" }
    ]
   },
   {
    "name": "Clyde",
    "clues": [
     { "k": "diag", "p": "Francis" }
    ]
   },
   {
    "name": "Dorothy",
    "clues": [
     { "k": "beside", "t": "weights" }
    ]
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "corner" }
    ]
   },
   {
    "name": "George",
    "clues": [
     { "k": "room", "room": "C" }
    ]
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "cols", "p": "Zane", "d": 5 },
     { "k": "beside", "t": "carpet" }
    ]
   },
   {
    "name": "John",
    "clues": [
     { "k": "north", "p": "Dorothy" },
     { "k": "cols", "p": "Inez", "d": -4 }
    ]
   },
   {
    "name": "Mills",
    "clues": [
     { "k": "beside", "t": "mat" }
    ]
   },
   {
    "name": "Paul",
    "clues": [
     { "k": "beside", "t": "lockers" }
    ]
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "beside", "t": "plant" }
    ]
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "cols", "p": "Mills", "d": 6 }
    ]
   }
  ],
  "victim": "Vilma",
  "par": { "tier": 4, "score": 55 }
 },
 {
  "id": 80,
  "building": "Sentara Park Stadium",
  "scene": "Penalty Kicks",
  "kind": "Stadium",
  "difficulty": "Expert",
  "story": "Tied after overtime. Vincent was next in line to take the kick.",
  "size": 12,
  "rooms": [
   { "id": "A", "name": "Press Box", "floor": "mint" },
   { "id": "B", "name": "Training Room", "floor": "sky" },
   { "id": "C", "name": "West Grandstand", "floor": "concrete" },
   { "id": "D", "name": "Home Locker Room", "floor": "lilac" },
   { "id": "E", "name": "Soccer Pitch", "floor": "turf", "prep": "on the" },
   { "id": "F", "name": "Visitors' Locker Room", "floor": "rose" },
   { "id": "G", "name": "Snack Stand", "floor": "court", "prep": "at the" },
   { "id": "H", "name": "Ticket Plaza", "floor": "tile" },
   { "id": "I", "name": "Grounds Shed", "floor": "path" }
  ],
  "map": [
   "AAAAAABBBBBB",
   "AAAAAABBBBBB",
   "AAAAAABBBBBB",
   "CCCDDDEEEEEE",
   "CCCDDDEEEEEE",
   "CCCDDDEEEEEE",
   "CCCDDDEEEEEE",
   "CCCDDDEEEEEE",
   "FFFGGGHHHIII",
   "FFFGGGHHHIII",
   "FFFGGGHHHIII",
   "FFFGGGHHHIII"
  ],
  "empty": [],
  "objects": [
   { "t": "lockers", "r": 9, "c": 2, "h": 2, "w": 1 },
   { "t": "bench", "r": 9, "c": 1, "h": 2, "w": 1 },
   { "t": "counter", "r": 8, "c": 3, "h": 1, "w": 2 },
   { "t": "register", "r": 11, "c": 5, "h": 1, "w": 1 },
   { "t": "oven", "r": 10, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 11, "c": 4, "h": 1, "w": 1 },
   { "t": "vending", "r": 11, "c": 6, "h": 1, "w": 1 },
   { "t": "bench", "r": 10, "c": 8, "h": 2, "w": 1 },
   { "t": "plant", "r": 8, "c": 8, "h": 1, "w": 1 },
   { "t": "turnstile", "r": 8, "c": 6, "h": 1, "w": 1 },
   { "t": "crate", "r": 9, "c": 11, "h": 1, "w": 1 },
   { "t": "crate", "r": 11, "c": 9, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 11, "c": 11, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 9, "h": 1, "w": 1 },
   { "t": "bleachers", "r": 6, "c": 1, "h": 2, "w": 1 },
   { "t": "bleachers", "r": 3, "c": 2, "h": 2, "w": 1 },
   { "t": "bleachers", "r": 3, "c": 0, "h": 1, "w": 2 },
   { "t": "cooler", "r": 4, "c": 0, "h": 1, "w": 1 },
   { "t": "bench", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "lockers", "r": 4, "c": 5, "h": 2, "w": 1 },
   { "t": "bench", "r": 4, "c": 4, "h": 2, "w": 1 },
   { "t": "lockers", "r": 3, "c": 3, "h": 1, "w": 2 },
   { "t": "carpet", "r": 4, "c": 3, "h": 1, "w": 1 },
   { "t": "cooler", "r": 6, "c": 5, "h": 1, "w": 1 },
   { "t": "workstation", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "printer", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "workstation", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "workstation", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "workstation", "r": 2, "c": 3, "h": 1, "w": 1 },
   { "t": "server", "r": 2, "c": 4, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 0, "c": 2, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "weights", "r": 0, "c": 11, "h": 2, "w": 1 },
   { "t": "treadmill", "r": 0, "c": 6, "h": 1, "w": 1 },
   { "t": "treadmill", "r": 0, "c": 8, "h": 1, "w": 1 },
   { "t": "mat", "r": 1, "c": 6, "h": 1, "w": 1 },
   { "t": "cooler", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "goal", "r": 7, "c": 9, "h": 1, "w": 1 },
   { "t": "bench", "r": 5, "c": 6, "h": 2, "w": 1 },
   { "t": "cooler", "r": 4, "c": 11, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Althea",
    "clues": [
     { "k": "rows", "p": "Samuel", "d": 5 },
     { "k": "beside", "t": "lockers" }
    ]
   },
   {
    "name": "Bruce",
    "clues": [
     { "k": "beside", "t": "treadmill" }
    ]
   },
   {
    "name": "Doris",
    "clues": [
     { "k": "rows", "p": "James", "d": -4 }
    ]
   },
   {
    "name": "Emmert",
    "clues": [
     { "k": "on", "t": "bleachers" }
    ]
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "diag", "p": "Samuel" }
    ]
   },
   {
    "name": "Henry",
    "clues": [
     { "k": "beside", "t": "bench" },
     { "k": "diag", "p": "Doris" }
    ]
   },
   {
    "name": "James",
    "clues": [
     { "k": "beside", "t": "crate" }
    ]
   },
   {
    "name": "Linda",
    "clues": [
     { "k": "cols", "p": "Francis", "d": 1 }
    ]
   },
   {
    "name": "Otto",
    "clues": [
     { "k": "room", "room": "F" },
     { "k": "corner" }
    ]
   },
   {
    "name": "Robert",
    "clues": [
     { "k": "on", "t": "bench" }
    ]
   },
   {
    "name": "Samuel",
    "clues": [
     { "k": "south", "p": "Doris" }
    ]
   }
  ],
  "victim": "Vincent",
  "par": { "tier": 5, "score": 64 }
 },
 {
  "id": 81,
  "building": "Wilson Hall",
  "scene": "First Floor",
  "kind": "Historic hall",
  "difficulty": "Hard",
  "story": "Under the cupola, the auditorium is dark except for one light on stage. It is pointed at Vincenzo.",
  "size": 10,
  "rooms": [
   { "id": "A", "name": "Auditorium", "floor": "rose" },
   { "id": "B", "name": "Room 1001", "floor": "court", "prep": "in" },
   { "id": "C", "name": "Room 1012", "floor": "mint", "prep": "in" },
   { "id": "D", "name": "Box Office", "floor": "lilac" },
   { "id": "E", "name": "Hallway", "floor": "tile" },
   { "id": "F", "name": "Auditorium Stage", "floor": "wood", "prep": "on the" },
   { "id": "G", "name": "Backstage", "floor": "concrete" }
  ],
  "map": [
   "AAAAABBBBB",
   "AAAAABBBBB",
   "AAAAABBBBB",
   "AAAAACCCCC",
   "DDDDDCCCCC",
   "DDDDDCCCCC",
   "EEEEEEEEEE",
   "FFFFFEGGGG",
   "FFFFFEGGGG",
   "FFFFFEGGGG"
  ],
  "floor": [
   1,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "desk", "r": 5, "c": 4, "h": 1, "w": 1 },
   { "t": "register", "r": 5, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 4, "h": 1, "w": 1 },
   { "t": "plant", "r": 4, "c": 3, "h": 1, "w": 1 },
   { "t": "bench", "r": 4, "c": 1, "h": 1, "w": 2 },
   { "t": "costumes", "r": 8, "c": 9, "h": 2, "w": 1 },
   { "t": "chair", "r": 7, "c": 9, "h": 1, "w": 1 },
   { "t": "dresser", "r": 7, "c": 8, "h": 1, "w": 1 },
   { "t": "crate", "r": 7, "c": 6, "h": 1, "w": 1 },
   { "t": "bench", "r": 8, "c": 5, "h": 2, "w": 1 },
   { "t": "plant", "r": 6, "c": 3, "h": 1, "w": 1 },
   { "t": "vending", "r": 6, "c": 9, "h": 1, "w": 1 },
   { "t": "cooler", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "piano", "r": 9, "c": 1, "h": 1, "w": 2 },
   { "t": "spotlight", "r": 7, "c": 0, "h": 1, "w": 1 },
   { "t": "lectern", "r": 7, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 4, "h": 1, "w": 1 },
   { "t": "lectern", "r": 2, "c": 8, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 1, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 8, "h": 1, "w": 1 },
   { "t": "desk", "r": 2, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "plant", "r": 2, "c": 6, "h": 1, "w": 1 },
   { "t": "lectern", "r": 5, "c": 6, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 3, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 9, "h": 1, "w": 1 },
   { "t": "desk", "r": 4, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 6, "h": 1, "w": 1 },
   { "t": "plant", "r": 5, "c": 7, "h": 1, "w": 1 },
   { "t": "seat", "r": 1, "c": 1, "h": 1, "w": 1 },
   { "t": "seat", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "seat", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "seat", "r": 0, "c": 2, "h": 1, "w": 1 },
   { "t": "seat", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "seat", "r": 2, "c": 4, "h": 1, "w": 1 },
   { "t": "seat", "r": 1, "c": 4, "h": 1, "w": 1 },
   { "t": "plant", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "spotlight", "r": 3, "c": 3, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Bruce",
    "clues": [
     { "k": "beside", "t": "lectern" }
    ]
   },
   {
    "name": "Clyde",
    "clues": [
     { "k": "room", "room": "C" }
    ]
   },
   {
    "name": "Dorothy",
    "clues": [
     { "k": "rows", "p": "Walter", "d": 7 }
    ]
   },
   {
    "name": "James",
    "clues": [
     { "k": "beside", "t": "piano" }
    ]
   },
   {
    "name": "Lois",
    "clues": [
     { "k": "beside", "t": "plant" }
    ]
   },
   {
    "name": "Nellie",
    "clues": [
     { "k": "beside", "t": "spotlight" },
     { "k": "north", "p": "Paul" }
    ]
   },
   {
    "name": "Paul",
    "clues": [
     { "k": "beside", "t": "desk" },
     { "k": "cols", "p": "James", "d": -5 }
    ]
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "beside", "t": "crate" },
     { "k": "cols", "p": "Dorothy", "d": 4 }
    ]
   },
   {
    "name": "Walter",
    "clues": [
     { "k": "room", "room": "A" }
    ]
   }
  ],
  "victim": "Vincenzo",
  "liars": [
   "Clyde",
   "James",
   "Walter"
  ],
  "par": { "tier": 5, "score": 54 }
 },
 {
  "id": 82,
  "building": "Wilson Hall",
  "scene": "Second Floor",
  "kind": "Historic hall",
  "difficulty": "Hard",
  "story": "The history department has lost a diary, a map, and now Viola.",
  "size": 11,
  "rooms": [
   { "id": "A", "name": "Faculty Lounge", "floor": "sky" },
   { "id": "B", "name": "Map Room", "floor": "mint" },
   { "id": "C", "name": "Hallway", "floor": "tile" },
   { "id": "D", "name": "Room 2015", "floor": "path", "prep": "in" },
   { "id": "E", "name": "Room 2041", "floor": "rose", "prep": "in" },
   { "id": "F", "name": "Room 2001", "floor": "court", "prep": "in" },
   { "id": "G", "name": "Archive", "floor": "wood" },
   { "id": "H", "name": "History Office", "floor": "lilac" }
  ],
  "map": [
   "AAABBBBCDDD",
   "AAABBBBCDDD",
   "AAABBBBCDDD",
   "AAABBBBCDDD",
   "AAABBBBCCCC",
   "EEEEEEECFFF",
   "EEEEEEECFFF",
   "GGGGHHHCFFF",
   "GGGGHHHCFFF",
   "GGGGHHHCFFF",
   "GGGGHHHCFFF"
  ],
  "floor": [
   2,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "desk", "r": 7, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 5, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 9, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 6, "h": 1, "w": 1 },
   { "t": "plant", "r": 8, "c": 4, "h": 1, "w": 1 },
   { "t": "desk", "r": 3, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 8, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 0, "c": 10, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 10, "h": 1, "w": 1 },
   { "t": "plant", "r": 1, "c": 10, "h": 1, "w": 1 },
   { "t": "table", "r": 5, "c": 4, "h": 1, "w": 2 },
   { "t": "chair", "r": 5, "c": 6, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 5, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 3, "h": 1, "w": 1 },
   { "t": "bench", "r": 9, "c": 7, "h": 2, "w": 1 },
   { "t": "plant", "r": 4, "c": 9, "h": 1, "w": 1 },
   { "t": "vending", "r": 5, "c": 7, "h": 1, "w": 1 },
   { "t": "cooler", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "sofa", "r": 1, "c": 2, "h": 2, "w": 1 },
   { "t": "carpet", "r": 1, "c": 1, "h": 2, "w": 1 },
   { "t": "sofa", "r": 1, "c": 0, "h": 2, "w": 1 },
   { "t": "table", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "tv", "r": 4, "c": 1, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 7, "c": 0, "h": 1, "w": 2 },
   { "t": "chair", "r": 9, "c": 0, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 9, "c": 2, "h": 1, "w": 2 },
   { "t": "bookshelf", "r": 10, "c": 0, "h": 1, "w": 1 },
   { "t": "table", "r": 9, "c": 1, "h": 1, "w": 1 },
   { "t": "workstation", "r": 7, "c": 3, "h": 1, "w": 1 },
   { "t": "lectern", "r": 7, "c": 8, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 10, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 10, "h": 1, "w": 1 },
   { "t": "desk", "r": 5, "c": 10, "h": 1, "w": 1 },
   { "t": "desk", "r": 8, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 9, "h": 1, "w": 1 },
   { "t": "plant", "r": 6, "c": 8, "h": 1, "w": 1 },
   { "t": "table", "r": 3, "c": 4, "h": 1, "w": 2 },
   { "t": "chair", "r": 3, "c": 3, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "table", "r": 1, "c": 4, "h": 1, "w": 2 },
   { "t": "chair", "r": 2, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 4, "c": 4, "h": 1, "w": 1 },
   { "t": "carpet", "r": 1, "c": 3, "h": 2, "w": 1 },
   { "t": "plant", "r": 4, "c": 3, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Edith",
    "clues": [
     { "k": "on", "t": "carpet" },
     { "k": "beside", "t": "sofa" }
    ]
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "beside", "t": "workstation" }
    ]
   },
   {
    "name": "George",
    "clues": [
     { "k": "rows", "p": "Helen", "d": 4 },
     { "k": "beside", "t": "table" }
    ]
   },
   {
    "name": "Helen",
    "clues": [
     { "k": "same", "p": "Francis" }
    ]
   },
   {
    "name": "Jonathan",
    "clues": [
     { "k": "north", "p": "Helen" }
    ]
   },
   {
    "name": "Katherine",
    "clues": [
     { "k": "rows", "p": "Pearl", "d": 2 },
     { "k": "cols", "p": "Francis", "d": 3 }
    ]
   },
   {
    "name": "Nellie",
    "clues": [
     { "k": "corner" },
     { "k": "rows", "p": "Wallace", "d": -8 }
    ]
   },
   {
    "name": "Pearl",
    "clues": [
     { "k": "beside", "t": "carpet" }
    ]
   },
   {
    "name": "Sheary",
    "clues": [
     { "k": "room", "room": "E" }
    ]
   },
   {
    "name": "Wallace",
    "clues": [
     { "k": "room", "room": "H" }
    ]
   }
  ],
  "victim": "Viola",
  "liars": [
   "Helen",
   "Sheary",
   "Wallace"
  ],
  "par": { "tier": 5, "score": 55 }
 },
 {
  "id": 83,
  "building": "Wilson Hall",
  "scene": "Third Floor",
  "kind": "Historic hall",
  "difficulty": "Expert",
  "story": "The clock in the tower struck thirteen. Violeta was struck once.",
  "size": 11,
  "rooms": [
   { "id": "A", "name": "Bell Ringers' Room", "floor": "mint" },
   { "id": "B", "name": "Hallway", "floor": "tile" },
   { "id": "C", "name": "Attic Storage", "floor": "path" },
   { "id": "D", "name": "Room 3005", "floor": "wood", "prep": "in" },
   { "id": "E", "name": "Seminar Room", "floor": "sky" },
   { "id": "F", "name": "Room 3010", "floor": "lilac", "prep": "in" },
   { "id": "G", "name": "Clock Room", "floor": "concrete" },
   { "id": "H", "name": "Balcony Seats", "floor": "rose" }
  ],
  "map": [
   "AAAAABCCCCC",
   "AAAAABCCCCC",
   "AAAAABDDDDD",
   "EEEEEBDDDDD",
   "EEEEEBDDDDD",
   "EEEEEBDDDDD",
   "FFFGGBHHHHH",
   "FFFGGBHHHHH",
   "FFFGGBHHHHH",
   "FFFGGBHHHHH",
   "FFFGGBHHHHH"
  ],
  "floor": [
   3,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "server", "r": 10, "c": 4, "h": 1, "w": 1 },
   { "t": "workstation", "r": 8, "c": 3, "h": 1, "w": 1 },
   { "t": "server", "r": 7, "c": 4, "h": 1, "w": 1 },
   { "t": "crate", "r": 0, "c": 9, "h": 1, "w": 1 },
   { "t": "crate", "r": 1, "c": 10, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 1, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "bench", "r": 9, "c": 5, "h": 2, "w": 1 },
   { "t": "plant", "r": 5, "c": 5, "h": 1, "w": 1 },
   { "t": "cooler", "r": 6, "c": 5, "h": 1, "w": 1 },
   { "t": "desk", "r": 9, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 0, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 8, "c": 2, "h": 1, "w": 1 },
   { "t": "desk", "r": 7, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "plant", "r": 9, "c": 2, "h": 1, "w": 1 },
   { "t": "printer", "r": 10, "c": 1, "h": 1, "w": 1 },
   { "t": "carpet", "r": 7, "c": 1, "h": 2, "w": 1 },
   { "t": "sofa", "r": 2, "c": 3, "h": 1, "w": 2 },
   { "t": "carpet", "r": 1, "c": 2, "h": 1, "w": 2 },
   { "t": "sofa", "r": 0, "c": 1, "h": 1, "w": 2 },
   { "t": "table", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "tv", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "table", "r": 4, "c": 1, "h": 1, "w": 2 },
   { "t": "chair", "r": 4, "c": 0, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 3, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 3, "h": 1, "w": 1 },
   { "t": "plant", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "tv", "r": 3, "c": 4, "h": 1, "w": 1 },
   { "t": "lectern", "r": 5, "c": 9, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 2, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 8, "h": 1, "w": 1 },
   { "t": "desk", "r": 2, "c": 6, "h": 1, "w": 1 },
   { "t": "desk", "r": 5, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 8, "h": 1, "w": 1 },
   { "t": "plant", "r": 2, "c": 8, "h": 1, "w": 1 },
   { "t": "seat", "r": 9, "c": 8, "h": 1, "w": 1 },
   { "t": "seat", "r": 6, "c": 10, "h": 1, "w": 1 },
   { "t": "seat", "r": 9, "c": 7, "h": 1, "w": 1 },
   { "t": "seat", "r": 7, "c": 7, "h": 1, "w": 1 },
   { "t": "seat", "r": 6, "c": 9, "h": 1, "w": 1 },
   { "t": "seat", "r": 8, "c": 6, "h": 1, "w": 1 },
   { "t": "seat", "r": 7, "c": 9, "h": 1, "w": 1 },
   { "t": "plant", "r": 6, "c": 6, "h": 1, "w": 1 },
   { "t": "spotlight", "r": 8, "c": 10, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Agness",
    "clues": [
     { "k": "beside", "t": "plant" }
    ]
   },
   {
    "name": "Doris",
    "clues": [
     { "k": "corner" },
     { "k": "beside", "t": "crate" }
    ]
   },
   {
    "name": "Emmert",
    "clues": [
     { "k": "cols", "p": "Katherine", "d": -1 }
    ]
   },
   {
    "name": "George",
    "clues": [
     { "k": "beside", "t": "server" }
    ]
   },
   {
    "name": "Julian",
    "clues": [
     { "k": "room", "room": "A" },
     { "k": "beside", "t": "carpet" }
    ]
   },
   {
    "name": "Katherine",
    "clues": [
     { "k": "room", "room": "B" }
    ]
   },
   {
    "name": "Nellie",
    "clues": [
     { "k": "cols", "p": "Zane", "d": 3 },
     { "k": "beside", "t": "tv" }
    ]
   },
   {
    "name": "Samuel",
    "clues": [
     { "k": "cols", "p": "Katherine", "d": -3 },
     { "k": "on", "t": "seat" }
    ]
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "room", "room": "B" }
    ]
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "rows", "p": "Tyler", "d": -4 }
    ]
   }
  ],
  "victim": "Violeta",
  "liars": [
   "Agness",
   "Katherine",
   "Tyler"
  ],
  "par": { "tier": 5, "score": 48 }
 },
 {
  "id": 84,
  "building": "Hotel Madison",
  "scene": "First Floor",
  "kind": "Hotel",
  "difficulty": "Expert",
  "story": "Parents Weekend, and there is not a spare room in Harrisonburg. Vita has just checked out.",
  "size": 11,
  "rooms": [
   { "id": "A", "name": "Front Desk", "floor": "lilac", "prep": "at the" },
   { "id": "B", "name": "Conference Hall", "floor": "wood" },
   { "id": "C", "name": "Hallway", "floor": "tile" },
   { "id": "D", "name": "Grand Lobby", "floor": "concrete" },
   { "id": "E", "name": "Gift Shop", "floor": "mint" },
   { "id": "F", "name": "Hotel Bar", "floor": "rose" },
   { "id": "G", "name": "Restaurant", "floor": "court" },
   { "id": "H", "name": "Hotel Kitchen", "floor": "sky" }
  ],
  "map": [
   "AABBBBCDDDD",
   "AABBBBCDDDD",
   "AABBBBCDDDD",
   "AABBBBCDDDD",
   "AABBBBCEEEE",
   "FFFFFFCEEEE",
   "FFFFFFCEEEE",
   "GGGGGGCCCCC",
   "GGGGGGCHHHH",
   "GGGGGGCHHHH",
   "GGGGGGCHHHH"
  ],
  "floor": [
   1,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "desk", "r": 4, "c": 1, "h": 1, "w": 1 },
   { "t": "register", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 1, "h": 1, "w": 1 },
   { "t": "plant", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "bench", "r": 3, "c": 0, "h": 2, "w": 1 },
   { "t": "table", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 1, "h": 1, "w": 1 },
   { "t": "counter", "r": 6, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 2, "h": 1, "w": 1 },
   { "t": "plant", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "stove", "r": 8, "c": 8, "h": 1, "w": 1 },
   { "t": "fridge", "r": 9, "c": 7, "h": 1, "w": 1 },
   { "t": "table", "r": 8, "c": 10, "h": 1, "w": 1 },
   { "t": "counter", "r": 9, "c": 10, "h": 2, "w": 1 },
   { "t": "chair", "r": 8, "c": 9, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 6, "c": 9, "h": 1, "w": 1 },
   { "t": "register", "r": 4, "c": 8, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 5, "c": 10, "h": 2, "w": 1 },
   { "t": "fridge", "r": 6, "c": 7, "h": 1, "w": 1 },
   { "t": "bench", "r": 3, "c": 6, "h": 2, "w": 1 },
   { "t": "plant", "r": 7, "c": 9, "h": 1, "w": 1 },
   { "t": "vending", "r": 10, "c": 6, "h": 1, "w": 1 },
   { "t": "cooler", "r": 8, "c": 6, "h": 1, "w": 1 },
   { "t": "plant", "r": 3, "c": 8, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 2, "c": 8, "h": 1, "w": 1 },
   { "t": "bench", "r": 2, "c": 10, "h": 2, "w": 1 },
   { "t": "turnstile", "r": 0, "c": 9, "h": 1, "w": 1 },
   { "t": "carpet", "r": 1, "c": 8, "h": 1, "w": 2 },
   { "t": "sofa", "r": 0, "c": 7, "h": 1, "w": 2 },
   { "t": "table", "r": 2, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 4, "h": 1, "w": 1 },
   { "t": "table", "r": 1, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 3, "h": 1, "w": 1 },
   { "t": "piano", "r": 0, "c": 4, "h": 1, "w": 2 },
   { "t": "carpet", "r": 3, "c": 2, "h": 2, "w": 2 },
   { "t": "lectern", "r": 0, "c": 2, "h": 1, "w": 1 },
   { "t": "plant", "r": 1, "c": 5, "h": 1, "w": 1 },
   { "t": "table", "r": 8, "c": 4, "h": 2, "w": 1 },
   { "t": "chair", "r": 8, "c": 3, "h": 1, "w": 1 },
   { "t": "table", "r": 7, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 3, "h": 1, "w": 1 },
   { "t": "plant", "r": 10, "c": 0, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Anthony",
    "clues": [
     { "k": "room", "room": "G" }
    ]
   },
   {
    "name": "Bernice",
    "clues": [
     { "k": "rows", "p": "John", "d": 5 },
     { "k": "on", "t": "chair" }
    ]
   },
   {
    "name": "Charles",
    "clues": [
     { "k": "same", "p": "Anthony" }
    ]
   },
   {
    "name": "Dorothy",
    "clues": [
     { "k": "beside", "t": "bench" }
    ]
   },
   {
    "name": "George",
    "clues": [
     { "k": "beside", "t": "register" }
    ]
   },
   {
    "name": "John",
    "clues": [
     { "k": "beside", "t": "turnstile" }
    ]
   },
   {
    "name": "Margaret",
    "clues": [
     { "k": "room", "room": "D" }
    ]
   },
   {
    "name": "Raus",
    "clues": [
     { "k": "beside", "t": "desk" }
    ]
   },
   {
    "name": "Walter",
    "clues": [
     { "k": "rows", "p": "Anthony", "d": -8 },
     { "k": "corner" }
    ]
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "cols", "p": "Margaret", "d": -1 },
     { "k": "room", "room": "F" }
    ]
   }
  ],
  "victim": "Vita",
  "liars": [
   "Anthony",
   "Margaret",
   "Raus"
  ],
  "par": { "tier": 5, "score": 55 }
 },
 {
  "id": 85,
  "building": "Hotel Madison",
  "scene": "Second Floor",
  "kind": "Hotel",
  "difficulty": "Expert",
  "story": "The wedding is on the second floor. The groom said I do. Vitale said I object.",
  "size": 11,
  "rooms": [
   { "id": "A", "name": "Service Pantry", "floor": "sky" },
   { "id": "B", "name": "Room 0255", "floor": "court", "prep": "in" },
   { "id": "C", "name": "Room 0260", "floor": "mint", "prep": "in" },
   { "id": "D", "name": "Hallway", "floor": "tile" },
   { "id": "E", "name": "Wedding Ballroom", "floor": "wood" },
   { "id": "F", "name": "Terrace", "floor": "path", "prep": "on the" },
   { "id": "G", "name": "Bridal Suite", "floor": "rose" },
   { "id": "H", "name": "Room 0248", "floor": "lilac", "prep": "in" }
  ],
  "map": [
   "AAABBBBCCCC",
   "AAABBBBCCCC",
   "AAABBBBCCCC",
   "AAABBBBCCCC",
   "DDDDDDDDDDD",
   "EEEEFFGGGGG",
   "EEEEFFGGGGG",
   "EEEEFFGGGGG",
   "EEEEFFHHHHH",
   "EEEEFFHHHHH",
   "EEEEFFHHHHH"
  ],
  "floor": [
   2,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "bench", "r": 4, "c": 2, "h": 1, "w": 2 },
   { "t": "plant", "r": 4, "c": 10, "h": 1, "w": 1 },
   { "t": "cooler", "r": 4, "c": 7, "h": 1, "w": 1 },
   { "t": "stove", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "fridge", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "table", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "counter", "r": 3, "c": 1, "h": 1, "w": 2 },
   { "t": "chair", "r": 1, "c": 2, "h": 1, "w": 1 },
   { "t": "table", "r": 9, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 4, "h": 1, "w": 1 },
   { "t": "flowers", "r": 6, "c": 5, "h": 1, "w": 1 },
   { "t": "plant", "r": 10, "c": 4, "h": 1, "w": 1 },
   { "t": "bed", "r": 6, "c": 6, "h": 2, "w": 1 },
   { "t": "tv", "r": 7, "c": 10, "h": 1, "w": 1 },
   { "t": "sofa", "r": 5, "c": 9, "h": 1, "w": 2 },
   { "t": "dresser", "r": 6, "c": 10, "h": 1, "w": 1 },
   { "t": "carpet", "r": 6, "c": 8, "h": 1, "w": 2 },
   { "t": "plant", "r": 7, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 9, "h": 1, "w": 1 },
   { "t": "bed", "r": 8, "c": 9, "h": 1, "w": 2 },
   { "t": "tv", "r": 8, "c": 8, "h": 1, "w": 1 },
   { "t": "sofa", "r": 8, "c": 6, "h": 1, "w": 2 },
   { "t": "dresser", "r": 10, "c": 8, "h": 1, "w": 1 },
   { "t": "carpet", "r": 9, "c": 8, "h": 1, "w": 2 },
   { "t": "plant", "r": 9, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 10, "c": 10, "h": 1, "w": 1 },
   { "t": "lectern", "r": 3, "c": 6, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 1, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 5, "h": 1, "w": 1 },
   { "t": "desk", "r": 0, "c": 6, "h": 1, "w": 1 },
   { "t": "desk", "r": 2, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "lectern", "r": 3, "c": 8, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 2, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 8, "h": 1, "w": 1 },
   { "t": "desk", "r": 3, "c": 10, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 10, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 9, "h": 1, "w": 1 },
   { "t": "table", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 0, "h": 1, "w": 1 },
   { "t": "table", "r": 8, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "piano", "r": 10, "c": 1, "h": 1, "w": 2 },
   { "t": "carpet", "r": 7, "c": 1, "h": 2, "w": 2 },
   { "t": "lectern", "r": 6, "c": 3, "h": 1, "w": 1 },
   { "t": "plant", "r": 5, "c": 3, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Althea",
    "clues": [
     { "k": "rows", "p": "George", "d": -3 },
     { "k": "beside", "t": "sofa" }
    ]
   },
   {
    "name": "Dorothy",
    "clues": [
     { "k": "west", "p": "Francis" },
     { "k": "on", "t": "bed" }
    ]
   },
   {
    "name": "Edith",
    "clues": [
     { "k": "room", "room": "D" }
    ]
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "cols", "p": "George", "d": 1 }
    ]
   },
   {
    "name": "George",
    "clues": [
     { "k": "on", "t": "carpet" }
    ]
   },
   {
    "name": "Henry",
    "clues": [
     { "k": "rows", "p": "Althea", "d": -5 },
     { "k": "east", "p": "Zane" }
    ]
   },
   {
    "name": "Joanne",
    "clues": [
     { "k": "west", "p": "Edith" }
    ]
   },
   {
    "name": "Otto",
    "clues": [
     { "k": "beside", "t": "counter" }
    ]
   },
   {
    "name": "Ronald",
    "clues": [
     { "k": "on", "t": "chair" },
     { "k": "beside", "t": "carpet" }
    ]
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "beside", "t": "chair" }
    ]
   }
  ],
  "victim": "Vitale",
  "liars": [
   "Edith",
   "George",
   "Zane"
  ],
  "par": { "tier": 5, "score": 63 }
 },
 {
  "id": 86,
  "building": "Hotel Madison",
  "scene": "Third Floor",
  "kind": "Hotel",
  "difficulty": "Expert",
  "story": "Do not disturb, says the sign on the door. Somebody disturbed Vittoria.",
  "size": 12,
  "rooms": [
   { "id": "A", "name": "Room 342", "floor": "lilac", "prep": "in" },
   { "id": "B", "name": "Housekeeping Closet", "floor": "path" },
   { "id": "C", "name": "Hallway", "floor": "tile" },
   { "id": "D", "name": "Suite 338", "floor": "rose", "prep": "in" },
   { "id": "E", "name": "Suite 340", "floor": "mint", "prep": "in" },
   { "id": "F", "name": "Room 344", "floor": "court", "prep": "in" },
   { "id": "G", "name": "Ice Machine Nook", "floor": "concrete" },
   { "id": "H", "name": "Suite 336", "floor": "wood", "prep": "in" },
   { "id": "I", "name": "Business Center", "floor": "sky" }
  ],
  "map": [
   "AAABBCDDDDDD",
   "AAABBCDDDDDD",
   "AAABBCDDDDDD",
   "AAABBCEEEEEE",
   "AAABBCEEEEEE",
   "FFFFFCEEEEEE",
   "FFFFFCGGGGGG",
   "FFFFFCGGGGGG",
   "HHHHHCCCCCCC",
   "HHHHHCIIIIII",
   "HHHHHCIIIIII",
   "HHHHHCIIIIII"
  ],
  "floor": [
   3,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "crate", "r": 4, "c": 4, "h": 1, "w": 1 },
   { "t": "crate", "r": 0, "c": 4, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 1, "c": 4, "h": 1, "w": 1 },
   { "t": "vending", "r": 7, "c": 8, "h": 1, "w": 1 },
   { "t": "bench", "r": 6, "c": 8, "h": 1, "w": 2 },
   { "t": "plant", "r": 6, "c": 11, "h": 1, "w": 1 },
   { "t": "turnstile", "r": 7, "c": 10, "h": 1, "w": 1 },
   { "t": "bed", "r": 0, "c": 0, "h": 1, "w": 2 },
   { "t": "desk", "r": 3, "c": 2, "h": 1, "w": 1 },
   { "t": "bed", "r": 2, "c": 0, "h": 2, "w": 1 },
   { "t": "wardrobe", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 2, "h": 1, "w": 1 },
   { "t": "dresser", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "carpet", "r": 1, "c": 1, "h": 2, "w": 1 },
   { "t": "bed", "r": 7, "c": 3, "h": 1, "w": 2 },
   { "t": "desk", "r": 7, "c": 2, "h": 1, "w": 1 },
   { "t": "bed", "r": 5, "c": 0, "h": 2, "w": 1 },
   { "t": "wardrobe", "r": 7, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 2, "h": 1, "w": 1 },
   { "t": "dresser", "r": 7, "c": 0, "h": 1, "w": 1 },
   { "t": "carpet", "r": 6, "c": 3, "h": 1, "w": 2 },
   { "t": "bed", "r": 2, "c": 9, "h": 1, "w": 2 },
   { "t": "tv", "r": 0, "c": 6, "h": 1, "w": 1 },
   { "t": "bed", "r": 1, "c": 6, "h": 2, "w": 1 },
   { "t": "sofa", "r": 0, "c": 11, "h": 2, "w": 1 },
   { "t": "dresser", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "carpet", "r": 1, "c": 8, "h": 1, "w": 2 },
   { "t": "plant", "r": 0, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 8, "h": 1, "w": 1 },
   { "t": "bed", "r": 3, "c": 6, "h": 1, "w": 2 },
   { "t": "tv", "r": 5, "c": 9, "h": 1, "w": 1 },
   { "t": "bed", "r": 3, "c": 11, "h": 2, "w": 1 },
   { "t": "sofa", "r": 4, "c": 6, "h": 2, "w": 1 },
   { "t": "dresser", "r": 3, "c": 8, "h": 1, "w": 1 },
   { "t": "carpet", "r": 4, "c": 8, "h": 1, "w": 2 },
   { "t": "plant", "r": 3, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 10, "h": 1, "w": 1 },
   { "t": "bench", "r": 8, "c": 5, "h": 2, "w": 1 },
   { "t": "plant", "r": 3, "c": 5, "h": 1, "w": 1 },
   { "t": "bench", "r": 4, "c": 5, "h": 2, "w": 1 },
   { "t": "plant", "r": 8, "c": 8, "h": 1, "w": 1 },
   { "t": "vending", "r": 8, "c": 6, "h": 1, "w": 1 },
   { "t": "cooler", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "workstation", "r": 11, "c": 10, "h": 1, "w": 1 },
   { "t": "printer", "r": 9, "c": 8, "h": 1, "w": 1 },
   { "t": "workstation", "r": 9, "c": 11, "h": 1, "w": 1 },
   { "t": "workstation", "r": 10, "c": 6, "h": 1, "w": 1 },
   { "t": "workstation", "r": 9, "c": 7, "h": 1, "w": 1 },
   { "t": "server", "r": 9, "c": 6, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 10, "c": 11, "h": 1, "w": 1 },
   { "t": "plant", "r": 11, "c": 6, "h": 1, "w": 1 },
   { "t": "bed", "r": 11, "c": 1, "h": 1, "w": 2 },
   { "t": "tv", "r": 9, "c": 4, "h": 1, "w": 1 },
   { "t": "bed", "r": 9, "c": 0, "h": 2, "w": 1 },
   { "t": "sofa", "r": 8, "c": 0, "h": 1, "w": 2 },
   { "t": "dresser", "r": 8, "c": 2, "h": 1, "w": 1 },
   { "t": "carpet", "r": 10, "c": 1, "h": 1, "w": 2 },
   { "t": "plant", "r": 8, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 2, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Alexander",
    "clues": [
     { "k": "rows", "p": "Russell", "d": 7 },
     { "k": "on", "t": "workstation" }
    ]
   },
   {
    "name": "Conrad",
    "clues": [
     { "k": "rows", "p": "Nellie", "d": 2 },
     { "k": "beside", "t": "bed" }
    ]
   },
   {
    "name": "Doris",
    "clues": [
     { "k": "beside", "t": "carpet" }
    ]
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "on", "t": "bed" }
    ]
   },
   {
    "name": "Jonathan",
    "clues": [
     { "k": "beside", "t": "wardrobe" },
     { "k": "room", "room": "F" }
    ]
   },
   {
    "name": "Katherine",
    "clues": [
     { "k": "cols", "p": "Lois", "d": 4 },
     { "k": "beside", "t": "turnstile" }
    ]
   },
   {
    "name": "Lois",
    "clues": [
     { "k": "room", "room": "D" }
    ]
   },
   {
    "name": "Nellie",
    "clues": [
     { "k": "room", "room": "D" }
    ]
   },
   {
    "name": "Otto",
    "clues": [
     { "k": "beside", "t": "workstation" },
     { "k": "rows", "p": "Sheary", "d": 6 }
    ]
   },
   {
    "name": "Russell",
    "clues": [
     { "k": "rows", "p": "Francis", "d": -5 },
     { "k": "beside", "t": "crate" }
    ]
   },
   {
    "name": "Sheary",
    "clues": [
     { "k": "same", "p": "Jonathan" }
    ]
   }
  ],
  "victim": "Vittoria",
  "liars": [
   "Doris",
   "Francis",
   "Lois"
  ],
  "par": { "tier": 5, "score": 67 }
 },
 {
  "id": 87,
  "building": "Festival Conference Center",
  "scene": "Lower Level",
  "kind": "Conference center",
  "difficulty": "Expert",
  "story": "Opening night at the Lisanby Museum. Vivek said the art was to die for.",
  "size": 12,
  "rooms": [
   { "id": "A", "name": "Lower Drum", "floor": "tile" },
   { "id": "B", "name": "Student Kitchen", "floor": "sky" },
   { "id": "C", "name": "Cave", "floor": "lilac" },
   { "id": "D", "name": "Highlands Room", "floor": "wood" },
   { "id": "E", "name": "Museum Storage", "floor": "concrete" },
   { "id": "F", "name": "Lisanby Museum", "floor": "rose" },
   { "id": "G", "name": "Room 1021", "floor": "court", "prep": "in" },
   { "id": "H", "name": "Room 1001", "floor": "mint", "prep": "in" },
   { "id": "I", "name": "Scheduling Office", "floor": "path" }
  ],
  "map": [
   "AAAAAABBCCCC",
   "AAAAAABBCCCC",
   "AAAAAABBCCCC",
   "DDDDDDBBCCCC",
   "DDDDDDBBEEEE",
   "DDDDDDBBEEEE",
   "DDDDDDBBEEEE",
   "FFFGGGHHHIII",
   "FFFGGGHHHIII",
   "FFFGGGHHHIII",
   "FFFGGGHHHIII",
   "FFFGGGHHHIII"
  ],
  "floor": [
   1,
   2
  ],
  "empty": [],
  "objects": [
   { "t": "crate", "r": 6, "c": 9, "h": 1, "w": 1 },
   { "t": "crate", "r": 4, "c": 9, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 4, "c": 11, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 9, "h": 1, "w": 1 },
   { "t": "stove", "r": 2, "c": 7, "h": 1, "w": 1 },
   { "t": "fridge", "r": 1, "c": 7, "h": 1, "w": 1 },
   { "t": "table", "r": 4, "c": 7, "h": 1, "w": 1 },
   { "t": "counter", "r": 5, "c": 7, "h": 2, "w": 1 },
   { "t": "chair", "r": 3, "c": 7, "h": 1, "w": 1 },
   { "t": "display", "r": 8, "c": 2, "h": 1, "w": 1 },
   { "t": "bench", "r": 9, "c": 1, "h": 2, "w": 1 },
   { "t": "sculpture", "r": 7, "c": 0, "h": 1, "w": 1 },
   { "t": "statue", "r": 7, "c": 1, "h": 1, "w": 1 },
   { "t": "table", "r": 9, "c": 4, "h": 2, "w": 1 },
   { "t": "chair", "r": 10, "c": 5, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 11, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 4, "h": 1, "w": 1 },
   { "t": "plant", "r": 7, "c": 4, "h": 1, "w": 1 },
   { "t": "tv", "r": 11, "c": 4, "h": 1, "w": 1 },
   { "t": "table", "r": 10, "c": 6, "h": 1, "w": 2 },
   { "t": "chair", "r": 10, "c": 8, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 9, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 6, "h": 1, "w": 1 },
   { "t": "plant", "r": 7, "c": 6, "h": 1, "w": 1 },
   { "t": "tv", "r": 11, "c": 8, "h": 1, "w": 1 },
   { "t": "desk", "r": 9, "c": 11, "h": 1, "w": 1 },
   { "t": "chair", "r": 10, "c": 11, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 7, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 10, "h": 1, "w": 1 },
   { "t": "plant", "r": 7, "c": 11, "h": 1, "w": 1 },
   { "t": "printer", "r": 11, "c": 9, "h": 1, "w": 1 },
   { "t": "carpet", "r": 8, "c": 10, "h": 1, "w": 2 },
   { "t": "pooltable", "r": 1, "c": 9, "h": 1, "w": 2 },
   { "t": "arcade", "r": 2, "c": 11, "h": 1, "w": 1 },
   { "t": "sofa", "r": 0, "c": 10, "h": 1, "w": 2 },
   { "t": "chair", "r": 0, "c": 8, "h": 1, "w": 1 },
   { "t": "tv", "r": 1, "c": 8, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "bench", "r": 2, "c": 3, "h": 1, "w": 2 },
   { "t": "bench", "r": 0, "c": 1, "h": 1, "w": 2 },
   { "t": "turnstile", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "carpet", "r": 1, "c": 3, "h": 1, "w": 2 },
   { "t": "sofa", "r": 2, "c": 1, "h": 1, "w": 2 },
   { "t": "table", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 2, "h": 1, "w": 1 },
   { "t": "table", "r": 3, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 1, "h": 1, "w": 1 },
   { "t": "piano", "r": 6, "c": 3, "h": 1, "w": 2 },
   { "t": "carpet", "r": 4, "c": 3, "h": 2, "w": 2 },
   { "t": "lectern", "r": 3, "c": 2, "h": 1, "w": 1 },
   { "t": "plant", "r": 4, "c": 5, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Althea",
    "clues": [
     { "k": "on", "t": "chair" },
     { "k": "rows", "p": "Inez", "d": 9 }
    ]
   },
   {
    "name": "Doris",
    "clues": [
     { "k": "beside", "t": "counter" }
    ]
   },
   {
    "name": "Helen",
    "clues": [
     { "k": "beside", "t": "printer" }
    ]
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "on", "t": "bench" }
    ]
   },
   {
    "name": "Joanne",
    "clues": [
     { "k": "beside", "t": "turnstile" }
    ]
   },
   {
    "name": "Mills",
    "clues": [
     { "k": "on", "t": "carpet" },
     { "k": "rows", "p": "Wallace", "d": 3 }
    ]
   },
   {
    "name": "Nellie",
    "clues": [
     { "k": "same", "p": "Althea" }
    ]
   },
   {
    "name": "Otto",
    "clues": [
     { "k": "cols", "p": "Tyler", "d": 9 }
    ]
   },
   {
    "name": "Raus",
    "clues": [
     { "k": "beside", "t": "tv" }
    ]
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "rows", "p": "Doris", "d": 2 }
    ]
   },
   {
    "name": "Wallace",
    "clues": [
     { "k": "room", "room": "D" }
    ]
   }
  ],
  "victim": "Vivek",
  "liars": [
   "Inez",
   "Otto",
   "Wallace"
  ],
  "par": { "tier": 5, "score": 76 }
 },
 {
  "id": 88,
  "building": "Festival Conference Center",
  "scene": "Upper Level",
  "kind": "Conference center",
  "difficulty": "Expert",
  "story": "Dinner theater in the Grand Ballroom. Everyone clapped when Viveca fell over. It was not in the script.",
  "size": 12,
  "rooms": [
   { "id": "A", "name": "Room 2014", "floor": "concrete", "prep": "in" },
   { "id": "B", "name": "Board Room", "floor": "rose" },
   { "id": "C", "name": "Upper Drum", "floor": "tile" },
   { "id": "D", "name": "Food Court", "floor": "court" },
   { "id": "E", "name": "Grand Ballroom", "floor": "wood" },
   { "id": "F", "name": "Room 2012", "floor": "mint", "prep": "in" },
   { "id": "G", "name": "Catering Kitchen", "floor": "sky" },
   { "id": "H", "name": "West Terrace", "floor": "path", "prep": "on the" },
   { "id": "I", "name": "Ballroom Stage", "floor": "lilac", "prep": "on the" }
  ],
  "map": [
   "AAAABBBCDDDD",
   "AAAABBBCDDDD",
   "AAAABBBCDDDD",
   "AAAABBBCDDDD",
   "EEEEFFFCDDDD",
   "EEEEFFFCGGGG",
   "EEEEFFFCGGGG",
   "EEEEFFFCGGGG",
   "EEEEFFFCCCCC",
   "EEEEFFFCHHHH",
   "IIIIIIICHHHH",
   "IIIIIIICHHHH"
  ],
  "floor": [
   2,
   2
  ],
  "empty": [],
  "objects": [
   { "t": "stove", "r": 7, "c": 9, "h": 1, "w": 1 },
   { "t": "fridge", "r": 5, "c": 9, "h": 1, "w": 1 },
   { "t": "table", "r": 5, "c": 11, "h": 1, "w": 1 },
   { "t": "counter", "r": 5, "c": 8, "h": 2, "w": 1 },
   { "t": "chair", "r": 5, "c": 10, "h": 1, "w": 1 },
   { "t": "table", "r": 1, "c": 5, "h": 2, "w": 1 },
   { "t": "chair", "r": 3, "c": 5, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 4, "h": 1, "w": 1 },
   { "t": "table", "r": 9, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 10, "h": 1, "w": 1 },
   { "t": "flowers", "r": 11, "c": 11, "h": 1, "w": 1 },
   { "t": "piano", "r": 10, "c": 4, "h": 1, "w": 2 },
   { "t": "spotlight", "r": 11, "c": 4, "h": 1, "w": 1 },
   { "t": "lectern", "r": 11, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 11, "c": 3, "h": 1, "w": 1 },
   { "t": "bench", "r": 8, "c": 10, "h": 1, "w": 2 },
   { "t": "plant", "r": 5, "c": 7, "h": 1, "w": 1 },
   { "t": "vending", "r": 11, "c": 7, "h": 1, "w": 1 },
   { "t": "cooler", "r": 1, "c": 7, "h": 1, "w": 1 },
   { "t": "lectern", "r": 3, "c": 1, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 2, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "desk", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "desk", "r": 0, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "plant", "r": 3, "c": 2, "h": 1, "w": 1 },
   { "t": "lectern", "r": 4, "c": 5, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 5, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 6, "h": 1, "w": 1 },
   { "t": "desk", "r": 4, "c": 6, "h": 1, "w": 1 },
   { "t": "desk", "r": 9, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 5, "h": 1, "w": 1 },
   { "t": "plant", "r": 6, "c": 4, "h": 1, "w": 1 },
   { "t": "table", "r": 2, "c": 10, "h": 2, "w": 1 },
   { "t": "chair", "r": 3, "c": 11, "h": 1, "w": 1 },
   { "t": "table", "r": 2, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 10, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 11, "h": 1, "w": 1 },
   { "t": "plant", "r": 1, "c": 11, "h": 1, "w": 1 },
   { "t": "table", "r": 8, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 2, "h": 1, "w": 1 },
   { "t": "table", "r": 4, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 3, "h": 1, "w": 1 },
   { "t": "piano", "r": 4, "c": 3, "h": 2, "w": 1 },
   { "t": "carpet", "r": 5, "c": 1, "h": 2, "w": 2 },
   { "t": "lectern", "r": 9, "c": 1, "h": 1, "w": 1 },
   { "t": "plant", "r": 9, "c": 2, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Agness",
    "clues": [
     { "k": "room", "room": "D" }
    ]
   },
   {
    "name": "Bernice",
    "clues": [
     { "k": "on", "t": "chair" }
    ]
   },
   {
    "name": "Dorothy",
    "clues": [
     { "k": "beside", "t": "cooler" },
     { "k": "rows", "p": "Agness", "d": 1 }
    ]
   },
   {
    "name": "Emmert",
    "clues": [
     { "k": "room", "room": "I" }
    ]
   },
   {
    "name": "James",
    "clues": [
     { "k": "cols", "p": "Martha", "d": 9 }
    ]
   },
   {
    "name": "Katherine",
    "clues": [
     { "k": "cols", "p": "Zane", "d": -8 },
     { "k": "room", "room": "E" }
    ]
   },
   {
    "name": "Linda",
    "clues": [
     { "k": "beside", "t": "table" }
    ]
   },
   {
    "name": "Martha",
    "clues": [
     { "k": "beside", "t": "piano" }
    ]
   },
   {
    "name": "Nellie",
    "clues": [
     { "k": "beside", "t": "stove" },
     { "k": "rows", "p": "James", "d": -3 }
    ]
   },
   {
    "name": "Walter",
    "clues": [
     { "k": "beside", "t": "chair" },
     { "k": "room", "room": "D" }
    ]
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "rows", "p": "Emmert", "d": -7 }
    ]
   }
  ],
  "victim": "Viveca",
  "liars": [
   "Agness",
   "Emmert",
   "Linda"
  ],
  "par": { "tier": 5, "score": 86 }
 },
 {
  "id": 89,
  "building": "Veterans Memorial Park",
  "scene": "Double Header",
  "kind": "Ballpark",
  "difficulty": "Expert",
  "story": "Bottom of the ninth, two out, and Vivienne is called out at home.",
  "size": 12,
  "rooms": [
   { "id": "A", "name": "Baseball Diamond", "floor": "grass", "prep": "on the" },
   { "id": "B", "name": "Tailgate Lot", "floor": "path", "prep": "on the" },
   { "id": "C", "name": "Softball Diamond", "floor": "meadow", "prep": "on the" },
   { "id": "D", "name": "Press Box", "floor": "sky" },
   { "id": "E", "name": "Grandstand", "floor": "concrete" },
   { "id": "F", "name": "Home Dugout", "floor": "lilac" },
   { "id": "G", "name": "Visitors' Dugout", "floor": "wood" },
   { "id": "H", "name": "Hot Dog Stand", "floor": "rose", "prep": "at the" },
   { "id": "I", "name": "Ticket Plaza", "floor": "tile" }
  ],
  "map": [
   "AAAAABBBCCCC",
   "AAAAABBBCCCC",
   "AAAAABBBCCCC",
   "AAAAABBBCCCC",
   "AAAAABBBCCCC",
   "DDDDDBBBCCCC",
   "DDDDDEEEEEEE",
   "DDDDDEEEEEEE",
   "FFFGGGHHHIII",
   "FFFGGGHHHIII",
   "FFFGGGHHHIII",
   "FFFGGGHHHIII"
  ],
  "empty": [],
  "objects": [
   { "t": "lockers", "r": 8, "c": 0, "h": 1, "w": 2 },
   { "t": "bench", "r": 9, "c": 1, "h": 2, "w": 1 },
   { "t": "cooler", "r": 8, "c": 2, "h": 1, "w": 1 },
   { "t": "lockers", "r": 9, "c": 3, "h": 2, "w": 1 },
   { "t": "bench", "r": 9, "c": 4, "h": 2, "w": 1 },
   { "t": "counter", "r": 8, "c": 6, "h": 1, "w": 2 },
   { "t": "register", "r": 11, "c": 7, "h": 1, "w": 1 },
   { "t": "oven", "r": 10, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 8, "h": 1, "w": 1 },
   { "t": "vending", "r": 8, "c": 9, "h": 1, "w": 1 },
   { "t": "bench", "r": 11, "c": 9, "h": 1, "w": 2 },
   { "t": "plant", "r": 9, "c": 11, "h": 1, "w": 1 },
   { "t": "turnstile", "r": 8, "c": 10, "h": 1, "w": 1 },
   { "t": "bleachers", "r": 7, "c": 6, "h": 1, "w": 2 },
   { "t": "bleachers", "r": 6, "c": 9, "h": 2, "w": 1 },
   { "t": "bleachers", "r": 6, "c": 5, "h": 1, "w": 2 },
   { "t": "cooler", "r": 6, "c": 11, "h": 1, "w": 1 },
   { "t": "workstation", "r": 6, "c": 4, "h": 1, "w": 1 },
   { "t": "printer", "r": 7, "c": 3, "h": 1, "w": 1 },
   { "t": "workstation", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "workstation", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "server", "r": 7, "c": 1, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 7, "c": 4, "h": 1, "w": 1 },
   { "t": "plant", "r": 5, "c": 0, "h": 1, "w": 1 },
   { "t": "grill", "r": 5, "c": 6, "h": 1, "w": 1 },
   { "t": "table", "r": 3, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "cooler", "r": 2, "c": 6, "h": 1, "w": 1 },
   { "t": "base", "r": 5, "c": 10, "h": 1, "w": 1 },
   { "t": "base", "r": 1, "c": 11, "h": 1, "w": 1 },
   { "t": "base", "r": 2, "c": 10, "h": 1, "w": 1 },
   { "t": "bench", "r": 4, "c": 11, "h": 2, "w": 1 },
   { "t": "cooler", "r": 4, "c": 8, "h": 1, "w": 1 },
   { "t": "base", "r": 4, "c": 2, "h": 1, "w": 1 },
   { "t": "base", "r": 2, "c": 3, "h": 1, "w": 1 },
   { "t": "base", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "bench", "r": 3, "c": 0, "h": 2, "w": 1 },
   { "t": "cooler", "r": 1, "c": 0, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Alexander",
    "clues": [
     { "k": "north", "p": "John" },
     { "k": "beside", "t": "plant" }
    ]
   },
   {
    "name": "Edith",
    "clues": [
     { "k": "rows", "p": "Linwood", "d": -7 }
    ]
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "rows", "p": "Wallace", "d": 10 },
     { "k": "cols", "p": "Linwood", "d": -1 }
    ]
   },
   {
    "name": "George",
    "clues": [
     { "k": "corner" },
     { "k": "alone" }
    ]
   },
   {
    "name": "Henry",
    "clues": [
     { "k": "beside", "t": "counter" }
    ]
   },
   {
    "name": "John",
    "clues": [
     { "k": "beside", "t": "bench" }
    ]
   },
   {
    "name": "Katherine",
    "clues": [
     { "k": "on", "t": "bleachers" },
     { "k": "rows", "p": "George", "d": 2 }
    ]
   },
   {
    "name": "Linwood",
    "clues": [
     { "k": "same", "p": "Paul" }
    ]
   },
   {
    "name": "Otto",
    "clues": [
     { "k": "cols", "p": "Henry", "d": 3 },
     { "k": "beside", "t": "bench" }
    ]
   },
   {
    "name": "Paul",
    "clues": [
     { "k": "beside", "t": "workstation" }
    ]
   },
   {
    "name": "Wallace",
    "clues": [
     { "k": "beside", "t": "base" }
    ]
   }
  ],
  "victim": "Vivienne",
  "liars": [
   "Henry",
   "Linwood",
   "Paul"
  ],
  "par": { "tier": 5, "score": 84 }
 },
 {
  "id": 90,
  "building": "Edith J. Carrier Arboretum",
  "scene": "Moonlight Tour",
  "kind": "Outdoors",
  "difficulty": "Expert",
  "story": "The moon is up, the owls are out, and the tour guide has just counted heads. Vladimir's was missing.",
  "size": 12,
  "rooms": [
   { "id": "A", "name": "Monarch Meadow", "floor": "meadow", "prep": "on the" },
   { "id": "B", "name": "Oak Forest", "floor": "moss" },
   { "id": "C", "name": "Education Center", "floor": "lilac" },
   { "id": "D", "name": "Pond Garden", "floor": "mint" },
   { "id": "E", "name": "Greenhouse", "floor": "court" },
   { "id": "F", "name": "Rose Garden", "floor": "rose" },
   { "id": "G", "name": "Fern Valley", "floor": "grass" },
   { "id": "H", "name": "Picnic Pavilion", "floor": "path" },
   { "id": "I", "name": "Wildflower Trail", "floor": "wood", "prep": "on the" }
  ],
  "map": [
   "AAAAAABBBCCC",
   "AAAAAABBBCCC",
   "AAAAAABBBCCC",
   "DDDDDDBBBCCC",
   "DDDDDDBBBCCC",
   "DDDDDDBBBCCC",
   "EEEEFFFFFGGG",
   "EEEEFFFFFGGG",
   "EEEEFFFFFGGG",
   "HHHHIIIIIGGG",
   "HHHHIIIIIGGG",
   "HHHHIIIIIGGG"
  ],
  "empty": [],
  "objects": [
   { "t": "table", "r": 10, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 11, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 1, "h": 1, "w": 1 },
   { "t": "flowers", "r": 9, "c": 2, "h": 1, "w": 1 },
   { "t": "flowers", "r": 7, "c": 0, "h": 1, "w": 2 },
   { "t": "plant", "r": 7, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 2, "h": 1, "w": 1 },
   { "t": "flowers", "r": 7, "c": 5, "h": 1, "w": 2 },
   { "t": "bench", "r": 6, "c": 5, "h": 1, "w": 1 },
   { "t": "flowers", "r": 6, "c": 4, "h": 1, "w": 1 },
   { "t": "tree", "r": 8, "c": 7, "h": 1, "w": 1 },
   { "t": "bridge", "r": 7, "c": 8, "h": 2, "w": 1 },
   { "t": "flowers", "r": 10, "c": 5, "h": 2, "w": 1 },
   { "t": "bench", "r": 10, "c": 8, "h": 1, "w": 1 },
   { "t": "flowers", "r": 9, "c": 7, "h": 1, "w": 1 },
   { "t": "tree", "r": 9, "c": 6, "h": 1, "w": 1 },
   { "t": "bridge", "r": 10, "c": 6, "h": 2, "w": 1 },
   { "t": "pond", "r": 4, "c": 2, "h": 2, "w": 2 },
   { "t": "bridge", "r": 3, "c": 3, "h": 1, "w": 2 },
   { "t": "bench", "r": 5, "c": 5, "h": 1, "w": 1 },
   { "t": "flowers", "r": 5, "c": 1, "h": 1, "w": 1 },
   { "t": "tree", "r": 3, "c": 7, "h": 1, "w": 1 },
   { "t": "bench", "r": 5, "c": 7, "h": 1, "w": 1 },
   { "t": "tree", "r": 2, "c": 6, "h": 1, "w": 1 },
   { "t": "tree", "r": 0, "c": 6, "h": 1, "w": 1 },
   { "t": "bench", "r": 4, "c": 8, "h": 1, "w": 1 },
   { "t": "flowers", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "bridge", "r": 2, "c": 7, "h": 1, "w": 1 },
   { "t": "lectern", "r": 2, "c": 11, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 4, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 10, "h": 1, "w": 1 },
   { "t": "desk", "r": 1, "c": 11, "h": 1, "w": 1 },
   { "t": "desk", "r": 0, "c": 10, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 11, "h": 1, "w": 1 },
   { "t": "plant", "r": 1, "c": 9, "h": 1, "w": 1 },
   { "t": "tree", "r": 10, "c": 9, "h": 1, "w": 1 },
   { "t": "bench", "r": 7, "c": 9, "h": 1, "w": 1 },
   { "t": "tree", "r": 6, "c": 10, "h": 1, "w": 1 },
   { "t": "tree", "r": 11, "c": 11, "h": 1, "w": 1 },
   { "t": "bench", "r": 9, "c": 11, "h": 1, "w": 1 },
   { "t": "flowers", "r": 8, "c": 10, "h": 1, "w": 1 },
   { "t": "bridge", "r": 8, "c": 9, "h": 1, "w": 1 },
   { "t": "tree", "r": 1, "c": 5, "h": 1, "w": 1 },
   { "t": "bench", "r": 0, "c": 2, "h": 1, "w": 2 },
   { "t": "tree", "r": 2, "c": 4, "h": 1, "w": 1 },
   { "t": "flowers", "r": 1, "c": 4, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Bruce",
    "clues": [
     { "k": "same", "p": "Russell" },
     { "k": "beside", "t": "bench" }
    ]
   },
   {
    "name": "Dorothy",
    "clues": [
     { "k": "beside", "t": "tree" },
     { "k": "rows", "p": "Sheary", "d": 1 }
    ]
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "room", "room": "F" }
    ]
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "rows", "p": "Martha", "d": -2 },
     { "k": "on", "t": "bridge" }
    ]
   },
   {
    "name": "Julian",
    "clues": [
     { "k": "rows", "p": "Russell", "d": -1 }
    ]
   },
   {
    "name": "Katherine",
    "clues": [
     { "k": "beside", "t": "bench" },
     { "k": "north", "p": "Linda" }
    ]
   },
   {
    "name": "Linda",
    "clues": [
     { "k": "on", "t": "bench" },
     { "k": "cols", "p": "Julian", "d": -5 }
    ]
   },
   {
    "name": "Martha",
    "clues": [
     { "k": "on", "t": "chair" },
     { "k": "cols", "p": "Francis", "d": -5 }
    ]
   },
   {
    "name": "Otto",
    "clues": [
     { "k": "rows", "p": "Linda", "d": 3 }
    ]
   },
   {
    "name": "Russell",
    "clues": [
     { "k": "beside", "t": "tree" }
    ]
   },
   {
    "name": "Sheary",
    "clues": [
     { "k": "beside", "t": "table" }
    ]
   }
  ],
  "victim": "Vladimir",
  "liars": [
   "Julian",
   "Otto",
   "Sheary"
  ],
  "par": { "tier": 5, "score": 76 }
 },
 {
  "id": 91,
  "building": "Hillside Hall",
  "scene": "First Floor",
  "kind": "Residence hall",
  "difficulty": "Expert",
  "story": "Everybody in the lobby heard the scream. Everybody has a different story. Vonda has none.",
  "size": 11,
  "rooms": [
   { "id": "A", "name": "Lobby", "floor": "concrete" },
   { "id": "B", "name": "Laundry Room", "floor": "sky" },
   { "id": "C", "name": "Study Room", "floor": "wood" },
   { "id": "D", "name": "Room 136", "floor": "court", "prep": "in" },
   { "id": "E", "name": "Hall Office", "floor": "rose" },
   { "id": "F", "name": "Hallway", "floor": "tile" },
   { "id": "G", "name": "Lounge", "floor": "lilac" },
   { "id": "H", "name": "Kitchen", "floor": "mint" }
  ],
  "map": [
   "AAAABBBCCCC",
   "AAAABBBCCCC",
   "AAAABBBCCCC",
   "AAAABBBDDDD",
   "AAAABBBDDDD",
   "EEEEEEEDDDD",
   "EEEEEEEDDDD",
   "FFFFFFFFFFF",
   "GGGGGGHHHHH",
   "GGGGGGHHHHH",
   "GGGGGGHHHHH"
  ],
  "floor": [
   1,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "bench", "r": 7, "c": 8, "h": 1, "w": 2 },
   { "t": "plant", "r": 7, "c": 4, "h": 1, "w": 1 },
   { "t": "vending", "r": 7, "c": 5, "h": 1, "w": 1 },
   { "t": "cooler", "r": 7, "c": 2, "h": 1, "w": 1 },
   { "t": "table", "r": 1, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 8, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 7, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 0, "c": 8, "h": 1, "w": 1 },
   { "t": "plant", "r": 1, "c": 10, "h": 1, "w": 1 },
   { "t": "desk", "r": 6, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 6, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 0, "h": 1, "w": 1 },
   { "t": "plant", "r": 6, "c": 2, "h": 1, "w": 1 },
   { "t": "printer", "r": 6, "c": 5, "h": 1, "w": 1 },
   { "t": "washer", "r": 1, "c": 4, "h": 1, "w": 1 },
   { "t": "table", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 5, "h": 1, "w": 1 },
   { "t": "washer", "r": 2, "c": 6, "h": 1, "w": 1 },
   { "t": "vending", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "stove", "r": 8, "c": 8, "h": 1, "w": 1 },
   { "t": "fridge", "r": 10, "c": 10, "h": 1, "w": 1 },
   { "t": "table", "r": 9, "c": 9, "h": 1, "w": 1 },
   { "t": "counter", "r": 10, "c": 6, "h": 1, "w": 2 },
   { "t": "chair", "r": 8, "c": 9, "h": 1, "w": 1 },
   { "t": "bed", "r": 4, "c": 10, "h": 2, "w": 1 },
   { "t": "desk", "r": 6, "c": 10, "h": 1, "w": 1 },
   { "t": "bed", "r": 6, "c": 8, "h": 1, "w": 2 },
   { "t": "desk", "r": 4, "c": 7, "h": 1, "w": 1 },
   { "t": "wardrobe", "r": 3, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 8, "h": 1, "w": 1 },
   { "t": "dresser", "r": 6, "c": 7, "h": 1, "w": 1 },
   { "t": "carpet", "r": 5, "c": 8, "h": 1, "w": 2 },
   { "t": "pooltable", "r": 9, "c": 3, "h": 1, "w": 2 },
   { "t": "arcade", "r": 10, "c": 3, "h": 1, "w": 1 },
   { "t": "arcade", "r": 8, "c": 3, "h": 1, "w": 1 },
   { "t": "sofa", "r": 10, "c": 1, "h": 1, "w": 2 },
   { "t": "chair", "r": 10, "c": 5, "h": 1, "w": 1 },
   { "t": "tv", "r": 9, "c": 0, "h": 1, "w": 1 },
   { "t": "plant", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 1, "c": 3, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "bench", "r": 1, "c": 0, "h": 2, "w": 1 },
   { "t": "bench", "r": 0, "c": 2, "h": 1, "w": 2 },
   { "t": "turnstile", "r": 3, "c": 3, "h": 1, "w": 1 },
   { "t": "carpet", "r": 1, "c": 1, "h": 1, "w": 2 },
   { "t": "sofa", "r": 4, "c": 0, "h": 1, "w": 2 }
  ],
  "people": [
   {
    "name": "Anthony",
    "clues": [
     {
      "k": "or",
      "a": { "k": "beside", "t": "stove" },
      "b": { "k": "beside", "t": "turnstile" }
     }
    ],
    "role": "professor"
   },
   {
    "name": "Doris",
    "clues": [
     { "k": "same", "p": "Emmert" }
    ],
    "role": "professor"
   },
   {
    "name": "Emmert",
    "clues": [
     { "k": "beside", "t": "chair" }
    ],
    "role": "professor"
   },
   {
    "name": "Francis",
    "clues": [
     {
      "k": "or",
      "a": { "k": "room", "room": "A" },
      "b": { "k": "beside", "t": "vending" }
     },
     { "k": "beside", "t": "sofa" }
    ],
    "role": "student"
   },
   {
    "name": "George",
    "clues": [
     {
      "k": "or",
      "a": { "k": "beside", "t": "pooltable" },
      "b": { "k": "room", "room": "D" }
     }
    ],
    "role": "staff"
   },
   {
    "name": "Henry",
    "clues": [
     { "k": "sameobj", "p": "Pearl" }
    ],
    "role": "student"
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "alone" },
     { "k": "beside", "t": "dresser" }
    ],
    "role": "student"
   },
   {
    "name": "John",
    "clues": [
     { "k": "notsame", "p": "George" }
    ],
    "role": "staff"
   },
   {
    "name": "Nellie",
    "clues": [
     { "k": "rows", "p": "John", "d": 4 },
     { "k": "cols", "p": "John", "d": 10 }
    ],
    "role": "professor"
   },
   {
    "name": "Pearl",
    "clues": [
     { "k": "beside", "t": "plant" }
    ],
    "role": "staff"
   }
  ],
  "victim": "Vonda",
  "counts": { "C": 0 },
  "only": { "E": "staff" },
  "victimRole": "staff",
  "par": { "tier": 5, "score": 66 }
 },
 {
  "id": 92,
  "building": "Hillside Hall",
  "scene": "Second Floor",
  "kind": "Residence hall",
  "difficulty": "Expert",
  "story": "Spring break starts tomorrow. Vonetta was the first to pack and the last to leave.",
  "size": 11,
  "rooms": [
   { "id": "A", "name": "Study Room", "floor": "lilac" },
   { "id": "B", "name": "Room 237", "floor": "court", "prep": "in" },
   { "id": "C", "name": "Second Floor Lounge", "floor": "rose" },
   { "id": "D", "name": "Hallway", "floor": "tile" },
   { "id": "E", "name": "Room 248", "floor": "wood", "prep": "in" },
   { "id": "F", "name": "Custodian's Closet", "floor": "concrete" },
   { "id": "G", "name": "Room 246", "floor": "sky", "prep": "in" },
   { "id": "H", "name": "Room 250", "floor": "mint", "prep": "in" }
  ],
  "map": [
   "AAABBBBCCCC",
   "AAABBBBCCCC",
   "AAABBBBCCCC",
   "AAABBBBCCCC",
   "DDDDDDDDDDD",
   "EEEEEEFFGGG",
   "EEEEEEFFGGG",
   "EEEEEEFFGGG",
   "HHHHHHFFGGG",
   "HHHHHHFFGGG",
   "HHHHHHFFGGG"
  ],
  "floor": [
   2,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "bench", "r": 4, "c": 5, "h": 1, "w": 2 },
   { "t": "plant", "r": 4, "c": 4, "h": 1, "w": 1 },
   { "t": "vending", "r": 4, "c": 7, "h": 1, "w": 1 },
   { "t": "cooler", "r": 4, "c": 10, "h": 1, "w": 1 },
   { "t": "table", "r": 3, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 1, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "crate", "r": 8, "c": 6, "h": 1, "w": 1 },
   { "t": "crate", "r": 10, "c": 6, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 5, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 7, "h": 1, "w": 1 },
   { "t": "bed", "r": 0, "c": 4, "h": 1, "w": 2 },
   { "t": "desk", "r": 3, "c": 5, "h": 1, "w": 1 },
   { "t": "bed", "r": 3, "c": 3, "h": 1, "w": 2 },
   { "t": "desk", "r": 1, "c": 6, "h": 1, "w": 1 },
   { "t": "wardrobe", "r": 1, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 5, "h": 1, "w": 1 },
   { "t": "dresser", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "carpet", "r": 2, "c": 4, "h": 1, "w": 2 },
   { "t": "sofa", "r": 2, "c": 10, "h": 2, "w": 1 },
   { "t": "carpet", "r": 1, "c": 8, "h": 2, "w": 1 },
   { "t": "sofa", "r": 3, "c": 7, "h": 1, "w": 2 },
   { "t": "table", "r": 1, "c": 7, "h": 1, "w": 1 },
   { "t": "plant", "r": 1, "c": 10, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "tv", "r": 3, "c": 9, "h": 1, "w": 1 },
   { "t": "bed", "r": 6, "c": 0, "h": 2, "w": 1 },
   { "t": "desk", "r": 5, "c": 1, "h": 1, "w": 1 },
   { "t": "bed", "r": 7, "c": 4, "h": 1, "w": 2 },
   { "t": "desk", "r": 7, "c": 2, "h": 1, "w": 1 },
   { "t": "wardrobe", "r": 7, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "dresser", "r": 5, "c": 4, "h": 1, "w": 1 },
   { "t": "carpet", "r": 6, "c": 3, "h": 1, "w": 2 },
   { "t": "bed", "r": 10, "c": 4, "h": 1, "w": 2 },
   { "t": "desk", "r": 9, "c": 5, "h": 1, "w": 1 },
   { "t": "bed", "r": 8, "c": 3, "h": 1, "w": 2 },
   { "t": "bed", "r": 9, "c": 0, "h": 2, "w": 1 },
   { "t": "desk", "r": 10, "c": 2, "h": 1, "w": 1 },
   { "t": "wardrobe", "r": 10, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 10, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 4, "h": 1, "w": 1 },
   { "t": "dresser", "r": 8, "c": 5, "h": 1, "w": 1 },
   { "t": "bed", "r": 6, "c": 10, "h": 2, "w": 1 },
   { "t": "desk", "r": 6, "c": 8, "h": 1, "w": 1 },
   { "t": "bed", "r": 7, "c": 8, "h": 2, "w": 1 },
   { "t": "bed", "r": 5, "c": 8, "h": 1, "w": 2 },
   { "t": "desk", "r": 10, "c": 10, "h": 1, "w": 1 },
   { "t": "wardrobe", "r": 9, "c": 10, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 9, "h": 1, "w": 1 },
   { "t": "dresser", "r": 9, "c": 8, "h": 1, "w": 1 },
   { "t": "carpet", "r": 7, "c": 9, "h": 2, "w": 1 }
  ],
  "people": [
   {
    "name": "Bernice",
    "clues": [
     { "k": "on", "t": "sofa" }
    ],
    "role": "student"
   },
   {
    "name": "Dorothy",
    "clues": [
     { "k": "diag", "p": "Inez" }
    ],
    "role": "student"
   },
   {
    "name": "Inez",
    "clues": [
     {
      "k": "or",
      "a": { "k": "beside", "t": "whiteboard" },
      "b": { "k": "beside", "t": "desk" }
     }
    ],
    "role": "staff"
   },
   {
    "name": "James",
    "clues": [
     { "k": "west", "p": "Dorothy" },
     { "k": "beside", "t": "plant" }
    ],
    "role": "staff"
   },
   {
    "name": "Katherine",
    "clues": [
     { "k": "beside", "t": "whiteboard" },
     {
      "k": "or",
      "a": { "k": "beside", "t": "sofa" },
      "b": { "k": "on", "t": "chair" }
     }
    ],
    "role": "professor"
   },
   {
    "name": "Linwood",
    "clues": [
     { "k": "beside", "t": "carpet" }
    ],
    "role": "professor"
   },
   {
    "name": "Margaret",
    "clues": [
     { "k": "rows", "p": "Ronald", "d": -1 },
     { "k": "east", "p": "Ronald" }
    ],
    "role": "student"
   },
   {
    "name": "Otto",
    "clues": [
     { "k": "rows", "p": "Linwood", "d": 4 }
    ],
    "role": "staff"
   },
   {
    "name": "Ronald",
    "clues": [
     { "k": "sameobj", "p": "Dorothy" }
    ],
    "role": "student"
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "room", "room": "G" },
     { "k": "corner" }
    ],
    "role": "staff"
   }
  ],
  "victim": "Vonetta",
  "counts": { "G": 2 },
  "only": { "F": "staff" },
  "victimRole": "professor",
  "par": { "tier": 4, "score": 57 }
 },
 {
  "id": 93,
  "building": "Hillside Hall",
  "scene": "Third Floor",
  "kind": "Residence hall",
  "difficulty": "Expert",
  "story": "The Wi-Fi went out on the third floor at 9:14. Vivica went out at 9:15.",
  "size": 11,
  "rooms": [
   { "id": "A", "name": "Third Floor Lounge", "floor": "lilac" },
   { "id": "B", "name": "Hallway", "floor": "tile" },
   { "id": "C", "name": "Room 334", "floor": "mint", "prep": "in" },
   { "id": "D", "name": "Room 336", "floor": "wood", "prep": "in" },
   { "id": "E", "name": "Room 338", "floor": "rose", "prep": "in" },
   { "id": "F", "name": "Room 333", "floor": "court", "prep": "in" },
   { "id": "G", "name": "Kitchenette", "floor": "sky" },
   { "id": "H", "name": "Network Closet", "floor": "concrete" }
  ],
  "map": [
   "AAAAAABCCCC",
   "AAAAAABCCCC",
   "AAAAAABCCCC",
   "DDDDDDBCCCC",
   "DDDDDDBEEEE",
   "DDDDDDBEEEE",
   "FFFGGGBEEEE",
   "FFFGGGBEEEE",
   "FFFGGGBHHHH",
   "FFFGGGBHHHH",
   "FFFGGGBHHHH"
  ],
  "floor": [
   3,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "bench", "r": 9, "c": 6, "h": 2, "w": 1 },
   { "t": "plant", "r": 5, "c": 6, "h": 1, "w": 1 },
   { "t": "vending", "r": 6, "c": 6, "h": 1, "w": 1 },
   { "t": "cooler", "r": 4, "c": 6, "h": 1, "w": 1 },
   { "t": "server", "r": 8, "c": 9, "h": 1, "w": 1 },
   { "t": "workstation", "r": 10, "c": 7, "h": 1, "w": 1 },
   { "t": "server", "r": 10, "c": 10, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 10, "h": 1, "w": 1 },
   { "t": "bed", "r": 9, "c": 0, "h": 2, "w": 1 },
   { "t": "desk", "r": 8, "c": 0, "h": 1, "w": 1 },
   { "t": "bed", "r": 6, "c": 1, "h": 1, "w": 2 },
   { "t": "wardrobe", "r": 7, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 1, "h": 1, "w": 1 },
   { "t": "dresser", "r": 10, "c": 1, "h": 1, "w": 1 },
   { "t": "carpet", "r": 8, "c": 2, "h": 2, "w": 1 },
   { "t": "stove", "r": 6, "c": 4, "h": 1, "w": 1 },
   { "t": "fridge", "r": 6, "c": 3, "h": 1, "w": 1 },
   { "t": "table", "r": 7, "c": 4, "h": 1, "w": 1 },
   { "t": "counter", "r": 7, "c": 5, "h": 2, "w": 1 },
   { "t": "chair", "r": 8, "c": 4, "h": 1, "w": 1 },
   { "t": "bed", "r": 0, "c": 7, "h": 2, "w": 1 },
   { "t": "desk", "r": 3, "c": 8, "h": 1, "w": 1 },
   { "t": "bed", "r": 0, "c": 10, "h": 2, "w": 1 },
   { "t": "wardrobe", "r": 2, "c": 7, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 7, "h": 1, "w": 1 },
   { "t": "dresser", "r": 3, "c": 10, "h": 1, "w": 1 },
   { "t": "carpet", "r": 2, "c": 8, "h": 1, "w": 2 },
   { "t": "bed", "r": 7, "c": 7, "h": 1, "w": 2 },
   { "t": "desk", "r": 6, "c": 7, "h": 1, "w": 1 },
   { "t": "bed", "r": 5, "c": 10, "h": 2, "w": 1 },
   { "t": "wardrobe", "r": 4, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 7, "h": 1, "w": 1 },
   { "t": "dresser", "r": 7, "c": 9, "h": 1, "w": 1 },
   { "t": "carpet", "r": 5, "c": 8, "h": 1, "w": 2 },
   { "t": "bed", "r": 5, "c": 0, "h": 1, "w": 2 },
   { "t": "desk", "r": 5, "c": 4, "h": 1, "w": 1 },
   { "t": "bed", "r": 4, "c": 5, "h": 2, "w": 1 },
   { "t": "wardrobe", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 4, "h": 1, "w": 1 },
   { "t": "dresser", "r": 3, "c": 1, "h": 1, "w": 1 },
   { "t": "carpet", "r": 4, "c": 1, "h": 1, "w": 2 },
   { "t": "pooltable", "r": 1, "c": 1, "h": 1, "w": 2 },
   { "t": "arcade", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "arcade", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "sofa", "r": 0, "c": 5, "h": 2, "w": 1 },
   { "t": "chair", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "tv", "r": 2, "c": 3, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Anthony",
    "clues": [
     { "k": "bare" }
    ],
    "role": "student"
   },
   {
    "name": "Bruce",
    "clues": [
     { "k": "on", "t": "bed" }
    ],
    "role": "student"
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "beside", "t": "chair" }
    ],
    "role": "staff"
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "beside", "t": "arcade" },
     { "k": "rows", "p": "Robert", "d": -2 }
    ],
    "role": "student"
   },
   {
    "name": "Joanne",
    "clues": [
     {
      "k": "or",
      "a": { "k": "room", "room": "A" },
      "b": { "k": "room", "room": "E" }
     }
    ],
    "role": "student"
   },
   {
    "name": "Lois",
    "clues": [
     { "k": "room", "room": "B" },
     { "k": "rows", "p": "Joanne", "d": 10 }
    ],
    "role": "student"
   },
   {
    "name": "Robert",
    "clues": [
     { "k": "diag", "p": "Francis" }
    ],
    "role": "student"
   },
   {
    "name": "Samuel",
    "clues": [
     { "k": "diag", "p": "Inez" },
     { "k": "beside", "t": "arcade" }
    ],
    "role": "student"
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "cols", "p": "Bruce", "d": -6 },
     { "k": "beside", "t": "bed" }
    ],
    "role": "professor"
   },
   {
    "name": "Walter",
    "clues": [
     {
      "k": "or",
      "a": { "k": "beside", "t": "counter" },
      "b": { "k": "on", "t": "bed" }
     }
    ],
    "role": "student"
   }
  ],
  "victim": "Vivica",
  "counts": { "G": 0 },
  "only": { "H": "staff" },
  "victimRole": "staff",
  "par": { "tier": 4, "score": 55 }
 },
 {
  "id": 94,
  "building": "Atlantic Union Bank Center",
  "scene": "Event Level",
  "kind": "Arena",
  "difficulty": "Expert",
  "story": "Ten minutes to tip-off. The team is in the tunnel, the band is warming up, and Valeria has been scratched from the lineup.",
  "size": 12,
  "rooms": [
   { "id": "A", "name": "Practice Gym", "floor": "mint" },
   { "id": "B", "name": "Weight Room", "floor": "concrete" },
   { "id": "C", "name": "Film Room", "floor": "rose" },
   { "id": "D", "name": "Loading Bay", "floor": "tile" },
   { "id": "E", "name": "Hallway", "floor": "path" },
   { "id": "F", "name": "Courtside Lounge", "floor": "wood" },
   { "id": "G", "name": "Home Locker Room", "floor": "lilac" },
   { "id": "H", "name": "Arena Floor", "floor": "court" },
   { "id": "I", "name": "Hydrotherapy Room", "floor": "sky" }
  ],
  "map": [
   "AAABBBCCCCDD",
   "AAABBBCCCCDD",
   "AAABBBCCCCDD",
   "AAABBBCCCCDD",
   "AAABBBCCCCDD",
   "EEEEEEEEEEEE",
   "FFGGHHHHHIII",
   "FFGGHHHHHIII",
   "FFGGHHHHHIII",
   "FFGGHHHHHIII",
   "FFGGHHHHHIII",
   "FFGGHHHHHIII"
  ],
  "floor": [
   1,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "vending", "r": 3, "c": 10, "h": 1, "w": 1 },
   { "t": "bench", "r": 0, "c": 10, "h": 2, "w": 1 },
   { "t": "plant", "r": 0, "c": 11, "h": 1, "w": 1 },
   { "t": "turnstile", "r": 2, "c": 11, "h": 1, "w": 1 },
   { "t": "lockers", "r": 10, "c": 2, "h": 2, "w": 1 },
   { "t": "bench", "r": 9, "c": 3, "h": 2, "w": 1 },
   { "t": "sofa", "r": 9, "c": 0, "h": 2, "w": 1 },
   { "t": "carpet", "r": 7, "c": 0, "h": 2, "w": 1 },
   { "t": "table", "r": 11, "c": 0, "h": 1, "w": 1 },
   { "t": "plant", "r": 10, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 11, "c": 1, "h": 1, "w": 1 },
   { "t": "tv", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "bench", "r": 5, "c": 2, "h": 1, "w": 2 },
   { "t": "plant", "r": 5, "c": 9, "h": 1, "w": 1 },
   { "t": "vending", "r": 5, "c": 10, "h": 1, "w": 1 },
   { "t": "cooler", "r": 5, "c": 4, "h": 1, "w": 1 },
   { "t": "hoop", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "bench", "r": 1, "c": 2, "h": 2, "w": 1 },
   { "t": "cooler", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "mat", "r": 3, "c": 1, "h": 1, "w": 1 },
   { "t": "weights", "r": 4, "c": 3, "h": 1, "w": 2 },
   { "t": "treadmill", "r": 2, "c": 3, "h": 1, "w": 1 },
   { "t": "mat", "r": 1, "c": 5, "h": 1, "w": 1 },
   { "t": "cooler", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "pool", "r": 7, "c": 10, "h": 2, "w": 2 },
   { "t": "bench", "r": 9, "c": 9, "h": 2, "w": 1 },
   { "t": "lockers", "r": 10, "c": 11, "h": 2, "w": 1 },
   { "t": "plant", "r": 8, "c": 9, "h": 1, "w": 1 },
   { "t": "seat", "r": 4, "c": 8, "h": 1, "w": 1 },
   { "t": "seat", "r": 0, "c": 8, "h": 1, "w": 1 },
   { "t": "seat", "r": 4, "c": 6, "h": 1, "w": 1 },
   { "t": "seat", "r": 2, "c": 6, "h": 1, "w": 1 },
   { "t": "seat", "r": 1, "c": 8, "h": 1, "w": 1 },
   { "t": "seat", "r": 3, "c": 9, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "spotlight", "r": 0, "c": 9, "h": 1, "w": 1 },
   { "t": "hoop", "r": 10, "c": 8, "h": 1, "w": 1 },
   { "t": "bleachers", "r": 6, "c": 7, "h": 1, "w": 2 },
   { "t": "bleachers", "r": 11, "c": 6, "h": 1, "w": 2 },
   { "t": "bench", "r": 8, "c": 8, "h": 2, "w": 1 },
   { "t": "cooler", "r": 9, "c": 4, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Alexander",
    "clues": [
     {
      "k": "or",
      "a": { "k": "on", "t": "seat" },
      "b": { "k": "beside", "t": "sofa" }
     }
    ],
    "role": "professor"
   },
   {
    "name": "Bernice",
    "clues": [
     { "k": "beside", "t": "cooler" }
    ],
    "role": "staff"
   },
   {
    "name": "Conrad",
    "clues": [
     { "k": "room", "room": "G" }
    ],
    "role": "student"
   },
   {
    "name": "Doris",
    "clues": [
     { "k": "beside", "t": "seat" },
     { "k": "rows", "p": "Linda", "d": -1 }
    ],
    "role": "student"
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "corner" },
     { "k": "alone" }
    ],
    "role": "professor"
   },
   {
    "name": "Jonathan",
    "clues": [
     { "k": "diag", "p": "Linda" },
     { "k": "beside", "t": "seat" }
    ],
    "role": "student"
   },
   {
    "name": "Katherine",
    "clues": [
     { "k": "room", "room": "D" }
    ],
    "role": "staff"
   },
   {
    "name": "Linda",
    "clues": [
     { "k": "cols", "p": "Tyler", "d": 2 }
    ],
    "role": "staff"
   },
   {
    "name": "Otto",
    "clues": [
     { "k": "beside", "t": "plant" },
     { "k": "bare" }
    ],
    "role": "staff"
   },
   {
    "name": "Pearl",
    "clues": [
     { "k": "cols", "p": "Doris", "d": 1 }
    ],
    "role": "staff"
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "diag", "p": "Bernice" },
     { "k": "sameobj", "p": "Katherine" }
    ],
    "role": "student"
   }
  ],
  "victim": "Valeria",
  "counts": { "B": 1 },
  "only": { "D": "staff", "G": "student" },
  "victimRole": "student",
  "par": { "tier": 4, "score": 59 }
 },
 {
  "id": 95,
  "building": "Atlantic Union Bank Center",
  "scene": "Main Concourse",
  "kind": "Arena",
  "difficulty": "Expert",
  "story": "The whole crowd is wearing purple. Vinay is turning blue.",
  "size": 12,
  "rooms": [
   { "id": "A", "name": "Chicken Stand", "floor": "rose", "prep": "at the" },
   { "id": "B", "name": "Lower Bowl East", "floor": "concrete" },
   { "id": "C", "name": "Main Concourse", "floor": "tile" },
   { "id": "D", "name": "Media Row", "floor": "path" },
   { "id": "E", "name": "Lower Bowl West", "floor": "court" },
   { "id": "F", "name": "Ticket Office", "floor": "sky" },
   { "id": "G", "name": "Student Club", "floor": "lilac" },
   { "id": "H", "name": "Club Room", "floor": "wood" },
   { "id": "I", "name": "Team Store", "floor": "mint" }
  ],
  "map": [
   "AABBBBBCDDDD",
   "AABBBBBCDDDD",
   "AABBBBBCDDDD",
   "AAEEEEECDDDD",
   "AAEEEEECFFFF",
   "AAEEEEECFFFF",
   "GGGHHHHCFFFF",
   "GGGHHHHCCCCC",
   "GGGHHHHCIIII",
   "GGGHHHHCIIII",
   "GGGHHHHCIIII",
   "GGGHHHHCIIII"
  ],
  "floor": [
   2,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "counter", "r": 4, "c": 0, "h": 1, "w": 2 },
   { "t": "register", "r": 1, "c": 1, "h": 1, "w": 1 },
   { "t": "oven", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "desk", "r": 6, "c": 11, "h": 1, "w": 1 },
   { "t": "register", "r": 4, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 10, "h": 1, "w": 1 },
   { "t": "plant", "r": 4, "c": 10, "h": 1, "w": 1 },
   { "t": "bench", "r": 4, "c": 11, "h": 2, "w": 1 },
   { "t": "bleachers", "r": 0, "c": 3, "h": 2, "w": 1 },
   { "t": "bleachers", "r": 1, "c": 2, "h": 2, "w": 1 },
   { "t": "bleachers", "r": 1, "c": 4, "h": 2, "w": 1 },
   { "t": "cooler", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "bench", "r": 0, "c": 6, "h": 1, "w": 1 },
   { "t": "bleachers", "r": 4, "c": 5, "h": 2, "w": 1 },
   { "t": "bleachers", "r": 3, "c": 4, "h": 2, "w": 1 },
   { "t": "bleachers", "r": 3, "c": 2, "h": 1, "w": 2 },
   { "t": "cooler", "r": 3, "c": 6, "h": 1, "w": 1 },
   { "t": "bench", "r": 5, "c": 6, "h": 1, "w": 1 },
   { "t": "bench", "r": 7, "c": 8, "h": 1, "w": 2 },
   { "t": "plant", "r": 7, "c": 10, "h": 1, "w": 1 },
   { "t": "vending", "r": 1, "c": 7, "h": 1, "w": 1 },
   { "t": "cooler", "r": 0, "c": 7, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 10, "c": 8, "h": 1, "w": 1 },
   { "t": "register", "r": 11, "c": 9, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 11, "c": 10, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 8, "c": 11, "h": 2, "w": 1 },
   { "t": "fridge", "r": 8, "c": 10, "h": 1, "w": 1 },
   { "t": "crate", "r": 11, "c": 11, "h": 1, "w": 1 },
   { "t": "carpet", "r": 9, "c": 9, "h": 1, "w": 2 },
   { "t": "workstation", "r": 0, "c": 11, "h": 1, "w": 1 },
   { "t": "printer", "r": 3, "c": 10, "h": 1, "w": 1 },
   { "t": "workstation", "r": 2, "c": 8, "h": 1, "w": 1 },
   { "t": "workstation", "r": 3, "c": 9, "h": 1, "w": 1 },
   { "t": "workstation", "r": 2, "c": 11, "h": 1, "w": 1 },
   { "t": "server", "r": 0, "c": 8, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 0, "c": 10, "h": 1, "w": 1 },
   { "t": "plant", "r": 3, "c": 8, "h": 1, "w": 1 },
   { "t": "pooltable", "r": 8, "c": 1, "h": 2, "w": 1 },
   { "t": "arcade", "r": 11, "c": 1, "h": 1, "w": 1 },
   { "t": "arcade", "r": 6, "c": 2, "h": 1, "w": 1 },
   { "t": "sofa", "r": 10, "c": 0, "h": 2, "w": 1 },
   { "t": "chair", "r": 7, "c": 0, "h": 1, "w": 1 },
   { "t": "tv", "r": 10, "c": 2, "h": 1, "w": 1 },
   { "t": "table", "r": 8, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 4, "h": 1, "w": 1 },
   { "t": "table", "r": 9, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 3, "h": 1, "w": 1 },
   { "t": "piano", "r": 11, "c": 4, "h": 1, "w": 2 },
   { "t": "carpet", "r": 6, "c": 5, "h": 2, "w": 2 },
   { "t": "lectern", "r": 10, "c": 6, "h": 1, "w": 1 },
   { "t": "plant", "r": 6, "c": 4, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Agness",
    "clues": [
     { "k": "rows", "p": "Tyler", "d": 7 }
    ],
    "role": "professor"
   },
   {
    "name": "Charles",
    "clues": [
     { "k": "same", "p": "Katherine" },
     { "k": "beside", "t": "plant" }
    ],
    "role": "staff"
   },
   {
    "name": "Dorothy",
    "clues": [
     { "k": "beside", "t": "arcade" }
    ],
    "role": "student"
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "diag", "p": "Wallace" }
    ],
    "role": "professor"
   },
   {
    "name": "George",
    "clues": [
     { "k": "corner" },
     { "k": "diag", "p": "Tyler" }
    ],
    "role": "student"
   },
   {
    "name": "Helen",
    "clues": [
     { "k": "cols", "p": "Katherine", "d": 3 },
     { "k": "beside", "t": "workstation" }
    ],
    "role": "student"
   },
   {
    "name": "Julian",
    "clues": [
     { "k": "beside", "t": "bleachers" }
    ],
    "role": "staff"
   },
   {
    "name": "Katherine",
    "clues": [
     { "k": "notsame", "p": "Helen" }
    ],
    "role": "staff"
   },
   {
    "name": "Paul",
    "clues": [
     { "k": "on", "t": "bleachers" }
    ],
    "role": "student"
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "sameobj", "p": "George" }
    ],
    "role": "student"
   },
   {
    "name": "Wallace",
    "clues": [
     {
      "k": "or",
      "a": { "k": "beside", "t": "chair" },
      "b": { "k": "beside", "t": "tv" }
     }
    ],
    "role": "student"
   }
  ],
  "victim": "Vinay",
  "counts": { "A": 0 },
  "only": { "F": "staff", "G": "student" },
  "victimRole": "student",
  "par": { "tier": 5, "score": 68 }
 },
 {
  "id": 96,
  "building": "Atlantic Union Bank Center",
  "scene": "Upper Level",
  "kind": "Arena",
  "difficulty": "Expert",
  "story": "From the 200 level you can see everything. Eight people did, and nobody will say what happened to Vianne.",
  "size": 12,
  "rooms": [
   { "id": "A", "name": "Sponsors' Suite", "floor": "wood" },
   { "id": "B", "name": "Upper Bowl North", "floor": "concrete" },
   { "id": "C", "name": "Upper Bowl South", "floor": "sky" },
   { "id": "D", "name": "Upper Concourse", "floor": "tile" },
   { "id": "E", "name": "Control Room", "floor": "lilac" },
   { "id": "F", "name": "Banner Storage", "floor": "path" },
   { "id": "G", "name": "Overlook", "floor": "court", "prep": "on the" },
   { "id": "H", "name": "Broadcast Booth", "floor": "mint" },
   { "id": "I", "name": "President's Suite", "floor": "rose" }
  ],
  "map": [
   "AAAABBBBCCCC",
   "AAAABBBBCCCC",
   "AAAABBBBCCCC",
   "AAAABBBBCCCC",
   "DDDDDDDDDDDD",
   "EEEFFFDGGGGG",
   "EEEFFFDGGGGG",
   "EEEFFFDGGGGG",
   "EEEFFFDHHHHH",
   "IIIIIIDHHHHH",
   "IIIIIIDHHHHH",
   "IIIIIIDHHHHH"
  ],
  "floor": [
   3,
   3
  ],
  "empty": [],
  "objects": [
   { "t": "server", "r": 8, "c": 2, "h": 1, "w": 1 },
   { "t": "workstation", "r": 5, "c": 0, "h": 1, "w": 1 },
   { "t": "server", "r": 8, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 2, "h": 1, "w": 1 },
   { "t": "crate", "r": 5, "c": 3, "h": 1, "w": 1 },
   { "t": "crate", "r": 8, "c": 5, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 5, "c": 5, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 4, "h": 1, "w": 1 },
   { "t": "table", "r": 6, "c": 11, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 11, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 10, "h": 1, "w": 1 },
   { "t": "flowers", "r": 5, "c": 10, "h": 1, "w": 1 },
   { "t": "plant", "r": 6, "c": 7, "h": 1, "w": 1 },
   { "t": "bleachers", "r": 0, "c": 5, "h": 2, "w": 1 },
   { "t": "bleachers", "r": 3, "c": 5, "h": 1, "w": 2 },
   { "t": "bleachers", "r": 1, "c": 4, "h": 2, "w": 1 },
   { "t": "cooler", "r": 1, "c": 7, "h": 1, "w": 1 },
   { "t": "bench", "r": 1, "c": 6, "h": 1, "w": 1 },
   { "t": "bleachers", "r": 0, "c": 11, "h": 2, "w": 1 },
   { "t": "bleachers", "r": 1, "c": 9, "h": 1, "w": 2 },
   { "t": "bleachers", "r": 3, "c": 8, "h": 1, "w": 2 },
   { "t": "cooler", "r": 3, "c": 10, "h": 1, "w": 1 },
   { "t": "bench", "r": 2, "c": 9, "h": 1, "w": 1 },
   { "t": "table", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "counter", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "table", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "register", "r": 0, "c": 2, "h": 1, "w": 1 },
   { "t": "plant", "r": 3, "c": 1, "h": 1, "w": 1 },
   { "t": "sofa", "r": 11, "c": 1, "h": 1, "w": 2 },
   { "t": "carpet", "r": 10, "c": 1, "h": 1, "w": 2 },
   { "t": "sofa", "r": 9, "c": 2, "h": 1, "w": 2 },
   { "t": "table", "r": 10, "c": 3, "h": 1, "w": 1 },
   { "t": "plant", "r": 9, "c": 4, "h": 1, "w": 1 },
   { "t": "chair", "r": 11, "c": 3, "h": 1, "w": 1 },
   { "t": "tv", "r": 10, "c": 5, "h": 1, "w": 1 },
   { "t": "bench", "r": 8, "c": 6, "h": 2, "w": 1 },
   { "t": "plant", "r": 4, "c": 4, "h": 1, "w": 1 },
   { "t": "bench", "r": 4, "c": 0, "h": 1, "w": 2 },
   { "t": "vending", "r": 11, "c": 6, "h": 1, "w": 1 },
   { "t": "cooler", "r": 4, "c": 2, "h": 1, "w": 1 },
   { "t": "workstation", "r": 11, "c": 9, "h": 1, "w": 1 },
   { "t": "printer", "r": 11, "c": 10, "h": 1, "w": 1 },
   { "t": "workstation", "r": 8, "c": 7, "h": 1, "w": 1 },
   { "t": "workstation", "r": 8, "c": 11, "h": 1, "w": 1 },
   { "t": "workstation", "r": 9, "c": 7, "h": 1, "w": 1 },
   { "t": "server", "r": 11, "c": 11, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 8, "c": 9, "h": 1, "w": 1 },
   { "t": "plant", "r": 10, "c": 11, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Bruce",
    "clues": [
     {
      "k": "or",
      "a": { "k": "room", "room": "C" },
      "b": { "k": "beside", "t": "table" }
     }
    ],
    "role": "professor"
   },
   {
    "name": "Clyde",
    "clues": [
     {
      "k": "or",
      "a": { "k": "beside", "t": "bench" },
      "b": { "k": "beside", "t": "printer" }
     },
     { "k": "rows", "p": "Katherine", "d": -5 }
    ],
    "role": "staff"
   },
   {
    "name": "Edith",
    "clues": [
     {
      "k": "or",
      "a": { "k": "room", "room": "D" },
      "b": { "k": "beside", "t": "bookshelf" }
     }
    ],
    "role": "student"
   },
   {
    "name": "George",
    "clues": [
     { "k": "west", "p": "Zane" }
    ],
    "role": "professor"
   },
   {
    "name": "Helen",
    "clues": [
     { "k": "beside", "t": "crate" }
    ],
    "role": "staff"
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "beside", "t": "carpet" },
     { "k": "cols", "p": "Bruce", "d": -8 }
    ],
    "role": "professor"
   },
   {
    "name": "James",
    "clues": [
     { "k": "beside", "t": "server" }
    ],
    "role": "staff"
   },
   {
    "name": "Katherine",
    "clues": [
     {
      "k": "or",
      "a": { "k": "on", "t": "carpet" },
      "b": { "k": "room", "room": "G" }
     },
     { "k": "west", "p": "Zane" }
    ],
    "role": "professor"
   },
   {
    "name": "Ronald",
    "clues": [
     { "k": "corner" },
     { "k": "beside", "t": "bleachers" }
    ],
    "role": "student"
   },
   {
    "name": "Wallace",
    "clues": [
     { "k": "on", "t": "bench" },
     { "k": "cols", "p": "George", "d": 2 }
    ],
    "role": "professor"
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "diag", "p": "Clyde" }
    ],
    "role": "student"
   }
  ],
  "victim": "Vianne",
  "counts": { "H": 0 },
  "only": { "E": "staff", "F": "staff", "I": "professor" },
  "victimRole": "staff",
  "par": { "tier": 5, "score": 62 }
 },
 {
  "id": 97,
  "building": "Forbes Center for the Performing Arts",
  "scene": "First Floor",
  "kind": "Theater",
  "difficulty": "Expert",
  "story": "Opening night. The curtain went up on Act Two, and Vikram was already lying center stage.",
  "size": 12,
  "rooms": [
   { "id": "A", "name": "Scene Shop", "floor": "sky" },
   { "id": "B", "name": "Backstage", "floor": "concrete" },
   { "id": "C", "name": "Orchestra Seats", "floor": "rose" },
   { "id": "D", "name": "Lobby", "floor": "tile" },
   { "id": "E", "name": "Recital Hall", "floor": "night" },
   { "id": "F", "name": "Green Room", "floor": "mint" },
   { "id": "G", "name": "Costume Shop", "floor": "lilac" },
   { "id": "H", "name": "Main Stage", "floor": "wood", "prep": "on the" },
   { "id": "I", "name": "Box Office", "floor": "court" }
  ],
  "map": [
   "AAAAABBBBBBB",
   "AAAAABBBBBBB",
   "AAAAACCCCDDD",
   "EEEEECCCCDDD",
   "EEEEECCCCDDD",
   "EEEEECCCCDDD",
   "EEEEECCCCDDD",
   "FFFFFCCCCDDD",
   "FFFFFGGGHHHH",
   "FFFFFGGGHHHH",
   "IIIIIGGGHHHH",
   "IIIIIGGGHHHH"
  ],
  "floor": [
   1,
   2
  ],
  "empty": [],
  "objects": [
   { "t": "desk", "r": 10, "c": 4, "h": 1, "w": 1 },
   { "t": "register", "r": 10, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 11, "c": 4, "h": 1, "w": 1 },
   { "t": "bench", "r": 11, "c": 0, "h": 1, "w": 2 },
   { "t": "costumes", "r": 8, "c": 5, "h": 1, "w": 2 },
   { "t": "chair", "r": 11, "c": 5, "h": 1, "w": 1 },
   { "t": "dresser", "r": 9, "c": 5, "h": 1, "w": 1 },
   { "t": "crate", "r": 8, "c": 7, "h": 1, "w": 1 },
   { "t": "costumes", "r": 0, "c": 6, "h": 2, "w": 1 },
   { "t": "chair", "r": 0, "c": 11, "h": 1, "w": 1 },
   { "t": "dresser", "r": 1, "c": 5, "h": 1, "w": 1 },
   { "t": "crate", "r": 0, "c": 9, "h": 1, "w": 1 },
   { "t": "spotlight", "r": 0, "c": 10, "h": 1, "w": 1 },
   { "t": "table", "r": 1, "c": 2, "h": 1, "w": 1 },
   { "t": "workstation", "r": 0, "c": 1, "h": 1, "w": 1 },
   { "t": "printer", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "crate", "r": 0, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 2, "h": 1, "w": 1 },
   { "t": "easel", "r": 0, "c": 3, "h": 1, "w": 1 },
   { "t": "sofa", "r": 9, "c": 3, "h": 1, "w": 2 },
   { "t": "carpet", "r": 8, "c": 1, "h": 1, "w": 2 },
   { "t": "table", "r": 7, "c": 2, "h": 1, "w": 1 },
   { "t": "plant", "r": 7, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 7, "c": 1, "h": 1, "w": 1 },
   { "t": "tv", "r": 9, "c": 0, "h": 1, "w": 1 },
   { "t": "piano", "r": 10, "c": 11, "h": 2, "w": 1 },
   { "t": "spotlight", "r": 8, "c": 10, "h": 1, "w": 1 },
   { "t": "lectern", "r": 8, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 9, "h": 1, "w": 1 },
   { "t": "plant", "r": 6, "c": 9, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 4, "c": 11, "h": 1, "w": 1 },
   { "t": "bench", "r": 2, "c": 9, "h": 2, "w": 1 },
   { "t": "turnstile", "r": 3, "c": 11, "h": 1, "w": 1 },
   { "t": "carpet", "r": 4, "c": 10, "h": 2, "w": 1 },
   { "t": "sofa", "r": 7, "c": 10, "h": 1, "w": 2 },
   { "t": "seat", "r": 6, "c": 3, "h": 1, "w": 1 },
   { "t": "seat", "r": 5, "c": 4, "h": 1, "w": 1 },
   { "t": "seat", "r": 6, "c": 4, "h": 1, "w": 1 },
   { "t": "seat", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "seat", "r": 6, "c": 2, "h": 1, "w": 1 },
   { "t": "seat", "r": 5, "c": 1, "h": 1, "w": 1 },
   { "t": "plant", "r": 4, "c": 4, "h": 1, "w": 1 },
   { "t": "spotlight", "r": 5, "c": 0, "h": 1, "w": 1 },
   { "t": "seat", "r": 5, "c": 8, "h": 1, "w": 1 },
   { "t": "seat", "r": 7, "c": 6, "h": 1, "w": 1 },
   { "t": "seat", "r": 5, "c": 6, "h": 1, "w": 1 },
   { "t": "seat", "r": 4, "c": 8, "h": 1, "w": 1 },
   { "t": "seat", "r": 6, "c": 6, "h": 1, "w": 1 },
   { "t": "seat", "r": 6, "c": 5, "h": 1, "w": 1 },
   { "t": "seat", "r": 2, "c": 6, "h": 1, "w": 1 },
   { "t": "seat", "r": 2, "c": 8, "h": 1, "w": 1 },
   { "t": "plant", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "spotlight", "r": 7, "c": 8, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Althea",
    "clues": [
     { "k": "cols", "p": "Otto", "d": -8 }
    ],
    "role": "professor"
   },
   {
    "name": "Conrad",
    "clues": [
     { "k": "east", "p": "Joanne" }
    ],
    "role": "staff"
   },
   {
    "name": "Doris",
    "clues": [
     { "k": "sameobj", "p": "Henry" },
     { "k": "room", "room": "E" }
    ],
    "role": "student"
   },
   {
    "name": "George",
    "clues": [
     { "k": "same", "p": "Conrad" },
     { "k": "beside", "t": "crate" }
    ],
    "role": "staff"
   },
   {
    "name": "Henry",
    "clues": [
     { "k": "beside", "t": "seat" }
    ],
    "role": "staff"
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "on", "t": "sofa" }
    ],
    "role": "student"
   },
   {
    "name": "Joanne",
    "clues": [
     { "k": "diag", "p": "Doris" }
    ],
    "role": "professor"
   },
   {
    "name": "Katherine",
    "clues": [
     {
      "k": "or",
      "a": { "k": "beside", "t": "carpet" },
      "b": { "k": "room", "room": "H" }
     },
     { "k": "cols", "p": "Samuel", "d": 1 }
    ],
    "role": "student"
   },
   {
    "name": "Otto",
    "clues": [
     {
      "k": "or",
      "a": { "k": "beside", "t": "seat" },
      "b": { "k": "room", "room": "H" }
     }
    ],
    "role": "student"
   },
   {
    "name": "Samuel",
    "clues": [
     { "k": "beside", "t": "printer" }
    ],
    "role": "professor"
   },
   {
    "name": "Zane",
    "clues": [
     {
      "k": "or",
      "a": { "k": "on", "t": "sofa" },
      "b": { "k": "room", "room": "H" }
     },
     { "k": "rows", "p": "Althea", "d": 8 }
    ],
    "role": "staff"
   }
  ],
  "victim": "Vikram",
  "counts": { "A": 1 },
  "only": { "B": "staff", "I": "staff" },
  "victimRole": "professor",
  "par": { "tier": 5, "score": 63 }
 },
 {
  "id": 98,
  "building": "Forbes Center for the Performing Arts",
  "scene": "Second Floor",
  "kind": "Theater",
  "difficulty": "Expert",
  "story": "Closing night. One last bow, one last bouquet, and one last breath from Valencia.",
  "size": 12,
  "rooms": [
   { "id": "A", "name": "Courtyard Terrace", "floor": "mint", "prep": "on the" },
   { "id": "B", "name": "Hallway", "floor": "tile" },
   { "id": "C", "name": "Upper Lobby", "floor": "sky" },
   { "id": "D", "name": "Balcony Seats", "floor": "rose" },
   { "id": "E", "name": "Dance Studio", "floor": "lilac" },
   { "id": "F", "name": "Faculty Studio", "floor": "path" },
   { "id": "G", "name": "Lighting Booth", "floor": "concrete" },
   { "id": "H", "name": "Rehearsal Room", "floor": "wood" },
   { "id": "I", "name": "Practice Rooms", "floor": "court" }
  ],
  "map": [
   "AAAAAAABCCCC",
   "AAAAAAABCCCC",
   "DDDDEEEBCCCC",
   "DDDDEEEBCCCC",
   "DDDDEEEBFFFF",
   "DDDDEEEBFFFF",
   "DDDDEEEBFFFF",
   "DDDDEEEBFFFF",
   "GGGHHHHBIIII",
   "GGGHHHHBIIII",
   "GGGHHHHBIIII",
   "GGGHHHHBIIII"
  ],
  "floor": [
   2,
   2
  ],
  "empty": [],
  "objects": [
   { "t": "server", "r": 11, "c": 1, "h": 1, "w": 1 },
   { "t": "workstation", "r": 8, "c": 0, "h": 1, "w": 1 },
   { "t": "server", "r": 9, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 10, "c": 1, "h": 1, "w": 1 },
   { "t": "bench", "r": 7, "c": 7, "h": 2, "w": 1 },
   { "t": "plant", "r": 5, "c": 7, "h": 1, "w": 1 },
   { "t": "vending", "r": 4, "c": 7, "h": 1, "w": 1 },
   { "t": "cooler", "r": 2, "c": 7, "h": 1, "w": 1 },
   { "t": "table", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "flowers", "r": 1, "c": 5, "h": 1, "w": 1 },
   { "t": "piano", "r": 8, "c": 4, "h": 1, "w": 2 },
   { "t": "spotlight", "r": 10, "c": 6, "h": 1, "w": 1 },
   { "t": "carpet", "r": 9, "c": 4, "h": 2, "w": 2 },
   { "t": "lectern", "r": 8, "c": 6, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 6, "h": 1, "w": 1 },
   { "t": "piano", "r": 11, "c": 10, "h": 1, "w": 2 },
   { "t": "chair", "r": 10, "c": 10, "h": 1, "w": 1 },
   { "t": "piano", "r": 8, "c": 8, "h": 2, "w": 1 },
   { "t": "chair", "r": 10, "c": 8, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 11, "c": 9, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 11, "c": 8, "h": 1, "w": 1 },
   { "t": "display", "r": 0, "c": 10, "h": 1, "w": 1 },
   { "t": "bench", "r": 1, "c": 10, "h": 2, "w": 1 },
   { "t": "display", "r": 2, "c": 11, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 1, "c": 9, "h": 1, "w": 1 },
   { "t": "statue", "r": 0, "c": 9, "h": 1, "w": 1 },
   { "t": "easel", "r": 5, "c": 10, "h": 1, "w": 1 },
   { "t": "table", "r": 6, "c": 9, "h": 1, "w": 1 },
   { "t": "easel", "r": 4, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 4, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 10, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 5, "c": 11, "h": 1, "w": 1 },
   { "t": "crate", "r": 7, "c": 10, "h": 1, "w": 1 },
   { "t": "mat", "r": 3, "c": 4, "h": 1, "w": 1 },
   { "t": "cooler", "r": 3, "c": 6, "h": 1, "w": 1 },
   { "t": "mat", "r": 6, "c": 6, "h": 1, "w": 1 },
   { "t": "mat", "r": 5, "c": 4, "h": 1, "w": 1 },
   { "t": "tv", "r": 7, "c": 6, "h": 1, "w": 1 },
   { "t": "bench", "r": 6, "c": 4, "h": 2, "w": 1 },
   { "t": "seat", "r": 7, "c": 3, "h": 1, "w": 1 },
   { "t": "seat", "r": 2, "c": 0, "h": 1, "w": 1 },
   { "t": "seat", "r": 4, "c": 2, "h": 1, "w": 1 },
   { "t": "seat", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "seat", "r": 5, "c": 1, "h": 1, "w": 1 },
   { "t": "seat", "r": 5, "c": 0, "h": 1, "w": 1 },
   { "t": "seat", "r": 4, "c": 0, "h": 1, "w": 1 },
   { "t": "seat", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "plant", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "spotlight", "r": 4, "c": 3, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Alexander",
    "clues": [
     { "k": "beside", "t": "sculpture" }
    ],
    "role": "staff"
   },
   {
    "name": "Charles",
    "clues": [
     { "k": "beside", "t": "piano" }
    ],
    "role": "staff"
   },
   {
    "name": "Doris",
    "clues": [
     { "k": "bare" },
     { "k": "south", "p": "Linwood" }
    ],
    "role": "staff"
   },
   {
    "name": "Emmert",
    "clues": [
     { "k": "diag", "p": "George" },
     { "k": "beside", "t": "bench" }
    ],
    "role": "staff"
   },
   {
    "name": "Francis",
    "clues": [
     { "k": "on", "t": "carpet" }
    ],
    "role": "student"
   },
   {
    "name": "George",
    "clues": [
     { "k": "rows", "p": "Mills", "d": -4 }
    ],
    "role": "student"
   },
   {
    "name": "Jonathan",
    "clues": [
     { "k": "cols", "p": "Linwood", "d": 1 },
     { "k": "corner" }
    ],
    "role": "student"
   },
   {
    "name": "Linwood",
    "clues": [
     {
      "k": "or",
      "a": { "k": "beside", "t": "mat" },
      "b": { "k": "beside", "t": "plant" }
     }
    ],
    "role": "student"
   },
   {
    "name": "Mills",
    "clues": [
     {
      "k": "or",
      "a": { "k": "beside", "t": "easel" },
      "b": { "k": "room", "room": "B" }
     }
    ],
    "role": "professor"
   },
   {
    "name": "Otto",
    "clues": [
     { "k": "rows", "p": "Linwood", "d": 2 },
     { "k": "cols", "p": "Emmert", "d": -7 }
    ],
    "role": "student"
   },
   {
    "name": "Paul",
    "clues": [
     { "k": "north", "p": "Alexander" },
     { "k": "east", "p": "Doris" }
    ],
    "role": "student"
   }
  ],
  "victim": "Valencia",
  "counts": { "F": 0 },
  "only": { "F": "professor", "G": "staff" },
  "victimRole": "staff",
  "par": { "tier": 4, "score": 72 }
 },
 {
  "id": 99,
  "building": "Bridgeforth Stadium",
  "scene": "Field Level",
  "kind": "Stadium",
  "difficulty": "Expert",
  "story": "Senior Day. The marching band has spelled out JMU, and right in the middle of the M is Vaida.",
  "size": 12,
  "rooms": [
   { "id": "A", "name": "Football Field", "floor": "turf", "prep": "on the" },
   { "id": "B", "name": "Home Tunnel", "floor": "tile" },
   { "id": "C", "name": "Tailgate Lot", "floor": "path", "prep": "on the" },
   { "id": "D", "name": "Home Locker Room", "floor": "lilac" },
   { "id": "E", "name": "Training Room", "floor": "sky" },
   { "id": "F", "name": "Statue Plaza", "floor": "wood" },
   { "id": "G", "name": "Coaches' Office", "floor": "mint" },
   { "id": "H", "name": "Student Section", "floor": "concrete" },
   { "id": "I", "name": "Equipment Room", "floor": "rose" }
  ],
  "map": [
   "AAAAAAABCCCC",
   "AAAAAAABCCCC",
   "AAAAAAABCCCC",
   "AAAAAAABCCCC",
   "DDDEEEEBCCCC",
   "DDDEEEEBFFFF",
   "DDDEEEEBFFFF",
   "DDDEEEEBFFFF",
   "GGGHHHHBFFFF",
   "GGGHHHHBIIII",
   "GGGHHHHBIIII",
   "GGGHHHHBIIII"
  ],
  "floor": [
   1,
   2
  ],
  "empty": [],
  "objects": [
   { "t": "bench", "r": 2, "c": 7, "h": 2, "w": 1 },
   { "t": "plant", "r": 9, "c": 7, "h": 1, "w": 1 },
   { "t": "vending", "r": 11, "c": 7, "h": 1, "w": 1 },
   { "t": "cooler", "r": 6, "c": 7, "h": 1, "w": 1 },
   { "t": "lockers", "r": 5, "c": 2, "h": 2, "w": 1 },
   { "t": "bench", "r": 5, "c": 1, "h": 2, "w": 1 },
   { "t": "desk", "r": 9, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 8, "c": 2, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 10, "c": 2, "h": 1, "w": 1 },
   { "t": "plant", "r": 9, "c": 0, "h": 1, "w": 1 },
   { "t": "printer", "r": 8, "c": 0, "h": 1, "w": 1 },
   { "t": "carpet", "r": 9, "c": 1, "h": 2, "w": 1 },
   { "t": "crate", "r": 11, "c": 8, "h": 1, "w": 1 },
   { "t": "crate", "r": 9, "c": 11, "h": 1, "w": 1 },
   { "t": "bookshelf", "r": 9, "c": 8, "h": 1, "w": 1 },
   { "t": "chair", "r": 10, "c": 11, "h": 1, "w": 1 },
   { "t": "weights", "r": 5, "c": 6, "h": 2, "w": 1 },
   { "t": "treadmill", "r": 7, "c": 6, "h": 1, "w": 1 },
   { "t": "treadmill", "r": 5, "c": 3, "h": 1, "w": 1 },
   { "t": "mat", "r": 6, "c": 4, "h": 1, "w": 1 },
   { "t": "cooler", "r": 4, "c": 6, "h": 1, "w": 1 },
   { "t": "bleachers", "r": 11, "c": 3, "h": 1, "w": 2 },
   { "t": "bleachers", "r": 9, "c": 5, "h": 2, "w": 1 },
   { "t": "bleachers", "r": 9, "c": 3, "h": 2, "w": 1 },
   { "t": "cooler", "r": 8, "c": 4, "h": 1, "w": 1 },
   { "t": "bench", "r": 8, "c": 3, "h": 1, "w": 1 },
   { "t": "statue", "r": 5, "c": 11, "h": 1, "w": 1 },
   { "t": "bench", "r": 7, "c": 9, "h": 2, "w": 1 },
   { "t": "flowers", "r": 8, "c": 8, "h": 1, "w": 1 },
   { "t": "plant", "r": 7, "c": 11, "h": 1, "w": 1 },
   { "t": "grill", "r": 1, "c": 8, "h": 1, "w": 1 },
   { "t": "table", "r": 3, "c": 9, "h": 1, "w": 1 },
   { "t": "grill", "r": 4, "c": 9, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 10, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 8, "h": 1, "w": 1 },
   { "t": "cooler", "r": 1, "c": 11, "h": 1, "w": 1 },
   { "t": "goalpost", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "bench", "r": 0, "c": 1, "h": 1, "w": 2 },
   { "t": "cooler", "r": 3, "c": 3, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Agness",
    "clues": [
     { "k": "cols", "p": "Bernice", "d": 11 },
     { "k": "room", "room": "C" }
    ],
    "role": "student"
   },
   {
    "name": "Bernice",
    "clues": [
     { "k": "diag", "p": "Zane" }
    ],
    "role": "student"
   },
   {
    "name": "Clyde",
    "clues": [
     {
      "k": "or",
      "a": { "k": "on", "t": "mat" },
      "b": { "k": "beside", "t": "cooler" }
     },
     { "k": "rows", "p": "Bernice", "d": 3 }
    ],
    "role": "staff"
   },
   {
    "name": "Dorothy",
    "clues": [
     { "k": "alone" },
     { "k": "bare" }
    ],
    "role": "student"
   },
   {
    "name": "Edith",
    "clues": [
     {
      "k": "or",
      "a": { "k": "beside", "t": "bench" },
      "b": { "k": "room", "room": "F" }
     },
     { "k": "rows", "p": "Tyler", "d": -1 }
    ],
    "role": "student"
   },
   {
    "name": "George",
    "clues": [
     { "k": "beside", "t": "cooler" }
    ],
    "role": "student"
   },
   {
    "name": "John",
    "clues": [
     { "k": "alone" }
    ],
    "role": "professor"
   },
   {
    "name": "Russell",
    "clues": [
     { "k": "cols", "p": "Dorothy", "d": 6 }
    ],
    "role": "staff"
   },
   {
    "name": "Tyler",
    "clues": [
     { "k": "rows", "p": "Zane", "d": 5 }
    ],
    "role": "staff"
   },
   {
    "name": "Walter",
    "clues": [
     { "k": "beside", "t": "weights" }
    ],
    "role": "student"
   },
   {
    "name": "Zane",
    "clues": [
     { "k": "rows", "p": "George", "d": -3 }
    ],
    "role": "staff"
   }
  ],
  "victim": "Vaida",
  "counts": { "I": 1 },
  "only": { "D": "student", "G": "professor", "I": "staff" },
  "victimRole": "student",
  "par": { "tier": 5, "score": 75 }
 },
 {
  "id": 100,
  "building": "Bridgeforth Stadium",
  "scene": "Upper Level",
  "kind": "Stadium",
  "difficulty": "Expert",
  "story": "The hundredth case. The streamers are falling, the whole campus is watching, and one of three people is lying about Virginie.",
  "size": 12,
  "rooms": [
   { "id": "A", "name": "Observation Deck", "floor": "court", "prep": "on the" },
   { "id": "B", "name": "Concourse", "floor": "tile" },
   { "id": "C", "name": "Hall of Champions", "floor": "mint" },
   { "id": "D", "name": "Alumni Suite", "floor": "wood" },
   { "id": "E", "name": "Press Box", "floor": "sky" },
   { "id": "F", "name": "Upper Deck East", "floor": "concrete" },
   { "id": "G", "name": "Barbecue Stand", "floor": "rose", "prep": "at the" },
   { "id": "H", "name": "Club Lounge", "floor": "lilac" },
   { "id": "I", "name": "Upper Deck West", "floor": "path" }
  ],
  "map": [
   "AAAAAAABCCCC",
   "AAAAAAABCCCC",
   "DDDDEEEBCCCC",
   "DDDDEEEBCCCC",
   "DDDDEEEBFFFF",
   "DDDDEEEBFFFF",
   "DDDDEEEBFFFF",
   "DDDDEEEBFFFF",
   "GGGHHHHBIIII",
   "GGGHHHHBIIII",
   "GGGHHHHBIIII",
   "GGGHHHHBIIII"
  ],
  "floor": [
   2,
   2
  ],
  "empty": [],
  "objects": [
   { "t": "bench", "r": 1, "c": 7, "h": 2, "w": 1 },
   { "t": "plant", "r": 3, "c": 7, "h": 1, "w": 1 },
   { "t": "vending", "r": 7, "c": 7, "h": 1, "w": 1 },
   { "t": "cooler", "r": 6, "c": 7, "h": 1, "w": 1 },
   { "t": "counter", "r": 11, "c": 0, "h": 1, "w": 2 },
   { "t": "register", "r": 10, "c": 0, "h": 1, "w": 1 },
   { "t": "oven", "r": 10, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 2, "h": 1, "w": 1 },
   { "t": "table", "r": 1, "c": 0, "h": 1, "w": 1 },
   { "t": "chair", "r": 1, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 0, "c": 0, "h": 1, "w": 1 },
   { "t": "flowers", "r": 1, "c": 5, "h": 1, "w": 1 },
   { "t": "plant", "r": 0, "c": 5, "h": 1, "w": 1 },
   { "t": "bleachers", "r": 5, "c": 8, "h": 2, "w": 1 },
   { "t": "bleachers", "r": 7, "c": 9, "h": 1, "w": 2 },
   { "t": "bleachers", "r": 5, "c": 11, "h": 2, "w": 1 },
   { "t": "cooler", "r": 4, "c": 9, "h": 1, "w": 1 },
   { "t": "bench", "r": 7, "c": 8, "h": 1, "w": 1 },
   { "t": "bleachers", "r": 9, "c": 10, "h": 2, "w": 1 },
   { "t": "bleachers", "r": 10, "c": 8, "h": 2, "w": 1 },
   { "t": "bleachers", "r": 8, "c": 11, "h": 2, "w": 1 },
   { "t": "cooler", "r": 8, "c": 10, "h": 1, "w": 1 },
   { "t": "bench", "r": 10, "c": 9, "h": 1, "w": 1 },
   { "t": "sofa", "r": 8, "c": 5, "h": 1, "w": 2 },
   { "t": "carpet", "r": 9, "c": 4, "h": 1, "w": 2 },
   { "t": "sofa", "r": 10, "c": 3, "h": 2, "w": 1 },
   { "t": "table", "r": 8, "c": 4, "h": 1, "w": 1 },
   { "t": "plant", "r": 8, "c": 3, "h": 1, "w": 1 },
   { "t": "chair", "r": 9, "c": 6, "h": 1, "w": 1 },
   { "t": "tv", "r": 11, "c": 4, "h": 1, "w": 1 },
   { "t": "display", "r": 3, "c": 8, "h": 1, "w": 1 },
   { "t": "bench", "r": 1, "c": 9, "h": 1, "w": 2 },
   { "t": "display", "r": 3, "c": 10, "h": 1, "w": 1 },
   { "t": "sculpture", "r": 1, "c": 8, "h": 1, "w": 1 },
   { "t": "statue", "r": 0, "c": 11, "h": 1, "w": 1 },
   { "t": "workstation", "r": 4, "c": 6, "h": 1, "w": 1 },
   { "t": "printer", "r": 3, "c": 4, "h": 1, "w": 1 },
   { "t": "workstation", "r": 7, "c": 5, "h": 1, "w": 1 },
   { "t": "workstation", "r": 2, "c": 6, "h": 1, "w": 1 },
   { "t": "workstation", "r": 2, "c": 5, "h": 1, "w": 1 },
   { "t": "server", "r": 7, "c": 6, "h": 1, "w": 1 },
   { "t": "whiteboard", "r": 3, "c": 6, "h": 1, "w": 1 },
   { "t": "plant", "r": 7, "c": 4, "h": 1, "w": 1 },
   { "t": "table", "r": 3, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 2, "c": 1, "h": 1, "w": 1 },
   { "t": "table", "r": 5, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 6, "c": 1, "h": 1, "w": 1 },
   { "t": "chair", "r": 5, "c": 2, "h": 1, "w": 1 },
   { "t": "chair", "r": 3, "c": 0, "h": 1, "w": 1 },
   { "t": "piano", "r": 5, "c": 0, "h": 2, "w": 1 },
   { "t": "carpet", "r": 3, "c": 2, "h": 2, "w": 2 },
   { "t": "lectern", "r": 7, "c": 0, "h": 1, "w": 1 },
   { "t": "plant", "r": 2, "c": 2, "h": 1, "w": 1 }
  ],
  "people": [
   {
    "name": "Anthony",
    "clues": [
     { "k": "on", "t": "workstation" }
    ],
    "role": "staff"
   },
   {
    "name": "Dorothy",
    "clues": [
     { "k": "diag", "p": "Katherine" },
     { "k": "cols", "p": "Lois", "d": -5 }
    ],
    "role": "student"
   },
   {
    "name": "George",
    "clues": [
     { "k": "rows", "p": "Lois", "d": 9 }
    ],
    "role": "professor"
   },
   {
    "name": "Inez",
    "clues": [
     { "k": "room", "room": "E" }
    ],
    "role": "staff"
   },
   {
    "name": "Julian",
    "clues": [
     { "k": "cols", "p": "Inez", "d": 6 }
    ],
    "role": "professor"
   },
   {
    "name": "Katherine",
    "clues": [
     { "k": "room", "room": "D" }
    ],
    "role": "professor"
   },
   {
    "name": "Lois",
    "clues": [
     { "k": "rows", "p": "Anthony", "d": -4 }
    ],
    "role": "staff"
   },
   {
    "name": "Mills",
    "clues": [
     { "k": "beside", "t": "plant" }
    ],
    "role": "student"
   },
   {
    "name": "Otto",
    "clues": [
     {
      "k": "or",
      "a": { "k": "beside", "t": "bench" },
      "b": { "k": "room", "room": "F" }
     },
     { "k": "bare" }
    ],
    "role": "professor"
   },
   {
    "name": "Robert",
    "clues": [
     { "k": "on", "t": "bench" }
    ],
    "role": "professor"
   },
   {
    "name": "Walter",
    "clues": [
     {
      "k": "or",
      "a": { "k": "room", "room": "C" },
      "b": { "k": "beside", "t": "tv" }
     }
    ],
    "role": "professor"
   }
  ],
  "victim": "Virginie",
  "counts": { "A": 1 },
  "only": { "E": "staff" },
  "victimRole": "student",
  "liars": [
   "Inez",
   "Julian",
   "Katherine"
  ],
  "par": { "tier": 5, "score": 87 }
 }
];
if (typeof module !== 'undefined') module.exports = { LEVELS };
