class FalloutHackingGame {
    constructor() {
        this.difficulty = 'novice';
        this.attempts = 4;
        this.maxAttempts = 4;
        this.correctPassword = '';
        this.passwordList = [];
        this.brackets = [];
        this.gameState = 'menu'; // menu, playing, success, failure
        this.selectedWords = [];
        
        this.difficultySettings = {
            novice: { wordLength: 4, wordCount: 12, attempts: 4 },
            advanced: { wordLength: 5, wordCount: 15, attempts: 4 },
            expert: { wordLength: 6, wordCount: 18, attempts: 4 },
            master: { wordLength: 7, wordCount: 20, attempts: 4 }
        };
        
        this.wordLists = {
            4: [ 'DOOR', 'LOCK', 'CODE', 'SAFE', 'BANK', 'CASH', 'GOLD', 'FIRE', 'WALL', 'GATE', 'PASS', 'WORD', 'TEST', 'HACK', 'BOMB', 'CORE', 'DATA', 'FILE', 'HELP', 'JAVA', 'KILL', 'LINK', 'MAIN', 'NAME', 'OPEN', 'PIPE', 'QUIT', 'READ', 'SAVE', 'TEXT', 'USER', 'VIEW', 'WARN', 'ZERO', 'BETA', 'CALL', 'DRAW', 'EDIT', 'FIND', 'GAME', 'HOST', 'INFO', 'JUNK', 'KEEP', 'LOAD', 'MODE', 'NEXT', 'OVER', 'PAGE', 'QUIZ', 'REST', 'SEND', 'TASK', 'UNIT', 'VARY', 'WANT', 'YEAR', 'ZONE', 'ABLE', 'BEST', 'CARE', 'DARK', 'EACH', 'FAST', 'GOOD', 'HIGH', 'INTO', 'JUST', 'LAST', 'MOST', 'NEED', 'ONLY', 'PLAN', 'SAME', 'TAKE', 'USED', 'VERY', 'BALL', 'BEAM', 'BEAR', 'BEAT', 'BEER', 'BELL', 'BEND', 'BENT', 'BIKE', 'BIRD', 'BLOW', 'BLUE', 'BOAT', 'BODY', 'BONE', 'BOOK', 'BOOM', 'BOOT', 'BORE', 'BORN', 'BOTH', 'BOWL', 'BULK', 'BURN', 'BURY', 'BUSH', 'BUSY', 'CALM', 'CAME', 'CAMP', 'CARD', 'CASE', 'CAST', 'CAVE', 'CELL', 'CHAT', 'CHEF', 'CHIN', 'CHIP', 'CHOP', 'CITY', 'CLAD', 'CLAP', 'CLAY', 'CLIP', 'CLUB', 'CLUE', 'COAL', 'COAT', 'COIN', 'COLD', 'COME', 'COOK', 'COOL', 'COPE', 'COPY', 'CORD', 'CORK', 'CORN', 'COST', 'COZY', 'CRAB', 'CROP', 'CUBE', 'CURE', 'CURL', 'CURT', 'CUTE', 'CUTS', 'DAMP', 'DARE', 'DART', 'DASH', 'DATE', 'DAWN', 'DAYS', 'DEAD', 'DEAF', 'DEAL', 'DEAR', 'DEBT', 'DECK', 'DEEP', 'DEER', 'DENY', 'DESK', 'DIAL', 'DICE', 'DIED', 'DIET', 'DIME', 'DINE', 'DING', 'DINT', 'DIRE', 'DIRT', 'DISC', 'DISH', 'DIVE', 'DOCK', 'DOES', 'DOGS', 'DONE', 'DOSE', 'DOTS', 'DOVE', 'DOWN', 'DRAG', 'DREW', 'DROP', 'DRUG', 'DRUM', 'DUAL', 'DUCK', 'DUDE', 'DUEL', 'DUES', 'DUET', 'DULL', 'DUMB', 'DUNE', 'DUNK', 'DUSK', 'DUST', 'DUTY', 'EARN', 'EARS', 'EASE', 'EAST', 'EASY', 'EATS', 'ECHO', 'EDGE', 'EGGS', 'EIGH', 'ELSE', 'EMIT', 'ENDS', 'ENVY', 'EPIC', 'EVEN', 'EVER', 'EVIL', 'EXAM', 'EXIT', 'EYES', 'FACE', 'FACT', 'FADE', 'FAIL', 'FAIR', 'FALL', 'FAME', 'FANG', 'FANS', 'FARE', 'FARM', 'FATE', 'FAWN', 'FEAR', 'FEAT', 'FEED', 'FEEL', 'FEET', 'FELL', 'FELT', 'FERN', 'FILL', 'FILM', 'FINE', 'FIRM', 'FISH', 'FIST', 'FITS', 'FIVE', 'FLAG', 'FLAT', 'FLAW', 'FLEA', 'FLEW', 'FLIP', 'FLOW', 'FLUE', 'FLUX', 'FOAM', 'FOLD', 'FOLK', 'FOND', 'FONT', 'FOOD', 'FOOL', 'FOOT', 'FORD', 'FORE', 'FORK', 'FORM', 'FORT', 'FOUR', 'FREE', 'FROG', 'FROM', 'FUEL', 'FULL', 'FUME', 'FUND', 'FUNK', 'FURY', 'FUSE', 'FUSS', 'GAIN', 'GANG', 'GAPS', 'GAVE', 'GAZE', 'GEAR', 'GEMS', 'GIFT', 'GIRL', 'GIVE', 'GLAD', 'GLOW', 'GLUE', 'GOAL', 'GOAT', 'GODS', 'GOLF', 'GONE', 'GOOF', 'GORE', 'GOWN', 'GRAB', 'GRAM', 'GRAY', 'GREW', 'GRID', 'GRIM', 'GRIN', 'GRIP', 'GROW', 'GULF', 'GULL', 'GUNS', 'GUSH', 'GUST', 'GUTS', 'GUYS', 'GYRO', 'HAIL', 'HAIR', 'HALF', 'HALL', 'HALT', 'HAND', 'HANG', 'HARD', 'HARM', 'HARP', 'HASH', 'HATE', 'HATS', 'HAVE', 'HAWK', 'HAZE', 'HEAD', 'HEAL', 'HEAR', 'HEAT', 'HEEL', 'HELD', 'HELL', 'HEMP', 'HERB', 'HERE', 'HIDE', 'HILL', 'HINT', 'HIRE', 'HISS', 'HITS', 'HIVE', 'HOAX', 'HOLD', 'HOLE', 'HOME', 'HOOD', 'HOOF', 'HOOK', 'HOOP', 'HOOT', 'HOPE', 'HORN', 'HOSE', 'HOUR', 'HOWL', 'HUGE', 'HULL', 'HUMB', 'HUNT', 'HURT', 'HUSH', 'HUTS', 'HYDE', 'HYMN', 'ICON', 'IDEA', 'IDLE', 'IDOL', 'IRON', 'ITEM', 'JACK', 'JADE', 'JAIL', 'JARS', 'JAWS', 'JAZZ', 'JERK', 'JEST', 'JETS', 'JIVE', 'JOBS', 'JOGS', 'JOIN', 'JOKE', 'JOLT', 'JOTS', 'JOVE', 'JUDO', 'JUMP', 'JUNE', 'JURY', 'KELP', 'KEPT', 'KICK', 'KIDS', 'KILN', 'KILO', 'KIND', 'KING', 'KINK', 'KISS', 'KITE', 'KITS', 'KITT', 'KNEE', 'KNEW', 'KNIT', 'KNOB', 'KNOT', 'KNOW', 'LACE', 'LACK', 'LACY', 'LADY', 'LAID', 'LAIR', 'LAKE', 'LAMB', 'LAME', 'LAMP', 'LAND', 'LANE', 'LANK', 'LARD', 'LARK', 'LASH', 'LASS', 'LATE', 'LATH', 'LAUD', 'LAVA', 'LAWN', 'LAWS', 'LAYS', 'LAZY', 'LEAD', 'LEAF', 'LEAK', 'LEAN', 'LEAP', 'LEAR', 'LEEK', 'LEER', 'LEFT', 'LEGS', 'LEND', 'LENS', 'LENT', 'LESS', 'LEST', 'LETS', 'LIAR', 'LICE', 'LICK', 'LIDD', 'LIES', 'LIFE', 'LIFT', 'LIKE', 'LILT', 'LILY', 'LIME', 'LIND', 'LINE', 'LINT', 'LION', 'LIPS', 'LIRA', 'LIRE', 'LISP', 'LIST', 'LIVE', 'LOAF', 'LOAN', 'LOBE', 'LOFT', 'LOGE', 'LOGS', 'LOIN', 'LONE', 'LONG', 'LOOK', 'LOOM', 'LOON', 'LOOP', 'LOOT', 'LORD', 'LORE', 'LOSE', 'LOSS', 'LOST', 'LOTS', 'LOUD', 'LOVE', 'LOWE', 'LUCK', 'LUGS', 'LULL', 'LULU', 'LUMP', 'LUNG', 'LURE', 'LURK', 'LUSH', 'LUST', 'LUTE', 'LUXE', 'LYRE', 'MACE', 'MADE', 'MAGE', 'MAGI', 'MAID', 'MAIL', 'MAIM', 'MALE', 'MALL', 'MALT', 'MAMA', 'MANE', 'MANY', 'MAPS', 'MARE', 'MARK', 'MARS', 'MART', 'MASH', 'MASK', 'MASS', 'MAST', 'MATE', 'MATH', 'MAUL', 'MAZE', 'MEAD', 'MEAL', 'MEAN', 'MEAT', 'MEEK', 'MEET', 'MELT', 'MEMO', 'MEND', 'MENU', 'MERE', 'MESH', 'MESS', 'MICE', 'MILD', 'MILE', 'MILK', 'MILL', 'MILT', 'MIME', 'MIND', 'MINE', 'MINT', 'MISS', 'MIST', 'MITE', 'MITT', 'MOAN', 'MOAT', 'MOCK', 'MOLD', 'MOLE', 'MOLT', 'MONK', 'MOOD', 'MOON', 'MOOR', 'MOOT', 'MORN', 'MOSS', 'MOTH', 'MOVE', 'MUCH', 'MUCK', 'MUDD', 'MUFF', 'MULE', 'MULL', 'MURK', 'MUSE', 'MUSH', 'MUSK', 'MUST', 'MUTE', 'MUTT', 'MYTH', 'NAIL', 'NAPE', 'NAPS', 'NARY', 'NAVY', 'NEAR', 'NEAT', 'NECK', 'NEST', 'NETS', 'NEWS', 'NEWT', 'NICE', 'NICK', 'NINE', 'NIPS', 'NITS', 'NOEL', 'NONE', 'NOON', 'NORM', 'NOSE', 'NOSY', 'NOTE', 'NOUN', 'NOVA', 'NUDE', 'NUKE', 'NULL', 'NUMB', 'NUNS', 'NUTS', 'OAKS', 'OARS', 'OATH', 'OATS', 'OBEY', 'ODDS', 'ODES', 'ODOR', 'OFFS', 'OILS', 'OILY', 'OINK', 'OKAY', 'OLDS', 'OLEO', 'OMEN', 'OMIT', 'ONCE', 'ONES', 'ONTO', 'ONUS', 'OOPS', 'OOTS', 'OOZE', 'OOZY', 'OPAL', 'OPUS', 'ORAL', 'ORBS', 'ORES', 'ORGY', 'OUCH', 'OURS', 'OUST', 'OUTS', 'OUZO', 'OVAL', 'OVEN', 'OWED', 'OWES', 'OWLS', 'OWNS', 'PACE', 'PACK', 'PACT', 'PADS', 'PAID', 'PAIL', 'PAIN', 'PAIR', 'PALE', 'PALM', 'PALS', 'PANE', 'PANG', 'PANS', 'PANT', 'PAPA', 'PARE', 'PARK', 'PART', 'PATE', 'PATH', 'PAVE', 'PAWS', 'PAYS', 'PEAK', 'PEAR', 'PEAS', 'PECK', 'PEEK', 'PEEL', 'PEER', 'PEGS', 'PELT', 'PENS', 'PENT', 'PEPE', 'PERK', 'PERT', 'PEST', 'PETS', 'PICK', 'PICS', 'PIED', 'PIER', 'PIES', 'PIGS', 'PIKE', 'PILE', 'PILL', 'PIMP', 'PINE', 'PING', 'PINK', 'PINS', 'PINT', 'PIPS', 'PISS', 'PITS', 'PITY', 'PIXY', 'PLAN', 'PLAY', 'PLOT', 'PLOW', 'PLUG', 'PLUM', 'PLUS', 'POCK', 'PODS', 'POEM', 'POET', 'POGO', 'POIS', 'POKE', 'POLE', 'POLK', 'POLL', 'POLO', 'POLY', 'POND', 'PONY', 'POOF', 'POOL', 'POOP', 'POOR', 'POPE', 'PORE', 'PORK', 'PORT', 'POSE', 'POSH', 'POST', 'POTS', 'POUR', 'POUT', 'POWE', 'POWS', 'PRAM', 'PRAY', 'PREP', 'PREY', 'PRIG', 'PRIM', 'PROP', 'PROS', 'PROW', 'PUBS', 'PUDS', 'PUFF', 'PUGS', 'PUKE', 'PULL', 'PUMP', 'PUNK', 'PUNS', 'PUNT', 'PUNY', 'PURE', 'PURR', 'PUSH', 'PUSS', 'PUTS', 'PUTT', 'PYRE', 'QUAD', 'QUAG', 'QUAI', 'QUAY', 'QUEE', 'QUID', 'QUIN', 'QUIP', 'RACE', 'RACK', 'RACY', 'RADS', 'RAFT', 'RAGE', 'RAGS', 'RAID', 'RAIL', 'RAIN', 'RAKE', 'RAMP', 'RANG', 'RANK', 'RANT', 'RARE', 'RASH', 'RATE', 'RATS', 'RAVE', 'RAYS', 'RAZE', 'REAL', 'REAM', 'REAP', 'REAR', 'REED', 'REEF', 'REEL', 'REFS', 'REIN', 'RELY', 'RENT', 'RICE', 'RICH', 'RICK', 'RIDE', 'RIDS', 'RIFE', 'RIFT', 'RIGS', 'RIME', 'RIMS', 'RIND', 'RING', 'RINK', 'RINS', 'RIPE', 'RIPS', 'RISE', 'RISK', 'RITE', 'RITS', 'RIVE', 'ROAD', 'ROAM', 'ROAR', 'ROBE', 'ROCK', 'RODE', 'RODS', 'ROLE', 'ROLL', 'ROMP', 'ROOF', 'ROOM', 'ROOT', 'ROPE', 'ROSE', 'ROSY', 'ROTE', 'ROTS', 'ROUT', 'ROVE', 'ROWS', 'RUBE', 'RUBY', 'RUCK', 'RUDE', 'RUFF', 'RUGS', 'RUIN', 'RULE', 'RULY', 'RUMP', 'RUNG', 'RUNS', 'RUNT', 'RUSE', 'RUSH', 'RUST', 'RUTS', 'RYES', 'SACK', 'SACS', 'SADE', 'SADL', 'SAGA', 'SAGE', 'SAGS', 'SAID', 'SAIL', 'SAKE', 'SALE', 'SALT', 'SAND', 'SANE', 'SANG', 'SANK', 'SAPS', 'SARI', 'SASH', 'SASS', 'SATE', 'SAWS', 'SAYS', 'SCAB', 'SCAN', 'SCAR', 'SCAT', 'SCOT', 'SCUD', 'SCUM', 'SEAL', 'SEAM', 'SEAR', 'SEAS', 'SEAT', 'SECS', 'SEED', 'SEEK', 'SEEM', 'SEEN', 'SEEP', 'SEER', 'SEES', 'SELF', 'SELL', 'SENT', 'SERF', 'SERV', 'SETA', 'SETS', 'SEWN', 'SEWS', 'SEXY', 'SHAD', 'SHAG', 'SHAM', 'SHAW', 'SHAY', 'SHEA', 'SHED', 'SHIM', 'SHIN', 'SHIP', 'SHIT', 'SHOE', 'SHOO', 'SHOP', 'SHOT', 'SHOW', 'SHUN', 'SHUT', 'SICK', 'SIDE', 'SIFT', 'SIGH', 'SIGN', 'SILK', 'SILL', 'SILO', 'SILT', 'SIME', 'SINE', 'SING', 'SINK', 'SINS', 'SIPS', 'SIRE', 'SIRS', 'SITE', 'SITS', 'SIZE', 'SIZY', 'SKEW', 'SKID', 'SKIM', 'SKIN', 'SKIP', 'SKIS', 'SKIT', 'SKUA', 'SLAB', 'SLAG', 'SLAM', 'SLAP', 'SLAT', 'SLAV', 'SLAY', 'SLED', 'SLEW', 'SLID', 'SLIM', 'SLIP', 'SLIT', 'SLOB', 'SLOG', 'SLOP', 'SLOT', 'SLOW', 'SLUG', 'SLUM', 'SLUR', 'SLUT', 'SMOG', 'SMUG', 'SNAG', 'SNAP', 'SNIP', 'SNOB', 'SNOW', 'SNUB', 'SNUG', 'SOAK', 'SOAP', 'SOAR', 'SOBS', 'SOCK', 'SODA', 'SODS', 'SOFA', 'SOFT', 'SOIL', 'SOLD', 'SOLE', 'SOLI', 'SOLO', 'SOME', 'SONG', 'SONS', 'SOON', 'SOOT', 'SORE', 'SORT', 'SOTS', 'SOUL', 'SOUP', 'SOUR', 'SOWN', 'SOWS', 'SOYA', 'SPAN', 'SPAR', 'SPAS', 'SPAT', 'SPAY', 'SPAZ', 'SPEC', 'SPED', 'SPEW', 'SPIN', 'SPIT', 'SPOT', 'SPRY', 'SPUD', 'SPUN', 'SPUR', 'STAB', 'STAG', 'STAR', 'STAY', 'STEM', 'STEP', 'STEW', 'STIR', 'STOA', 'STOB', 'STOP', 'STOW', 'STUB', 'STUD', 'STUN', 'STYE', 'SUBS', 'SUCH', 'SUDS', 'SUED', 'SUER', 'SUES', 'SUET', 'SUIT', 'SULK', 'SUMS', 'SUNG', 'SUNK', 'SUNS', 'SUPS', 'SURF', 'SUSP', 'SWAB', 'SWAG', 'SWAM', 'SWAN', 'SWAP', 'SWAT', 'SWAY', 'SWIG', 'SWIM', 'SWUM', 'TABS', 'TACK', 'TACT', 'TAGS', 'TAIL', 'TAKE', 'TALE', 'TALK', 'TALL', 'TAME', 'TAMP', 'TANK', 'TANS', 'TAPE', 'TAPS', 'TARE', 'TARN', 'TARO', 'TARP', 'TARS', 'TART', 'TASS', 'TATE', 'TAUT', 'TAVS', 'TAWS', 'TAXI', 'TEAL', 'TEAM', 'TEAR', 'TEAS', 'TEAT', 'TECH', 'TEED', 'TEEM', 'TEEN', 'TEES', 'TELL', 'TEND', 'TENS', 'TENT', 'TERM', 'TERN', 'THAN', 'THAT', 'THAW', 'THEE', 'THEM', 'THEN', 'THEY', 'THIN', 'THIS', 'THUD', 'THUG', 'THUS', 'TICK', 'TIDE', 'TIDY', 'TIED', 'TIER', 'TIES', 'TILE', 'TILL', 'TILT', 'TIME', 'TINE', 'TINS', 'TINT', 'TINY', 'TIPS', 'TIRE', 'TITS', 'TOAD', 'TOBY', 'TODD', 'TOED', 'TOES', 'TOFF', 'TOFU', 'TOGA', 'TOGS', 'TOIL', 'TOKE', 'TOLD', 'TOLL', 'TOMB', 'TONE', 'TONG', 'TONS', 'TONY', 'TOOK', 'TOOL', 'TOON', 'TOOT', 'TOPS', 'TORE', 'TORN', 'TORY', 'TOSS', 'TOTS', 'TOUR', 'TOUT', 'TOWN', 'TOWS', 'TOYS', 'TRAM', 'TRAP', 'TRAY', 'TREE', 'TREK', 'TRIG', 'TRIM', 'TRIO', 'TRIP', 'TROD', 'TROT', 'TROY', 'TRUE', 'TUBA', 'TUBE', 'TUBS', 'TUCK', 'TUFT', 'TUNA', 'TUNE', 'TUNS', 'TURF', 'TURN', 'TUSK', 'TUTS', 'TUTU', 'TWAS', 'TWAT', 'TWEE', 'TWIG', 'TWIN', 'TWIT', 'TWOS', 'TYKE', 'TYPE', 'TYPO', 'TYRE', 'TYRO', 'UGLY', 'UNDO', 'UNTO', 'UPON', 'URGE', 'URNS', 'USES', 'UTAH', 'VAIN', 'VALE', 'VANE', 'VANS', 'VASE', 'VAST', 'VATS', 'VEAL', 'VEER', 'VEIL', 'VEIN', 'VEND', 'VENT', 'VERB', 'VEST', 'VETO', 'VETS', 'VICE', 'VINE', 'VINO', 'VIOL', 'VIRT', 'VISA', 'VISE', 'VITA', 'VIVA', 'VIVE', 'VOID', 'VOLT', 'VOTE', 'VOWS', 'WADE', 'WAFT', 'WAGE', 'WAGS', 'WAIF', 'WAIL', 'WAIT', 'WAKE', 'WALE', 'WALK', 'WALT', 'WAND', 'WANE', 'WARD', 'WARE', 'WARM', 'WARP', 'WART', 'WASH', 'WAST', 'WATE', 'WAVE', 'WAVY', 'WAWS', 'WAXY', 'WAYS', 'WEAK', 'WEAL', 'WEAN', 'WEAR', 'WEED', 'WEEK', 'WEEN', 'WEEP', 'WEIR', 'WELD', 'WELL', 'WELT', 'WENT', 'WEPT', 'WERE', 'WERT', 'WEST', 'WETS', 'WHAM', 'WHAT', 'WHEE', 'WHEN', 'WHET', 'WHEW', 'WHEY', 'WHIG', 'WHIM', 'WHIP', 'WHIR', 'WHIT', 'WHIZ', 'WHOA', 'WHOM', 'WICK', 'WIDE', 'WIFE', 'WIGS', 'WILD', 'WILE', 'WILL', 'WILT', 'WILY', 'WIMP', 'WIND', 'WINE', 'WING', 'WINK', 'WINS', 'WIPE', 'WIRE', 'WIRY', 'WISE', 'WISH', 'WISP', 'WIST', 'WITS', 'WIVE', 'WOAD', 'WOES', 'WOGS', 'WOKE', 'WOLD', 'WOLF', 'WOMB', 'WONT', 'WOOD', 'WOOF', 'WOOL', 'WOOS', 'WOOT', 'WORE', 'WORK', 'WORM', 'WORN', 'WORT', 'WOVE', 'WOWS', 'WRAP', 'WREN', 'WRIT', 'WYCH', 'WYES', 'WYTE', 'YACK', 'YAGI', 'YAKS', 'YALE', 'YAMS', 'YANG', 'YANK', 'YAPS', 'YARD', 'YARE', 'YARN', 'YAWL', 'YAWN', 'YAWS', 'YAYS', 'YEAH', 'YEAR', 'YEAS', 'YELL', 'YELP', 'YENS', 'YETI', 'YEWS', 'YIDS', 'YINS', 'YIPE', 'YIPS', 'YIRR', 'YODS', 'YOGI', 'YOKE', 'YOLK', 'YOND', 'YORE', 'YOUR', 'YOUS', 'YOWL', 'YOWS', 'YUAN', 'YUCA', 'YUCK', 'YUGA', 'YUKE', 'YULE', 'YUMY', 'YURT', 'YUTZ', 'YVES', 'ZAGS', 'ZANY', 'ZAPS', 'ZARF', 'ZEAL', 'ZEBU', 'ZEDS', 'ZEES', 'ZEIN', 'ZERO', 'ZEST', 'ZETA', 'ZIGS', 'ZILL', 'ZINC', 'ZINE', 'ZING', 'ZINS', 'ZIPS', 'ZITS', 'ZIZZ', 'ZONE', 'ZONK', 'ZOOM', 'ZOOS', 'ZORI', 'ZOUK', 'ZULU', 'ZUNI', 'ZURF', 'ZYME'],
            5: ['LOGIN', 'ADMIN', 'GUARD', 'ALERT', 'ALARM', 'BLOCK', 'CHECK', 'CRASH', 'DEBUG', 'ERROR', 'FAULT', 'FIXED', 'HACKS', 'JUMPS', 'KILLS', 'LOCKS', 'MATCH', 'PATCH', 'QUICK', 'RESET', 'SAFER', 'TRACE', 'UNLOCK', 'VALID', 'WATCH', 'YIELD', 'ZONES', 'ABORT', 'BUILD', 'CACHE', 'DIGIT', 'EMPTY', 'FOCUS', 'GUIDE', 'HOVER', 'INPUT', 'JOINT', 'KNOBS', 'LIGHT', 'MAGIC', 'NOISE', 'OUTER', 'POWER', 'QUEUE', 'RADIO', 'SCOPE', 'TOTAL', 'UNION', 'VALUE', 'WIDTH', 'YELLS', 'ZEROS', 'ABOUT', 'BOUND', 'CLEAN', 'DENSE', 'EQUAL', 'FALSE', 'GRANT', 'HANDS', 'INDEX', 'JUMBO', 'KNIFE', 'LARGE', 'MIXED', 'NORTH', 'OTHER', 'PAPER', 'QUERY', 'RANGE', 'SHEET', 'THREE', 'UNDER', 'VITAL', 'WORLD', 'YOUTH', 'ZEBRA'],
            6: ['SECURE', 'SYSTEM', 'MASTER', 'BYPASS', 'CANCEL', 'CHANGE', 'CLEAR', 'CLOSED', 'DANGER', 'DELETE', 'DENIED', 'DETECT', 'ENABLE', 'ENCODE', 'EXPORT', 'FILTER', 'FINDER', 'FIXING', 'GLOBAL', 'HACKER', 'HIDDEN', 'IMPORT', 'INSERT', 'KERNEL', 'LATEST', 'LOCKED', 'LOGINS', 'MANUAL', 'MARKER', 'NUMBER', 'ONLINE', 'OPENED', 'PARSER', 'PREFIX', 'PROTECT', 'QUERIES', 'RANDOM', 'REBOOT', 'REMOVE', 'REPAIR', 'RESCAN', 'RESULT', 'RETURN', 'SAVING', 'SCANER', 'SEARCH', 'SELECT', 'SIGNAL', 'SOURCE', 'STATUS', 'STORED', 'SUPPLY', 'SWITCH', 'TARGET', 'TIMING', 'UNLOCK', 'UPDATE', 'UPLOAD', 'USERID', 'VERIFY', 'WARNER', 'WINDOW', 'WORKER', 'WRITER', 'ABOUT', 'BEFORE', 'CALLED', 'DURING', 'EVERY', 'FAMILY', 'GIVING', 'HAPPEN', 'INSIDE', 'JUNIOR', 'KINDLE', 'LITTLE', 'MOTHER', 'NEVER', 'OFFICE', 'PERSON', 'QUICK', 'REACH', 'SISTER', 'THINK', 'UNITED', 'VISION', 'WOMAN', 'YELLOW', 'ZEBRA', 'ACCEPT', 'BETTER', 'CHANGE', 'DANGER', 'EVERY', 'FATHER', 'GROUND', 'HAPPEN', 'INSIDE', 'JUNIOR', 'KINDLE', 'LITTLE', 'MOTHER', 'NEVER', 'OFFICE', 'PERSON', 'QUICK', 'REACH', 'SISTER', 'THINK', 'UNITED', 'VISION', 'WOMAN', 'YELLOW', 'ZEBRA'],
            7: ['HACKING', 'TERMINAL', 'PROTOCOL', 'SECURITY', 'PASSWORD', 'FIREWALL', 'NETWORK', 'SYSTEMS', 'PROGRAM', 'COMMAND', 'CONTROL', 'ACCESS', 'BYPASS', 'CANCEL', 'CHANGED', 'CLEARED', 'CLOSING', 'DANGERS', 'DELETED', 'DENYING', 'DETECTS', 'ENABLED', 'ENCODED', 'EXPORTS', 'FILTERS', 'FINDERS', 'FIXINGS', 'GLOBALS', 'HACKERS', 'HIDDENS', 'IMPORTS', 'INSERTS', 'KERNELS', 'LATEST', 'LOCKING', 'LOGINED', 'MANUALS', 'MARKERS', 'NUMBERS', 'ONLINED', 'OPENING', 'PARSERS', 'PREFIXS', 'PROTECTS', 'QUERIES', 'RANDOMS', 'REBOOTS', 'REMOVES', 'REPAIRS', 'RESCANS', 'RESULTS', 'RETURNS', 'SAVINGS', 'SCANERS', 'SEARCHS', 'SELECTS', 'SIGNALS', 'SOURCES', 'STATUSS', 'STOREDS', 'SUPPLYS', 'SWITCHS', 'TARGETS', 'TIMINGS', 'UNLOCKS', 'UPDATES', 'UPLOADS', 'USERIDS', 'VERIFYS', 'WARNERS', 'WINDOWS', 'WORKERS', 'WRITERS', 'ABOUT', 'BEFORE', 'BETWEEN', 'CALLING', 'DURING', 'EVERY', 'FAMILY', 'GIVING', 'HAPPEN', 'INSIDE', 'JUNIOR', 'KINDLE', 'LITTLE', 'MOTHER', 'NEVER', 'OFFICE', 'PERSON', 'QUICK', 'REACH', 'SISTER', 'THINK', 'UNITED', 'VISION', 'WOMAN', 'YELLOW', 'ZEBRA', 'ACCEPT', 'BETTER', 'CHANGE', 'DANGER', 'EVERY', 'FATHER', 'GROUND', 'HAPPEN', 'INSIDE', 'JUNIOR', 'KINDLE', 'LITTLE', 'MOTHER', 'NEVER', 'OFFICE', 'PERSON', 'QUICK', 'REACH', 'SISTER', 'THINK', 'UNITED', 'VISION', 'WOMAN', 'YELLOW', 'ZEBRA']
        };
        
        this.garbageChars = '!@#$%^&*()_+-=[]{}|;:\'",./<>?~`\\|ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        
        // Лорные фразы для вставки в мусор
        this.lorePhrases = [
            'VAULT-TEC', 'RADIATION', 'NUCLEAR', 'FALLOUT', 'WAR', '2077', 'EXPERIMENT', 'OVERSIGHT', 'GECK', 'PIP-BOY', 'NUKA-COLA', 'BOTTLE-CAPS', 'SUPER-MUTANT', 'GHOUL', 'DEATHCLAW', 'BROTHERHOOD', 'ENCLAVE', 'NCR', 'LEGION', 'VAULT-DWELLER', 'WANDERER', 'SURVIVOR', 'WARRIOR', 'SCAVENGER', 'RAIDER', 'MERCHANT', 'DOCTOR', 'SCIENTIST', 'ENGINEER', 'SOLDIER', 'GUARD', 'ADMIN', 'OVERSIGHT', 'EXPERIMENT', 'CONTROL', 'GROUP', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'
        ];
        this.bracketPairs = ['()', '[]', '{}', '<>'];
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.newGame();
    }
    
