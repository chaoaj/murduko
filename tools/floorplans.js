/*
 * floorplans.js - the hand-drawn part of every level.
 *
 * rooms    letter: [name, floor, how clues say it (default 'in the')].
 * map      one letter per square. Squares with the same letter are one area.
 * objects  "type row,column heightxwidth" (counting from 1; size defaults to 1x1).
 * floor    optional, [this floor, how many floors]. Rooms on floor 2 are 200s, and so on.
 * recipe   what kinds of clue build-levels.js may use and how hard to aim for.
 *
 * After editing, run:  node tools/build-levels.js   then   node tools/test-levels.js
 */
const MIX = {
  first:  { room: 5, on: 6, beside: 6, row: 2, col: 2 },
  easy:   { room: 4, on: 5, beside: 6, row: 1, col: 1, corner: 2, rows: 2, cols: 2 },
  medium: { room: 3, on: 7, beside: 10, corner: 3, rows: 3, cols: 3, alone: 2, same: 2, bare: 1, north: 1, south: 1, east: 1, west: 1 },
  hard:   { room: 2, on: 7, beside: 10, corner: 3, rows: 3, cols: 3, alone: 3, same: 3, notsame: 2, bare: 2, notbeside: 2, notroom: 1, north: 1, south: 1, east: 1, west: 1 }
};
// First Year, Spring introduces clues about where people were NOT.
MIX.spring = { room: 3, on: 7, beside: 9, corner: 3, rows: 2, cols: 2, alone: 1, same: 1, notbeside: 5, notroom: 4, notsame: 3 };
MIX.springHard = { ...MIX.hard, notbeside: 5, notroom: 4, notsame: 4 };
// recipe.sets: how many hiding places to try (default 9000). Raise it if nothing fits.
const NOT = ['notbeside', 'notroom', 'notsame']; // recipe.need: use at least one of these

