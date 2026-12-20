/*
  DEEP DIVE QUESTION BANK
  -----------------------
  Add new questions by appending objects to this array. Commit, push, done.

  q     : the prompt shown to the diver
  wiki  : keywords. Answers NOT in the curated list get checked against Wikipedia,
          and the article summary must contain at least one keyword to be accepted.
  needs : (optional) text that must appear in the article source (cast checks etc.)
  a     : curated answers grouped by depth tier. 1 = everybody says it, 9 = abyssal.
          Separate answers with |   and aliases with /
          Unlisted answers that Wikipedia confirms are scored by article page views.
*/
window.QUESTION_BANK = [
{ q: "Name a war movie.", wiki: ["war"], a: {
  1: "Saving Private Ryan/Private Ryan|Platoon|Full Metal Jacket|Apocalypse Now|Black Hawk Down|Pearl Harbor",
  3: "Dunkirk|1917|Fury|Hacksaw Ridge|Das Boot|The Hurt Locker|Tora Tora Tora|The Longest Day",
  5: "Letters from Iwo Jima|Enemy at the Gates|The Thin Red Line|Paths of Glory|A Bridge Too Far|Kellys Heroes|Stalingrad",
  7: "Come and See|The Cranes Are Flying|Ballad of a Soldier|Ivans Childhood|Gallipoli|Breaker Morant|Stalag 17",
  9: "Hell in the Pacific|Lebanon|Beaufort|Waltz with Bashir|Castle Keep|Ice Cold in Alex|The Red and the White" } },
{ q: "Name a movie with Samuel L. Jackson in it.", wiki: ["film"], needs: "Samuel L. Jackson", a: {
  1: "Pulp Fiction|Jurassic Park|Snakes on a Plane|Django Unchained|Coach Carter|Shaft|The Avengers/Avengers|Unbreakable|Glass|Kingsman The Secret Service/Kingsman",
  3: "Jackie Brown|A Time to Kill|The Negotiator|Deep Blue Sea|Revenge of the Sith|The Hateful Eight|Captain Marvel|Black Snake Moan|Lakeview Terrace",
  5: "Loaded Weapon 1|Sphere|Eves Bayou|Formula 51|SWAT|Freedomland|1408|Changing Lanes|The Long Kiss Goodnight",
  7: "Do the Right Thing|Goodfellas|Coming to America|Jungle Fever|Patriot Games|Fresh|The Red Violin|Rules of Engagement|Home of the Brave|Cleaner",
  9: "Def by Temptation|Sea of Love|Ragtime|Eddie|Trees Lounge|187|The Great White Hype|Kiss of Death|Against the Wall|Fluke" } },
{ q: "Name a type of bird.", wiki: ["bird"], a: {
  1: "Robin|Eagle|Sparrow|Owl|Penguin|Duck|Crow|Parrot|Hawk|Pigeon|Seagull/Gull|Chicken|Flamingo",
  3: "Bald Eagle|Blue Jay|Cardinal|Hummingbird|Woodpecker|Pelican|Albatross|Falcon|Toucan|Peacock|Ostrich|Kiwi|Heron",
  5: "Kookaburra|Secretary Bird|Shoebill|Puffin|Cassowary|Lyrebird|Hoopoe|Roseate Spoonbill|Bee-eater|Nightjar|Kingfisher|Osprey",
  7: "Hoatzin|Kakapo|Oilbird|Frogmouth|Tinamou|Potoo|Bowerbird|Tody|Kagu|Sunbittern|Limpkin",
  9: "Plains-wanderer|Hamerkop|Screamer|Mesite|Seriema|Sapayoa|Rockfowl|Magpie Goose" } },
{ q: "Name a play by Shakespeare.", wiki: ["shakespeare"], a: {
  1: "Hamlet|Macbeth|Romeo and Juliet|Othello|King Lear|A Midsummer Nights Dream|The Tempest|Julius Caesar",
  3: "Twelfth Night|Much Ado About Nothing|The Taming of the Shrew|As You Like It|Richard III|Henry V|The Merchant of Venice",
  5: "Coriolanus|Timon of Athens|Titus Andronicus|Measure for Measure|Cymbeline|The Winters Tale|Antony and Cleopatra|Troilus and Cressida",
  7: "Pericles|Loves Labours Lost|The Comedy of Errors|King John|Henry VIII|The Two Gentlemen of Verona|Alls Well That Ends Well|The Merry Wives of Windsor",
  9: "Edward III|The Two Noble Kinsmen|Cardenio|Sir Thomas More" } },
{ q: "Name a country in Africa.", wiki: ["africa"], a: {
  1: "Egypt|Nigeria|Kenya|South Africa|Morocco|Ethiopia",
  3: "Ghana|Tanzania|Algeria|Uganda|Senegal|Tunisia|Madagascar",
  5: "Zambia|Zimbabwe|Mali|Namibia|Botswana|Angola|Cameroon",
  7: "Malawi|Rwanda|Burkina Faso|Chad|Niger|Mauritania|Gabon|Sierra Leone|Liberia",
  9: "Eswatini|Djibouti|Eritrea|Comoros|Sao Tome and Principe|Equatorial Guinea|Lesotho|Burundi|Seychelles|Cabo Verde/Cape Verde|Guinea-Bissau|Gambia" } },
{ q: "Name a programming language.", wiki: ["programming language"], a: {
  1: "Python|Java|JavaScript|C|C++|C#|PHP|Ruby|Swift",
  3: "Go|Rust|Kotlin|TypeScript|Perl|R|MATLAB|Lua|Haskell|SQL",
  5: "Scala|Erlang|Elixir|Clojure|Lisp|Fortran|COBOL|Pascal|Prolog|Julia|Dart",
  7: "Forth|Smalltalk|OCaml|Racket|Nim|Zig|Crystal|Ada|APL|Tcl|Brainfuck",
  9: "Befunge|Malbolge|Whitespace|Piet|Intercal|Chef|LOLCODE|Vala|Mercury|Idris" } },
{ q: "Name a dog breed.", wiki: ["dog"], a: {
  1: "Labrador/Labrador Retriever|Golden Retriever|German Shepherd|Poodle|Bulldog|Beagle|Chihuahua|Pug",
  3: "Husky/Siberian Husky|Corgi/Pembroke Welsh Corgi|Dachshund|Rottweiler|Boxer|Great Dane|Shih Tzu|Border Collie|Dalmatian",
  5: "Basenji|Vizsla|Weimaraner|Akita|Samoyed|Whippet|Bichon Frise|Newfoundland|Bloodhound|Saluki",
  7: "Xoloitzcuintli|Komondor|Puli|Otterhound|Pharaoh Hound|Kooikerhondje|Lagotto Romagnolo|Chinook|Azawakh|Icelandic Sheepdog",
  9: "Norwegian Lundehund|Mudi|Sloughi|Bergamasco|Catahoula|Teddy Roosevelt Terrier|Peruvian Inca Orchid|Entlebucher Mountain Dog|Lancashire Heeler" } },
{ q: "Name an animated movie.", wiki: ["animated", "animation"], a: {
  1: "Toy Story|Shrek|Frozen|The Lion King|Finding Nemo|Moana|Aladdin|Coco|Up",
  3: "Spirited Away|Ratatouille|Wall-E|Mulan|Tangled|Zootopia|How to Train Your Dragon|Kung Fu Panda|Princess Mononoke|My Neighbor Totoro",
  5: "Anastasia|The Iron Giant|Persepolis|Wolfwalkers|Song of the Sea|Akira|Ghost in the Shell|Grave of the Fireflies|The Secret of NIMH|Fantastic Mr. Fox",
  7: "Fantastic Planet|Waltz with Bashir|Belladonna of Sadness|Mind Game|Paprika|Perfect Blue|Chico and Rita|The Triplets of Belleville|Watership Down|Heavy Metal",
  9: "Tekkonkinkreet|Consuming Spirits|Cat Soup|Angels Egg|The Congress|Fritz the Cat|Wizards|Felidae" } },
{ q: "Name a mountain.", wiki: ["mountain", "volcano", "peak"], a: {
  1: "Everest/Mount Everest|K2|Kilimanjaro|Denali|Matterhorn|Mount Fuji/Fuji|Mont Blanc",
  3: "Mount Rainier|Mount St Helens|Annapurna|Kangchenjunga|Elbrus|Aconcagua|Table Mountain|Mauna Kea|Mauna Loa|Vesuvius",
  5: "Mount Olympus|Ben Nevis|Hekla|Eyjafjallajokull|Hvannadalshnukur|Cho Oyu|Nanga Parbat|Mount Kosciuszko|Mount Cook|Vinson Massif|Haleakala",
  7: "Mount Roraima|Ojos del Salado|Mount Toubkal|Mount Erebus|Kebnekaise|Galdhopiggen|Mount Kinabalu|Mount Wilhelm|Pico de Orizaba|Waialeale",
  9: "Mount Tahat|Gunnbjorn Fjeld|Mount Ossa|Puncak Jaya|Mount Paektu|Khan Tengri|Mount Tamalpais|Mount Mulanje" } },
{ q: "Name a cheese.", wiki: ["cheese"], a: {
  1: "Cheddar|Mozzarella|Parmesan|Swiss|Brie|Feta|Gouda|Provolone|Blue Cheese|American",
  3: "Gruyere|Camembert|Gorgonzola|Manchego|Havarti|Halloumi|Pecorino|Monterey Jack|Colby|Ricotta|Mascarpone",
  5: "Roquefort|Stilton|Emmental|Edam|Raclette|Taleggio|Comte|Asiago|Jarlsberg|Burrata|Paneer",
  7: "Epoisses|Cabrales|Mimolette|Limburger|Appenzeller|Reblochon|Vacherin|Idiazabal|Red Leicester|Wensleydale|Stracchino",
  9: "Casu Marzu|Milbenkase|Cashel Blue|Gjetost/Brunost|Queso de Tetilla|Vieux Boulogne|Pule|Mahon|Bitto|Ossau-Iraty" } },
{ q: "Name a fish you could find in Hawaii.", wiki: ["fish"], a: {
  1: "Mahi Mahi|Tuna|Ahi|Marlin|Shark|Barracuda|Eel",
  3: "Humuhumunukunukuapuaa|Parrotfish|Ono/Wahoo|Moorish Idol|Butterflyfish|Yellow Tang|Manta Ray|Ulua|Trumpetfish",
  5: "Hawaiian Hogfish|Bluefin Trevally|Oama|Moi|Uhu|Kumu|Menpachi|Aholehole|Opakapaka|Onaga",
  7: "Hinalea Lauwili|Pualu|Ahi Palaha|Nenue|Weke Ula|Kala|Opelu|Akule",
  9: "Hawaiian Flagtail|Hawaiian Whitespotted Toby|Hawaiian Cleaner Wrasse|Saddle Wrasse|Fourspot Butterflyfish|Gilded Triggerfish" } },
{ q: "Name a classical composer.", wiki: ["composer"], a: {
  1: "Mozart|Beethoven|Bach|Chopin|Tchaikovsky|Vivaldi|Handel",
  3: "Debussy|Brahms|Schubert|Liszt|Wagner|Verdi|Mahler|Stravinsky|Rachmaninoff|Haydn",
  5: "Sibelius|Grieg|Dvorak|Bartok|Shostakovich|Prokofiev|Ravel|Satie|Holst|Elgar|Copland",
  7: "Ligeti|Messiaen|Penderecki|Arvo Part|Hildegard of Bingen|Scriabin|Janacek|Nielsen|Villa-Lobos|Sorabji",
  9: "Anna Thorvaldsdottir|Jon Leifs|Galina Ustvolskaya|Giacinto Scelsi|Allan Pettersson|Havergal Brian|Valentin Silvestrov|Rued Langgaard|Conlon Nancarrow" } },
{ q: "Name a video game.", wiki: ["video game"], a: {
  1: "Minecraft|Fortnite|Tetris|Pac-Man|Super Mario Bros|The Legend of Zelda/Zelda|Pokemon|Call of Duty|Grand Theft Auto/GTA",
  3: "Halo|Skyrim|Portal|Overwatch|Stardew Valley|Hades|Elden Ring|Doom|Half-Life|Civilization",
  5: "Disco Elysium|Outer Wilds|Hollow Knight|Braid|Planescape Torment|System Shock|Myst|Katamari Damacy|Okami|Shadow of the Colossus",
  7: "Dwarf Fortress|Cruelty Squad|Kentucky Route Zero|Pathologic|Return of the Obra Dinn|Baba Is You|Deadly Premonition|Rez|Rain World|Papers Please",
  9: "Spacewar|Hunt the Wumpus|Seaman|Tower of Druaga|Moon Patrol|Mr. Do" } },
{ q: "Name a dinosaur.", wiki: ["dinosaur", "theropod", "sauropod"], a: {
  1: "T-Rex/Tyrannosaurus/Tyrannosaurus Rex|Velociraptor|Triceratops|Stegosaurus|Brachiosaurus|Diplodocus|Spinosaurus|Ankylosaurus",
  3: "Allosaurus|Iguanodon|Pachycephalosaurus|Parasaurolophus|Gallimimus|Dilophosaurus|Apatosaurus|Compsognathus|Carnotaurus|Archaeopteryx",
  5: "Therizinosaurus|Utahraptor|Deinonychus|Microraptor|Argentinosaurus|Giganotosaurus|Oviraptor|Baryonyx|Albertosaurus|Maiasaura|Psittacosaurus",
  7: "Amargasaurus|Kentrosaurus|Nothronychus|Pegomastax|Concavenator|Masiakasaurus|Deinocheirus|Yutyrannus|Zuul|Nigersaurus",
  9: "Tsintaosaurus|Qianzhousaurus|Khaan|Vectipelta|Mahakala|Lythronax|Dracorex|Ichthyovenator|Tyrannotitan|Rhinorex" } },
{ q: "Name a river.", wiki: ["river"], a: {
  1: "Nile|Amazon|Mississippi|Thames|Rhine|Danube|Yangtze|Colorado|Ganges",
  3: "Seine|Rio Grande|Missouri|Volga|Mekong|Euphrates|Tigris|Zambezi|Congo|Hudson|Yukon|Columbia",
  5: "Elbe|Vistula|Niger|Orinoco|Murray|Irrawaddy|Ob|Lena|Loire|Tagus|Po|Shannon",
  7: "Limpopo|Okavango|Mackenzie|Dnieper|Oder|Tisza|Salween|Brahmaputra|Cauvery|Rhone|Garonne|Wailuku",
  9: "Pripyat|Kolyma|Pechora|Vuoksi|Torne|Narva|Olt|Drava|Segura|Thjorsa|Olfusa" } },
{ q: "Name a chemical element.", wiki: ["chemical element"], a: {
  1: "Hydrogen|Oxygen|Carbon|Gold|Iron|Helium|Silver|Nitrogen|Uranium|Lead",
  3: "Sodium|Calcium|Mercury|Copper|Zinc|Neon|Chlorine|Plutonium|Tin|Potassium|Sulfur",
  5: "Tungsten|Cobalt|Bismuth|Iridium|Krypton|Tellurium|Titanium|Platinum|Argon|Lithium|Boron",
  7: "Hafnium|Ytterbium|Praseodymium|Dysprosium|Rhenium|Selenium|Tantalum|Gallium|Francium|Astatine|Thulium",
  9: "Oganesson|Flerovium|Livermorium|Nihonium|Moscovium|Tennessine|Roentgenium|Copernicium|Darmstadtium|Seaborgium|Bohrium|Hassium|Meitnerium|Dubnium" } },
{ q: "Name a pasta shape.", wiki: ["pasta"], a: {
  1: "Spaghetti|Penne|Fettuccine|Lasagna|Macaroni|Ravioli|Linguine|Rigatoni|Tortellini|Fusilli",
  3: "Farfalle|Orzo|Gnocchi|Cannelloni|Orecchiette|Pappardelle|Bucatini|Tagliatelle|Ziti|Rotini|Conchiglie",
  5: "Cavatappi|Campanelle|Strozzapreti|Capellini|Trofie|Paccheri|Malloreddus|Gemelli|Radiatori|Casarecce|Agnolotti",
  7: "Fregola|Pici|Corzetti|Maltagliati|Mafaldine|Cencioni|Lumache|Anelli|Culurgiones|Garganelli|Busiate",
  9: "Su Filindeu|Cappelletti|Lagane|Pizzoccheri|Scialatielli|Troccoli|Tripoline|Calamarata|Croxetti|Ciriole|Fileja" } },
{ q: "Name a Roman emperor.", wiki: ["emperor"], a: {
  1: "Augustus|Nero|Caligula|Constantine|Marcus Aurelius|Trajan|Hadrian|Claudius|Commodus|Tiberius|Vespasian",
  3: "Domitian|Diocletian|Justinian|Septimius Severus|Nerva|Antoninus Pius|Otho|Galba|Vitellius|Caracalla|Julian",
  5: "Elagabalus|Aurelian|Decius|Valerian|Gallienus|Probus|Theodosius|Maximinus Thrax|Lucius Verus|Pertinax|Didius Julianus",
  7: "Carus|Numerian|Carinus|Macrinus|Philip the Arab|Trebonianus Gallus|Claudius Gothicus|Tacitus|Florianus|Jovian|Valens|Gratian",
  9: "Quintillus|Hostilian|Aemilian|Pupienus|Balbinus|Gordian I|Gordian II|Uranius Antoninus|Postumus|Carausius" } },
{ q: "Name a science fiction TV series.", wiki: ["science fiction", "sci-fi"], a: {
  1: "Star Trek|Doctor Who|Stranger Things|The Mandalorian|Black Mirror|The X-Files|Battlestar Galactica|Firefly|Westworld|The Expanse",
  3: "Babylon 5|Farscape|Fringe|Lost|Dark|Severance|Andor|The Twilight Zone|Futurama|Red Dwarf|Altered Carbon",
  5: "Blakes 7|Quantum Leap|Stargate SG-1|Sliders|Lexx|Space Above and Beyond|Dark Matter|Continuum|Orphan Black|The Prisoner|Primeval",
  7: "Sapphire and Steel|Quatermass|The Tripods|Space 1999|Land of the Giants|Max Headroom|Earth 2|Seaquest DSV|Tales from the Loop|Counterpart|Humans",
  9: "Star Cops|Terrahawks|Captain Scarlet|UFO|Moonbase 3|Chocky|The Tomorrow People|Timeslip|Doomwatch|Ultraviolet" } },
{ q: "Name a painter.", wiki: ["painter", "artist"], a: {
  1: "Picasso|Van Gogh|Da Vinci/Leonardo da Vinci|Monet|Rembrandt|Michelangelo|Dali|Warhol|Frida Kahlo|Munch",
  3: "Vermeer|Klimt|Rothko|Pollock|Magritte|Cezanne|Matisse|Renoir|Goya|Caravaggio|Hokusai|Georgia OKeeffe",
  5: "Hopper|Bosch|Bruegel|Turner|Kandinsky|Mondrian|Basquiat|Artemisia Gentileschi|Delacroix|Gauguin|Seurat|Frans Hals",
  7: "Remedios Varo|Hilma af Klint|Leonora Carrington|Zdzislaw Beksinski|Caspar David Friedrich|Egon Schiele|Ivan Aivazovsky|Akseli Gallen-Kallela|Kazimir Malevich|Giorgio de Chirico",
  9: "Vilhelm Hammershoi|Louis Wain|Hannah Hoch|Agnes Pelton|Charles Burchfield|Pavel Filonov|Johannes Kjarval|Asgrimur Jonsson|Emil Nolde" } },
{ q: "Name a board game.", wiki: ["board game", "game"], a: {
  1: "Monopoly|Chess|Checkers|Scrabble|Risk|Clue/Cluedo|Sorry|Battleship|Trouble|Candy Land|Jenga|Connect Four|The Game of Life/Life",
  3: "Catan/Settlers of Catan|Ticket to Ride|Carcassonne|Pandemic|Go|Backgammon|Othello|Mastermind|Dominion|Codenames|Stratego|Trivial Pursuit",
  5: "Terraforming Mars|Azul|Agricola|Splendor|Scythe|Gloomhaven|Twilight Struggle|Puerto Rico|Power Grid|Betrayal at House on the Hill|Mancala|Mahjong",
  7: "Brass Birmingham|Spirit Island|Root|Dune Imperium|Hnefatafl|Senet|Royal Game of Ur|Axis and Allies|Cosmic Encounter|Diplomacy|Twilight Imperium|Mage Knight",
  9: "Tak|Fox and Geese|Nine Mens Morris|Alquerque|Hex|Havannah|Tzaar|Yinsh|Gipf|Tablut|Brandubh|Ard Ri|Mu Torere|Fanorona" } },
{ q: "Name a type of tree.", wiki: ["tree"], a: {
  1: "Oak|Maple|Pine|Birch|Willow|Palm|Elm|Cedar|Redwood|Apple|Cherry",
  3: "Sequoia|Baobab|Banyan|Cypress|Magnolia|Aspen|Spruce|Fir|Ash|Beech|Mahogany|Eucalyptus|Koa|Ohia|Monkeypod",
  5: "Dragon Blood Tree|Joshua Tree|Ginkgo|Monkey Puzzle|Sassafras|Hickory|Sycamore|Linden|Hawthorn|Rowan|Tulip Tree|Kapok",
  7: "Wollemi Pine|Bristlecone Pine|Quiver Tree|Sausage Tree|Kauri|Jacaranda|Ironwood|Lignum Vitae|Handkerchief Tree|Osage Orange|Cannonball Tree|Candlenut|Hala",
  9: "Franklinia|Dawn Redwood|Elephant Tree|Cucumber Tree|Camphor Laurel|Yellowhorn|Ombu|Sandbox Tree|Bunya Pine|Hornbeam" } },
{ q: "Name a mythological creature.", wiki: ["myth", "folklore", "legend"], a: {
  1: "Dragon|Unicorn|Phoenix|Mermaid|Centaur|Minotaur|Griffin|Pegasus|Cyclops|Medusa|Werewolf|Vampire|Troll|Elf",
  3: "Kraken|Hydra|Chimera|Sphinx|Basilisk|Banshee|Kitsune|Yeti|Fenrir|Jormungandr|Valkyrie|Golem|Selkie|Kelpie",
  5: "Draugr|Nuckelavee|Tengu|Kappa|Naga|Garuda|Wendigo|Chupacabra|Ammit|Leshy|Domovoi|Bunyip|Sleipnir|Nidhogg|Huldra",
  7: "Keres|Yacuruna|Taniwha|Menehune|Aswang|Tikbalang|Manananggal|Krampus|Mokele-mbembe|Fossegrim|Moo",
  9: "Cadejo|Camazotz|Lindworm|Grindylow|Valravn|Nokken|Glaistig|Bakunawa|Ahuizotl|Tupilak|Bonnacon|Amphisbaena|Caladrius" } },
{ q: "Name a musical instrument.", wiki: ["instrument"], a: {
  1: "Guitar|Piano|Violin|Drums|Flute|Trumpet|Saxophone|Cello|Clarinet|Harp|Trombone|Ukulele",
  3: "Banjo|Accordion|Harmonica|Oboe|Bassoon|Tuba|Xylophone|Mandolin|Bagpipes|Sitar|Didgeridoo|Piccolo|French Horn",
  5: "Theremin|Hurdy-gurdy|Harpsichord|Lute|Glockenspiel|Marimba|Erhu|Oud|Koto|Bouzouki|Dulcimer|Zither|Kalimba",
  7: "Nyckelharpa|Serpent|Ondes Martenot|Hardanger Fiddle|Tagelharpa|Lur|Shakuhachi|Duduk|Bandoneon|Glass Armonica|Cimbalom|Santur|Kora|Mbira",
  9: "Langeleik|Hang|Cristal Baschet|Hydraulophone|Sarrusophone|Rauschpfeife|Krummhorn|Heckelphone|Arpeggione|Langspil" } }
];