    bindEvents() {
        document.getElementById('newGameBtn').addEventListener('click', () => this.newGame());
        document.getElementById('difficultyBtn').addEventListener('click', () => this.toggleDifficultySelector());
        
        document.querySelectorAll('.diff-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.setDifficulty(e.target.dataset.diff));
        });
    }
    
    toggleDifficultySelector() {
        const selector = document.getElementById('difficultySelector');
        selector.style.display = selector.style.display === 'none' ? 'flex' : 'none';
    }
    
    setDifficulty(diff) {
        this.difficulty = diff;
        document.getElementById('difficulty').textContent = diff.toUpperCase();
        document.querySelectorAll('.diff-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.diff === diff);
        });
        this.toggleDifficultySelector();
        this.newGame();
    }
    
    newGame() {
        this.gameState = 'playing';
        this.attempts = this.difficultySettings[this.difficulty].attempts;
        this.maxAttempts = this.attempts;
        this.selectedWords = [];
        this.brackets = [];
        
        this.generatePasswords();
        this.renderHackingArea();
        this.updateUI();
        this.hideStatus();
        
        // Временно показываем правильный пароль для отладки
        console.log('Правильный пароль:', this.correctPassword);
        console.log('Список паролей:', this.passwordList);
    }
    
    generatePasswords() {
        const settings = this.difficultySettings[this.difficulty];
        const wordLength = settings.wordLength;
        const wordCount = settings.wordCount;
        
        // Выбираем случайные слова нужной длины
        const availableWords = this.wordLists[wordLength].filter(word => word.length === wordLength);
        this.passwordList = [];
        
        // Сначала выбираем правильный пароль
        this.correctPassword = availableWords[Math.floor(Math.random() * availableWords.length)];
        this.passwordList.push(this.correctPassword);
        
        // Затем добавляем остальные слова
        for (let i = 1; i < wordCount; i++) {
            let randomWord;
            do {
                randomWord = availableWords[Math.floor(Math.random() * availableWords.length)];
            } while (this.passwordList.includes(randomWord));
            this.passwordList.push(randomWord);
        }
        
        // Перемешиваем список, чтобы правильный пароль не всегда был первым
        for (let i = this.passwordList.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.passwordList[i], this.passwordList[j]] = [this.passwordList[j], this.passwordList[i]];
        }
        
        // Генерируем скобки
        this.generateBrackets();
    }
    
    generateBrackets() {
        this.brackets = [];
        const bracketCount = Math.floor(Math.random() * 3) + 2; // 2-4 пары скобок
        
        for (let i = 0; i < bracketCount; i++) {
            const pair = this.bracketPairs[Math.floor(Math.random() * this.bracketPairs.length)];
            this.brackets.push({
                open: pair[0],
                close: pair[1],
                used: false,
                position: Math.floor(Math.random() * 1000) // Случайная позиция для размещения
            });
        }
    }
    
    renderHackingArea() {
        const area = document.getElementById('hackingArea');
        area.innerHTML = '';
        
        // Создаем два столбца
        const leftColumn = document.createElement('div');
        leftColumn.className = 'hacking-column';
        const rightColumn = document.createElement('div');
        rightColumn.className = 'hacking-column';
        
        // Создаем строки с паролями и мусором
        
        // Разделяем строки на два столбца
        const leftLines = [];
        const rightLines = [];
        
        for (let i = 0; i < this.passwordList.length; i++) {
            const word = this.passwordList[i];
            const wordHtml = `<span class="password-word" data-word="${word}">${word}</span>`;
            
            // Добавляем мусор вокруг слова для фиксированной длины строки
            const targetLength = 45; // Уменьшил длину строки
            const wordLength = word.length + 4; // +4 для пробелов в сепараторах
            const remainingLength = targetLength - wordLength;
            
            // Случайная позиция для слова в строке
            const maxPosition = Math.max(0, remainingLength - 5);
            const beforeLength = Math.floor(Math.random() * maxPosition) + 5;
            const afterLength = remainingLength - beforeLength;
            
            const wordWithGarbage = this.generateFixedLengthGarbage(beforeLength) + 
                                  '<span class="separator">  </span>' + wordHtml + '<span class="separator">  </span>' + 
                                  this.generateFixedLengthGarbage(afterLength);
            
            if (i % 2 === 0) {
                leftLines.push(wordWithGarbage);
            } else {
                rightLines.push(wordWithGarbage);
            }
        }
        
        // Добавляем мусорные строки в начало
        for (let i = 0; i < 3; i++) {
            leftLines.unshift(this.generateFixedLengthGarbage(45));
            rightLines.unshift(this.generateFixedLengthGarbage(45));
        }
        
        // Добавляем мусорные строки в конец
        for (let i = 0; i < 4; i++) {
            leftLines.push(this.generateFixedLengthGarbage(45));
            rightLines.push(this.generateFixedLengthGarbage(45));
        }
        
        // Заполняем левый столбец
        leftLines.forEach(line => {
            const lineDiv = document.createElement('div');
            lineDiv.className = 'hacking-line';
            lineDiv.innerHTML = line;
            leftColumn.appendChild(lineDiv);
        });
        
        // Заполняем правый столбец
        rightLines.forEach(line => {
            const lineDiv = document.createElement('div');
            lineDiv.className = 'hacking-line';
            lineDiv.innerHTML = line;
            rightColumn.appendChild(lineDiv);
        });
        
        // Добавляем столбцы в область
        area.appendChild(leftColumn);
        area.appendChild(rightColumn);
        
        // Вставляем скобки в мусорные строки
        this.insertBracketsInColumns(leftColumn, rightColumn);
        
        // Добавляем обработчики событий
        this.bindHackingEvents();
    }
    
    
    insertBracketsInColumns(leftColumn, rightColumn) {
        // Вставляем скобки в мусорные строки обоих столбцов
        const columns = [leftColumn, rightColumn];
        
        this.brackets.forEach((bracket, index) => {
            if (!bracket.used) {
                const column = columns[Math.floor(Math.random() * columns.length)];
                const lines = column.querySelectorAll('.hacking-line');
                
                // Находим мусорные строки (без паролей)
                const garbageLines = Array.from(lines).filter(line => 
                    !line.innerHTML.includes('password-word')
                );
                
                if (garbageLines.length > 0) {
                    const line = garbageLines[Math.floor(Math.random() * garbageLines.length)];
                    const content = line.innerHTML;
                    
                    if (content.length > 20) {
                        // Ищем безопасные позиции для вставки скобок
                        const safePositions = [];
                        for (let i = 0; i < content.length - 5; i++) {
                            if (content[i] !== '<' && content[i] !== '>') {
                                safePositions.push(i);
                            }
                        }
                        
                        if (safePositions.length >= 2) {
                            const openPos = safePositions[Math.floor(Math.random() * (safePositions.length - 1))];
                            const closePos = safePositions[Math.floor(Math.random() * (safePositions.length - 1))];
                            
                            if (closePos > openPos + 2) {
                                line.innerHTML = content.slice(0, openPos) + 
                                              `<span class="bracket" data-bracket="${bracket.open}">${bracket.open}</span>` +
                                              content.slice(openPos, closePos) +
                                              `<span class="bracket" data-bracket="${bracket.close}">${bracket.close}</span>` +
                                              content.slice(closePos);
                                
                                console.log(`Inserted bracket pair: ${bracket.open}${bracket.close}`);
                            }
                        }
                    }
                }
            }
        });
    }
    
    generateGarbage(length) {
        let garbage = '';
        for (let i = 0; i < length; i++) {
            garbage += this.garbageChars[Math.floor(Math.random() * this.garbageChars.length)];
        }
        return garbage;
    }
    
    generateFixedLengthGarbage(length) {
        let garbage = '';
        let loreInserted = false;
        
        for (let i = 0; i < length; i++) {
            // Иногда вставляем лорную фразу вместо мусора
            if (!loreInserted && Math.random() < 0.1 && i < length - 8) {
                const lorePhrase = this.lorePhrases[Math.floor(Math.random() * this.lorePhrases.length)];
                garbage += lorePhrase;
                i += lorePhrase.length - 1; // Пропускаем символы фразы
                loreInserted = true;
            } else {
                garbage += this.garbageChars[Math.floor(Math.random() * this.garbageChars.length)];
            }
        }
        return garbage;
    }
    
    
    bindHackingEvents() {
        // Обработчики для слов-паролей
        document.querySelectorAll('.password-word').forEach(word => {
            word.addEventListener('click', (e) => {
                if (this.gameState !== 'playing') return;
                
                const selectedWord = e.target.dataset.word;
                this.selectPassword(selectedWord, e.target);
            });
        });
        
        // Обработчики для скобок
        document.querySelectorAll('.bracket').forEach(bracket => {
            bracket.addEventListener('click', (e) => {
                if (this.gameState !== 'playing') return;
                
                const bracketChar = e.target.dataset.bracket;
                this.handleBracketClick(bracketChar, e.target);
            });
        });
    }
    
    selectPassword(word, element) {
        if (this.selectedWords.includes(word)) return;
        
        this.selectedWords.push(word);
        element.classList.add('selected');
        
        this.attempts--;
        this.playSound('click');
        
        if (word === this.correctPassword) {
            this.gameSuccess();
        } else {
            element.classList.add('incorrect');
            this.showFeedback(word);
            
            if (this.attempts <= 0) {
                this.gameFailure();
            }
        }
        
        this.updateUI();
    }
    
    handleBracketClick(bracketChar, element) {
        if (element.classList.contains('used')) return;
        
        // Определяем тип скобки
        const bracketPairs = {
            '(': ')',
            '[': ']',
            '{': '}',
            '<': '>'
        };
        
        const expectedClose = bracketPairs[bracketChar];
        if (!expectedClose) {
            console.log('Unknown bracket:', bracketChar);
            return;
        }
        
        console.log('Looking for pair:', bracketChar, '->', expectedClose);
        
        // Ищем соответствующую закрывающую скобку
        const allBrackets = document.querySelectorAll('.bracket');
        let foundPair = false;
        
        for (let bracket of allBrackets) {
            if (bracket.dataset.bracket === expectedClose && 
                !bracket.classList.contains('used') &&
                bracket !== element) {
                // Найдена пара!
                console.log('Found pair!');
                element.classList.add('used');
                bracket.classList.add('used');
                foundPair = true;
                break;
            }
        }
        
        if (foundPair) {
            this.playSound('bracket');
            this.handleBracketBonus();
        } else {
            console.log('No pair found');
            this.playSound('error');
        }
    }
    
    handleBracketBonus() {
        const bonus = Math.random();
        
        if (bonus < 0.5) {
            // Удаляем одно неверное слово
            this.removeWrongPassword();
        } else {
            // Восстанавливаем попытку
            if (this.attempts < this.maxAttempts) {
                this.attempts++;
                this.showStatus('ATTEMPT RESTORED!', '#00ff00');
            }
        }
        
        this.updateUI();
    }
    
    removeWrongPassword() {
        const wrongWords = this.passwordList.filter(word => 
            word !== this.correctPassword && !this.selectedWords.includes(word)
        );
        
        if (wrongWords.length > 0) {
            const wordToRemove = wrongWords[Math.floor(Math.random() * wrongWords.length)];
            const element = document.querySelector(`[data-word="${wordToRemove}"]`);
            if (element) {
                element.style.opacity = '0.3';
                element.style.pointerEvents = 'none';
                this.showStatus('WRONG PASSWORD REMOVED!', '#00ff00');
            }
        }
    }
    
    showFeedback(selectedWord) {
        const correct = this.correctPassword;
        let correctPositions = 0;
        let correctLetters = 0;
        
        // Подсчитываем правильные позиции
        for (let i = 0; i < Math.min(selectedWord.length, correct.length); i++) {
            if (selectedWord[i] === correct[i]) {
                correctPositions++;
            }
        }
        
        // Подсчитываем правильные буквы (не на своих позициях)
        const selectedLetters = selectedWord.split('');
        const correctLettersArray = correct.split('');
        
        for (let letter of selectedLetters) {
            const index = correctLettersArray.indexOf(letter);
            if (index !== -1) {
                correctLetters++;
                correctLettersArray.splice(index, 1);
            }
        }
        
        correctLetters -= correctPositions; // Убираем уже учтенные позиции
        
        this.showStatus(
            `LIKENESS: ${correctPositions} | LETTERS: ${correctLetters}`, 
            '#00ff00'
        );
    }
    
    gameSuccess() {
        this.gameState = 'success';
        document.querySelector(`[data-word="${this.correctPassword}"]`).classList.add('correct');
        this.showStatus('ACCESS GRANTED!', '#00ff00');
        this.playSound('success');
    }
    
    gameFailure() {
        this.gameState = 'failure';
        this.showStatus('ACCESS DENIED! TERMINAL LOCKED!', '#00ff00');
        this.playSound('failure');
    }
    
    showStatus(message, color = '#00ff00') {
        const statusLine = document.getElementById('statusLine');
        statusLine.textContent = '> ' + message;
        statusLine.style.color = color;
    }
    
    hideStatus() {
        const statusLine = document.getElementById('statusLine');
        statusLine.textContent = '> READY FOR INPUT';
        statusLine.style.color = '#00aa00';
    }
    
    updateUI() {
        document.getElementById('attempts').textContent = this.attempts;
        document.getElementById('difficulty').textContent = this.difficulty.toUpperCase();
    }
    
    playSound(type) {
        // Простые звуковые эффекты через Web Audio API
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        let frequency, duration, volume;
        
        switch(type) {
            case 'click':
                frequency = 800;
                duration = 0.1;
                volume = 0.1;
                break;
            case 'bracket':
                frequency = 1200;
                duration = 0.2;
                volume = 0.15;
                break;
            case 'success':
                frequency = 1000;
                duration = 0.5;
                volume = 0.2;
                break;
            case 'failure':
                frequency = 200;
                duration = 0.8;
                volume = 0.2;
                break;
            case 'error':
                frequency = 400;
                duration = 0.3;
                volume = 0.1;
                break;
            default:
                frequency = 600;
                duration = 0.1;
                volume = 0.05;
        }
        
        oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
        gainNode.gain.setValueAtTime(volume, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration);
    }
}

// Инициализация игры
document.addEventListener('DOMContentLoaded', () => {
    new FalloutHackingGame();
});
