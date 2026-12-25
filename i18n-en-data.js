/* Official English localization pack for Elsen Kingdom: Tale of Starlight.
 * Internal save keys (知性, 武術, 騎士, etc.) remain unchanged for 100% save compatibility.
 * Tone: warm, understated storybook fantasy; guardian-ward trust; 3-stage age growth (12-13, 14-15, 16-18).
 */
(() => {
  'use strict';

  const EN = {
    defaultName: 'Lilia',

    stats: {
      '知性': 'Intellect',
      '武術': 'Martial',
      '魔力': 'Magic',
      '芸術': 'Art',
      '魅力': 'Charm',
      '社交': 'Social',
      '体力': 'Stamina',
      '所持金': 'Gold',
      '疲労': 'Fatigue',
      'ストレス': 'Stress',
      '信頼度': 'Trust',
    },

    places: {
      academy: 'Royal Lieverk Academy',
      knights: 'Order of the White Oak',
      artisans: "Lieverk Artisans' Guild",
      merchants: "Lakeside Merchants' Guild",
      explorers: 'Explorers\' Guild "Wandering Raven"',
      church: 'Lantern Chapel',
      home: 'Home in the Artisans\' Quarter',
    },

    actions: {
      study: {
        name: 'Study',
        desc: 'Attended preparatory lectures at Royal Lieverk Academy in arithmetic and natural philosophy.',
        desc16: 'Joined open lectures at Royal Lieverk Academy on historical archives and advanced natural studies.',
      },
      sword: {
        name: 'Sword Training',
        desc: 'Practiced wooden sword fundamentals and footwork with an instructor of the White Oak Knights.',
      },
      magic: {
        name: 'Magic Class',
        desc: 'Studied basic light-weaving formulae and reagent traits in the academy’s preparatory magic course.',
        desc16: 'Learned applied preservation and surveying spells from a licensed academy mage.',
      },
      art: {
        name: 'Art Class',
        desc: 'Mixed pigments in a workshop in the Artisans’ Quarter and painted views of the lakeshore.',
      },
      etiquette: {
        name: 'Etiquette',
        desc: 'Learned greetings, letter writing, and thoughtful manners from educators at the Lantern Chapel.',
      },
      work: {
        name: 'Part-Time Job',
        desc: 'Helped arrange market goods through the Lakeside Merchants’ Guild and earned a modest wage.',
      },
      adventure: {
        name: 'Adventure',
        desc: 'Gathered herbs along safe highways under the watch of the "Wandering Raven" guild.',
        desc14: 'Explored the edge of Black Fir Forest with a "Wandering Raven" guide on a safe gathering commission.',
        desc16: 'Surveyed the road toward the Grau Mountains with senior "Wandering Raven" scouts and assisted on escort duty.',
      },
      rest: {
        name: 'Rest',
        desc: 'Read quietly at the two-story house near the Artisans’ Quarter and strolled along Lake Elsen.',
        descWinter: 'Read stories beside the hearth in the two-story house and rested over warm meals.',
        descSummer: 'Walked along the cool breeze of Lake Elsen and spent peaceful days resting at home.',
        descMild: 'Helped tend the garden and took life easy in the timber-framed house.',
      },
    },

    adventureResults: {
      '大成功': 'A brilliant success! She returned with a prized reward!',
      '成功': 'A solid success! Her hard work brought home a fair reward.',
      '小成功': 'Nothing grand turned up, though she still brought back a modest reward.',
      '失敗': 'The expedition failed… She came home empty-handed and worn out.',
    },

    fatigueGrades: {
      '良好': 'Good',
      '軽度': 'Mild',
      '中度': 'Moderate',
      '重度': 'Severe',
      '限界': 'Exhausted',
    },

    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    seasons: {
      '冬': 'Winter',
      '春': 'Spring',
      '夏': 'Summer',
      '秋': 'Autumn',
      '春から夏': 'Spring–Summer',
      '秋から冬': 'Autumn–Winter',
      '冬から春': 'Winter–Spring',
      '夏から秋': 'Summer–Autumn',
    },

    novelMedia: {
      study: {
        place: 'Royal Lieverk Academy',
        lines: [
          '“I understand this problem a little better than I did yesterday!”',
          '“Learning things I never knew before is so much fun.”',
        ],
      },
      sword: {
        place: 'White Oak Training Grounds',
        lines: [
          '“This wooden sword is heavy, but I’ll keep at it a little longer!”',
          '“I think I can finally match the instructor’s form this time!”',
        ],
      },
      magic: {
        place: 'Academy Magic Course',
        lines: [
          '“A tiny light came on! Spellcraft really is wondrous.”',
          '“Once I learn how each reagent works, it’s sure to come in handy.”',
        ],
      },
      art: {
        place: "Artisans' Quarter Workshop",
        lines: [
          '“Look! I think I captured the color of the lake this time!”',
          '“Mixing paints might be my favorite part of all.”',
        ],
      },
      etiquette: {
        place: 'Lantern Chapel Classroom',
        lines: [
          '“Just choosing the right words can carry your feelings across.”',
          '“I’d love to learn how to write truly graceful letters.”',
        ],
      },
      work: {
        place: 'Lieverk Market',
        lines: [
          '“The shopkeeper was so pleased when I arranged everything neatly!”',
          '“Working is tiring, yet it makes me feel a little proud.”',
        ],
      },
      adventure: {
        place: 'Road to Black Fir Forest',
        lines: [
          '“I wonder what kind of scenery waits up ahead?”',
          '“So many wildflowers I’ve never seen! Let’s ask the guide.”',
        ],
      },
      rest: {
        place: "Home in the Artisans' Quarter",
        lines: [
          '“Maybe I’ll curl up with a book and take it easy today.”',
          '“After a little breather, I’m feeling bright again.”',
        ],
      },
    },

    novelStatusLines: {
      forcedRest: '“I think I pushed myself a bit too hard. I’ll rest quietly today.”',
      tired: '“I’m feeling pretty worn out… I’d better pace myself.”',
      stressed: '“I’m having a hard time focusing today…”',
      turnStart: '“Alright, let’s make the most of the next two months!”',
    },

    seasonalAgeLines: {
      festival: [
        'Whoa! Everything looks so delicious! Where should we look first?',
        'What I love about the Harvest Festival is how the whole town enjoys it together.',
        'So many people must work behind the scenes to keep a festival like this alive.',
      ],
      lake: [
        'Look! So many lanterns floating on the lake! It’s gorgeous!',
        'Just watching the lantern light shimmer on the water makes me feel calm.',
        'Evenings like this, watching the view together—I know I’ll treasure them forever.',
      ],
      birthday: [
        'With all these lanterns glowing, my heart’s already fluttering!',
        'Choosing a gift while thinking of someone special is half the joy, isn’t it?',
        'Putting gratitude into words can feel a little shy… yet it’s a lovely thing to do.',
      ],
      spring: [
        'There’s something exciting about starting a brand-new term!',
        'This year, I want to learn even more than I could last year.',
        'Everything I study from here on might lead straight into my future.',
      ],
    },

    dailyLines: {
      study: [
        ['I want to read even more about what we learned today!', 'Figuring out things I didn’t know feels wonderful.'],
        ['Problems that used to stump me are starting to make sense bit by bit.', 'Everything you study connects together in surprising ways.'],
        ['There is still so much I want to study more deeply.', 'I don’t just want knowledge for myself—I hope to put it to use for others someday.'],
      ],
      sword: [
        ['I moved around so much today! Think I got a little stronger?', 'My grip on the sword feels steadier than before!'],
        ['Swinging with brute force alone doesn’t get you very far, does it?', 'I can read my sparring partner’s movements much more calmly now.'],
        ['I don’t just want to be strong—I want to be someone who can protect others.', 'None of the hours I spent training have ever gone to waste.'],
      ],
      magic: [
        ['My spell worked a little better today!', 'Magic is so wondrous. I want to try all sorts of formulae!'],
        ['They say steady focus is the key to guiding magic cleanly.', 'I’m starting to see how the underlying patterns fit together.'],
        ['Being able to use magic carries a quiet responsibility, doesn’t it?', 'Someday, I hope my magic can lend a hand to someone in need.'],
      ],
      art: [
        ['I think my painting came out better than last time!', 'Time flies by whenever I’m holding a brush.'],
        ['Lately, choosing how colors sit beside each other has been pure joy.', 'I’m finally starting to put the things I love onto canvas.'],
        ['Someday I’d like lots of people to see my paintings.', 'More than just painting skillfully, I want to paint in a voice that’s truly mine.'],
      ],
      etiquette: [
        ['Did I get my greeting right today?', 'Speaking politely takes a bit of practice, doesn’t it?'],
        ['Thinking of the other person’s feelings really matters when you speak.', 'I feel much calmer talking with people than I used to.'],
        ['I want to cherish the bonds I build with the people around me.', 'A single well-chosen word can brighten someone’s whole heart.'],
      ],
      work: [
        ['Work was a little tiring today, yet so much fun!', 'Earning coin with your own hands really takes effort.'],
        ['They’ve started trusting me with bigger tasks at the market.', 'Working isn’t just for coin—it’s a way of helping others, too.'],
        ['Work has its tough days, yet it’s genuinely rewarding.', 'I wonder what kind of livelihood would suit me best?'],
      ],
      adventure: [
        ['I saw so many brand-new things out there today!', 'The world outside is full of wonders I never knew!'],
        ['I can take in my surroundings much more calmly now.', 'Good adventuring takes careful preparation just as much as courage.'],
        ['Everything I’ve seen out on the roads feels like it will serve me well someday.', 'Wherever I go, I want to think clearly and stand on my own feet.'],
      ],
      rest: [
        ['I had such a cozy rest today!', 'Once my energy is back, there’s so much I want to try!'],
        ['Working hard matters, yet knowing when to rest matters just as much.', 'Taking a breather really cleared my head.'],
        ['Looking after my own pace is part of growing up, isn’t it?', 'I want to keep going steadily without wearing myself thin.'],
      ],
    },

    dailyHighLines: {
      '知性': 'Lately, every book I read sparks a dozen new questions in my mind.',
      '武術': 'When I think back to my very first day of training, I’ve come such a long way.',
      '魔力': 'Spells that once felt out of reach are slowly becoming second nature.',
      '芸術': 'My teacher said my paintings are really starting to feel like my own!',
      '社交': 'Talking with so many people has shown me how differently everyone sees the world.',
      '魅力': 'Perhaps simply being true to myself is the finest grace of all.',
      '体力': 'Things that used to leave me breathless feel almost effortless now.',
    },

    earlyTrustLines: {
      low: [
        'I’m still a little nervous… I hope I’ll settle in bit by bit.',
        'There’s still so much I don’t know about living in this house.',
        'Hehe… I still feel a little shy around here.',
      ],
      warming: [
        'I think I’m starting to feel right at home in this house.',
        'Spending more time together makes me feel genuinely safe.',
        'I was nervous at first, yet now I look forward to every day.',
      ],
    },

    lowTrustLines: [
      'I wish you’d ask how I’m feeling once in a while.',
      'Lately, I’ve been feeling a little lonely.',
      'I’d love it if we could talk together more often.',
    ],

    specialQuotes: {
      '「新しい暮らし、わくわくするね！」': '“I can’t wait for our new life together!”',
      '「少し疲れちゃった。次は休む時間もほしいな……」': '“I’m a little worn out… Maybe we could save some time to rest next?”',
      '「最近、ちょっと気持ちが落ち着かないの。」': '“Lately, my mind has been feeling a bit restless.”',
      'あなたと一緒なら、どんな未来も楽しみ！': 'With you beside me, I look forward to whatever future waits!',
    },

    events: {
      injury: {
        title: 'Training Injury',
        description: 'Pushing forward while exhausted took its toll—she twisted her ankle. She needs treatment and rest, though no lasting harm will remain.',
        opening: ['I think I pushed myself a little too hard…'],
        choices: [
          { label: 'See a physician for treatment' },
          { label: 'Rest quietly at home' },
        ],
        outcome: 'With proper care and quiet rest, she gradually regained her spirits.',
        reactions: ['Thank you. After a little rest, I’ll be ready to try again.'],
      },
      teacher: {
        title: 'Praise at the Academy',
        description: 'During a preparatory lecture at Royal Lieverk Academy, the instructor looked over her arithmetic work and praised her earnest effort.',
        opening: [
          'The teacher praised my work! It was a tough assignment, so I’m really happy.',
          'There are still parts I don’t quite grasp, though. What should I do next?',
        ],
        choices: [
          {
            label: 'Let’s try some slightly harder problems',
            outcome: 'Back home, she reviewed the day’s lesson and tackled even harder exercises. Her understanding deepened, though all that concentration left her head a bit weary.',
            reactions: ['Oof, these are tricky! Still, things I couldn’t solve a moment ago are starting to click. I want to keep going a little longer.'],
          },
          {
            label: 'Be sure to thank your instructor',
            outcome: 'She thanked the instructor warmly. The teacher smiled back and encouraged her to ask questions anytime.',
            reactions: ['I’m glad I spoke up and said thank you. It feels much easier to talk with the teacher now!'],
          },
        ],
      },
      workfail: {
        title: 'A Small Slip at the Market',
        description: 'She delivered a parcel to the wrong stall in the market district. The Lakeside Merchants’ Guild shopkeeper kindly offered to sort it out together.',
        opening: [
          'I mixed up the delivery address… The shopkeeper wasn’t angry, yet I still caused trouble.',
          'What should I do…?',
        ],
        choices: [
          {
            label: 'Apologize properly and redeliver it together',
            outcome: 'She apologized to both the shopkeeper and the customer, then carried the parcel to the right stall. It took extra work, yet she saw her responsibility through.',
            reactions: ['I’m glad I apologized and helped finish the job. When you make a mistake, it’s important not to run away.'],
          },
          {
            label: 'Cover the loss and reset your spirits',
            outcome: 'They settled the small expense with the shopkeeper and wrapped things up cleanly. Afterward, she took a quiet breath to calm her nerves.',
            reactions: ['It cost a bit of coin, yet I’m relieved we sorted it out properly. Next time I’ll double-check every address.'],
          },
        ],
      },
      friend: {
        title: 'A New Friend at Clocktower Square',
        description: 'At the Spring Blossom Market in Clocktower Square, another child her age called out to her with a friendly smile.',
        opening: [
          'Someone my age talked to me in the square just now! I’d love to chat more.',
          'We only just met, though—how should we get to know each other?',
        ],
        choices: [
          {
            label: 'Why not stroll through the market together?',
            outcome: 'She wandered the stalls with her new friend, trading favorite treats and stories of daily life. Before long, all their first-meeting shyness melted away.',
            reactions: ['We talked and talked! We even promised to meet up again soon.'],
          },
          {
            label: 'How about inviting them over sometime?',
            outcome: 'She asked if her new friend might visit. Days later, she set out tea and pastries and welcomed them with a shy, proud smile.',
            reactions: ['Having a quiet chat at home was so much fun! Thank you for letting me invite them over.'],
          },
        ],
      },
      dream_young: {
        title: 'Future Dreams · Ages 12–13',
        description: 'By the twilight window, she gazes out over Lieverk’s streets, where knights, merchants, and artisans pass below.',
        opening: [
          'Grown-ups can do so many different things, can’t they?',
          'When I grow up, do you think I’ll be able to do something special too?',
        ],
        choices: [
          {
            label: 'Let’s discover what you love, one step at a time',
            outcome: 'She smiled with quiet relief and began chatting eagerly about the lessons she enjoys and everything she hopes to try.',
            reactions: ['Right—I don’t have to decide today. I want to discover lots of things from here on!'],
          },
          {
            label: 'Let’s start by learning a little about everything',
            outcome: 'She opened books about unfamiliar trades and distant lands. Learning was exciting, though the sheer breadth of the world felt a bit overwhelming.',
            reactions: ['There’s so much I didn’t know! Remembering it all looks tough, yet it makes me excited too.'],
          },
          {
            label: 'Let’s go see different trades together sometime',
            outcome: 'The two of you walked through the capital, listening to shopkeepers and workshop artisans speak of their daily craft.',
            reactions: ['Everyone does such different work! I heard so many new things today!'],
          },
        ],
      },
      dream_middle: {
        title: 'Future Dreams · Ages 14–15',
        description: 'Looking back on her studies and work so far, she has begun thinking more earnestly about the road ahead.',
        opening: [
          'I used to think growing up meant you could become anything at all.',
          'Yet choosing one path also means letting other paths go, doesn’t it?',
          'How do people figure out which road truly fits them?',
        ],
        choices: [
          {
            label: 'No rush—think about what matters most to you',
            outcome: 'She reflected on the moments that brought her joy and pride. No single answer appeared yet, though her heart felt lighter.',
            reactions: ['I can’t decide just yet… Still, I’ll take my time thinking about what I truly want to cherish.'],
          },
          {
            label: 'Keep studying to keep your options wide',
            outcome: 'She gathered notes on different vocations and what each required. Her knowledge grew, along with a quiet sense of pressure about the future.',
            reactions: ['No matter which way I go, knowing more will help. It’s hard work, yet I’ll prepare step by step.'],
          },
          {
            label: 'Let’s visit workplaces that interest you',
            outcome: 'Together you visited several guilds and workshops across Lieverk, hearing both the joys and struggles of each trade.',
            reactions: ['There’s so much you can’t see from the outside. I’m really glad we listened to their stories!'],
          },
        ],
      },
      dream_mature: {
        title: 'Future Dreams · Ages 16–17',
        description: 'With her eighteenth year drawing near, she spends more quiet evenings contemplating her future.',
        opening: [
          'Soon I’ll be old enough to choose my own life.',
          'I’m looking forward to it, yet I’m a little scared too. There’s no promise the road I pick will be easy…',
          'Tell me—how should I face a feeling like this?',
        ],
        choices: [
          {
            label: 'Any path you choose yourself will become precious',
            outcome: 'After a thoughtful pause, she nodded gently. Her worries hadn’t vanished, yet choosing for herself no longer felt quite so frightening.',
            reactions: ['I might stumble along the way, yet even that will be part of my own story. …Yes, I want to choose for myself.'],
          },
          {
            label: 'Build the knowledge you’ll need while you can',
            outcome: 'She researched daily life and career paths, listing what she should prepare. Clarity came, along with a deeper feel for adult responsibility.',
            reactions: ['Being prepared brings a little peace of mind. There’s plenty to do, so I’ll take it one step at a time.'],
          },
          {
            label: 'Let’s talk with people already walking those paths',
            outcome: 'Together you spoke with artisans, merchants, and academy staff. She learned not only of their pride, but of the quiet perseverance behind it.',
            reactions: ['None of them felt completely confident at the start either. Maybe I can just move forward little by little, too.'],
          },
        ],
      },
      festival: {
        title: 'Autumn Harvest Festival',
        description: 'Grain and orchard fruit from Verden Plains fill the central square, while artisans’ melodies drift through the crisp autumn air.',
        opening: [
          'Look! The Harvest Festival is in full swing again!',
          'There are tasty stalls and street performers everywhere. How should we spend the day?',
        ],
        choices: [
          {
            label: 'Enjoy the food stalls together',
            outcome: 'The two of you sampled warm dishes and sweet pastries while strolling through the lively square.',
            reactions: ['Everything was delicious! Wandering the festival together was the best part of all!'],
          },
          {
            label: 'Watch the street performers closely',
            outcome: 'She watched the musicians and jugglers intently, admiring every gesture crafted to delight the crowd.',
            reactions: ['That was amazing! Just a small movement or expression can make a whole crowd smile.'],
          },
          {
            label: 'Lend a hand at a busy stall',
            outcome: 'She pitched in at a bustling festival booth and earned a generous thank-you wage when the rush eased.',
            reactions: ['It was hectic, yet chatting with customers was fun! And I even earned a little coin for my work.'],
          },
        ],
      },
      library: {
        title: 'Old Records in the Academy Library',
        description: 'In the archives of Royal Lieverk Academy, a librarian showed her ancient botanical records left by elves of Black Fir Forest.',
        opening: [
          'They say this book is centuries old. It isn’t just about plants—there are curious runes in the margins, too.',
          'Since we have the chance, where should I start reading?',
        ],
        choices: [
          {
            label: 'Read the botanical notes carefully first',
            outcome: 'She deciphered the antique script line by line, copying each plant’s traits and uses neatly into her notebook.',
            reactions: ['There were so many plants I’d never heard of! It took effort to read, yet I learned so much.'],
          },
          {
            label: 'Look into the meaning of the curious runes',
            outcome: 'With the librarian’s help, she traced the symbols and discovered they belonged to an old magical formula.',
            reactions: ['So this is how mages recorded spells long ago. I didn’t catch all of it, yet it’s fascinating!'],
          },
        ],
      },
      spark: {
        title: 'A Small Light Formula',
        description: 'In the preparatory magic course, she succeeded in kindling a small lamp with a basic illumination spell. Her teacher credited her patient practice.',
        opening: [
          'Look! The lamp lit up properly!',
          'I practiced so many times, I’m thrilled! What should I try next?',
        ],
        choices: [
          {
            label: 'Practice keeping the flame steady and bright',
            outcome: 'She repeated the formula carefully, testing its steadiness and warmth until the glow held firm.',
            reactions: ['It feels much steadier now! I’m a bit tired, yet practicing paid off.'],
          },
          {
            label: 'Explain how it works to your classmates',
            outcome: 'She walked her friends through each step of the spell, answering their questions as they practiced together.',
            reactions: ['Explaining things is trickier than I expected! Still, seeing everyone catch on made me so happy!'],
          },
        ],
      },
      gallery: {
        title: "Artisans' Quarter Exhibition",
        description: 'At the autumn Lieverk Artisans’ Guild exhibition, the master of the workshop praised her painting and invited her to display it.',
        opening: [
          'The workshop master asked if I’d like to exhibit one of my paintings!',
          'I’m happy, yet having strangers look at my art makes me a little nervous… What should I do?',
        ],
        choices: [
          {
            label: 'Take heart and enter it in the exhibition',
            outcome: 'She touched up her canvas, arranged a modest frame, and prepared it for display at a small cost.',
            reactions: ['My painting is really going up on the wall! My heart is racing wondering who will see it.'],
          },
          {
            label: 'Show it to your friends first',
            outcome: 'She shared the painting with her friends and listened warmly to what caught their eyes.',
            reactions: ['Hearing my friends’ thoughts was so encouraging! They even noticed details I hadn’t realized myself.'],
          },
        ],
      },
      knight: {
        title: 'White Oak Apprentice Bout',
        description: 'At the autumn training grounds, a White Oak Knights instructor invited her to join a friendly wooden-sword bout.',
        opening: [
          'The instructor invited me to take part in a sparring match.',
          'There are some strong apprentices joining, so I’m a little tense. What should I do?',
        ],
        choices: [
          {
            label: 'Step forward and test your current skill',
            outcome: 'Gripping her wooden sword, she entered the bout. Though pressed hard by her opponent, she saw the match through with spirit.',
            reactions: ['That was tougher than I imagined! Yet facing a real opponent taught me so much.'],
          },
          {
            label: 'Listen closely to the instructor’s guidance first',
            outcome: 'She greeted the instructor and participants politely, studying sword form and bearing during the demonstration bouts.',
            reactions: ['Good swordsmanship isn’t only about strength—courtesy matters just as much. I’m glad I learned that.'],
          },
        ],
      },
      merchant: {
        title: 'Pricing at the Lakeside Market',
        description: 'Down by Lake Elsen’s docks, a trader from the Lakeside Merchants’ Guild invited her to try pricing incoming goods.',
        opening: [
          'A merchant asked me to figure out a fair selling price for these crates.',
          'How do you decide what something should cost? It seems trickier than it looks.',
        ],
        choices: [
          {
            label: 'Consult the merchant and try negotiating',
            outcome: 'After checking the wholesale cost and quality, she negotiated with a buyer under the merchant’s watchful eye and received a fee for her help.',
            reactions: ['My hands were shaking a bit, yet they really listened! They even paid me for helping out.'],
          },
          {
            label: 'Ask how sourcing and pricing work first',
            outcome: 'She asked thoughtful questions and learned how wholesale cost, transport, and fair margin fit together.',
            reactions: ['It’s not just about selling high—there’s real arithmetic and trust behind every trade.'],
          },
        ],
      },
      rain: {
        title: 'Sheltering from the Rain',
        description: 'On an afternoon when rain patters against the red-tiled roof, she gazes outside and hopes to hear an old tale of Lieverk.',
        opening: [
          'The rain doesn’t look like it’s stopping anytime soon.',
          'Hey, do you know any old stories about the capital? Or should we do something together indoors?',
        ],
        choices: [
          {
            label: 'Share an old tale of the royal capital',
            outcome: 'Sitting by the window, the two of you traded legends of old Lieverk while the gentle rain drummed through the afternoon.',
            reactions: ['I never knew there was a story like that! Tell me more—rainy days are lovely when we spend them like this.'],
          },
          {
            label: 'Let’s paint together while it rains',
            outcome: 'You spread out paper and paints to capture the rain-washed street, while she kept glancing out the window to mix just the right hues.',
            reactions: ['Rainy scenery is actually really pretty when you look closely. Painting together was so much fun!'],
          },
        ],
      },
      homesick: {
        title: 'A Quiet, Lonely Winter Night',
        description: 'On a snowy evening, she sits beside the hearth in the two-story house, watching the embers with a slightly wistful look.',
        opening: [
          'We haven’t had much time for a slow chat lately, have we?',
          'I know things have been busy… yet could we stay together a little longer tonight?',
        ],
        choices: [
          {
            label: 'Of course—let’s take our time and talk tonight',
            outcome: 'Seated beside the warm fire, the two of you talked unhurriedly about recent days and quiet shared memories.',
            reactions: ['I’m so glad we got to talk so much. My chest feels all warm again.'],
          },
          {
            label: 'Let’s take it easy and rest tomorrow',
            outcome: 'Reassured by the promise of a peaceful morrow, she turned in early and slept soundly in the warm room.',
            reactions: ['Thank you. Let’s take things slow tomorrow. I think I’ll sleep peacefully tonight.'],
          },
        ],
      },
      birthday: {
        title: 'A Lantern Festival Gift',
        description: 'On the winter solstice, warm lights glow in every window of the Lantern Chapel—the traditional day to offer a heartfelt gift to someone dear.',
        opening: [
          'I’m wondering what to choose for a Lantern Festival gift.',
          'I want to say thank you to someone who always looks out for me. What would make them smile?',
        ],
        choices: [
          {
            label: 'Pick out fine art supplies together',
            outcome: 'At the supply shop, you learned about pigments and brushes before choosing a gift for a friend who loves to paint. She delivered it with warm gratitude.',
            reactions: ['I’m so glad they loved it! Learning about all those brushes made me want to try painting with them too.'],
          },
          {
            label: 'Choose a thoughtful book to give',
            outcome: 'Browsing the bookshop together, she discovered fresh ideas herself while picking the right volume. The recipient accepted it with delight.',
            reactions: ['Choosing a book while thinking of someone is such a joy. I stumbled onto so many new things myself.'],
          },
          {
            label: 'Write a heartfelt letter',
            outcome: 'She spread out fresh stationery and put down the gratitude she usually felt too shy to say aloud, smiling softly once the letter was given.',
            reactions: ['I was a little shy, yet I’m glad my feelings reached them. You don’t need coin to give something meaningful.'],
          },
        ],
      },
      lake: {
        title: 'Lake Elsen Lantern Festival',
        description: 'In midsummer, rowboats and glowing paper lanterns drift across Lake Elsen while an open-air concert plays along the shore.',
        opening: [
          'So many lanterns floating across the lake! It’s breathtaking!',
          'We could take a rowboat out, or listen to the music by the water. Which shall we choose?',
        ],
        choices: [
          {
            label: 'Enjoy a quiet boat ride together',
            outcome: 'You rented a small wooden boat and drifted amid the glowing reflections, soaking in the cool summer night breeze.',
            reactions: ['Seeing the lanterns from out on the water is magical. I know I’ll never forget tonight.'],
          },
          {
            label: 'Listen to the lakeside concert',
            outcome: 'She listened intently to the blended voices of strings and flutes by the water, then chatted warmly with nearby listeners.',
            reactions: ['That melody was lovely! Every instrument has a voice all its own.'],
          },
        ],
      },
      spring: {
        title: 'A New Spring Term',
        description: 'Spring has arrived, bringing a fresh term at Royal Lieverk Academy. Her teacher sat down to discuss what she might study next.',
        opening: [
          'A brand-new term is starting! The teacher asked me to think about what I’d like to focus on next.',
          'I could push forward with harder lessons, or study alongside classmates. What do you think?',
        ],
        choices: [
          {
            label: 'Take on a challenging new assignment',
            outcome: 'With her instructor’s advice, she chose a demanding topic and dove eagerly into the reference books.',
            reactions: ['Parts of it are tough, yet learning something new feels great. I’ll work through it bit by bit!'],
          },
          {
            label: 'Study together with your classmates',
            outcome: 'She gathered with fellow students to quiz one another, and lively conversation bloomed as they helped each other along.',
            reactions: ['I caught things I never would have noticed on my own! Studying with friends really is wonderful.'],
          },
        ],
      },
      forest: {
        title: 'Black Fir Forest Gathering Class',
        description: 'At the summer "Wandering Raven" workshop on the edge of Black Fir Forest, a seasoned guide teaches how to identify wild plants.',
        opening: [
          'The guide says lots of forest plants look almost identical.',
          'Some can even be dangerous if you mix them up. What should I focus on learning today?',
        ],
        choices: [
          {
            label: 'Practice identifying each plant carefully',
            outcome: 'Under the guide’s eye, she examined leaves and stems closely, practicing safe gathering while trekking the forest paths.',
            reactions: ['Even look-alikes have telltale details once you look closely. I’ll always check carefully before picking!'],
          },
          {
            label: 'Listen to stories and lore of the forest',
            outcome: 'She listened to tales of forest wildlife and old woodland folklore beneath the cool shade, feeling completely at ease.',
            reactions: ['There are so many stories tucked away in these woods. The forest feels magical—I’d love to come back.'],
          },
        ],
      },
    },

    birthdays: {
      13: {
        title: 'Her First Birthday Party',
        lines: [
          'The sweet aroma of baked pastries fills the little house in Lieverk, where flowers and a birthday cake wait on the table.',
          '“Whoa! You made all of this for me?”',
          '“Thank you! I’m thirteen already—it still feels like a dream.”',
          '“I just know I’ll remember today forever!”',
          'Her bright laughter echoed warmly through the sunlit room.',
        ],
      },
      14: {
        title: 'A Bouquet and a Small Gift',
        lines: [
          'In a room bathed in soft spring light, she receives a fresh bouquet and a neatly wrapped parcel.',
          '“Wait—for me? …Thank you.”',
          '“I got so carried away last year, so I told myself I’d be a little more composed this time…”',
          '“Hehe… Nope, I’m still over the moon!”',
          'In her slightly shy smile shone a quiet grace that hadn’t been there a year ago.',
        ],
      },
      15: {
        title: 'My Turn to Play Host',
        lines: [
          'Since early morning on her birthday, she has been busy in the kitchen. On the table sit slightly uneven yet lovingly made dishes.',
          '“Today, I wanted to do something for you, too.”',
          '“You always celebrate me, so I wanted to say thank you in my own way.”',
          '“I’m still not the best cook, though… Will you eat with me?”',
          'Far more than the dishes themselves, her thoughtfulness made this birthday unforgettable.',
        ],
      },
      16: {
        title: 'A Lively Birthday Gathering',
        lines: [
          'This year, friends her age from around the capital dropped by to celebrate. Laughter filled the table, brighter than ever before.',
          '“I never imagined so many people would come!”',
          '“It’s funny—people I didn’t even know a few years ago are now my dearest friends.”',
          '“Spending today with everyone makes me truly happy!”',
          'Little by little, her world was opening wide beyond the doorway of home.',
        ],
      },
      17: {
        title: 'A Promise Beneath the Stars',
        lines: [
          'On her birthday night, after the celebration fades, she stands in the garden gazing up at the quiet starry sky.',
          '“Seventeen already… Just one more year until I turn eighteen.”',
          '“I wonder what sort of person I’ll be by this time next year.”',
          '“Yet no matter what future waits for me, I’ll never forget the years we spent here.”',
          'Smiling softly, she watched the starlight shimmer above.',
        ],
      },
    },

    growthNotices: {
      14: {
        title: 'A Growing Milestone',
        lines: [
          'She has turned fourteen. Through your care so far, her natural strengths are beginning to shine.',
          'Whenever you’d like to check possible vocations, open “Future Paths” anytime.',
        ],
      },
      16: {
        title: 'Preparing for Tomorrow',
        lines: [
          'She has turned sixteen—only two years remain until she comes of age at eighteen.',
          'Take a moment to review her strengths and decide how to spend these final two years.',
          'You can review each career’s requirements in “Future Paths” anytime.',
        ],
      },
    },

    turningEvents: {
      14: [
        {
          name: 'Doubting Her Gift',
          speech: 'I’ve worked so hard… yet lately I can’t do it as well as I used to.\nShould I even keep going like this…?',
          intro: 'She has momentarily lost confidence in what used to be her strongest talent.',
          closing: '',
        },
        {
          name: 'A New Possibility',
          speech: 'I still care about what I’ve always loved… yet lately something else has caught my heart.\nI want to try something new—though I don’t want to give up everything I worked for either…',
          intro: 'Her curiosity has shifted, awakening a fresh talent.',
          closing: '',
        },
        {
          name: 'Unexpected Expense',
          speech: 'Um, there are some supplies I really need for my studies ahead…\nThey cost more than I expected. I’m sorry…\nI’ll do my best to earn my share too.',
          intro: 'An unexpected expense arose for tools and materials needed for her learning.',
          closing: 'Gold decreased (standard cost: 100G).',
        },
        {
          name: 'Worn Out',
          speech: 'Lately, even when I want to try my best, my body just won’t keep up…\nMaybe I’ve grown too tired. What should I do…?',
          intro: 'She is feeling deep fatigue in both body and spirit.',
          closing: 'Consider giving her time to rest soon.',
        },
      ],
      16: [
        {
          name: 'A Hidden Talent Blooms',
          speech: 'Lately, something I always thought I was bad at has started feeling genuinely fun!\nI’m still learning… yet it feels like discovering a brand-new side of myself!',
          intro: 'A new possibility has blossomed within her.',
          closing: '',
        },
        {
          name: 'Broadening Horizons',
          speech: 'I still treasure what I’ve always loved, yet I want to challenge myself in new fields too.\nDon’t worry—I haven’t forgotten all the effort I put in so far!',
          intro: 'Her interests have widened into a brand-new field.',
          closing: '',
        },
        {
          name: 'Efforts Bearing Fruit',
          speech: 'I’m so glad I kept going…! I finally feel a little genuine confidence in myself!\nFrom here on, I want to keep cherishing what I love.',
          intro: 'Her steady, quiet effort has ripened into real growth.',
          closing: '',
        },
      ],
    },

    previousTurning14: [
      {
        name: 'Doubt in Her Strength',
        speech: 'Lately, the very thing I used to be best at just isn’t working out… I’ve lost a little confidence.',
        intro: 'She seems to have lost a bit of confidence in her strongest field.',
        closing: 'Even stumbling moments are part of growing up.',
      },
      {
        name: 'A Budding Talent',
        speech: 'Lately, something I barely tried before has become so much fun! Even I’m surprised.',
        intro: 'A new talent has budded in an unexpected field.',
        closing: 'Her possibilities are gently expanding.',
      },
      {
        name: 'Widening Interests',
        speech: 'I used to focus on just one thing, yet lately so many other things have caught my eye!',
        intro: 'Her curiosity has shifted toward fresh pursuits.',
        closing: 'Consider how you’d like to guide her next.',
      },
      {
        name: 'A Quiet Leap',
        speech: 'Listen! Lately I can do so many things better than before. I’m starting to feel confident!',
        intro: 'Her past experiences have come together, sparking new growth in her best skill.',
        closing: 'Her steady effort is beginning to bear fruit.',
      },
    ],

    previousTurning16: [
      {
        name: 'A Steep Wall',
        speech: 'Hey… lately I haven’t been able to manage the very thing I used to excel at. It’s a little scary… yet I want to try once more.',
        intro: 'She has hit a steep wall in her strongest field.',
        closing: 'Two years remain until eighteen. Reconsider your plan for the road ahead.',
      },
      {
        name: 'Hidden Talent Awakens',
        speech: 'Listen! Something I never noticed I had in me suddenly clicked! I didn’t know I had a gift like this!',
        intro: 'An unexpected talent has awakened within her.',
        closing: 'Nurture this new gift or stay the course—decide how to spend these final two years.',
      },
      {
        name: 'A Shift in Perspective',
        speech: 'Lately, brand-new things have drawn my heart, and even old passions look a little different. It feels strange, even to me…',
        intro: 'A major shift has arrived in her interests and values.',
        closing: 'Two years remain until eighteen. Picture the new future ahead.',
      },
      {
        name: 'A Leap of Talent',
        speech: 'Things I couldn’t manage before are suddenly coming together! I feel ready to take on even bigger challenges!',
        intro: 'All her accumulated experience has blossomed in an unexpected way.',
        closing: 'Consider how best to build on this growth in the final two years.',
      },
    ],

    openingV3: [
      { title: 'Nice to Meet You', text: 'The Royal Capital of Lieverk, in the Kingdom of Elsen. On a soft, sunlit winter afternoon, a young girl arrives at your door—the daughter an old friend entrusted to your care.' },
      { title: 'Nice to Meet You', text: '“Um… nice to meet you! Thank you so much for taking me in. I’ll be in your care!”' },
      { title: 'Nice to Meet You', text: 'Holding a small travel bag, she stands up straight with nervous politeness. When you offer a gentle smile, her shoulders relax in relief.' },
      { title: 'Nice to Meet You', text: '“The royal capital is way bigger than I imagined! Oh—I mean, much larger, isn’t it?\nHehe… I kept telling myself I had to act proper.”' },
      { title: 'Nice to Meet You', text: '“Truth is, I still don’t really know what I want to become when I grow up.\nYet I want to try all sorts of things! Studying, working… this town looks full of wonders.”' },
      { title: 'Nice to Meet You', text: 'In her eyes, the bright spark of curiosity has already replaced her nervousness.' },
      { title: 'Nice to Meet You', text: '“Someday, I want to hold my head high and say, ‘This is the path I chose!’\nSo… will you watch over me until I turn eighteen?”' },
      { title: 'Nice to Meet You', text: '' },
      { title: 'Nice to Meet You', text: '“Hehe… thank you! Let’s make these six years wonderful!”' },
    ],

    openingV2: [
      { title: 'Royal Capital of Lieverk', text: 'Along the southern shore of Lake Elsen lies Lieverk, the royal capital of the Kingdom of Elsen. Beneath the chimes of its clocktower, townsfolk study, work, and chase quiet dreams. One day, a letter arrives at your door.' },
      { title: 'A Letter from an Old Friend', text: 'It was sent by a dear friend from long ago.\n“Please forgive this sudden request. Owing to family circumstances, might I ask you to look after my daughter for a time?”' },
      { title: 'A Letter from an Old Friend', text: '“She has just turned twelve—still too young to decide her life’s path. For the six years until she comes of age at eighteen, I would be deeply grateful if you could watch over her as she discovers her own way.”' },
      { title: 'A Letter from an Old Friend', text: 'You accepted your old friend’s request. Not long afterward, the day came for the girl to arrive in the capital.' },
      { title: 'Nice to Meet You', text: 'Soft afternoon sunlight filters through crisp winter air as a girl arrives at your home with a small travel bag, standing straight with quiet nervousness.' },
      { title: 'Nice to Meet You', text: '“Um… nice to meet you! Thank you for taking me in. I’ll be in your care!”' },
      { title: 'Nice to Meet You', text: '“The royal capital is way bigger than I imagined! Oh—I mean, much larger!”' },
      { title: 'Nice to Meet You', text: 'Seeing her hastily correct herself, you smile, and she answers with a bashful laugh.' },
      { title: 'Nice to Meet You', text: '“Hehe… I thought I ought to act proper. Truth is, I don’t really know what I want to be yet.”' },
      { title: 'Nice to Meet You', text: '“Still, I want to try all sorts of things! Studying, working… this town has so much to discover.”' },
      { title: 'Nice to Meet You', text: 'Curiosity now shines brightly in her eyes where nervousness had been.' },
      { title: 'Nice to Meet You', text: '“I wonder what the next six years will bring?”' },
      { title: 'Nice to Meet You', text: 'And so your new life together begins. What she learns, whom she meets, and what future she chooses will be woven day by day.' },
      { title: 'Nice to Meet You', text: '“Oh, right—let’s take good care of each other!”' },
    ],

    openingV1: [
      { title: 'Royal Capital of Lieverk', text: 'Along the southern shore of Lake Elsen lies Lieverk, the royal capital of the Kingdom of Elsen.' },
      { title: 'Royal Capital of Lieverk', text: 'Beneath the chimes of its clocktower, people study, work, and follow their dreams.' },
      { title: 'Royal Capital of Lieverk', text: 'In a quiet corner of that town, a letter arrives at your door.' },
      { title: 'A Letter from an Old Friend', text: 'It was written by an old friend.' },
      { title: 'A Letter from an Old Friend', text: '“Please forgive this sudden request.”' },
      { title: 'A Letter from an Old Friend', text: '“Due to family matters, could you look after my daughter for a time?”' },
      { title: 'A Letter from an Old Friend', text: '“She turns twelve this year—still too young to decide her future.”' },
      { title: 'A Letter from an Old Friend', text: '“Until she turns eighteen in six years, please watch over her as she finds her own path.”' },
      { title: 'A Letter from an Old Friend', text: 'You agreed to your friend’s request.' },
      { title: 'A Letter from an Old Friend', text: 'Soon, the day arrived for her journey to the capital.' },
      { title: 'Nice to Meet You', text: 'Soft afternoon sunlight warms the crisp winter air as a girl arrives at your doorstep with a small travel bag.' },
      { title: 'Nice to Meet You', text: '“Um… nice to meet you! Thank you for taking me in!”' },
      { title: 'Nice to Meet You', text: 'She stands up straight, looking just a little nervous.' },
      { title: 'Nice to Meet You', text: '“The capital is way bigger than I imagined! Oh—I mean, much larger!”' },
      { title: 'Nice to Meet You', text: 'As you smile at her quick correction, she laughs shyly.' },
      { title: 'Nice to Meet You', text: '“Hehe… I felt like I had to act all proper.”' },
      { title: 'Nice to Meet You', text: '“Truth is, I still don’t know what I want to become.”' },
      { title: 'Nice to Meet You', text: '“Yet I want to try everything! Studying, working… there’s so much here!”' },
      { title: 'Nice to Meet You', text: 'Curiosity now shines brightly in her eyes.' },
      { title: 'Nice to Meet You', text: '“I wonder what the next six years will be like?”' },
      { title: 'Nice to Meet You', text: 'And so your new life together begins.' },
      { title: 'Nice to Meet You', text: 'What she learns, whom she meets, and the future she chooses all lie ahead.' },
      { title: 'Nice to Meet You', text: '“Oh, right—let’s make the most of our time together!”' },
    ],

    trust100: {
      title: 'Something I Wanted to Tell You',
      lines: [
        ['', 'One quiet evening, a gentle knock sounds at your bedroom door.'],
        ['girl', 'Hey… could you come with me for just a moment?'],
        ['', 'She leads you to the window, where countless stars glitter across the night sky.'],
        ['girl', 'The stars from this window are so lovely. I’ve been wanting to look at them with you.'],
        ['girl', 'You know… when I first came here, I was honestly a little scared.'],
        ['girl', 'A strange town, an unfamiliar house… I wondered what would become of me.'],
        ['', 'Gazing out into the night, she spoke softly.'],
        ['girl', 'Yet whenever I see stars in the dark, my heart feels calm.'],
        ['girl', 'Even in the night, there’s always a light waiting right there.'],
        ['', 'She turned back toward you with a slightly shy, radiant smile.'],
        ['girl', '…To me, you’ve been just like that starlight.'],
        ['girl', 'Whenever I felt lost or things didn’t go my way, you stayed right beside me.'],
        ['girl', 'That’s why I’ve been able to search for my own path without fear.'],
        ['', 'Beyond the glass, a single star twinkled softly.'],
        ['girl', 'Thank you for everything. Please keep watching over me from here on, too.'],
        ['', 'Above her upturned gaze, endless starlight shone quietly across the sky.'],
      ],
    },

    careers: {
      '騎士': {
        name: 'Knight',
        short: 'A path of swordsmanship and protecting others.',
        hint: 'Guideline: Martial 90+ and Stamina 65+. Focus on Martial and Stamina.',
      },
      '魔術師': {
        name: 'Mage',
        short: 'A path of spellcraft and exploring unseen mysteries.',
        hint: 'Guideline: Magic 90+ and Intellect 55+. Pair Magic Class with Study.',
      },
      '学者': {
        name: 'Scholar',
        short: 'A path of deep knowledge and uncovering the world’s truths.',
        hint: 'Guideline: Intellect 95+. Cultivate Intellect through Study.',
      },
      '芸術家': {
        name: 'Artist',
        short: 'A path of sensitivity and bringing beauty to life.',
        hint: 'Guideline: Art 95+. Focus primarily on Art Class.',
      },
      '商人': {
        name: 'Merchant',
        short: 'A path of trade woven through trust and human ties.',
        hint: 'Guideline: Social 95+ and Charm 90+. Develop Social and Charm.',
      },
      '一般市民': {
        name: 'Peaceful Citizen',
        short: 'A warm life of her own making, unbound by any grand title.',
        hint: 'Reached when none of the five paths above are met. Nurture whatever she loves.',
      },
    },

    endingStory: {
      stageLabels: {
        prologue: 'Prologue',
        career: 'Age 18 · Her Path',
        later: 'Years Later',
        closing: 'A New Horizon',
        epilogue: 'Epilogue',
      },
      laterTitle: 'Years Later',
      prologue: {
        title: 'The Morning of Eighteen',
        body: 'A quiet morning dawns over the Royal Capital of Lieverk. A breeze off the lake sways the flowers on the windowsill, and distant market bells chime in the clear air. Across her desk lie small keepsakes gathered over six years together. Six years ago, at just twelve years old, she could scarcely imagine what life lay ahead. There were joyful days and trying ones; bright triumphs and quiet setbacks—each one became a treasured step. Today, she turns eighteen. Not everything went smoothly, yet every single day she built lives on within her. Outside the window stretches the same familiar capital, yet the young woman gazing out at it is no longer the timid child of six years past.',
        lines: [
          '“Hey, do you remember when I was twelve? Eighteen felt a lifetime away back then.”',
          '“Plenty of things didn’t go right either… yet now, every single one is a dear memory.”',
          '“From here on, I’ll choose my own road and walk it myself. …My heart’s beating a little fast.”',
        ],
      },
      jobs: {
        '騎士': {
          title: 'Knight of the White Oak',
          body: 'Morning commands ring across the training grounds of the Order of the White Oak, where night dew still glistens on the flagstones. She straightens the collar of her newly issued uniform and checks the sword at her hip. Today marks her first day as a full member of the order. She is still a novice, of course—standing beside veteran knights can easily remind her how far she has yet to go. Even so, she thinks back to the day she first held a wooden blade. Through stumbling days and patient mornings, she kept training. True strength is never won overnight; that is precisely why she clasps her hilt again today. Beyond the city gates lie the kingdom’s roads and the everyday lives waiting to be kept safe.',
          lines: [
            '“I used to think growing strong meant you could do anything. Now I see the real test is what you choose to do with that strength.”',
            '“I want to use this blade to protect others. I still have a long way to go… yet I’ll become a knight you can be proud of.”',
          ],
          later: 'Patrolling routes across the kingdom, she sometimes wrestled with her own limits, yet steadily earned her comrades’ trust. One harsh winter, she led a supply escort to a snowbound mountain village—not a grand battle, yet a kindness the villagers never forgot. In time, younger squires came to look up to her as a steady mentor. Even so, whenever leave brings her back to Lieverk, she steps through the gate of her childhood home with the same warm, slightly shy smile.',
          closing: '— That blade is drawn to guard someone’s peaceful tomorrow.',
        },
        '魔術師': {
          title: 'Star-Reading Mage',
          body: 'High in an old tower of the capital, her study brims with grimoires and brass instruments. Outside the window, sunset paints Lake Elsen crimson as the very first star emerges in the twilight sky. She has only just been welcomed as a research assistant. Many advanced spells remain beyond her reach, and plenty of days end cleaning up failed experiments. Still, her eyes shine whenever she sits at her desk. Once, even kindling a tiny spark felt impossibly hard. Because of all those nights rewriting formulae and struggling to guide her magic, the mysteries before her now feel more wondrous than anything in the world.',
          lines: [
            '“The more I study, the more mysteries appear. That might have discouraged me once, yet now it’s my favorite part.”',
            '“Magic really is remarkable. I want to uncover the world’s quiet secrets, one by one.”',
          ],
          later: 'She joined a study of the luminous mists rising over Lake Elsen and eventually presented her findings before the capital’s mages. Though nerves nearly stole her voice at first, her work earned warm acclaim. Part of her research helped refine safer magic lanterns that guide boatmen across the lake at night. Even after sleepless nights in the tower, a single glance at the starry sky brings back the exact wonder of her very first spell.',
          closing: '— The answers she seeks still shimmer beyond the stars.',
        },
        '学者': {
          title: 'Scholar of the Royal Academy',
          body: 'Soft afternoon light streams through the tall windows of the Royal Lieverk Academy library. Between towering bookshelves, she carefully turns the pages of an ancient chronicle. Recognized for both her learning and tireless curiosity, she was invited to remain after graduation as a junior scholar. Most days consist of patient cataloging and transcription, and sometimes a single faded line takes an entire afternoon to decipher. Yet whenever a forgotten truth surfaces from the ink, her heart lifts. She has come far since struggling over beginner arithmetic—and her real studies have only just begun.',
          lines: [
            '“I used to think studying meant memorizing answers the teacher already knew.”',
            '“Now, I want to wrestle with questions nobody has answered yet. …It makes my heart race in the best way.”',
          ],
          later: 'Exploring archives across the Kingdom of Elsen, she pieced together the long-forgotten history of the lakeside villages. It was no flashy discovery, yet it reshaped how scholars understood the kingdom’s past. Before long, she was entrusted with mentoring younger students. One afternoon, seeing a student puzzle earnestly over a tough page, she couldn’t help smiling—it was like seeing her younger self all over again.',
          closing: '— With every book she opens, the world grows a little wider.',
        },
        '芸術家': {
          title: 'Brush by the Lakeshore',
          body: 'In a sunlit corner of the Artisans’ Quarter near the lake, she lifts her brush. The little workshop smells of linseed oil and pigment while Lake Elsen glitters gold outside the window. Apprenticed to a local painter, she has begun creating works of her own. Loving art alone doesn’t pay the rent, of course—she paints shop signs, festival banners, and spends restless days struggling over stubborn canvases. Yet she never puts down the brush. She still remembers the pure delight of mixing colors for the very first time. On the easel before her rests an ordinary, luminous afternoon by the lake.',
          lines: [
            '“Getting someone else to fall in love with what you love is harder than I thought.”',
            '“Still, I never want to stop painting. There is so much in this world I haven’t painted yet.”',
          ],
          later: 'Word of her work spread gently until a small capital gallery invited her to hold an exhibition. Rather than portraits of nobles, her canvases of market folk and lakeside light quietly moved everyone who visited. Tucked in one corner hung a single small painting marked not for sale: an old timber house with flowers at the window and a warm lantern glowing inside—the cherished home where she grew up.',
          closing: '— Her brush finds quiet light in everyday days.',
        },
        '商人': {
          title: 'Merchant of the Lakeshore',
          body: 'From early morning, cheerful merchants’ calls echo through Lieverk’s market square, accompanied by the scent of warm bread and rattling carts on cobblestone. As a member of the Lakeside Merchants’ Guild, she is now trusted with sourcing goods and closing deals. Six years ago she was a wide-eyed child; today she steps into negotiations with calm poise. Trade isn’t always smooth sailing—unsold stock and stern lessons still happen. Yet she loves meeting people, hearing tales from distant roads, and finding treasures that brighten a buyer’s face. Every morning feels like a small new voyage.',
          lines: [
            '“Trade isn’t only about coin. It’s where people meet and good things travel from hand to hand.”',
            '“Someday I’d love to open a little shop of my own—filled with wonderful finds from across the kingdom!”',
          ],
          later: 'With experience in hand, she eventually opened a cozy shop in a corner of the capital. Its shelves weren’t packed with luxuries, yet honest dealing and a sharp eye won her loyal regulars. One year, she was invited to join a caravan to distant towns. Packing the night before departure, she found herself wondering what souvenir to bring back to the house where she grew up. Her trade was only beginning to reach the wider world.',
          closing: '— Every new encounter widens the map of her world.',
        },
        '一般市民': {
          title: 'Light in a Little Home',
          body: 'Morning in the Royal Capital of Lieverk is lively as ever—carts rolling toward the market, bells ringing from the tower, fresh bread scenting the lane. Throwing open the window, she breathes in the crisp lake breeze. At eighteen, she still hasn’t settled on a single grand calling. Helping at the market, sketching in her spare hours, reading new books—each remains an open door. Does life really demand choosing just one label? As she wonders, her eyes fall on the window box, where tiny sprouts have quietly unfurled fresh leaves. There is no need to hurry; life still stretches long and bright ahead.',
          lines: [
            '“I still haven’t figured out every last piece of my future.”',
            '“Yet there’s plenty I want to try—different jobs, maybe visiting a town I’ve never seen.”',
            '“There’s no rush, right? Little by little, I’ll build a life I truly love.”',
          ],
          later: 'Working by the lakeside town, she shaped a warm life at her own pace—changing seasonal jobs, picking up new crafts, and trading favors with kind neighbors. Before long she rented a modest house and lined its sills with her favorite flowers: gardening in spring, walking by the lake in summer, celebrating autumn fairs, and reading by the hearth in winter. No grand title rested beside her name, yet every joy was hers. Years later, when an old friend asked if she was happy, she thought for a heartbeat and smiled: “Yes—I really love this life.”',
          closing: '— Quiet, ordinary days weave an irreplaceable life.',
        },
      },
      epilogue: {
        title: 'Starlight',
        body: 'And so your six years watching over her come to a gentle close. Yet her story does not end here. She may travel to places you have never seen, or build bright new days right here in this beloved town. Along the way she will meet new faces, sometimes hesitate, and gather both joy and sorrow. Even when childhood memories grow distant, the years spent under that warm roof will never fade. Like a small lantern glowing in a window, they will shine softly in her heart forever.',
        closing: '— Tale of Starlight · Fin —',
      },
      trustEpilogue: {
        high: '“Hey, remember the very first day I came to this house? I was so nervous back then… yet now, this place means the world to me. Thank you for staying by my side for all six years. I hope you’ll keep looking out for me!”',
        middle: '“So much happened over these six years, didn’t it? I still can’t always put things neatly into words, yet I’ll never forget what you taught me here. Thank you for everything—I’ll keep doing my best, step by step.”',
        low: '“Thank you for these six years. Truthfully, there were times I wished we could have talked more—I just didn’t quite know how to speak up… Someday, I hope I’ll be able to share my heart more openly.”',
      },
      trust100Epilogue: 'The starry sky you two once gazed upon together—now she steps out onto the path she chose herself. Just like that night’s starlight, the time you shared will go on lighting her heart gently forever.',
    },

    ui: {
      titleAria: 'Tale of Starlight Title Screen',
      titleArtAlt: 'Tale of Starlight. Six years together will shape her tomorrow.',
      newGameAria: 'New Game',
      continueAria: 'Continue',
      nameDialogTitle: 'Choose Her Name',
      nameLabel: 'Name',
      nameBack: 'Back',
      nameConfirm: 'Begin with This Name',
      nameRequired: 'Please enter a name.',
      overwriteMsg: 'This will overwrite your current save data. Start a new game?',
      overwriteConfirm: 'Overwrite & Start',
      cancel: 'Back',
      ok: 'OK',
      noSave: 'No saved progress was found.',
      saveSuccess: 'Progress saved.',
      saveError: 'Could not save in this browser. Please check available storage or private browsing settings.',
      topbarEyebrow: 'ELSEN KINGDOM · ROYAL CAPITAL OF LIEVERK',
      topbarTitle: 'Tale of Starlight',
      topbarSave: 'Save',
      topbarHome: 'Title',
      footerText: 'World Ver.1.0 · 36 Turns · Saved locally in this browser · © 2026 Tovrinea Studio',
      trainingTitle: 'Tale of Starlight',
      trainingSub: '— Elsen Kingdom —',
      trainingAria: 'Lieverk Raising Screen',
      portraitAria: (age) => `Portrait at age ${age}`,
      noticeLabel: 'Notice',
      ageYears: (age) => `Age ${age}`,
      close: 'Close',
      listenBtn: 'Listen ▾',
      confirmBtn: 'OK ✓',
      turnCount: (turn) => `Turn ${turn} / 36`,
      goldLabel: 'Gold',
      careerGuideBtn: '✦ Future Paths',
      careerGuideKicker: 'FUTURE PATHS',
      careerGuideTitle: 'Future Paths',
      careerGuideIntro: 'Six different futures wait ahead, each with its own quiet light. Use this guide to plan how you nurture her strengths.',
      careerGuideHintLabel: 'Guidance',
      careerGuideNote: 'Note: This is not a manual path lock. If multiple conditions are met, the final path is decided by her highest qualifying score.',
      careerGuideReturn: 'Back to Schedule',
      planSlot: (n) => `Slot ${n}`,
      planCardAria: (n, name) => `Slot ${n}: ${name}. Select to change`,
      pickerSub: (n) => `Choose action for Slot ${n}`,
      pickerTitle: '2-Month Activity',
      pickerAria: 'Choose a training activity',
      costPrefix: (g) => `Cost ${g}G`,
      basePayPrefix: (g) => `Base Pay ${g}G`,
      basePayDetail: (g) => `Base Pay ${g}G (varies with condition)`,
      rewardRange: 'Reward 0–150G',
      rewardDetail: 'Reward 0–150G (4-tier outcome)',
      free: 'Free',
      recoversBoth: 'Restores Fatigue & Stress',
      adventureBurden: 'Fatigue +15–35 · Stress +0–20',
      estCost: 'Cost',
      estBalance: 'Est. Balance',
      estVaries: '(varies)',
      beginTwoMonths: 'Begin 2 Months',
      helpText: 'Select any schedule card to view details and change the activity.',
      helpMobile: 'Landscape view is recommended on smartphones.',
      debugToggle: 'Dev / Debug Settings',
      potionSpeech: 'Ugh… I think I pushed myself too hard. Maybe I ought to rest a little…',
      potionHeading: '[Apothecary’s Offer]',
      potionOfferBody: 'Her fatigue is nearing its limit. The capital apothecary offers a Special Tonic for 100G (restores 35 Fatigue). Purchase it?',
      potionBuy: 'Buy for 100G',
      potionDecline: 'Decline',
      potionNoGold: ' 100G is needed for the tonic. Let her rest to recover.',
      potionBought: 'Used the Special Tonic. Fatigue decreased by 35.',
      warnDeficit: (slots) => `Slot ${slots.join(', ')} may run short on Gold and switch to free Rest.`,
      warnLimit: 'Fatigue or Stress is at its limit. Non-rest activities will switch to Rest.',
      warnHigh: 'High Fatigue or Stress is lowering growth efficiency. Rest is recommended.',
      warnInjury: 'High risk of injury during Sword Training or Adventure.',
      warnAdvTired: 'Adventure while fatigued risks serious exhaustion. Consider resting.',
      novelAria: 'Activity Scene',
      novelNormal: 'Normal',
      novelFast: 'Fast',
      novelSkipping: 'Skipping',
      novelSkip: 'Skip',
      eventAria: 'Event Scene',
      choicesAria: 'Choices',
      choosePrompt: 'What words will you offer her?',
      toChoices: 'Choose',
      backToTraining: 'Continue',
      next: 'Next ▾',
      openingAria: 'Opening',
      openingSkipAria: 'Skip opening',
      openingBegin: 'Start Raising',
      openingPromise: 'Of course I will',
      birthdayAria: (age) => `Age ${age} Birthday Event`,
      trust100Aria: 'Max Trust Special Event',
      reportAria: 'Two-Month Report',
      reportTitle: (season) => `${season} Review`,
      reportPeriod: (age, m1, m2) => `Age ${age} · ${m1}–${m2}`,
      reportStatsHeading: 'Stat Changes',
      reportLifeHeading: 'Daily Life Changes',
      reportNoStats: 'No stat changes this turn.',
      reportNoLife: 'No status changes this turn.',
      reportDetailsSummary: 'Current Stats & Activity Log',
      reportNext: 'Next 2 Months →',
      reportToFuture: 'See Her Future →',
      endingAria: 'Ending Scene',
      endingLoadError: 'Could not load the ending.',
      endingCloseStory: 'Finish Story',
      endingFinishLine: (name) => `${name}’s story continues on from here.`,
      endingSummaryTitle: 'Tale of Starlight · Fin',
      endingSummaryFuture: (name, job) => `${name}’s Future: ${job}`,
      endingSummaryThanks: 'Thank you for watching over her for six years.',
      endingSummaryDebug: '/ Debug Ending',
      endingCredit: 'Created by Tovrinea Studio © 2026',
      replayBtn: 'Raise Again',
      replayConfirmMsg: 'Overwrite current save and begin a new six-year journey?',
      replayConfirmBtn: 'Start Fresh',
      seMute: '♪ MUTE',
      seOn: '♪ SE',
      seAria: 'Sound effects settings',
      seVolAria: 'Sound effects volume',
      bgmAria: 'Music settings',
      bgmVolAria: 'Music volume',
      trustPenaltyFatigue: 'Lingering fatigue put a small distance between your hearts.',
      trustPenaltyStress: 'Built-up stress left her with little room to breathe.',
    },
  };

  // Build exact JA -> EN quote lookup for seamless mid-playthrough language switching
  const QUOTE_MAP = new Map();
  function stripJaQuotes(str) {
    return String(str || '').replace(/^「/, '').replace(/」$/, '');
  }
  function addQuotePair(jaText, enText) {
    if (!jaText || !enText) return;
    const cleanJa = stripJaQuotes(jaText);
    const cleanEn = String(enText).replace(/^“/, '').replace(/”$/, '');
    QUOTE_MAP.set(cleanJa, cleanEn);
    QUOTE_MAP.set('「' + cleanJa + '」', '“' + cleanEn + '”');
  }

  for (const [ja, en] of Object.entries(EN.specialQuotes)) {
    addQuotePair(ja, en);
  }

  EN.registerQuoteCatalog = function registerQuoteCatalog(catalog) {
    if (!catalog) return;
    const { DAILY_LINES, DAILY_HIGH_LINES, EARLY_TRUST_LINES, LOW_TRUST_LINES, EVENT_STORY } = catalog;
    if (DAILY_LINES) {
      for (const [k, stages] of Object.entries(DAILY_LINES)) {
        const enStages = EN.dailyLines[k];
        if (!enStages) continue;
        stages.forEach((lines, si) => lines.forEach((line, li) => addQuotePair(line, enStages[si]?.[li])));
      }
    }
    if (DAILY_HIGH_LINES) {
      for (const [stat, line] of Object.entries(DAILY_HIGH_LINES)) {
        addQuotePair(line, EN.dailyHighLines[stat]);
      }
    }
    if (EARLY_TRUST_LINES) {
      EARLY_TRUST_LINES.low.forEach((l, i) => addQuotePair(l, EN.earlyTrustLines.low[i]));
      EARLY_TRUST_LINES.warming.forEach((l, i) => addQuotePair(l, EN.earlyTrustLines.warming[i]));
    }
    if (LOW_TRUST_LINES) {
      LOW_TRUST_LINES.forEach((l, i) => addQuotePair(l, EN.lowTrustLines[i]));
    }
    if (EVENT_STORY) {
      for (const [id, story] of Object.entries(EVENT_STORY)) {
        const enStory = EN.events[id];
        if (!enStory || !story?.choices) continue;
        story.choices.forEach((ch, ci) => {
          (ch.reactions || []).forEach((r, ri) => addQuotePair(r, enStory.choices?.[ci]?.reactions?.[ri]));
        });
      }
    }
    addQuotePair('ありがとう。少し休んだらまた頑張れるよ。', EN.events.injury.reactions[0]);
  };

  EN.translateQuote = function translateQuote(rawQuote, name) {
    const str = String(rawQuote || '');
    const stripped = stripJaQuotes(str);
    if (QUOTE_MAP.has(stripped)) {
      const hasOuter = str.startsWith('「') && str.endsWith('」');
      const translated = QUOTE_MAP.get(stripped).replace(/\{\{name\}\}/g, name || EN.defaultName);
      return hasOuter ? `“${translated}”` : translated;
    }
    return str;
  };

  EN.translateLogLine = function translateLogLine(line) {
    const str = String(line || '');
    if (str === '信頼度：疲労が続き、心に少し距離ができた。') return `Trust: ${EN.ui.trustPenaltyFatigue}`;
    if (str === '信頼度：ストレスが重なり、気持ちに余裕がなくなった。') return `Trust: ${EN.ui.trustPenaltyStress}`;

    // Format: "{slot}枠目｜{actName}：{body}"
    const m = str.match(/^(\d+)枠目｜([^：]+)：(.*)$/);
    if (!m) return str;
    const slotNum = m[1];
    const jaActName = m[2];
    const body = m[3];
    const actNameMap = {
      '学問': 'Study',
      '武術訓練': 'Sword Training',
      '魔法学校': 'Magic Class',
      '芸術教室': 'Art Class',
      '礼儀作法': 'Etiquette',
      'アルバイト': 'Part-Time Job',
      '冒険': 'Adventure',
      '休養': 'Rest',
    };
    const enAct = actNameMap[jaActName] || jaActName;

    if (body.includes('疲労が限界のため、無料の休養に変更した。')) {
      return `Slot ${slotNum} | ${enAct}: Switched to free Rest due to extreme Fatigue.`;
    }
    if (body.includes('心身の負担が限界のため、無料の休養に変更した。')) {
      return `Slot ${slotNum} | ${enAct}: Switched to free Rest due to extreme Stress.`;
    }
    const deficitMatch = body.match(/教育費(\d+)Gに対して所持金が不足し、無料の休養に変更した。/);
    if (deficitMatch) {
      return `Slot ${slotNum} | ${enAct}: Not enough Gold for ${deficitMatch[1]}G tuition; switched to free Rest.`;
    }

    // Translate trailing delta chunk like "知性+2、疲労+18、ストレス+7"
    let enBody = body;
    // Match known adventure result text or action descriptions
    const descMap = [
      ['冒険は大成功！ 貴重な報酬を手に入れた！', EN.adventureResults['大成功']],
      ['冒険は成功！ 頑張った分だけ報酬を得られた。', EN.adventureResults['成功']],
      ['大きな成果はなかったけれど、少しだけ報酬を持ち帰れた。', EN.adventureResults['小成功']],
      ['冒険は失敗……。報酬は得られず、心も体も疲れ切ってしまった。', EN.adventureResults['失敗']],
      ['王立リーヴェルク学院の予備講義で、算術と自然学を学んだ。', EN.actions.study.desc],
      ['王立リーヴェルク学院の公開講義で歴史資料と高度な自然学に取り組んだ。', EN.actions.study.desc16],
      ['白樫騎士団の教官に木剣と体術の基礎を教わった。', EN.actions.sword.desc],
      ['王立リーヴェルク学院の魔術予備課程で、照明術式と材料の性質を習った。', EN.actions.magic.desc],
      ['学院の認可魔術師から保存と測量の応用術式を学んだ。', EN.actions.magic.desc16],
      ['職人地区の工房で絵具を混ぜ、湖畔の景色を描いた。', EN.actions.art.desc],
      ['灯火教会の教育者から挨拶や手紙、相手への配慮を学んだ。', EN.actions.etiquette.desc],
      ['湖畔商人組合の紹介で、市場の商品整理を手伝い報酬を得た。', EN.actions.work.desc],
      ['「渡り鴉」の監督つきで安全な街道沿いの薬草を採集した。', EN.actions.adventure.desc],
      ['「渡り鴉」の案内人と黒樅の森の入口を探索し、安全な採集依頼を果たした。', EN.actions.adventure.desc14],
      ['「渡り鴉」の先輩とグラウ山地へ続く街道を調査し、護衛の補助も経験した。', EN.actions.adventure.desc16],
      ['職人地区近くの二階家で読書をし、エルゼン湖のほとりを散歩した。', EN.actions.rest.desc],
      ['二階家の炉端で物語を読み、暖かな食卓を囲んで休んだ。', EN.actions.rest.descWinter],
      ['エルゼン湖の涼しい湖畔を散歩し、家でゆっくり休んだ。', EN.actions.rest.descSummer],
      ['家の庭仕事を手伝い、木組みの家でのんびり過ごした。', EN.actions.rest.descMild],
    ];
    for (const [jaD, enD] of descMap) {
      if (enBody.startsWith(jaD)) {
        enBody = enD + enBody.slice(jaD.length);
        break;
      }
    }
    for (const [jaStat, enStat] of Object.entries(EN.stats)) {
      enBody = enBody.replaceAll(jaStat, enStat + ' ');
    }
    enBody = enBody.replaceAll('、', ', ');
    return `Slot ${slotNum} | ${enAct}: ${enBody}`;
  };

  window.ELSEN_EN = EN;
})();
