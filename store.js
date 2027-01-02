import {seedFrogs, habitats, portraits, activeHours, weathers, colors, companies, seasons, perches, spaces, skins, swims, markings, eyeColors, footprints, sounds, croakLevels, croakLabel, leapLabel, companyLabel, seasonLabel, perchLabel, spaceLabel, skinLabel, swimLabel, markingLabel, eyeLabel, footprintLabel, soundLabel} from './data.js';
export const STORAGE_KEY = 'frogdb.records.v1';
export const MET_KEY = 'frogdb.met.v1';
export const VIEW_KEY = 'frogdb.view.v1';
export const FAVES_KEY = 'frogdb.faves.v1';
export const NOTES_KEY = 'frogdb.notes.v1';
export const RECENT_KEY = 'frogdb.recent.v1';
export const freshRecords = () => structuredClone(seedFrogs);
// Field names as the editor labels them, so an error points at the box (or JSON key) that needs fixing.
export const fieldNames = {id: 'ID', name: 'Common name', scientific: 'Scientific name', habitat: 'Habitat', temperament: 'Personality', call: 'Call', diet: 'Favorite food', rarity: 'Rarity', status: 'Status', description: 'Field notes'};
// Which frog an import error is about: its place in the file, plus its name when it has one.
export function frogLabel(record, index) {
  const name = typeof record?.name === 'string' ? record.name.trim() : '';
  return `Frog ${index + 1}${name ? ` (“${name.length > 40 ? `${name.slice(0, 40)}…` : name}”)` : ''}`;
}
export function validateRecords(value) {
  if (!Array.isArray(value)) throw new Error('That file isn’t a FrogDB collection. Choose a JSON file exported from Manage frogs.');
  if (value.length > 500) throw new Error(`That file holds ${value.length} frogs, and the pond fits 500 at most.`);
  const ids = new Map();
  // One record (the editor) gets the plain message; a whole file says which frog to go and fix.
  return value.map((record, i) => { try { return validateRecord(record, i, ids); } catch (error) { throw value.length > 1 ? new Error(`${frogLabel(record, i)}: ${error.message}`) : error; } });
}
function validateRecord(record, i, ids) {
  if (!record || typeof record !== 'object' || Array.isArray(record)) throw new Error('This entry isn’t a frog record at all.');
  const r = {};
  for (const key of ['id','name','scientific','habitat','temperament','call','diet','rarity','status','description']) {
    const label = fieldNames[key], are = key === 'description' ? 'are' : 'is', limit = key === 'description' ? 1200 : 100;
    if (typeof record[key] !== 'string') throw new Error(`${label} ${are} missing.`);
    r[key] = record[key].trim();
    if (!r[key]) throw new Error(`${label} ${are} blank. Even a word or two will do.`);
    if (r[key].length > limit) throw new Error(`${label} ${are} ${r[key].length.toLocaleString('en-US')} characters long. Please keep ${are === 'are' ? 'them' : 'it'} to ${limit.toLocaleString('en-US')} or fewer.`);
  }
  if (!/^[a-zA-Z0-9-]+$/.test(r.id)) throw new Error(`ID “${r.id}” can only use letters, numbers and hyphens.`);
  if (ids.has(r.id)) throw new Error(`ID “${r.id}” is already taken by frog ${ids.get(r.id) + 1}. Every frog needs its own.`);
  ids.set(r.id, i);
  if (!habitats.includes(r.habitat)) throw new Error(`Habitat must be one of: ${habitats.join(', ')}.`);
  if (!['Common','Uncommon','Rare'].includes(r.rarity)) throw new Error('Rarity must be Common, Uncommon or Rare.');
  if (!['published','draft'].includes(r.status)) throw new Error('Status must be published or draft.');
  r.croak = record.croak === undefined ? 5 : Number(record.croak);
  if (!Number.isInteger(r.croak) || r.croak < 1 || r.croak > 10) throw new Error('Croak volume must be a whole number from 1 to 10.');
  r.move = typeof record.move === 'string' ? record.move.trim() : '';
  if (r.move.length > 100) throw new Error('Signature move must be 100 characters or fewer.');
  r.namesake = typeof record.namesake === 'string' ? record.namesake.trim() : '';
  if (r.namesake.length > 160) throw new Error(`Why the name? is ${r.namesake.length} characters long. Please keep it to 160 or fewer.`);
  r.active = record.active === undefined ? 'Dusk' : record.active;
  if (!activeHours.includes(r.active)) throw new Error('Active hours must be Dawn, Daytime, Dusk or Night.');
  r.weather = record.weather === undefined ? 'Mist' : record.weather;
  if (!weathers.includes(r.weather)) throw new Error('Favorite weather must be Drizzle, Mist, Sunshine, Thunderstorm or Breeze.');
  r.color = record.color === undefined ? 'Green' : record.color;
  if (!colors.includes(r.color)) throw new Error(`Main color must be one of: ${colors.join(', ')}.`);
  r.company = record.company === undefined ? 'Pairs' : record.company;
  if (!companies.includes(r.company)) throw new Error(`Company kept must be one of: ${companies.join(', ')}.`);
  r.season = record.season === undefined ? 'Spring' : record.season;
  if (!seasons.includes(r.season)) throw new Error(`Best season must be one of: ${seasons.join(', ')}.`);
  r.perch = record.perch === undefined ? 'Leaf' : record.perch;
  if (!perches.includes(r.perch)) throw new Error(`Favorite perch must be one of: ${perches.join(', ')}.`);
  r.space = record.space === undefined ? 'Wary' : record.space;
  if (!spaces.includes(r.space)) throw new Error(`Personal space must be one of: ${spaces.join(', ')}.`);
  r.skin = record.skin === undefined ? 'Smooth' : record.skin;
  if (!skins.includes(r.skin)) throw new Error(`Skin texture must be one of: ${skins.join(', ')}.`);
  r.swim = record.swim === undefined ? 'Paddler' : record.swim;
  if (!swims.includes(r.swim)) throw new Error(`Swimming style must be one of: ${swims.join(', ')}.`);
  r.markings = record.markings === undefined ? 'Plain' : record.markings;
  if (!markings.includes(r.markings)) throw new Error(`Markings must be one of: ${markings.join(', ')}.`);
  r.eyes = record.eyes === undefined ? 'Gold' : record.eyes;
  if (!eyeColors.includes(r.eyes)) throw new Error(`Eye color must be one of: ${eyeColors.join(', ')}.`);
  r.tracks = record.tracks === undefined ? 'Round pads' : record.tracks;
  if (!footprints.includes(r.tracks)) throw new Error(`Footprints must be one of: ${footprints.join(', ')}.`);
  // Frogs from before "Call type" existed get a guess from their written call, so "A soft whistle" is filed under Whistle.
  r.sound = record.sound === undefined ? guessSound(r.call) : record.sound;
  if (!sounds.includes(r.sound)) throw new Error(`Call type must be one of: ${sounds.join(', ')}.`);
  r.leap = record.leap === undefined ? 30 : Number(record.leap);
  if (!Number.isInteger(r.leap) || r.leap < 1 || r.leap > 300) throw new Error('Best leap must be a whole number of centimeters from 1 to 300.');
  r.size = Number(record.size); r.portrait = Number(record.portrait);
  if (!Number.isFinite(r.size) || r.size < 0.1 || r.size > 40) throw new Error('Size must be between 0.1 and 40 cm.');
  // Collections from before frogs were weighed get a guess from their size, so a 20 cm frog never turns up lighter than a grape.
  r.weight = record.weight === undefined ? guessWeight(r.size) : Number(record.weight);
  if (!Number.isFinite(r.weight) || r.weight < 0.1 || r.weight > 9999) throw new Error('Weight must be between 0.1 and 9,999 grams.');
  if (!Number.isInteger(r.portrait) || r.portrait < 0 || r.portrait >= portraits.length) throw new Error('Choose one of the frog portraits.');
  return r;
}
// A frog of this length, give or take a large lunch: weight grows with the cube of size, to one decimal place.
const guessWeight = size => Math.max(0.1, Math.round(size ** 3 * 1.2) / 10);
// The first family whose telltale words turn up in the call; anything unrecognised is a croak until somebody says otherwise.
const soundWords = {'Whistle': /\b(whistl|squeak|peep|note\b)/i, 'Chirp': /\b(chirp|chirrup|cheep)/i, 'Knock': /\b(knock|click|clack|tick|tap)/i, 'Chime': /\b(chim|ping|bell|bong|ring)/i, 'Buzz': /\b(buzz|hum|trill|rustl|rasp)/i, 'Honk': /\b(honk|plop|gulp|trumpet|toot)/i};
const guessSound = call => sounds.find(s => soundWords[s]?.test(call)) || 'Croak';
export function loadRecords(storage) {
  const raw = storage.getItem(STORAGE_KEY);
  if (raw === null) return freshRecords();
  // Collections saved before "Why the name?", "Skin texture", "Swimming style", "Markings", "Eye color", "Footprints" or "Weight" existed borrow the starter frog's value; a cleared story stays cleared.
  const stored = JSON.parse(raw), seeds = new Map(seedFrogs.map(f => [f.id, f]));
  return validateRecords(stored).map((r, i) => {
    const seed = seeds.get(r.id);
    if (!seed || !stored[i] || typeof stored[i] !== 'object') return r;
    return {...r, ...('namesake' in stored[i] ? {} : {namesake: seed.namesake}), ...('skin' in stored[i] ? {} : {skin: seed.skin}), ...('swim' in stored[i] ? {} : {swim: seed.swim}), ...('markings' in stored[i] ? {} : {markings: seed.markings}), ...('eyes' in stored[i] ? {} : {eyes: seed.eyes}), ...('tracks' in stored[i] ? {} : {tracks: seed.tracks}), ...('weight' in stored[i] ? {} : {weight: seed.weight})};
  });
}
export function saveRecords(storage, records) {
  const valid = validateRecords(records);
  storage.setItem(STORAGE_KEY, JSON.stringify(valid));
  return valid;
}
// Same frog all day for everyone: the local date picks the pond resident.
export function frogOfTheDay(records, date = new Date()) {
  const pond = records.filter(r => r.status === 'published');
  if (!pond.length) return null;
  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 864e5);
  return pond[day % pond.length];
}
// Plain-English description of the active catalog filters, e.g. "2 rare frogs in the wetland matching “moss”".
// Size classes for the field guide filter; boundaries are in the same (invented) units as a frog's size.
export const sizeClasses = ['Pocket-sized', 'Palm-sized', 'Hand-filling'];
export function sizeClass(size) { return size < 3.5 ? sizeClasses[0] : size < 5.5 ? sizeClasses[1] : sizeClasses[2]; }
// "Visitors will read": the profile line an editor field turns into, previewed live under the field so nobody picks "Wary" blind.
const readsAsLabels = {season: seasonLabel, perch: perchLabel, space: spaceLabel, skin: skinLabel, swim: swimLabel, markings: markingLabel, eyes: eyeLabel, tracks: footprintLabel, company: companyLabel, sound: soundLabel};
export function readsAs(field, value) {
  const n = Number(value), whole = Number.isInteger(n), filled = String(value ?? '').trim() !== '';
  if (field === 'size') return filled && n >= 0.1 && n <= 40 ? `${n} cm, filed under ${sizeClass(n)}` : '';
  if (field === 'weight') return filled && n >= 0.1 && n <= 9999 ? `${n} g · ${weightLikeness(n)}` : '';
  if (field === 'croak') return filled && whole && n >= 1 && n <= 10 ? `${n} of 10 · ${croakLabel(n)}` : '';
  if (field === 'leap') return filled && whole && n >= 1 && n <= 300 ? `${n} cm · ${leapLabel(n)}` : '';
  const line = readsAsLabels[field]?.(value);
  return line ? `${value} · ${line}` : '';
}
// "Company kept" phrasing for the result count, singular and plural, e.g. "2 frogs that roam in small gangs".
const summaryCompany = {'Loner': 'that keeps to itself', 'Pairs': 'that comes in pairs', 'Small gang': 'that roams in a small gang', 'Big chorus': 'that sings in a big chorus'};
const summaryCompanies = {'Loner': 'that keep to themselves', 'Pairs': 'that come in pairs', 'Small gang': 'that roam in small gangs', 'Big chorus': 'that sing in big choruses'};
// Favorite perch phrasing for the result count, e.g. "3 frogs found on a lily pad".
// Personal space phrasing for the result count, e.g. "4 frogs happy to be seen up close".
const spaceWords = {'Skittish': 'quick to bolt', 'Wary': 'wary of visitors', 'Relaxed': 'happy to be seen up close', 'Bold': 'bold enough to say hello'};
// Skin texture phrasing for the result count, e.g. "5 frogs with see-through skin".
const skinWords = {'Smooth': 'with smooth skin', 'Velvety': 'with velvety skin', 'Bumpy': 'with bumpy skin', 'Ridged': 'with ridged skin', 'See-through': 'with see-through skin'};
// Swimming style phrasing for the result count, e.g. "6 frogs usually found floating".
const swimWords = {'Stays dry': 'happiest on dry land', 'Paddler': 'partial to a paddle', 'Floater': 'usually found floating', 'Diver': 'prone to diving', 'Skimmer': 'seen skimming the surface'};
// Markings phrasing for the result count, e.g. "4 frogs covered in freckles".
const markingWords = {'Plain': 'in one plain color', 'Spotted': 'with spots', 'Speckled': 'covered in freckles', 'Striped': 'with stripes', 'Two-tone': 'in two tones', 'Masked': 'with a marked face'};
// Eye color phrasing for the result count, e.g. "3 frogs with red eyes".
const eyeWords = {'Gold': 'with gold eyes', 'Copper': 'with copper eyes', 'Silver': 'with silver eyes', 'Dark': 'with dark eyes', 'Red': 'with red eyes', 'Green': 'with green eyes'};
// Footprint phrasing for the result count, e.g. "8 frogs with webbed footprints".
const trackWords = {'Tiny dots': 'with tiny dotted footprints', 'Round pads': 'with round-toed footprints', 'Webbed fans': 'with webbed footprints', 'Starfish toes': 'with starfish-shaped footprints', 'Belly smudge': 'with a belly smudge for a footprint'};
// "On the menu": groups each frog's free-text favorite food into a few courses, so the field guide can be filtered by snack.
// Matching on words (not a fixed list) means frogs added in admin land on the menu too. A frog can sit under more than one course.
export const menuCourses = ['Moths', 'Beetles', 'Flies & midges', 'Crickets', 'Ants & termites', 'Water bugs', 'Leaf-litter critters'];
const courseWords = {'Moths': /moth|lacewing/i, 'Beetles': /beetle/i, 'Flies & midges': /(?<!dragon)fl(?:y|ies)\b|midge|gnat|mosquito/i, 'Crickets': /cricket|katydid/i, 'Ants & termites': /\bants?\b|termite/i, 'Water bugs': /larva|nymph|water/i, 'Leaf-litter critters': /springtail|\bmites?\b|woodl|worm|leaf/i};
export const onMenu = (frog, course) => course === 'Any snack' || Boolean(courseWords[course]?.test(String(frog?.diet ?? '')));
export const menuOf = frog => menuCourses.filter(course => onMenu(frog, course));
const perchWords = {'Leaf': 'found under a leaf', 'Stone': 'found on a stone', 'Log': 'found on a log', 'Reed': 'found up a reed', 'Lily pad': 'found on a lily pad', 'Mud': 'found in the mud'};
// Croak volume levels as a compound adjective, for the result count ("3 frogs with a library-whisper croak") and chips.
const volumeWords = {'Library whisper': 'library-whisper', 'Garden chat': 'garden-chat', 'Porch conversation': 'porch-conversation', 'Dinner-party voice': 'dinner-party', 'Room-filling': 'room-filling'};
// Call type phrasing for the result count and chips, e.g. "5 frogs with a whistling call".
const callWords = {'Whistle': 'whistling', 'Chirp': 'chirpy', 'Knock': 'knocking', 'Chime': 'chiming', 'Buzz': 'buzzing', 'Croak': 'croaky', 'Honk': 'honking'};
export function resultSummary(count, {query = '', habitat = 'All habitats', rarity = 'Any rarity', met = 'all', active = 'Any time', size = 'Any size', weather = 'Any weather', season = 'Any season', perch = 'Any perch', space = 'Any distance', skin = 'Any texture', swim = 'Any swimmer', pattern = 'Any pattern', eyes = 'Any eye color', tracks = 'Any footprint', menu = 'Any snack', color = 'Any color', company = 'Any company', sound = 'Any call', volume = 'Any volume'} = {}) {
  const noun = count === 1 ? 'frog' : 'frogs';
  const kind = `${size === 'Any size' ? '' : `${size.toLowerCase()} `}${rarity === 'Any rarity' ? '' : `${rarity.toLowerCase()} `}${color === 'Any color' ? '' : `${color.toLowerCase()} `}`;
  const place = habitat === 'All habitats' ? '' : ` in the ${habitat.toLowerCase()}`;
  const term = query.trim() ? ` matching “${query.trim()}”` : '';
  const seen = met === 'new' ? ' you haven’t met yet' : met === 'met' ? ' you’ve already met' : met === 'fave' ? ' on your lily pad' : met === 'noted' ? ' in your notebook' : '';
  const when = active === 'Any time' ? '' : ` out at ${active.toLowerCase()}`;
  const sky = weather === 'Any weather' ? '' : ` that love ${weather.toLowerCase()}`;
  const time = season === 'Any season' ? '' : ` best seen in ${season.toLowerCase()}`;
  const seat = perch === 'Any perch' ? '' : ` ${perchWords[perch]}`;
  const near = space === 'Any distance' ? '' : ` ${spaceWords[space]}`;
  const feel = skin === 'Any texture' ? '' : ` ${skinWords[skin]}`;
  const stroke = swim === 'Any swimmer' ? '' : ` ${swimWords[swim]}`;
  const marks = pattern === 'Any pattern' ? '' : ` ${markingWords[pattern]}`;
  // "with spots with red eyes" reads better as "with spots and red eyes".
  const gaze = eyes === 'Any eye color' ? '' : marks.startsWith(' with ') ? ` and ${eyeWords[eyes].slice(5)}` : ` ${eyeWords[eyes]}`;
  const trail = tracks === 'Any footprint' ? '' : ` ${trackWords[tracks]}`;
  const snack = menu === 'Any snack' ? '' : ` that snack on ${menu.toLowerCase()}`;
  const crowd = company === 'Any company' ? '' : ` ${(count === 1 ? summaryCompany : summaryCompanies)[company]}`;
  const song = sound === 'Any call' ? '' : ` with a ${callWords[sound]} call`;
  const voice = volume === 'Any volume' ? '' : ` ${song ? 'and' : 'with'} a ${volumeWords[volume]} croak`;
  return `${count} ${kind}${noun}${marks}${gaze}${place}${when}${time}${sky}${seat}${near}${feel}${stroke}${trail}${snack}${crowd}${song}${voice}${term}${seen}`;
}
// Names the filters in play and suggests which to drop, so an empty result says what to change.
export function emptyHint({query = '', habitat = 'All habitats', rarity = 'Any rarity', met = 'all', active: hours = 'Any time', size = 'Any size', weather = 'Any weather', season = 'Any season', perch = 'Any perch', space = 'Any distance', skin = 'Any texture', swim = 'Any swimmer', pattern = 'Any pattern', eyes = 'Any eye color', tracks = 'Any footprint', menu = 'Any snack', color = 'Any color', company = 'Any company', sound = 'Any call', volume = 'Any volume'} = {}) {
  const active = [];
  if (query.trim()) active.push(`the search for “${query.trim()}”`);
  if (habitat !== 'All habitats') active.push(`the ${habitat.toLowerCase()} habitat`);
  if (rarity !== 'Any rarity') active.push(`the rarity filter (${rarity.toLowerCase()})`);
  if (size !== 'Any size') active.push(`the size filter (${size.toLowerCase()})`);
  if (color !== 'Any color') active.push(`the color filter (${color.toLowerCase()})`);
  if (hours !== 'Any time') active.push(`the active hours filter (${hours.toLowerCase()})`);
  if (weather !== 'Any weather') active.push(`the favorite weather filter (${weather.toLowerCase()})`);
  if (season !== 'Any season') active.push(`the best season filter (${season.toLowerCase()})`);
  if (perch !== 'Any perch') active.push(`the favorite perch filter (${perch.toLowerCase()})`);
  if (space !== 'Any distance') active.push(`the personal space filter (${space.toLowerCase()})`);
  if (skin !== 'Any texture') active.push(`the skin texture filter (${skin.toLowerCase()})`);
  if (swim !== 'Any swimmer') active.push(`the swimming style filter (${swim.toLowerCase()})`);
  if (pattern !== 'Any pattern') active.push(`the markings filter (${pattern.toLowerCase()})`);
  if (eyes !== 'Any eye color') active.push(`the eye color filter (${eyes.toLowerCase()})`);
  if (tracks !== 'Any footprint') active.push(`the footprints filter (${tracks.toLowerCase()})`);
  if (menu !== 'Any snack') active.push(`the menu filter (${menu.toLowerCase()})`);
  if (company !== 'Any company') active.push(`the company filter (${company.toLowerCase()})`);
  if (sound !== 'Any call') active.push(`the call type filter (${sound.toLowerCase()})`);
  if (volume !== 'Any volume') active.push(`the croak volume filter (${volume.toLowerCase()})`);
  if (met !== 'all') active.push({new: 'the “not yet met” filter', met: 'the “already met” filter', fave: 'the “on my lily pad” filter', noted: 'the “with my notes” filter'}[met]);
  if (!active.length) return 'The pond is empty right now. Check back soon.';
  if (met === 'fave' && active.length === 1) return 'Your lily pad is empty. Tap the ☆ on any frog to save it here for later.';
  if (met === 'noted' && active.length === 1) return 'Your notebook is empty. Open any frog, write something under “Your notes”, and it will turn up here.';
  if (met === 'new' && active.length === 1) return 'You’ve met every frog in the pond. Pick “Any frog” to visit your favorites again.';
  return `Nothing matches ${active.join(' + ')}. Try dropping one, or clear them all.`;
}
// Side-by-side rows for two frogs; size, weight, croak and leap rows say which frog wins, ties say so. `same` marks rows where both frogs give the same answer.
export function compareFrogs(a, b) {
  const edge = (x, y, word) => x === y ? 'A dead heat' : `${x > y ? a.name : b.name} is ${word}`;
  return [
    {label: 'Habitat', a: a.habitat, b: b.habitat, note: a.habitat === b.habitat ? 'Same neighborhood' : ''},
    {label: 'Rarity', a: a.rarity, b: b.rarity, note: a.rarity === b.rarity ? 'Equally easy to spot' : ''},
    {label: 'Size', a: `${a.size} cm`, b: `${b.size} cm`, note: edge(a.size, b.size, 'bigger')},
    {label: 'Weight', a: `${a.weight} g`, b: `${b.weight} g`, note: edge(a.weight, b.weight, 'heavier')},
    {label: 'Croak volume', a: `${a.croak} of 10`, b: `${b.croak} of 10`, note: edge(a.croak, b.croak, 'louder')},
    {label: 'Best leap', a: `${a.leap} cm`, b: `${b.leap} cm`, note: edge(a.leap, b.leap, 'the farther jumper')},
    {label: 'Main color', a: a.color, b: b.color, note: a.color === b.color ? 'Could be cousins' : ''},
    {label: 'Company kept', a: a.company, b: b.company, note: a.company === b.company ? 'Birds of a feather (frogs, really)' : ''},
    {label: 'Active hours', a: a.active, b: b.active, note: a.active === b.active ? 'Keep the same hours' : ''},
    {label: 'Favorite weather', a: a.weather, b: b.weather, note: a.weather === b.weather ? 'Shared sky' : ''},
    {label: 'Best season', a: a.season, b: b.season, note: a.season === b.season ? 'Same time of year' : ''},
    {label: 'Favorite perch', a: a.perch, b: b.perch, note: a.perch === b.perch ? 'Might have to share' : ''},
    {label: 'Personal space', a: a.space, b: b.space, note: a.space === b.space ? 'Same comfort zone' : ''},
    {label: 'Skin texture', a: a.skin, b: b.skin, note: a.skin === b.skin ? 'Matching outfits' : ''},
    {label: 'Swimming style', a: a.swim, b: b.swim, note: a.swim === b.swim ? 'Same stroke' : ''},
    {label: 'Markings', a: a.markings, b: b.markings, note: a.markings === b.markings ? 'Same pattern, different frog' : ''},
    {label: 'Eye color', a: a.eyes, b: b.eyes, note: a.eyes === b.eyes ? 'Seeing eye to eye' : ''},
    {label: 'Footprints', a: a.tracks, b: b.tracks, note: a.tracks === b.tracks ? 'Could follow each other home' : ''},
    {label: 'Personality', a: a.temperament, b: b.temperament, note: ''},
    {label: 'Favorite food', a: a.diet, b: b.diet, note: ''},
    {label: 'Call', a: a.call, b: b.call, note: ''},
    {label: 'Call type', a: a.sound, b: b.sound, note: a.sound === b.sound ? 'Could start a band' : ''},
    {label: 'Signature move', a: a.move || '—', b: b.move || '—', note: ''}
  ].map(row => ({...row, same: row.a === row.b}));
}
// "Common ground" for a comparison: what two frogs agree on, in one sentence, plus how many rows differ.
// Two blank answers ("—") match but aren't worth bragging about, so they stay out of the sentence.
export function commonGround(rows) {
  const shared = rows.filter(r => r.same && r.a !== '—').map(r => r.label);
  const differ = rows.filter(r => !r.same).length;
  const names = shared.map(l => l.toLowerCase());
  const list = names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : names[0];
  const line = !differ ? 'These two agree on everything. Possibly one frog in two hats.'
    : !shared.length ? 'These two agree on nothing at all. Opposites, as frogs go.'
    : shared.length === 1 ? `These two agree on one thing: ${list}.`
    : `These two agree on ${shared.length} things: ${list}.`;
  return {shared, differ, hidden: rows.length - differ, line};
}
// "The leap-off" on the compare page: both best leaps against one tape measure, plus who wins on distance and who wins for their size.
export function leapOff(a, b) {
  const longest = Math.max(a.leap, b.leap);
  const step = [1, 2, 5, 10, 20, 25, 50].find(s => longest / s <= 6);
  const track = Math.ceil(longest / step) * step;
  const [far, near] = a.leap >= b.leap ? [a, b] : [b, a];
  const line = a.leap === b.leap ? `It’s a dead heat: both clear ${a.leap} cm.`
    : `${far.name} wins by ${far.leap - near.leap} cm.`;
  const [spry, other] = bodyLengths(a) >= bodyLengths(b) ? [a, b] : [b, a];
  const score = `${bodyLengths(spry)}× its own length to ${bodyLengths(other)}×`;
  const twist = bodyLengths(a) === bodyLengths(b) ? `For their size, there’s nothing in it: both clear ${bodyLengths(a)}× their own length.`
    : a.leap === b.leap ? `For its size, ${spry.name} did better: ${score}.`
    : spry === far ? `It wins for its size, too: ${score}.`
    : `But for its size, ${spry.name} is the better jumper: ${score}.`;
  return {track, ticks: Array.from({length: track / step + 1}, (_, i) => i * step), line, twist};
}
// Frogs this browser has visited, kept apart from the collection so a bad value can never corrupt frog records.
export function loadMet(storage) {
  try {
    const ids = JSON.parse(storage.getItem(MET_KEY) ?? '[]');
    return new Set(Array.isArray(ids) ? ids.filter(id => typeof id === 'string') : []);
  } catch { return new Set(); }
}
export function markMet(storage, met, id) {
  if (met.has(id)) return met;
  const next = new Set(met).add(id);
  try { storage.setItem(MET_KEY, JSON.stringify([...next])); } catch { /* storage is optional here; the session still remembers */ }
  return next;
}
// "My lily pad": frogs this browser has saved with the ☆ button, kept apart from the collection like the met list.
export function loadFaves(storage) {
  try {
    const ids = JSON.parse(storage.getItem(FAVES_KEY) ?? '[]');
    return new Set(Array.isArray(ids) ? ids.filter(id => typeof id === 'string') : []);
  } catch { return new Set(); }
}
export function toggleFave(storage, faves, id) {
  const next = new Set(faves);
  if (!next.delete(id)) next.add(id);
  try { storage.setItem(FAVES_KEY, JSON.stringify([...next])); } catch { /* storage is optional here; the session still remembers */ }
  return next;
}
// "Your notes": one short private note per frog, kept apart from the collection so an import or export never touches them.
export const NOTE_LIMIT = 280;
export function loadNotes(storage) {
  try {
    const saved = JSON.parse(storage.getItem(NOTES_KEY) ?? '{}');
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return new Map();
    return new Map(Object.entries(saved).filter(([, text]) => typeof text === 'string' && text.trim()).map(([id, text]) => [id, text.slice(0, NOTE_LIMIT)]));
  } catch { return new Map(); }
}
// An emptied note is removed. Unlike the lists above, a failed save is reported: nobody likes losing their own words.
export function saveNote(storage, notes, id, text) {
  const next = new Map(notes), note = text.trim().slice(0, NOTE_LIMIT);
  if (note) next.set(id, note); else next.delete(id);
  try { storage.setItem(NOTES_KEY, JSON.stringify(Object.fromEntries(next))); return {notes: next, saved: true}; } catch { return {notes: next, saved: false}; }
}
// "Leap for its size": how many of its own body lengths a frog clears in its best hop, to one decimal place.
export function bodyLengths(frog) {
  return Math.round(frog.leap / frog.size * 10) / 10;
}
// Orders frogs for the field guide; ties always fall back to A to Z so the order never shuffles.
const rarityRank = f => ['Common', 'Uncommon', 'Rare'].indexOf(f.rarity);
// "In season now": the visitor's calendar month picks a season (March to May is spring, and so on round the year).
export function seasonNow(date = new Date()) {
  return seasons[Math.floor((date.getMonth() + 10) % 12 / 3)];
}
// How many seasons until this frog's best one comes round: 0 means it's in season now, 3 means it only just finished.
const seasonsAway = (frog, now) => (seasons.indexOf(frog.season) - seasons.indexOf(now) + 4) % 4;
// "Find-o-meter": how easy a frog is to track down, out of 10. Commoner frogs (up to 4 points), bolder ones (up to 3)
// and louder ones (up to 3) score higher, so a 10 is a frog that is everywhere, won't run off and tells you where it is.
export function findability(frog) {
  const odds = {Common: 4, Uncommon: 2, Rare: 0}[frog.rarity] ?? 0;
  const nerve = Math.max(0, spaces.indexOf(frog.space));
  const voice = frog.croak >= 7 ? 3 : frog.croak >= 4 ? 2 : 1;
  return odds + nerve + voice;
}
export const findLabel = n => n >= 8 ? 'Easy find' : n >= 5 ? 'Fair hunt' : 'Tricky find';
export function sortFrogs(list, key = 'name', date = new Date()) {
  const now = seasonNow(date);
  const byName = (a, b) => a.name.localeCompare(b.name);
  const rules = {
    size: (a, b) => a.size - b.size,
    big: (a, b) => b.size - a.size,
    heavy: (a, b) => b.weight - a.weight,
    light: (a, b) => a.weight - b.weight,
    loud: (a, b) => b.croak - a.croak,
    quiet: (a, b) => a.croak - b.croak,
    far: (a, b) => b.leap - a.leap,
    near: (a, b) => a.leap - b.leap,
    lengths: (a, b) => b.leap / b.size - a.leap / a.size,
    zname: (a, b) => byName(b, a),
    rare: (a, b) => rarityRank(b) - rarityRank(a),
    common: (a, b) => rarityRank(a) - rarityRank(b),
    // Personal space runs skittish to bold, so "boldest first" puts the frogs you can actually get close to at the top.
    bold: (a, b) => spaces.indexOf(b.space) - spaces.indexOf(a.space),
    shy: (a, b) => spaces.indexOf(a.space) - spaces.indexOf(b.space),
    // Frogs at their best right now come first, then whoever's season is next, so the top of the guide is worth a walk today.
    season: (a, b) => seasonsAway(a, now) - seasonsAway(b, now),
    // Easiest finds first suits a first pond walk; trickiest first is for anyone who has already met the easy ones.
    easy: (a, b) => findability(b) - findability(a),
    tricky: (a, b) => findability(a) - findability(b)
  };
  const rule = rules[key];
  return [...list].sort((a, b) => (rule ? rule(a, b) : 0) || byName(a, b));
}
// "Sorted how?" caption under the field guide filters: names the order in plain words and says who is first and last
// (or, for rarity, personal space and season, how many frogs sit in each group). Expects the list already in that order.
const sortLeads = {name: 'A to Z', zname: 'Z to A', size: 'Smallest first', big: 'Biggest first', heavy: 'Heaviest first', light: 'Lightest first', loud: 'Loudest first', quiet: 'Quietest first', far: 'Farthest leapers first', near: 'Shortest leapers first', lengths: 'Most body lengths per hop first', rare: 'Rarest first', common: 'Most common first', bold: 'Boldest first', shy: 'Shyest first', easy: 'Easiest to find first', tricky: 'Trickiest to find first'};
const sortMeasures = {
  size: [f => f.size, f => `${f.size} cm`], big: [f => f.size, f => `${f.size} cm`],
  heavy: [f => f.weight, f => `${f.weight} g`], light: [f => f.weight, f => `${f.weight} g`],
  loud: [f => f.croak, f => `croak ${f.croak} of 10`], quiet: [f => f.croak, f => `croak ${f.croak} of 10`],
  far: [f => f.leap, f => `${f.leap} cm`], near: [f => f.leap, f => `${f.leap} cm`],
  lengths: [f => f.leap / f.size, f => `${bodyLengths(f)}× its own length`],
  easy: [findability, f => `${findability(f)} of 10 on the find-o-meter`], tricky: [findability, f => `${findability(f)} of 10 on the find-o-meter`]
};
// The find-o-meter is a made-up score, so its caption ends by saying how the points are earned.
const sortFootnotes = {easy: ' Common, bold and loud frogs score highest.', tricky: ' Rare, skittish and quiet frogs score lowest.'};
const sortGroups = {rare: f => f.rarity, common: f => f.rarity, bold: f => f.space, shy: f => f.space, season: f => f.season};
export function sortCaption(list, key = 'name', {date = new Date(), shelved = false} = {}) {
  if (list.length < 2) return '';
  const lead = key === 'season' ? `In season now (${seasonNow(date).toLowerCase()}) first` : sortLeads[key] || sortLeads.name;
  // "By habitat" restarts the order on every shelf, so there is no single first and last frog to name.
  if (shelved) return `${lead}, within each habitat shelf.`;
  const first = list[0], last = list.at(-1);
  if (sortMeasures[key]) {
    const [value, words] = sortMeasures[key];
    const note = sortFootnotes[key] || '';
    if (value(first) === value(last)) return `${lead}, but it’s a dead heat at ${words(first)}, so they line up A to Z.${note}`;
    return `${lead}: ${first.name} tops the list at ${words(first)}, and ${last.name} brings up the rear at ${words(last)}.${note}`;
  }
  if (sortGroups[key]) {
    const groups = [];
    for (const frog of list) {
      const word = String(sortGroups[key](frog)).toLowerCase();
      if (groups.at(-1)?.word === word) groups.at(-1).count++; else groups.push({word, count: 1});
    }
    if (groups.length === 1) return `${lead}, but all ${list.length} here are ${groups[0].word}${key === 'season' ? ' frogs' : ''}, so they line up A to Z.`;
    return `${lead}: ${groups.map(g => `${g.count} ${g.word}`).join(', then ')}.`;
  }
  return `${lead}: from ${first.name} to ${last.name}.`;
}
// Remembers whether the field guide is a photo grid, a compact list or grouped by habitat; anything unexpected means the grid.
export const views = ['grid', 'list', 'habitat'];
const knownView = view => views.includes(view) ? view : 'grid';
export function loadView(storage) {
  try { return knownView(storage.getItem(VIEW_KEY)); } catch { return 'grid'; }
}
export function saveView(storage, view) {
  const next = knownView(view);
  try { storage.setItem(VIEW_KEY, next); } catch { /* storage is optional here; the session still remembers */ }
  return next;
}
// Friendly admin toasts that name the frog and say where it now lives (field guide or drafts).
export function savedMessage(frog, isNew) {
  const name = frog.name.trim() || 'Your frog';
  const where = frog.status === 'published' ? 'It’s live in the field guide.' : 'It’s a draft, so only you can see it for now.';
  return `${name} ${isNew ? 'has joined the pond.' : 'is freshly updated.'} ${where}`;
}
export function deletedMessage(frog) {
  return `${frog.name.trim() || 'The frog'} hopped out of your collection.`;
}
// Undo for deletes: puts a frog back in its old spot, or leaves the list alone if it is somehow already there.
export function restoreFrog(records, frog, index) {
  return records.some(r => r.id === frog.id) ? records : records.toSpliced(index, 0, frog);
}
export function restoredMessage(frog) {
  return `${frog.name.trim() || 'The frog'} is back in the pond. ${frog.status === 'published' ? 'Visitors can meet it again.' : 'It’s still a draft, so only you noticed.'}`;
}
// Browser-tab titles: each page says what's on it, so a row of FrogDB tabs, a bookmark or the back-button list can be told apart.
// The field guide names its filters ("3 rare frogs in the wetland"); the editor leads with ✎ while there are unsaved changes.
export function pageTitle(page, {frog, other, summary = '', unsaved = false} = {}) {
  const name = f => f?.name?.trim() || 'Unnamed frog';
  const pencil = unsaved ? '✎ Unsaved: ' : '';
  const titles = {
    guide: summary ? `${summary} · Field guide` : 'Field guide',
    frog: name(frog),
    compare: `${name(frog)} vs ${name(other)}`,
    admin: 'Manage frogs',
    new: `${pencil}${frog?.name?.trim() ? `Adding ${frog.name.trim()}` : 'A new frog'} · Manage frogs`,
    edit: `${pencil}Editing ${name(frog)} · Manage frogs`,
    missing: 'This frog hopped away',
  };
  return `${titles[page] || titles.guide} · FrogDB`;
}
// Pond neighbors for a profile: other published frogs from the same habitat, nearest in rarity, hours and size first.
export function pondNeighbors(records, frog, limit = 3) {
  const closeness = f => (f.rarity === frog.rarity ? 0 : 10) + (f.active === frog.active ? 0 : 5) + Math.abs(f.size - frog.size);
  return records
    .filter(f => f.status === 'published' && f.id !== frog.id && f.habitat === frog.habitat)
    .sort((a, b) => closeness(a) - closeness(b) || a.name.localeCompare(b.name))
    .slice(0, limit);
}
// "How to spot one" tip for a profile: where, when and in what weather to look, which perch to check, how close to creep, what to listen for, and how lucky you'd need to be.
const tipHours = {Dawn: 'at dawn', Daytime: 'in broad daylight', Dusk: 'at dusk', Night: 'after dark'};
const tipSkies = {Drizzle: 'during a light drizzle', Mist: 'when the mist rolls in', Sunshine: 'on a sunny day', Thunderstorm: 'while a thunderstorm rumbles', Breeze: 'when there’s a breeze'};
const tipPerches = {Leaf: 'Check under the big leaves first.', Stone: 'Check the sun-warmed stones first.', Log: 'Check along the mossy logs first.', Reed: 'Check halfway up the reeds first.', 'Lily pad': 'Check the lily pads first.', Mud: 'Check the soft mud at the edges first.'};
const tipSpaces = {Skittish: 'Freeze the moment you see it; it’s gone at the first footstep.', Wary: 'Stay an arm’s length back and it will stay put.', Relaxed: 'Move slowly and you can lean right in.', Bold: 'No need to tiptoe; it may come over to say hello.'};
const tipOdds = {Common: 'Common, so you’ll likely find one before your tea goes cold.', Uncommon: 'Uncommon, so pack a snack and some patience.', Rare: 'Rare, so count yourself lucky and try not to squeal.'};
export function spottingTip(frog) {
  const call = frog.call.trim().replace(/[.!?]+$/, '');
  const listen = call ? ` Listen for ${call[0].toLowerCase()}${call.slice(1)}.` : '';
  const sky = frog.active === 'Night' && frog.weather === 'Sunshine' ? 'once a sunny day has cooled off' : tipSkies[frog.weather]; // no sunshine after dark
  const look = tipPerches[frog.perch] ? ` ${tipPerches[frog.perch]}` : '';
  const near = tipSpaces[frog.space] ? ` ${tipSpaces[frog.space]}` : '';
  return `Try the ${frog.habitat.toLowerCase()} ${tipHours[frog.active]}, ${sky}.${look}${near}${listen} ${tipOdds[frog.rarity]}`;
}
// "Easily mistaken for" on a profile: published frogs of the same main color, most alike first, each with the quickest way to tell the two apart.
// Clues run from what you can see on the frog, to where and when you found it, to what you can hear.
const lower = s => `${s[0].toLowerCase()}${s.slice(1)}`;
export function tellApart(frog, other) {
  if (frog.skin !== other.skin) return `Look closely: this one is ${frog.skin.toLowerCase()}, that one ${other.skin.toLowerCase()}.`;
  if (frog.markings && other.markings && frog.markings !== other.markings) return `Check the pattern: this one is ${frog.markings.toLowerCase()}, that one ${other.markings.toLowerCase()}.`;
  if (frog.eyes && other.eyes && frog.eyes !== other.eyes) return `Look it in the eye: ${frog.eyes.toLowerCase()} eyes on this one, ${other.eyes.toLowerCase()} on that one.`;
  if (Math.abs(frog.size - other.size) >= 1.5) return `Size it up: this one is ${frog.size} cm, that one ${other.size} cm.`;
  if (frog.habitat !== other.habitat) return `Check where you’re standing: this one keeps to the ${frog.habitat.toLowerCase()}, that one to the ${other.habitat.toLowerCase()}.`;
  if (frog.active !== other.active) return `Check the clock: this one comes out ${tipHours[frog.active]}, that one ${tipHours[other.active]}.`;
  if (Math.abs(frog.croak - other.croak) >= 3) return `Listen: this one is ${frog.croak > other.croak ? 'much louder' : 'much quieter'}, ${frog.croak} of 10 against ${other.croak}.`;
  const call = f => lower(f.call.trim().replace(/[.!?]+$/, ''));
  return `Listen for the call: this one makes ${call(frog)}, that one ${call(other)}.`;
}
export function mistakenFor(records, frog, limit = 2) {
  const likeness = f => Math.abs(f.size - frog.size) + (f.habitat === frog.habitat ? 0 : 1) + (f.skin === frog.skin ? 0 : 1);
  return records
    .filter(f => f.status === 'published' && f.id !== frog.id && f.color === frog.color)
    .sort((a, b) => likeness(a) - likeness(b) || a.name.localeCompare(b.name))
    .slice(0, limit)
    .map(f => ({frog: f, tell: tellApart(frog, f)}));
}
// Recently visited frogs, newest first. A revisit hops back to the front; the shelf keeps the last few only.
export function loadRecent(storage) {
  try {
    const ids = JSON.parse(storage.getItem(RECENT_KEY) ?? '[]');
    return Array.isArray(ids) ? [...new Set(ids.filter(id => typeof id === 'string'))].slice(0, 6) : [];
  } catch { return []; }
}
export function pushRecent(storage, recent, id, limit = 6) {
  const next = [id, ...recent.filter(x => x !== id)].slice(0, limit);
  try { storage.setItem(RECENT_KEY, JSON.stringify(next)); } catch { /* storage is optional here; the session still remembers */ }
  return next;
}
// The frogs to show on the shelf: published ones only, in visit order, skipping any that were deleted or unpublished.
export function recentFrogs(records, recent, skip = '') {
  return recent.filter(id => id !== skip).map(id => records.find(r => r.id === id && r.status === 'published')).filter(Boolean);
}
// One removable chip per active field guide filter, in dropdown order; "key" names the filter a click should reset.
const chipCompany = {'Loner': 'Keeps to itself', 'Pairs': 'Comes in pairs', 'Small gang': 'Small gangs', 'Big chorus': 'Big choruses'};
const chipPerch = {'Leaf': 'Under leaves', 'Stone': 'On stones', 'Log': 'On logs', 'Reed': 'Up reeds', 'Lily pad': 'On lily pads', 'Mud': 'In the mud'};
const chipSpace = {'Skittish': 'Quick to bolt', 'Wary': 'Keeps its distance', 'Relaxed': 'Fine up close', 'Bold': 'Bold as brass'};
const chipSkin = {'Smooth': 'Smooth-skinned', 'Velvety': 'Velvety', 'Bumpy': 'Bumpy', 'Ridged': 'Ridged', 'See-through': 'See-through'};
const chipSwim = {'Stays dry': 'Stays dry', 'Paddler': 'Paddlers', 'Floater': 'Floaters', 'Diver': 'Divers', 'Skimmer': 'Skimmers'};
const chipPattern = {'Plain': 'Plain', 'Spotted': 'Spotty', 'Speckled': 'Freckled', 'Striped': 'Stripy', 'Two-tone': 'Two-tone', 'Masked': 'Marked face'};
const chipEyes = {'Gold': 'Gold-eyed', 'Copper': 'Copper-eyed', 'Silver': 'Silver-eyed', 'Dark': 'Dark-eyed', 'Red': 'Red-eyed', 'Green': 'Green-eyed'};
const chipTracks = {'Tiny dots': 'Tiny dot tracks', 'Round pads': 'Round-toed tracks', 'Webbed fans': 'Webbed tracks', 'Starfish toes': 'Starfish tracks', 'Belly smudge': 'Belly smudges'};
const chipHours = {Dawn: 'Out at dawn', Daytime: 'Out by day', Dusk: 'Out at dusk', Night: 'Out at night'};
export function filterChips({query = '', habitat = 'All habitats', rarity = 'Any rarity', size = 'Any size', color = 'Any color', active = 'Any time', weather = 'Any weather', season = 'Any season', perch = 'Any perch', space = 'Any distance', skin = 'Any texture', swim = 'Any swimmer', pattern = 'Any pattern', eyes = 'Any eye color', tracks = 'Any footprint', menu = 'Any snack', company = 'Any company', sound = 'Any call', volume = 'Any volume', met = 'all'} = {}) {
  const chips = [];
  if (query.trim()) chips.push({key: 'query', label: `Search: “${query.trim()}”`});
  if (habitat !== 'All habitats') chips.push({key: 'habitat', label: habitat});
  if (rarity !== 'Any rarity') chips.push({key: 'rarity', label: rarity});
  if (size !== 'Any size') chips.push({key: 'size', label: size});
  if (color !== 'Any color') chips.push({key: 'color', label: color});
  if (active !== 'Any time') chips.push({key: 'active', label: chipHours[active] || active});
  if (weather !== 'Any weather') chips.push({key: 'weather', label: `Loves ${weather.toLowerCase()}`});
  if (season !== 'Any season') chips.push({key: 'season', label: `Best in ${season.toLowerCase()}`});
  if (perch !== 'Any perch') chips.push({key: 'perch', label: chipPerch[perch] || perch});
  if (space !== 'Any distance') chips.push({key: 'space', label: chipSpace[space] || space});
  if (skin !== 'Any texture') chips.push({key: 'skin', label: chipSkin[skin] || skin});
  if (swim !== 'Any swimmer') chips.push({key: 'swim', label: chipSwim[swim] || swim});
  if (pattern !== 'Any pattern') chips.push({key: 'pattern', label: chipPattern[pattern] || pattern});
  if (eyes !== 'Any eye color') chips.push({key: 'eyes', label: chipEyes[eyes] || eyes});
  if (tracks !== 'Any footprint') chips.push({key: 'tracks', label: chipTracks[tracks] || tracks});
  if (menu !== 'Any snack') chips.push({key: 'menu', label: `Eats ${menu.toLowerCase()}`});
  if (company !== 'Any company') chips.push({key: 'company', label: chipCompany[company] || company});
  if (sound !== 'Any call') chips.push({key: 'sound', label: `${callWords[sound][0].toUpperCase()}${callWords[sound].slice(1)} call`});
  if (volume !== 'Any volume') chips.push({key: 'volume', label: `${volumeWords[volume][0].toUpperCase()}${volumeWords[volume].slice(1)} croak`});
  if (met !== 'all') chips.push({key: 'met', label: {new: 'Not yet met', met: 'Already met', fave: 'On my lily pad', noted: 'With my notes'}[met]});
  return chips;
}
// "Did you mean…?" for a search or link that found nothing: the published frog whose name (or scientific name)
// (or profile link) is a near-miss for what was typed. Compares word for word, so "fernbow" finds Fernbrow and "lavendar horn" finds Lavender horn.
const typoDistance = (a, b) => {
  let row = Array.from({length: b.length + 1}, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
};
export function suggestFrog(records, text) {
  const typed = String(text ?? '').toLowerCase().replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (typed.length < 3) return null;
  const words = typed.split(' ').length, allowed = Math.min(3, Math.max(1, Math.floor(typed.length / 4)));
  let best = null, bestScore = Infinity;
  for (const frog of records.filter(r => r.status === 'published')) {
    for (const label of [frog.name, frog.scientific, frog.id]) {
      const parts = label.toLowerCase().split(/[\s-]+/);
      for (let i = 0; i + words <= parts.length; i++) {
        const score = typoDistance(typed, parts.slice(i, i + words).join(' '));
        if (score < bestScore || (score === bestScore && best && frog.name.localeCompare(best.name) < 0)) { best = frog; bestScore = score; }
      }
    }
  }
  return bestScore <= allowed ? best : null;
}
// "Pond records" badges for a profile: where the frog ranks by size and croak among published frogs
// (counting from whichever end is closer), plus any habitat superlative it holds. Ties are called "joint".
const ordinal = n => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
const rankBadge = (pond, frog, key, [high, low]) => {
  const above = pond.filter(f => f[key] > frog[key]).length, below = pond.filter(f => f[key] < frog[key]).length;
  const joint = pond.filter(f => f[key] === frog[key]).length > 1 ? 'Joint ' : '';
  const [place, word] = above <= below ? [above + 1, high] : [below + 1, low];
  return {place, word, label: place === 1 ? `${joint}${joint ? word : word[0].toUpperCase() + word.slice(1)} of all ${pond.length}` : `${joint}${ordinal(place)} ${word} of ${pond.length}`};
};
export function pondRecords(records, frog) {
  const pond = records.filter(f => f.status === 'published' || f.id === frog.id);
  if (pond.length < 2) return [];
  const badges = [], local = pond.filter(f => f.habitat === frog.habitat), where = `in the ${frog.habitat.toLowerCase()}`;
  for (const [key, words] of [['size', ['biggest', 'smallest']], ['croak', ['loudest', 'quietest']]]) {
    const overall = rankBadge(pond, frog, key, words);
    badges.push({key, label: overall.label, top: overall.place === 1});
    if (local.length < 2 || local.length === pond.length) continue;
    const near = rankBadge(local, frog, key, words);
    if (near.place === 1 && overall.place !== 1) badges.push({key, label: near.label.replace(/ of all \d+$/, ` ${where}`), top: true});
  }
  return badges;
}
// Field guide filters and sort as a shareable link, e.g. "#/?habitat=Wetland&sort=loud". Defaults stay out of the link,
// and anything a link gets wrong (unknown habitat, made-up sort) is quietly ignored so a mangled URL still opens the guide.
export const filterDefaults = {query: '', habitat: 'All habitats', rarity: 'Any rarity', size: 'Any size', color: 'Any color', active: 'Any time', weather: 'Any weather', season: 'Any season', perch: 'Any perch', space: 'Any distance', skin: 'Any texture', swim: 'Any swimmer', pattern: 'Any pattern', eyes: 'Any eye color', tracks: 'Any footprint', menu: 'Any snack', company: 'Any company', sound: 'Any call', volume: 'Any volume', met: 'all', sort: 'name'};
export const sortKeys = ['name', 'zname', 'size', 'big', 'heavy', 'light', 'loud', 'quiet', 'far', 'near', 'lengths', 'rare', 'common', 'bold', 'shy', 'season', 'easy', 'tricky'];
const linkParams = {query: 'q', habitat: 'habitat', rarity: 'rarity', size: 'size', color: 'color', active: 'hours', weather: 'weather', season: 'season', perch: 'perch', space: 'space', skin: 'skin', swim: 'swim', pattern: 'pattern', eyes: 'eyes', tracks: 'tracks', menu: 'menu', company: 'company', sound: 'sound', volume: 'volume', met: 'met', sort: 'sort'};
const linkChoices = {habitat: habitats, rarity: ['Common', 'Uncommon', 'Rare'], size: sizeClasses, color: colors, active: activeHours, weather: weathers, season: seasons, perch: perches, space: spaces, skin: skins, swim: swims, pattern: markings, eyes: eyeColors, tracks: footprints, menu: menuCourses, company: companies, sound: sounds, volume: croakLevels, met: ['new', 'met', 'fave', 'noted'], sort: sortKeys};
export function filterLink(state = {}) {
  const params = new URLSearchParams();
  for (const [key, param] of Object.entries(linkParams)) {
    const value = key === 'query' ? String(state.query ?? '').trim() : state[key];
    if (value && value !== filterDefaults[key]) params.set(param, value);
  }
  const text = params.toString();
  return text ? `#/?${text}` : '#/';
}
export function readFilterLink(hash = '') {
  const state = {...filterDefaults}, at = hash.indexOf('?');
  if (at < 0) return state;
  const params = new URLSearchParams(hash.slice(at + 1));
  for (const [key, param] of Object.entries(linkParams)) {
    const value = params.get(param);
    if (value === null) continue;
    if (key === 'query') state.query = value.trim().slice(0, 100);
    else if (linkChoices[key].includes(value)) state[key] = value;
  }
  return state;
}
// One test per field guide filter: does this frog fit the chosen value? `saved` holds the visitor's own lists of met and favorite frogs.
const filterTests = {
  habitat: (f, v) => f.habitat === v, rarity: (f, v) => f.rarity === v, size: (f, v) => sizeClass(f.size) === v, color: (f, v) => f.color === v,
  active: (f, v) => f.active === v, weather: (f, v) => f.weather === v, season: (f, v) => f.season === v, perch: (f, v) => f.perch === v,
  space: (f, v) => f.space === v, skin: (f, v) => f.skin === v, swim: (f, v) => f.swim === v, pattern: (f, v) => f.markings === v,
  eyes: (f, v) => f.eyes === v, tracks: (f, v) => f.tracks === v, menu: onMenu, company: (f, v) => f.company === v, sound: (f, v) => f.sound === v,
  volume: (f, v) => croakLabel(f.croak) === v,
  met: (f, v, {met, faves, notes}) => v === 'fave' ? faves.has(f.id) : v === 'noted' ? notes.has(f.id) : (v === 'met') === met.has(f.id)
};
const matchesQuery = (frog, query) => !String(query ?? '').trim() || Boolean(searchHit(frog, query));
const passes = (frog, state, saved, skip) => Object.entries(filterTests).every(([key, fits]) => key === skip || (state[key] ?? filterDefaults[key]) === filterDefaults[key] || fits(frog, state[key], saved));
// The published frogs that fit the search and every filter, in no particular order.
export function filterFrogs(records, state = {}, saved = {}) {
  const lists = {met: new Set(), faves: new Set(), notes: new Map(), ...saved};
  return records.filter(f => f.status === 'published' && matchesQuery(f, state.query) && passes(f, state, lists));
}
// "See 7 others" links on a profile: for each attribute the field guide can filter by, how many other published frogs share this
// frog's answer, and the filtered link that lists them. Favorite food is missing on purpose: it has its own "More fans of" links.
export function sharedTraits(records, frog) {
  const traits = [
    ['Size', 'size', sizeClass(frog.size)], ['Habitat', 'habitat', frog.habitat], ['Rarity', 'rarity', frog.rarity], ['Active hours', 'active', frog.active],
    ['Favorite weather', 'weather', frog.weather], ['Best season', 'season', frog.season], ['Favorite perch', 'perch', frog.perch], ['Personal space', 'space', frog.space],
    ['Skin texture', 'skin', frog.skin], ['Swimming style', 'swim', frog.swim], ['Markings', 'pattern', frog.markings], ['Eye color', 'eyes', frog.eyes],
    ['Footprints', 'tracks', frog.tracks], ['Company kept', 'company', frog.company], ['Call type', 'sound', frog.sound], ['Main color', 'color', frog.color], ['Croak volume', 'volume', croakLabel(frog.croak)]
  ];
  return Object.fromEntries(traits.map(([label, key, value]) => [label, {value, link: filterLink({[key]: value}), others: filterFrogs(records, {[key]: value}).filter(f => f.id !== frog.id).length}]));
}
// The number beside each filter choice: how many frogs you'd see if you picked it, keeping the search and every other filter as is.
export function filterCounts(records, state = {}, saved = {}) {
  const lists = {met: new Set(), faves: new Set(), notes: new Map(), ...saved}, pond = records.filter(f => f.status === 'published' && matchesQuery(f, state.query));
  return Object.fromEntries(Object.entries(filterTests).map(([key, fits]) => {
    const others = pond.filter(f => passes(f, state, lists, key));
    return [key, Object.fromEntries(linkChoices[key].map(value => [value, others.filter(f => fits(f, value, lists)).length]))];
  }));
}
// "So close" ways out of an empty result: which one filter to drop, and how many frogs that brings back, most frogs first.
// If no single filter is to blame, looks for a pair. Pointless with one filter on (that's just "Clear filters"), so it stays quiet.
export function nearMisses(records, state = {}, saved = {}, limit = 4) {
  const chips = filterChips(state);
  if (chips.length < 2 || filterFrogs(records, state, saved).length) return [];
  const tries = groups => groups.map(group => {
    const without = Object.fromEntries(group.map(c => [c.key, filterDefaults[c.key]]));
    return {keys: group.map(c => c.key), labels: group.map(c => c.label), count: filterFrogs(records, {...state, ...without}, saved).length};
  }).filter(t => t.count).sort((a, b) => b.count - a.count).slice(0, limit);
  const singles = tries(chips.map(c => [c]));
  return singles.length || chips.length < 3 ? singles : tries(chips.flatMap((a, i) => chips.slice(i + 1).map(b => [a, b])));
}
// "In a nutshell" blurb for a profile: one plain sentence covering size, rarity, habitat, hours, croak and leap,
// so a visitor gets the gist before the full field notes (and has something tidy to paste to a friend).
const nutshellCroak = n => n <= 2 ? 'barely above a whisper' : n <= 4 ? 'at garden-chat volume' : n <= 6 ? 'at porch-conversation volume' : n <= 8 ? 'at dinner-party volume' : 'loud enough to fill a room';
const nutshellLeap = n => n < 20 ? 'polite shuffle' : n < 45 ? 'puddle-hopper' : n < 80 ? 'lily-pad skipper' : n < 120 ? 'brook-clearer' : 'absolute show-off';
export function nutshell(frog) {
  const leap = nutshellLeap(frog.leap);
  return `A ${sizeClass(frog.size).toLowerCase()}, ${frog.rarity.toLowerCase()} ${frog.habitat.toLowerCase()} frog that comes out ${tipHours[frog.active]}, croaks ${nutshellCroak(frog.croak)} and leaps ${frog.leap} cm, ${/^[aeiou]/.test(leap) ? 'an' : 'a'} ${leap}.`;
}
// "Quick peek" pop-up: the facts worth knowing at a glance, plus this frog's place in the list on screen and who sits either side.
// The list wraps round, so flipping past the last frog lands back on the first.
export function quickPeek(list, id) {
  const i = list.findIndex(f => f.id === id);
  if (i < 0) return null;
  const frog = list[i], alone = list.length < 2;
  return {
    frog,
    place: alone ? 'The only frog on this page' : `Frog ${i + 1} of ${list.length}`,
    prev: alone ? null : list[(i - 1 + list.length) % list.length],
    next: alone ? null : list[(i + 1) % list.length],
    facts: [
      ['Personality', frog.temperament],
      ['Look for', `${frog.color}, ${frog.markings.toLowerCase()} markings, ${frog.eyes.toLowerCase()} eyes`],
      ['Listen for', frog.call],
      ['When to go', `${frog.active}, best in ${frog.season.toLowerCase()}`],
      ['Personal space', `${frog.space} · ${spaceLabel(frog.space)}`],
      ['Favorite food', frog.diet]
    ].filter(([, value]) => value)
  };
}
// Frog passport: how many published frogs this browser has met, overall and per habitat,
// so a visitor can see at a glance which corner of the field guide still needs exploring.
export function passport(records, met) {
  const pond = records.filter(r => r.status === 'published');
  const total = pond.length;
  if (!total) return null;
  const count = list => list.filter(f => met.has(f.id)).length;
  const seen = count(pond), left = total - seen;
  const line = !seen ? 'No stamps yet. Open any frog’s profile to collect your first.'
    : !left ? `All ${total} frogs met. You are, officially, a frog person.`
    : `${seen} of ${total} frogs met. ${left} still lurking somewhere in the reeds.`;
  const stamps = habitats.map(habitat => {
    const local = pond.filter(f => f.habitat === habitat), n = count(local);
    return {habitat, met: n, total: local.length, done: n === local.length, label: n === local.length ? `${habitat} · all ${local.length} ✓` : `${habitat} · ${n} of ${local.length}`};
  }).filter(s => s.total);
  return {met: seen, total, left, line, stamps};
}
// "What do these mean?" glossary for a profile: what each scale measures, where its cut-offs fall,
// and where this particular frog lands, so "croak 7 of 10" means something to a first-time visitor.
const article = word => /^[aeiou]/i.test(word) ? 'an' : 'a';
export function glossary(frog) {
  const croak = croakLabel(frog.croak).toLowerCase(), leap = leapLabel(frog.leap).toLowerCase();
  return [
    ['Size', `Nose to rump, in centimeters. Under 3.5 cm is pocket-sized, under 5.5 cm is palm-sized, anything bigger is hand-filling. This one is ${sizeClass(frog.size).toLowerCase()}.`],
    ['Weight', `In grams, taken when the frog agreed to sit still. Round frogs run heavy for their size and leggy ones run light. This one is ${lower(weightLikeness(frog.weight))}.`],
    ['Rarity', `How often our imaginary field observers bump into one: Common, Uncommon or Rare. This one is ${frog.rarity.toLowerCase()}.`],
    ['Active hours', `When it is most likely to be out and about. The rest of the time, assume it is napping somewhere damp. This one comes out ${tipHours[frog.active]}.`],
    ['Company kept', `How many of its own kind it is usually seen with: ${companies.join(', ').replace(/, ([^,]*)$/, ' or $1').toLowerCase()}. This one: ${companyLabel(frog.company).toLowerCase()}.`],
    ['Personal space', `How close you can get before it leaves: ${spaces.join(', ').replace(/, ([^,]*)$/, ' or $1').toLowerCase()}. This one: ${spaceLabel(frog.space).toLowerCase()}.`],
    ['Skin texture', `How its skin looks up close (looking only, please; no poking): ${skins.join(', ').replace(/, ([^,]*)$/, ' or $1').toLowerCase()}. This one: ${skinLabel(frog.skin).toLowerCase()}.`],
    ['Swimming style', `What it does when it meets water, so you know whether to look in the pond or beside it: ${swims.join(', ').replace(/, ([^,]*)$/, ' or $1').toLowerCase()}. This one: ${swimLabel(frog.swim).toLowerCase()}.`],
    ['Markings', `The pattern on its skin, the quickest way to tell two same-colored frogs apart: ${markings.join(', ').replace(/, ([^,]*)$/, ' or $1').toLowerCase()}. This one: ${markingLabel(frog.markings).toLowerCase()}.`],
    ['Eye color', `The color of its eyes, worth a look when two frogs share a color and a pattern: ${eyeColors.join(', ').replace(/, ([^,]*)$/, ' or $1').toLowerCase()}. This one: ${eyeLabel(frog.eyes).toLowerCase()}.`],
    ['Footprints', `The tracks it leaves in soft mud, for when the frog itself has already left: ${footprints.join(', ').replace(/, ([^,]*)$/, ' or $1').toLowerCase()}. This one: ${footprintLabel(frog.tracks).toLowerCase()}.`],
    ['Call type', `What its call sounds like, for when you hear a frog but never see it: ${sounds.join(', ').replace(/, ([^,]*)$/, ' or $1').toLowerCase()}. This one: ${lower(soundLabel(frog.sound))}.`],
    ['Croak volume', `A 1 to 10 scale, two points per step: ${croakLevels.join(', ').toLowerCase()}. Its ${frog.croak} puts it at ${croak}.`],
    ['Best leap', `Its longest single hop, in centimeters. Under 20 cm is a polite shuffle, 120 cm or more is an absolute show-off. Its ${frog.leap} cm makes it ${article(leap)} ${leap}.`]
  ].map(([term, meaning]) => ({term, meaning}));
}
// "By habitat" layout: the already filtered and sorted frogs, split into one shelf per habitat, empty habitats skipped.
const habitatIntros = {
  'Cloud forest': 'Up where the leaves stay damp and nobody is in a hurry.',
  'Riverbank': 'Stone-sitters and ripple-watchers, never far from moving water.',
  'Wetland': 'The marsh crowd. Mud, reeds and very strong opinions about puddles.',
  'Woodland': 'Leaf-litter lurkers who blend right in until they blink.'
};
export function habitatGroups(list) {
  return habitats.map(habitat => {
    const frogs = list.filter(f => f.habitat === habitat);
    return {habitat, frogs, count: `${frogs.length} ${frogs.length === 1 ? 'frog' : 'frogs'}`, intro: habitatIntros[habitat]};
  }).filter(g => g.frogs.length);
}
// "Who's up right now?": the visitor's local clock picks an active-hours slot, and the line counts the published frogs keeping it.
export function hourSlot(date = new Date()) {
  const h = date.getHours();
  return h >= 5 && h < 8 ? 'Dawn' : h >= 8 && h < 17 ? 'Daytime' : h >= 17 && h < 20 ? 'Dusk' : 'Night';
}
const slotGreetings = {Dawn: 'Early start? It’s dawn', Daytime: 'Good day. It’s daytime', Dusk: 'Good evening. It’s dusk', Night: 'Up late? It’s night-time'};
export function outNow(records, date = new Date()) {
  const slot = hourSlot(date);
  const count = records.filter(r => r.status === 'published' && r.active === slot).length;
  const who = count === 1 ? 'one frog is' : `${count} frogs are`;
  const line = count ? `${slotGreetings[slot]} where you are, so ${who} probably up and about.` : `${slotGreetings[slot]} where you are, and every frog here is fast asleep. Try again in a few hours.`;
  return {slot, count, line};
}
// "Plan a pond walk": a season-by-time timetable of how many frogs are about. It keeps the search and every other filter,
// but ignores the season and active-hours filters, so you can always see how the rest of the year compares.
const walkTimes = {Dawn: 'at dawn', Daytime: 'in the daytime', Dusk: 'at dusk', Night: 'at night'};
const walkName = (season, slot) => `${season === 'Autumn' ? 'an' : 'a'} ${season.toLowerCase()} walk ${walkTimes[slot]}`;
export function walkPlanner(records, state = {}, saved = {}, date = new Date()) {
  const frogs = n => `${n} ${n === 1 ? 'frog' : 'frogs'}`;
  const pond = filterFrogs(records, {...state, season: filterDefaults.season, active: filterDefaults.active}, saved);
  const rows = seasons.map(season => ({season, cells: activeHours.map(slot => {
    const count = pond.filter(f => f.season === season && f.active === slot).length;
    return {season, slot, count, now: season === seasonNow(date) && slot === hourSlot(date), picked: season === state.season && slot === state.active, label: `${season} ${walkTimes[slot]}: ${frogs(count)}`};
  })}));
  const cells = rows.flatMap(r => r.cells), most = Math.max(...cells.map(c => c.count)), best = cells.filter(c => c.count === most), picked = cells.find(c => c.picked);
  const busiest = !most ? 'No frogs fit your search and other filters, so there’s nobody to plan around. Loosen one and try again.'
    : best.length > 2 ? `No clear winner: ${best.length} different walks tie at ${frogs(most)} each. Go whenever your boots are dry.`
    : `Best odds: ${best.map(c => walkName(c.season, c.slot)).join(' or ')}, with ${frogs(most)} about${best.length > 1 ? ' each time' : ''}.`;
  return {rows, most, busiest, picked: picked ? `You’ve picked ${walkName(picked.season, picked.slot)}: ${picked.count ? frogs(picked.count) : 'no frogs, just you and the mud'}.` : ''};
}
// "Actual size" ruler on a profile: an everyday object of about the same length, picked by closest ratio,
// and a ruler long enough to hold the frog (8 cm covers every starter frog; bigger custom frogs get a longer one).
const lookalikes = [[0.7, 'a grain of rice'], [1.5, 'a shirt button'], [2.5, 'a postage stamp'], [3.3, 'a paperclip'], [4.4, 'a bottle cork'], [5, 'an AA battery'], [6, 'a house key'], [8.6, 'a credit card'], [13, 'a teaspoon'], [17, 'a pencil'], [30, 'a school ruler'], [40, 'a baguette, if you’re generous']];
export function lifeSize(frog) {
  const [, thing] = lookalikes.reduce((best, item) => Math.abs(Math.log(item[0] / frog.size)) < Math.abs(Math.log(best[0] / frog.size)) ? item : best);
  return {cm: frog.size, ruler: Math.max(8, Math.ceil(frog.size)), likeness: `About as long as ${thing}.`};
}
// Weight in familiar terms: the everyday object closest to this many grams, by ratio, so "13 g" means something.
const counterweights = [[0.3, 'a garden pea'], [1, 'a paperclip'], [2.5, 'a penny'], [4.5, 'a sheet of printer paper'], [7, 'a marshmallow'], [12, 'a strawberry'], [23, 'an AA battery'], [35, 'a slice of bread'], [46, 'a golf ball'], [60, 'an egg'], [75, 'a kiwi fruit'], [95, 'a deck of cards'], [180, 'a smartphone'], [400, 'a can of soup'], [1000, 'a bag of sugar'], [4500, 'a house cat, who was not consulted']];
export function weightLikeness(grams) {
  const gap = item => Math.abs(Math.log(item[0] / grams));
  return `About as heavy as ${counterweights.reduce((best, item) => gap(item) < gap(best) ? item : best)[1]}`;
}
// "Say it like" guide for a scientific name: split each word into syllables, respell them the way they sound and
// shout the stressed one, e.g. "Hyla frondosa" becomes "HEE-lah fron-DOH-sah". A friendly best guess, not a ruling.
const openVowels = {a: 'ah', e: 'eh', i: 'ee', o: 'oh', u: 'oo'}, blends = {ae: 'ee', oe: 'ee', au: 'ow'};
const longEndings = /(os|in|at)(a|us|um)$|ita$|alis$|ura$/; // endings that pull the stress onto the second-to-last syllable
function sayWord(word) {
  const w = word.toLowerCase().replace(/[^a-z]/g, '').replace(/ph/g, 'f').replace(/rh/g, 'r').replace(/ch/g, 'k').replace(/qu/g, 'kw').replace(/c(?=[eiy]|ae|oe)/g, 's').replace(/c/g, 'k').replace(/(?!^y[aeiou])y/g, 'i');
  const units = w.match(/ae|oe|au|th|[a-z]/g) || [];
  const isVowel = u => /^[aeiou]/.test(u);
  if (!units.some(isVowel)) return w;
  // Each vowel starts a syllable; consonants between two vowels are shared out, keeping blends like "tr" and "pl" together.
  const syllables = [];
  let onset = [];
  units.forEach((u, i) => {
    if (isVowel(u)) { syllables.push({onset, vowel: u, coda: []}); onset = []; return; }
    if (!syllables.length) return onset.push(u);
    const rest = units.slice(i + 1), next = rest.findIndex(isVowel);
    const blend = next === 1 && /^([bdfgkpt]|th)$/.test(u) && /^[lrw]$/.test(rest[0]);
    if (next === 0 || blend || onset.length) onset.push(u); else syllables.at(-1).coda.push(u);
  });
  const n = syllables.length, penult = syllables[n - 2];
  const stressed = n < 3 ? 0 : penult.coda.length || blends[penult.vowel] || longEndings.test(w) ? n - 2 : n - 3;
  return syllables.map((s, i) => {
    const text = s.onset.join('') + (blends[s.vowel] || (s.coda.length ? s.vowel : openVowels[s.vowel])) + s.coda.join('');
    return i === stressed ? text.toUpperCase() : text;
  }).join('-');
}
export function sayItLike(scientific) {
  return String(scientific ?? '').split(/\s+/).map(sayWord).filter(Boolean).join(' ');
}
// Printable spotting checklist: the frogs on screen, in the order shown, as a tick-box list with
// where to look, when to go and what to listen for. `summary` is the field guide's own result line.
const checkPerches = {Leaf: 'Under big leaves', Stone: 'On sun-warmed stones', Log: 'Along mossy logs', Reed: 'Halfway up the reeds', 'Lily pad': 'On the lily pads', Mud: 'In the soft mud'};
export function spottingChecklist(list, summary = '') {
  if (!list.length) return null;
  const rows = list.map(f => {
    const call = String(f.call || '').trim().replace(/[.!?]+$/, '');
    return {id: f.id, name: f.name, scientific: f.scientific, habitat: f.habitat, look: checkPerches[f.perch] || 'Anywhere it likes', when: `${chipHours[f.active] || 'Any time'}, best in ${String(f.season || 'spring').toLowerCase()}`, listen: call || 'It isn’t telling'};
  });
  const goal = list.length === 1 ? 'Tick it' : list.length === 2 ? 'Tick both' : `Tick all ${list.length}`;
  return {title: 'Spotting checklist', line: summary ? `${summary[0].toUpperCase()}${summary.slice(1)}, to tick off on your next walk.` : '', rows, footer: `Spotted ____ of ${list.length}. ${goal} and you may call yourself a frog finder. The frogs are imaginary; the fresh air is real.`};
}
// Field guide search: which part of a frog matched, with a short snippet around the match so a
// card can say why it turned up ("Found in its call: …a soft, two-note whistle"). Fields are
// checked in this order, so a frog named for its whistle is found by its name first.
const searchFields = [['name', 'its name'], ['scientific', 'its scientific name'], ['temperament', 'its personality'], ['move', 'its signature move'], ['call', 'its call'], ['diet', 'its favorite food'], ['namesake', 'the story of its name'], ['description', 'its description']];
export function searchHit(frog, text, room = 30) {
  const needle = String(text ?? '').trim().toLowerCase();
  if (!needle) return null;
  for (const [field, label] of searchFields) {
    const value = String(frog?.[field] ?? '');
    const at = value.toLowerCase().indexOf(needle);
    if (at < 0) continue;
    let start = Math.max(0, at - room), end = Math.min(value.length, at + needle.length + room);
    // Trim to whole words so a snippet never starts or ends mid-word.
    if (start > 0) { const gap = value.indexOf(' ', start); start = gap >= 0 && gap < at ? gap + 1 : at; }
    if (end < value.length) { const gap = value.lastIndexOf(' ', end); end = gap > at + needle.length ? gap : at + needle.length; }
    return {field, label, before: (start > 0 ? '…' : '') + value.slice(start, at), match: value.slice(at, at + needle.length), after: value.slice(at + needle.length, end).replace(/[\s,;:]+$/, '') + (end < value.length ? '…' : '')};
  }
  return null;
}
// "Stuck for a name?" on the new frog form: a made-up common name, scientific name and origin line, built from the
// frog's color, markings and habitat. `turn` steps through the ideas; names already in the collection are skipped.
const nameColors = {
  'Green': [['Basil', 'basilica'], ['Gherkin', 'cucumerina'], ['Juniper', 'juniperina']],
  'Blue': [['Blueberry', 'myrtillina'], ['Cornflower', 'centaurina'], ['Bluebell', 'campanulina']],
  'Yellow & gold': [['Mustard', 'sinapina'], ['Marigold', 'calendulina'], ['Butterscotch', 'butyrina']],
  'Orange & red': [['Paprika', 'paprikana'], ['Marmalade', 'marmelina'], ['Tomato', 'lycopersina']],
  'Pink': [['Radish', 'raphanina'], ['Peony', 'paeonina'], ['Sherbet', 'sorbetina']],
  'Purple': [['Beetroot', 'betacina'], ['Fig', 'caricina'], ['Mulberry', 'morina']],
  'Brown & black': [['Walnut', 'juglandina'], ['Cocoa', 'cacaotina'], ['Treacle', 'melassina']],
  'Grey & white': [['Porridge', 'avenina'], ['Oyster', 'ostreina'], ['Dumpling', 'farinosa']]
};
const namePlaces = {
  'Cloud forest': [['canopy', 'Hyla', 'life up in the canopy'], ['mist', 'Litoria', 'habit of appearing out of the mist'], ['treetop', 'Rhacophora', 'preference for the top branch']],
  'Riverbank': [['brook', 'Rana', 'loyalty to one small brook'], ['ripple', 'Litoria', 'interest in ripples'], ['shingle', 'Amolopa', 'favorite stretch of shingle']],
  'Wetland': [['marsh', 'Rana', 'fondness for a good marsh'], ['reedbed', 'Hyperolia', 'address in the reedbed'], ['bog', 'Microhyla', 'high opinion of bogs']],
  'Woodland': [['thicket', 'Hyla', 'talent for vanishing into thickets'], ['acorn', 'Microhyla', 'collection of acorns'], ['bramble', 'Theloderma', 'nerve around brambles']]
};
const nameMarks = {'Plain': ['', 'skin'], 'Spotted': ['-spotted', 'spots'], 'Speckled': ['-freckled', 'freckles'], 'Striped': ['-striped', 'stripes'], 'Two-tone': ['-bellied', 'belly'], 'Masked': ['-masked', 'mask']};
export function suggestName({color, markings: pattern, habitat} = {}, taken = [], turn = 0) {
  const shades = nameColors[color] || nameColors.Green, places = namePlaces[habitat] || namePlaces.Wetland, [mark, feature] = nameMarks[pattern] || nameMarks.Plain;
  const used = new Set(taken.flatMap(f => [f.name, f.scientific]).map(n => String(n ?? '').trim().toLowerCase()));
  // Every shade meets every place once, and both change from one idea to the next so "Another one" never feels like a repeat.
  const ideas = Array.from({length: shades.length * places.length}, (_, i) => {
    const [shade, epithet] = shades[i % shades.length], [place, genus, reason] = places[(i + Math.floor(i / shades.length)) % places.length];
    return {name: `${shade}${mark} ${place} frog`, scientific: `${genus} ${epithet}`, namesake: `Named for its ${shade.toLowerCase()}-colored ${feature} and its ${reason}.`};
  }).filter(idea => !used.has(idea.name.toLowerCase()) && !used.has(idea.scientific.toLowerCase()));
  return ideas.length ? ideas[turn % ideas.length] : null;
}
