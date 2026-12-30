// The story of Dragon Hollow, all of its words. When each part is told is in ../story.js.
//
// THE SECRET, for whoever writes more: the seventh dragon is called Wonder, and it is the player's own dragon,
// the only one that nobody ever named and the only one that changes color. The rhyme has the name all along.
// So before the ending, never write the word "wonder" outside the rhyme, and never explain the player's dragon.
// The great dragons go by their titles here, because the player gives them names of her own.

export const NAME = 'WONDER';
export const RHYME = 'Six lay down with the snow piled under,\nNo sword, no spell, no clap of thunder.\nNobody saw and nobody knew\nThe night that the hollow lost its wonder.';

export const OPENING = [
  'Sit down a moment. You have been warming eggs for me all this time, and I never told you where they came from. I was hoping you would not ask, because I don\'t know.',
  'What I do know is this. Six great dragons once kept this hollow: the Sun Dragon, the Moon Serpent, the Winter Queen, the Living Mountain, the Storm of Three and the Bookwyrm. Then, a hundred winters ago, all six fell asleep in one night. They slept so deeply that they curled up small, and smaller, and turned back into eggs.',
  `The page that says why is torn out of our book. All we have is a skipping rhyme. Nobody ever wrote it down. We only sing it.\n\n${RHYME}`,
  'Ever since, we have had the Hush. It is not a monster. It is the quiet that settles wherever nobody is asking anything, and no egg can hatch in it. But it cannot stand the sound of somebody thinking.',
  'So I have started a new book, and you are going to fill it. Hatch one of the six, and we can ask what happened that night. And keep your eyes open. I cannot be the only one here who has kept something.',
];

// What the others have kept, one at a time, after this many games.
export const PAGES = [
  { after: 3, who: 'ember', title: 'The last breakfast', text: [
    'Hazel says you are asking about the old days. My great-aunt cooked for the great dragons, and I have her last list. It is only a bit scorched.',
    'SUN DRAGON: hot coals, and no talking before noon.\nMOON SERPENT: asleep, leave it outside.\nWINTER QUEEN: crushed ice, on the good plate.\nLIVING MOUNTAIN: one field.\nSTORM OF THREE: three bowls, or there will be trouble.\nBOOKWYRM: toast, far away from the books.\nAnd a honey cake, for you know who.',
    'There were six great dragons. I have counted that list a hundred times, and I do not know who. Do you?',
  ] },
  { after: 8, who: 'moss', title: 'The footprints', text: [
    'I found footprints under the moss, gone hard as stone. They are from that very night. Six are as deep as ponds. They come out of the great hall, go home, and stop.',
    'But there is one more set, and those are small. No bigger than your dragon\'s. They go around to each of the six doors, one after another. Then they walk to the edge of the hollow.',
    'And then they turn around and come back. I have looked everywhere, and there are no others. Whoever it was, they never left.',
  ] },
  { after: 15, who: 'opal', title: 'The empty nameplate', text: [
    'You will like this one. I have the nameplates from the great hall, solid gold, one for each chair. Sun Dragon, Moon Serpent, and so on. A lovely set of six.',
    'Only, it is a set of seven. The last one has nothing on it. I thought that somebody must have scratched the name off, so I looked at it through my best crystal.',
    'There is not one scratch. Nobody took that name away. Nobody ever put one there.',
  ] },
  { after: 25, who: 'rook', title: 'The unfinished game', text: [
    'This is the oldest chess game in the hollow, and it was never finished. The Bookwyrm had White. I do not know who had Black. I have studied it for thirty years.',
    'Black was winning! Two more moves, and it was checkmate. And Black simply stopped playing.',
    'There is a note underneath, in the Bookwyrm\'s writing. "She asked if I would like to know why she moved that pawn. I said that I knew why. I did not know why."',
  ] },
  { after: 40, who: 'walnut', title: 'The joke with no ending', text: [
    'My family has a joke that is a hundred years old. Seven dragons walk into the great hall. Six of them sit down. So what does the seventh one say?',
    'That is it. That is all of it. The funny part got lost, and I have been trying to work it out since I was a kit. "Who took my chair?" "Is it hot in here?"',
    'Only, lately I have been thinking that it might not be a joke. I think that somebody really asked something. And I think that nobody laughed.',
  ] },
  { after: 60, who: 'fable', title: 'Two truths and a fib', text: [
    'My turn! I know three things about that night. You know me, though, so one of them is a fib. Catch it.',
  ], fibs: [
    ['No spell was cast that night.', 'No, that one is true. Even the rhyme says so. Try again!'],
    ['The seventh dragon went away, far beyond the volcano.', null],
    ['The six great dragons are ashamed of something.', 'No, that one is true. Would you put that note under a chess game if you were proud of yourself? Try again!'],
  ], after2: 'Caught me! The footprints never leave the hollow. So a seventh dragon was here that night, and she never went away. That leaves a much better question, and I will not even fib about it. I don\'t know. Where is she now?' },
];

// A Legendary egg talks in its sleep when it is a quarter, half and three quarters warm.
export const MURMURS = [1 / 4, 1 / 2, 3 / 4];

