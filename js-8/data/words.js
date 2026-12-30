// Words and friendly clues, shared by the crossword and the secret word.
export const words = `
ACE|Highest card in many games
ANT|Tiny picnic visitor
BEE|Insect that makes honey
CAT|Pet that purrs
CUP|You drink tea from it
EGG|A hen lays one
HAT|It keeps your head warm
JAM|Sweet spread for toast
KEY|It opens a lock
OAK|Tree that grows from an acorn
OWL|Bird that hoots at night
PIE|Apple dessert with a crust
SEA|Where whales swim
SUN|It rises in the east
TEA|Drink made with a kettle
ZOO|Place to see lions and giraffes
BELL|It rings
BIRD|Animal with feathers
BOAT|It floats on a lake
BOOK|You read it, page by page
CAKE|Birthday treat with candles
COAT|You wear it when it is cold
CORN|Yellow vegetable on a cob
DEER|Forest animal with antlers
DOOR|You knock on it
DUCK|Bird that quacks
FARM|Where cows and chickens live
FIRE|It keeps the campers warm
FISH|Animal with fins
FROG|Green animal that croaks
GATE|Door in a garden fence
GOLD|Metal used for wedding rings
HARP|Instrument with many strings, often played by angels
KITE|Toy that flies on a string
LAKE|Water you can row across
LAMP|It lights up a room
LEAF|It falls from a tree in autumn
LION|King of the jungle
MILK|White drink from a cow
MOON|It glows in the night sky
NEST|A bird's home
PEAR|Green fruit, narrow at the top
POND|Small body of water for ducks
RAIN|Umbrella weather
RING|Jewelry for a finger
ROSE|Flower with thorns
SHOE|It goes on over a sock
SNOW|White flakes in winter
SOAP|It makes bubbles when you wash
SONG|You sing it
SOUP|Hot meal eaten with a spoon
STAR|It twinkles at night
SWAN|Graceful white bird with a long neck
TREE|It has a trunk and branches
WOOL|Yarn from a sheep
APPLE|Fruit that keeps the doctor away
BEACH|Sandy place by the sea
BERRY|Small juicy fruit, like a blue one or a straw one
BREAD|You slice it for toast
BROOM|You sweep the floor with it
BRUSH|Tool for hair or for paint
CANDY|Sweet Halloween treat
CHAIR|Seat with a back and four legs
CHESS|Board game with kings and queens
CLOCK|It tells the time
CLOUD|White and fluffy in the sky
CREAM|You might stir it into coffee
DAISY|White flower with a yellow center
DANCE|Move to the music
DREAM|It happens while you sleep
EAGLE|Large bird with a sharp beak and keen eyes
EARTH|The planet we live on
FENCE|It goes around a yard
FLOUR|Baker's white powder
FRUIT|Apples, pears and plums
GHOST|It says "boo"
GRAPE|Small fruit that grows in bunches
GRASS|A lawn is made of it
HEART|Valentine shape
HONEY|Sweet gift from the bees
HORSE|Animal you ride with a saddle
HOUSE|A family lives in it
JUICE|Orange drink at breakfast
LEMON|Sour yellow fruit
LIGHT|The opposite of dark
MAPLE|Tree that gives us syrup
MOUSE|Small animal that loves cheese
MUSIC|A band plays it
NURSE|Helper in a hospital
OCEAN|The Pacific is one
ONION|Chopping it makes you cry
OTTER|Playful river animal that floats on its back
PAINT|An artist puts it on a canvas
PANDA|Black and white bear
PAPER|You write on it
PARTY|Celebration with friends
PEACH|Fuzzy fruit with a pit
PEARL|Gem found in an oyster
PIANO|Instrument with black and white keys
PLANT|It needs soil, water and sun
PLATE|Dinner is served on it
QUEEN|She wears a crown
QUILT|Bed cover sewn from patches
RIVER|It flows to the sea
ROBIN|Bird with a red breast
SALAD|Bowl of lettuce and tomatoes
SHEEP|Woolly farm animal
SHELL|You find it on the beach
SHIRT|It has sleeves and buttons
SMILE|Happy look on a face
SNAIL|Slow animal that carries its home
SPOON|You eat soup with it
STORM|Weather with thunder and wind
SUGAR|It makes things sweet
SWING|Playground seat that goes back and forth
TABLE|You set it for dinner
TIGER|Big cat with stripes
TOAST|Warm, browned bread
TRAIN|It runs on tracks
TULIP|Spring flower famous in Holland
VIOLA|Instrument a little bigger than a violin
WATCH|You wear it on your wrist to tell time
WATER|You drink a glass of it
WHALE|Largest animal in the sea
WHEAT|Grain used to make flour
ZEBRA|Horse-like animal with stripes
BASKET|You carry a picnic in it
BUTTER|You spread it on bread
BUTTON|It fastens a shirt
CANDLE|It has a wick and a flame
CARROT|Orange vegetable that rabbits love
CASTLE|A king's stone home
CHEESE|Cheddar or Swiss
COFFEE|Morning drink made from beans
COOKIE|Sweet treat with chocolate chips
FLOWER|It blooms in the garden
FOREST|Place full of trees
GARDEN|Where you grow tomatoes and roses
GUITAR|Instrument with six strings
KETTLE|It whistles when the water boils
KITTEN|Baby cat
LADDER|You climb it, rung by rung
LETTER|You put it in an envelope
MITTEN|Glove without fingers
ORANGE|A fruit and a color
PARROT|Bird that can talk
PENCIL|You write with it, and it has an eraser
PEPPER|Salt's partner
PICNIC|Lunch on a blanket in the park
PILLOW|You rest your head on it at night
PUZZLE|A jigsaw is one
RABBIT|Long-eared animal that hops
SCHOOL|Where children learn
SPRING|Season after winter
SUMMER|Warmest season
TEAPOT|It has a spout and a handle
TURTLE|Slow animal with a shell
VIOLIN|Instrument played with a bow
WINDOW|You look out through it
WINTER|Coldest season
BALLOON|It floats at a birthday party
BLANKET|It keeps you warm in bed
CUPCAKE|Small treat with frosting
FEATHER|Light thing from a bird's wing
LANTERN|Light you can carry
MUFFINS|Blueberry treats baked in a tin
PANCAKE|Flat breakfast treat with syrup
POPCORN|Movie snack
RAINBOW|Colors in the sky after rain
SNOWMAN|He has a carrot nose
SUNRISE|The start of the day in the sky
TEACUPS|They sit on saucers
`.trim().split('\n').map((line) => { const [word, clue] = line.split('|'); return { word, clue }; });
