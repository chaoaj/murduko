/*
 * scenes.js - what is on every floor of levels 21 to 100.
 *
 * Each level is five lines:
 *   building | kind of place
 *   floor name | this floor / how many floors
 *   the story ({V} becomes the victim's name)
 *   rooms, as Name~type, separated by semicolons
 *   (blank line)
 * In front of a name: "=" says "in Room 248", "@" says "on the Balcony",
 * "&" says "at the Front Desk". No sign means "in the Lounge".
 * After a type: "*staff", "*professor", or "*student" means only they may be there.
 * Room types and their furniture are in draw-floorplans.js.
 *
 * Floors and many rooms and numbers follow what JMU publishes: the registrar's
 * classroom list, building directories, and library floor guides (checked December
 * 2026). Where JMU publishes no number, the room is numbered for its floor.
 */
const TEXT = `
Shenandoah Hall | Residence hall
First Floor | 1/3
The front desk has run out of guest passes, and {V} has run out of luck.
Lobby~lobby; Multipurpose Room~lounge; =Room 136~bedroom; Laundry Room~laundry; Community Kitchen~kitchen

Shenandoah Hall | Residence hall
Second Floor | 2/3
Quiet hours on the second floor. {V} is the quietest of all.
=Room 248~bedroom; =Room 246~bedroom; Study Lounge~study; Hallway~hall; =Room 250~bedroom

Student Success Center | Student center
First Floor | 1/3
Midterms have packed the learning centers. {V} came in for help with an essay and never got to the conclusion.
Writing Center~study; Science and Math Learning Center~lecture; Pharmacy~store; Atrium~lobby; =Room 1075~boardroom; Hallway~hall

Student Success Center | Student center
Second Floor | 2/3
Bistro 1908 is out of soup, Card Services has a line, and {V} is out cold.
=Bistro 1908~dining; &Card Services~frontdesk; Peer Educator Room~lounge; Orientation Office~office; Atrium Overlook~plaza; Bistro Kitchen~kitchen

Student Success Center | Student center
Third Floor | 3/3
The career fair is tomorrow. {V} had a perfect resume and a terrible evening.
Career Center~office; =Room 3240~lecture; Dean of Students Office~office; Waiting Area~lounge; Hallway~hall; Interview Room~boardroom

Godwin Hall Gym | Recreation center
First Floor | 1/3
Practice ran late on the ground floor of Godwin. {V} was supposed to lock up.
Gymnastics Room~dance; Combatives Room~dance; Practice Court~court; Locker Room~locker; Training Room~weights; Hallway~hall

Godwin Hall Gym | Recreation center
Second Floor | 2/3
It is match point in Sinclair Gym, and the crowd is on its feet. {V} is not.
=Sinclair Gym~gym; =Savage Natatorium~pool; =Room 208~lecture; Trophy Hall~gallery; Ticket Lobby~concourse; Coaches' Office~office

Godwin Hall Gym | Recreation center
Third Floor | 3/3
Dance recital tonight on the third floor. {V} knew every step except the last one.
Dance Studio~dance; =Room 337~lecture; =Room 342~complab; =Room 353~lab; Hallway~hall; Dressing Room~backstage

Mr Chips Convenience Store | Store
Midnight Snack Run | 1/1
It is five minutes to closing at Mr Chips. {V} only came in for a slushie.
Snack Aisle~store; Checkout~checkout; Hot Food Counter~serving; Stock Room~storage; Frozen Aisle~store; Front Patio~patio

The Quad | Outdoors
Kite Day | 1/1
A bright, breezy afternoon, a sky full of kites, and {V} flat on the grass.
@South Lawn~lawn; @North Lawn~lawn; @Wilson Steps~plaza; Kissing Rock Garden~garden; Bluestone Courtyard~plaza; Oak Grove~woods; @Alumnae Terrace~patio

Rose Library | Library
First Floor | 1/3
The 24/7 space never closes. For {V}, everything just did.
Makery~makery; 24/7 Space~study; Starbucks Cafe~cafe; Anatomy Room~lab; &Library Desk~frontdesk; Entrance Hall~lobby

Rose Library | Library
Second Floor | 2/3
Every group study room is reserved until midnight, and one of them is now a crime scene. {V} had the four o'clock slot.
Quiet Stacks~stacks; =Room 2300~study; =Room 2302~study; Reading Lounge~reading; Computer Commons~complab; Hallway~hall

Rose Library | Library
Third Floor | 3/3
The Flex Space has the best view on East Campus. It was the last thing {V} saw.
Flex Space~reading; Science Stacks~stacks; =Room 3310~study; =Room 3312~study; Hallway~hall; Window Nook~lounge

Hanson Hall | Residence hall
First Floor | 1/3
Somebody pulled the fire alarm at Hanson. {V} was the only one who did not leave.
=Suite 101~suite; =Suite 103~suite; TV Lounge~games; Laundry Room~laundry; Entry Hall~hall; Vending Nook~concourse; Hall Office~office

Hanson Hall | Residence hall
Second Floor | 2/3
Six roommates, one living room, and a very long argument about dishes. {V} lost.
=Room 201~bedroom; =Room 203~bedroom; =Room 205~bedroom; Living Room~lounge; Study Nook~study; Hallway~hall; =Room 207~bedroom

Hanson Hall | Residence hall
Third Floor | 3/3
The third floor talent show had a magician, a tuba, and a disappearing act by {V} that nobody can explain.
=Room 301~bedroom; =Room 303~bedroom; =Room 305~bedroom; Common Room~stage; Kitchenette~kitchen; Hallway~hall; =Room 307~bedroom

Dukes Dining | Dining hall
First Floor | 1/2
Breakfast for dinner has filled every table at Dukes Dining. {V} asked for eggs over easy and got something harder.
Main Dining Area~dining; &Pizza Counter~serving; &Noodle Counter~serving; Kitchen~kitchen; Entrance Hall~concourse; @Front Patio~patio; Walk-In Pantry~storage

Dukes Dining | Dining hall
Second Floor | 2/2
Upstairs is where people go to eat in peace. {V} found all the peace there is.
Upstairs Dining Room~dining; Booth Corner~cafe; @Roof Deck~patio; Private Dining Room~boardroom; Dish Room~kitchen; Stair Landing~plaza; Study Tables~study

Alumnae Hall | Historic hall
First Floor | 1/2
Homecoming brunch in Alumnae Hall, with silver trays, old friends, and older grudges. {V} had one of each.
Reception Room~ballroom; Front Parlor~lounge; Dining Room~dining; Portrait Gallery~gallery; Pantry~kitchen; Entry Hall~hall; @East Porch~patio

Alumnae Hall | Historic hall
Second Floor | 2/2
The offices upstairs have been locked since five. That did not help {V}.
=Room 201~office; =Room 203~office; =Room 205~boardroom; Archive Closet~storage; Hallway~hall; Sitting Room~lounge; =Room 207~office

Apartments on Grace | Apartments
First Floor | 1/3
The lease says no parties. The party says otherwise. {V} says nothing at all.
Lobby~lobby; Mail Room~storage*staff; Game Room~games; Fitness Room~weights; Management Office~office*staff; Hallway~hall

Apartments on Grace | Apartments
Second Floor | 2/3
Somebody has burned the popcorn again. By the time the smoke clears, {V} is on the floor.
=Apartment 210~suite; =Apartment 212~suite; =Kitchen 210~kitchen; =Kitchen 212~kitchen; Study Room~study; Hallway~hall; Supply Closet~storage*staff

Apartments on Grace | Apartments
Third Floor | 3/3
Laundry day on the third floor. {V} left the dryer running and never came back for the towels.
=Apartment 310~suite; =Apartment 312~suite; =Apartment 314~suite; Laundry Room~laundry; Sky Lounge~lounge; Hallway~hall; Boiler Room~storage*staff

Zane Showker Hall | Academic building
First Floor | 1/3
The final round of the case competition is under way. {V} had the winning slide deck.
=Room 1103~lecture; =Room 1105~lecture; =Room 1121~lecture; Judges' Room~boardroom*professor; Atrium~lobby; Hallway~hall; Copy Room~storage*staff

Zane Showker Hall | Academic building
Second Floor | 2/3
Office hours end at five. So, it turns out, did {V}.
=Room 2105~lecture; =Room 2120~complab; =Room 2121~complab; =Room 2129~office*professor; Student Lounge~lounge; Hallway~hall; =Room 2101~boardroom*professor

Zane Showker Hall | Academic building
Third Floor | 3/3
The faculty vote was supposed to be a secret. {V} counted the ballots.
=Room 3143~boardroom*professor; =Room 3105~lecture; =Room 3110~office*professor; =Room 3112~office*professor; Trading Room~complab; Hallway~hall; Kitchenette~kitchen; Student Workroom~study

Greek Row | Chapter house
First Floor | 1/2
Philanthropy week kicks off with a spaghetti dinner. {V} brought the garlic bread and an enemy.
Living Room~lounge; Dining Room~dining; Kitchen~kitchen*staff; Front Porch~patio; Game Room~games; Entry Hall~hall; Trophy Room~gallery; House Office~office*staff

Greek Row | Chapter house
Second Floor | 2/2
Formal is in an hour, and everyone upstairs is fighting for the mirror. {V} is already dressed for the occasion.
=Room 201~bedroom; =Room 203~bedroom; =Room 205~bedroom; Chapter Room~boardroom*student; Upstairs Lounge~lounge; Hallway~hall; Adviser's Office~office*professor; =Room 207~bedroom

E-Hall Dining | Dining hall
First Floor | 1/2
Taco Tuesday at E-Hall. {V} asked who was hungry, and somebody was hungry for revenge.
Main Dining Room~dining; &Taco Bar~serving; Kitchen~kitchen*staff; Walk-In Freezer~storage*staff; Rotunda~lobby; &Dessert Bar~serving; Side Dining Room~cafe; Loading Dock~concourse*staff

E-Hall Dining | Dining hall
Second Floor | 2/2
The provost's dinner has seven courses. {V} made it to the fourth.
Executive Dining Room~dining; Hearth Room~reading; Pantry~kitchen*staff; Upper Lobby~lobby; @Balcony~patio; Faculty Parlor~lounge*professor; Coat Room~storage; Rotunda Overlook~plaza

Holland Yates Hall Admissions | Administration
First Floor | 1/3
The 10 o'clock campus tour has gone in with 20 guests and come out with 19. {V} was wearing the name tag.
Welcome Center~lobby; Tour Theater~theater; &Front Desk~frontdesk; Gift Shop~store; Hallway~hall; =Room 1053~lab; Family Lounge~lounge

Holland Yates Hall Admissions | Administration
Second Floor | 2/3
The Center for Global Engagement is hosting a farewell party. It has turned out to be {V}'s.
Global Engagement Center~office; Passport Office~frontdesk; Language Lab~complab; Conference Room~boardroom; Hallway~hall; Map Gallery~gallery; Tea Room~cafe

Holland Yates Hall Admissions | Administration
Third Floor | 3/3
Decision day in Admissions. Thirty thousand letters, one paper cutter, and {V}.
Admissions Office~office; Reading Committee Room~boardroom; File Room~storage; Mail Room~storage; Hallway~hall; Counselors' Office~office; Break Room~kitchen

Carrier Library | Library
First Floor | 1/3
The new wing smells of fresh paint and coffee. {V} was browsing the Patrons' Bookshelf when the lights flickered.
Jones Wing Lobby~lobby; Starbucks Cafe~cafe; 24-Hour Study Space~study; Patrons' Bookshelf~stacks; Microform Room~complab; Hallway~hall; &Help Desk~frontdesk; Vending Area~concourse

Carrier Library | Library
Second Floor | 2/3
The Makery is printing in three dimensions, the Book Lab is gluing spines, and {V} has come unglued.
Makery~makery; Book Lab~studio; Audio Studio~backstage; Futures Classroom~lecture; Hallway~hall; Language Stacks~stacks; Video Studio~theater; Quiet Pods~study

Carrier Library | Library
Third Floor | 3/3
You could hear a pin drop in the Grand Reading Room. Instead, everyone heard {V}.
Grand Reading Room~reading; Relaxation Room~lounge; Literature Stacks~stacks; =Room 301~study; =Room 303~study; Hallway~hall; Rare Books~gallery; =Room 305~boardroom

Convocation Center | Arena
Arena Level | 1/2
Sound check for tonight's concert. The bass drops, and so does {V}.
Concert Floor~gym; Main Stage~stage; Green Room~lounge; Visitors' Locker Room~locker; Loading Dock~concourse; Control Room~complab; South Bleachers~stands; Equipment Room~storage

Convocation Center | Arena
Concourse Level | 2/2
Commencement rehearsal. {V} was seated under W, for Withdrawn.
Main Concourse~hall; North Stands~stands; West Stands~stands; Ticket Office~frontdesk; Snack Bar~serving; Press Room~lecture; Hall of Fame~gallery; Souvenir Shop~store; East Stands~stands

Grafton-Stovall Theatre | Theater
Movie Night | 1/1
The feature is a murder mystery. {V} guessed the ending far too loudly.
Left Seats~theater; Right Seats~theater; @Stage~stage; Projection Booth~complab; Lobby~lobby; &Popcorn Counter~serving; Backstage~backstage; Film Vault~storage

UPARK | Outdoors
Ropes Course | 1/1
Team-building day at University Park. The trust fall did not go well for {V}.
Pavilion~patio; @Turf Field~soccer; Basketball Courts~court; Climbing Yard~climb; Pine Woods~woods; Equipment Shed~storage; @Picnic Lawn~lawn; Creek Garden~garden

Memorial Hall | Academic building
First Floor | 1/3
The old high school gym still has its scoreboard. Tonight it reads Home 0, Visitors 0, {V} minus 1.
Old Gymnasium~gym; Auditorium~theater; =Room 1105~lecture; =Room 1120~studio; Hallway~hall; Corner Bistro~cafe; Trophy Case Lobby~gallery

Memorial Hall | Academic building
Second Floor | 2/3
The design studio is open all night, and the glue guns are hot. {V} had come to critique.
=Room 2110~lecture; Design Studio~studio; Woodshop~makery; Print Room~complab; Hallway~hall; Student Gallery~gallery; =Room 2125~office

Memorial Hall | Academic building
Third Floor | 3/3
Student teachers are practicing on each other in 3245. {V} gave out one too many low grades.
=Room 3245~complab; =Room 3230~lecture; =Room 3250~lecture; =Room 3315~lab; Hallway~hall; Curriculum Library~stacks; Faculty Lounge~lounge

King Hall | Academic building
First Floor | 1/3
The robots in 146 can sort blocks, climb stairs, and follow orders. {V} was asking who gave the last order.
=Room 159~lecture; =Room 136~lecture; =Room 143~lab; =Room 146~makery; Hallway~hall; Help Desk~frontdesk; Student Commons~lounge

King Hall | Academic building
Second Floor | 2/3
It worked on {V}'s machine. Then {V} stopped working.
=Room 248~complab; =Room 250~complab; =Room 243~lab; =Room 236~lecture; Hallway~hall; =Room 246~office; Server Room~serverroom; Student Lounge~lounge

King Hall | Academic building
Third Floor | 3/3
Capstone demos on the third floor. {V}'s project was about home security.
=Room 336~complab; =Room 337~lab; =Room 340~lab; =Room 348~lecture; Hallway~hall; =Room 343~complab; Demo Hall~gallery; =Room 350~lecture

D-Hall | Dining hall
First Floor | 1/3
The late-night window is open, and the milkshakes are cold. So is {V}.
&Chicken Counter~serving; &Burrito Counter~serving; &Burger Window~serving; Food Court Seating~dining; Main Entrance~concourse; @Commons Patio~patio; Storage Room~storage; Salad Counter~cafe

D-Hall | Dining hall
Second Floor | 2/3
Chicken nugget Thursday is the busiest night of the week. {V} took the last nugget.
Buffet Dining Room~dining; &Grill Station~serving; &Bakery Station~serving; Central Kitchen~kitchen; Dish Room~kitchen; Window Seating~cafe; Stair Lobby~lobby; Quiet Dining Room~reading

D-Hall | Dining hall
Third Floor | 3/3
The holiday dinner has carols, candles, and a carving station. {V} should have stayed away from the last one.
Banquet Hall~ballroom; East Banquet Room~dining; Catering Kitchen~kitchen; Dining Services Office~office; Hallway~hall; Coat Check~frontdesk; @Terrace~patio; Linen Closet~storage

Bookstore | Bookstore
Textbook Rush | 1/1
First week of classes. The line is out the door, the used copies are gone, and {V} has been marked down for good.
Textbook Aisles~stacks; Apparel~store; Gifts~store; Checkout~checkout; Computer Corner~complab; Stock Room~storage; Reading Corner~reading; Art Supplies~studio; Loading Dock~concourse

The Union | Student center
First Floor | 1/3
Open mic at Taylor Down Under. {V} was reading a poem about betrayal.
=Taylor Down Under~cafe; @TDU Stage~stage; Coffee Counter~serving; Pantry~store; Hallway~hall; Resource Center~office; Late-Night Lounge~games

The Union | Student center
Second Floor | 2/3
Forty clubs, forty tables, one signup sheet. {V} joined the wrong one.
Clubhouse~games; &Event Services Desk~frontdesk; =Room 256~ballroom; =Room 206~boardroom; Hallway~hall; Second Floor Lounge~lounge; =Room 203~lecture

The Union | Student center
Third Floor | 3/3
The student senate has been debating the same bill for six hours. {V} moved to adjourn, permanently.
Student Government Office~office; =Room 302~lecture; =Room 305~lecture; =Room 307~lounge; Hallway~hall; Third Floor Lounge~reading; =Room 311~boardroom

Planetarium at Miller Hall | Academic building
Ground Floor | 1/3
There is a rock lab in the basement of Miller Hall. {V} did not have a rock-solid alibi, or a pulse.
=Room G002~lecture; =Room G004~lab; =Room G025~complab; =Room G006~boardroom; Hallway~hall; Rock Storage~storage; Seismograph Room~lab; Mineral Display~gallery

Planetarium at Miller Hall | Academic building
First Floor | 2/3
Tonight's show is about black holes. {V} went in and did not come out.
Planetarium~planetarium; =Room 1101~lecture; =Room 1111~complab; =Room 1109~boardroom; Hallway~hall; Telescope Closet~observatory; Lobby~lobby; =Room 1107~lecture

Planetarium at Miller Hall | Academic building
Second Floor | 3/3
A meteor shower is due at midnight. Up on the observing deck, {V} is seeing stars.
@Observing Deck~observatory; =Room 2101~complab; =Room 2110~lecture; =Room 2180~lecture; Hallway~hall; Star Lounge~lounge; Astronomy Office~office; Map Room~reading

UREC | Recreation center
First Floor | 1/3
The free-standing wall in the Adventure Center is 33 feet high. {V} took the fast way down.
Adventure Center~climb; Aquatics Center~pool; Welcome Center~frontdesk; Atrium~lobby; Locker Room~locker; =Room 124~boardroom; Hallway~hall; Equipment Center~storage

UREC | Recreation center
Second Floor | 2/3
Intramural finals in the Main Gym. The whistle blows, and only {V} fails to stop.
Main Gym~gym; Fitness Center~weights; Club Room~lounge; Cycle Studio~cardio; Demonstration Kitchen~kitchen; Hallway~hall; Basketball Court~court; Wellness Center~office; Training Room~dance

UREC | Recreation center
Third Floor | 3/3
The six o'clock yoga class ended in corpse pose. {V} has held it for an hour.
=Room 372~dance; =Room 378~dance; Cardio Deck~cardio; Indoor Track~hall; Meditation Studio~dance; Spin Studio~cardio; Trainers' Office~office; Stretching Area~locker; Mezzanine~weights

Sentara Park Stadium | Stadium
Penalty Kicks | 1/1
Tied after overtime. {V} was next in line to take the kick.
@Soccer Pitch~soccer; West Grandstand~stands; Home Locker Room~locker; Visitors' Locker Room~locker; Press Box~complab; &Snack Stand~serving; Ticket Plaza~concourse; Training Room~weights; Grounds Shed~storage

Wilson Hall | Historic hall
First Floor | 1/3
Under the cupola, the auditorium is dark except for one light on stage. It is pointed at {V}.
Auditorium~theater; @Auditorium Stage~stage; =Room 1001~lecture; =Room 1012~lecture; Hallway~hall; Box Office~frontdesk; Backstage~backstage

Wilson Hall | Historic hall
Second Floor | 2/3
The history department has lost a diary, a map, and now {V}.
=Room 2001~lecture; =Room 2041~boardroom; History Office~office; Map Room~reading; Hallway~hall; Archive~stacks; Faculty Lounge~lounge; =Room 2015~office

Wilson Hall | Historic hall
Third Floor | 3/3
The clock in the tower struck thirteen. {V} was struck once.
Clock Room~serverroom; Balcony Seats~theater; =Room 3005~lecture; =Room 3010~office; Hallway~hall; Bell Ringers' Room~lounge; Seminar Room~boardroom; Attic Storage~storage

Hotel Madison | Hotel
First Floor | 1/3
Parents Weekend, and there is not a spare room in Harrisonburg. {V} has just checked out.
Grand Lobby~lobby; &Front Desk~frontdesk; Restaurant~dining; Hotel Bar~cafe; Hotel Kitchen~kitchen; Conference Hall~ballroom; Gift Shop~store; Hallway~hall

Hotel Madison | Hotel
Second Floor | 2/3
The wedding is on the second floor. The groom said I do. {V} said I object.
=Room 0255~lecture; =Room 0260~lecture; Wedding Ballroom~ballroom; Bridal Suite~suite; Hallway~hall; Service Pantry~kitchen; =Room 0248~suite; @Terrace~patio

Hotel Madison | Hotel
Third Floor | 3/3
Do not disturb, says the sign on the door. Somebody disturbed {V}.
=Suite 336~suite; =Suite 338~suite; =Suite 340~suite; =Room 342~bedroom; Hallway~hall; Housekeeping Closet~storage; Business Center~complab; Ice Machine Nook~concourse; =Room 344~bedroom

Festival Conference Center | Conference center
Lower Level | 1/2
Opening night at the Lisanby Museum. {V} said the art was to die for.
Lisanby Museum~gallery; Highlands Room~ballroom; =Room 1021~boardroom; =Room 1001~boardroom; Lower Drum~lobby; Museum Storage~storage; Scheduling Office~office; Student Kitchen~kitchen; Cave~games

Festival Conference Center | Conference center
Upper Level | 2/2
Dinner theater in the Grand Ballroom. Everyone clapped when {V} fell over. It was not in the script.
Grand Ballroom~ballroom; @Ballroom Stage~stage; Food Court~dining; Catering Kitchen~kitchen; Upper Drum~hall; Board Room~boardroom; =Room 2012~lecture; =Room 2014~lecture; @West Terrace~patio

Veterans Memorial Park | Ballpark
Double Header | 1/1
Bottom of the ninth, two out, and {V} is called out at home.
@Baseball Diamond~diamond; @Softball Diamond~diamond; Home Dugout~locker; Visitors' Dugout~locker; Grandstand~stands; @Tailgate Lot~tailgate; &Hot Dog Stand~serving; Press Box~complab; Ticket Plaza~concourse

Edith J. Carrier Arboretum | Outdoors
Moonlight Tour | 1/1
The moon is up, the owls are out, and the tour guide has just counted heads. {V}'s was missing.
Pond Garden~pond; Oak Forest~woods; Rose Garden~garden; @Wildflower Trail~garden; Education Center~lecture; Picnic Pavilion~patio; Fern Valley~woods; @Monarch Meadow~lawn; Greenhouse~greenhouse

Hillside Hall | Residence hall
First Floor | 1/3
Everybody in the lobby heard the scream. Everybody has a different story. {V} has none.
Lobby~lobby; Lounge~games; =Room 136~bedroom; Laundry Room~laundry; Kitchen~kitchen; Hall Office~office*staff; Study Room~study; Hallway~hall

Hillside Hall | Residence hall
Second Floor | 2/3
Spring break starts tomorrow. {V} was the first to pack and the last to leave.
=Room 248~bedroom; =Room 250~bedroom; =Room 246~bedroom; =Room 237~bedroom; Hallway~hall; Study Room~study; Custodian's Closet~storage*staff; Second Floor Lounge~lounge

Hillside Hall | Residence hall
Third Floor | 3/3
The Wi-Fi went out on the third floor at 9:14. {V} went out at 9:15.
=Room 336~bedroom; =Room 334~bedroom; =Room 338~bedroom; =Room 333~bedroom; Hallway~hall; Network Closet~serverroom*staff; Third Floor Lounge~games; Kitchenette~kitchen

Atlantic Union Bank Center | Arena
Event Level | 1/3
Ten minutes to tip-off. The team is in the tunnel, the band is warming up, and {V} has been scratched from the lineup.
Arena Floor~gym; Practice Gym~court; Home Locker Room~locker*student; Weight Room~weights; Film Room~theater; Courtside Lounge~lounge; Loading Bay~concourse*staff; Hallway~hall; Hydrotherapy Room~pool

Atlantic Union Bank Center | Arena
Main Concourse | 2/3
The whole crowd is wearing purple. {V} is turning blue.
Main Concourse~hall; Lower Bowl East~stands; Lower Bowl West~stands; Team Store~store; &Chicken Stand~serving; Club Room~ballroom; Ticket Office~frontdesk*staff; Student Club~games*student; Media Row~complab

Atlantic Union Bank Center | Arena
Upper Level | 3/3
From the 200 level you can see everything. Eight people did, and nobody will say what happened to {V}.
Upper Bowl North~stands; Upper Bowl South~stands; President's Suite~lounge*professor; Sponsors' Suite~cafe; Control Room~serverroom*staff; Upper Concourse~hall; Broadcast Booth~complab; Banner Storage~storage*staff; @Overlook~patio

Forbes Center for the Performing Arts | Theater
First Floor | 1/2
Opening night. The curtain went up on Act Two, and {V} was already lying center stage.
@Main Stage~stage; Orchestra Seats~theater; Backstage~backstage*staff; Costume Shop~backstage; Lobby~lobby; Box Office~frontdesk*staff; Recital Hall~theater; Scene Shop~makery; Green Room~lounge

Forbes Center for the Performing Arts | Theater
Second Floor | 2/2
Closing night. One last bow, one last bouquet, and one last breath from {V}.
Balcony Seats~theater; Dance Studio~dance; Rehearsal Room~stage; Lighting Booth~serverroom*staff; Practice Rooms~music; Upper Lobby~gallery; Faculty Studio~studio*professor; Hallway~hall; @Courtyard Terrace~patio

Bridgeforth Stadium | Stadium
Field Level | 1/2
Senior Day. The marching band has spelled out JMU, and right in the middle of the M is {V}.
@Football Field~field; Home Tunnel~hall; Home Locker Room~locker*student; Training Room~weights; Coaches' Office~office*professor; Equipment Room~storage*staff; Student Section~stands; @Tailgate Lot~tailgate; Statue Plaza~plaza

Bridgeforth Stadium | Stadium
Upper Level | 2/2
The hundredth case. The streamers are falling, the whole campus is watching, and one of three people is lying about {V}.
Upper Deck East~stands; Upper Deck West~stands; Club Lounge~lounge; Press Box~complab*staff; Alumni Suite~ballroom; Concourse~hall; &Barbecue Stand~serving; Hall of Champions~gallery; @Observation Deck~patio
`;

const LIST = TEXT.trim().split(/\n\s*\n/).map((block, i) => {
  const [head, floorLine, story, rooms] = block.split('\n');
  const [building, kind] = head.split(' | ');
  const [scene, floors] = floorLine.split(' | ');
  const floor = floors.split('/').map(Number);
  return {
    id: 21 + i, building, kind, scene, story,
    floor: floor[1] > 1 ? floor : undefined,
    rooms: rooms.split(';').map((r) => {
      const [, sign, name, type, , only] = /^([=@&]?)(.+)~(\w+)(\*(\w+))?$/.exec(r.trim());
      return { name, type, only, prep: { '=': 'in', '@': 'on the', '&': 'at the' }[sign] };
    })
  };
});
module.exports = { SCENES: LIST };
