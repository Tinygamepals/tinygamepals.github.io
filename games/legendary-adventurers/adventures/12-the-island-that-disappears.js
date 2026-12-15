(function(root){'use strict';
const adventure={
  "id": 12,
  "title": "The Island That Disappears",
  "subtitle": "Find Captain Buttons’ treasure before the island vanishes.",
  "icon": "🏴‍☠️",
  "color": "#a36a35",
  "rating": "Adventurer",
  "guide": "Captain Buttons the otter",
  "ending": "Captain Buttons folds the three fake treasure maps into paper hats. A little crab librarian puts one on.\n\n“Shhh! This is a library!” Captain Buttons whispers, “Arrr.”",
  "scenes": [
   {
    "id": "supplies",
    "title": "The One-Hour Island",
    "story": "Every morning, a mysterious island rises from the sea and disappears an hour later. Captain Buttons left his favorite treasure chest there yesterday.\n\n“Quick! We need to get it back!” Help the captain pack biscuits for the expedition.",
    "puzzle": {
     "type": "number",
     "prompt": "There are 4 crates with 6 biscuits each, plus 3 extra biscuits. How many altogether?",
     "answer": 27,
     "dynamicMath": {
      "kind": "mix",
      "noun": "biscuits",
      "container": "crates"
     }
    },
    "after": "The island rises from the sea. Captain Buttons takes off his hat, and four treasure maps tumble out.\n\n“Oh dear!”",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "12:0",
      "guide": "Captain Buttons the otter",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "12:supplies",
      "guide": "Captain Buttons the otter"
     }
    }
   },
   {
    "id": "map-forgery",
    "title": "Four Almost-Right Maps",
    "story": "“Oh dear! Only one of these maps is real!”",
    "after": "The real map leads to a shell-shaped chest at the dock.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "map-forgery"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "41:0",
      "guide": "Mango the monkey",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "41:map-forgery",
      "guide": "Mango the monkey"
     }
    },
    "instruction": "Each of the three fake maps shares exactly two marked places with the real map. Which map is real?",
    "hints": [
     "Pick one map and compare it with each of the other three maps."
    ],
    "widgetCopy": {
     "mapLandmarks": [
      {
       "id": 1,
       "name": "Palm tree",
       "kind": "palm",
       "x": 40,
       "y": 65
      },
      {
       "id": 2,
       "name": "Shell rock",
       "kind": "shell",
       "x": 155,
       "y": 92
      },
      {
       "id": 3,
       "name": "Bell tower",
       "kind": "bell",
       "x": 105,
       "y": 45
      },
      {
       "id": 4,
       "name": "Cave",
       "kind": "cave",
       "x": 45,
       "y": 145
      },
      {
       "id": 5,
       "name": "Pond",
       "kind": "pond",
       "x": 105,
       "y": 135
      },
      {
       "id": 6,
       "name": "Picnic table",
       "kind": "table",
       "x": 160,
       "y": 150
      }
     ]
    }
   },
   {
    "id": "code",
    "interaction": {"family": "placement", "instruction": "Match each shell with its correct box."},
    "title": "The Secret Shell Lock",
    "story": "Captain Buttons finds a locked chest with four numbered shells beside it.\n\n“I remember the numbers, but I’ve forgotten their order!”",
    "puzzle": {
     "type": "code",
     "fixed": true,
     "availableDigits": [
      "0",
      "2",
      "4",
      "6"
     ],
     "singleUse": true,
     "prompt": "Use each digit exactly once. What is the four-digit code?",
     "factClues": [
      "The first two digits add up to 6.",
      "The last two digits are 2 apart.",
      "The first digit is larger than the second.",
      "The last digit is larger than the third."
     ],
     "answer": "6024",
     "activityHints": [
      "Which pairs of numbers add up to 6?",
      "For each pair, check whether the two remaining numbers are 2 apart."
     ]
    },
    "after": "The chest opens, revealing the island trail and a mysterious card:\n\n“The door home remembers the captain’s books.”",
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "trail",
    "title": "The Slippery Island Trail",
    "story": "Captain Buttons steps onto a path covered with magical slippery seaweed. “Whoa! I can’t stop sliding!” Help him reach the treasure door.",
    "puzzle": {
     "type": "maze",
     "fixed": true,
     "movement": "slide",
     "width": 6,
     "height": 6,
     "start": [
      0,
      5
     ],
     "end": [
      5,
      0
     ],
     "walls": [
      [
       4,
       0
      ],
      [
       3,
       1
      ],
      [
       0,
       2
      ],
      [
       5,
       2
      ],
      [
       2,
       3
      ],
      [
       5,
       3
      ],
      [
       5,
       4
      ],
      [
       2,
       5
      ]
     ],
     "actor": "🦦",
     "goalIcon": "🚪",
     "prompt": "Captain Buttons slides in the direction you choose until a rock or the edge stops him. Help him reach the treasure door.",
     "activityHints": [
      "Before sliding, find the square where Captain Buttons will stop.",
      "Some rocks are helpful. They let you stop in places where you couldn’t otherwise stop.",
      "Look at the treasure door. From which direction could you slide into it? Try working backward."
     ]
    },
    "after": "Captain Buttons slides straight through the doorway and lands headfirst in a pile of books.\n\n“Exactly as I planned!”",
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "treasure",
    "title": "Which Chest Comes Home?",
    "story": "Two chests sit beside each other. Captain Buttons needs to bring back the missing library supplies.",
    "puzzle": {
     "type": "choice",
     "prompt": "Which chest should the crew bring home?",
     "options": [
      "Only the captain",
      "Books and art for the whole island"
     ],
     "answers": [
      "Books and art for the whole island"
     ],
     "fixed": true,
     "illustration": "chests",
     "activityHints": [
      "Think about what the library needs.",
      "Read both chest labels and compare them with your mission."
     ]
    },
    "after": "The crew loads the chest onto a little cart, but the exit door clicks shut. DING! The dock bell rings a warning. It’s almost time for the island to disappear!",
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "island-escape-clues",
    "title": "The Forgotten Password",
    "story": "DING! The dock bell rings. The exit door is locked! “Oh no! I set the password yesterday, but I can’t remember it!” says Captain Buttons. Inspect his belongings to discover the password.",
    "puzzle": {
     "type": "inspection",
     "fixed": true,
     "prompt": "Inspect the clues to discover the password.",
     "objects": [
      {
       "id": "diary",
       "label": "Captain’s diary",
       "icon": "📓",
       "text": "Yesterday, I left exactly one of my borrowed books on this island. I used its library number as the door’s password."
      },
      {
       "id": "tide-notice",
       "label": "Tide notice",
       "icon": "🌊",
       "text": "The island appears at 8 o’clock and disappears at 9 o’clock."
      },
      {
       "id": "receipt",
       "label": "Library receipt",
       "icon": "🧾",
       "text": "Captain Buttons’ library record.",
       "sections": [
        {
         "title": "Currently borrowed",
         "items": [
          "Boats",
          "Shells",
          "Silly Hats"
         ]
        },
        {
         "title": "Returned",
         "items": [
          "Ocean Animals"
         ]
        }
       ]
      },
      {
       "id": "letter",
       "label": "Letter from a friend",
       "icon": "✉️",
       "text": "Thanks for lending me Shells yesterday! I still have it at my house.",
       "shortLabel": "Friend’s letter"
      },
      {
       "id": "catalog",
       "label": "Library catalog",
       "icon": "📚",
       "text": "Library numbers",
       "table": {
        "headers": [
         "Book",
         "Library number"
        ],
        "rows": [
         [
          "Boats",
          "2481"
         ],
         [
          "Ocean Animals",
          "7315"
         ],
         [
          "Silly Hats",
          "4602"
         ],
         [
          "Shells",
          "5923"
         ]
        ]
       }
      },
      {
       "id": "ship-log",
       "label": "Ship’s log",
       "icon": "🚢",
       "text": "The book Boats has been in the captain’s cabin since yesterday."
      }
     ],
     "fields": [
      {
       "id": "password",
       "kind": "code",
       "length": 4,
       "label": "What is the door’s four-digit password?",
       "inputLabel": "What is the door’s four-digit password?"
      }
     ],
     "answer": {
      "password": "4602"
     },
     "hints": [
      "Have you inspected all the objects? Read the captain’s diary to understand how he chose the password.",
      "Compare the library receipt with the letter and the ship’s log. Where are the borrowed books now?",
      "Once you know which book was left on the island, look for its number in the library catalog."
     ],
     "displayMode": "single"
    },
    "generator": {
     "fixed": true
    },
    "after": "CLICK! The door swings open! “That’s it!” cries Captain Buttons. “Let’s get back to the ship!” The crew escapes as the island gently sinks beneath the waves.",
    "stateVersion": 2
   },
   {
    "id": "crew",
    "title": "A Pirate Greeting",
    "story": "Back at the dock, Captain Buttons opens a library for everyone.",
    "puzzle": {
     "type": "reflection",
     "fixed": true,
     "prompt": "Choose a friendly way to welcome the library’s first visitors:",
     "options": [
      "You can borrow my storybook!",
      "Let’s draw a treasure map!",
      "I can share my crayons!"
     ],
     "activityHints": []
    },
    "after": "The first visitors hurry in to choose their books. Captain Buttons has one last use for the spare maps…",
    "generator": {
     "fixed": true
    }
   }
  ],
  "storySequence": true
 };
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
