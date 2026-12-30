// name | other accepted answers | four hints, from sly to generous.
const read = (text, place) => text.trim().split('\n').map((line) => {
  const [name, also, ...hints] = line.split('|');
  return { name, also: also ? also.split(',') : [], hints, place };
});

export const people = read(`
Julia Child||Worked for a wartime intelligence agency before finding fame|Very tall, with an unforgettable warbling voice|Wrote about mastering the art of French cooking|Meryl Streep played this TV chef in a 2009 film
Lucille Ball|lucy,lucy ball|Ran a Hollywood studio that helped launch "Star Trek"|Famous for red hair and wide eyes|Once stuffed chocolates from a conveyor belt into a hat|Starred in a 1950s sitcom with husband Desi Arnaz
Fred Rogers|mister rogers,mr rogers|Was an ordained minister from Pennsylvania|Wore cardigans knitted by his mother|Changed into sneakers at the start of every show|Invited children to be his neighbor
Dolly Parton|dolly|Grew up in a one-room cabin in Tennessee|Gives free books to children around the world|Wrote "I Will Always Love You"|Country star who sang "Jolene" and "9 to 5"
Elvis Presley|elvis|Was born in Tupelo, Mississippi, and had a twin|Served in the Army in Germany at the height of fame|Lived in a Memphis mansion called Graceland|The King of Rock and Roll
Audrey Hepburn||Lived in the Netherlands during the Second World War|Worked for UNICEF in later life|Won an Oscar for "Roman Holiday"|Wore a little black dress in "Breakfast at Tiffany's"
Carol Burnett||Could do a famous Tarzan yell|Took questions from the studio audience|Tugged an ear at the end of each show|Wore a dress with the curtain rod still in it
Julie Andrews||Began as a child singer in England|Later wrote children's books and voiced a queen in "Shrek 2"|Won an Oscar as a nanny with a magic umbrella|Sang on a hilltop in "The Sound of Music"
Paul McCartney|sir paul mccartney|Has a daughter who is a fashion designer|Formed a band called Wings|Wrote "Yesterday" and "Hey Jude"|The left-handed bass player of the Beatles
Johnny Carson||Grew up in Nebraska and loved magic tricks|Played a mind reader called Carnac|Hosted the same show for thirty years|Ed McMahon introduced him on "The Tonight Show"
Walter Cronkite||Covered the Second World War as a reporter|Was called the most trusted man in America|Took off his glasses to announce that President Kennedy had died|CBS anchor who signed off, "And that's the way it is"
Betty White||Was a lifelong champion of animals|Hosted "Saturday Night Live" at 88|Was married to the game show host Allen Ludden|Played Rose on "The Golden Girls"
Tom Hanks||Collects old typewriters|Played Mister Rogers in a film|Won Oscars two years in a row in the 1990s|Said that life was like a box of chocolates
Meryl Streep||Went to Vassar and then the Yale School of Drama|Holds the record for acting Oscar nominations|Sang ABBA songs on a Greek island|Played the icy boss in "The Devil Wears Prada"
Oprah Winfrey|oprah|Born in Mississippi, and began in local radio|Acted in "The Color Purple"|Started a hugely popular book club|Chicago talk show host who gave a whole audience cars
Neil Armstrong||Flew combat missions in Korea|Came from a small town in Ohio|Commanded Apollo 11|The first person to walk on the moon
Amelia Earhart||Born in Kansas, and once worked as a nurse's aide in Toronto|Wrote for "Cosmopolitan" magazine|Flew alone across the Atlantic in 1932|Vanished over the Pacific on a flight around the world
Frank Sinatra|sinatra|Won an Oscar for "From Here to Eternity"|Came from Hoboken, New Jersey|Was a leader of the Rat Pack|Ol' Blue Eyes, who sang "My Way"
Ella Fitzgerald|ella|Got an early break at an Apollo Theater amateur night|Appeared in ads asking whether it was live or Memorex|Recorded songbooks of Gershwin and Cole Porter|The First Lady of Song, famous for scat singing
Barbra Streisand|barbara streisand|Grew up in Brooklyn|Directed and starred in "Yentl"|Won an Oscar for "Funny Girl"|Sang "The Way We Were"
Robin Williams||Trained at Juilliard|Played an alien named Mork|Dressed up as a Scottish nanny called Mrs. Doubtfire|Was the voice of the genie in "Aladdin"
Harrison Ford||Worked as a carpenter before fame|Is a keen airplane pilot|Played Han Solo|Cracked a whip as Indiana Jones
Sally Field||Starred as a surfer girl named Gidget|Played a flying nun on television|Won an Oscar as a union organizer named Norma Rae|Was Forrest Gump's mother
Dick Van Dyke||Is known for a much-teased Cockney accent|Had a brother named Jerry who was also an actor|Tripped over an ottoman at the start of a sitcom|Danced with penguins in "Mary Poppins"
Mary Tyler Moore||Began as a dancing elf in appliance commercials|Was nominated for an Oscar for "Ordinary People"|Played Laura Petrie on a 1960s sitcom|Tossed a hat in the air in Minneapolis
Cary Grant||Was born Archibald Leach in England|Worked as an acrobat when young|Was chased by a crop duster in "North by Northwest"|The dapper star of "An Affair to Remember"
Grace Kelly||Came from Philadelphia, where her father was a rowing champion|Starred in "Rear Window"|Married a prince in 1956|Left Hollywood to become Princess of Monaco
Jimmy Stewart|james stewart|Flew bomber missions in the Second World War|Read poems about his dog on television|Had a rabbit friend nobody else could see in "Harvey"|Played George Bailey in "It's a Wonderful Life"
Humphrey Bogart|bogart,bogie|Was a strong chess player|Married Lauren Bacall|Played the detective Sam Spade|Ran Rick's Cafe in "Casablanca"
Katharine Hepburn|katherine hepburn,kate hepburn|Was known for wearing trousers when few women did|Came from Connecticut, and had a clipped New England accent|Made nine films with Spencer Tracy|Won four Oscars, one for "On Golden Pond"
Judy Garland||Was born Frances Gumm in Minnesota|Had a daughter named Liza|Often co-starred with Mickey Rooney|Followed the Yellow Brick Road as Dorothy
Gene Kelly||Came from Pittsburgh and ran a dance school|Danced with a cartoon mouse named Jerry|Starred in "An American in Paris"|Swung from a lamppost in "Singin' in the Rain"
Bob Ross||Spent twenty years in the Air Force|Kept a pet squirrel named Peapod|Had a soft voice and a big cloud of curly hair|TV painter of happy little trees
Alex Trebek|trebek|Was born in Sudbury, Ontario|Was known for a mustache, until he shaved it off|Hosted a quiz show for more than 36 years|Read the answers so others could give the questions on "Jeopardy!"
Vanna White|vanna|Grew up in South Carolina|Has worn thousands of different gowns on television|Is a devoted crocheter with a line of yarn|Turns the letters on "Wheel of Fortune"
Stevie Wonder||Signed with a record label at the age of eleven|Plays harmonica as well as piano|Has been blind since shortly after birth|Sang "Superstition" and "Isn't She Lovely"
Aretha Franklin|aretha|Was a preacher's daughter who grew up in Detroit|Wore a famous gray hat to a presidential inauguration|Was the first woman in the Rock and Roll Hall of Fame|The Queen of Soul, who spelled out "Respect"
John Denver||Had a father who set speed records as an Air Force pilot|Made a Christmas special with the Muppets|Wore round glasses and lived in Aspen|Sang "Rocky Mountain High" and "Take Me Home, Country Roads"
Willie Nelson||Once sold Bibles and encyclopedias door to door|Plays a battered guitar named Trigger|Wrote "Crazy" for Patsy Cline|Country singer with long braids who sang "On the Road Again"
Cher||Won an Oscar for "Moonstruck"|Is known for daring Bob Mackie gowns|Once sang "I Got You Babe" with a husband named Sonny|Goes by a single name and sang "Believe"
Diana Ross||Grew up in Detroit's Brewster housing projects|Starred as Billie Holiday in a film|Gave a concert in Central Park in a thunderstorm|Led the Supremes
Sean Connery||Once polished coffins and delivered milk in Edinburgh|Won an Oscar for "The Untouchables"|Played the father of Indiana Jones|The first big-screen James Bond
Clint Eastwood||Was once mayor of Carmel, California|Is a jazz lover who composes music|Directed "Million Dollar Baby"|Played Dirty Harry
Robert Redford||Won his Oscar as a director, not as an actor|Played a baseball player in "The Natural"|Founded a film festival in Utah|Was the Sundance Kid
Paul Newman||Raced cars professionally|Was married to Joanne Woodward for fifty years|Gave all the profits from his salad dressing to charity|Was Butch Cassidy
Whoopi Goldberg|whoopi|Was born Caryn Johnson in New York City|Played a bartender on "Star Trek"|Won an Oscar as the psychic in "Ghost"|Hid in a convent in "Sister Act"
Steve Martin||Worked in the magic shop at Disneyland|Plays bluegrass banjo very well|Did a comedy act with an arrow through the head|Starred in "Father of the Bride" and "The Jerk"
Angela Lansbury||Left London for America during the Blitz|Was the original Mame on Broadway|Voiced the teapot in "Beauty and the Beast"|Solved crimes in Cabot Cove as Jessica Fletcher
Alfred Hitchcock|hitchcock|Was a London grocer's son|Appeared briefly in nearly all his own films|Introduced his TV show with a slow "Good evening"|Directed "Psycho" and "The Birds"
Agatha Christie||Went missing for eleven days in 1926|Learned about poisons while working in a pharmacy|Wrote a play that opened in London in 1952 and ran for decades|Created Hercule Poirot and Miss Marple
Billie Jean King|billy jean king|Has a brother who pitched in the major leagues|Has a national tennis center in New York named in her honor|Fought for equal prize money|Beat Bobby Riggs in the Battle of the Sexes
Muhammad Ali|ali,cassius clay|Won Olympic gold in Rome in 1960|Lit the Olympic flame in Atlanta in 1996|Fought the Thrilla in Manila|Floated like a butterfly and stung like a bee
Babe Ruth|the babe|Learned baseball at a boys' school in Baltimore|Started out as a pitcher in Boston|Was called the Sultan of Swat|Hit 714 home runs, most of them for the Yankees
Jane Goodall||Carried a stuffed monkey named Mr. H around the world|Went to Africa from England in her twenties|Worked at a place called Gombe|Studied wild chimpanzees
David Attenborough|sir david attenborough|Helped bring color television to Britain|Had a brother who directed "Gandhi"|Once sat among wild gorillas on camera|The voice of "Planet Earth"
Martha Stewart||Once worked as a stockbroker|Came from a big Polish American family in New Jersey|Has hosted a show with Snoop Dogg|Built a business on perfect homes, crafts and entertaining
Taylor Swift||Grew up on a Christmas tree farm in Pennsylvania|Fans trade friendship bracelets at concerts|Re-recorded several early albums|Sang "Shake It Off" on the Eras Tour
Sandra Bullock||Spent much of childhood in Germany|Won an Oscar for "The Blind Side"|Floated through space in "Gravity"|Drove a bus that could not slow down in "Speed"
Denzel Washington|denzel|Is the son of a preacher and a beauty shop owner|Got a start on TV's "St. Elsewhere"|Coached football in "Remember the Titans"|Won Oscars for "Glory" and "Training Day"
Morgan Freeman||Appeared on "The Electric Company"|Learned to fly at 65|Drove Miss Daisy|Deep-voiced narrator of "The Shawshank Redemption"
`, false);

