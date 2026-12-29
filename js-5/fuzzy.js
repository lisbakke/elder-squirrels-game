// Forgiving comparisons: spelling slips, word endings, and words that mean about the same.
export const plain = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/['’]s\b/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();

// Edit distance that counts two swapped letters as one slip.
export function slips(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[a.length][b.length];
}
export const alike = (a, b) => a === b || (Math.min(a.length, b.length) > 3 && slips(a, b) <= (Math.max(a.length, b.length) > 6 ? 2 : 1));

const EMPTY = new Set('a an the and or but of to in on at for from with by my me i we us our you your he she they them his her their it its is was were be been am are did do done have had has got get this that there then some went go going gone came come took take very really just about so up out over after before again also too one thing things something stuff day today yesterday morning afternoon evening night'.split(' '));
const stem = (w) => {
  const s = w.length > 5 ? w.replace(/(ing|ies|ied|ers|er|ed|es|s)$/, '') : w.length > 3 ? w.replace(/s$/, '') : w;
  return s.replace(/([b-df-hj-np-tv-z])\1$/, '$1').replace(/[ey]$/, '');
};

// Each line is one idea, however it is put.
const IDEAS = `
caveman cavemen caveperson cave neanderthal neanderthals prehistoric stoneage
poetry poem poems poet verse rhyme rhymes rhyming
game games play played playing cards boardgame
walk walked walking stroll strolled hike hiked hiking
eat ate eating meal lunch dinner supper breakfast brunch restaurant cafe diner food
cook cooked cooking bake baked baking made
movie movies film cinema show watched watch tv television
doctor doctors physician clinic checkup appointment dentist hospital
shop shopping shopped store market mall groceries bought buy
phone called call telephone talked spoke chatted chat facetime zoom
friend friends pal buddy visitor visited visit company guest
grandchild grandchildren grandson granddaughter grandkids grandkid
son daughter child children kid kids
husband wife spouse partner
church service mass temple synagogue worship
garden gardening gardened planted plants flowers weeding yard
read reading book books novel library
music concert song songs sang singing sing choir band
paint painted painting art drew drawing craft crafts crafting
knit knitted knitting crochet crocheted sewing sewed quilt quilting
drive drove driving car ride trip
swim swam swimming pool
exercise exercised gym yoga workout class
clean cleaned cleaning tidied tidy laundry chores housework
dog dogs puppy pup
cat cats kitten kitty
party birthday celebration celebrated anniversary
beach ocean sea seaside shore coast
puzzle puzzles jigsaw crossword sudoku
nap napped slept sleep rested resting
hair haircut hairdresser salon barber
snow snowed snowy snowman
coffee tea latte espresso
museum gallery exhibit exhibition
train railway railroad
plane flew flight airport airplane
mountain mountains hills
fish fishing fished
dance danced dancing ballet
letter letters mail email wrote postcard
`.trim().split('\n').map((l) => l.split(' '));
const idea = new Map();
IDEAS.forEach((list, i) => list.forEach((w) => idea.set(w, [...(idea.get(w) ?? []), i])));

const keywords = (t) => [...new Set(plain(t.replace(/stone age/gi, 'stoneage')).split(' ').filter((w) => w && !EMPTY.has(w)))];
const related = (a, b) => alike(a, b) || stem(a) === stem(b) || (idea.get(a) ?? []).some((i) => (idea.get(b) ?? []).includes(i));

// True only when the two clearly describe the same thing. Anything less certain is
// left for somebody who understands meaning: Claude, or the person who wrote it.
export function clearlySame(answer, original) {
  const a = keywords(answer), o = keywords(original);
  if (!a.length || !o.length) return plain(answer) !== '' && plain(answer) === plain(original);
  const hit = a.filter((w) => o.some((x) => related(w, x))).length, back = o.filter((x) => a.some((w) => related(w, x))).length;
  return hit / a.length >= 0.75 && back >= Math.min(2, o.length);
}

// 'yes', 'last' or 'first' (only that part of the name), or 'no'.
export function nameMatch(guess, { name, also, place }) {
  const g = plain(guess).replace(/^the /, ''), full = plain(name), parts = full.split(' ');
  if (!g) return 'no';
  const near = (x, y) => x === y || (y.length > 3 && slips(x, y) <= (y.length > 11 ? 3 : y.length > 6 ? 2 : 1));
  if ([full, ...also.map(plain)].map((x) => x.replace(/^the /, '')).some((x) => near(g, x) || near(g.replaceAll(' ', ''), x.replaceAll(' ', '')))) return 'yes';
  if (place || parts.length < 2) return 'no';
  const words = g.split(' ');
  if (words.length === 1) return near(g, parts.at(-1)) ? 'last' : near(g, parts[0]) ? 'first' : 'no';
  return near(words.at(-1), parts.at(-1)) && near(words[0], parts[0]) ? 'yes' : 'no';
}