// What each great dragon remembers, by its place in roster.js. They can hatch in any order, so none may lean on another.
export const GREAT = {
  24: { title: 'The Sun Dragon', letter: 'E', color: 'gold', hums: [
    '...five more minutes. The sun knows the way up without me...',
    '...gold. She was gold. I ought to know...',
    '...it was only three words. Why could I not say three words...',
  ], text: [
    'Is it morning? It is now. I decide that. I am nine hundred years old, and also about a minute old, so kindly speak up. You woke me? You are smaller than I expected. So am I.',
    'There were seven of us, not six. Put that in your book. She was the smallest, and she was gold, exactly like me. At sunset she would sit beside me and ask things. "Where do you go when you are not here?" I told her, "I am always here." That is not an answer. I knew it was not.',
    'On the last night, in the great hall, she asked all of us one question. I said that of course I knew. So did everybody else. She looked at each of us for a long time, and then she said good night.',
    'When I got home, there was a letter drawn in the ash by my door. I meant to ask the others about it in the morning. There was no morning. I can hold up the sun, and I was too proud to ask what one letter was for.',
  ] },
  25: { title: 'The Moon Serpent', letter: 'W', color: 'night', hums: [
    '...turn the moon down a little, would you...',
    '...but if nobody remembers it, did it happen? Ask her. She always knew what to ask...',
    '...I should have knocked. It was only next door...',
  ], text: [
    'Shh. Not so bright. I have slept for a hundred years, and I would like to wake up slowly. I was dreaming about you, just now. You were taller.',
    'I kept the nights here, and all the dreams in them. A seventh dragon used to stay up with me. She was as dark as midnight, exactly like me. "If nobody remembers a dream," she asked, "did it happen?" I told her that it was a silly question. I have been dreaming about it for a hundred years.',
    'On the last night she asked all of us something, and it was not silly at all. Everybody said that they knew. I looked at the ceiling and said it too.',
    'Then I found a letter on my window, drawn in breath. I watched it fade. I could have put my head in next door and said, "What did you get?" I am very long. I could have done it without getting out of bed.',
  ] },
  26: { title: 'The Winter Queen', letter: 'D', color: 'sky', hums: [
    '...who let the summer in? Shut that door...',
    '...no two the same. No two. I am almost certain...',
    '...sweep it off the step. Quickly, before the others see...',
  ], text: [
    'You may stand up. Oh, you are standing up. I am told that I look adorable at present. It will pass.',
    'I made the winters here, every snowflake by hand, no two alike. There was a small dragon who caught them on her nose. She was pale blue. I would know my own color anywhere. "How do you know that no two are alike?" she asked me. "Have you looked at all of them?" I said, "Naturally." I had not. I have been afraid of finding a pair ever since.',
    'A queen does not say "I don\'t know." So when she asked us her last question, I said that the answer was obvious, and that it would be rude to say it out loud. The others all nodded. I have had a hundred years to think about those nods.',
    'There was a letter scratched in the ice on my doorstep. I did not understand it, so I had it swept away. One does not forget a thing just because it has been swept away.',
  ] },
  27: { title: 'The Living Mountain', letter: 'O', color: 'jade', hums: [
    '...mmm...',
    '...not that pebble. Not that one either...',
    '...I was going to say something. I was just about to...',
  ], text: [
    'Hm. Wait. ... Are you still waiting? Good. I do things slowly. I used to be the biggest thing in this hollow, and now I would fit in a wheelbarrow. I rather like it. Ants are enormous.',
    'There was a seventh. She was green, like moss, like me. She used to nap on my back, between the trees. "If I take one pebble away, are you still a mountain?" Yes, I said. "And one more?" Yes. "And one more?" It took us all summer. I never found out which pebble it was. I told her it was the four hundredth.',
    'Then came her last question, and a long silence. I thought, I am the oldest, so they will expect me to know. So I said "Mmm," in a wise sort of way. That is all I did. You would be amazed at the harm that one wise "Mmm" can do.',
    'There was a letter pressed into the mud beside my foot. I was going to mention it to somebody. I do things slowly.',
  ] },
  28: { title: 'The Storm of Three', letter: 'R', color: 'violet', hums: [
    '"...stop kicking..." "...they are your feet too..."',
    '"...you tell them..." "...no, you tell them..." "...but I thought you knew..."',
    '"...there was something on the door..." "...what was?" "...nothing. Go to sleep..."',
  ], text: [
    '"We are awake!" "I am awake. You two are dribbling." "Who is that?" "That is who hatched us." "I knew that." "You did not."',
    '"There was a seventh dragon." "Purple." "Purple, exactly like us." "Look at that, we agree on something." "She asked us, when you change your mind, which one of you did it?" "I did." "I did." "Obviously I did." "We did not speak to each other for a week."',
    '"Then she asked the last question." "I said that he knew." "I said that she knew." "I said that we had talked it over." "We had not talked it over."',
    '"And there was a letter burned into our door." "I saw that!" "I saw it too." "Why did you not say so?" "Why did you not say so?" "We have ONE STOMACH and you still keep SECRETS?"',
  ] },
  29: { title: 'The Bookwyrm', letter: 'N', color: 'ruby', hums: [
    '...and they all lived... no. That is not how it went...',
    '...it is in volume nine. Look in volume nine. Oh, please do not look in volume nine...',
    '...paper tastes dreadful when it is true...',
  ], text: [
    'Careful with the pages, please, I have only just come out from between them. Has anybody been looking after the library? No, do not tell me. Let me enjoy one more minute.',
    'I have read every book there is, twice. Only one other dragon read faster. She was red, like good old leather, like me. But she did not want the answers. "Who wrote the first word ever?" she would ask. "And how did anybody else know what it said?" I told her that it was in volume nine. There is no volume nine.',
    'And it was I who tore out the page. There. I wrote down all of that night: what she asked us, and what we said. Then I read it back, and I was so ashamed of us that I pulled it out and ate it.',
    'I kept one corner, because it had a letter on it that I could not explain. She had tucked it into my book, the way you would a bookmark. Do you know what a bookmark says? It says, come back to this.',
  ] },
};

