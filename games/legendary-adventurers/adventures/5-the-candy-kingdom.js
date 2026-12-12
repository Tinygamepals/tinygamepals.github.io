(function(root){'use strict';
const adventure={
  "id": 5,
  "version": 2,
  "title": "The Candy Kingdom",
  "rating": "Adventurer",
  "subtitle": "Six magical candies. One very lonely king.",
  "icon": "🍭",
  "color": "#be557c",
  "guide": "Peppermint Pip",
  "ending": "The rainbow carries you to Princess Sugar. The last lock melts, and she steps free! All twelve cookie villagers rush to the palace. The Chocolate King laughs again, his crown shines, and the curse breaks.\n\nProfessor Sourpants tries one last sour spell. POP! He turns into a grumpy lemon. “I'm not sour!” he squeaks. “I'm just VERY disappointed!” LEGENDARY VICTORY — all six Rainbow Candies found, Princess Sugar and all twelve villagers safe.",
  "scenes": [
   {
    "id": "candies",
    "title": "The red Rainbow Candy",
    "story": "You step through a sugar gate into a kingdom of candy trees and chocolate rivers. Peppermint Pip runs up to you.\n\n“Professor Sourpants has cursed the Chocolate King’s crown! Princess Sugar and twelve cookie villagers are missing. Find six Rainbow Candies to reach them.” A red candy glows inside a castle lock.",
    "after": "CLICK! The red Rainbow Candy drops into your hands.\n\n1 of 6 Rainbow Candies found. A secret passage leads into the royal pantry.",
    "puzzle": {
     "type": "number",
     "fixed": true,
     "prompt": "Open the lock: 6 × 4 + 9 = ?",
     "answer": 33,
     "activityHints": [
      "Multiply before adding.",
      "Find 6 × 4 first, then add 9."
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "number",
       "fixed": true,
       "prompt": "Open the lock: 5 × 3 + 7 = ?",
       "answer": 22,
       "activityHints": [
        "Multiply before adding.",
        "Find 5 × 3 first, then add 7."
       ]
      },
      {
       "type": "number",
       "fixed": true,
       "prompt": "Open the lock: 4 × 7 + 6 = ?",
       "answer": 34,
       "activityHints": [
        "Multiply before adding.",
        "Find 4 × 7 first, then add 6."
       ]
      },
      {
       "type": "number",
       "fixed": true,
       "prompt": "Open the lock: 3 × 8 + 5 = ?",
       "answer": 29,
       "activityHints": [
        "Multiply before adding.",
        "Find 3 × 8 first, then add 5."
       ]
      },
      {
       "type": "number",
       "fixed": true,
       "prompt": "Open the lock: 6 × 3 + 8 = ?",
       "answer": 26,
       "activityHints": [
        "Multiply before adding.",
        "Find 6 × 3 first, then add 8."
       ]
      }
     ]
    },
    "stateVersion": 1
   },
   {
    "id": "memory",
    "title": "The royal pantry",
    "story": "The pantry door will open only for someone who remembers its ten labels. Pip finds a shelf of jars. “Please don't eat the clues!”",
    "after": "The pantry opens! Two more Rainbow Candies—a blue mint and a green jelly—are hidden behind the jars.\n\n3 of 6 Rainbow Candies found. Pip spots a diary with its pages mixed up.",
    "puzzle": {
     "type": "memory",
     "prompt": "Study these 6 objects. Hide them, then tap them in their original order. You may look again at any time.",
     "items": [
      "apple",
      "cake",
      "pear",
      "mint",
      "plum",
      "bun"
     ],
     "answer": [
      "apple",
      "cake",
      "pear",
      "mint",
      "plum",
      "bun"
     ],
     "options": [
      "apple",
      "bun",
      "cake",
      "mint",
      "pear",
      "plum"
     ],
     "fixed": true,
     "activityHints": [
      "Make small groups in your mind.",
      "Link the groups together with a funny story."
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "memory",
       "prompt": "Study these 6 objects. Hide them, then tap them in their original order. You may look again at any time.",
       "items": [
        "tea",
        "mint",
        "apple",
        "pear",
        "jam",
        "pie"
       ],
       "answer": [
        "tea",
        "mint",
        "apple",
        "pear",
        "jam",
        "pie"
       ],
       "options": [
        "apple",
        "jam",
        "mint",
        "pear",
        "pie",
        "tea"
       ],
       "fixed": true,
       "activityHints": [
        "Make small groups in your mind.",
        "Link the groups together with a funny story."
       ]
      },
      {
       "type": "memory",
       "prompt": "Study these 6 objects. Hide them, then tap them in their original order. You may look again at any time.",
       "items": [
        "jam",
        "nut",
        "apple",
        "lime",
        "mint",
        "pear"
       ],
       "answer": [
        "jam",
        "nut",
        "apple",
        "lime",
        "mint",
        "pear"
       ],
       "options": [
        "apple",
        "jam",
        "lime",
        "mint",
        "nut",
        "pear"
       ],
       "fixed": true,
       "activityHints": [
        "Make small groups in your mind.",
        "Link the groups together with a funny story."
       ]
      },
      {
       "type": "memory",
       "prompt": "Study these 6 objects. Hide them, then tap them in their original order. You may look again at any time.",
       "items": [
        "tea",
        "cake",
        "nut",
        "mint",
        "pie",
        "lime"
       ],
       "answer": [
        "tea",
        "cake",
        "nut",
        "mint",
        "pie",
        "lime"
       ],
       "options": [
        "cake",
        "lime",
        "mint",
        "nut",
        "pie",
        "tea"
       ],
       "fixed": true,
       "activityHints": [
        "Make small groups in your mind.",
        "Link the groups together with a funny story."
       ]
      },
      {
       "type": "memory",
       "prompt": "Study these 6 objects. Hide them, then tap them in their original order. You may look again at any time.",
       "items": [
        "pie",
        "bun",
        "tea",
        "plum",
        "fig",
        "nut"
       ],
       "answer": [
        "pie",
        "bun",
        "tea",
        "plum",
        "fig",
        "nut"
       ],
       "options": [
        "bun",
        "fig",
        "nut",
        "pie",
        "plum",
        "tea"
       ],
       "fixed": true,
       "activityHints": [
        "Make small groups in your mind.",
        "Link the groups together with a funny story."
       ]
      },
      {
       "type": "memory",
       "prompt": "Study these 6 objects. Hide them, then tap them in their original order. You may look again at any time.",
       "items": [
        "pie",
        "jam",
        "mint",
        "tea",
        "pear",
        "lime"
       ],
       "answer": [
        "pie",
        "jam",
        "mint",
        "tea",
        "pear",
        "lime"
       ],
       "options": [
        "jam",
        "lime",
        "mint",
        "pear",
        "pie",
        "tea"
       ],
       "fixed": true,
       "activityHints": [
        "Make small groups in your mind.",
        "Link the groups together with a funny story."
       ]
      }
     ]
    },
    "stateVersion": 3
   },
   {
    "id": "diary",
    "title": "The mixed-up royal diary",
    "story": "Three surviving pages tumble out of the royal diary, with one page torn away. “Someone left out the middle of the king’s birthday!” says Pip.",
    "after": "The pages glow, revealing a yellow lemon drop.\n\n4 of 6 Rainbow Candies found. The diary also reveals that the king’s birthday guests never arrived. A trail of cookie crumbs leads onward.",
    "puzzle": {
     "type": "choice",
     "fixed": true,
     "prompt": "What most likely happened after the invitations went out?",
     "factClues": [
      "The baker finished the birthday cake.",
      "The invitations were sent, but nobody arrived.",
      "The untouched cake was put away at bedtime."
     ],
     "options": [
      "The baker started baking the cake.",
      "The king waited for his guests.",
      "The king ate every slice of cake.",
      "The guests had already left the party."
     ],
     "answers": [
      "The king waited for his guests."
     ],
     "activityHints": [
      "Check which event fits between nobody arriving and putting away an untouched cake.",
      "Rule out anything that happened before the cake was finished or that contradicts the untouched cake."
     ]
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 3
   },
   {
    "id": "silent-cookie",
    "title": "The silent cookie challenge",
    "story": "A tiny cookie guard blocks the passage. “Sourpants enchanted the floor. Talking makes it squeak!”\n\nThe guard holds up an orange candy. Show that your team can communicate quietly.",
    "after": "The guard giggles silently and hands you the orange twist.\n\n5 of 6 Rainbow Candies found. From behind three doors you hear twelve cookie villagers calling for help.",
    "puzzle": {
     "type": "performance",
     "prompt": "Act out your secret cookie.",
     "instruction": "Act out your secret cookie without speaking. Can your friend guess it? Don’t let your friend peek!",
     "target": {
      "icon": "🍋",
      "label": "Very sour"
     },
     "secret": true,
     "fixed": true,
     "activityHints": [
      "Use quiet movements or expressions without speaking.",
      "Playing alone? Act it out for yourself, then tap Challenge complete!"
     ],
     "completionLabel": "My friend guessed it!"
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "performance",
       "prompt": "Act out your secret cookie.",
       "instruction": "Act out your secret cookie without speaking. Can your friend guess it? Don’t let your friend peek!",
       "target": {
        "icon": "🌶️",
        "label": "Very spicy"
       },
       "secret": true,
       "fixed": true,
       "activityHints": [
        "Use quiet movements or expressions without speaking.",
        "Playing alone? Act it out for yourself, then tap Challenge complete!"
       ],
       "completionLabel": "My friend guessed it!"
      },
      {
       "type": "performance",
       "prompt": "Act out your secret cookie.",
       "instruction": "Act out your secret cookie without speaking. Can your friend guess it? Don’t let your friend peek!",
       "target": {
        "icon": "😋",
        "label": "Super yummy"
       },
       "secret": true,
       "fixed": true,
       "activityHints": [
        "Use quiet movements or expressions without speaking.",
        "Playing alone? Act it out for yourself, then tap Challenge complete!"
       ],
       "completionLabel": "My friend guessed it!"
      },
      {
       "type": "performance",
       "prompt": "Act out your secret cookie.",
       "instruction": "Act out your secret cookie without speaking. Can your friend guess it? Don’t let your friend peek!",
       "target": {
        "icon": "🥶",
        "label": "Freezing cold"
       },
       "secret": true,
       "fixed": true,
       "activityHints": [
        "Use quiet movements or expressions without speaking.",
        "Playing alone? Act it out for yourself, then tap Challenge complete!"
       ],
       "completionLabel": "My friend guessed it!"
      },
      {
       "type": "performance",
       "prompt": "Act out your secret cookie.",
       "instruction": "Act out your secret cookie without speaking. Can your friend guess it? Don’t let your friend peek!",
       "target": {
        "icon": "😴",
        "label": "Very sleepy"
       },
       "secret": true,
       "fixed": true,
       "activityHints": [
        "Use quiet movements or expressions without speaking.",
        "Playing alone? Act it out for yourself, then tap Challenge complete!"
       ],
       "completionLabel": "My friend guessed it!"
      },
      {
       "type": "performance",
       "prompt": "Act out your secret cookie.",
       "instruction": "Act out your secret cookie without speaking. Can your friend guess it? Don’t let your friend peek!",
       "target": {
        "icon": "💪",
        "label": "Super strong"
       },
       "secret": true,
       "fixed": true,
       "activityHints": [
        "Use quiet movements or expressions without speaking.",
        "Playing alone? Act it out for yourself, then tap Challenge complete!"
       ],
       "completionLabel": "My friend guessed it!"
      }
     ]
    },
    "stateVersion": 3
   },
   {
    "id": "rescue",
    "title": "The twelve missing villagers",
    "story": "Four cookie villagers are trapped in each of three rooms. Pip finds three keys: Star, Heart and Moon. The room doors have been scrambled by Sourpants’ magic. Place each key in the right lock to free everyone.",
    "after": "The three doors spring open, and all twelve cookie villagers hurry out! They give you the last Rainbow Candy: a purple jellybean. 6 of 6 Rainbow Candies found. 12 of 12 villagers safe.\n\nA villager whispers, “Princess Sugar is beyond the rainbow bridge. The king hasn’t smiled since Sourpants spoiled his birthday.”",
    "puzzle": {
     "type": "small-assignment",
     "activityVersion": 1,
     "layout": "slots",
     "spaceLayout": "row",
     "pieces": [
      {
       "id": "star",
       "label": "Star",
       "icon": "⭐"
      },
      {
       "id": "heart",
       "label": "Heart",
       "icon": "💗"
      },
      {
       "id": "moon",
       "label": "Moon",
       "icon": "🌙"
      }
     ],
     "spaces": [
      "Room 1",
      "Room 2",
      "Room 3"
     ],
     "answer": [
      "moon",
      "star",
      "heart"
     ],
     "prompt": "Use the clues to put one key at each room.",
     "factClues": [
      "The Star key opens the middle room.",
      "The Heart key opens a room to the right of the Moon key."
     ],
     "activityHints": [
      "Place the key whose exact room you know first.",
      "There are two rooms left. Which key must be farther right?"
     ],
     "paletteHeading": "Keys",
     "paletteLabel": "Choose a key",
     "spacesHeading": "Rooms, left to right",
     "placementTarget": "a room",
     "fixed": true
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 1
   },
   {
    "id": "party",
    "title": "The Chocolate King’s birthday",
    "story": "The Chocolate King hasn’t had a birthday party in ages. Pip brings out a giant chocolate cake and invites some guests to the table.\n\nThe king wants everyone at the table, including himself, to get an equal slice.",
    "after": "The king blows out the candles and shares the cake with his guests. “I wish every day could be this happy!”\n\nHe takes a huge bite and gets frosting on his crown. Everyone bursts out laughing. His crown lights up, and the six candies float into the air.",
    "puzzle": {
     "type": "equal-sector",
     "slices": 6,
     "cuts": 3,
     "directions": 6,
     "prompt": "Make 3 straight cuts through the center to divide the cake into 6 equal slices.",
     "fixed": true,
     "activityHints": [
      "Think about making every slice the exact same size.",
      "Compare the spaces between neighboring cuts so none are wider or narrower than the others."
     ],
     "availableDirections": [
      1,
      2,
      3,
      5,
      6
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "equal-sector",
       "slices": 4,
       "cuts": 2,
       "directions": 4,
       "prompt": "Make 2 straight cuts through the center to divide the cake into 4 equal slices.",
       "fixed": true,
       "activityHints": [
        "Think about making every slice the exact same size.",
        "Compare the spaces between neighboring cuts so none are wider or narrower than the others."
       ],
       "availableDirections": [
        1,
        3,
        4
       ]
      },
      {
       "type": "equal-sector",
       "slices": 8,
       "cuts": 4,
       "directions": 8,
       "prompt": "Make 4 straight cuts through the center to divide the cake into 8 equal slices.",
       "fixed": true,
       "activityHints": [
        "Think about making every slice the exact same size.",
        "Compare the spaces between neighboring cuts so none are wider or narrower than the others."
       ],
       "availableDirections": [
        1,
        2,
        3,
        5,
        6,
        7,
        8
       ]
      }
     ]
    },
    "stateVersion": 2
   },
   {
    "id": "rainbow",
    "title": "The rainbow bridge",
    "story": "Professor Sourpants blocks the bridge. “Nobody shall cross my perfectly sour rainbow!”\n\nThe six magical candies float beside six empty lights. Pip finds a royal recipe telling you where to place each color.",
    "after": "The six lights blaze in the right order. The bridge carries you toward Princess Sugar. Professor Sourpants waves his wand wildly, but the rainbow is already stronger than his curse.",
    "puzzle": {
     "type": "sequence",
     "prompt": "Tap all six colors in the correct order to light the bridge.",
     "options": [
      "Orange",
      "Blue",
      "Green",
      "Red",
      "Yellow",
      "Purple"
     ],
     "answer": [
      "Orange",
      "Blue",
      "Green",
      "Red",
      "Yellow",
      "Purple"
     ],
     "factClues": [
      "Orange is first. Blue comes immediately after Orange.",
      "Green comes immediately before Red.",
      "Yellow comes immediately before Purple. Purple is last."
     ],
     "fixed": true,
     "activityHints": [
      "Place the first pair and the last pair.",
      "Fit the remaining pair into the middle."
     ],
     "presentation": "rainbow-bridge"
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "sequence",
       "prompt": "Tap all six colors in the correct order to light the bridge.",
       "options": [
        "Orange",
        "Blue",
        "Green",
        "Red",
        "Yellow",
        "Purple"
       ],
       "answer": [
        "Blue",
        "Yellow",
        "Red",
        "Purple",
        "Orange",
        "Green"
       ],
       "factClues": [
        "Blue is first. Yellow comes immediately after Blue.",
        "Red comes immediately before Purple.",
        "Orange comes immediately before Green. Green is last."
       ],
       "fixed": true,
       "activityHints": [
        "Place the first pair and the last pair.",
        "Fit the remaining pair into the middle."
       ],
       "presentation": "rainbow-bridge"
      },
      {
       "type": "sequence",
       "prompt": "Tap all six colors in the correct order to light the bridge.",
       "options": [
        "Orange",
        "Blue",
        "Green",
        "Red",
        "Yellow",
        "Purple"
       ],
       "answer": [
        "Green",
        "Orange",
        "Purple",
        "Blue",
        "Red",
        "Yellow"
       ],
       "factClues": [
        "Green is first. Orange comes immediately after Green.",
        "Purple comes immediately before Blue.",
        "Red comes immediately before Yellow. Yellow is last."
       ],
       "fixed": true,
       "activityHints": [
        "Place the first pair and the last pair.",
        "Fit the remaining pair into the middle."
       ],
       "presentation": "rainbow-bridge"
      },
      {
       "type": "sequence",
       "prompt": "Tap all six colors in the correct order to light the bridge.",
       "options": [
        "Orange",
        "Blue",
        "Green",
        "Red",
        "Yellow",
        "Purple"
       ],
       "answer": [
        "Yellow",
        "Purple",
        "Orange",
        "Green",
        "Blue",
        "Red"
       ],
       "factClues": [
        "Yellow is first. Purple comes immediately after Yellow.",
        "Orange comes immediately before Green.",
        "Blue comes immediately before Red. Red is last."
       ],
       "fixed": true,
       "activityHints": [
        "Place the first pair and the last pair.",
        "Fit the remaining pair into the middle."
       ],
       "presentation": "rainbow-bridge"
      }
     ]
    },
    "stateVersion": 1
   }
  ],
  "storySequence": true
 };
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
