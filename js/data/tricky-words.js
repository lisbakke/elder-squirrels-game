// Less everyday words with clues that take some thought, for the harder levels.
export const tricky = `
ARIA|Solo moment for a diva
ATLAS|Book for armchair travelers
ALIBI|"I was somewhere else," in court
AMBER|Fossilized resin, or the middle traffic light
ANVIL|Blacksmith's block
APRON|Cook's cover, or front of a stage
ARBOR|Shady spot under the vines
ATOLL|Ring of coral
AZURE|Color of a cloudless sky
BANJO|Bluegrass instrument with a drumlike body
BATON|Conductor's stick, or relay runner's
BRINE|Pickle's bath
BRIAR|Thorny patch
CAMEO|Carved brooch, or a brief film role
CANOE|It may be paddled or, comically, tipped
CEDAR|Fragrant wood for a closet
CELLO|Yo-Yo Ma's instrument
CIDER|Orchard drink that may be mulled
CLOVE|Garlic section, or a spice for ham
COMET|Halley's is a famous one
CORAL|Reef builder
CREST|Top of a wave or a hill
CUMIN|Earthy spice in chili and curry
DELTA|River's end, or letter after gamma
DEPOT|Old station
DIARY|Samuel Pepys kept one
DITTO|"Same here"
EASEL|It holds up a work in progress
EBONY|Ivory's partner
EPOCH|Notable stretch of history
ETUDE|Chopin piece for practice
FABLE|Aesop's specialty
FJORD|Norwegian inlet
FLINT|Spark producer
FLUTE|Woodwind, or champagne glass
FRESCO|Painting on wet plaster
GAVEL|It brings order to the court
GECKO|Lizard that can climb glass
GEODE|Dull rock with a sparkling heart
GLAZE|Shiny finish for a pot or a doughnut
GUAVA|Tropical fruit with pink flesh
HAIKU|Poem of seventeen syllables
HAVEN|Safe place
HEATH|Land where heather grows
HEDGE|Garden divider, or avoid a straight answer
HERON|Long-legged wader
HINGE|A door depends on it
IRONY|A fire station burning down, for example
IVORY|Old piano key material
KAYAK|Boat that reads the same in both directions
KIOSK|Newsstand, for one
KNEAD|Work the dough
KOALA|Eucalyptus eater
LATHE|Woodturner's machine
LILAC|Pale purple spring bloom
LLAMA|Andean pack animal
LOTUS|Water flower, or a yoga position
LYRIC|Cole Porter's line
MANOR|Lord's estate
MOCHA|Coffee meets chocolate
MOTIF|Repeating theme
NICHE|Recess in a wall, or a specialty
NYLON|Stocking material that debuted in 1940
OASIS|Welcome sight for a camel
OCTET|Two quartets
OLIVE|Martini garnish
OPERA|"Carmen" or "Tosca"
ORBIT|What the moon does around us
OUNCE|Sixteenth of a pound
PATIO|Place for a grill
PIVOT|Turn on one foot
PLAID|Tartan pattern
PLAZA|Town square in Madrid
POLKA|Dance, or a kind of dot
PRISM|It turns white light into a spectrum
PROSE|Not poetry
QUILL|Shakespeare's writing tool
QUOTA|Sales target
RAVEN|Poe's "Nevermore" bird
RELIC|Treasured object from the past
RHYME|What "moon" and "June" do
SALVE|Soothing ointment
SATIN|Smooth, glossy fabric
SEPIA|Tint of an old photograph
SONAR|How bats and submarines find their way
SONIC|Kind of boom
SPIRE|Church's highest point
SQUID|Ten-armed ink squirter
STOIC|Not one to complain
SYRUP|Waffle topping
TEMPO|Speed of a piece of music
THYME|Herb that sounds like a clock's subject
TOPAZ|November birthstone
TORSO|Statue without head or limbs
TROUT|Fly fisher's catch
TWEED|Scottish jacket fabric
VAULT|Bank's strong room, or gymnast's event
VERSE|What comes before the chorus
VISTA|Sweeping view
WALTZ|Dance in three-quarter time
WHARF|Where ships unload
WRIST|Watch's place
YACHT|Vessel in the America's Cup
YEAST|It gives bread its rise
ALTO|Voice below soprano
APEX|Highest point
DUET|Number for two
ECHO|Canyon's reply
ETCH|Cut into glass with acid
FERN|Shade plant with fronds
IRIS|Van Gogh flower, or part of the eye
LYNX|Wildcat with tufted ears
MYTH|Tale of Zeus or Thor
OBOE|Reed instrument that tunes the orchestra
OMEN|Sign of things to come
OPUS|Composer's numbered work
ORCA|Black and white hunter of the sea
SAGA|Long Norse tale
SLOE|Fruit that flavors a kind of gin
WREN|Small songbird, or the architect of St. Paul's
ZEST|Lemon peel, or great enthusiasm
ABACUS|Calculator with beads
ALMOND|Marzipan ingredient
BAMBOO|Panda's lunch
BISTRO|Small Paris restaurant
CACTUS|Prickly desert dweller
COBALT|Deep blue
ENIGMA|Puzzling person or thing
FALCON|Bird in a famous Bogart film title
GARLIC|Vampire repellent
GOBLET|Fancy drinking vessel
HAMMER|Tool, or a tiny bone in the ear
JIGSAW|Puzzle, or the tool that first cut it
LAGOON|Shallow water behind a reef
MARBLE|Michelangelo's "David" is made of it
MOSAIC|Picture made of little tiles
NUTMEG|Eggnog sprinkle
OYSTER|Pearl's birthplace
PARADE|Macy's Thanksgiving event
QUARTZ|Crystal that keeps a watch on time
RIDDLE|The Sphinx posed one
SONATA|Beethoven's "Moonlight," for one
TANGLE|Knitter's nuisance
THRONE|Royal seat
TUXEDO|Formal wear, or a black and white cat
VELVET|Plush fabric
WALNUT|Tree prized for furniture, or its nut
WILLOW|Weeping tree
ALMANAC|Yearly book of tides, sunrises and forecasts
CARAVAN|Line of camels
CRYPTIC|Hard to figure out
GONDOLA|Venetian taxi
ORCHARD|Where cider begins
PENGUIN|Bird in formal dress
SAFFRON|Costly spice from a crocus
SEXTANT|Sailor's instrument for reading the stars
TRELLIS|Climbing rose's support
VINTAGE|Wine's year
`.trim().split('\n').map((line) => { const [word, clue] = line.split('|'); return { word, clue }; });