// Hazel, after each of them has spoken. She counts, so these go by how many have hatched.
export const NOTES = [
  'Seven! There were seven of them! How do you forget a whole dragon? And that letter must mean something. Keep it safe in the Story book.',
  'That is two of them now, and they cannot even agree on her color. They are both so sure! And each of them got a different letter.',
  'Three letters. I would guess that each of the six was given one. I am hopeless at this sort of thing, but you are not. If you ever think that you can see a word in them, write it in the Story book.',
  'Four dragons, four colors. Have you noticed? Each of them says that she looked exactly like themselves. Funny. And not one of them can tell me her name. You have named every dragon in this hollow. Well, nearly every one.',
  'They all say that they knew the answer. So I asked, the answer to what? And five great dragons looked at their feet.',
  'That is all of them. All six, awake together, for the first time in a hundred winters. Come quickly, and bring the letters.',
];

export const GUESSED = 'I have goose bumps, and I do not even have feathers! That is it. That has to be it. But it is no good to call a name in an empty hall. The six who lost her should be there to hear it. Wake them, and then we will say it together.';

export const ENDING = {
  letters: 'Six letters, from six doors. Each of them had one, and each was too proud to tell the others that they did not understand it. Put them together now. What does it say?',
  wrong: ['Hmm. That does not use the letters quite right. Try again.', 'Not that. Look at the rhyme again. Nobody ever wrote it down, remember. We only sang it.', 'So close, I can feel it! Sing the very last word of the rhyme.'],
  known: 'You worked out the name long ago. Now they are all here to hear it. Go on. Say it out loud.',
  named: [
    ['hazel', 'Hazel', 'Wonder. The night that the hollow lost its Wonder. It was a name! We have been singing her name for a hundred years, and not one of us ever heard it.'],
    [24, null, 'You should know what she asked us that night. It was, "What is my name?" A thousand years she had been our friend. We had never asked. And not one of us could say, "I don\'t know."'],
    [29, null, 'So she gave us each one letter. All we had to do was put them together. But first, each of us would have had to tell the others that we did not know. We went to bed instead. When nobody asks anything any more, there is nothing left to stay awake for.'],
    ['hazel', 'Hazel', 'And the footprints say that she never left. So she is here. A small dragon. One that nobody can agree on the color of. One that nobody ever asked for a name.'],
  ],
  who: 'Think. Which dragon is she?',
  notHer: {
    ember: 'Ember? Ember told us her name the day we met. And she has always been red.',
    moss: 'Moss? He found the footprints, and his own feet are twice as big. Think about the color.',
    opal: 'Opal? She would have had her name put on that plate in diamonds. Think about the color.',
    fable: 'Fable? She fibs, but never about her name. Who has never told us theirs?',
    rook: 'Rook? No, he has been trying to finish her chess game for thirty years. Who has never told us their name?',
  },
  found: [
    ['me', 'Your own dragon', 'Your dragon has stopped quite still. It has carried you since your very first day. You have picked its color, and changed your mind, and changed it back. You have given a name to every little dragon in the hollow except this one. You lean down, and you ask.'],
    ['me', 'Wonder', 'Oh. I thought that nobody was ever going to ask.'],
    ['me', 'Wonder', 'They were all right about my color, you know. I turn the color of whoever I am listening to. I have been listening to you for quite a while now.'],
    [26, null, 'We are sorry. We should like to say it properly, all together. We did not know your name. We did not know what the letters were for. We do not know a great many things.'],
    [28, null, '"We don\'t know!" "We don\'t know!" "We don\'t know!" "That felt WONDERFUL." "Say it again!"'],
    ['me', 'Wonder', 'I was never angry. I was waiting for a good question. Then somebody climbed onto my back who got things wrong, and said "Hmm," and tried again. Over and over! Do you know how long I had been hoping for one of those?'],
    ['hazel', 'Hazel', 'So that is how you wake a hollow. The Hush will be back, of course. It comes wherever everybody is sure of everything. But I am not worried. You have Wonder.'],
  ],
  last: 'She has a color of her own now, for when she is only listening to herself. You will find it in Settings. Shall we go and find something that nobody knows?',
};
