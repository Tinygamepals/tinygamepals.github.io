(function(root){'use strict';
const adventure={
  "id": 8,
  "version": 2,
  "rating": "Legendary 🔥🔥",
  "title": "The School of Forbidden Magic",
  "subtitle": "Thirty students, twelve spells, one forbidden secret.",
  "icon": "🐉",
  "color": "#6450ae",
  "guide": "Professor Pickles",
  "storySequence": true,
  "personalizedWands": true,
  "ending": "Your wand sparkles brighter than ever! You and your friends have rescued the students and restored magic to Moonstone Academy.\n\nYou raise your wands together, and Togetherlight paints a magnificent rainbow across the sky!\n\nAt graduation, the headmaster awards your team the academy's highest magical honor.\n\nSuddenly, Professor Pickles' hat grabs its diploma, puts on two tiny shoes, and races away.\n\n“NOT AGAIN!” cries Professor Pickles as everyone bursts into laughter.\n\nCongratulations, Legendary Magician!",
  "scenes": [
    {
      "id": "wand",
      "title": "Welcome to Moonstone Academy",
      "story": "Once every hundred years, Moonstone Academy appears. But tonight, its headmaster has vanished, twelve spells have been stolen, and thirty students are trapped!\n\nA tiny purple dragon wearing glasses flies toward you. It's Professor Pickles, the academy's funniest magic teacher!\n\nProfessor Pickles hands you a mysterious box containing six magical wands.\n\n“Choose carefully! One will become your very own wand. Your friends will take the others. Together, you must bring magic back to the academy!”",
      "after": "{chosenWand} jumps into your hand. Your friends pick up the remaining wands.\n\nProfessor Pickles grins. “Excellent! Follow me — and try not to turn me into a pickle!”",
      "puzzle": {
        "type": "choice",
        "prompt": "Choose your wand.",
        "activityHints": [
          "Choose the kind of magic you like best.",
          "Each wand has its own kind of magic. Together, they make a powerful team."
        ],
        "fixed": true,
        "options": [
          "Phoenix",
          "Frost",
          "Thunder",
          "Forest",
          "Moonlight",
          "Crystal"
        ],
        "answers": [
          "Phoenix",
          "Frost",
          "Thunder",
          "Forest",
          "Moonlight",
          "Crystal"
        ]
      },
      "generator": {
        "fixed": true
      },
      "wand": true
    },
    {
      "id": "square",
      "title": "The fountain room",
      "story": "Behind the garden fountain, six students float inside flower bubbles.\n\n{Owner} Forest Wand begins to glow green. A magic square controls the classroom's lock.",
      "after": "The fountain opens. Six students are safe!\n\n{Owner} Forest Wand sprouts tiny magical leaves.",
      "rewardTail": "Professor Pickles follows a trail of bubbles.",
      "puzzle": {
        "type": "grid",
        "givens": [0,1,0,3,0,7,0,9,0],
        "prompt": "Use each digit 1–9 once. Every row, column and diagonal must add to 15.",
        "activityHints": [
          "The center belongs to 5.",
          "Numbers opposite each other across the center must add to 10."
        ],
        "fixed": true,
        "answer": [
          8,
          1,
          6,
          3,
          5,
          7,
          4,
          9,
          2
        ]
      },
      "generator": {
        "fixed": true
      },
      "stateVersion": 2,
      "students": 6,
      "ability": "Forest",
      "spells": [
        "Blooming Blossom",
        "Healing Harmony"
      ]
    },
    {
      "id": "jug",
      "title": "The bubble laboratory",
      "story": "Four students are trapped inside giant bubbles. Professor Pickles tries to pop one, but bounces straight into another!\n\n{Owner} Frost Wand begins to sparkle. The bubble-breaking spell needs exactly four liters of water.",
      "after": "POP! Four more students are free.\n\nTiny snowflakes swirl around {owner} Frost Wand.",
      "rewardTail": "Professor Pickles sneezes a snowflake.",
      "puzzle": {
        "type": "jug",
        "prompt": "Jug A holds 5 liters, and jug B holds 3 liters. Your goal is to get exactly 4 liters in jug A.\n\nYou may fill either jug, empty it, or pour water from one jug into the other. When pouring, continue until one jug is empty or the other is full.",
        "activityHints": [
          "Use the 3 L jug to create a leftover in the 5 L jug.",
          "After getting 2 L into the small jug, think how much more it can hold."
        ],
        "fixed": true,
        "capacities": [
          5,
          3
        ],
        "initial": [
          0,
          0
        ],
        "operations": [
          "fill",
          "empty",
          "pour"
        ],
        "goal": {
          "container": 0,
          "amount": 4
        }
      },
      "generator": {
        "fixed": true
      },
      "students": 4,
      "ability": "Frost",
      "spells": [
        "Frozen Fortress",
        "Bubble Breaker"
      ]
    },
    {
      "id": "circuit",
      "title": "The lightning classroom",
      "story": "The next classroom is completely dark. Professor Pickles' six tails crackle with static.\n\n{Owner} Thunder Wand gives a tiny spark. Repair both magical circuits to restore its power.",
      "after": "The classroom lights up, and five students cheer!\n\nGolden lightning dances around {owner} Thunder Wand.",
      "rewardTail": "Professor Pickles' hair stands straight up!",
      "puzzle": {
       "type": "rotation",
       "fixed": true,
       "width": 4,
       "height": 4,
       "blocked": [],
       "ports": [
        [
         1,
         3
        ],
        [
         1,
         3
        ],
        [
         1,
         3
        ],
        [
         2,
         3
        ],
        [
         1,
         2
        ],
        [
         1,
         3
        ],
        [
         2,
         3
        ],
        [
         0,
         1
        ],
        [
         0,
         2
        ],
        [
         1,
         2
        ],
        [
         0,
         3
        ],
        [
         1,
         2
        ],
        [
         0,
         3
        ],
        [
         0,
         1
        ],
        [
         1,
         3
        ],
        [
         0,
         3
        ]
       ],
       "initial": [
        2,
        3,
        1,
        2,
        3,
        1,
        2,
        3,
        1,
        2,
        3,
        1,
        2,
        3,
        1,
        2
       ],
       "answer": [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0
       ],
       "networks": [
        {
         "id": "battery",
         "entry": {
          "cell": 0,
          "dir": 3
         },
         "exit": {
          "cell": 7,
          "dir": 1
         },
         "entryLabel": "🔋 Battery",
         "exitLabel": "💡 Lamp"
        },
        {
         "id": "magic",
         "entry": {
          "cell": 12,
          "dir": 3
         },
         "exit": {
          "cell": 11,
          "dir": 1
         },
         "entryLabel": "⚡ Magic power",
         "exitLabel": "🔮 Crystal"
        }
       ],
       "prompt": "Rotate the tiles to connect the battery to the lamp and magic power to the crystal. Every opening must connect, and every pipe tile must be used. Keep the two networks separate.",
       "checkLabel": "Check answer",
       "activityHints": [
        "Start with corners, edges, and the fixed input and output positions.",
        "Follow each network from its input to its destination. Check every opening."
       ],
       "networkMessages": {
        "mixed": "The two networks are connected to each other. Keep them separate.",
        "leak": "Some openings are unconnected. Match every open end.",
        "uncovered": "Every pipe tile must belong to a connected network."
       },
       "networkHint": "Check that each input reaches its correct destination."
      },
      "generator": {
        "fixed": true
      },
      "students": 5,
      "ability": "Thunder",
      "spells": [
        "Lightning Strike",
        "Speed of Thunder"
      ],
      "stateVersion": 3
    },
    {
      "id": "owls",
      "title": "Three owls, one truth",
      "story": "Three magical owls guard the key to a hidden classroom. Their job is to protect the academy's secrets.\n\n{Owner} Moonlight Wand glimmers softly. Professor Pickles notices a golden feather beside the door.\n\n“Something suspicious is going on here!”",
      "after": "Oliver reveals the key, and six students rush out of the classroom.\n\nA silver crescent shines above {owner} Moonlight Wand.",
      "rewardTail": "You keep the golden feather as a clue.",
      "puzzle": {
        "type": "logic",
        "prompt": "Exactly one owl tells the truth. Who has the key? Only these three owls can have it.",
        "options": [
          "Oliver",
          "Bella",
          "Midnight"
        ],
        "answers": [
          "Oliver"
        ],
        "choiceCards": [
          {
            "value": "Oliver",
            "label": "Oliver",
            "icon": "🦉",
            "quote": "“Bella has the key.”"
          },
          {
            "value": "Bella",
            "label": "Bella",
            "icon": "🦉",
            "quote": "“I do not have the key.”"
          },
          {
            "value": "Midnight",
            "label": "Midnight",
            "icon": "🦉",
            "quote": "“Oliver does not have the key.”"
          }
        ],
        "fixed": true,
        "activityHints": [
          "Oliver and Bella make opposite statements about Bella having the key. One must be true.",
          "Now think about whether Midnight’s statement can be true as well."
        ]
      },
      "generator": {
        "fixed": true
      },
      "students": 6,
      "ability": "Moonlight",
      "spells": [
        "Moonlight Revelation",
        "Illusion Breaker"
      ]
    },
    {
      "id": "silent",
      "title": "The Silent Magicians",
      "story": "A crystal door blocks the next classroom. {Owner} Crystal Wand begins to shimmer.\n\nA magical message appears: “No words. No noise. Only teamwork!”\n\nProfessor Pickles quickly covers his mouth.",
      "after": "The crystal door swings open, and five students are free.\n\nSparkling crystals dance around {owner} Crystal Wand.",
      "rewardTail": "Only four students remain missing.",
      "puzzle": {
        "type": "letter-charades",
        "letter": "M",
        "prompt": "Make your secret letter with your body without speaking. Keep the card hidden and let another person guess the letter. Tap They guessed it when they guess correctly.",
        "poseTip": "Bend both elbows up and out. Point your hands toward the middle to make the zigzag of an M.",
        "fixed": true
      },
      "generator": {
        "fixed": true,
        "variants": [
          {
            "type": "letter-charades",
            "letter": "T",
            "prompt": "Make your secret letter with your body without speaking. Keep the card hidden and let another person guess the letter. Tap They guessed it when they guess correctly.",
            "poseTip": "Stand tall with feet together and stretch both arms straight out to the sides.",
            "fixed": true
          },
          {
            "type": "letter-charades",
            "letter": "Y",
            "prompt": "Make your secret letter with your body without speaking. Keep the card hidden and let another person guess the letter. Tap They guessed it when they guess correctly.",
            "poseTip": "Stand tall with feet together and reach both arms up and out like a fork.",
            "fixed": true
          },
          {
            "type": "letter-charades",
            "letter": "X",
            "prompt": "Make your secret letter with your body without speaking. Keep the card hidden and let another person guess the letter. Tap They guessed it when they guess correctly.",
            "poseTip": "Stand with feet apart and stretch both arms up and out to make four wide points.",
            "fixed": true
          },
          {
            "type": "letter-charades",
            "letter": "K",
            "prompt": "Make your secret letter with your body without speaking. Keep the card hidden and let another person guess the letter. Tap They guessed it when they guess correctly.",
            "poseTip": "Stand tall. Reach one arm up diagonally and stretch one leg gently out to the same side.",
            "fixed": true
          }
        ]
      },
      "students": 5,
      "ability": "Crystal",
      "spells": [
        "Crystal Levitation",
        "Shattering Curse"
      ],
      "stateVersion": 3
    },
    {
      "id": "phoenix",
      "title": "The Phoenix gate",
      "story": "A magnificent golden Phoenix, guardian of the academy's final magical power, stands before a locked gate.\n\n{Owner} Phoenix Wand grows warm.\n\n“The final power must be earned through clever thinking,” says the Phoenix. “Can you crack my secret code?”",
      "after": "The Phoenix spreads its wings, and the last four students are free!\n\nGolden flames dance harmlessly around {owner} Phoenix Wand.",
      "rewardTail": "Every wand has recovered its power. But where is the headmaster?",
      "puzzle": {
        "type": "code",
        "prompt": "Find the Phoenix’s three-digit code. Digits do not repeat; zero may come first. Every clue gives exact counts of right-spot and wrong-spot matches. All other digits in that clue are absent.",
        "activityHints": [
          "Start with the clue that contains no correct digits. Cross them out mentally.",
          "Compare the clues that share a digit. A digit in the wrong spot must move to another position.",
          "Use the remaining possible digits and check every clue against your complete code."
        ],
        "fixed": true,
        "answer": "042",
        "clues": [
          {
            "guess": "682",
            "exact": 1,
            "misplaced": 0
          },
          {
            "guess": "614",
            "exact": 0,
            "misplaced": 1
          },
          {
            "guess": "206",
            "exact": 0,
            "misplaced": 2
          },
          {
            "guess": "738",
            "exact": 0,
            "misplaced": 0
          },
          {
            "guess": "780",
            "exact": 0,
            "misplaced": 1
          }
        ]
      },
      "generator": {
        "fixed": true,
        "variants": [
          {
            "type": "code",
            "prompt": "Find the Phoenix’s three-digit code. Digits do not repeat; zero may come first. Every clue gives exact counts of right-spot and wrong-spot matches. All other digits in that clue are absent.",
            "activityHints": [
              "Start with the clue that contains no correct digits. Cross them out mentally.",
              "Compare the clues that share a digit. A digit in the wrong spot must move to another position.",
              "Use the remaining possible digits and check every clue against your complete code."
            ],
            "fixed": true,
            "answer": "042",
            "clues": [
              {
                "guess": "682",
                "exact": 1,
                "misplaced": 0
              },
              {
                "guess": "634",
                "exact": 0,
                "misplaced": 1
              },
              {
                "guess": "206",
                "exact": 0,
                "misplaced": 2
              },
              {
                "guess": "718",
                "exact": 0,
                "misplaced": 0
              },
              {
                "guess": "780",
                "exact": 0,
                "misplaced": 1
              }
            ]
          },
          {
            "type": "code",
            "prompt": "Find the Phoenix’s three-digit code. Digits do not repeat; zero may come first. Every clue gives exact counts of right-spot and wrong-spot matches. All other digits in that clue are absent.",
            "activityHints": [
              "Start with the clue that contains no correct digits. Cross them out mentally.",
              "Compare the clues that share a digit. A digit in the wrong spot must move to another position.",
              "Use the remaining possible digits and check every clue against your complete code."
            ],
            "fixed": true,
            "answer": "204",
            "clues": [
              {
                "guess": "894",
                "exact": 1,
                "misplaced": 0
              },
              {
                "guess": "870",
                "exact": 0,
                "misplaced": 1
              },
              {
                "guess": "428",
                "exact": 0,
                "misplaced": 2
              },
              {
                "guess": "169",
                "exact": 0,
                "misplaced": 0
              },
              {
                "guess": "192",
                "exact": 0,
                "misplaced": 1
              }
            ]
          },
          {
            "type": "code",
            "prompt": "Find the Phoenix’s three-digit code. Digits do not repeat; zero may come first. Every clue gives exact counts of right-spot and wrong-spot matches. All other digits in that clue are absent.",
            "activityHints": [
              "Start with the clue that contains no correct digits. Cross them out mentally.",
              "Compare the clues that share a digit. A digit in the wrong spot must move to another position.",
              "Use the remaining possible digits and check every clue against your complete code."
            ],
            "fixed": true,
            "answer": "537",
            "clues": [
              {
                "guess": "947",
                "exact": 1,
                "misplaced": 0
              },
              {
                "guess": "903",
                "exact": 0,
                "misplaced": 1
              },
              {
                "guess": "759",
                "exact": 0,
                "misplaced": 2
              },
              {
                "guess": "814",
                "exact": 0,
                "misplaced": 0
              },
              {
                "guess": "845",
                "exact": 0,
                "misplaced": 1
              }
            ]
          }
        ]
      },
      "students": 4,
      "ability": "Phoenix",
      "spells": [
        "Phoenix Flight",
        "Ember Embrace"
      ]
    },
    {
      "id": "wizard",
      "title": "The golden mask",
      "story": "Back in the library, Moonlight magic makes the golden feather glow. A discarded mask and a secret-passage record reveal more clues.\n\nProfessor Pickles suspects that one of the academy's teachers is hiding something.\n\nCan you discover who trapped the headmaster?",
      "after": "Professor Quill removes his mask.\n\n“I tried to cast the thirteenth spell alone. It went terribly wrong! I hid the headmaster so nobody would discover my mistake.”\n\nHe opens a secret door, and the missing headmaster steps out.\n\n“Magic is strongest when we work together,” says the headmaster. “Help us put things right.”",
      "puzzle": {
        "type": "inspection",
        "fixed": true,
        "prompt": "Inspect the golden mask, the feather and the secret-passage record.",
        "displayMode": "inline",
        "objects": [
          {
            "id": "mask",
            "label": "Golden mask",
            "icon": "🎭",
            "text": "The mask has a crescent-shaped clasp."
          },
          {
            "id": "feather",
            "label": "Dropped feather",
            "icon": "🪶",
            "text": "A golden feather fell from the wizard’s cloak outside the library."
          },
          {
            "id": "passage",
            "label": "Passage record",
            "icon": "📜",
            "text": "Only a teacher with a silver passage seal could enter the headmaster’s hidden room."
          }
        ],
        "fields": [
          {
            "id": "teacher",
            "kind": "choice",
            "label": "Which teacher fits every clue?",
            "options": [
              {
                "id": "quill",
                "label": "Professor Quill",
                "icon": "🧙"
              },
              {
                "id": "moss",
                "label": "Teacher Moss",
                "icon": "🧙"
              },
              {
                "id": "ember",
                "label": "Professor Ember",
                "icon": "🧙"
              },
              {
                "id": "mist",
                "label": "Professor Mist",
                "icon": "🧙"
              }
            ]
          }
        ],
        "answer": {
          "teacher": "quill"
        },
        "hints": [
          "Look at the mask’s clasp, the cloak material and the passage seal separately.",
          "A teacher who matches two clues might still fail the third. Compare all three."
        ],
        "reference": {
          "headers": [
            "Teacher",
            "Clasp",
            "Feather",
            "Seal"
          ],
          "rows": [
            [
              "Quill",
              "Crescent",
              "Gold",
              "Silver"
            ],
            [
              "Moss",
              "Crescent",
              "Leaf",
              "Silver"
            ],
            [
              "Ember",
              "Sun",
              "Gold",
              "Silver"
            ],
            [
              "Mist",
              "Crescent",
              "Gold",
              "Bronze"
            ]
          ]
        },
        "requiredEvidence": [
          "mask",
          "feather",
          "passage"
        ],
        "inspectInline": true
      },
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "thirteenth",
      "title": "The thirteenth spell",
      "story": "The headmaster opens the forbidden spellbook. Six magical lanterns rise into the air.\n\n“You have restored all twelve spells. But there is one more — Togetherlight! It can only be cast when all six wands work together.”\n\nYou and your friends raise your wands.",
      "after": "Six streams of magic burst from your wands and join together in a dazzling rainbow!",
      "rewardTail": "A wave of colorful magic sweeps through Moonstone Academy.\n\nProfessor Quill apologizes and helps repair the classrooms. Everything is finally restored!",
      "puzzle": {
        "type": "linked-switches",
        "prompt": "Light all six spell lanterns. Each switch toggles its linked lights: on becomes off, and off becomes on. Use the connections to plan your moves.",
        "activityHints": [
          "Look for a lantern that only one switch can change.",
          "A switch can turn some lights on while turning others off. Track the effects together."
        ],
        "fixed": true,
        "initial": [
          false,
          true,
          false,
          true,
          false,
          false
        ],
        "target": [
          true,
          true,
          true,
          true,
          true,
          true
        ],
        "switches": [
          {
            "id": "A",
            "affects": [
              0,
              1,
              2
            ]
          },
          {
            "id": "B",
            "affects": [
              1,
              3
            ]
          },
          {
            "id": "C",
            "affects": [
              2,
              4
            ]
          },
          {
            "id": "D",
            "affects": [
              3,
              4,
              5
            ]
          },
          {
            "id": "E",
            "affects": [
              0,
              4
            ]
          }
        ],
        "closedText": "The Togetherlight spell is waiting.",
        "openText": "All six lanterns shine! Togetherlight is awake!"
      },
      "generator": {
        "fixed": true,
        "variants": [
          {
            "type": "linked-switches",
            "prompt": "Light all six spell lanterns. Each switch toggles its linked lights: on becomes off, and off becomes on. Use the connections to plan your moves.",
            "activityHints": [
              "Look for a lantern that only one switch can change.",
              "A switch can turn some lights on while turning others off. Track the effects together."
            ],
            "fixed": true,
            "initial": [
              false,
              false,
              false,
              false,
              true,
              true
            ],
            "target": [
              true,
              true,
              true,
              true,
              true,
              true
            ],
            "switches": [
              {
                "id": "A",
                "affects": [
                  0,
                  1,
                  2
                ]
              },
              {
                "id": "B",
                "affects": [
                  1,
                  3
                ]
              },
              {
                "id": "C",
                "affects": [
                  2,
                  4
                ]
              },
              {
                "id": "D",
                "affects": [
                  3,
                  4,
                  5
                ]
              },
              {
                "id": "E",
                "affects": [
                  0,
                  4
                ]
              }
            ],
            "closedText": "The Togetherlight spell is waiting.",
            "openText": "All six lanterns shine! Togetherlight is awake!"
          },
          {
            "type": "linked-switches",
            "prompt": "Light all six spell lanterns. Each switch toggles its linked lights: on becomes off, and off becomes on. Use the connections to plan your moves.",
            "activityHints": [
              "Look for a lantern that only one switch can change.",
              "A switch can turn some lights on while turning others off. Track the effects together."
            ],
            "fixed": true,
            "initial": [
              false,
              false,
              true,
              false,
              true,
              false
            ],
            "target": [
              true,
              true,
              true,
              true,
              true,
              true
            ],
            "switches": [
              {
                "id": "A",
                "affects": [
                  0,
                  1,
                  2
                ]
              },
              {
                "id": "B",
                "affects": [
                  1,
                  3
                ]
              },
              {
                "id": "C",
                "affects": [
                  2,
                  4
                ]
              },
              {
                "id": "D",
                "affects": [
                  3,
                  4,
                  5
                ]
              },
              {
                "id": "E",
                "affects": [
                  0,
                  4
                ]
              }
            ],
            "closedText": "The Togetherlight spell is waiting.",
            "openText": "All six lanterns shine! Togetherlight is awake!"
          },
          {
            "type": "linked-switches",
            "prompt": "Light all six spell lanterns. Each switch toggles its linked lights: on becomes off, and off becomes on. Use the connections to plan your moves.",
            "activityHints": [
              "Look for a lantern that only one switch can change.",
              "A switch can turn some lights on while turning others off. Track the effects together."
            ],
            "fixed": true,
            "initial": [
              false,
              true,
              false,
              false,
              false,
              false
            ],
            "target": [
              true,
              true,
              true,
              true,
              true,
              true
            ],
            "switches": [
              {
                "id": "A",
                "affects": [
                  0,
                  1,
                  2
                ]
              },
              {
                "id": "B",
                "affects": [
                  1,
                  3
                ]
              },
              {
                "id": "C",
                "affects": [
                  2,
                  4
                ]
              },
              {
                "id": "D",
                "affects": [
                  3,
                  4,
                  5
                ]
              },
              {
                "id": "E",
                "affects": [
                  0,
                  4
                ]
              }
            ],
            "closedText": "The Togetherlight spell is waiting.",
            "openText": "All six lanterns shine! Togetherlight is awake!"
          }
        ]
      }
    },
    {
      "id": "together",
      "title": "The runaway hat",
      "story": "It's almost time for graduation! Professor Pickles tries a celebration spell, but his hat suddenly grows legs and runs away.\n\n“Come back! You haven't graduated yet!”\n\nRepair the magical wall to find the missing hat.",
      "after": "Professor Pickles flies over the wall and discovers his hat wearing two tiny shoes.\n\nSomehow, it has enrolled itself at Moonstone Academy!\n\n“Fine,” sighs Professor Pickles. “You can graduate too.”",
      "puzzle": {
        "type": "reasoning",
        "roomID": "runaway-hat-blocks"
      },
      "generator": {
        "fixed": true
      },
      "hints": [
        "Look at the front photo and compare the marked stacks.",
        "The tallest stack along each line determines the photo.",
        "Count all cubes in the repaired wall, including hidden ones."
      ],
      "stateVersion": 3
    }
  ]
};
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
