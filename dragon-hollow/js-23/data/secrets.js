// Fire Word answers, by level. Edit freely: any everyday word of the right length works.
const list = (text) => text.trim().toUpperCase().split(/\s+/);
export const secrets = [
  list(`fire wing tail cave gold nest moon star lava claw roar king tree frog bird cake ship snow rain wind milk book ball door
    lamp fish duck goat bear wolf lion crab seal shoe sock boot coat ring rose leaf seed corn bean pear plum lime kite drum bell
    song game doll jump swim sing play hide seek kind cozy warm cold blue pink gray gift card farm barn pond lake wave sand rock
    hill path road boat bike park swan deer foam hand foot nose chin knee soup rice meal fork dish cook chef note page desk quiz`),
  list(`flame scale cloud tower crown magic sword giant queen beach ocean river stone storm sunny windy snowy light night dream sleep
    story paper pizza bread toast honey apple grape peach lemon mango berry melon salad candy sugar juice water lunch snack spoon
    plate table chair couch house porch fence grass plant bloom daisy tulip shark whale otter tiger zebra horse sheep mouse puppy
    kitty bunny snail robin eagle goose camel panda koala llama smile laugh happy brave quiet quick green white black brown purse
    dress shirt shoes glove scarf piano flute dance music paint brush crayon train plane truck wagon wheel robot rocket space earth
    comet field trail woods maple acorn fairy witch ghost party candle games score sport skate climb march start finish clean fresh
    sweet spicy fuzzy funny silly lucky shiny round tiny fluff heart teeth thumb elbow uncle aunts baby twins class teach learn write
    spell ruler globe clock watch month today`).filter((w) => w.length === 5),
  list(`ember blaze knack quilt jumpy nymph vivid lunar solar orbit prism crypt vault ivory amber topaz onyx jewel hoard armor lance
    moat noble squire quest realm rogue siege wrath scorch torch smoky singe crisp glyph rhyme verse proud eager swift clever witty
    wacky zesty gloomy misty foggy swamp marsh cliff canyon ridge gorge slope chasm grove thorn cacao olive gecko viper
    cobra raven heron finch hyena lemur moose bison squid coral kayak canoe yacht ferry medal prize champ rival brawl sneak prowl
    pounce crawl creep swoop glide hover flick twirl whirl swirl knock crack chomp gulp snore yawn sigh growl howls giddy grump jolly
    merry plush cozy jazzy tempo banjo cello waltz tango disco salsa bagel broth curry pesto sushi wafer syrup cocoa mocha twist knots
    pixel logic riddle guess proof chalk easel mural badge kazoo ozone oasis igloo tunic cloak visor`).filter((w) => w.length === 5),
  // Legendary: rare letters, doubled letters and shapes that are hard to see coming.
  list(`abyss aglow aisle algae aloof attic axiom bayou bluff cynic daunt dizzy dodge dwarf eerie epoxy equip evoke fjord fizzy
    gauze ghoul gnome gnash guile haiku havoc hinge hippo idiom itchy jaunt jiffy judge kebab khaki kiosk knoll knead lanky lymph
    mimic mummy myrrh niche ninja nudge oddly onion piggy pixie plaza polyp puffy pygmy qualm quack quark queue quirk quoth rhino
    savvy scuba shrub skiff skunk squat swoon swath taboo tepid theme thyme trout truly tutor unify usurp utter vague vigor villa
    vinyl vogue waltz whack wharf whiff wince wryly xenon xylem yield zilch zippy zonal ivory ennui enzyme epoch elfin ethos exile
    fluff fussy gawky geyser glitz gummy hyena inkwell jumbo kudzu lilac maxim nanny ombre outdo pupil rebus sassy sixth
    snafu sooty sprig swami tacit tatty tibia topaz tizzy ultra unzip upper vexed video visor wacky woozy yucca zappy
    alibi amaze awake bacon baggy balmy beefy beige belly blimp blitz blurb blush bogus bongo booth bossy botch boxer brawn briny
    broom buddy buggy bulky bully bumpy bunch burly bushy bylaw cabby caper catty cheek chewy chime chirp cinch civic civil clack
    clump clunk comfy comic conch condo cough covet cramp crook crumb cubic cumin curly curvy daddy daffy dandy delve digit dingo
    ditch ditto diver dopey dough dowdy dozen dusty eject elude expel fancy fauna femur fetch fiber fifth fifty filth flaky fleet
    flunk foamy folly forty frizz frock froth frown fudge fungi funky furry gabby gaudy genie genre girth gizmo gloss gooey goofy
    gouge graph gravy groom gruff grunt guava guild guilt gumbo guppy gusty handy hatch haunt hazel hefty hilly hitch holly hound
    humid humor husky hutch icily icing inbox jelly jetty joker juicy juror kiwis kneed kneel kooky krill larva latch ledge leech
    lever lobby lofty loopy loyal lucid lurch macaw macho mirth mixer modem mooch moody mossy mover mucky muddy muggy mulch mushy
    musty needy nifty ninth notch nutty occur ought paddy parka patch penny peppy perky petty phony photo pinch piper pitch pivot
    pluck plumb plume plump poach pooch poppy pouch prank prawn primp privy probe prong proxy pudgy pulpy punch puree quell quill
    quota quote rally razor repel rigid roomy rowdy rugby runny rusty sappy scoff scoop scout sheen shirk shyly skulk skull slush
    smock sniff snoop snuff soggy spiky spook spool squad squib stash stiff stuff stung stunk swish swung tabby taffy tally tangy
    tasty taunt teddy tempt tenth thigh throb thump tonic totem toxic tract trawl trick troll tummy tweed twixt tying udder undue
    unfit unity valve venue verge vixen vocal vouch vowel vying waxen weave wedge whelk whine whisk whoop widow wimpy woody wordy
    woven wrong wrung yikes youth yummy`).filter((w) => w.length === 5),
].reduce((all, words) => [...all, [...new Set(words)].filter((w) => !all.flat().includes(w))], []); // each word once, at its first level
