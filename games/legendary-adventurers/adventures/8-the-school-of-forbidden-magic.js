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
  "milestoneSummary": "academy",
  "ending": "All thirty students are safe, twelve spells are restored, and the headmaster is back. The forbidden thirteenth spell becomes a promise: magic works best when it is shared. At graduation, you become the Legendary Magicians of Moonstone Academy.\n\nProfessor Pickles gets a diploma. His hat gets one too — in Running Away! “At least SOMEBODY finished their homework,” sighs Pickles. The hat bows, puts on its tiny shoes and runs off again!",
  "scenes": [
    {
      "id": "wand",
      "title": "Welcome to Moonstone Academy",
      "story": "Once every hundred years, Moonstone Academy appears. Tonight its headmaster has vanished, twelve spells have been stolen, and thirty students have been transformed. Four forbidden classrooms are sealed.\n\nA tiny purple dragon with glasses lands on a magical toothbrush. “Professor Pickles! My homework turned into a frog!” Choose your wand. Every wand can learn all six abilities.",
      "after": "Your chosen wand glows. Pickles points to the garden fountain. “First classroom! Try not to turn me into a pickle.”",
      "puzzle": {
        "type": "choice",
        "prompt": "Choose any wand. Every wand belongs on the team.",
        "activityHints": [
          "Choose the kind of magic you like best.",
          "Any wand can learn the other abilities as you progress."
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
      "story": "Behind the garden fountain, six students float inside flower bubbles. A magic square controls the first classroom’s lock.",
      "after": "The fountain opens. Six students are safe! Forest magic awakens Blooming Blossom and Healing Harmony. Pickles follows a trail of bubbles.",
      "puzzle": {
        "type": "grid",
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
      "story": "Four students are trapped inside giant bubbles. Pickles finds two measuring jugs. The bubble-breaking spell needs exactly four litres.",
      "after": "POP! Four more students are free. Learn Frost, Frozen Fortress and Bubble Breaker. Pickles sneezes a tiny snowflake.",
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
      "story": "The second forbidden classroom is dark. Pickles’ six tails are full of static.\n\nHe casts a repair spell. Connect the two independent circuits to light the lamp and power the crystal.",
      "after": "The circuit lights up! Five students are safe. Learn Thunder, Lightning Strike and Speed of Thunder. Pickles’ hair stands straight up.",
      "puzzle": {
        "type": "rotation",
        "fixed": true,
        "width": 4,
        "height": 5,
        "blocked": [],
        "ports": [
          [
            1,
            2,
            3
          ],
          [
            1,
            2,
            3
          ],
          [
            2,
            3
          ],
          [
            2
          ],
          [
            0,
            1
          ],
          [
            0,
            2,
            3
          ],
          [
            0,
            1
          ],
          [
            0,
            1,
            3
          ],
          [
            1
          ],
          [
            0,
            1,
            3
          ],
          [
            3
          ],
          [
            1,
            2
          ],
          [
            1,
            2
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
            0,
            2,
            3
          ],
          [
            0,
            1,
            3
          ],
          [
            0,
            1,
            3
          ],
          [
            0,
            3
          ],
          [
            0
          ]
        ],
        "initial": [
          1,
          3,
          1,
          3,
          2,
          3,
          3,
          1,
          2,
          2,
          2,
          1,
          3,
          3,
          1,
          2,
          2,
          3,
          1,
          1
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
              "cell": 16,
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
        "prompt": "Rotate the tiles to connect the battery to the lamp and magic power to the crystal. Every opening must connect, and every tile must be used. Keep the two networks separate.",
        "checkLabel": "Check answer",
        "activityHints": [
          "Start with corners, edges, and the fixed input and output positions.",
          "Follow each network from its input to its destination. Check every opening."
        ],
        "networkMessages": {
          "mixed": "The two networks are connected to each other. Keep them separate.",
          "leak": "Some openings are unconnected. Match every open end.",
          "uncovered": "Every tile must belong to a connected network."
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
      "stateVersion": 2
    },
    {
      "id": "owls",
      "title": "Three owls, one truth",
      "story": "The third classroom is hidden behind the library. Three owls guard its key. Pickles spots a golden feather outside the door. “A strange teacher has been here.”",
      "after": "Oliver reveals the key. Six students emerge! Learn Moonlight, Moonlight Revelation and Illusion Breaker. You keep the golden feather as evidence.",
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
      "story": "The fourth forbidden classroom will open only for a team that can cooperate silently. Pickles promises not to turn anyone’s hair into marshmallows.",
      "after": "The crystal door opens. Five students are free. Learn Crystal, Crystal Levitation and Shattering Curse. Twenty-six students are safe. Four are still missing.",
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
      "story": "A golden Phoenix guards the last four students and the last two spells. “You cannot guess your way through,” it says. “Read my clues carefully.”",
      "after": "The Phoenix spreads its wings. Four students are free! Learn Phoenix Flight and Ember Embrace. All thirty students and twelve spells are restored. But where is the headmaster?",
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
      "story": "The golden feather leads you back to the library. A discarded mask and the secret-passage record are waiting. Only a teacher who knows the hidden passages could have trapped the headmaster.",
      "after": "Professor Quill takes off his mask. “I tried to cast the thirteenth spell alone. It went wrong, and I hid the headmaster to conceal my mistake.”\n\nHe opens the secret door. The headmaster is safe. “Help us put this right,” the headmaster says.",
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
      "story": "The headmaster opens the forbidden spellbook. “Togetherlight was never meant for one wizard to keep. All six abilities must share their light.”\n\nSix spell lanterns flicker. Quill helps you reach the switches.",
      "after": "All six lanterns shine together. Togetherlight sweeps through the academy. Quill apologizes to the students and helps repair the classrooms.",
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
      "story": "At graduation, Pickles tries a celebration spell. His hat grows legs and hides behind a magical wall! Repair the two damaged stacks using a front photo of the wall to find the hat.",
      "after": "Pickles flies above the wall. The hat has put on two tiny shoes and enrolled itself in school.",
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