export const places = read(`
Paris||Has more than thirty bridges over its river|Locals carry a baguette home for dinner|The "Mona Lisa" lives here|The Eiffel Tower rises above it
Venice||Was a powerful republic for about a thousand years|Is known for blown glass and carnival masks|Has almost no cars|Gondolas glide along its canals
San Francisco|san fran|Its football team is named for gold seekers|Sourdough bread and thick fog are local specialties|Cable cars climb its steep hills|The Golden Gate Bridge leads into it
New Orleans|nola|Is famous for beignets and chicory coffee|Has streetcars, and cemeteries above the ground|Is the birthplace of jazz|Throws the Mardi Gras party
Rome||Legend says that twins raised by a wolf founded it|Visitors toss coins into a fountain|Has a whole tiny country inside it|Gladiators fought in its Colosseum
London||Has a railway system called the Tube|Black cabs and red buses fill its streets|Ravens guard its tower|Big Ben chimes here
Grand Canyon|the grand canyon|Mules carry visitors along its trails|The Havasupai people live here|The Colorado River carved it|Arizona's enormous natural wonder
Niagara Falls|niagara|People have gone over it in barrels|Has long been a honeymoon favorite|Sits on the border between New York and Ontario|A boat called the Maid of the Mist sailed beneath it
Yellowstone|yellowstone national park,yellowstone park|Lies on top of a sleeping supervolcano|Bison often stop the traffic|Became the first national park, in 1872|Old Faithful erupts here
Mount Rushmore|mt rushmore,rushmore|Took fourteen years to carve|Appears in the ending of "North by Northwest"|Stands in the Black Hills of South Dakota|Four presidents look out from the rock
Hawaii||Had its own kings and queens|Has active volcanoes|Welcomes visitors with a lei and "aloha"|The fiftieth state
Egypt||Its capital is Cairo|Its people once wrote with little pictures|Most of its people live along the Nile|Home of the Sphinx and the Pyramids
Sydney||Has a beach called Bondi|Is a big city, but not its country's capital|Hosted the Olympics in 2000|Its opera house looks like a row of sails
Las Vegas|vegas|Its name means "the meadows" in Spanish|Couples have been married here by Elvis|Sits in the Nevada desert|Its Strip is lined with casinos
New York|new york city,nyc,manhattan|Was once called New Amsterdam|Has five boroughs|Is nicknamed the Big Apple|The Statue of Liberty stands in its harbor
Stonehenge|stone henge|Stands on Salisbury Plain|Is lined up with the sunrise on the longest day|Is about five thousand years old|England's famous circle of giant stones
Great Wall of China|the great wall,great wall|Was built over many centuries|Sticky rice was mixed into some of its mortar|Has watchtowers along its length|Winds for thousands of miles near Beijing
Taj Mahal|the taj mahal|Took about twenty years to build|Stands in the city of Agra|Is made of white marble|An emperor built it in memory of his wife
Machu Picchu|machu pichu|Llamas graze on its terraces|Hiram Bingham made it famous in 1911|Sits high in the Andes|The Inca city in the clouds in Peru
Golden Gate Bridge|golden gate,the golden gate bridge|Its color is called International Orange|Opened in 1937|Often vanishes in the fog|The red suspension span at the mouth of San Francisco Bay
Athens||Is named for a goddess of wisdom|Held the first modern Olympics in 1896|Socrates asked his questions here|The Parthenon looks down over it
Key West||Six-toed cats roam a writer's old house here|Celebrates the sunset every evening|Is closer to Cuba than to Miami|The last stop at the southern tip of the Florida islands
Alcatraz||Its name comes from a Spanish word for a seabird|Al Capone stayed here, though not by choice|Sits in San Francisco Bay|The island prison known as the Rock
Savannah||Is laid out around leafy squares|Spanish moss hangs from its oaks|Forrest Gump sat on a bench here|Georgia's old port city
Tokyo||Was once called Edo|Has one of the busiest street crossings in the world|Hosted the Olympics in 1964|The capital of Japan
Santa Fe||Is the highest state capital in the country|Is full of adobe buildings and art galleries|Georgia O'Keeffe has a museum here|The capital of New Mexico
`, true);