const FLOORPLANS = [
  {
    id: 1, building: 'Shenandoah Hall', scene: 'Third Floor', kind: 'Residence hall', difficulty: 'Very easy',
    story: 'It is 2 a.m. in Shenandoah Hall. The laundry is done, the common room is quiet, and Vera has missed her study group.',
    rooms: { A: ['Room 301', 'wood', 'in'], B: ['Study Lounge', 'lilac'], C: ['Common Room', 'tile'], D: ['Room 302', 'mint', 'in'] },
    map: ['AABBB', 'AABBB', 'AACCC', 'DDCCC', 'DDCCC'],
    objects: 'bed 1,1 2x1; desk 1,2; dresser 4,1; bed 5,1 1x2; chair 1,3; table 1,4; chair 1,5; bookshelf 2,5; carpet 4,3 2x2; sofa 3,4 1x2; plant 5,5',
    suspects: ['Anthony', 'Dorothy', 'James', 'Samuel'], victim: 'Vera',
    recipe: { mix: MIX.first, tier: 2, score: [0, 5] }
  },
  {
    id: 2, building: 'King Hall', scene: 'Computer Science Wing', kind: 'Academic building', difficulty: 'Very easy',
    story: 'The night before the final project is due, every workstation in King Hall is busy. Victor never got to click Submit.',
    rooms: { A: ['Computer Lab', 'sky'], B: ['Classroom', 'wood'], C: ['Faculty Office', 'lilac'], D: ['Hallway', 'tile'] },
    map: ['AAABBB', 'AAABBB', 'AAABBB', 'DDDDDD', 'CCCDDD', 'CCCDDD'],
    objects: 'workstation 1,1 1x1; workstation 1,2 1x1; workstation 1,3 1x1; printer 2,1; workstation 3,2; plant 3,3; plant 1,4; desk 1,5; chair 2,5; chair 3,4; chair 3,6; plant 4,1; bench 4,4 1x1; vending 5,6; bookshelf 5,1; desk 6,2; chair 5,2; carpet 6,3',
    suspects: ['Charles', 'Dorothy', 'Julian', 'Linda', 'Zane'], victim: 'Victor',
    recipe: { mix: MIX.first, tier: 2, score: [2, 9] }
  },
  {
    id: 3, building: 'Carrier Library', scene: 'Main Floor', kind: 'Library', difficulty: 'Easy',
    story: 'A hush falls over Carrier Library, and then a much longer hush. Violet was found just before closing.',
    rooms: { A: ['Stacks', 'wood'], B: ['Reading Room', 'rose'], C: ['Study Room', 'mint'], D: ['Lobby', 'tile'] },
    map: ['AABBBB', 'AABBBB', 'AABBBB', 'AACCDD', 'AACCDD', 'DDDDDD'],
    objects: 'bookshelf 1,2 2x1; bookshelf 4,1 2x1; chair 3,1; table 2,4 1x2; chair 1,4; chair 3,5; sculpture 1,6; carpet 2,3 2x1; table 4,4; chair 5,4; workstation 4,5; workstation 4,6; sculpture 5,6; plant 6,1; carpet 6,3 1x2',
    suspects: ['Anthony', 'Edith', 'Julian', 'Martha', 'Ronald'], victim: 'Violet',
    recipe: { mix: MIX.easy, tier: 3, score: [5, 10] }
  },
  {
    id: 4, building: 'D-Hall', scene: 'Dinner Rush', kind: 'Dining hall', difficulty: 'Easy',
    story: 'Dinner at D-Hall is all you care to eat. Vince did not make it back for seconds.',
    rooms: { A: ['Dining Room', 'wood'], B: ['Serving Line', 'tile', 'at the'], C: ['Kitchen', 'sky'], D: ['Entrance', 'concrete', 'at the'] },
    map: ['AAAABB', 'AAAABB', 'AAAABB', 'AAAABB', 'CCCCDD', 'CCCCDD'],
    objects: 'chair 1,2; plant 1,4; table 2,2 1x2; chair 2,1; chair 3,3; plant 4,1; table 4,4; chair 4,3; counter 1,6 3x1; stove 5,1 1x2; fridge 5,4; table 6,3; turnstile 5,5; register 5,6; plant 6,6',
    suspects: ['George', 'Helen', 'James', 'Nellie', 'Walter'], victim: 'Vince',
    recipe: { mix: MIX.easy, tier: 3, score: [8, 18] }
  },
  {
    id: 5, building: 'UREC', scene: 'Closing Time', kind: 'Recreation center', difficulty: 'Easy',
    story: 'The last whistle has blown at UREC. Six people were still working out, and Vanessa was not working out at all.',
    rooms: { A: ['Weight Room', 'concrete'], B: ['Pool Deck', 'sky', 'on the'], C: ['Court', 'court', 'on the'], D: ['Locker Room', 'lilac'], E: ['Lobby', 'tile'] },
    map: ['AAABBBB', 'AAABBBB', 'AAABBBB', 'EEECCCC', 'EEECCCC', 'DDDCCCC', 'DDDCCCC'],
    objects: 'weights 1,1 1x2; bench 2,1; treadmill 2,3; treadmill 3,3; pool 1,5 2x2; bench 3,5 1x2; plant 3,7; turnstile 4,1; turnstile 5,1; plant 5,3; hoop 4,6; hoop 7,6; bleachers 5,4 2x1; lockers 6,1 2x1; bench 7,2 1x2',
    suspects: ['Alexander', 'Francis', 'Julian', 'Katherine', 'Otto', 'Tyler'], victim: 'Vanessa',
    recipe: { mix: MIX.easy, tier: 3, score: [12, 24] }
  },
  {
    id: 6, building: 'Planetarium at Miller Hall', scene: 'Star Show', kind: 'Academic building', difficulty: 'Medium',
    story: 'The lights go down in the planetarium and the stars come out. When the lights come up, Vivian does not.',
    rooms: { A: ['Star Theater', 'night'], B: ['Control Booth', 'rose'], C: ['Telescope Storage', 'concrete'], D: ['Lobby', 'tile'], E: ['Astronomy Lab', 'mint'] },
    map: ['AAAAABB', 'AAAAABB', 'AAAAABB', 'AAAAACC', 'DDDDDCC', 'DDDEEEE', 'DDDEEEE'],
    objects: 'seat 1,1 1x1; seat 1,2; seat 1,4; projector 2,3; seat 3,1; seat 3,2; seat 4,4; seat 4,5; desk 1,7; workstation 2,6; workstation 3,7; telescope 4,7; telescope 5,6; plant 5,1; carpet 5,3 1x2; bench 6,2; sculpture 7,1; labtable 6,5 1x2; workstation 7,7; chair 7,5; plant 7,4',
    suspects: ['Anthony', 'Clyde', 'Dorothy', 'Joanne', 'Russell', 'Tyler'], victim: 'Vivian',
    recipe: { mix: MIX.medium, tier: 3, score: [18, 32] }
  },
  {
    id: 7, building: 'The Union', scene: 'Late Night', kind: 'Student center', difficulty: 'Medium',
    story: 'The Union is open late, the campus store is having a sale, and somebody has broken more than the bank shot in the game room. Poor Vernon.',
    rooms: { A: ['Lounge', 'lilac'], B: ['Campus Store', 'wood'], C: ['Meeting Room', 'rose'], D: ['Atrium', 'tile'], E: ['Game Room', 'mint'] },
    map: ['AAAABBB', 'AAAABBB', 'AAAABBB', 'DDDDCCC', 'DDDDCCC', 'DDDDEEE', 'DDDDEEE'],
    objects: 'sofa 1,1 1x2; plant 1,4; carpet 2,2 2x2; chair 3,4; bookshelf 1,5; bookshelf 1,7 2x1; register 3,6; table 4,6; chair 4,5; chair 5,6; plant 5,7; sculpture 5,2; bench 4,3 1x2; plant 7,1; chair 7,3; table 7,4; arcade 6,7; pooltable 7,6 1x2; chair 6,5',
    suspects: ['Edith', 'James', 'Linwood', 'Margaret', 'Paul', 'Sheary'], victim: 'Vernon',
    recipe: { mix: MIX.medium, tier: 4, score: [26, 42] }
  },
  {
    id: 8, building: 'Edith J. Carrier Arboretum', scene: 'Garden Party', kind: 'Outdoors', difficulty: 'Medium',
    story: 'Spring at the arboretum: the pond is still, the trilliums are up, and Valerie has been found among the greenery.',
    rooms: { A: ['Pond Garden', 'mint'], B: ['Oak Forest', 'grass'], C: ['Picnic Lawn', 'path', 'on the'], D: ['Education Center', 'wood'], E: ['Wildflower Trail', 'rose', 'on the'] },
    map: ['AAAABBBB', 'AAAABBBB', 'AAAABBBB', 'EEEEEBBB', 'EEEEECCC', 'DDDEECCC', 'DDDEECCC', 'DDDEECCC'],
    objects: 'flowers 1,1; pond 1,2 2x2; bench 2,4; bridge 3,2 1x2; tree 1,6; bench 1,8; tree 2,8; flowers 3,5; tree 3,6; tree 4,7; flowers 4,2 1x2; bench 5,1; tree 5,4; bridge 6,4 1x1; flowers 8,5; bench 5,7; table 6,7; bench 7,7; tree 8,8; flowers 6,6; bookshelf 6,1; plant 6,3; chair 7,2; desk 7,3; carpet 8,1 1x2',
    suspects: ['Agness', 'Doris', 'Edith', 'George', 'Julian', 'Ronald', 'Wallace'], victim: 'Valerie',
    recipe: { mix: MIX.medium, tier: 4, minTier: 4, score: [34, 55] }
  },
  {
    id: 9, building: 'Forbes Center for the Performing Arts', scene: 'Dress Rehearsal', kind: 'Theater', difficulty: 'Hard',
    story: 'Dress rehearsal at the Forbes Center was running perfectly until Vaughn missed his cue. Vaughn never misses a cue.',
    rooms: { A: ['Main Stage', 'wood', 'on the'], B: ['Audience', 'rose'], C: ['Backstage', 'concrete'], D: ['Lobby', 'tile'], E: ['Rehearsal Room', 'sky'], F: ['Costume Shop', 'lilac'] },
    map: ['CCAAAAEE', 'CCAAAAEE', 'CCAAAAEE', 'CCBBBBEE', 'BBBBBBDD', 'BBBBBBDD', 'FFFDDDDD', 'FFFDDDDD'],
    objects: 'piano 1,3 1x2; spotlight 1,6; carpet 2,4 2x2; spotlight 1,1; chair 2,2; costumes 4,1; seat 4,4; seat 4,5; seat 5,2; seat 5,3; seat 5,5; seat 6,1; seat 6,4; piano 1,8; chair 2,8; carpet 3,7; plant 4,7; bench 5,8; register 6,7; sculpture 7,5; carpet 7,7 1x2; plant 8,8; bench 8,4; costumes 7,1; table 8,3; chair 8,2',
    suspects: ['Bruce', 'Dorothy', 'Helen', 'James', 'Lois', 'Nellie', 'Walter'], victim: 'Vaughn',
    recipe: { mix: MIX.hard, tier: 4, minTier: 4, score: [44, 72] }
  },
  {
    id: 10, building: 'Bridgeforth Stadium', scene: 'Game Day', kind: 'Stadium', difficulty: 'Hard',
    story: 'The streamers are flying at Bridgeforth Stadium, but Virgil will not be singing the fight song. The crowd saw nothing. The press box was empty.',
    rooms: { A: ['Field', 'turf', 'on the'], B: ['North Stands', 'concrete'], C: ['Concessions', 'court'], D: ['Main Gate', 'tile', 'at the'], E: ['Locker Room', 'lilac'], F: ['Press Box', 'sky'], G: ['Statue Plaza', 'path'] },
    map: ['FFFBBBBBB', 'FFFBBBBBB', 'AAAAAAACC', 'AAAAAAACC', 'AAAAAAACC', 'AAAAAAADD', 'EEEEGGGDD', 'EEEEGGGDD', 'EEEEGGGDD'],
    empty: ['F'],
    objects: 'workstation 1,1; workstation 1,2; desk 2,3; bleachers 1,5 1x4; bench 2,6; cooler 2,8; goalpost 4,1; goalpost 4,7; bench 6,3 1x2; cooler 6,5; counter 3,9 2x1; table 5,8; turnstile 7,9; turnstile 8,9; turnstile 9,9; plant 6,8; plant 9,8; lockers 7,1 2x1; bench 8,3; lockers 7,4; carpet 9,2 1x2; plant 7,5; statue 8,6; bench 9,6; flowers 9,7',
    suspects: ['Anthony', 'Conrad', 'Dorothy', 'Emmert', 'James', 'Mills', 'Robert', 'Zane'], victim: 'Virgil',
    recipe: { mix: MIX.hard, tier: 5, minTier: 4, score: [58, 100] }
  },
  // ------------------------------------------------ First Year, Spring: floor by floor
  {
    id: 11, building: 'King Hall', scene: 'First Floor', floor: [1, 3], kind: 'Academic building', difficulty: 'Easy',
    story: 'An 8 a.m. lecture in 136, and half the class is asleep. Verna is not asleep.',
    rooms: { A: ['Room 136', 'wood', 'in'], B: ['Room 140', 'lilac', 'in'], C: ['Room 148', 'mint', 'in'], D: ['Hallway', 'tile'] },
    map: ['AAAABB', 'AAAABB', 'AAAADD', 'DDDDDD', 'CCCDDD', 'CCCDDD'],
    objects: 'lectern 1,2; whiteboard 1,3; chair 2,1; chair 2,3; chair 3,2; chair 3,4; desk 1,5; workstation 1,6; plant 2,6; whiteboard 5,1; chair 5,3; chair 6,1; desk 6,2; bench 4,2 1x2; plant 4,6; vending 6,6',
    suspects: ['Althea', 'Charles', 'Henry', 'Inez', 'Pearl'], victim: 'Verna',
    recipe: { mix: MIX.spring, tier: 3, score: [5, 11], need: NOT }
  },
  {
    id: 12, building: 'King Hall', scene: 'Second Floor', floor: [2, 3], kind: 'Academic building', difficulty: 'Easy',
    story: 'TA hours are running late in 248. The line is long, the code will not compile, and Vito will not be needing help after all.',
    rooms: { A: ['Room 248', 'sky', 'in'], B: ['Room 250', 'mint', 'in'], C: ['Room 236', 'wood', 'in'], D: ['Room 246', 'lilac', 'in'], E: ['Hallway', 'tile'] },
    map: ['AAAABBB', 'AAAABBB', 'AAAABBB', 'EEEEEEE', 'CCCEDDD', 'CCCEDDD', 'CCCEDDD'],
    objects: 'workstation 1,1; workstation 1,2; workstation 1,4; workstation 3,1; workstation 3,2; whiteboard 1,3; printer 3,4; workstation 1,6; workstation 1,7; lectern 2,5; server 3,7; whiteboard 5,2; plant 5,3; chair 6,1; chair 6,3; desk 7,2; desk 5,6; chair 5,7; carpet 6,5 1x2; bookshelf 7,7; plant 7,5; bench 4,3 1x2; plant 4,1; vending 4,7',
    suspects: ['Bernice', 'Dorothy', 'Francis', 'John', 'Linwood', 'Zane'], victim: 'Vito',
    recipe: { mix: MIX.spring, tier: 3, score: [9, 16], need: NOT }
  },
  {
    id: 13, building: 'King Hall', scene: 'Third Floor', floor: [3, 3], kind: 'Academic building', difficulty: 'Easy',
    story: 'All 32 machines in 336 are updating at once. In the dark between reboots, somebody finds Vicky.',
    rooms: { A: ['Room 336', 'sky', 'in'], B: ['Room 343', 'mint', 'in'], C: ['Room 348', 'wood', 'in'], D: ['Room 337', 'rose', 'in'], E: ['Hallway', 'tile'] },
    map: ['AAAEBBB', 'AAAEBBB', 'AAAEBBB', 'EEEEBBB', 'CCCEEEE', 'CCCEDDD', 'CCCEDDD'],
    objects: 'workstation 1,1; workstation 1,2; workstation 1,3; workstation 3,1; workstation 3,2; server 2,3; labtable 1,5 1x2; plant 1,7; chair 2,6; labtable 3,6 1x2; workstation 4,7; whiteboard 5,1; lectern 5,2; chair 6,1; desk 6,3; chair 7,2; chair 7,3; desk 6,5; chair 6,6; bookshelf 7,7; sofa 5,5 1x2; plant 5,7; vending 4,1',
    suspects: ['Anthony', 'Julian', 'Katherine', 'Mills', 'Samuel', 'Tyler'], victim: 'Vicky',
    recipe: { mix: MIX.spring, tier: 3, score: [13, 22], need: NOT }
  },
  {
    id: 14, building: 'Hillside Hall', scene: 'First Floor', floor: [1, 3], kind: 'Residence hall', difficulty: 'Easy',
    story: 'Move-in day at Hillside. Boxes in the lobby, somebody else\'s laundry in the washer, and Velma in no shape to unpack.',
    rooms: { A: ['Lobby', 'tile'], B: ['Lounge', 'lilac'], C: ['Room 136', 'wood', 'in'], D: ['Laundry Room', 'sky'], E: ['Kitchen', 'court'], F: ['Room 138', 'mint', 'in'] },
    map: ['CCBBBFF', 'CCBBBFF', 'CCBBBFF', 'AAAAAAA', 'DDDAEEE', 'DDDAEEE', 'DDDAEEE'],
    objects: 'bed 1,1 2x1; wardrobe 1,2; chair 3,1; desk 3,2; sofa 1,3 1x2; plant 1,5; table 2,4; carpet 3,3 1x2; desk 1,6; bed 1,7 2x1; wardrobe 3,7; vending 4,1; bench 4,2 1x2; plant 4,7; washer 5,1; washer 5,2; chair 7,1; table 7,2; washer 7,3; stove 5,5; fridge 5,6; chair 6,7; table 7,6; chair 7,5',
    suspects: ['Agness', 'Conrad', 'Edith', 'Helen', 'Raus', 'Wallace'], victim: 'Velma',
    recipe: { mix: MIX.spring, tier: 3, score: [16, 26], need: NOT }
  },
  {
    id: 15, building: 'Hillside Hall', scene: 'Second Floor', floor: [2, 3], kind: 'Residence hall', difficulty: 'Medium',
    story: 'Quiet hours began at midnight. On the second floor, Vinny is taking them very seriously.',
    rooms: { A: ['Room 248', 'wood', 'in'], B: ['Room 250', 'rose', 'in'], C: ['Room 252', 'mint', 'in'], D: ['Hallway', 'tile'], E: ['Room 237', 'sky', 'in'], F: ['Study Room', 'lilac'] },
    map: ['AAABBCCC', 'AAABBCCC', 'AAABBCCC', 'DDDDDDDD', 'EEEDFFFF', 'EEEDFFFF', 'EEEDFFFF', 'EEEDFFFF'],
    objects: 'bed 1,1 2x1; desk 1,2; bed 1,3 2x1; wardrobe 3,1; chair 3,2; desk 1,4; chair 2,4; bed 1,5 2x1; wardrobe 3,5; desk 1,7; bed 1,8 2x1; bed 3,6 1x2; dresser 3,8; plant 4,1; bench 4,4; cooler 4,8; bed 5,1 2x1; desk 5,3; chair 6,3; carpet 7,2; bed 8,1 1x2; wardrobe 8,3; chair 5,6; bookshelf 5,8; chair 6,5; table 6,6 1x2; chair 7,7; plant 8,5; sofa 8,6 1x2; whiteboard 8,8',
    suspects: ['Bruce', 'Dorothy', 'George', 'James', 'Lois', 'Otto', 'Pearl'], victim: 'Vinny',
    recipe: { mix: MIX.springHard, tier: 4, score: [22, 34], need: NOT }
  },
  {
    id: 16, building: 'Hillside Hall', scene: 'Third Floor', floor: [3, 3], kind: 'Residence hall', difficulty: 'Medium',
    story: 'The fire alarm has cleared the third floor of Hillside twice tonight. Virginia only made it out once.',
    rooms: { A: ['Room 336', 'wood', 'in'], B: ['Room 334', 'mint', 'in'], C: ['Room 338', 'rose', 'in'], D: ['Hallway', 'tile'], E: ['Room 333', 'lilac', 'in'], F: ['Room 335', 'sky', 'in'], G: ['Room 337', 'court', 'in'] },
    map: ['BBBAAACC', 'BBBAAACC', 'BBBAAACC', 'DDDAAACC', 'DDDDDDDD', 'EEEFFGGG', 'EEEFFGGG', 'EEEFFGGG'],
    objects: 'bed 1,4 2x1; desk 1,5; bed 1,6 2x1; chair 3,5; dresser 4,6; bed 1,1 2x1; desk 1,2; chair 2,2; plant 1,3; wardrobe 3,1; wardrobe 1,7; bed 1,8 2x1; desk 3,8; carpet 4,7 1x2; vending 4,1; bench 5,2; cooler 5,5; plant 5,8; desk 6,1; bed 6,2 1x2; bed 7,1 2x1; wardrobe 8,3; desk 6,4; chair 7,4; bed 7,5 2x1; bed 6,6 2x1; desk 6,8; carpet 7,7; dresser 8,6; bed 8,7 1x2',
    suspects: ['Alexander', 'Emmert', 'Inez', 'Jonathan', 'Nellie', 'Ronald', 'Walter'], victim: 'Virginia',
    recipe: { mix: MIX.springHard, tier: 4, minTier: 4, score: [29, 42], need: NOT, sets: 45000 }
  },
  {
    id: 17, building: 'E-Hall Dining', scene: 'First Floor', floor: [1, 2], kind: 'Dining hall', difficulty: 'Medium',
    story: 'Pizza night at E-Hall. The oven is hot, the rotunda is packed, and Val has gone cold.',
    rooms: { A: ['Main Dining Room', 'wood'], B: ['Rotunda', 'tile'], C: ['Kitchen', 'sky'], D: ['Pizza Station', 'rose', 'at the'], E: ['Dessert Bar', 'lilac', 'at the'] },
    map: ['CCCCDDDD', 'CCCCDDDD', 'CCCCDDDD', 'AAAAAAEE', 'AAAAAAEE', 'AAAAAAEE', 'AAABBBBB', 'AAABBBBB'],
    objects: 'stove 1,1 1x2; fridge 1,4; table 3,2; oven 1,6; oven 1,7; chair 2,8; counter 3,5 1x2; plant 3,8; chair 4,2; chair 5,1; table 5,2 1x2; chair 5,4; chair 6,5; table 6,6; table 7,2; chair 7,1; plant 8,1; icecream 4,8; chair 5,7; counter 6,8; turnstile 7,5; register 7,6; plant 7,8; sculpture 8,7; bench 8,8',
    suspects: ['Althea', 'Clyde', 'Francis', 'Helen', 'Joanne', 'Martha', 'Tyler'], victim: 'Val',
    recipe: { mix: MIX.springHard, tier: 4, minTier: 4, score: [32, 46], need: NOT }
  },
  {
    id: 18, building: 'E-Hall Dining', scene: 'Second Floor', floor: [2, 2], kind: 'Dining hall', difficulty: 'Medium',
    story: 'Upstairs at E-Hall, the donors are at dinner and the fireplace is lit. Vesper stepped out for some air and did not step back in.',
    rooms: { A: ['Executive Dining Room', 'wood'], B: ['Pantry', 'sky'], C: ['Upper Lobby', 'lilac'], D: ['Balcony', 'path', 'on the'], E: ['Rotunda Overlook', 'tile', 'at the'] },
    map: ['DDDDDDDD', 'DDDDDDDD', 'AAAAACCC', 'AAAAACCC', 'AAAAACCC', 'AAAAAEEE', 'BBBBBEEE', 'BBBBBEEE'],
    objects: 'flowers 1,1; bench 1,3 1x2; plant 1,8; chair 2,5; table 2,6; chair 2,7; fireplace 3,3; plant 3,5; chair 4,2; chair 4,4; chair 5,1; table 5,2 1x3; chair 6,3; sofa 3,7 1x2; carpet 4,6 2x2; sculpture 5,8; bench 6,7; statue 7,8; plant 8,6; sofa 8,7 1x2; fridge 7,1; stove 7,3; counter 8,2 1x2; table 7,4; chair 8,5',
    suspects: ['Bernice', 'Edith', 'Henry', 'Julian', 'Margaret', 'Russell', 'Zane'], victim: 'Vesper',
    recipe: { mix: MIX.springHard, tier: 4, minTier: 4, score: [38, 54], need: NOT }
  },
  {
    id: 19, building: 'Festival Conference Center', scene: 'Lower Level', floor: [1, 2], kind: 'Conference center', difficulty: 'Hard',
    story: 'A museum opening, two meetings, and a pool tournament, all on the lower level of Festival. Victoria was on every guest list.',
    rooms: { A: ['Highlands Room', 'wood'], B: ['Lisanby Museum', 'rose'], C: ['Room 1021', 'mint', 'in'], D: ['Lower Drum', 'tile'], E: ['Room 1001', 'sky', 'in'], F: ['Cave', 'concrete'], G: ['Room 1113', 'court', 'in'] },
    map: ['AAAABBBBB', 'AAAABBBBB', 'AAAABBBBB', 'AAAADDDCC', 'DDDDDDDCC', 'DDDDDDDCC', 'FFFFEEEGG', 'FFFFEEEGG', 'FFFFEEEGG'],
    objects: 'lectern 1,2; chair 2,4; chair 3,1; table 3,2; chair 3,3; chair 4,2; display 1,6; display 1,8; bench 2,7; statue 2,9; sculpture 3,5; display 3,7; whiteboard 4,8; chair 4,9; table 5,9; chair 6,9; plant 4,5; cooler 5,1; carpet 5,3 2x1; sofa 5,5 1x2; bench 6,2; table 6,5; plant 6,7; chair 7,6; chair 8,5; table 8,6; chair 8,7; whiteboard 9,5; arcade 7,1; chair 7,4; pooltable 8,2 1x2; sofa 9,1 1x2; arcade 9,4; stove 7,9; table 8,8; chair 9,8; fridge 9,9',
    suspects: ['Anthony', 'Charles', 'Dorothy', 'Inez', 'John', 'Linda', 'Otto', 'Wallace'], victim: 'Victoria',
    recipe: { mix: MIX.springHard, tier: 5, minTier: 4, score: [46, 68], need: NOT }
  },
  {
    id: 20, building: 'Festival Conference Center', scene: 'Upper Level', floor: [2, 2], kind: 'Conference center', difficulty: 'Hard',
    story: 'The banquet in the Grand Ballroom had three courses, two speeches, and one body. Vic had been about to give the third speech.',
    rooms: { A: ['Grand Ballroom', 'wood'], B: ['Food Court', 'court'], C: ['Room 2012', 'mint', 'in'], D: ['Upper Drum', 'tile'], E: ['Board Room', 'rose'], F: ['Catering Kitchen', 'sky'], G: ['Room 2001', 'lilac', 'in'] },
    map: ['AAAAAABBB', 'AAAAAABBB', 'AAAAAABBB', 'AAAAAABBB', 'DDDDDDDDD', 'FFFDDCCCC', 'FFFDDCCCC', 'FFFEEEGGG', 'FFFEEEGGG'],
    objects: 'piano 1,1 1x2; lectern 1,4; spotlight 1,6; carpet 2,3 2x2; chair 2,6; chair 3,1; table 4,1; chair 4,5; table 4,6; counter 1,8 1x2; register 2,7; chair 3,8; table 3,9; vending 4,7; chair 4,9; sofa 5,1 1x2; plant 5,4; bench 5,7 1x2; cooler 5,9; sculpture 6,5; chair 6,7; whiteboard 6,9; chair 7,6; table 7,7; chair 7,8; stove 6,1; fridge 6,3; table 8,2; counter 8,1; chair 9,3; chair 8,4; table 8,5; chair 9,5; bookshelf 9,6; desk 8,8; workstation 8,9; chair 9,7; plant 9,9',
    suspects: ['Bruce', 'Conrad', 'Emmert', 'George', 'James', 'Katherine', 'Nellie', 'Samuel'], victim: 'Vic',
    recipe: { mix: MIX.springHard, tier: 5, minTier: 4, score: [53, 90], need: NOT, sets: 45000 }
  }
];
module.exports = { FLOORPLANS };
