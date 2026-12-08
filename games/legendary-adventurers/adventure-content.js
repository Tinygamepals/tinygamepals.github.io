(function(root){'use strict';
const campaigns=[
 {
  "id": 1,
  "version": 2,
  "title": "Survival Island",
  "rating": "Explorer",
  "subtitle": "Three crystals. One dragon-sized escape.",
  "icon": "🏝️",
  "color": "#0c8c79",
  "guide": "Mango the monkey",
  "ending": "The crystals shoot three beams of light into the ocean. The island begins to sink!\n\n“Climb aboard!” roars the dragon. Mango jumps onto its tail, still wearing the golden compass like a medal.\n\nYou fly home just as the last palm tree disappears. The three crystals turn into friendship necklaces—one promise that the explorers will meet again.\n\nTHE DRAGON RIDERS!\n\nMango points the compass at the kitchen. “Next expedition: bananas!”",
  "scenes": [
   {
    "id": "chest",
    "title": "Day 1: The mysterious island",
    "story": "CRASH! A storm destroys your ship. You wake on an island that isn’t on any map. Your backpack is empty.\n\nAfter exploring the beach, you find an ancient locked chest. A note on its lid gives three clues.",
    "after": "CLICK! Inside are a golden compass, three bottles of water and an ancient map with a red X at a cave.\n\nA monkey swoops down, snatches the compass and disappears into the jungle. “My shiny banana!”",
    "puzzle": {
     "type": "code",
     "prompt": "Find the three-digit treasure chest code.",
     "answer": "663",
     "factClues": [
      "The first digit is twice the last digit.",
      "The middle digit is three more than the last digit.",
      "All three digits add up to 15."
     ],
     "fixed": true,
     "activityHints": [
      "Start with the last digit. The first and middle digits depend on it.",
      "The first, middle and last digits together are four times the last digit, plus three."
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "code",
       "prompt": "Find the three-digit treasure chest code.",
       "answer": "241",
       "factClues": [
        "The first digit is twice the last digit.",
        "The middle digit is three more than the last digit.",
        "All three digits add up to 7."
       ],
       "fixed": true,
       "activityHints": [
        "Start with the last digit. The first and middle digits depend on it.",
        "The first, middle and last digits together are four times the last digit, plus three."
       ]
      },
      {
       "type": "code",
       "prompt": "Find the three-digit treasure chest code.",
       "answer": "452",
       "factClues": [
        "The first digit is twice the last digit.",
        "The middle digit is three more than the last digit.",
        "All three digits add up to 11."
       ],
       "fixed": true,
       "activityHints": [
        "Start with the last digit. The first and middle digits depend on it.",
        "The first, middle and last digits together are four times the last digit, plus three."
       ]
      },
      {
       "type": "code",
       "prompt": "Find the three-digit treasure chest code.",
       "answer": "874",
       "factClues": [
        "The first digit is twice the last digit.",
        "The middle digit is three more than the last digit.",
        "All three digits add up to 19."
       ],
       "fixed": true,
       "activityHints": [
        "Start with the last digit. The first and middle digits depend on it.",
        "The first, middle and last digits together are four times the last digit, plus three."
       ]
      }
     ]
    },
    "stateVersion": 1
   },
   {
    "id": "shelter",
    "title": "The storm shelter",
    "story": "You follow the monkey’s footprints until thunder rumbles. A storm is coming!\n\nFour possible shelters are marked on an old map. An explorer’s notebook contains important information about tonight’s storm.",
    "after": "Your shelter survives the storm. The monkey creeps inside to stay dry. You share a little water, and he gives back the compass. His name is Mango.\n\nAt sunrise you find a note: “When the sun rises, the island will begin to sink. Find the three crystals before sunset.”\n\nThe compass points toward the red X.",
    "puzzle": {
     "type": "choice",
     "prompt": "Choose the shelter that will keep you safe and dry tonight.",
     "factClues": [
      "Seawater will rise 3 meters above its usual level.",
      "The wind will blow from the west. Rain will blow into west-facing entrances; east-facing entrances are protected.",
      "You need a roof to stay dry."
     ],
     "options": [
      "A",
      "B",
      "C",
      "D"
     ],
     "answers": [
      "D"
     ],
     "choiceCards": [
      {
       "value": "A",
       "label": "A. Beach cave",
       "illustration": "shelter",
       "high": false,
       "roof": true,
       "facing": "east",
       "details": [
        "2 meters above usual sea level",
        "Rock roof",
        "Entrance faces east"
       ]
      },
      {
       "value": "B",
       "label": "B. Mountain cave",
       "illustration": "shelter",
       "high": true,
       "roof": true,
       "facing": "west",
       "details": [
        "5 meters above usual sea level",
        "Rock roof",
        "Entrance faces west"
       ]
      },
      {
       "value": "C",
       "label": "C. Forest clearing",
       "illustration": "shelter",
       "high": true,
       "roof": false,
       "facing": "east",
       "details": [
        "6 meters above usual sea level",
        "No roof",
        "Sheltered from wind"
       ]
      },
      {
       "value": "D",
       "label": "D. Rocky hideout",
       "illustration": "shelter",
       "high": true,
       "roof": true,
       "facing": "east",
       "details": [
        "4 meters above usual sea level",
        "Rock roof",
        "Entrance faces east"
       ]
      }
     ],
     "fixed": true,
     "activityHints": [
      "Check one requirement from the notebook at a time.",
      "Rule out any shelter that floods, has no roof, or faces into the wind."
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "choice",
       "prompt": "Choose the shelter that will keep you safe and dry tonight.",
       "factClues": [
        "Seawater will rise 4 meters above its usual level.",
        "The wind will blow from the east. Rain will blow into east-facing entrances; west-facing entrances are protected.",
        "You need a roof to stay dry."
       ],
       "options": [
        "A",
        "B",
        "C",
        "D"
       ],
       "answers": [
        "B"
       ],
       "choiceCards": [
        {
         "value": "A",
         "label": "A. Cliff ledge",
         "illustration": "shelter",
         "high": true,
         "roof": false,
         "facing": "west",
         "details": [
          "7 meters above usual sea level",
          "No roof",
          "Sheltered from wind"
         ]
        },
        {
         "value": "B",
         "label": "B. Stone hollow",
         "illustration": "shelter",
         "high": true,
         "roof": true,
         "facing": "west",
         "details": [
          "6 meters above usual sea level",
          "Rock roof",
          "Entrance faces west"
         ]
        },
        {
         "value": "C",
         "label": "C. Tide cave",
         "illustration": "shelter",
         "high": false,
         "roof": true,
         "facing": "west",
         "details": [
          "3 meters above usual sea level",
          "Rock roof",
          "Entrance faces west"
         ]
        },
        {
         "value": "D",
         "label": "D. Ridge den",
         "illustration": "shelter",
         "high": true,
         "roof": true,
         "facing": "east",
         "details": [
          "5 meters above usual sea level",
          "Rock roof",
          "Entrance faces east"
         ]
        }
       ],
       "fixed": true,
       "activityHints": [
        "Check one requirement from the notebook at a time.",
        "Rule out any shelter that floods, has no roof, or faces into the wind."
       ]
      },
      {
       "type": "choice",
       "prompt": "Choose the shelter that will keep you safe and dry tonight.",
       "factClues": [
        "Seawater will rise 2 meters above its usual level.",
        "The wind will blow from the west. Rain will blow into west-facing entrances; east-facing entrances are protected.",
        "You need a roof to stay dry."
       ],
       "options": [
        "A",
        "B",
        "C",
        "D"
       ],
       "answers": [
        "C"
       ],
       "choiceCards": [
        {
         "value": "A",
         "label": "A. Driftwood cove",
         "illustration": "shelter",
         "high": false,
         "roof": true,
         "facing": "east",
         "details": [
          "1 meters above usual sea level",
          "Rock roof",
          "Entrance faces east"
         ]
        },
        {
         "value": "B",
         "label": "B. Pine glade",
         "illustration": "shelter",
         "high": true,
         "roof": false,
         "facing": "east",
         "details": [
          "5 meters above usual sea level",
          "No roof",
          "Sheltered from wind"
         ]
        },
        {
         "value": "C",
         "label": "C. Granite nook",
         "illustration": "shelter",
         "high": true,
         "roof": true,
         "facing": "east",
         "details": [
          "4 meters above usual sea level",
          "Rock roof",
          "Entrance faces east"
         ]
        },
        {
         "value": "D",
         "label": "D. Windy cavern",
         "illustration": "shelter",
         "high": true,
         "roof": true,
         "facing": "west",
         "details": [
          "6 meters above usual sea level",
          "Rock roof",
          "Entrance faces west"
         ]
        }
       ],
       "fixed": true,
       "activityHints": [
        "Check one requirement from the notebook at a time.",
        "Rule out any shelter that floods, has no roof, or faces into the wind."
       ]
      },
      {
       "type": "choice",
       "prompt": "Choose the shelter that will keep you safe and dry tonight.",
       "factClues": [
        "Seawater will rise 5 meters above its usual level.",
        "The wind will blow from the east. Rain will blow into east-facing entrances; west-facing entrances are protected.",
        "You need a roof to stay dry."
       ],
       "options": [
        "A",
        "B",
        "C",
        "D"
       ],
       "answers": [
        "A"
       ],
       "choiceCards": [
        {
         "value": "A",
         "label": "A. High alcove",
         "illustration": "shelter",
         "high": true,
         "roof": true,
         "facing": "west",
         "details": [
          "7 meters above usual sea level",
          "Rock roof",
          "Entrance faces west"
         ]
        },
        {
         "value": "B",
         "label": "B. Sea grotto",
         "illustration": "shelter",
         "high": false,
         "roof": true,
         "facing": "west",
         "details": [
          "4 meters above usual sea level",
          "Rock roof",
          "Entrance faces west"
         ]
        },
        {
         "value": "C",
         "label": "C. Sunrise cave",
         "illustration": "shelter",
         "high": true,
         "roof": true,
         "facing": "east",
         "details": [
          "8 meters above usual sea level",
          "Rock roof",
          "Entrance faces east"
         ]
        },
        {
         "value": "D",
         "label": "D. Meadow overlook",
         "illustration": "shelter",
         "high": true,
         "roof": false,
         "facing": "west",
         "details": [
          "9 meters above usual sea level",
          "No roof",
          "Sheltered from wind"
         ]
        }
       ],
       "fixed": true,
       "activityHints": [
        "Check one requirement from the notebook at a time.",
        "Rule out any shelter that floods, has no roof, or faces into the wind."
       ]
      }
     ]
    },
    "stateVersion": 2
   },
   {
    "id": "pattern",
    "title": "The blue crystal",
    "story": "Inside the cave, six glowing stepping-stones lead to a blue crystal: five numbered stones and one blank stone. Far below, you hear water rushing into the cave.\n\n“My tail is not a calculator!” says Mango.",
    "after": "The missing number glows on the last stone. You collect the blue crystal and hurry out of the cave. A trail of fruit symbols leads to an enchanted orchard.",
    "puzzle": {
     "type": "number",
     "prompt": "Find the next number: 2, 6, 12, 20, 30, __.",
     "answer": 42,
     "fixed": true,
     "activityHints": [
      "Find the difference between each pair of neighboring numbers.",
      "The jumps are 4, 6, 8, 10. What should the next jump be?"
     ],
     "steppingStones": [
      2,
      6,
      12,
      20,
      30,
      "?"
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "number",
       "prompt": "Find the next number: 3, 6, 11, 18, 27, __.",
       "answer": 38,
       "fixed": true,
       "activityHints": [
        "Find the difference between each pair of neighboring numbers.",
        "The jumps are 3, 5, 7, 9. What should the next jump be?"
       ],
       "steppingStones": [
        3,
        6,
        11,
        18,
        27,
        "?"
       ]
      },
      {
       "type": "number",
       "prompt": "Find the next number: 1, 6, 13, 22, 33, __.",
       "answer": 46,
       "fixed": true,
       "activityHints": [
        "Find the difference between each pair of neighboring numbers.",
        "The jumps are 5, 7, 9, 11. What should the next jump be?"
       ],
       "steppingStones": [
        1,
        6,
        13,
        22,
        33,
        "?"
       ]
      },
      {
       "type": "number",
       "prompt": "Find the next number: 4, 8, 14, 22, 32, __.",
       "answer": 44,
       "fixed": true,
       "activityHints": [
        "Find the difference between each pair of neighboring numbers.",
        "The jumps are 4, 6, 8, 10. What should the next jump be?"
       ],
       "steppingStones": [
        4,
        8,
        14,
        22,
        32,
        "?"
       ]
      }
     ]
    },
    "stateVersion": 1
   },
   {
    "id": "fruit",
    "title": "The green crystal",
    "story": "In the enchanted orchard, a green crystal is trapped inside a tree trunk. A stone tablet gives a number to each kind of fruit. Mango reaches for the apple. “Is this a snack or a password?”",
    "after": "The tree trunk opens and the green crystal drops into your hands. A shadow passes over the jungle. A dragon lands, holding the final red crystal!\n\nIt asks whether your team knows how to work together.",
    "puzzle": {
     "type": "number",
     "prompt": "Use the fruit values to solve 🍎 + 🍌 × 🍐.",
     "answer": 26,
     "fixed": true,
     "activityHints": [
      "Replace each fruit with its number.",
      "Multiply the banana and pear values before adding the apple."
     ],
     "visualEquation": {
      "legend": [
       {
        "icon": "🍎",
        "label": "Apple = 6"
       },
       {
        "icon": "🍌",
        "label": "Banana = 4"
       },
       {
        "icon": "🍐",
        "label": "Pear = 5"
       }
      ],
      "expression": "🍎 + 🍌 × 🍐 = ?"
     }
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "number",
       "prompt": "Use the fruit values to solve 🍎 + 🍌 × 🍐.",
       "answer": 17,
       "fixed": true,
       "activityHints": [
        "Replace each fruit with its number.",
        "Multiply the banana and pear values before adding the apple."
       ],
       "visualEquation": {
        "legend": [
         {
          "icon": "🍎",
          "label": "Apple = 3"
         },
         {
          "icon": "🍌",
          "label": "Banana = 2"
         },
         {
          "icon": "🍐",
          "label": "Pear = 7"
         }
        ],
        "expression": "🍎 + 🍌 × 🍐 = ?"
       }
      },
      {
       "type": "number",
       "prompt": "Use the fruit values to solve 🍎 + 🍌 × 🍐.",
       "answer": 23,
       "fixed": true,
       "activityHints": [
        "Replace each fruit with its number.",
        "Multiply the banana and pear values before adding the apple."
       ],
       "visualEquation": {
        "legend": [
         {
          "icon": "🍎",
          "label": "Apple = 5"
         },
         {
          "icon": "🍌",
          "label": "Banana = 3"
         },
         {
          "icon": "🍐",
          "label": "Pear = 6"
         }
        ],
        "expression": "🍎 + 🍌 × 🍐 = ?"
       }
      },
      {
       "type": "number",
       "prompt": "Use the fruit values to solve 🍎 + 🍌 × 🍐.",
       "answer": 24,
       "fixed": true,
       "activityHints": [
        "Replace each fruit with its number.",
        "Multiply the banana and pear values before adding the apple."
       ],
       "visualEquation": {
        "legend": [
         {
          "icon": "🍎",
          "label": "Apple = 4"
         },
         {
          "icon": "🍌",
          "label": "Banana = 5"
         },
         {
          "icon": "🍐",
          "label": "Pear = 4"
         }
        ],
        "expression": "🍎 + 🍌 × 🍐 = ?"
       }
      },
      {
       "type": "number",
       "prompt": "Use the fruit values to solve 🍎 + 🍌 × 🍐.",
       "answer": 22,
       "fixed": true,
       "activityHints": [
        "Replace each fruit with its number.",
        "Multiply the banana and pear values before adding the apple."
       ],
       "visualEquation": {
        "legend": [
         {
          "icon": "🍎",
          "label": "Apple = 7"
         },
         {
          "icon": "🍌",
          "label": "Banana = 3"
         },
         {
          "icon": "🍐",
          "label": "Pear = 5"
         }
        ],
        "expression": "🍎 + 🍌 × 🍐 = ?"
       }
      }
     ]
    },
    "stateVersion": 1
   },
   {
    "id": "birthday",
    "title": "The red crystal",
    "story": "The dragon says, “My last crystal belongs to explorers who can help each other without a word.”\n\nMango puts a finger over his mouth, then accidentally puts both hands over his eyes.",
    "after": "The dragon smiles. “Friendship is more powerful than magic.” It gives you the red crystal.\n\nAll three crystals shine. The ground begins to shake, and the dragon lowers its wings.",
    "puzzle": {
     "type": "birthday",
     "prompt": "Choose your birthday month and enter its month number. Then arrange your month and two pretend teammates’ months in calendar order.",
     "friends": [
      {
       "id": "mia",
       "name": "Mia",
       "month": 2
      },
      {
       "id": "leo",
       "name": "Leo",
       "month": 3
      }
     ],
     "fixed": true
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   }
  ],
  "storySequence": true
 },
 {
  "id": 19,
  "title": "The Crooked Fountain",
  "subtitle": "Rescue a wizard’s runaway toothbrush.",
  "icon": "🧩",
  "color": "#497c78",
  "rating": "Explorer",
  "guide": "Professor Pickles",
  "ending": "The rune fountain flows again. Pickles retrieves his toothbrush and crowns your team Keepers of the Crooked Fountain.",
  "scenes": [
   {
    "id": "rune-floor",
    "title": "The Crooked Fountain",
    "story": "Professor Pickles lands beside a fountain whose floor has fallen apart. “My toothbrush cannot swim!” Help him rebuild the path before his floating toothbrush drifts away.",
    "after": "The first puzzle is solved. Your new clue leads to the fountain’s labels.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "rune-floor"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "19:0",
      "guide": "Professor Pickles",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "19:rune-floor",
      "tier": "Explorer",
      "guide": "Professor Pickles"
     }
    }
   },
   {
    "id": "rune-floor-followup-1",
    "title": "Five Magical Statues",
    "story": "Five statues block the fountain’s secret canal. Each stands on the wrong pedestal.\n\n“Even the clouds are getting their feet wet!” grumbles Pickles.",
    "after": "The statues lift their stone feet. A hidden canal opens beneath them, and something bristly splashes inside.",
    "puzzle": {
     "type": "small-assignment",
     "fixed": true,
     "activityVersion": 1,
     "layout": "slots",
     "pieces": [
      {
       "id": "moon",
       "label": "Moon",
       "icon": "🌙"
      },
      {
       "id": "sun",
       "label": "Sun",
       "icon": "☀️"
      },
      {
       "id": "leaf",
       "label": "Leaf",
       "icon": "🍃"
      },
      {
       "id": "star",
       "label": "Star",
       "icon": "⭐"
      },
      {
       "id": "cloud",
       "label": "Cloud",
       "icon": "☁️"
      }
     ],
     "spaces": [
      "1",
      "2",
      "3",
      "4",
      "5"
     ],
     "answer": [
      "sun",
      "moon",
      "star",
      "cloud",
      "leaf"
     ],
     "prompt": "Use all the clues to arrange the pieces.",
     "factClues": [
      "Star is in the middle.",
      "Cloud is exactly two positions to the right of Moon.",
      "Leaf is immediately to the right of Cloud.",
      "Sun is somewhere to the left of Moon."
     ],
     "activityHints": [
      "Start with a clue that fixes an exact place.",
      "Consider the pieces whose positions are linked.",
      "Check every clue against your complete arrangement."
     ],
     "spaceLayout": "row",
     "paletteHeading": "Statues",
     "paletteLabel": "Choose a statue",
     "spacesHeading": "Pedestals, left to right",
     "placementTarget": "a pedestal"
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "rune-floor-followup-2",
    "title": "The toothbrush canal",
    "story": "Guide the floating toothbrush along the clear canal to its owner.",
    "after": "The rune fountain flows again. Pickles retrieves his toothbrush and crowns your team Keepers of the Crooked Fountain.",
    "puzzle": {
     "type": "maze",
     "prompt": "Guide the paw to the gem through the clear squares. Use direction buttons or arrow keys. Walls cannot be crossed.",
     "width": 5,
     "height": 5,
     "start": [
      0,
      0
     ],
     "end": [
      4,
      4
     ],
     "walls": [
      [
       1,
       1
      ],
      [
       2,
       1
      ],
      [
       3,
       1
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
       3,
       3
      ]
     ]
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "19:2",
      "guide": "Professor Pickles",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "19:rune-floor-followup-2",
      "tier": "Explorer",
      "guide": "Professor Pickles"
     }
    }
   }
  ]
 },
 {
  "id": 20,
  "version": 2,
  "storySequence": true,
  "title": "The Ghost Who Crashed the Party",
  "subtitle": "Find the missing invitations, then solve a mysterious party prank.",
  "icon": "👻",
  "color": "#75609d",
  "rating": "Adventurer",
  "guide": "Oliver the ghost",
  "ending": "POOF!\n\nWisp disappears, but his enormous purple glitter scarf stays floating in the air.\n\nNib grabs his stamp and stamps the scarf:\n\nGUEST OF HONOUR’S SCARF.\n\nOliver laughs.\n\n“Next time, let’s make the washing-up disappear!”\n\nThe purple scarf dances across the room all by itself.\n\nTHE MIDNIGHT PARTY MYSTERY IS SOLVED!",
  "scenes": [
   {
    "id": "ghost-mirror",
    "title": "Nobody at the midnight party",
    "story": "Oliver has set out midnight cupcakes, but every chair is empty. “Even the cake is getting lonely!” His birthday invitations have slipped into the Mirror World. Help him find his friends before the candles melt.",
    "after": "The repaired mirror address glows: NIGHT SORTING ROOM. A cat-shaped mailbag darts through the passage. “That bag has my invitations!” Oliver cries. Follow it before it hides.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "ghost-mirror"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "20:0",
      "guide": "Oliver the ghost",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "20:ghost-mirror",
      "tier": "Explorer",
      "guide": "Oliver the ghost"
     }
    }
   },
   {
    "id": "ghost-mirror-followup-1",
    "title": "The runaway mailbag",
    "story": "Oliver’s birthday chairs are still empty. The mirror address led to the Night Sorting Room, where his cat-shaped mailbag has squeezed behind a gem-marked cupboard. Find the missing invitations!",
    "puzzle": {
     "type": "maze",
     "prompt": "Guide the paw marker to the gem cupboard. Walls block the way. Plan a route, then check your destination.",
     "width": 5,
     "height": 5,
     "start": [
      0,
      0
     ],
     "end": [
      4,
      4
     ],
     "walls": [
      [
       1,
       1
      ],
      [
       2,
       1
      ],
      [
       3,
       1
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
       3,
       3
      ]
     ]
    },
    "after": "Behind the cupboard sits Nib, a ghost no bigger than a stamp, hugging the invitations. “If everyone goes to a party, I’ll be alone.” Oliver sits beside him. “Then you’re coming too.”",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "20:1",
      "guide": "Oliver the ghost",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "20:ghost-mirror-followup-1",
      "tier": "Explorer",
      "guide": "Oliver the ghost"
     }
    }
   },
   {
    "id": "ghost-mirror-followup-2",
    "title": "Invitations for everyone",
    "story": "Nib gives back the envelopes. “I can help deliver them!” The mail tubes need the guests in the right order before they will carry the invitations through the mirror.",
    "puzzle": {
     "type": "sequence",
     "fixed": true,
     "prompt": "Tap the guest envelopes in delivery order.",
     "answer": [
      "Bat",
      "Cat",
      "Owl",
      "Frog"
     ],
     "audit": {
      "kind": "order",
      "names": [
       "Bat",
       "Cat",
       "Owl",
       "Frog"
      ],
      "rules": {
       "first": "Bat",
       "pair": [
        "Cat",
        "Owl"
       ],
       "apart": [
        "Bat",
        "Frog"
       ]
      }
     },
     "pilotDelivery": true,
     "presentation": "lineup",
     "factClues": [
      "Bat’s envelope goes first.",
      "Owl’s goes immediately after Cat’s.",
      "Frog’s cannot go next to Bat’s."
     ],
     "lineupItems": [
      {
       "id": "Bat",
       "label": "Bat",
       "icon": "🦇"
      },
      {
       "id": "Cat",
       "label": "Cat",
       "icon": "🐱"
      },
      {
       "id": "Owl",
       "label": "Owl",
       "icon": "🦉"
      },
      {
       "id": "Frog",
       "label": "Frog",
       "icon": "🐸"
      }
     ],
     "slotPrefix": "Tube ",
     "slotLabel": "Mail tube",
     "slotsAria": "Mail tubes in delivery order",
     "paletteAria": "Guest invitations",
     "options": [
      "Bat",
      "Cat",
      "Owl",
      "Frog"
     ]
    },
    "after": "Whoosh! The tubes send the invitations home. Bat brings candles, Cat brings confetti, Owl brings a cake, and Frog brings a ladder—“You never know.” Nib peeks out. “Will they know how to say hello to a little ghost?”",
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "ghost-mirror-followup-3",
    "title": "Nib’s first birthday party",
    "story": "Oliver takes Nib’s tiny hand. “We’ll teach everyone a welcome dance.” The guests gather at the mirror, ready to copy your silliest moves.",
    "puzzle": {
     "type": "reflection",
     "fixed": true,
     "prompt": "Choose a dance, try it, then tap its name to welcome Nib. Sitting is fine too.",
     "options": [
      "Wiggle like haunted jelly.",
      "Float like a sleepy balloon.",
      "Do a tiny robot shuffle."
     ]
    },
    "after": "Bat, Cat, Owl and Frog tumble into the party. Nib stamps his own invitation: GUEST OF HONOUR. Everyone tries the birthday dance. Oliver blows at the candles—but his ghost breath goes straight through them! Nib waves a tiny envelope fan. The candles go out, the cake floats up, and Frog has to eat dessert from the ceiling.\n\nJust as everyone reaches for a cupcake, the doorbell rings.\n\nNobody is there.\n\nThen the chairs start moving!",
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "party-crasher-clues",
    "title": "The Uninvited Guest",
    "story": "WHOOSH!\n\nThe chairs slide across the room. Presents disappear from the table, and someone has taken tiny bites out of the birthday cake.\n\nOliver hears a quiet jingle.\n\n“Is someone else at our party?”\n\nNib helps look for clues.",
    "after": "Wisp peeks out from behind the chairs.\n\n“I was trying to do a party trick!”\n\nHe had been practicing his magic and accidentally shuffled all the seats.\n\nJust then Fox arrives, carrying a late birthday present.\n\nThe other guests stand aside while the four animals help Wisp fix the shuffled chairs.",
    "puzzle": {
     "type": "inspection",
     "fixed": true,
     "displayMode": "single",
     "prompt": "Inspect the clues. Which ghost should Oliver and Nib look for?",
     "objects": [
      {
       "id": "birthday-cake",
       "label": "Birthday cake",
       "icon": "🎂",
       "text": "Tiny bites and purple glitter."
      },
      {
       "id": "chair-seat",
       "label": "Chair seat",
       "icon": "🪑",
       "text": "Purple glitter and a tiny jingle bell."
      },
      {
       "id": "guest-list",
       "label": "Guest list",
       "icon": "📋",
       "text": "Bat, Cat, Owl, Frog and Nib."
      },
      {
       "id": "ghost-picture",
       "label": "Picture of three ghosts",
       "icon": "🖼️",
       "text": "Wisp wears a purple glitter scarf with a bell. Puff wears a purple glitter scarf with buttons. Boo wears a blue scarf with a bell."
      },
      {
       "id": "window",
       "label": "Window",
       "icon": "🪟",
       "text": "Closed, with the moon outside."
      },
      {
       "id": "plate",
       "label": "Plate",
       "icon": "🍽️",
       "text": "Ordinary cupcake crumbs."
      },
      {
       "id": "gift-tag",
       "label": "Gift tag",
       "icon": "🏷️",
       "text": "Blue ribbon."
      },
      {
       "id": "dance-card",
       "label": "Nib’s dance card",
       "icon": "💃",
       "text": "Lists the original welcome dances."
      }
     ],
     "fields": [
      {
       "id": "ghost",
       "kind": "choice",
       "label": "Which ghost should Oliver and Nib look for?",
       "options": [
        {
         "id": "wisp",
         "label": "Wisp",
         "icon": "👻"
        },
        {
         "id": "puff",
         "label": "Puff",
         "icon": "👻"
        },
        {
         "id": "boo",
         "label": "Boo",
         "icon": "👻"
        }
       ]
      }
     ],
     "answer": {
      "ghost": "wisp"
     },
     "hints": [
      "Look for objects or marks left behind in the room.",
      "Which ghost matches both the glitter and the bell?"
     ]
    },
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "ghost-swap",
    "title": "The Disappearing Seats",
    "story": "Wisp remembers every magical seat swap, but he cannot remember where the guests originally sat.\n\n“Maybe I should have practiced with cushions instead.”\n\nHe shows you the final arrangement and the three swaps.",
    "instruction": "Work backward to restore the original seating order.",
    "hints": [
     "Which swap happened last?",
     "Undo the swaps in reverse order.",
     "Repeating a swap between the same two seats reverses it."
    ],
    "after": "The chairs return to their original places.\n\nWisp pulls a tiny bag from behind the stage.\n\n“Here are the missing party props! I was trying to make them magically appear during the puppet show.”\n\nHe was not trying to steal the presents.\n\nUnfortunately, the props’ numbered tickets have become mixed up.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "ghost-swap"
    },
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "ghost-swap-followup-1",
    "title": "The Missing Party Props",
    "story": "Wisp wants to put the props back in order before the puppet show begins.\n\nEach prop has a numbered ticket.\n\nThe tickets will disappear when the magical curtain closes.",
    "after": "The props return to their places.\n\nBehind the last prop is the missing cake plate.\n\nWisp blushes.\n\n“I only tasted a tiny bit of the cake. Well… maybe three tiny bits.”\n\nEveryone laughs.\n\nOliver invites Wisp to perform one final chair trick.",
    "puzzle": {
     "type": "memory",
     "prompt": "Study the six ticket numbers in order. Hide them, then recall them in the same order.",
     "items": [
      "12",
      "24",
      "31",
      "38",
      "42",
      "47"
     ],
     "answer": [
      "12",
      "24",
      "31",
      "38",
      "42",
      "47"
     ]
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "20:6",
      "guide": "Oliver the ghost"
     },
     "solo": {
      "namespace": "20:ghost-swap-followup-1",
      "kind": "number-recall",
      "story": "Wisp wants to put the props back in order before the puppet show begins.\n\nEach prop has a numbered ticket.\n\nThe tickets will disappear when the magical curtain closes.",
      "level": {
       "count": 6,
       "min": 10,
       "max": 49
      }
     },
     "variation": null
    }
   },
   {
    "id": "ghost-swap-followup-2",
    "title": "One Last Chair Trick",
    "story": "“Watch carefully!” says Wisp.\n\nThis time, he explains his entire trick before trying it.\n\nThe guests sit in a row, and Wisp prepares to swap two of the seats several times.\n\nCan you predict who will finish in the selected seat?",
    "after": "Wisp performs the trick perfectly!\n\nEveryone applauds.\n\nThen he bows and tries to make himself disappear.",
    "puzzle": {
     "type": "choice",
     "fixed": true,
     "prompt": "Swap seats 2 and 4 3 times. Who finishes in seat 2?",
     "seatStrip": {
      "seats": [
       {
        "name": "Bat",
        "icon": "🦇"
       },
       {
        "name": "Cat",
        "icon": "🐱"
       },
       {
        "name": "Owl",
        "icon": "🦉"
       },
       {
        "name": "Fox",
        "icon": "🦊"
       }
      ],
      "afterSeats": [
       {
        "name": "Bat",
        "icon": "🦇"
       },
       {
        "name": "Fox",
        "icon": "🦊"
       },
       {
        "name": "Owl",
        "icon": "🦉"
       },
       {
        "name": "Cat",
        "icon": "🐱"
       }
      ],
      "swapPair": [
       2,
       4
      ],
      "times": 3,
      "querySeat": 2
     },
     "options": [
      "Fox",
      "Owl",
      "Cat",
      "Bat"
     ],
     "answers": [
      "Fox"
     ],
     "audit": {
      "kind": "swaps",
      "items": [
       "Bat",
       "Cat",
       "Owl",
       "Fox"
      ],
      "pair": [
       1,
       3
      ],
      "times": 3,
      "seat": 1
     },
     "activityHints": [
      "What happens after one swap?",
      "What happens when you swap the same two seats again?"
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "choice",
       "fixed": true,
       "prompt": "Swap seats 2 and 4 4 times. Who finishes in seat 4?",
       "seatStrip": {
        "seats": [
         {
          "name": "Bat",
          "icon": "🦇"
         },
         {
          "name": "Cat",
          "icon": "🐱"
         },
         {
          "name": "Owl",
          "icon": "🦉"
         },
         {
          "name": "Fox",
          "icon": "🦊"
         }
        ],
        "afterSeats": [
         {
          "name": "Bat",
          "icon": "🦇"
         },
         {
          "name": "Cat",
          "icon": "🐱"
         },
         {
          "name": "Owl",
          "icon": "🦉"
         },
         {
          "name": "Fox",
          "icon": "🦊"
         }
        ],
        "swapPair": [
         2,
         4
        ],
        "times": 4,
        "querySeat": 4
       },
       "options": [
        "Fox",
        "Owl",
        "Cat",
        "Bat"
       ],
       "answers": [
        "Fox"
       ],
       "audit": {
        "kind": "swaps",
        "items": [
         "Bat",
         "Cat",
         "Owl",
         "Fox"
        ],
        "pair": [
         1,
         3
        ],
        "times": 4,
        "seat": 3
       },
       "activityHints": [
        "What happens after one swap?",
        "What happens when you swap the same two seats again?"
       ]
      },
      {
       "type": "choice",
       "fixed": true,
       "prompt": "Swap seats 1 and 3 5 times. Who finishes in seat 1?",
       "seatStrip": {
        "seats": [
         {
          "name": "Bat",
          "icon": "🦇"
         },
         {
          "name": "Cat",
          "icon": "🐱"
         },
         {
          "name": "Owl",
          "icon": "🦉"
         },
         {
          "name": "Fox",
          "icon": "🦊"
         }
        ],
        "afterSeats": [
         {
          "name": "Owl",
          "icon": "🦉"
         },
         {
          "name": "Cat",
          "icon": "🐱"
         },
         {
          "name": "Bat",
          "icon": "🦇"
         },
         {
          "name": "Fox",
          "icon": "🦊"
         }
        ],
        "swapPair": [
         1,
         3
        ],
        "times": 5,
        "querySeat": 1
       },
       "options": [
        "Fox",
        "Owl",
        "Cat",
        "Bat"
       ],
       "answers": [
        "Owl"
       ],
       "audit": {
        "kind": "swaps",
        "items": [
         "Bat",
         "Cat",
         "Owl",
         "Fox"
        ],
        "pair": [
         0,
         2
        ],
        "times": 5,
        "seat": 0
       },
       "activityHints": [
        "What happens after one swap?",
        "What happens when you swap the same two seats again?"
       ]
      },
      {
       "type": "choice",
       "fixed": true,
       "prompt": "Swap seats 1 and 3 6 times. Who finishes in seat 3?",
       "seatStrip": {
        "seats": [
         {
          "name": "Bat",
          "icon": "🦇"
         },
         {
          "name": "Cat",
          "icon": "🐱"
         },
         {
          "name": "Owl",
          "icon": "🦉"
         },
         {
          "name": "Fox",
          "icon": "🦊"
         }
        ],
        "afterSeats": [
         {
          "name": "Bat",
          "icon": "🦇"
         },
         {
          "name": "Cat",
          "icon": "🐱"
         },
         {
          "name": "Owl",
          "icon": "🦉"
         },
         {
          "name": "Fox",
          "icon": "🦊"
         }
        ],
        "swapPair": [
         1,
         3
        ],
        "times": 6,
        "querySeat": 3
       },
       "options": [
        "Fox",
        "Owl",
        "Cat",
        "Bat"
       ],
       "answers": [
        "Owl"
       ],
       "audit": {
        "kind": "swaps",
        "items": [
         "Bat",
         "Cat",
         "Owl",
         "Fox"
        ],
        "pair": [
         0,
         2
        ],
        "times": 6,
        "seat": 2
       },
       "activityHints": [
        "What happens after one swap?",
        "What happens when you swap the same two seats again?"
       ]
      },
      {
       "type": "choice",
       "fixed": true,
       "prompt": "Swap seats 1 and 4 7 times. Who finishes in seat 4?",
       "seatStrip": {
        "seats": [
         {
          "name": "Bat",
          "icon": "🦇"
         },
         {
          "name": "Cat",
          "icon": "🐱"
         },
         {
          "name": "Owl",
          "icon": "🦉"
         },
         {
          "name": "Fox",
          "icon": "🦊"
         }
        ],
        "afterSeats": [
         {
          "name": "Fox",
          "icon": "🦊"
         },
         {
          "name": "Cat",
          "icon": "🐱"
         },
         {
          "name": "Owl",
          "icon": "🦉"
         },
         {
          "name": "Bat",
          "icon": "🦇"
         }
        ],
        "swapPair": [
         1,
         4
        ],
        "times": 7,
        "querySeat": 4
       },
       "options": [
        "Fox",
        "Owl",
        "Cat",
        "Bat"
       ],
       "answers": [
        "Bat"
       ],
       "audit": {
        "kind": "swaps",
        "items": [
         "Bat",
         "Cat",
         "Owl",
         "Fox"
        ],
        "pair": [
         0,
         3
        ],
        "times": 7,
        "seat": 3
       },
       "activityHints": [
        "What happens after one swap?",
        "What happens when you swap the same two seats again?"
       ]
      },
      {
       "type": "choice",
       "fixed": true,
       "prompt": "Swap seats 2 and 3 8 times. Who finishes in seat 2?",
       "seatStrip": {
        "seats": [
         {
          "name": "Bat",
          "icon": "🦇"
         },
         {
          "name": "Cat",
          "icon": "🐱"
         },
         {
          "name": "Owl",
          "icon": "🦉"
         },
         {
          "name": "Fox",
          "icon": "🦊"
         }
        ],
        "afterSeats": [
         {
          "name": "Bat",
          "icon": "🦇"
         },
         {
          "name": "Cat",
          "icon": "🐱"
         },
         {
          "name": "Owl",
          "icon": "🦉"
         },
         {
          "name": "Fox",
          "icon": "🦊"
         }
        ],
        "swapPair": [
         2,
         3
        ],
        "times": 8,
        "querySeat": 2
       },
       "options": [
        "Fox",
        "Owl",
        "Cat",
        "Bat"
       ],
       "answers": [
        "Cat"
       ],
       "audit": {
        "kind": "swaps",
        "items": [
         "Bat",
         "Cat",
         "Owl",
         "Fox"
        ],
        "pair": [
         1,
         2
        ],
        "times": 8,
        "seat": 1
       },
       "activityHints": [
        "What happens after one swap?",
        "What happens when you swap the same two seats again?"
       ]
      }
     ]
    }
   }
  ]
 },
 {
  "id": 2,
  "rating": "Adventurer",
  "title": "The Sleepy City Rescue",
  "subtitle": "Can you wake an entire city?",
  "icon": "🧪",
  "color": "#7157ba",
  "guide": "Robot Beta",
  "ending": "Dr Wilson shares the cure. The sleepy “zombies” wake up smiling. Beta awards your team a secret friendship badge.",
  "scenes": [
   {
    "id": "cure",
    "title": "Dr Wilson’s cure",
    "story": "Everyone in town has the sleepy shuffle! Dr Wilson left a recipe, and Beta needs your help.",
    "puzzle": {
     "type": "number",
     "prompt": "Share 24 drops equally among 6 bottles. How many drops in each?",
     "answer": 4
    },
    "after": "The cure sparkles and smells like strawberries.",
    "generator": {
     "base": {
      "kind": "cure",
      "namespace": "2:0",
      "guide": "Robot Beta",
      "instructionSequence": false
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "context": [
       "drops",
       "bottles"
      ],
      "candy": false,
      "namespace": "2:cure",
      "tier": "Adventurer",
      "guide": "Robot Beta"
     }
    }
   },
   {
    "id": "robot",
    "title": "Which robot is Beta?",
    "story": "Only Beta has the medicine. The label says: “My number is even, greater than 4, and less than 8.”",
    "puzzle": {
     "type": "choice",
     "prompt": "Which numbered robot has the medicine?",
     "options": [
      "3",
      "6",
      "9"
     ],
     "answers": [
      "6"
     ]
    },
    "after": "Robot 6 introduces itself: “Beta, at your service!”",
    "generator": {
     "base": {
      "kind": "robot-number",
      "namespace": "2:1",
      "guide": "Robot Beta",
      "instructionSequence": false
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "2:robot",
      "tier": "Adventurer",
      "guide": "Robot Beta"
     }
    }
   },
   {
    "id": "make24",
    "title": "The rescue lock",
    "story": "Beta opens the final medicine cupboard with number cards.",
    "puzzle": {
     "type": "expression",
     "prompt": "Use 2, 3, 4 once each to make 24. Use +, −, ×, ÷, and brackets.",
     "operands": [
      2,
      3,
      4
     ],
     "target": 24,
     "solution": "2*3*4"
    },
    "after": "Dr Wilson is safe and the city begins to wake.",
    "challenge": {
     "type": "expression",
     "prompt": "Expert lock: use 3, 3, 8, 8 once each to make 24. Fractions are allowed.",
     "operands": [
      3,
      3,
      8,
      8
     ],
     "target": 24,
     "solution": "8/(3-8/3)"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "2:2",
      "guide": "Robot Beta",
      "instructionSequence": false
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "2:make24",
      "tier": "Adventurer",
      "guide": "Robot Beta"
     }
    }
   },
   {
    "id": "count",
    "title": "A city in harmony",
    "story": "The cure spreads when everyone takes a turn.",
    "puzzle": {
     "type": "physical",
     "prompt": "Count to 20 as a team without choosing an order first. A restart is fine!",
     "tasks": [
      "Take turns saying numbers. Solo: alternate two character voices.",
      "Reach 20 together."
     ]
    },
    "after": "Every window lights up. The city is awake!",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "2:3",
      "guide": "Robot Beta",
      "instructionSequence": false
     },
     "solo": {
      "namespace": "2:count",
      "kind": "number-memory"
     },
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "2:count",
      "tier": "Adventurer",
      "guide": "Robot Beta"
     }
    }
   }
  ]
 },
 {
  "id": 21,
  "title": "The Volcano Picnic",
  "subtitle": "Find a safe path to the picnic.",
  "icon": "🌋",
  "color": "#a0753c",
  "rating": "Adventurer",
  "guide": "Mango the monkey",
  "ending": "Everyone crosses with energy to spare. The volcano gives one tiny, polite bubble while the team shares its picnic.",
  "scenes": [
   {
    "id": "lava-crossing",
    "title": "The Volcano’s Lost Picnic",
    "story": "Mango the monkey has left a picnic beyond a sleepy volcano. The stepping stones are safe, but some take more energy. Plan the gentlest path so the smallest explorers can come too.",
    "after": "The first puzzle is solved. Your new clue leads to a cooler crossing.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "lava-crossing"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "21:0",
      "guide": "Mango the monkey",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "21:lava-crossing",
      "tier": "Adventurer",
      "guide": "Mango the monkey"
     }
    }
   },
   {
    "id": "lava-crossing-followup-1",
    "title": "A cooler crossing",
    "story": "A second path leads to the picnic blanket. Find a clear route through the sleeping rocks.",
    "after": "That challenge is complete. One more clue is waiting.",
    "puzzle": {
     "type": "maze",
     "prompt": "Guide the paw to the gem through the clear squares. Use direction buttons or arrow keys. Walls cannot be crossed.",
     "width": 5,
     "height": 5,
     "start": [
      0,
      0
     ],
     "end": [
      4,
      4
     ],
     "walls": [
      [
       1,
       1
      ],
      [
       2,
       1
      ],
      [
       3,
       1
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
       3,
       3
      ]
     ]
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "21:1",
      "guide": "Mango the monkey",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "path",
      "namespace": "21:lava-crossing-followup-1",
      "tier": "Adventurer",
      "level": 1
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "21:lava-crossing-followup-1",
      "tier": "Adventurer",
      "guide": "Mango the monkey"
     }
    }
   },
   {
    "id": "lava-crossing-followup-2",
    "title": "The picnic messenger",
    "story": "Point the messenger toward the waiting picnic without taking a step.",
    "after": "Everyone crosses with energy to spare. The volcano gives one tiny, polite bubble while the team shares its picnic.",
    "puzzle": {
     "type": "choice",
     "fixed": true,
     "prompt": "The messenger faces east. It turns left, then left, then left without walking. Which way does it face now?",
     "options": [
      "West",
      "North",
      "South",
      "East"
     ],
     "answers": [
      "South"
     ],
     "audit": {
      "kind": "turns",
      "facing": "East",
      "commands": [
       "L",
       "L",
       "L"
      ]
     }
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "21:2",
      "guide": "Mango the monkey",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "21:lava-crossing-followup-2",
      "tier": "Adventurer",
      "guide": "Mango the monkey"
     }
    }
   }
  ]
 },
 {
  "id": 3,
  "version": 2,
  "title": "Haunted Castle",
  "rating": "Adventurer",
  "subtitle": "Three keys, three stones and a ghostly curse.",
  "icon": "🏰",
  "color": "#8055a5",
  "guide": "Oliver the ghost",
  "ending": "Oliver and his family float out of the castle as the curse breaks. The sorcerer shrinks into a tiny purple frog!\n\nGrandma puts him in the bathtub. “At least someone will use it.”\n\n“Ribbit!”\n\nSECRET ENDING — THE CURSE OF MIDNIGHT IS BROKEN!",
  "scenes": [
   {
    "id": "bronze",
    "title": "The bronze key",
    "story": "It is nine o’clock at night. You enter a haunted castle and the door slams shut. A voice echoes: “Find my four missing keys before midnight, or remain my guests forever!”\n\nFour doors stand before you. You choose the Forbidden Library, where four symbols guard a locked cabinet.",
    "after": "The library opens. The Bronze Key floats into your hand! A staircase appears, then disappears beneath your feet. You tumble gently into a secret underground room.",
    "puzzle": {
     "type": "code",
     "fixed": true,
     "prompt": "Work out the order of the four symbols. Then use their numbers to enter the four-digit library password.",
     "answer": "3972",
     "factClues": [
      "☀️ SUN comes immediately before 🌙 MOON.",
      "⭐ STAR comes before ☀️ SUN.",
      "☁️ CLOUD is last."
     ],
     "activityHints": [
      "Treat SUN and MOON as a pair. CLOUD is already fixed at the end.",
      "Place STAR before the pair, then read the matching numbers."
     ],
     "symbolCards": [
      {
       "symbol": "🌙",
       "name": "Moon",
       "digit": "7"
      },
      {
       "symbol": "⭐",
       "name": "Star",
       "digit": "3"
      },
      {
       "symbol": "☀️",
       "name": "Sun",
       "digit": "9"
      },
      {
       "symbol": "☁️",
       "name": "Cloud",
       "digit": "2"
      }
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "code",
       "fixed": true,
       "prompt": "Work out the order of the four symbols. Then use their numbers to enter the four-digit library password.",
       "answer": "4816",
       "factClues": [
        "☀️ SUN comes immediately before 🌙 MOON.",
        "⭐ STAR comes before ☀️ SUN.",
        "☁️ CLOUD is last."
       ],
       "activityHints": [
        "Treat SUN and MOON as a pair. CLOUD is already fixed at the end.",
        "Place STAR before the pair, then read the matching numbers."
       ],
       "symbolCards": [
        {
         "symbol": "🌙",
         "name": "Moon",
         "digit": "1"
        },
        {
         "symbol": "⭐",
         "name": "Star",
         "digit": "4"
        },
        {
         "symbol": "☀️",
         "name": "Sun",
         "digit": "8"
        },
        {
         "symbol": "☁️",
         "name": "Cloud",
         "digit": "6"
        }
       ]
      },
      {
       "type": "code",
       "fixed": true,
       "prompt": "Work out the order of the four symbols. Then use their numbers to enter the four-digit library password.",
       "answer": "2593",
       "factClues": [
        "☀️ SUN comes immediately before 🌙 MOON.",
        "⭐ STAR comes before ☀️ SUN.",
        "☁️ CLOUD is last."
       ],
       "activityHints": [
        "Treat SUN and MOON as a pair. CLOUD is already fixed at the end.",
        "Place STAR before the pair, then read the matching numbers."
       ],
       "symbolCards": [
        {
         "symbol": "🌙",
         "name": "Moon",
         "digit": "9"
        },
        {
         "symbol": "⭐",
         "name": "Star",
         "digit": "2"
        },
        {
         "symbol": "☀️",
         "name": "Sun",
         "digit": "5"
        },
        {
         "symbol": "☁️",
         "name": "Cloud",
         "digit": "3"
        }
       ]
      },
      {
       "type": "code",
       "fixed": true,
       "prompt": "Work out the order of the four symbols. Then use their numbers to enter the four-digit library password.",
       "answer": "6184",
       "factClues": [
        "☀️ SUN comes immediately before 🌙 MOON.",
        "⭐ STAR comes before ☀️ SUN.",
        "☁️ CLOUD is last."
       ],
       "activityHints": [
        "Treat SUN and MOON as a pair. CLOUD is already fixed at the end.",
        "Place STAR before the pair, then read the matching numbers."
       ],
       "symbolCards": [
        {
         "symbol": "🌙",
         "name": "Moon",
         "digit": "8"
        },
        {
         "symbol": "⭐",
         "name": "Star",
         "digit": "6"
        },
        {
         "symbol": "☀️",
         "name": "Sun",
         "digit": "1"
        },
        {
         "symbol": "☁️",
         "name": "Cloud",
         "digit": "4"
        }
       ]
      },
      {
       "type": "code",
       "fixed": true,
       "prompt": "Work out the order of the four symbols. Then use their numbers to enter the four-digit library password.",
       "answer": "7325",
       "factClues": [
        "☀️ SUN comes immediately before 🌙 MOON.",
        "⭐ STAR comes before ☀️ SUN.",
        "☁️ CLOUD is last."
       ],
       "activityHints": [
        "Treat SUN and MOON as a pair. CLOUD is already fixed at the end.",
        "Place STAR before the pair, then read the matching numbers."
       ],
       "symbolCards": [
        {
         "symbol": "🌙",
         "name": "Moon",
         "digit": "2"
        },
        {
         "symbol": "⭐",
         "name": "Star",
         "digit": "7"
        },
        {
         "symbol": "☀️",
         "name": "Sun",
         "digit": "3"
        },
        {
         "symbol": "☁️",
         "name": "Cloud",
         "digit": "5"
        }
       ]
      }
     ]
    },
    "stateVersion": 1
   },
   {
    "id": "silver",
    "title": "Oliver’s keepsakes",
    "story": "At the bottom of the disappearing staircase, a little ghost named Oliver is trapped in an enchanted cage. He holds the Silver Key.\n\n“Remember my eight treasures and you can open the cage!”",
    "after": "The cage opens! Oliver hands you the Silver Key and does a happy loop. Together you enter a hallway with three golden chests.",
    "puzzle": {
     "type": "memory",
     "prompt": "Study all 8 objects in order. Hide them, then tap the cards in the same order. You can look again anytime.",
     "items": [
      "key",
      "moon",
      "book",
      "bell",
      "leaf",
      "cup",
      "star",
      "hat"
     ],
     "answer": [
      "key",
      "moon",
      "book",
      "bell",
      "leaf",
      "cup",
      "star",
      "hat"
     ],
     "options": [
      "key",
      "moon",
      "book",
      "bell",
      "leaf",
      "cup",
      "star",
      "hat"
     ],
     "fixed": true,
     "activityHints": [
      "Make little groups of three or four objects in your mind.",
      "Picture the objects together in a silly story, then try again."
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "memory",
       "prompt": "Study all 8 objects in order. Hide them, then tap the cards in the same order. You can look again anytime.",
       "items": [
        "bell",
        "moon",
        "key",
        "leaf",
        "cup",
        "book",
        "hat",
        "star"
       ],
       "answer": [
        "bell",
        "moon",
        "key",
        "leaf",
        "cup",
        "book",
        "hat",
        "star"
       ],
       "options": [
        "key",
        "moon",
        "book",
        "bell",
        "leaf",
        "cup",
        "star",
        "hat"
       ],
       "fixed": true,
       "activityHints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ]
      },
      {
       "type": "memory",
       "prompt": "Study all 8 objects in order. Hide them, then tap the cards in the same order. You can look again anytime.",
       "items": [
        "bell",
        "hat",
        "key",
        "star",
        "cup",
        "leaf",
        "book",
        "moon"
       ],
       "answer": [
        "bell",
        "hat",
        "key",
        "star",
        "cup",
        "leaf",
        "book",
        "moon"
       ],
       "options": [
        "key",
        "moon",
        "book",
        "bell",
        "leaf",
        "cup",
        "star",
        "hat"
       ],
       "fixed": true,
       "activityHints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ]
      },
      {
       "type": "memory",
       "prompt": "Study all 8 objects in order. Hide them, then tap the cards in the same order. You can look again anytime.",
       "items": [
        "star",
        "hat",
        "leaf",
        "bell",
        "moon",
        "cup",
        "book",
        "key"
       ],
       "answer": [
        "star",
        "hat",
        "leaf",
        "bell",
        "moon",
        "cup",
        "book",
        "key"
       ],
       "options": [
        "key",
        "moon",
        "book",
        "bell",
        "leaf",
        "cup",
        "star",
        "hat"
       ],
       "fixed": true,
       "activityHints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ]
      },
      {
       "type": "memory",
       "prompt": "Study all 8 objects in order. Hide them, then tap the cards in the same order. You can look again anytime.",
       "items": [
        "book",
        "moon",
        "leaf",
        "star",
        "hat",
        "cup",
        "key",
        "bell"
       ],
       "answer": [
        "book",
        "moon",
        "leaf",
        "star",
        "hat",
        "cup",
        "key",
        "bell"
       ],
       "options": [
        "key",
        "moon",
        "book",
        "bell",
        "leaf",
        "cup",
        "star",
        "hat"
       ],
       "fixed": true,
       "activityHints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ]
      },
      {
       "type": "memory",
       "prompt": "Study all 8 objects in order. Hide them, then tap the cards in the same order. You can look again anytime.",
       "items": [
        "moon",
        "bell",
        "hat",
        "book",
        "key",
        "star",
        "leaf",
        "cup"
       ],
       "answer": [
        "moon",
        "bell",
        "hat",
        "book",
        "key",
        "star",
        "leaf",
        "cup"
       ],
       "options": [
        "key",
        "moon",
        "book",
        "bell",
        "leaf",
        "cup",
        "star",
        "hat"
       ],
       "fixed": true,
       "activityHints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ]
      }
     ]
    },
    "stateVersion": 1
   },
   {
    "id": "gold",
    "title": "The golden chest",
    "story": "One of three chests contains the gold key. A stone sign says exactly ONE of the three chest messages is true. Oliver warns you that the sorcerer loves tricky signs.",
    "after": "Chest A opens. You have the Gold Key!\n\nA mirror at the end of the hall ripples. A mysterious ghost steps out of it.",
    "puzzle": {
     "type": "choice",
     "prompt": "Exactly one chest message is true. Which chest contains the gold key?",
     "options": [
      "Chest A",
      "Chest B",
      "Chest C"
     ],
     "answers": [
      "Chest A"
     ],
     "choiceCards": [
      {
       "value": "Chest A",
       "label": "Chest A",
       "illustration": "chest",
       "quote": "“The key is in B or C.”"
      },
      {
       "value": "Chest B",
       "label": "Chest B",
       "illustration": "chest",
       "quote": "“The key is in A or B.”"
      },
      {
       "value": "Chest C",
       "label": "Chest C",
       "illustration": "chest",
       "quote": "“The key is in C.”"
      }
     ],
     "fixed": true,
     "activityHints": [
      "Imagine the key is in one chest at a time. Count how many messages would be true.",
      "If the key were in Chest B or Chest C, two messages would be true."
     ]
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 1
   },
   {
    "id": "friend",
    "title": "The ghost in the mirror",
    "story": "A mysterious ghost steps out of the mirror. “I will give you the Crystal Key if you leave Oliver behind.”\n\nOliver lowers his head. “You could take the key and leave me here. I would understand.”",
    "after": "“You’re coming with us!” you tell Oliver. The ghost smiles and reveals herself as the sad queen—Oliver’s mother!\n\nShe gives you the Crystal Key. You have all four keys. Together they open the rooms of the wisdom, unity and courage stones.",
    "puzzle": {
     "type": "choice",
     "prompt": "What will your team do?",
     "options": [
      "Leave Oliver behind",
      "Bring Oliver with us"
     ],
     "answers": [
      "Bring Oliver with us"
     ],
     "fixed": true,
     "activityHints": [
      "Remember how Oliver helped you.",
      "Can you complete the quest without leaving anyone behind?"
     ],
     "wrongFeedback": {
      "Leave Oliver behind": "Oliver lowers his eyes quietly. After everything you have been through together, leaving your friend behind doesn’t feel right. You can still choose to bring him with you."
     }
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "wisdom",
    "title": "The wisdom stone",
    "story": "Owls guard a glowing stone. Each owl carries the same number of magical letters. “Please count them,” hoots one. “My glasses are upside down.”",
    "after": "The wisdom stone lights the hallway. You step into a room whose walls are covered in strange shapes.",
    "puzzle": {
     "type": "number",
     "prompt": "Three owls each carry 6 letters. How many letters are there altogether?",
     "answer": 18,
     "fixed": true,
     "activityHints": [
      "Add six letters for each of the three owls.",
      "Try 6 + 6 + 6."
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "number",
       "prompt": "4 owls each carry 5 letters. How many letters are there altogether?",
       "answer": 20,
       "fixed": true,
       "activityHints": [
        "Add the same number of letters for each owl.",
        "Try 4 × 5."
       ]
      },
      {
       "type": "number",
       "prompt": "2 owls each carry 8 letters. How many letters are there altogether?",
       "answer": 16,
       "fixed": true,
       "activityHints": [
        "Add the same number of letters for each owl.",
        "Try 2 × 8."
       ]
      },
      {
       "type": "number",
       "prompt": "3 owls each carry 7 letters. How many letters are there altogether?",
       "answer": 21,
       "fixed": true,
       "activityHints": [
        "Add the same number of letters for each owl.",
        "Try 3 × 7."
       ]
      },
      {
       "type": "number",
       "prompt": "4 owls each carry 6 letters. How many letters are there altogether?",
       "answer": 24,
       "fixed": true,
       "activityHints": [
        "Add the same number of letters for each owl.",
        "Try 4 × 6."
       ]
      }
     ]
    },
    "stateVersion": 1
   },
   {
    "id": "unity",
    "title": "The unity stone",
    "story": "A stone glows when your team works together without speaking. Three shapes appear on the wall. Oliver tries to make a triangle, but his ghostly elbows float through each other.",
    "after": "The unity stone glows brightly. Two stones are yours. A door creaks open to reveal three mysterious passages.",
    "puzzle": {
     "type": "performance",
     "prompt": "Make your team’s silent shape without speaking.",
     "instruction": "Make this shape without speaking, using your hands, body or a drawing. If you’re playing with someone else, work together!",
     "target": {
      "icon": "🔺",
      "label": "Triangle"
     },
     "secret": false,
     "fixed": true,
     "activityHints": [
      "Use your hands, arms or a quick drawing to show the shape without talking.",
      "Simple seated gestures count too."
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "performance",
       "prompt": "Make your team’s silent shape without speaking.",
       "instruction": "Make this shape without speaking, using your hands, body or a drawing. If you’re playing with someone else, work together!",
       "target": {
        "icon": "⭐",
        "label": "Star"
       },
       "secret": false,
       "fixed": true,
       "activityHints": [
        "Use your hands, arms or a quick drawing to show the shape without talking.",
        "Simple seated gestures count too."
       ]
      },
      {
       "type": "performance",
       "prompt": "Make your team’s silent shape without speaking.",
       "instruction": "Make this shape without speaking, using your hands, body or a drawing. If you’re playing with someone else, work together!",
       "target": {
        "icon": "❤️",
        "label": "Heart"
       },
       "secret": false,
       "fixed": true,
       "activityHints": [
        "Use your hands, arms or a quick drawing to show the shape without talking.",
        "Simple seated gestures count too."
       ]
      }
     ]
    },
    "stateVersion": 2
   },
   {
    "id": "courage",
    "title": "The courage stone",
    "story": "A message on the wall says: “To reach the courage stone, pass the clock first, then the bell, without passing the sleeping gargoyle.”\n\nOliver whispers, “That gargoyle snores louder than Grandpa.”",
    "after": "Door C leads to the courage stone. Four keys and three stones shine together. You hear Oliver’s family calling from across the castle moat. A magical platform rises out of the mist.",
    "puzzle": {
     "type": "choice",
     "prompt": "Which door follows every instruction?",
     "options": [
      "Door A",
      "Door B",
      "Door C"
     ],
     "answers": [
      "Door C"
     ],
     "choiceCards": [
      {
       "value": "Door A",
       "label": "Door A",
       "route": [
        {
         "icon": "🕰️",
         "label": "Clock"
        },
        {
         "icon": "🔔",
         "label": "Bell"
        },
        {
         "icon": "🗿",
         "label": "Gargoyle"
        }
       ]
      },
      {
       "value": "Door B",
       "label": "Door B",
       "route": [
        {
         "icon": "🔔",
         "label": "Bell"
        },
        {
         "icon": "🕰️",
         "label": "Clock"
        },
        {
         "icon": "🗼",
         "label": "Tower"
        }
       ]
      },
      {
       "value": "Door C",
       "label": "Door C",
       "route": [
        {
         "icon": "🕰️",
         "label": "Clock"
        },
        {
         "icon": "🔔",
         "label": "Bell"
        },
        {
         "icon": "🗼",
         "label": "Tower"
        }
       ]
      }
     ],
     "fixed": true,
     "activityHints": [
      "Check which routes pass the clock before the bell.",
      "A correct route must also avoid the gargoyle."
     ]
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 1
   },
   {
    "id": "escape-bridge",
    "title": "The escape bridge",
    "story": "Oliver and three family members need to cross on the magical platform.\n\n“Excellent,” says Grandma. “A flying bathmat!”",
    "after": "Everyone reaches the far bank safely. Grandma admires the platform. “Lovely. Does it come with a tap?”\n\nThree portals shimmer at the end of the passage.",
    "puzzle": {
     "type": "crossing",
     "prompt": "Help every passenger reach the opposite bank. Select passengers on the platform’s bank, then send it across.",
     "items": [
      {
       "id": "oliver",
       "label": "Oliver",
       "icon": "👻",
       "weight": 2
      },
      {
       "id": "cousin",
       "label": "Cousin",
       "icon": "👻",
       "weight": 3
      },
      {
       "id": "grandma",
       "label": "Grandma",
       "icon": "👻",
       "weight": 4
      },
      {
       "id": "grandpa",
       "label": "Grandpa",
       "icon": "👻",
       "weight": 5
      }
     ],
     "maxPassengers": 2,
     "maxWeight": 7,
     "allowEmpty": false,
     "actionLabel": "Send platform across",
     "vehicleIcon": "🛸",
     "factClues": [
      "At most two passengers per crossing.",
      "The platform carries at most seven weight points.",
      "At least one passenger must be aboard on every crossing."
     ],
     "activityHints": [
      "Consider which passengers can share a crossing.",
      "Someone may need to bring the platform back.",
      "Try keeping a lighter passenger available to help with return trips."
     ],
     "vehicleKind": "platform",
     "fixed": true
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 1
   },
   {
    "id": "portal",
    "title": "The final portal",
    "story": "Oliver reads the instructions carved into the wall. “Please don't choose the one that turns us into furniture!”\n\nYour four keys and three stones are glowing. One last choice will break the curse.",
    "after": "Portal B swings open. Oliver’s family rushes through, carrying their favorite belongings.\n\n“Grandma! We don't need the bathtub!” cries Oliver.",
    "puzzle": {
     "type": "choice",
     "prompt": "Which portal can free Oliver’s family?",
     "options": [
      "Portal A",
      "Portal B",
      "Portal C"
     ],
     "answers": [
      "Portal B"
     ],
     "illustration": "portals",
     "portals": {
      "Portal A": [
       "Moon",
       "Sun"
      ],
      "Portal B": [
       "Moon",
       "Diamond"
      ],
      "Portal C": [
       "Star",
       "Diamond"
      ]
     },
     "factClues": [
      "The safe portal has a diamond.",
      "The safe portal does not have a star."
     ],
     "fixed": true,
     "activityHints": [
      "Find the portals that match the first clue.",
      "Check those portals against the second clue."
     ]
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 1
   }
  ],
  "storySequence": true
 },
 {
  "id": 22,
  "title": "Beta and the Delivery Disaster",
  "subtitle": "Solve the mystery of the town’s mixed-up packages.",
  "icon": "🤖",
  "color": "#477c9d",
  "rating": "Adventurer",
  "guide": "Beta",
  "ending": "Beta puts on his new hat.\n\nQUACK!\n\nA tiny rubber duck pops out of the top.\n\nThe mayor turns around. “Oh no! Another duck?”\n\n“Don’t worry,” says Beta. “This one’s mine!”",
  "scenes": [
   {
    "id": "delivery-clues",
    "puzzle": {
     "type": "inspection",
     "fixed": true,
     "prompt": "Where should Beta look for more clues?",
     "objects": [
      {
       "id": "boots-box",
       "label": "Baker’s box",
       "icon": "📦",
       "text": "Muddy boots! The box has these two marks.",
       "marks": [
        {
         "label": "Purple star",
         "color": "#7746ab",
         "kind": "star",
         "symbol": "★"
        },
        {
         "label": "Yellow ribbon",
         "color": "#b58710",
         "kind": "ribbon",
         "symbol": "★"
        }
       ]
      },
      {
       "id": "calendar",
       "label": "Calendar",
       "icon": "📅",
       "text": "The mayor’s birthday is Saturday. The duck race is Sunday."
      },
      {
       "id": "cake-box",
       "label": "Doctor’s box",
       "icon": "🎂",
       "text": "A birthday cake, with the same two marks on its box.",
       "marks": [
        {
         "label": "Purple star",
         "color": "#7746ab",
         "kind": "star",
         "symbol": "★"
        },
        {
         "label": "Yellow ribbon",
         "color": "#b58710",
         "kind": "ribbon",
         "symbol": "★"
        }
       ]
      },
      {
       "id": "notebook",
       "label": "Delivery notebook",
       "icon": "📓",
       "text": "Each shed uses its own pair of marks.",
       "records": [
        {
         "label": "Blue shed",
         "marks": [
          {
           "label": "Purple star",
           "color": "#7746ab",
           "kind": "star",
           "symbol": "★"
          },
          {
           "label": "Yellow ribbon",
           "color": "#b58710",
           "kind": "ribbon",
           "symbol": "★"
          }
         ]
        },
        {
         "label": "Red shed",
         "marks": [
          {
           "label": "Purple star",
           "color": "#7746ab",
           "kind": "star",
           "symbol": "★"
          },
          {
           "label": "Blue ribbon",
           "color": "#276ca6",
           "kind": "ribbon",
           "symbol": "★"
          }
         ]
        },
        {
         "label": "Green shed",
         "marks": [
          {
           "label": "Red star",
           "color": "#bc4747",
           "kind": "star",
           "symbol": "★"
          },
          {
           "label": "Yellow ribbon",
           "color": "#b58710",
           "kind": "ribbon",
           "symbol": "★"
          }
         ]
        }
       ]
      },
      {
       "id": "receipt",
       "label": "Shopping receipt",
       "icon": "🧾",
       "text": "Apples, pencils and jam."
      },
      {
       "id": "duck-box",
       "label": "Mayor’s box",
       "icon": "🦆",
       "text": "A squeaky rubber duck! Its box has these marks too.",
       "marks": [
        {
         "label": "Purple star",
         "color": "#7746ab",
         "kind": "star",
         "symbol": "★"
        },
        {
         "label": "Yellow ribbon",
         "color": "#b58710",
         "kind": "ribbon",
         "symbol": "★"
        }
       ]
      }
     ],
     "fields": [
      {
       "id": "shed",
       "label": "Which shed did the mixed-up packages come from?",
       "kind": "choice",
       "options": [
        {
         "id": "red",
         "label": "Red shed",
         "icon": "🏠"
        },
        {
         "id": "green",
         "label": "Green shed",
         "icon": "🏠"
        },
        {
         "id": "blue",
         "label": "Blue shed",
         "icon": "🏠"
        }
       ]
      }
     ],
     "answer": {
      "shed": "blue"
     },
     "hints": [
      "What do the wrong boxes have in common?",
      "Compare both marks with the delivery notebook."
     ],
     "displayMode": "single"
    },
    "title": "The Mixed-Up Packages",
    "story": "“BETA!” shouts the baker. “I ordered strawberries, not muddy boots!”\n\nThe doctor gets a birthday cake. The mayor gets a squeaky rubber duck.\n\nBeta checks his list. “But it says everything was delivered perfectly!”",
    "after": "All three wrong packages came from the blue shed.\n\n“Let’s look inside,” says Beta.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "22:0",
      "guide": "Beta",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "22:delivery-clues",
      "tier": "Adventurer",
      "guide": "Beta"
     }
    }
   },
   {
    "id": "robot-rescue",
    "title": "Beta Can’t Turn Right",
    "story": "Beta’s delivery bag is across a wall at the blue shed.\n\nHis right-turn button squeaks. “Oh dear. Forward and left still work!”",
    "after": "Inside the bag is a note from Pip: “I have the delivery-room key.”\n\n“Pip follows the same route every day,” says Beta. “Let’s find him!”",
    "puzzle": {
     "type": "reasoning",
     "roomID": "robot-rescue"
    },
    "instruction": "",
    "widgetCopy": {
     "robotGoal": "Delivery bag",
     "robotGoalIcon": "🎒",
     "robotInstruction": "Help Beta reach the delivery bag using as few commands as possible. Beta starts facing right and can only move forward or turn left.",
     "turnQuestion": "How many left turns did Beta need?"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "22:0",
      "guide": "Detective Whiskers",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "22:robot-rescue",
      "tier": "Adventurer",
      "guide": "Detective Whiskers"
     }
    }
   },
   {
    "id": "patrol-clock",
    "title": "Catch That Robot!",
    "story": "Pip follows the same route every day. Beta needs to find him!",
    "after": "“Something strange happened during lunch,” says Pip. “I found some paper scraps on the table. Maybe you should look inside the delivery room.”\n\nHe gives Beta the key.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "patrol-clock"
    },
    "instruction": "Pip starts at A. He moves one step at a time along this repeating route.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "35:0",
      "guide": "Professor Pickles",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "35:patrol-clock",
      "tier": "Adventurer",
      "guide": "Professor Pickles"
     }
    },
    "widgetCopy": {
     "cycleQuestion": "Where will Pip be after 23 moves?",
     "stationLabel": ""
    }
   },
   {
    "id": "robot-rescue-followup-1",
    "title": "Lights in the Delivery Room",
    "story": "The delivery room is dark. Pip points to some toy-like light tiles.\n\n“Turn these until the line from the battery reaches the lamp.”",
    "after": "The lights come on. Beta sees returned parcels behind a locked shelf—and a lunch area beside the packing table.",
    "puzzle": {
     "type": "rotation",
     "prompt": "Turn the rune tiles to connect IN on the left to OUT on the right. Every touching edge must connect.",
     "ports": [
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
       2,
       3
      ],
      [
       0,
       2
      ],
      [
       0,
       1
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
      1,
      3,
      2,
      1,
      3,
      1,
      2,
      1
     ],
     "answer": [
      1,
      0,
      0,
      2,
      1,
      2,
      0,
      0,
      1
     ]
    },
    "widgetCopy": {
     "circuitIn": "🔋 Battery",
     "circuitOut": "💡 Lamp",
     "circuitOutOn": "💡 Lamp on",
     "showCircuitEndpoints": true
    },
    "presentationReplacements": [
     [
      "rune tiles",
      "light tiles"
     ],
     [
      "IN on the left",
      "the battery on the left"
     ],
     [
      "OUT on the right",
      "the lamp on the right"
     ]
    ],
    "generator": {
     "base": {
      "kind": "",
      "namespace": "22:1",
      "guide": "Detective Whiskers",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "22:robot-rescue-followup-1",
      "tier": "Adventurer",
      "guide": "Detective Whiskers"
     }
    },
    "instruction": "Tap the tiles to turn them. Make a connected path from the battery to the lamp."
   },
   {
    "id": "robot-rescue-followup-2",
    "title": "The Returned Parcels",
    "story": "Beta finds six returned parcels behind a locked shelf.\n\n“My scanner can read their tracking numbers, but its screen keeps going blank!”\n\nHelp Beta remember the numbers in order so he can unlock the shelf.",
    "after": "The shelf opens. Beta notices an address card with a sticky red stain.\n\n“Another clue!”",
    "puzzle": {
     "type": "memory",
     "prompt": "Study these travel treasures, then hide them and recall their order. Type or tap the items.",
     "items": [
      "bandage",
      "bottle",
      "blanket",
      "brush",
      "badge"
     ],
     "answer": [
      "bandage",
      "bottle",
      "blanket",
      "brush",
      "badge"
     ],
     "memoryBank": [
      "bandage",
      "bottle",
      "blanket",
      "brush",
      "badge",
      "key",
      "moon",
      "bell",
      "leaf",
      "cup",
      "star",
      "hat",
      "shell",
      "apple",
      "frog",
      "cake"
     ]
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "22:2",
      "guide": "Detective Whiskers",
      "instructionSequence": true
     },
     "solo": {
      "namespace": "22:robot-rescue-followup-2",
      "kind": "number-recall",
      "story": "Beta’s delivery scanner shows the package numbers. Remember their order so every package reaches the right stop.",
      "level": {
       "count": 6,
       "min": 1,
       "max": 49,
       "mixed": true
      }
     },
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "22:robot-rescue-followup-2",
      "tier": "Adventurer",
      "guide": "Detective Whiskers"
     }
    }
   },
   {
    "id": "sticky-mystery",
    "puzzle": {
     "type": "inspection",
     "fixed": true,
     "prompt": "Work out both parts of the mystery.",
     "objects": [
      {
       "id": "lunchbox",
       "label": "Jam jar",
       "icon": "🫙",
       "text": "An open jar of strawberry jam has tipped over on the packing table."
      },
      {
       "id": "clock",
       "label": "Weather report",
       "icon": "🌦️",
       "text": "Strong winds and heavy rain around lunchtime."
      },
      {
       "id": "packing-book",
       "label": "Packing notebook",
       "icon": "📓",
       "text": "All five packages were packed correctly this morning."
      },
      {
       "id": "pip-photo",
       "label": "Window",
       "icon": "🪟",
       "text": "The window was closed and locked all day. Everything underneath it is dry."
      },
      {
       "id": "labels",
       "label": "Address cards",
       "icon": "🏷️",
       "text": "The address cards have sticky red stains."
      },
      {
       "id": "delivery-list",
       "label": "Delivery checklist",
       "icon": "📋",
       "text": "Beta delivered every package to the address written on its card."
      },
      {
       "id": "wastebasket",
       "label": "Wastebasket",
       "icon": "🗑️",
       "text": "There is a banana peel and a broken pencil inside."
      },
      {
       "id": "pip-note",
       "label": "Pip’s note",
       "icon": "📝",
       "text": "I took the address cards off to clean the boxes. After cleaning, I put one card back on each box."
      }
     ],
     "fields": [
      {
       "id": "mixup",
       "label": "Why did the packages go to the wrong people?",
       "kind": "choice",
       "options": [
        {
         "id": "packed",
         "label": "The wrong things were packed.",
         "icon": "📦"
        },
        {
         "id": "ignored",
         "label": "Beta delivered them to the wrong addresses.",
         "icon": "🤖"
        },
        {
         "id": "labels",
         "label": "The address cards got mixed up.",
         "icon": "🏷️"
        }
       ]
      },
      {
       "id": "cause",
       "label": "What caused the problem with the address cards?",
       "kind": "choice",
       "options": [
        {
         "id": "wind",
         "label": "The wind blew them away.",
         "icon": "💨"
        },
        {
         "id": "rain",
         "label": "Rain made them wet.",
         "icon": "🌧️"
        },
        {
         "id": "jam",
         "label": "Jam spilled on them.",
         "icon": "🫙"
        }
       ]
      }
     ],
     "answer": {
      "mixup": "labels",
      "cause": "jam"
     },
     "hints": [
      "Have you inspected every object? Read all the clues carefully before deciding what happened.",
      "Read Pip’s note again. What did he do before and after cleaning the boxes?",
      "Compare the weather report, the window, the jam jar and the address cards. Which explanation fits all these clues?"
     ],
     "reveal": [
      {
       "icon": "🫙",
       "text": "Strawberry jam spills onto the address cards."
      },
      {
       "icon": "🏷️",
       "text": "Pip removes the cards to clean the boxes."
      },
      {
       "icon": "🤖",
       "text": "Pip puts the cards back on the wrong boxes."
      }
     ]
    },
    "title": "The Sticky Mystery",
    "story": "Beta looks around the delivery room.\n\n“The packages were supposed to go to the right people. What went wrong?”\n\nHelp Beta investigate!",
    "after": "“Oops!” says Pip. “Next time, I’m eating my lunch somewhere else!”",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "22:5",
      "guide": "Beta",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "22:sticky-mystery",
      "tier": "Adventurer",
      "guide": "Beta"
     }
    }
   },
   {
    "id": "correct-deliveries",
    "puzzle": {
     "type": "small-assignment",
     "fixed": true,
     "layout": "slots",
     "activityVersion": "merger-v1|correct-deliveries",
     "prompt": "Give each customer the package they need.",
     "paletteLabel": "Choose a package",
     "pieces": [
      {
       "id": "boots",
       "label": "Boots",
       "icon": "🥾"
      },
      {
       "id": "cake",
       "label": "Cake",
       "icon": "🎂"
      },
      {
       "id": "strawberries",
       "label": "Strawberries",
       "icon": "🍓"
      },
      {
       "id": "duck",
       "label": "Rubber duck",
       "icon": "🦆"
      },
      {
       "id": "bandages",
       "label": "Bandages",
       "icon": "🩹"
      }
     ],
     "spaces": [
      "Baker",
      "Doctor",
      "Mayor",
      "Gardener",
      "Toy shopkeeper"
     ],
     "answer": [
      "strawberries",
      "bandages",
      "cake",
      "boots",
      "duck"
     ],
     "factClues": [
      "The baker needs fresh fruit for cupcakes.",
      "The doctor treats little cuts.",
      "The mayor needs a birthday dessert to share.",
      "The gardener’s shoes are wet.",
      "The toy shopkeeper needs a squeaky toy."
     ],
     "activityHints": [
      "Read what each customer needs.",
      "Compare a package with the job it could do."
     ],
     "paletteHeading": "Packages",
     "spacesHeading": "Customers",
     "placementTarget": "a customer"
    },
    "title": "Special Delivery",
    "story": "“Now we can put everything right!” says Beta.\n\nMatch each package to the customer who needs it.",
    "after": "All five packages finally reach the right people.\n\nThe grateful toy shopkeeper gives Beta a special yellow hat as a thank-you gift.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "22:6",
      "guide": "Beta",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "22:correct-deliveries",
      "tier": "Adventurer",
      "guide": "Beta"
     }
    }
   }
  ],
  "storySequence": true
 },
 {
  "id": 4,
  "rating": "Explorer",
  "title": "The Lost City of Atlantis",
  "subtitle": "Explore the ruins and rescue the queen.",
  "icon": "🐙",
  "color": "#087fa2",
  "guide": "Coral the octopus",
  "ending": "All five fragments fit! The queen and nine sea creatures are safe, and the sea dragon’s curse dissolves into bubbles.",
  "scenes": [
   {
    "id": "shells",
    "title": "The shell gates",
    "story": "Coral has eight arms but keeps losing count of her shells.",
    "puzzle": {
     "type": "number",
     "prompt": "There are 5 rows of 4 shells. How many shells?",
     "answer": 20
    },
    "after": "The first fragments glow beneath the gates.",
    "generator": {
     "base": {
      "kind": "shells",
      "namespace": "4:0",
      "guide": "Coral the octopus",
      "instructionSequence": false
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "4:shells",
      "tier": "Explorer",
      "guide": "Coral the octopus"
     }
    }
   },
   {
    "id": "rescue",
    "title": "Nine little friends",
    "story": "Nine sea creatures are waiting in three rescue bubbles.",
    "puzzle": {
     "type": "number",
     "prompt": "9 creatures split equally among 3 bubbles. How many in each?",
     "answer": 3
    },
    "after": "All nine creatures reach the queen safely.",
    "generator": {
     "base": {
      "kind": "rescue",
      "namespace": "4:1",
      "guide": "Coral the octopus",
      "instructionSequence": false
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "4:rescue",
      "tier": "Explorer",
      "guide": "Coral the octopus"
     }
    }
   },
   {
    "id": "path",
    "title": "The glowing current",
    "story": "The final current follows five number stones.",
    "puzzle": {
     "type": "number",
     "prompt": "Add the stones: 5 + 9 + 1 + 7 + 3 = ?",
     "answer": 25
    },
    "after": "Five fragments click into place.",
    "generator": {
     "base": {
      "kind": "stone-sum",
      "namespace": "4:2",
      "guide": "Coral the octopus",
      "instructionSequence": false
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "4:path",
      "tier": "Explorer",
      "guide": "Coral the octopus"
     }
    }
   },
   {
    "id": "dragon",
    "title": "The Broken Rescue Rune",
    "story": "A sea dragon is trapped in a magical ribbon. Three broken stones hold the rune that can release it.\n\nCoral lays the fragments beside the ribbon’s number lock.",
    "puzzle": {
     "type": "fragment-assembly",
     "fixed": true,
     "prompt": "Rotate the three stone fragments and rebuild the rune in the frame. What number does it reveal?",
     "columns": 1,
     "rows": 3,
     "pieces": [
      {
       "id": "A",
       "label": "Stone A",
       "pixels": [
        "....##...",
        "...##....",
        "..##....."
       ]
      },
      {
       "id": "B",
       "label": "Stone B",
       "pixels": [
        ".##......",
        ".##......",
        "........."
       ]
      },
      {
       "id": "C",
       "label": "Stone C",
       "pixels": [
        ".#######.",
        "......##.",
        ".....##.."
       ]
      }
     ],
     "initialTurns": {
      "A": 2,
      "B": 0,
      "C": 2
     },
     "targetRows": [
      ".#######.",
      "......##.",
      ".....##..",
      "....##...",
      "...##....",
      "..##.....",
      ".##......",
      ".##......",
      "........."
     ],
     "answer": "7",
     "answerMode": "numeric",
     "answerLabel": "Rune number",
     "colors": {
      "#": "#264e58"
     },
     "activityHints": [
      "Look for marks that continue across two stone edges.",
      "Try matching the long strokes before the short ones.",
      "Look at the whole rebuilt rune rather than one fragment."
     ],
     "tileWidth": 9,
     "tileHeight": 3,
     "allowedTurns": [
      0,
      2
     ]
    },
    "after": "The ribbon unravels. The freed dragon snorts happily—and blows an enormous bubble around itself!\n\nIt carries the city toward sunlight, bubble and all.",
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   }
  ]
 },
 {
  "id": 23,
  "title": "The Secret Under the Rugs",
  "subtitle": "Find the missing key beneath the rugs.",
  "icon": "🗝️",
  "color": "#497c78",
  "rating": "Adventurer",
  "guide": "Professor Pickles",
  "ending": "The key returns to its owner. Whiskers declares the mystery solved and requests a nap on the least mysterious rug.",
  "scenes": [
   {
    "id": "carpet-clues",
    "title": "The Secret Under the Rugs",
    "story": "Detective Whiskers hears a tiny jingle under four overlapping rugs. A hotel guest has lost a key. Work out which rug can lift first without tugging the others.",
    "after": "The first puzzle is solved. Your new clue leads to the lost-property shelf.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "carpet-clues"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "23:0",
      "guide": "Professor Pickles",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "23:carpet-clues",
      "tier": "Adventurer",
      "guide": "Professor Pickles"
     }
    }
   },
   {
    "id": "carpet-clues-followup-1",
    "title": "The lost-property shelf",
    "story": "Study the objects found under the rugs before putting them away.",
    "after": "That challenge is complete. One more clue is waiting.",
    "puzzle": {
     "type": "memory",
     "prompt": "Study these travel treasures, then hide them and recall their order. Type or tap the items.",
     "items": [
      "spoon",
      "ribbon",
      "button",
      "coin",
      "feather"
     ],
     "answer": [
      "spoon",
      "ribbon",
      "button",
      "coin",
      "feather"
     ],
     "memoryBank": [
      "spoon",
      "ribbon",
      "button",
      "coin",
      "feather",
      "key",
      "moon",
      "bell",
      "leaf",
      "cup",
      "star",
      "hat",
      "shell",
      "apple",
      "frog",
      "cake"
     ]
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "23:1",
      "guide": "Professor Pickles",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "layers",
      "args": [
       5,
       false
      ],
      "namespace": "23:carpet-clues-followup-1",
      "tier": "Adventurer",
      "level": 1
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "23:carpet-clues-followup-1",
      "tier": "Adventurer",
      "guide": "Professor Pickles"
     }
    }
   },
   {
    "id": "carpet-clues-followup-2",
    "title": "The hotel’s signposts",
    "story": "Four signposts must line up according to the caretaker’s clues.",
    "after": "The key returns to its owner. Whiskers declares the mystery solved and requests a nap on the least mysterious rug.",
    "puzzle": {
     "type": "sequence",
     "fixed": true,
     "prompt": "Arrange Lobby, Garden, Kitchen, Attic. Lobby is before Garden, but is not first. Attic is immediately after Kitchen. Garden is last. Type or tap the order.",
     "answer": [
      "Kitchen",
      "Attic",
      "Lobby",
      "Garden"
     ],
     "audit": {
      "kind": "order",
      "names": [
       "Lobby",
       "Garden",
       "Kitchen",
       "Attic"
      ],
      "rules": {
       "before": [
        "Lobby",
        "Garden"
       ],
       "pair": [
        "Kitchen",
        "Attic"
       ],
       "notFirst": "Lobby",
       "last": "Garden"
      }
     }
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "23:2",
      "guide": "Professor Pickles",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "dates",
      "namespace": "23:carpet-clues-followup-2",
      "tier": "Adventurer",
      "level": 1
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "23:carpet-clues-followup-2",
      "tier": "Adventurer",
      "guide": "Professor Pickles"
     }
    }
   }
  ]
 },
 {
  "id": 24,
  "title": "The Upside-Down Palace",
  "subtitle": "Find the queen’s missing magic wand.",
  "icon": "🪸",
  "color": "#75609d",
  "rating": "Adventurer",
  "guide": "Coral the octopus",
  "ending": "Everything finally returns to normal.\n\nThe queen sits down for dinner. Tilly’s toy train rolls happily across the floor.\n\n“Where’s my soup?” asks Inspector Clack.\n\nDRIP. DRIP. DRIP.\n\nEveryone looks up.\n\nClack’s hat is still floating on the ceiling — full of soup!",
  "scenes": [
   {
    "id": "sky-castle",
    "title": "A Bed on the Ceiling",
    "story": "The queen’s bed, furniture and breakfast are floating!\n\n“My magic wand is missing,” she cries. “It makes things float and leaves tiny silver stars.”\n\nCoral and Inspector Clack use a block model of the palace to find her bedroom from above.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "sky-castle"
    },
    "after": "The overhead picture leads them to the queen’s bedroom.\n\nClack ducks under a floating bed. “Breakfast in bed has gone too far!”\n\nTiny silver stars sparkle beside small wheel tracks.",
    "instruction": "Photograph the palace model from above. Tap every square where a palace block would appear.",
    "widgetCopy": {
     "modelDescription": "Clack’s block model of the palace on a three-by-three floor plan.",
     "planHeading": "Palace model · numbers show block heights",
     "photoHeading": "Your picture from above"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "24:0",
      "guide": "Coral the octopus",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "24:sky-castle",
      "tier": "Adventurer",
      "guide": "Coral the octopus"
     }
    }
   },
   {
    "id": "portrait-traces",
    "title": "The Trail of Silver Stars",
    "story": "The wand leaves silver stars. By the bed, Coral also spots tiny wheel tracks.\n\n“Follow both clues,” says Clack. “My footprints are much less tidy!”",
    "puzzle": {
     "type": "choice",
     "fixed": true,
     "prompt": "Which trail has both the silver stars and the small wheel tracks?",
     "options": [
      "The shell archway",
      "The dressing room",
      "The snack room"
     ],
     "answers": [
      "The shell archway"
     ],
     "clueTable": {
      "caption": "Trails outside the bedroom",
      "headers": [
       "Trail",
       "Silver stars?",
       "Tracks"
      ],
      "rows": [
       [
        "The shell archway",
        "Yes",
        "Small wheel tracks"
       ],
       [
        "The dressing room",
        "Yes",
        "Slipper prints"
       ],
       [
        "The snack room",
        "No",
        "Small wheel tracks"
       ]
      ]
     }
    },
    "after": "The stars and wheel tracks lead to a shell-shaped archway.\n\nA secret door blocks the way. Beside it, Coral finds a star chart.",
    "hints": [
     "Compare the trails with one clue at a time.",
     "The same trail must match both clues."
    ],
    "generator": {
     "base": {
      "kind": "",
      "namespace": "24:1",
      "guide": "Coral the octopus",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "24:portrait-traces",
      "tier": "Adventurer",
      "guide": "Coral the octopus"
     }
    }
   },
   {
    "id": "star-chart",
    "title": "The Secret Message",
    "story": "The secret door has three word-buttons: SKY, SEA and SUN.\n\n“Someone has hidden the playroom behind a puzzle!” whispers Clack.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "star-chart"
    },
    "after": "The SEA door opens.\n\nInside, Tilly the turtle hides a toy train behind her shell.\n\n“I borrowed the wand to make my train fly,” she says. “Oops. I made the whole palace float!”\n\nShe points to a high shelf. “The wand landed up there!”",
    "instruction": "Use the star chart and coordinates to decode the secret playroom’s door word.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "24:2",
      "guide": "Coral the octopus",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "24:star-chart",
      "tier": "Adventurer",
      "guide": "Coral the octopus"
     }
    }
   },
   {
    "id": "temple-blocks",
    "title": "The Wand on the Shelf",
    "story": "Tilly cannot reach the high shelf.\n\nShe finds a plan for toy-block steps, but one stack is too low. Coral helps her finish the staircase.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "temple-blocks"
    },
    "after": "Tilly climbs the toy steps and reaches the wand.\n\n“Next time, I’ll ask first,” she says.\n\n“Especially before flying the breakfast,” says Clack.",
    "instruction": "",
    "widgetCopy": {
     "repairHeading": "1. Build the ★ stack",
     "repairInstruction": "Turn the models to look from different sides. Add or remove cubes from the ★ stack to match Tilly’s plan.",
     "targetLabel": "Tilly’s plan",
     "currentLabel": "Your toy staircase",
     "countInstruction": "How many cubes are in your finished staircase? Remember to count the hidden cubes too."
    },
    "hints": [
     "Turn both models and compare the ★ stack from different sides.",
     "Count one stack at a time, including cubes hidden behind or underneath other cubes."
    ],
    "generator": {
     "base": {
      "kind": "",
      "namespace": "24:3",
      "guide": "Coral the octopus",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "24:temple-blocks",
      "tier": "Adventurer",
      "guide": "Coral the octopus"
     }
    }
   },
   {
    "id": "palace-safety-order",
    "title": "Back to the Floor!",
    "story": "“My wand can bring things down gently, one group at a time,” says the queen.\n\n“Let’s give everything a safe place to land.”",
    "puzzle": {
     "type": "sequence",
     "fixed": true,
     "prompt": "Tap the cards in a safe order to bring dinner back down.",
     "optionLabels": {
      "Anchor": "Lower the table",
      "Lock": "Sit down for dinner",
      "Lower": "Lower the food",
      "Switch": "Lower the plates"
     },
     "options": [
      "Anchor",
      "Lock",
      "Lower",
      "Switch"
     ],
     "answer": [
      "Anchor",
      "Switch",
      "Lower",
      "Lock"
     ],
     "factClues": [
      "The plates must land on the table.",
      "The food must land on the plates.",
      "Sit down only after the food has landed."
     ]
    },
    "after": "Everything finally returns to normal.\n\nThe queen sits down for dinner. Tilly’s toy train rolls happily across the floor.\n\n“Where’s my soup?” asks Inspector Clack.\n\nDRIP. DRIP. DRIP.\n\nEveryone looks up.\n\nClack’s hat is still floating on the ceiling — full of soup!",
    "hints": [
     "Look for something that needs a safe place to land.",
     "Think about what must already be in place before someone can sit down to eat."
    ],
    "generator": {
     "base": {
      "kind": "",
      "namespace": "24:4",
      "guide": "Coral the octopus",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "24:palace-safety-order",
      "tier": "Adventurer",
      "guide": "Coral the octopus"
     }
    }
   }
  ]
 },
 {
  "id": 5,
  "version": 2,
  "title": "The Candy Kingdom",
  "rating": "Adventurer",
  "subtitle": "Six magical candies. One very lonely king.",
  "icon": "🍭",
  "color": "#be557c",
  "guide": "Peppermint Pip",
  "ending": "The rainbow carries you to Princess Sugar. The last lock melts and she steps free! The twelve cookie villagers rush to the palace to celebrate.\n\nThe Chocolate King laughs again. His crown shines, and the curse breaks completely.\n\nProfessor Sourpants tries one last sour spell. POP! He turns into a grumpy little lemon.\n\n“I'm not sour!” he squeaks. “I'm just VERY disappointed!”\n\nLEGENDARY VICTORY — all six magical candies found, Princess Sugar and all twelve cookie villagers safe.",
  "scenes": [
   {
    "id": "candies",
    "title": "The red Rainbow Candy",
    "story": "You step through a sugar gate into a kingdom of candy trees and chocolate rivers. Peppermint Pip runs up to you.\n\n“Professor Sourpants has cursed the Chocolate King’s crown! Princess Sugar and twelve cookie villagers are missing. Find six Rainbow Candies to reach them.”\n\nA red candy glows inside a castle lock.",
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
     "prompt": "Study all 10 objects in order. Hide them, then tap the cards in the same order. You can look again whenever you need to.",
     "items": [
      "apple",
      "cake",
      "pear",
      "mint",
      "plum",
      "bun",
      "lime",
      "jam",
      "fig",
      "nut"
     ],
     "answer": [
      "apple",
      "cake",
      "pear",
      "mint",
      "plum",
      "bun",
      "lime",
      "jam",
      "fig",
      "nut"
     ],
     "options": [
      "apple",
      "bun",
      "cake",
      "fig",
      "jam",
      "lime",
      "mint",
      "nut",
      "pear",
      "plum"
     ],
     "fixed": true,
     "activityHints": [
      "Make little groups of three or four objects in your mind.",
      "Picture the objects together in a silly story, then try again."
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "memory",
       "prompt": "Study all 10 objects in order. Hide them, then tap the cards in the same order. You can look again whenever you need to.",
       "items": [
        "tea",
        "mint",
        "apple",
        "pear",
        "jam",
        "pie",
        "cake",
        "nut",
        "bun",
        "plum"
       ],
       "answer": [
        "tea",
        "mint",
        "apple",
        "pear",
        "jam",
        "pie",
        "cake",
        "nut",
        "bun",
        "plum"
       ],
       "options": [
        "apple",
        "bun",
        "cake",
        "jam",
        "mint",
        "nut",
        "pear",
        "pie",
        "plum",
        "tea"
       ],
       "fixed": true,
       "activityHints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ]
      },
      {
       "type": "memory",
       "prompt": "Study all 10 objects in order. Hide them, then tap the cards in the same order. You can look again whenever you need to.",
       "items": [
        "jam",
        "nut",
        "apple",
        "lime",
        "mint",
        "pear",
        "pie",
        "tea",
        "plum",
        "bun"
       ],
       "answer": [
        "jam",
        "nut",
        "apple",
        "lime",
        "mint",
        "pear",
        "pie",
        "tea",
        "plum",
        "bun"
       ],
       "options": [
        "apple",
        "bun",
        "jam",
        "lime",
        "mint",
        "nut",
        "pear",
        "pie",
        "plum",
        "tea"
       ],
       "fixed": true,
       "activityHints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ]
      },
      {
       "type": "memory",
       "prompt": "Study all 10 objects in order. Hide them, then tap the cards in the same order. You can look again whenever you need to.",
       "items": [
        "tea",
        "cake",
        "nut",
        "mint",
        "pie",
        "lime",
        "fig",
        "bun",
        "jam",
        "pear"
       ],
       "answer": [
        "tea",
        "cake",
        "nut",
        "mint",
        "pie",
        "lime",
        "fig",
        "bun",
        "jam",
        "pear"
       ],
       "options": [
        "bun",
        "cake",
        "fig",
        "jam",
        "lime",
        "mint",
        "nut",
        "pear",
        "pie",
        "tea"
       ],
       "fixed": true,
       "activityHints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ]
      },
      {
       "type": "memory",
       "prompt": "Study all 10 objects in order. Hide them, then tap the cards in the same order. You can look again whenever you need to.",
       "items": [
        "pie",
        "bun",
        "tea",
        "plum",
        "fig",
        "nut",
        "lime",
        "pear",
        "apple",
        "jam"
       ],
       "answer": [
        "pie",
        "bun",
        "tea",
        "plum",
        "fig",
        "nut",
        "lime",
        "pear",
        "apple",
        "jam"
       ],
       "options": [
        "apple",
        "bun",
        "fig",
        "jam",
        "lime",
        "nut",
        "pear",
        "pie",
        "plum",
        "tea"
       ],
       "fixed": true,
       "activityHints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ]
      },
      {
       "type": "memory",
       "prompt": "Study all 10 objects in order. Hide them, then tap the cards in the same order. You can look again whenever you need to.",
       "items": [
        "pie",
        "jam",
        "mint",
        "tea",
        "pear",
        "lime",
        "cake",
        "plum",
        "apple",
        "nut"
       ],
       "answer": [
        "pie",
        "jam",
        "mint",
        "tea",
        "pear",
        "lime",
        "cake",
        "plum",
        "apple",
        "nut"
       ],
       "options": [
        "apple",
        "cake",
        "jam",
        "lime",
        "mint",
        "nut",
        "pear",
        "pie",
        "plum",
        "tea"
       ],
       "fixed": true,
       "activityHints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ]
      }
     ]
    },
    "stateVersion": 2
   },
   {
    "id": "diary",
    "title": "The mixed-up royal diary",
    "story": "Four loose pages tumble out of the royal diary. “Someone has scrambled the king’s memories!” says Pip.",
    "after": "The pages glow, revealing a yellow lemon drop.\n\n4 of 6 Rainbow Candies found. The diary also reveals that the king’s birthday guests never arrived. A trail of cookie crumbs leads onward.",
    "puzzle": {
     "type": "sequence",
     "presentation": "page-order",
     "prompt": "Tap the diary pages in time order, from earliest to latest.",
     "pages": [
      {
       "id": "cake",
       "text": "The royal baker finished making the birthday cake."
      },
      {
       "id": "invites",
       "text": "Once the cake was ready, the invitations went out."
      },
      {
       "id": "waited",
       "text": "The king waited for guests after the invitations went out."
      },
      {
       "id": "untouched",
       "text": "After waiting all evening, the king put his untouched cake away."
      }
     ],
     "options": [
      "cake",
      "invites",
      "waited",
      "untouched"
     ],
     "answer": [
      "cake",
      "invites",
      "waited",
      "untouched"
     ],
     "fixed": true,
     "activityHints": [
      "Look for what had to happen before the invitations were sent.",
      "The king waited for guests after the invitations went out. What happened after the wait?"
     ]
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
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
      "icon": "❤️",
      "label": "Heart"
     },
     "secret": true,
     "fixed": true,
     "activityHints": [
      "Use quiet movements or expressions without speaking.",
      "Playing alone? Act it out for yourself, then tap Challenge complete!"
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "performance",
       "prompt": "Act out your secret cookie.",
       "instruction": "Act out your secret cookie without speaking. Can your friend guess it? Don’t let your friend peek!",
       "target": {
        "icon": "⭐",
        "label": "Star"
       },
       "secret": true,
       "fixed": true,
       "activityHints": [
        "Use quiet movements or expressions without speaking.",
        "Playing alone? Act it out for yourself, then tap Challenge complete!"
       ]
      },
      {
       "type": "performance",
       "prompt": "Act out your secret cookie.",
       "instruction": "Act out your secret cookie without speaking. Can your friend guess it? Don’t let your friend peek!",
       "target": {
        "icon": "⭕",
        "label": "Circle"
       },
       "secret": true,
       "fixed": true,
       "activityHints": [
        "Use quiet movements or expressions without speaking.",
        "Playing alone? Act it out for yourself, then tap Challenge complete!"
       ]
      },
      {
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
       ]
      },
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
       ]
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
       ]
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
       ]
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
       ]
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
       ]
      }
     ]
    },
    "stateVersion": 2
   },
   {
    "id": "rescue",
    "title": "The twelve missing villagers",
    "story": "Four cookie villagers are trapped in each of three rooms. Pip finds three keys: Star, Heart and Moon. The room doors have been scrambled by Sourpants’ magic. Place each key in the right lock to free everyone.",
    "after": "The three doors spring open, and all twelve cookie villagers hurry out! They give you the last Rainbow Candy: a purple jellybean.\n\n6 of 6 Rainbow Candies found. 12 of 12 villagers safe.\n\nA villager whispers, “Princess Sugar is beyond the rainbow bridge. The king hasn’t smiled since Sourpants spoiled his birthday.”",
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
    "after": "The king blows out the candles and shares the cake with his guests.\n\n“I wish every day could be this happy!”\n\nHe takes a huge bite and accidentally gets frosting on his crown. Everyone bursts out laughing. His crown lights up, and the six candies float into the air.",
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
 },
 {
  "id": 43,
  "rating": "Adventurer",
  "title": "The Gingerbread Army",
  "subtitle": "Stop an army of mischievous cookies before they eat the kingdom.",
  "icon": "🍭",
  "color": "#be557c",
  "guide": "Peppermint Pip",
  "ending": "The gingerbread soldiers suddenly stop marching.\n\nTheir tiny general salutes the Chocolate King.\n\n“Your Majesty, we surrender!”\n\nThe king smiles. “Excellent. Who would like a cookie?”\n\nEvery gingerbread soldier screams and runs away.\n\n“Ordinary cookies!” calls the king. “I meant ordinary cookies!”\n\nThe general peeks out from behind a teapot. “We’ll just have the milk.”",
  "scenes": [
   {
    "id": "candies",
    "title": "The Gingerbread Invasion",
    "story": "An army of gingerbread cookies has escaped from the royal kitchen!\n\n“LEFT CRUMB! RIGHT CRUMB!” shouts their tiny general. The soldiers march toward the palace, stealing sweets along the way.\n\nPip must light six candy lanterns to open a shortcut and catch them.",
    "puzzle": {
     "type": "number",
     "prompt": "There are 18 candies and 6 lanterns. Put the same number in each. How many per lantern?",
     "answer": 3
    },
    "after": "The lanterns light a trail of tiny cookie footprints.\n\nOne soldier marches straight into a lamppost. “Watch where you’re standing!” he tells it.\n\nPip follows the crumbs to three passages.",
    "generator": {
     "base": {
      "kind": "candies",
      "namespace": "5:0",
      "guide": "Peppermint Pip",
      "instructionSequence": false
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "context": [
       "candies",
       "lantern bags"
      ],
      "candy": true,
      "namespace": "5:candies",
      "tier": "Adventurer",
      "guide": "Peppermint Pip"
     }
    }
   },
   {
    "id": "gingerbread-trail",
    "title": "The Sticky Footprints",
    "story": "The gingerbread army has vanished down one of three passages. Pip must find its route to the palace.\n\nPip examines the entrances. “Even a biscuit leaves clues!”",
    "after": "Pip follows the syrupy, star-shaped trail to the royal pantry.\n\nA cookie boot disappears through the door. CLICK! A password lock snaps shut behind it.",
    "generator": {
     "fixed": true
    },
    "puzzle": {
     "type": "inspection",
     "fixed": true,
     "displayMode": "single",
     "prompt": "Which passage did the gingerbread army take?",
     "objects": [
      {
       "id": "floor-sample",
       "label": "Floor sample",
       "icon": "👣",
       "text": "The fresh footprints contain sticky golden syrup."
      },
      {
       "id": "witness-note",
       "label": "Witness note",
       "icon": "📝",
       "text": "A witness saw that the soldiers’ boots had tiny star-shaped soles."
      },
      {
       "id": "royal-pantry",
       "label": "Royal pantry entrance",
       "icon": "🚪",
       "text": "Sticky golden syrup and star-shaped footprints."
      },
      {
       "id": "sugar-shed",
       "label": "Sugar shed entrance",
       "icon": "🏚️",
       "text": "Sticky golden syrup and round footprints."
      },
      {
       "id": "flour-mill",
       "label": "Flour mill entrance",
       "icon": "🌾",
       "text": "Dry flour and star-shaped footprints."
      },
      {
       "id": "kitchen-bell",
       "label": "Kitchen bell",
       "icon": "🔔",
       "text": "The bell rang just before breakfast."
      }
     ],
     "fields": [
      {
       "id": "passage",
       "label": "Choose a passage",
       "kind": "choice",
       "options": [
        {
         "id": "royal-pantry",
         "label": "Royal pantry",
         "icon": "🚪"
        },
        {
         "id": "sugar-shed",
         "label": "Sugar shed",
         "icon": "🏚️"
        },
        {
         "id": "flour-mill",
         "label": "Flour mill",
         "icon": "🌾"
        }
       ]
      }
     ],
     "answer": {
      "passage": "royal-pantry"
     },
     "activityHints": [
      "Have you inspected the objects? Look for clues about the soldiers’ footprints.",
      "Compare what the floor sample and witness note tell you.",
      "An entrance must match both clues, not just one."
     ]
    }
   },
   {
    "id": "memory",
    "title": "The Royal Pantry Password",
    "story": "The pantry door needs a secret three-letter word. Its recipe cards hold the clues.\n\nFrom inside comes a tiny voice: “No grown-ups! Or spoons!”",
    "puzzle": {
     "type": "memory",
     "prompt": "Look at the objects. Say them together, then hide them and recall them in order. You can look again anytime.",
     "items": [
      "apple",
      "cake",
      "pear",
      "mint",
      "plum",
      "bun",
      "lime",
      "jam",
      "fig",
      "nut"
     ],
     "answer": [
      "apple",
      "cake",
      "pear",
      "mint",
      "plum",
      "bun",
      "lime",
      "jam",
      "fig",
      "nut"
     ]
    },
    "after": "Inside, Pip finds a note from the royal baker:\n\n“The cookies stole three magical sweets from the Chocolate King’s crown. The damaged crown is bringing the gingerbread to life! Put the sweets back to stop the enchantment.”\n\nThe army has retreated behind two locked candy vaults. A goblin’s key stall stands outside.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "5:1",
      "guide": "Peppermint Pip",
      "instructionSequence": false
     },
     "solo": {
      "namespace": "5:memory",
      "kind": "pantry"
     },
     "variation": {
      "family": "variety",
      "kind": "word",
      "namespace": "5:memory",
      "tier": "Adventurer",
      "level": 1
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "5:memory",
      "tier": "Adventurer",
      "guide": "Peppermint Pip"
     }
    }
   },
   {
    "id": "goblin-market",
    "title": "The Goblin’s Two Keys",
    "story": "“Two vaults, two keys,” says the goblin. “And absolutely NO paying in crumbs.”\n\nPip opens the expedition’s gem purse. Trade carefully to get both keys.",
    "after": "CLACK! CLACK! Both vaults open.\n\nThe cookies race through a fountain beyond them, leaving it clogged with sticky candy.\n\nA soldier writes WE WERE NEVER HERE in the syrup.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "goblin-market"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "25:0",
      "guide": "Mango the monkey",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "25:goblin-market",
      "tier": "Adventurer",
      "guide": "Mango the monkey"
     }
    }
   },
   {
    "id": "goblin-market-followup-1",
    "title": "The Sticky Candy Fountain",
    "story": "The fountain blocks the way to the royal kitchen. Exactly two litres of water will wash the sticky candy away.\n\nPip finds two unmarked containers. “Let’s clear this without flooding the sweets!”",
    "after": "The measured water washes the fountain clear. Behind it is the entrance to the royal kitchen.\n\nA gingerbread guard stands beside a magical number lock, chewing its instructions.",
    "puzzle": {
     "type": "jug",
     "fixed": true,
     "capacities": [
      4,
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
      "amount": 2
     },
     "prompt": "Container A holds 4 liters, and container B holds 3 liters. Your goal is to get exactly 2 liters in container A.\n\nYou may fill either container, empty it, or pour water from one container into the other. When pouring, continue until one container is empty or the other is full.",
     "activityHints": [
      "Try making a useful leftover.",
      "A full smaller container cannot fill the larger one on its own.",
      "Compare the water left over with the empty space in the other container."
     ]
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "goblin-market-followup-2",
    "title": "The Ridiculous Kitchen Lock",
    "story": "“I thought it was a wafer,” says the guard, spitting out a soggy corner of the instructions.\n\nPip can still read the number cards. Make the lock’s number to enter the kitchen.",
    "after": "The kitchen lock opens! In a mixing bowl, Pip finds the stolen lollipop, gummy bear and chocolate.\n\nOutside, the army is escaping across the rainbow bridge toward the palace. Pip needs to get there first.",
    "puzzle": {
     "type": "expression",
     "fixed": true,
     "prompt": "Use 2, 3, 4 once each to make 18. You may use +, −, ×, ÷ and brackets.",
     "operands": [
      2,
      3,
      4
     ],
     "target": 18,
     "solution": "(2+4)*3"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "25:2",
      "guide": "Mango the monkey",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "25:goblin-market-followup-2",
      "tier": "Adventurer",
      "guide": "Mango the monkey"
     }
    }
   },
   {
    "id": "rainbow",
    "title": "The Rainbow Escape",
    "story": "The rainbow bridge has a magical shortcut. Pip can light it with the right color recipe and leap ahead of the army.\n\nBelow, the general shouts, “One, two, three, BISCUIT!”",
    "puzzle": {
     "type": "sequence",
     "prompt": "Type the six colors in recipe order, separated by spaces or commas.",
     "answer": [
      "Orange",
      "Blue",
      "Green",
      "Red",
      "Yellow",
      "Purple"
     ]
    },
    "after": "The colors blaze, carrying Pip over the marching army and straight to the palace.\n\nThe Chocolate King lifts his damaged crown. Three empty spaces glow.\n\n“My emergency snacks!” he cries. “You found them!”",
    "generator": {
     "base": {
      "kind": "rainbow",
      "namespace": "5:2",
      "guide": "Peppermint Pip",
      "instructionSequence": false
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "rainbow",
      "namespace": "5:rainbow",
      "tier": "Adventurer",
      "level": 1
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "5:rainbow",
      "tier": "Adventurer",
      "guide": "Peppermint Pip"
     }
    }
   },
   {
    "id": "party",
    "title": "The Chocolate King’s Crown",
    "story": "Pip reaches the king just before the cookies.\n\nThe three magical sweets belong in the crown’s empty spaces. Put them back correctly to end the runaway enchantment.",
    "puzzle": {
     "type": "small-assignment",
     "prompt": "Put each sweet in its correct place to break the spell.",
     "pieces": [
      {
       "id": "chocolate",
       "label": "Chocolate",
       "icon": "🍫"
      },
      {
       "id": "lollipop",
       "label": "Lollipop",
       "icon": "🍭"
      },
      {
       "id": "gummy",
       "label": "Gummy bear",
       "icon": "gummy"
      }
     ],
     "spaces": [
      "Top",
      "Left",
      "Right"
     ],
     "answer": [
      "lollipop",
      "gummy",
      "chocolate"
     ],
     "factClues": [
      "The lollipop goes higher than both other sweets.",
      "The chocolate goes to the right of the gummy bear."
     ],
     "activityHints": [
      "Which space is higher than the other two?",
      "Imagine the remaining sweets sitting beside each other. Check which one belongs on the right."
     ],
     "activityVersion": "reflection-a|5:party",
     "fixed": true,
     "placementTarget": "a space in the crown",
     "paletteLabel": "Choose a sweet"
    },
    "after": "The crown shines steadily again. Its magic settles, and every gingerbread soldier stops marching.\n\nTheir tiny general steps forward to speak.",
    "generator": {
     "fixed": true
    }
   }
  ],
  "storySequence": true
 },
 {
  "id": 6,
  "version": 2,
  "rating": "Expert 🔥",
  "title": "The Cursed Carnival",
  "subtitle": "Someone has stolen midnight!",
  "icon": "🎡",
  "color": "#ad6228",
  "guide": "Mr Hops the rabbit",
  "storySequence": true,
  "ending": "Oliver turns the clock. DONG! Midnight finally arrives, and all 24 visitors can go home.\n\nThe seven golden tickets shine as the carnival clock starts moving again. Mr Hops hangs up a sign: TOMORROW’S CARNIVAL — GHOSTS GET IN FREE!\n\nOliver smiles. “Tomorrow might be even better.”\n\nMr Hops tries to ring the bell with his ears. He accidentally rings the popcorn machine instead. Popcorn rains all over the carnival!",
  "scenes": [
   {
    "id": "mirror",
    "title": "The Hall of Mirrors",
    "story": "You arrive at a carnival that never closes. The clock says 11:59, but it has said that for hours! Twenty-four visitors cannot leave.\n\nA talking rabbit in a top hat bounds over. “I’m Mr Hops. Someone stole midnight! Find seven golden tickets and we can open the clock tower.”\n\nThe first ticket is trapped behind a mirror.",
    "after": "The reflection clicks into place. Ticket 1 of 7 appears. A little girl waves from the stopped Ferris wheel.",
    "puzzle": {
     "type": "choice",
     "prompt": "The mirror stands to the right of the arrow card. Which row is its exact reflection?",
     "activityHints": [
      "The arrow nearest the mirror stays nearest the mirror on the other side.",
      "Reverse the order and flip each arrow left to right. Up and down do not change."
     ],
     "fixed": true,
     "options": [
      "A — →  ↑  ←  ↙",
      "B — ←  ↑  →  ↘",
      "C — ↙  ←  ↑  →",
      "D — ↘  →  ↑  ←"
     ],
     "answers": [
      "A — →  ↑  ←  ↙"
     ],
     "mirrorRow": [
      "↘",
      "→",
      "↑",
      "←"
     ],
     "choiceCards": [
      {
       "value": "A — →  ↑  ←  ↙",
       "label": "A",
       "arrows": [
        "→",
        "↑",
        "←",
        "↙"
       ]
      },
      {
       "value": "B — ←  ↑  →  ↘",
       "label": "B",
       "arrows": [
        "←",
        "↑",
        "→",
        "↘"
       ]
      },
      {
       "value": "C — ↙  ←  ↑  →",
       "label": "C",
       "arrows": [
        "↙",
        "←",
        "↑",
        "→"
       ]
      },
      {
       "value": "D — ↘  →  ↑  ←",
       "label": "D",
       "arrows": [
        "↘",
        "→",
        "↑",
        "←"
       ]
      }
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "choice",
       "prompt": "The mirror stands to the right of the arrow card. Which row is its exact reflection?",
       "activityHints": [
        "The arrow nearest the mirror stays nearest the mirror on the other side.",
        "Reverse the order and flip each arrow left to right. Up and down do not change."
       ],
       "fixed": true,
       "options": [
        "A — ←  ↓  ↗  ↑",
        "B — ↑  ↖  ↓  →",
        "C — →  ↓  ↖  ↑",
        "D — ↑  ↗  ↓  ←"
       ],
       "answers": [
        "C — →  ↓  ↖  ↑"
       ],
       "mirrorRow": [
        "↑",
        "↗",
        "↓",
        "←"
       ],
       "choiceCards": [
        {
         "value": "A — ←  ↓  ↗  ↑",
         "label": "A",
         "arrows": [
          "←",
          "↓",
          "↗",
          "↑"
         ]
        },
        {
         "value": "B — ↑  ↖  ↓  →",
         "label": "B",
         "arrows": [
          "↑",
          "↖",
          "↓",
          "→"
         ]
        },
        {
         "value": "C — →  ↓  ↖  ↑",
         "label": "C",
         "arrows": [
          "→",
          "↓",
          "↖",
          "↑"
         ]
        },
        {
         "value": "D — ↑  ↗  ↓  ←",
         "label": "D",
         "arrows": [
          "↑",
          "↗",
          "↓",
          "←"
         ]
        }
       ]
      },
      {
       "type": "choice",
       "prompt": "The mirror stands to the right of the arrow card. Which row is its exact reflection?",
       "activityHints": [
        "The arrow nearest the mirror stays nearest the mirror on the other side.",
        "Reverse the order and flip each arrow left to right. Up and down do not change."
       ],
       "fixed": true,
       "options": [
        "A — →  ↑  ↙  ←",
        "B — ←  ↑  ↘  →",
        "C — →  ↘  ↑  ←",
        "D — ←  ↙  ↑  →"
       ],
       "answers": [
        "B — ←  ↑  ↘  →"
       ],
       "mirrorRow": [
        "←",
        "↙",
        "↑",
        "→"
       ],
       "choiceCards": [
        {
         "value": "A — →  ↑  ↙  ←",
         "label": "A",
         "arrows": [
          "→",
          "↑",
          "↙",
          "←"
         ]
        },
        {
         "value": "B — ←  ↑  ↘  →",
         "label": "B",
         "arrows": [
          "←",
          "↑",
          "↘",
          "→"
         ]
        },
        {
         "value": "C — →  ↘  ↑  ←",
         "label": "C",
         "arrows": [
          "→",
          "↘",
          "↑",
          "←"
         ]
        },
        {
         "value": "D — ←  ↙  ↑  →",
         "label": "D",
         "arrows": [
          "←",
          "↙",
          "↑",
          "→"
         ]
        }
       ]
      }
     ]
    }
   },
   {
    "id": "wheel",
    "title": "The stranded Ferris wheel",
    "story": "Three baskets are stuck in the air. Their counterweights have fallen into a pile. Mr Hops opens a repair note.",
    "after": "The wheel turns slowly and the visitors step down. Ticket 2 of 7 drops into Mr Hops’ hat. “My hat is an excellent filing cabinet!”",
    "puzzle": {
     "type": "small-assignment",
     "prompt": "Put the correct weight in each Ferris wheel basket.",
     "activityHints": [
      "Start with the two baskets whose weights are related by doubling.",
      "Check the differences between the weights after placing all three."
     ],
     "fixed": true,
     "pieces": [
      {
       "id": "3",
       "label": "3 kg",
       "icon": "weight"
      },
      {
       "id": "6",
       "label": "6 kg",
       "icon": "weight"
      },
      {
       "id": "9",
       "label": "9 kg",
       "icon": "weight"
      }
     ],
     "spaces": [
      "Basket A",
      "Basket B",
      "Basket C"
     ],
     "answer": [
      "6",
      "9",
      "3"
     ],
     "factClues": [
      "Basket B is 3 kg heavier than basket A.",
      "Basket A is twice as heavy as basket C."
     ],
     "layout": "slots",
     "spaceLayout": "row",
     "paletteHeading": "Weights",
     "paletteLabel": "Choose a weight",
     "spacesHeading": "Baskets",
     "placementTarget": "a basket",
     "activityVersion": "batch2-wheel-v1",
     "spaceGraphic": "basket"
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "small-assignment",
       "prompt": "Put the correct weight in each Ferris wheel basket.",
       "activityHints": [
        "Start with the two baskets whose weights are related by doubling.",
        "Check the differences between the weights after placing all three."
       ],
       "fixed": true,
       "pieces": [
        {
         "id": "2",
         "label": "2 kg",
         "icon": "weight"
        },
        {
         "id": "4",
         "label": "4 kg",
         "icon": "weight"
        },
        {
         "id": "7",
         "label": "7 kg",
         "icon": "weight"
        }
       ],
       "spaces": [
        "Basket A",
        "Basket B",
        "Basket C"
       ],
       "answer": [
        "4",
        "7",
        "2"
       ],
       "factClues": [
        "Basket B is 3 kg heavier than basket A.",
        "Basket A is twice as heavy as basket C."
       ],
       "layout": "slots",
       "spaceLayout": "row",
       "paletteHeading": "Weights",
       "paletteLabel": "Choose a weight",
       "spacesHeading": "Baskets",
       "placementTarget": "a basket",
       "activityVersion": "batch2-wheel-v1",
       "spaceGraphic": "basket"
      },
      {
       "type": "small-assignment",
       "prompt": "Put the correct weight in each Ferris wheel basket.",
       "activityHints": [
        "Start with the two baskets whose weights are related by doubling.",
        "Check the differences between the weights after placing all three."
       ],
       "fixed": true,
       "pieces": [
        {
         "id": "4",
         "label": "4 kg",
         "icon": "weight"
        },
        {
         "id": "8",
         "label": "8 kg",
         "icon": "weight"
        },
        {
         "id": "11",
         "label": "11 kg",
         "icon": "weight"
        }
       ],
       "spaces": [
        "Basket A",
        "Basket B",
        "Basket C"
       ],
       "answer": [
        "8",
        "11",
        "4"
       ],
       "factClues": [
        "Basket B is 3 kg heavier than basket A.",
        "Basket A is twice as heavy as basket C."
       ],
       "layout": "slots",
       "spaceLayout": "row",
       "paletteHeading": "Weights",
       "paletteLabel": "Choose a weight",
       "spacesHeading": "Baskets",
       "placementTarget": "a basket",
       "activityVersion": "batch2-wheel-v1",
       "spaceGraphic": "basket"
      }
     ]
    }
   },
   {
    "id": "performance",
    "title": "The stage that forgot how to laugh",
    "story": "A curtain blocks the next path. A sign reads: THIS STAGE OPENS ONLY FOR A VERY SILLY SHOW. The audience has been waiting all evening.",
    "after": "The curtain shakes with laughter. Ticket 3 of 7 tumbles from the stage. A tiny stagehand whispers, “The ringmaster hasn’t smiled all night.”",
    "puzzle": {
     "type": "performance",
     "prompt": "Act out your secret carnival character.",
     "instruction": "Act out your secret character using simple seated or standing gestures. Can a friend guess who you are? Playing alone counts too!",
     "target": {
      "icon": "🤡",
      "label": "Clown",
      "detail": "A clown juggling imaginary balls."
     },
     "secret": true,
     "fixed": true,
     "activityHints": [
      "Simple seated or standing gestures work great—no actual acrobatics needed.",
      "When you finish your performance, tap Challenge complete!"
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "performance",
       "prompt": "Act out your secret carnival character.",
       "instruction": "Act out your secret character using simple seated or standing gestures. Can a friend guess who you are? Playing alone counts too!",
       "target": {
        "icon": "🦁",
        "label": "Lion",
        "detail": "A lion giving a mighty roar."
       },
       "secret": true,
       "fixed": true,
       "activityHints": [
        "Simple seated or standing gestures work great—no actual acrobatics needed.",
        "When you finish your performance, tap Challenge complete!"
       ]
      },
      {
       "type": "performance",
       "prompt": "Act out your secret carnival character.",
       "instruction": "Act out your secret character using simple seated or standing gestures. Can a friend guess who you are? Playing alone counts too!",
       "target": {
        "icon": "🏋️",
        "label": "Strongman",
        "detail": "A strongman lifting a heavy weight."
       },
       "secret": true,
       "fixed": true,
       "activityHints": [
        "Simple seated or standing gestures work great—no actual acrobatics needed.",
        "When you finish your performance, tap Challenge complete!"
       ]
      },
      {
       "type": "performance",
       "prompt": "Act out your secret carnival character.",
       "instruction": "Act out your secret character using simple seated or standing gestures. Can a friend guess who you are? Playing alone counts too!",
       "target": {
        "icon": "🎩",
        "label": "Magician",
        "detail": "A magician pulling something from a hat."
       },
       "secret": true,
       "fixed": true,
       "activityHints": [
        "Simple seated or standing gestures work great—no actual acrobatics needed.",
        "When you finish your performance, tap Challenge complete!"
       ]
      },
      {
       "type": "performance",
       "prompt": "Act out your secret carnival character.",
       "instruction": "Act out your secret character using simple seated or standing gestures. Can a friend guess who you are? Playing alone counts too!",
       "target": {
        "icon": "🤖",
        "label": "Robot",
        "detail": "A robot doing a funny dance."
       },
       "secret": true,
       "fixed": true,
       "activityHints": [
        "Simple seated or standing gestures work great—no actual acrobatics needed.",
        "When you finish your performance, tap Challenge complete!"
       ]
      },
      {
       "type": "performance",
       "prompt": "Act out your secret carnival character.",
       "instruction": "Act out your secret character using simple seated or standing gestures. Can a friend guess who you are? Playing alone counts too!",
       "target": {
        "icon": "🎪",
        "label": "Circus acrobat",
        "detail": "A circus acrobat pretending to balance."
       },
       "secret": true,
       "fixed": true,
       "activityHints": [
        "Simple seated or standing gestures work great—no actual acrobatics needed.",
        "When you finish your performance, tap Challenge complete!"
       ]
      }
     ]
    },
    "stateVersion": 2
   },
   {
    "id": "coaster",
    "title": "The twisted roller coaster",
    "story": "The roller-coaster rails have twisted into a jumble. A carriage waits at the entrance. No one can ride until the rails connect.",
    "after": "The empty carriage rolls through the repaired track and delivers Ticket 4 of 7. Under its seat is a scrap of a diary.",
    "puzzle": {
     "type": "rotation",
     "prompt": "Rotate the track tiles so the carriage can travel from START at tile 1 to FINISH at tile 9. Both ends of each connected rail must meet.",
     "activityHints": [
      "Start at the entrance and follow the rail one tile at a time.",
      "A corner changes direction; a straight rail continues in the same direction."
     ],
     "fixed": true,
     "ports": [
      [
       3,
       1
      ],
      [
       3,
       1
      ],
      [
       3,
       2
      ],
      [
       0,
       2
      ],
      [
       1,
       3
      ],
      [
       0,
       2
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
       1
      ]
     ],
     "initial": [
      1,
      2,
      1,
      0,
      1,
      2,
      3,
      0,
      1
     ],
     "trackStyle": "coaster",
     "endpoints": {
      "startLabel": "START",
      "startAria": "Roller coaster START entrance, left of tile 1",
      "endLabel": "FINISH",
      "endAria": "Roller coaster FINISH exit, right of tile 9",
      "endOnAria": "Roller coaster FINISH connected, right of tile 9",
      "hideCaption": true
     }
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "rotation",
       "prompt": "Rotate the track tiles so the carriage can travel from START at tile 1 to FINISH at tile 9. Both ends of each connected rail must meet.",
       "activityHints": [
        "Start at the entrance and follow the rail one tile at a time.",
        "A corner changes direction; a straight rail continues in the same direction."
       ],
       "fixed": true,
       "ports": [
        [
         3,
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
         0,
         1
        ],
        [
         3,
         2
        ],
        [
         0,
         1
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
         3,
         1
        ]
       ],
       "initial": [
        2,
        1,
        0,
        3,
        1,
        0,
        2,
        1,
        3
       ],
       "trackStyle": "coaster",
       "endpoints": {
        "startLabel": "START",
        "startAria": "Roller coaster START entrance, left of tile 1",
        "endLabel": "FINISH",
        "endAria": "Roller coaster FINISH exit, right of tile 9",
        "endOnAria": "Roller coaster FINISH connected, right of tile 9",
        "hideCaption": true
       }
      }
     ]
    },
    "widgetCopy": {
     "circuitIn": "START · tile 1",
     "circuitOut": "FINISH · tile 9",
     "circuitOutOn": "FINISH · track connected"
    }
   },
   {
    "id": "marbles",
    "title": "The marble booth",
    "story": "A booth keeper has lost the golden ticket among her prize bags. Help Mr Hops pack the marbles fairly.",
    "after": "One prize bag squeaks. Ticket 5 of 7 is inside! The keeper hands you four loose diary pages.",
    "puzzle": {
     "type": "number",
     "prompt": "Mr Hops has 15 marbles. Set 3 aside for the tiny rabbit. Put the rest into groups of 4. How many complete groups can he make?",
     "activityHints": [
      "Take away the marbles for the rabbit first.",
      "Divide the remaining marbles into equal groups."
     ],
     "fixed": true,
     "answer": 3
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "number",
       "prompt": "Mr Hops has 23 marbles. Set 3 aside for the tiny rabbit. Put the rest into groups of 4. How many complete groups can he make?",
       "activityHints": [
        "Take away the marbles for the rabbit first.",
        "Divide the remaining marbles into equal groups."
       ],
       "fixed": true,
       "answer": 5
      },
      {
       "type": "number",
       "prompt": "Mr Hops has 22 marbles. Set 2 aside for the tiny rabbit. Put the rest into groups of 5. How many complete groups can he make?",
       "activityHints": [
        "Take away the marbles for the rabbit first.",
        "Divide the remaining marbles into equal groups."
       ],
       "fixed": true,
       "answer": 4
      },
      {
       "type": "number",
       "prompt": "Mr Hops has 27 marbles. Set 3 aside for the tiny rabbit. Put the rest into groups of 6. How many complete groups can he make?",
       "activityHints": [
        "Take away the marbles for the rabbit first.",
        "Divide the remaining marbles into equal groups."
       ],
       "fixed": true,
       "answer": 4
      }
     ]
    }
   },
   {
    "id": "diary",
    "title": "The mixed-up diary",
    "story": "The pages belong to a child who once visited the carnival. The ink glows at the mention of midnight.",
    "after": "The pages reveal a name: Oliver. The writer loved the carnival so much that he wished the day would never end. Ticket 6 of 7 slips out. The clock tower is just ahead.",
    "puzzle": {
     "type": "sequence",
     "presentation": "page-order",
     "prompt": "Tap the diary pages from earliest to latest.",
     "pages": [
      {
       "id": "arrive",
       "text": "My first visit! We arrived before the rides opened."
      },
      {
       "id": "wheel",
       "text": "After arriving, I rode the Ferris wheel while the sun was still high."
      },
      {
       "id": "lantern",
       "text": "We watched the lantern parade after the afternoon rides."
      },
      {
       "id": "midnight",
       "text": "I wished the day would never end. Then the midnight bell began to ring."
      }
     ],
     "options": [
      "arrive",
      "wheel",
      "lantern",
      "midnight"
     ],
     "answer": [
      "arrive",
      "wheel",
      "lantern",
      "midnight"
     ],
     "fixed": true,
     "activityHints": [
      "Which page tells how the day began?",
      "The lantern parade comes after the daytime rides; midnight is last."
     ]
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "key",
    "title": "The last golden ticket",
    "story": "Three animal guards protect the tower. The last ticket and the tower key are together. One guard is lying about who has the key.",
    "after": "Owl lifts a wing. Ticket 7 of 7 and the key are underneath! Fox told the truth. Mr Hops opens the tower door.",
    "puzzle": {
     "type": "logic",
     "prompt": "Who has the key? Exactly one of the three animals is lying.",
     "options": [
      "Owl",
      "Fox",
      "Rabbit"
     ],
     "answers": [
      "Owl"
     ],
     "choiceCards": [
      {
       "value": "Owl",
       "label": "Owl",
       "icon": "🦉",
       "quote": "“Either Owl or Fox has the key.”"
      },
      {
       "value": "Fox",
       "label": "Fox",
       "icon": "🦊",
       "quote": "“Rabbit does not have the key.”"
      },
      {
       "value": "Rabbit",
       "label": "Rabbit",
       "icon": "🐰",
       "quote": "“Fox has the key.”"
      }
     ],
     "fixed": true,
     "activityHints": [
      "Try each animal as the key holder.",
      "For each possibility, count how many statements are false."
     ]
    },
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "friendship",
    "title": "Tomorrow’s ticket",
    "story": "Inside the tower, the ringmaster is a small ghost named Oliver. “That was my happiest day,” he says, pointing at the diary. “If midnight comes, it will be gone forever.”\n\nMr Hops sits beside him. “A wonderful memory doesn’t disappear just because the day ends. Let’s make a new one tomorrow.”",
    "after": "Oliver has a wonderful new carnival day to look forward to.",
    "puzzle": {
     "type": "grouped-choice",
     "prompt": "Make a new carnival ticket for Oliver.",
     "activityHints": [
      "Keep the ride fixed and count every snack-and-guest combination.",
      "Each of the three rides has the same number of snack-and-guest combinations."
     ],
     "fixed": true,
     "groups": [
      {
       "id": "ride",
       "label": "Ride",
       "choices": [
        {
         "id": "wheel",
         "label": "Ferris wheel",
         "icon": "🎡"
        },
        {
         "id": "carousel",
         "label": "Carousel",
         "icon": "🎠"
        },
        {
         "id": "coaster",
         "label": "Roller coaster",
         "icon": "🎢"
        }
       ]
      },
      {
       "id": "snack",
       "label": "Snack",
       "choices": [
        {
         "id": "popcorn",
         "label": "Popcorn",
         "icon": "🍿"
        },
        {
         "id": "icecream",
         "label": "Ice cream",
         "icon": "🍦"
        },
        {
         "id": "doughnuts",
         "label": "Doughnuts",
         "icon": "🍩"
        }
       ]
      },
      {
       "id": "guest",
       "label": "Special guest",
       "choices": [
        {
         "id": "duck",
         "label": "Dancing duck",
         "icon": "🦆"
        },
        {
         "id": "frog",
         "label": "Singing frog",
         "icon": "🐸"
        },
        {
         "id": "ghost",
         "label": "Hiccuping ghost",
         "icon": "👻"
        }
       ]
      }
     ],
     "actionLabel": "Print my ticket",
     "designHeading": "Step 1: Design tomorrow’s ticket",
     "designInstruction": "Choose one ride, one snack and one special guest.",
     "countTask": {
      "heading": "Step 2: Count the possibilities",
      "prompt": "If every ticket has one ride, one snack and one special guest, how many different tickets could you make?",
      "answer": 27
     },
     "neutralAfter": "Oliver has a wonderful new day to look forward to.",
     "activityVersion": "batch2-friendship-v1"
    },
    "generator": {
     "fixed": true
    }
   }
  ]
 },
 {
  "id": 7,
  "version": 2,
  "rating": "Expert 🔥",
  "title": "The Mystery Mansion",
  "subtitle": "A missing diamond and a hundred-year secret.",
  "icon": "🔎",
  "color": "#527745",
  "guide": "Detective Whiskers",
  "storySequence": true,
  "ending": "The guardian of Blackwood Mansion bows. “You broke a hundred-year curse—and discovered why the diamond was taken.”\n\nThe mansion becomes a magical hotel. You may stay free whenever you visit. Madame Sparkle becomes its magician, and Detective Whiskers becomes head of security. His salary? Unlimited tuna!\n\nMASTER DETECTIVES! SUPREME LEGENDARY ADVENTURERS!\n\nWhiskers puts on his security badge, then sniffs the kitchen. “My first investigation: who ate my tuna?” He looks down at his own whiskers. “Oh.”",
  "scenes": [
   {
    "id": "memory",
    "title": "The missing Diamond of Destiny",
    "story": "At Blackwood Mansion, the famous $100 million Diamond of Destiny has vanished! A talking cat in a detective hat opens the door. “Detective Whiskers, at your service.”\n\nFive suspects were inside. Before entering the crime scene, train your detective memory with his evidence tray.",
    "after": "Whiskers nods. “Excellent memory! You’ll need it. The thief left more than one clue.” A strange mark beside the bookshelf catches your eye.",
    "puzzle": {
     "type": "memory",
     "prompt": "Study these 5 objects. Hide them, then tap the objects in their original order. You may look again at any time.",
     "activityHints": [
      "Make a funny little story that links the objects.",
      "Try remembering them in groups, then join the groups in order."
     ],
     "fixed": true,
     "items": [
      "key",
      "glove",
      "bell",
      "feather",
      "ribbon"
     ],
     "answer": [
      "key",
      "glove",
      "bell",
      "feather",
      "ribbon"
     ],
     "options": [
      "bell",
      "feather",
      "glove",
      "key",
      "ribbon"
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "memory",
       "prompt": "Study these 5 objects. Hide them, then tap the objects in their original order. You may look again at any time.",
       "activityHints": [
        "Make a funny little story that links the objects.",
        "Try remembering them in groups, then join the groups in order."
       ],
       "fixed": true,
       "items": [
        "coin",
        "hat",
        "lantern",
        "shell",
        "book"
       ],
       "answer": [
        "coin",
        "hat",
        "lantern",
        "shell",
        "book"
       ],
       "options": [
        "book",
        "coin",
        "hat",
        "lantern",
        "shell"
       ]
      },
      {
       "type": "memory",
       "prompt": "Study these 5 objects. Hide them, then tap the objects in their original order. You may look again at any time.",
       "activityHints": [
        "Make a funny little story that links the objects.",
        "Try remembering them in groups, then join the groups in order."
       ],
       "fixed": true,
       "items": [
        "button",
        "leaf",
        "ring",
        "spoon",
        "clock"
       ],
       "answer": [
        "button",
        "leaf",
        "ring",
        "spoon",
        "clock"
       ],
       "options": [
        "button",
        "clock",
        "leaf",
        "ring",
        "spoon"
       ]
      },
      {
       "type": "memory",
       "prompt": "Study these 5 objects. Hide them, then tap the objects in their original order. You may look again at any time.",
       "activityHints": [
        "Make a funny little story that links the objects.",
        "Try remembering them in groups, then join the groups in order."
       ],
       "fixed": true,
       "items": [
        "star",
        "cup",
        "scarf",
        "rose",
        "envelope"
       ],
       "answer": [
        "star",
        "cup",
        "scarf",
        "rose",
        "envelope"
       ],
       "options": [
        "cup",
        "envelope",
        "rose",
        "scarf",
        "star"
       ]
      }
     ]
    }
   },
   {
    "id": "books",
    "title": "The secret bookshelf",
    "story": "A library shelf hides a door. Four books carry tiny digits. A note tells you to arrange the books by height.",
    "after": "The shelf slides open: secret room 1 of 3. Inside is a silver-star glove caught on a hidden latch. Whiskers puts it in the evidence bag.",
    "puzzle": {
     "type": "code",
     "prompt": "Arrange the books from shortest to tallest in your head. Read their spine digits in that order to open the bookshelf. Keep any zero.",
     "activityHints": [
      "Start with the book with the smallest height.",
      "Read the spine digits only after you have worked out the height order."
     ],
     "fixed": true,
     "answer": "0815",
     "illustratedBooks": [
      {
       "name": "Blue",
       "color": "#4d7cb8",
       "heightCm": 20,
       "digit": "1"
      },
      {
       "name": "Green",
       "color": "#46966b",
       "heightCm": 12,
       "digit": "0"
      },
      {
       "name": "Purple",
       "color": "#7f5ab3",
       "heightCm": 24,
       "digit": "5"
      },
      {
       "name": "Red",
       "color": "#c95656",
       "heightCm": 16,
       "digit": "8"
      }
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "code",
       "prompt": "Arrange the books from shortest to tallest in your head. Read their spine digits in that order to open the bookshelf. Keep any zero.",
       "activityHints": [
        "Start with the book with the smallest height.",
        "Read the spine digits only after you have worked out the height order."
       ],
       "fixed": true,
       "answer": "3072",
       "illustratedBooks": [
        {
         "name": "Blue",
         "color": "#4d7cb8",
         "heightCm": 20,
         "digit": "7"
        },
        {
         "name": "Green",
         "color": "#46966b",
         "heightCm": 12,
         "digit": "3"
        },
        {
         "name": "Purple",
         "color": "#7f5ab3",
         "heightCm": 24,
         "digit": "2"
        },
        {
         "name": "Red",
         "color": "#c95656",
         "heightCm": 16,
         "digit": "0"
        }
       ]
      },
      {
       "type": "code",
       "prompt": "Arrange the books from shortest to tallest in your head. Read their spine digits in that order to open the bookshelf. Keep any zero.",
       "activityHints": [
        "Start with the book with the smallest height.",
        "Read the spine digits only after you have worked out the height order."
       ],
       "fixed": true,
       "answer": "4196",
       "illustratedBooks": [
        {
         "name": "Blue",
         "color": "#4d7cb8",
         "heightCm": 20,
         "digit": "9"
        },
        {
         "name": "Green",
         "color": "#46966b",
         "heightCm": 12,
         "digit": "4"
        },
        {
         "name": "Purple",
         "color": "#7f5ab3",
         "heightCm": 24,
         "digit": "6"
        },
        {
         "name": "Red",
         "color": "#c95656",
         "heightCm": 16,
         "digit": "1"
        }
       ]
      },
      {
       "type": "code",
       "prompt": "Arrange the books from shortest to tallest in your head. Read their spine digits in that order to open the bookshelf. Keep any zero.",
       "activityHints": [
        "Start with the book with the smallest height.",
        "Read the spine digits only after you have worked out the height order."
       ],
       "fixed": true,
       "answer": "0628",
       "illustratedBooks": [
        {
         "name": "Blue",
         "color": "#4d7cb8",
         "heightCm": 20,
         "digit": "2"
        },
        {
         "name": "Green",
         "color": "#46966b",
         "heightCm": 12,
         "digit": "0"
        },
        {
         "name": "Purple",
         "color": "#7f5ab3",
         "heightCm": 24,
         "digit": "8"
        },
        {
         "name": "Red",
         "color": "#c95656",
         "heightCm": 16,
         "digit": "6"
        }
       ]
      }
     ]
    }
   },
   {
    "id": "cupcakes",
    "title": "The cupcake clue",
    "story": "Behind the bookshelf, a kitchen passage leads to eight identical-looking cupcake boxes. One is heavier because a small brass key is inside.\n\n“Not a taste test,” Whiskers tells himself.",
    "after": "You find the brass key. It opens secret room 2 of 3. On the dusty floor is a star-shaped shoe print.",
    "puzzle": {
     "type": "escape-balance",
     "prompt": "Exactly one of these eight cupcake boxes is heavier. Use the balance scale (at most three weighings) to prove which one it is. Then enter its box number.",
     "activityHints": [
      "Weigh equal-sized groups. A balanced scale also tells you something.",
      "Keep track of which boxes could still be heavier, then separate them with another weighing."
     ],
     "fixed": true,
     "boxes": 8,
     "heavy": 7,
     "varietyVersion": "batch2-balance-v1"
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "escape-balance",
       "prompt": "Exactly one of these eight cupcake boxes is heavier. Use the balance scale (at most three weighings) to prove which one it is. Then enter its box number.",
       "activityHints": [
        "Weigh equal-sized groups. A balanced scale also tells you something.",
        "Keep track of which boxes could still be heavier, then separate them with another weighing."
       ],
       "fixed": true,
       "boxes": 8,
       "heavy": 2,
       "varietyVersion": "batch2-balance-v1"
      },
      {
       "type": "escape-balance",
       "prompt": "Exactly one of these eight cupcake boxes is heavier. Use the balance scale (at most three weighings) to prove which one it is. Then enter its box number.",
       "activityHints": [
        "Weigh equal-sized groups. A balanced scale also tells you something.",
        "Keep track of which boxes could still be heavier, then separate them with another weighing."
       ],
       "fixed": true,
       "boxes": 8,
       "heavy": 5,
       "varietyVersion": "batch2-balance-v1"
      },
      {
       "type": "escape-balance",
       "prompt": "Exactly one of these eight cupcake boxes is heavier. Use the balance scale (at most three weighings) to prove which one it is. Then enter its box number.",
       "activityHints": [
        "Weigh equal-sized groups. A balanced scale also tells you something.",
        "Keep track of which boxes could still be heavier, then separate them with another weighing."
       ],
       "fixed": true,
       "boxes": 8,
       "heavy": 8,
       "varietyVersion": "batch2-balance-v1"
      }
     ]
    }
   },
   {
    "id": "laser",
    "title": "The repaired light maze",
    "story": "The passage is protected by a maze of magical light beams. Whiskers spots a broken tile and repairs it before you begin.\n\n“Now there really is a way through.”",
    "after": "You reach the marker and enter secret room 3 of 3: the music room. The diamond is not here, but someone has left a message on the piano.",
    "puzzle": {
     "type": "maze",
     "prompt": "Guide Whiskers from the paw to the diamond marker showing the way to the next secret room. The marked squares are walls. Use the direction buttons, then check your destination.",
     "activityHints": [
      "Plan your path around the walls before moving.",
      "Look for an open corridor leading toward the bottom-right corner."
     ],
     "fixed": true,
     "width": 5,
     "height": 5,
     "start": [
      0,
      0
     ],
     "end": [
      4,
      4
     ],
     "walls": [
      [
       4,
       0
      ],
      [
       1,
       1
      ],
      [
       3,
       1
      ],
      [
       4,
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
       4,
       2
      ],
      [
       0,
       3
      ],
      [
       1,
       3
      ],
      [
       0,
       4
      ],
      [
       1,
       4
      ],
      [
       2,
       4
      ],
      [
       3,
       4
      ]
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "maze",
       "prompt": "Guide Whiskers from the paw to the diamond marker showing the way to the next secret room. The marked squares are walls. Use the direction buttons, then check your destination.",
       "activityHints": [
        "Plan your path around the walls before moving.",
        "Look for an open corridor leading toward the bottom-right corner."
       ],
       "fixed": true,
       "width": 5,
       "height": 5,
       "start": [
        0,
        0
       ],
       "end": [
        4,
        4
       ],
       "walls": [
        [
         2,
         0
        ],
        [
         3,
         0
        ],
        [
         4,
         0
        ],
        [
         2,
         1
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
         4,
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
         4,
         3
        ],
        [
         0,
         4
        ],
        [
         1,
         4
        ],
        [
         2,
         4
        ]
       ]
      },
      {
       "type": "maze",
       "prompt": "Guide Whiskers from the paw to the diamond marker showing the way to the next secret room. The marked squares are walls. Use the direction buttons, then check your destination.",
       "activityHints": [
        "Plan your path around the walls before moving.",
        "Look for an open corridor leading toward the bottom-right corner."
       ],
       "fixed": true,
       "width": 5,
       "height": 5,
       "start": [
        0,
        0
       ],
       "end": [
        4,
        4
       ],
       "walls": [
        [
         3,
         0
        ],
        [
         4,
         0
        ],
        [
         0,
         1
        ],
        [
         2,
         1
        ],
        [
         3,
         1
        ],
        [
         4,
         1
        ],
        [
         0,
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
         4
        ],
        [
         1,
         4
        ],
        [
         2,
         4
        ],
        [
         3,
         4
        ]
       ]
      }
     ]
    }
   },
   {
    "id": "piano",
    "title": "The colorful piano",
    "story": "Five colored notes glow on the piano. The message says the melody must return the way it came.\n\nWhiskers tries to play with his tail. It sounds like a sneezing elephant.",
    "after": "A secret compartment opens. Inside is a torn signed letter. Put the letter with the glove, the footprint and your other evidence.",
    "puzzle": {
     "type": "sequence",
     "prompt": "Play the five notes on the music card. Then play them backward, repeating the middle note.",
     "activityHints": [
      "Play the first five notes in order.",
      "For the return journey, begin with the fifth note again, then work backward."
     ],
     "fixed": true,
     "answer": [
      "Red",
      "Green",
      "Blue",
      "Purple",
      "Yellow",
      "Yellow",
      "Purple",
      "Blue",
      "Green",
      "Red"
     ],
     "options": [
      "Red",
      "Green",
      "Blue",
      "Purple",
      "Yellow"
     ],
     "sequenceVersion": "batch2-piano-v1",
     "presentation": "piano-keys",
     "referenceMelody": [
      "Red",
      "Green",
      "Blue",
      "Purple",
      "Yellow"
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "sequence",
       "prompt": "Play the five notes on the music card. Then play them backward, repeating the middle note.",
       "activityHints": [
        "Play the first five notes in order.",
        "For the return journey, begin with the fifth note again, then work backward."
       ],
       "fixed": true,
       "answer": [
        "Blue",
        "Yellow",
        "Red",
        "Green",
        "Purple",
        "Purple",
        "Green",
        "Red",
        "Yellow",
        "Blue"
       ],
       "options": [
        "Red",
        "Green",
        "Blue",
        "Purple",
        "Yellow"
       ],
       "sequenceVersion": "batch2-piano-v1",
       "presentation": "piano-keys",
       "referenceMelody": [
        "Blue",
        "Yellow",
        "Red",
        "Green",
        "Purple"
       ]
      },
      {
       "type": "sequence",
       "prompt": "Play the five notes on the music card. Then play them backward, repeating the middle note.",
       "activityHints": [
        "Play the first five notes in order.",
        "For the return journey, begin with the fifth note again, then work backward."
       ],
       "fixed": true,
       "answer": [
        "Purple",
        "Red",
        "Yellow",
        "Blue",
        "Green",
        "Green",
        "Blue",
        "Yellow",
        "Red",
        "Purple"
       ],
       "options": [
        "Red",
        "Green",
        "Blue",
        "Purple",
        "Yellow"
       ],
       "sequenceVersion": "batch2-piano-v1",
       "presentation": "piano-keys",
       "referenceMelody": [
        "Purple",
        "Red",
        "Yellow",
        "Blue",
        "Green"
       ]
      },
      {
       "type": "sequence",
       "prompt": "Play the five notes on the music card. Then play them backward, repeating the middle note.",
       "activityHints": [
        "Play the first five notes in order.",
        "For the return journey, begin with the fifth note again, then work backward."
       ],
       "fixed": true,
       "answer": [
        "Yellow",
        "Green",
        "Purple",
        "Red",
        "Blue",
        "Blue",
        "Red",
        "Purple",
        "Green",
        "Yellow"
       ],
       "options": [
        "Red",
        "Green",
        "Blue",
        "Purple",
        "Yellow"
       ],
       "sequenceVersion": "batch2-piano-v1",
       "presentation": "piano-keys",
       "referenceMelody": [
        "Yellow",
        "Green",
        "Purple",
        "Red",
        "Blue"
       ]
      }
     ]
    }
   },
   {
    "id": "accuse",
    "title": "The ten pieces of evidence",
    "story": "You gather the ten evidence cards, including the five suspects’ descriptions. Whiskers spreads them on a table. “A good detective needs more than a guess.”",
    "after": "Madame Sparkle lowers her head. “Yes, I took it. But not for money! Every hundred years, the diamond awakens a curse. I was trying to save everyone.”\n\nShe leads you to the diamond and a broken painting. “Help me find the safe pedestal.”",
    "puzzle": {
     "type": "inspection",
     "fixed": true,
     "prompt": "Inspect the evidence and all five suspects. Who fits all three clues found along the escape route? Which clue rules out Mr Stone?",
     "displayMode": "single",
     "objects": [
      {
       "id": "glove",
       "label": "Lost glove",
       "icon": "🧤",
       "text": "A silver-star glove was snagged on the hidden latch of the escape passage.",
       "group": "evidence"
      },
      {
       "id": "footprint",
       "label": "Dusty footprint",
       "icon": "👣",
       "text": "A star-shaped shoe print leads away from the case.",
       "group": "evidence"
      },
      {
       "id": "letter",
       "label": "Torn letter",
       "icon": "✉️",
       "text": "“I must move the diamond before midnight. Nobody must be hurt.” Signed M.S.",
       "group": "evidence"
      },
      {
       "id": "clock",
       "label": "Stopped clock",
       "icon": "🕰️",
       "text": "The clock stopped just before midnight. The theft was recent.",
       "group": "evidence"
      },
      {
       "id": "case",
       "label": "Diamond case",
       "icon": "💎",
       "text": "The lock is intact. Someone used a secret entrance rather than breaking the glass.",
       "group": "evidence"
      },
      {
       "id": "sparkle",
       "label": "Madame Sparkle",
       "icon": "🎩",
       "text": "Silver-star gloves; star-shaped shoe soles; initials M.S.",
       "group": "suspect"
      },
      {
       "id": "stone",
       "label": "Mr Stone",
       "icon": "🧥",
       "text": "Silver-star gloves; square shoe soles; initials M.S.",
       "group": "suspect"
      },
      {
       "id": "fern",
       "label": "Lady Fern",
       "icon": "🌿",
       "text": "Silver-star gloves; star-shaped shoe soles; initials L.F.",
       "group": "suspect"
      },
      {
       "id": "sage",
       "label": "Mr Sage",
       "icon": "🧣",
       "group": "suspect",
       "text": "Plain gloves; star-shaped shoe soles; initials M.S."
      },
      {
       "id": "plum",
       "label": "Chef Plum",
       "icon": "🧁",
       "text": "Plain gloves; round shoe soles; initials C.P.",
       "group": "suspect"
      }
     ],
     "fields": [
      {
       "id": "suspect",
       "label": "Who took the diamond?",
       "kind": "choice",
       "options": [
        {
         "id": "sparkle",
         "label": "Madame Sparkle",
         "icon": "🎩"
        },
        {
         "id": "stone",
         "label": "Mr Stone",
         "icon": "🧥"
        },
        {
         "id": "fern",
         "label": "Lady Fern",
         "icon": "🌿"
        },
        {
         "id": "sage",
         "label": "Mr Sage",
         "icon": "🧣"
        },
        {
         "id": "plum",
         "label": "Chef Plum",
         "icon": "🧁"
        }
       ]
      },
      {
       "id": "proof",
       "label": "Which clue rules out Mr Stone?",
       "kind": "choice",
       "options": [
        {
         "id": "glove",
         "label": "Silver-star glove",
         "icon": "🧤"
        },
        {
         "id": "footprint",
         "label": "Star-shaped footprint",
         "icon": "👣"
        },
        {
         "id": "letter",
         "label": "Signed letter",
         "icon": "✉️"
        }
       ]
      }
     ],
     "answer": {
      "suspect": "sparkle",
      "proof": "footprint"
     },
     "hints": [
      "Compare the glove, footprint and initials with each suspect. Do not rely on only one clue.",
      "Two suspects have the right initials and gloves. Compare their shoe soles."
     ],
     "reveal": [
      {
       "icon": "🧤",
       "text": "The glove snagged on the latch as the thief hurried through the passage."
      },
      {
       "icon": "👣",
       "text": "The star-shaped footprint marked the escape route."
      },
      {
       "icon": "✉️",
       "text": "The signed letter explained that the thief wanted to prevent harm."
      }
     ],
     "groups": [
      {
       "id": "evidence",
       "label": "Evidence"
      },
      {
       "id": "suspect",
       "label": "Suspects"
      }
     ]
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "pedestal",
    "title": "The Hidden Painting",
    "story": "Three pedestals wait in the guardian’s hall. Madame Sparkle’s painting shows which one can break the curse, but it has fallen into six fragments.\n\n“Art first,” says Whiskers. “Lunch immediately afterwards.”",
    "after": "You place the diamond on Pedestal A. A bright light washes over the mansion. The guardian wakes, and the curse is broken!",
    "puzzle": {
     "type": "fragment-assembly",
     "prompt": "Rebuild Madame Sparkle’s painting. Its hidden letter identifies the curse-breaking pedestal. Then choose that pedestal.",
     "activityHints": [
      "Start with frame edges and the curtains.",
      "Look for parts of the picture that continue across a cut.",
      "Read the mark in the rebuilt painting before choosing a pedestal."
     ],
     "fixed": true,
     "columns": 3,
     "rows": 2,
     "tileSize": 8,
     "pieces": [
      {
       "id": "A",
       "label": "Fragment A",
       "pixels": [
        "bbiibbbb",
        "iiiibbbb",
        "bbiibbbb",
        "ttiitttt",
        "ttiitttt",
        "ttiitttt",
        "tttttttt",
        "ffffffff"
       ]
      },
      {
       "id": "B",
       "label": "Fragment B",
       "pixels": [
        "ffffffff",
        "bbbbbbbb",
        "bbbbbbbm",
        "bbbbbbmm",
        "iibbbbmm",
        "biibbbmm",
        "bbiibbmm",
        "bbiibbbm"
       ]
      },
      {
       "id": "C",
       "label": "Fragment C",
       "pixels": [
        "bbbbggbf",
        "bbbbggbf",
        "bbbbggbf",
        "ttttggtf",
        "ttttggtf",
        "ttttggtf",
        "ttttggtf",
        "ffffffff"
       ]
      },
      {
       "id": "D",
       "label": "Fragment D",
       "pixels": [
        "ffffffff",
        "fbrrbbbb",
        "fbrrbbbb",
        "fbrrbbbb",
        "fbrrbbbi",
        "fbrrbbii",
        "fbrrbiib",
        "fbrrbiib"
       ]
      },
      {
       "id": "E",
       "label": "Fragment E",
       "pixels": [
        "fbrrbiib",
        "fbrrbiii",
        "fbrrbiib",
        "ftrrtiit",
        "ftrrtiit",
        "ftrrtiit",
        "ftrrtttt",
        "ffffffff"
       ]
      },
      {
       "id": "F",
       "label": "Fragment F",
       "pixels": [
        "ffffffff",
        "bbbbggbf",
        "bbbbggbf",
        "bbbbggbf",
        "bbbbggbf",
        "bbbbggbf",
        "mbbbggbf",
        "mmmmggbf"
       ]
      }
     ],
     "initialTurns": {
      "A": 1,
      "B": 2,
      "C": 3,
      "D": 1,
      "E": 3,
      "F": 2
     },
     "targetRows": [
      "ffffffffffffffffffffffff",
      "fbrrbbbbbbbbbbbbbbbbggbf",
      "fbrrbbbbbbbbbbbmbbbbggbf",
      "fbrrbbbbbbbbbbmmbbbbggbf",
      "fbrrbbbiiibbbbmmbbbbggbf",
      "fbrrbbiibiibbbmmbbbbggbf",
      "fbrrbiibbbiibbmmmbbbggbf",
      "fbrrbiibbbiibbbmmmmmggbf",
      "fbrrbiibbbiibbbbbbbbggbf",
      "fbrrbiiiiiiibbbbbbbbggbf",
      "fbrrbiibbbiibbbbbbbbggbf",
      "ftrrtiitttiittttttttggtf",
      "ftrrtiitttiittttttttggtf",
      "ftrrtiitttiittttttttggtf",
      "ftrrttttttttttttttttggtf",
      "ffffffffffffffffffffffff"
     ],
     "answer": "A",
     "responseOptions": [
      {
       "id": "A",
       "label": "Pedestal A",
       "icon": "🏛️"
      },
      {
       "id": "B",
       "label": "Pedestal B",
       "icon": "🏛️"
      },
      {
       "id": "C",
       "label": "Pedestal C",
       "icon": "🏛️"
      }
     ],
     "colors": {
      "b": "#d5e8f0",
      "t": "#e8d5b5",
      "r": "#d98a94",
      "g": "#80aa96",
      "f": "#94704e",
      "m": "#eecb58",
      "i": "#203845"
     }
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "charades",
    "title": "The hotel opening",
    "story": "The guardian invites everyone to celebrate. Madame Sparkle pulls a rabbit out of a teacup. Whiskers has ordered a giant tuna cake.",
    "after": "Everyone laughs and cheers. The first guests arrive at the new hotel.",
    "puzzle": {
     "type": "performance",
     "prompt": "Imitate your secret animal.",
     "instruction": "Imitate your secret animal without saying its name. Can a friend guess it? Solo performance counts too!",
     "target": {
      "icon": "🐘",
      "label": "Elephant"
     },
     "secret": true,
     "fixed": true,
     "activityHints": [
      "Use simple movements or expressions without saying the animal’s name.",
      "When you finish, tap Challenge complete!"
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "performance",
       "prompt": "Imitate your secret animal.",
       "instruction": "Imitate your secret animal without saying its name. Can a friend guess it? Solo performance counts too!",
       "target": {
        "icon": "🐒",
        "label": "Monkey"
       },
       "secret": true,
       "fixed": true,
       "activityHints": [
        "Use simple movements or expressions without saying the animal’s name.",
        "When you finish, tap Challenge complete!"
       ]
      },
      {
       "type": "performance",
       "prompt": "Imitate your secret animal.",
       "instruction": "Imitate your secret animal without saying its name. Can a friend guess it? Solo performance counts too!",
       "target": {
        "icon": "🐰",
        "label": "Rabbit"
       },
       "secret": true,
       "fixed": true,
       "activityHints": [
        "Use simple movements or expressions without saying the animal’s name.",
        "When you finish, tap Challenge complete!"
       ]
      },
      {
       "type": "performance",
       "prompt": "Imitate your secret animal.",
       "instruction": "Imitate your secret animal without saying its name. Can a friend guess it? Solo performance counts too!",
       "target": {
        "icon": "🐧",
        "label": "Penguin"
       },
       "secret": true,
       "fixed": true,
       "activityHints": [
        "Use simple movements or expressions without saying the animal’s name.",
        "When you finish, tap Challenge complete!"
       ]
      },
      {
       "type": "performance",
       "prompt": "Imitate your secret animal.",
       "instruction": "Imitate your secret animal without saying its name. Can a friend guess it? Solo performance counts too!",
       "target": {
        "icon": "🐱",
        "label": "Cat"
       },
       "secret": true,
       "fixed": true,
       "activityHints": [
        "Use simple movements or expressions without saying the animal’s name.",
        "When you finish, tap Challenge complete!"
       ]
      },
      {
       "type": "performance",
       "prompt": "Imitate your secret animal.",
       "instruction": "Imitate your secret animal without saying its name. Can a friend guess it? Solo performance counts too!",
       "target": {
        "icon": "🐸",
        "label": "Frog"
       },
       "secret": true,
       "fixed": true,
       "activityHints": [
        "Use simple movements or expressions without saying the animal’s name.",
        "When you finish, tap Challenge complete!"
       ]
      }
     ]
    },
    "stateVersion": 2
   }
  ]
 },
 {
  "id": 27,
  "version": 2,
  "storySequence": true,
  "title": "The Town Where Time Went Crazy",
  "subtitle": "Why is everyone eating breakfast at bedtime?",
  "icon": "🕰️",
  "color": "#497c78",
  "rating": "Adventurer",
  "guide": "Mr Hops",
  "ending": "The bells finally ring at the right times.\n\nThe baker stops making midnight pancakes. The parade performers put away their pajamas, and everyone goes back to bed.\n\nA very punctual turtle arrives at the parade carrying a pillow.\n\n“Am I early for tomorrow?”\n\nMr Hops discovers he is still wearing his pajama hat.\n\n“Oh dear. I think I’ll march straight back to bed!”\n\nTHE TOWN CLOCK MYSTERY IS SOLVED!",
  "scenes": [
   {
    "id": "time-mystery",
    "title": "Breakfast at Bedtime",
    "story": "DING-DONG!\n\nMr Hops jumps out of bed.\n\n“Breakfast already?”\n\nBut the moon is still shining! Outside, the parade band is marching in pajamas, and the baker is making pancakes in the middle of the night.\n\nSomething is terribly wrong.",
    "after": "“The town clock!” cries Mr Hops.\n\nThe clock caretaker rushes over in slippers.\n\n“Someone moved its hands! We must get inside the clock room.”\n\nHe points toward a small practice clock beside the locked door.",
    "puzzle": {
     "type": "inspection",
     "fixed": true,
     "displayMode": "single",
     "prompt": "Inspect the clues. Which clock or bell should Mr Hops investigate first?",
     "objects": [
      {
       "id": "bakery-note",
       "label": "Bakery note",
       "icon": "🥞",
       "text": "“We start baking when the big town clock rings, even if it is dark.”"
      },
      {
       "id": "school-note",
       "label": "School bell note",
       "icon": "🔔",
       "text": "“Our school bell rings whenever the town clock rings.”"
      },
      {
       "id": "bedroom-alarm",
       "label": "Bedroom alarm",
       "icon": "⏰",
       "text": "It shows midnight and has not rung."
      },
      {
       "id": "town-clock",
       "label": "Town clock",
       "icon": "🕰️",
       "text": "Its hands show morning, but the moon is shining behind it."
      },
      {
       "id": "calendar",
       "label": "Calendar",
       "icon": "📅",
       "text": "A birthday cake is drawn on tomorrow’s date."
      },
      {
       "id": "toy-watch",
       "label": "Toy watch",
       "icon": "⌚",
       "text": "It has no hands."
      },
      {
       "id": "dinner-menu",
       "label": "Dinner menu",
       "icon": "🥣",
       "text": "Carrot soup and sandwiches."
      }
     ],
     "fields": [
      {
       "id": "target",
       "kind": "choice",
       "label": "Which clock or bell should Mr Hops investigate first?",
       "options": [
        {
         "id": "town-clock",
         "label": "The town clock",
         "icon": "🕰️"
        },
        {
         "id": "school-bell",
         "label": "The school bell",
         "icon": "🔔"
        },
        {
         "id": "bedroom-alarm",
         "label": "Mr Hops’ bedroom alarm",
         "icon": "⏰"
        }
       ]
      }
     ],
     "answer": {
      "target": "town-clock"
     },
     "hints": [
      "What do the bakery and the school bell have in common?",
      "Compare the town clock with the moon outside."
     ]
    },
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "clock-portal",
    "title": "Set the Clock",
    "story": "The clock room has a little practice clock on its door.\n\nThe caretaker explains that the door opens when the practice clock reaches the time described on its instruction card.\n\n“This one controls the door, not the town bells.”",
    "instruction": "The practice clock shows 7:00. Move it forward by 90 minutes to open the door.",
    "hints": [
     "How much later is one hour after seven o’clock?",
     "Split 90 minutes into an hour and another half hour."
    ],
    "after": "CLICK!\n\nThe clock room opens.\n\nInside, six parade performers are arguing about where they should sit.\n\nCat is wearing pajamas. Owl is holding a breakfast plate.\n\n“We saw someone near the clock last night,” says Cat. “But first, help us sort out this mess!”",
    "puzzle": {
     "type": "reasoning",
     "roomID": "clock-portal"
    },
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "carnival-parade",
    "title": "The Pajama Parade",
    "story": "The six parade performers gather around a circular table.\n\nCat has already claimed a seat.\n\n“Somebody pass the moon-shaped sandwiches!”\n\nHelp the performers sit in their correct places so they can explain what happened.",
    "after": "Everyone finally sits down.\n\nCat remembers seeing a little rabbit carrying a birthday card into the clock room.\n\n“Perhaps the rabbit saw something?”\n\nMr Hops notices that the inside of the giant clock is very dark.\n\n“We’ll need the lantern crew!”",
    "puzzle": {
     "type": "small-assignment",
     "fixed": true,
     "activityVersion": 1,
     "layout": "slots",
     "pieces": [
      {
       "id": "cat",
       "label": "Cat",
       "icon": "🐈"
      },
      {
       "id": "owl",
       "label": "Owl",
       "icon": "🦉"
      },
      {
       "id": "frog",
       "label": "Frog",
       "icon": "🐸"
      },
      {
       "id": "fox",
       "label": "Fox",
       "icon": "🦊"
      },
      {
       "id": "rabbit",
       "label": "Rabbit",
       "icon": "🐇"
      },
      {
       "id": "bat",
       "label": "Bat",
       "icon": "🦇"
      }
     ],
     "spaces": [
      "Start",
      "2",
      "3",
      "4",
      "5",
      "6"
     ],
     "answer": [
      "cat",
      "owl",
      "frog",
      "fox",
      "rabbit",
      "bat"
     ],
     "prompt": "Use all the clues to arrange the pieces.",
     "factClues": [
      "Fox sits opposite Cat.",
      "Frog sits immediately clockwise from Owl.",
      "Rabbit sits opposite Owl.",
      "Bat sits next to Cat."
     ],
     "activityHints": [
      "Which seat is directly opposite Cat?",
      "Owl, Frog and Rabbit have linked positions.",
      "Check whether Bat can fit beside Cat without breaking the other clues."
     ],
     "spaceLayout": "circle",
     "fixedPlacements": {
      "0": "cat"
     },
     "paletteHeading": "Performers",
     "paletteLabel": "Choose a performer",
     "spacesHeading": "Seats, clockwise from Cat",
     "placementTarget": "a seat",
     "placementNote": "Cat stays in the marked seat. Clockwise follows the hands of a clock."
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "carnival-parade-followup-1",
    "title": "The Lantern Crew",
    "story": "Four animals arrive carrying lanterns.\n\nThey need to stand in the correct order to light the inside of the clock.\n\nOne lantern is so large that Frog has disappeared behind it.",
    "after": "The lanterns illuminate a tiny cupboard inside the clock.\n\nIts door has three picture-password slots.\n\nThe caretaker remembers leaving a clue note underneath the parade costume basket.",
    "puzzle": {
     "type": "sequence",
     "presentation": "lineup",
     "fixed": true,
     "prompt": "Arrange the lantern helpers from left to right using all three clues.",
     "factClues": [
      "Bat stands first.",
      "Frog stands immediately after Owl.",
      "Fox cannot stand next to Bat."
     ],
     "lineupItems": [
      {
       "id": "Bat",
       "label": "Bat",
       "icon": "🦇"
      },
      {
       "id": "Owl",
       "label": "Owl",
       "icon": "🦉"
      },
      {
       "id": "Frog",
       "label": "Frog",
       "icon": "🐸"
      },
      {
       "id": "Fox",
       "label": "Fox",
       "icon": "🦊"
      }
     ],
     "slotPrefix": "#",
     "slotLabel": "Lantern spot",
     "slotsAria": "Lantern helpers from left to right",
     "paletteAria": "Lantern helper animals",
     "options": [
      "Bat",
      "Owl",
      "Frog",
      "Fox"
     ],
     "answer": [
      "Bat",
      "Owl",
      "Frog",
      "Fox"
     ],
     "audit": {
      "kind": "order",
      "names": [
       "Bat",
       "Owl",
       "Frog",
       "Fox"
      ],
      "rules": {
       "first": "Bat",
       "pair": [
        "Owl",
        "Frog"
       ],
       "apart": [
        "Bat",
        "Fox"
       ]
      }
     },
     "activityHints": [
      "Which animal has a fixed position?",
      "Treat Owl and Frog as a pair.",
      "Check whether Fox is beside Bat."
     ]
    },
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "carnival-parade-followup-2",
    "title": "The Costume Basket",
    "story": "The costume helper lifts the lid of a basket.\n\nInside are parade props piled on top of the caretaker’s note.\n\n“We must put them back in the same order, or the costumes will get mixed up again!”",
    "after": "The helper removes the last prop and discovers a folded note.\n\nIt reads:\n\n“My birthday comes tomorrow. I wish it were today!”\n\nMr Hops looks at the cupboard.\n\n“Perhaps the person who wrote this note knows where the clock key is.”\n\nThe three password pictures begin to glow.",
    "puzzle": {
     "type": "memory",
     "fixed": true,
     "prompt": "Study the five parade props. Hide them, then recall them in their original order.",
     "items": [
      "Mask",
      "Ribbon",
      "Drum",
      "Hat",
      "Flag"
     ],
     "answer": [
      "Mask",
      "Ribbon",
      "Drum",
      "Hat",
      "Flag"
     ],
     "options": [
      "Drum",
      "Flag",
      "Hat",
      "Mask",
      "Ribbon"
     ],
     "activityHints": [
      "Picture the five props in a quick parade story in order.",
      "Group the first two props together, then the last three."
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "memory",
       "fixed": true,
       "prompt": "Study the five parade props. Hide them, then recall them in their original order.",
       "items": [
        "Ribbon",
        "Flag",
        "Mask",
        "Hat",
        "Drum"
       ],
       "answer": [
        "Ribbon",
        "Flag",
        "Mask",
        "Hat",
        "Drum"
       ],
       "options": [
        "Drum",
        "Flag",
        "Hat",
        "Mask",
        "Ribbon"
       ],
       "activityHints": [
        "Picture the five props in a quick parade story in order.",
        "Group the first two props together, then the last three."
       ]
      },
      {
       "type": "memory",
       "fixed": true,
       "prompt": "Study the five parade props. Hide them, then recall them in their original order.",
       "items": [
        "Drum",
        "Hat",
        "Bell",
        "Ribbon",
        "Cape"
       ],
       "answer": [
        "Drum",
        "Hat",
        "Bell",
        "Ribbon",
        "Cape"
       ],
       "options": [
        "Bell",
        "Cape",
        "Drum",
        "Hat",
        "Ribbon"
       ],
       "activityHints": [
        "Picture the five props in a quick parade story in order.",
        "Group the first two props together, then the last three."
       ]
      },
      {
       "type": "memory",
       "fixed": true,
       "prompt": "Study the five parade props. Hide them, then recall them in their original order.",
       "items": [
        "Flag",
        "Crown",
        "Mask",
        "Lantern",
        "Drum"
       ],
       "answer": [
        "Flag",
        "Crown",
        "Mask",
        "Lantern",
        "Drum"
       ],
       "options": [
        "Crown",
        "Drum",
        "Flag",
        "Lantern",
        "Mask"
       ],
       "activityHints": [
        "Picture the five props in a quick parade story in order.",
        "Group the first two props together, then the last three."
       ]
      },
      {
       "type": "memory",
       "fixed": true,
       "prompt": "Study the five parade props. Hide them, then recall them in their original order.",
       "items": [
        "Hat",
        "Scarf",
        "Bell",
        "Flag",
        "Mask"
       ],
       "answer": [
        "Hat",
        "Scarf",
        "Bell",
        "Flag",
        "Mask"
       ],
       "options": [
        "Bell",
        "Flag",
        "Hat",
        "Mask",
        "Scarf"
       ],
       "activityHints": [
        "Picture the five props in a quick parade story in order.",
        "Group the first two props together, then the last three."
       ]
      }
     ]
    }
   },
   {
    "id": "clock-password",
    "title": "The Clock Keeper’s Secret",
    "story": "The cupboard has a secret password.\n\nA small sign reads:\n\n“My favorite breakfast, my favorite pet, and my birthday day.”\n\nThe birthday day means the number on the birthday calendar, not the weekday or the hour.\n\nMr Hops investigates the objects around the cupboard.",
    "after": "CLICK!\n\nThe cupboard opens.\n\nInside sits Milo, holding the big clock’s key.\n\n“I wanted my birthday to come sooner,” he whispers. “So I moved the hands!”\n\nThe caretaker smiles.\n\n“Moving the clock hands doesn’t make tomorrow arrive any faster.”\n\nTogether, they return the key and set the town clock correctly.",
    "puzzle": {
     "type": "inspection",
     "fixed": true,
     "displayMode": "single",
     "prompt": "Discover all three parts of the cupboard password.",
     "objects": [
      {
       "id": "diary",
       "label": "Diary",
       "icon": "📓",
       "text": "“Pancakes are my favorite breakfast. I only eat cereal when I’m late.”"
      },
      {
       "id": "breakfast-tray",
       "label": "Breakfast tray",
       "icon": "🍽️",
       "text": "Contains cereal, toast and pancakes."
      },
      {
       "id": "pet-photo",
       "label": "Pet photograph",
       "icon": "🐢",
       "text": "“My pet is a turtle named Slowpoke.”"
      },
      {
       "id": "calendar",
       "label": "Calendar",
       "icon": "📅",
       "text": "Birthday cake on the 12th, parade on the 9th, school on the 18th."
      },
      {
       "id": "invitation",
       "label": "Birthday invitation",
       "icon": "💌",
       "text": "The birthday is on the 12th."
      },
      {
       "id": "toy-clock",
       "label": "Toy clock",
       "icon": "⏰",
       "text": "Its hands point to six o’clock."
      },
      {
       "id": "drawing",
       "label": "Drawing",
       "icon": "🎈",
       "text": "Three colorful balloons."
      }
     ],
     "fields": [
      {
       "id": "breakfast",
       "kind": "choice",
       "label": "Favorite breakfast",
       "options": [
        {
         "id": "pancakes",
         "label": "Pancakes",
         "icon": "🥞"
        },
        {
         "id": "toast",
         "label": "Toast",
         "icon": "🍞"
        },
        {
         "id": "cereal",
         "label": "Cereal",
         "icon": "🥣"
        }
       ]
      },
      {
       "id": "pet",
       "kind": "choice",
       "label": "Favorite pet",
       "options": [
        {
         "id": "turtle",
         "label": "Turtle",
         "icon": "🐢"
        },
        {
         "id": "cat",
         "label": "Cat",
         "icon": "🐱"
        },
        {
         "id": "dog",
         "label": "Dog",
         "icon": "🐶"
        }
       ]
      },
      {
       "id": "day",
       "kind": "number",
       "label": "Birthday day",
       "inputLabel": "Birthday day (number on the calendar)",
       "length": 2
      }
     ],
     "answer": {
      "breakfast": "pancakes",
      "pet": "turtle",
      "day": "12"
     },
     "hints": [
      "Finding something on a breakfast tray does not mean it is someone’s favorite.",
      "The birthday number comes from the calendar or invitation, not the toy clock."
     ]
    },
    "generator": {
     "fixed": true
    }
   }
  ]
 },
 {
  "id": 28,
  "title": "The Magical Cauldron",
  "subtitle": "Discover the potion’s changing secret pattern.",
  "icon": "🫧",
  "color": "#75609d",
  "rating": "Adventurer",
  "guide": "Oliver the ghost",
  "ending": "The recipe appears and the potion becomes a trail of friendly bubbles. Every bubble carries a tiny picture of a pickle.",
  "scenes": [
   {
    "id": "color-cauldron",
    "title": "The Cauldron of Changing Runes",
    "story": "A potion recipe changes its runes with every spell. Pickles needs the final pattern before adding the marshmallow dust. Predict the changes in order, without mixing up the symbols.",
    "after": "The first puzzle is solved. Your new clue leads to the recipe’s signal lock.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "color-cauldron"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "28:0",
      "guide": "Oliver the ghost",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "28:color-cauldron",
      "tier": "Adventurer",
      "guide": "Oliver the ghost"
     }
    }
   },
   {
    "id": "color-cauldron-followup-1",
    "title": "The recipe’s signal lock",
    "story": "A small clue lock guards the marshmallow dust.",
    "after": "That challenge is complete. One more clue is waiting.",
    "puzzle": {
     "type": "code",
     "prompt": "Decode the three-digit signal. Digits do not repeat and zero may be first. Every clue gives all of its matching digits.",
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
     "base": {
      "kind": "",
      "namespace": "28:1",
      "guide": "Oliver the ghost",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "view",
      "side": "front",
      "namespace": "28:color-cauldron-followup-1",
      "tier": "Adventurer",
      "level": 1
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "28:color-cauldron-followup-1",
      "tier": "Adventurer",
      "guide": "Oliver the ghost"
     }
    }
   },
   {
    "id": "color-cauldron-followup-2",
    "title": "The twice-swapped bottles",
    "story": "The potion bottles dance between two shelves. Track where one bottle finishes.",
    "after": "The recipe appears and the potion becomes a trail of friendly bubbles. Every bubble carries a tiny picture of a pickle.",
    "puzzle": {
     "type": "choice",
     "fixed": true,
     "prompt": "Seats start Rose, Mint, Berry, Lemon from left to right. Swap seats 1 and 3 2 times. Who finishes in seat 1?",
     "options": [
      "Lemon",
      "Berry",
      "Mint",
      "Rose"
     ],
     "answers": [
      "Rose"
     ],
     "audit": {
      "kind": "swaps",
      "items": [
       "Rose",
       "Mint",
       "Berry",
       "Lemon"
      ],
      "pair": [
       0,
       2
      ],
      "times": 2,
      "seat": 0
     }
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "28:2",
      "guide": "Oliver the ghost",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "28:color-cauldron-followup-2",
      "tier": "Adventurer",
      "guide": "Oliver the ghost"
     }
    }
   }
  ]
 },
 {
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
  "ending": "All thirty students are safe, all twelve spells are restored, and the headmaster is back. The forbidden thirteenth spell has become a promise: magic works best when it is shared.\n\nAt graduation, the headmaster names you the Legendary Magicians of Moonstone Academy. Professor Pickles gets a diploma. His hat gets one too.\n\nIt graduates in Running Away.\n\nPickles sighs. “At least SOMEBODY finished their homework.” The hat bows, puts on its tiny shoes and runs off again!",
  "scenes": [
   {
    "id": "wand",
    "title": "Welcome to Moonstone Academy",
    "story": "Once every hundred years, Moonstone Academy appears. Tonight its headmaster has vanished, twelve spells have been stolen, and thirty students have been transformed. Four forbidden classrooms are sealed.\n\nA tiny purple dragon with glasses lands on a magical toothbrush. “Professor Pickles! My homework turned into a frog!”\n\nChoose your wand. Every wand can learn all six abilities.",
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
    "story": "The second forbidden classroom is dark. Pickles’ six tails are full of static.\n\nHe notices tile 6 is broken and casts a repair spell. It is now a working corner tile. Connect the circuit to switch on the classroom.",
    "after": "The circuit lights up! Five students are safe. Learn Thunder, Lightning Strike and Speed of Thunder. Pickles’ hair stands straight up.",
    "puzzle": {
     "type": "rotation",
     "prompt": "Rotate each tile to connect IN at the left of tile 1 to OUT at the right of tile 9. Paths must touch on both sides.",
     "activityHints": [
      "Start with the tile at IN. Find the next edge that can connect.",
      "Trace a continuous path. The repaired corner can turn the path toward another tile."
     ],
     "fixed": true,
     "ports": [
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
       2,
       3
      ],
      [
       0,
       2
      ],
      [
       0,
       1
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
      1,
      3,
      2,
      1,
      3,
      1,
      2,
      1
     ],
     "endpoints": {
      "startIcon": "🔋",
      "startAria": "Battery entrance, left of tile 1",
      "endIcon": "💡",
      "endAria": "Lamp exit, right of tile 9",
      "endOnAria": "Lamp on, right of tile 9",
      "captionIn": "🔋 IN · tile 1",
      "captionOut": "💡 OUT · tile 9",
      "captionOutOn": "💡 LIT · tile 9"
     }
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
    "widgetCopy": {
     "showCircuitEndpoints": true,
     "circuitIn": "IN · tile 1",
     "circuitOut": "OUT · tile 9",
     "circuitOutOn": "OUT · connected"
    }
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
     "prompt": "Make your secret letter with your body without speaking. Can your friend guess it? Don’t let your friend peek!",
     "poseTip": "Bend both elbows up and out. Point your hands toward the middle to make the zigzag of an M.",
     "fixed": true
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "letter-charades",
       "letter": "T",
       "prompt": "Make your secret letter with your body without speaking. Can your friend guess it? Don’t let your friend peek!",
       "poseTip": "Stand tall with feet together and stretch both arms straight out to the sides.",
       "fixed": true
      },
      {
       "type": "letter-charades",
       "letter": "Y",
       "prompt": "Make your secret letter with your body without speaking. Can your friend guess it? Don’t let your friend peek!",
       "poseTip": "Stand tall with feet together and reach both arms up and out like a fork.",
       "fixed": true
      },
      {
       "type": "letter-charades",
       "letter": "X",
       "prompt": "Make your secret letter with your body without speaking. Can your friend guess it? Don’t let your friend peek!",
       "poseTip": "Stand with feet apart and stretch both arms up and out to make four wide points.",
       "fixed": true
      },
      {
       "type": "letter-charades",
       "letter": "K",
       "prompt": "Make your secret letter with your body without speaking. Can your friend guess it? Don’t let your friend peek!",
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
     "prompt": "Inspect the golden mask, the feather and the secret-passage record. Which teacher fits every clue?",
     "displayMode": "single",
     "objects": [
      {
       "id": "mask",
       "label": "Golden mask",
       "icon": "🎭",
       "text": "The mask has a crescent-shaped clasp.",
       "group": "evidence"
      },
      {
       "id": "feather",
       "label": "Dropped feather",
       "icon": "🪶",
       "text": "A golden feather fell from the wizard’s cloak outside the library.",
       "group": "evidence"
      },
      {
       "id": "passage",
       "label": "Passage record",
       "icon": "📜",
       "text": "Only a teacher with a silver passage seal could enter the headmaster’s hidden room.",
       "group": "evidence"
      },
      {
       "id": "quill",
       "label": "Professor Quill",
       "icon": "🧙",
       "text": "Crescent clasp, golden-feather cloak, silver passage seal.",
       "group": "suspect",
       "shortLabel": "Quill"
      },
      {
       "id": "moss",
       "label": "Teacher Moss",
       "icon": "🧙",
       "text": "Crescent clasp, green-leaf cloak, silver passage seal.",
       "group": "suspect",
       "shortLabel": "Moss"
      },
      {
       "id": "ember",
       "label": "Professor Ember",
       "icon": "🧙",
       "text": "Sun-shaped clasp, golden-feather cloak, silver passage seal.",
       "group": "suspect",
       "shortLabel": "Ember"
      },
      {
       "id": "mist",
       "label": "Professor Mist",
       "icon": "🧙",
       "text": "Crescent clasp, golden-feather cloak, bronze passage seal.",
       "group": "suspect",
       "shortLabel": "Mist"
      }
     ],
     "fields": [
      {
       "id": "teacher",
       "kind": "choice",
       "label": "Who is the masked wizard?",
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
     "groups": [
      {
       "id": "evidence",
       "label": "Evidence"
      },
      {
       "id": "suspect",
       "label": "Suspects"
      }
     ]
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
    "story": "At graduation, Pickles tries a celebration spell. His hat grows legs, runs away and hides behind a magical wall!\n\n“Not again!” He needs a view from above to find the hat.",
    "after": "Pickles flies above the wall. The hat has put on two tiny shoes and enrolled itself in school.",
    "puzzle": {
     "type": "tower-view",
     "prompt": "Pickles must look at the wall from above. Paint every square where a cube would appear in the view from above.",
     "activityHints": [
      "Imagine looking straight down from the ceiling.",
      "A tall stack and a short stack each cover one square when viewed from above."
     ],
     "fixed": true,
     "width": 3,
     "height": 3,
     "maxHeight": 2,
     "direction": "top",
     "hideHeights": true,
     "authoredHeights": [
      [
       2,
       1,
       0
      ],
      [
       1,
       0,
       2
      ],
      [
       1,
       1,
       0
      ]
     ],
     "heights": [
      [
       1,
       1,
       0
      ],
      [
       1,
       0,
       2
      ],
      [
       2,
       1,
       0
      ]
     ],
     "activityVersion": "reflection-a|8:together",
     "varietyVersion": "reflection-a|8:together"
    },
    "generator": {
     "fixed": true
    }
   }
  ]
 },
 {
  "id": 9,
  "title": "The Moonbase Mail Run",
  "subtitle": "Deliver special letters on the moon.",
  "icon": "🚀",
  "color": "#426e9d",
  "rating": "Explorer",
  "guide": "Nia the astronaut mouse",
  "ending": "Every moon letter reaches its home. The robot opens its friend’s reply.\n\n“Found Nia’s moon boot! We’re using it as a flowerpot. The moon daisies love it.”\n\nNia looks down at her sock. “Could they post it back before lunch?”",
  "scenes": [
   {
    "id": "mailbags",
    "title": "A rocket full of letters",
    "story": "Nia floats past wearing one enormous moon boot. “The other boot is delivering itself!” Help sort the mail.",
    "puzzle": {
     "type": "number",
     "prompt": "There are 4 mailbags with 6 letters each. How many letters altogether?",
     "answer": 24,
     "dynamicMath": {
      "kind": "multiply",
      "noun": "letters",
      "container": "mailbags"
     }
    },
    "after": "The delivery rocket has room for every letter.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "9:0",
      "guide": "Nia the astronaut mouse",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "9:mailbags",
      "tier": "Explorer",
      "guide": "Nia the astronaut mouse"
     }
    }
   },
   {
    "id": "cargo",
    "title": "The cargo checklist",
    "story": "A robot wants to remember the cargo before the airlock closes. Study together, then hide the list.",
    "puzzle": {
     "type": "memory",
     "prompt": "Look at the objects. Say them together, then hide them and recall them in order. You can look again anytime.",
     "items": [
      "moon",
      "boot",
      "flag",
      "star"
     ],
     "answer": [
      "moon",
      "boot",
      "flag",
      "star"
     ],
     "memoryBank": [
      "moon",
      "boot",
      "flag",
      "star",
      "ship",
      "rock",
      "map",
      "dish",
      "bolt",
      "lamp",
      "rope",
      "ring"
     ]
    },
    "after": "The cargo is checked. The robot gives a cheerful beep.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "9:1",
      "guide": "Nia the astronaut mouse",
      "instructionSequence": true
     },
     "solo": {
      "namespace": "9:cargo",
      "kind": "number-recall",
      "story": "Nia’s cargo scanner flashes the crate numbers. Memorize their order before hiding the scanner display.",
      "level": {
       "count": 3,
       "min": 1,
       "max": 9
      }
     },
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "9:cargo",
      "tier": "Explorer",
      "guide": "Nia the astronaut mouse"
     }
    }
   },
   {
    "id": "snacks",
    "title": "Snacks for the crew",
    "story": "Even an astronaut mouse needs a snack break. Help every crew member get a fair share.",
    "puzzle": {
     "type": "number",
     "prompt": "Share 24 snacks equally among 6 lunchboxes. How many snacks per group?",
     "answer": 4,
     "dynamicMath": {
      "kind": "divide",
      "noun": "snacks",
      "container": "lunchboxes"
     }
    },
    "after": "No astronaut is left out.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "9:2",
      "guide": "Nia the astronaut mouse",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "9:snacks",
      "tier": "Explorer",
      "guide": "Nia the astronaut mouse"
     }
    }
   },
   {
    "id": "friend",
    "title": "The Moonbeam Relay",
    "story": "The little robot has a letter for its friend, but the transmitter cannot reach the satellite directly. Nia finds two adjustable reflectors.\n\n“While we’re looking,” she says, “has anyone seen my other moon boot?”",
    "puzzle": {
     "type": "reflector-relay",
     "fixed": true,
     "prompt": "Turn the reflectors, then test the beam. Send the transmitter’s signal to the receiver.",
     "width": 5,
     "height": 5,
     "source": [
      0,
      3
     ],
     "direction": [
      1,
      0
     ],
     "receiver": [
      4,
      1
     ],
     "reflectors": [
      {
       "id": "lower",
       "position": [
        2,
        3
       ],
       "initial": "\\"
      },
      {
       "id": "upper",
       "position": [
        2,
        1
       ],
       "initial": "\\"
      }
     ],
     "activityHints": [
      "Think about where each diagonal sends a beam coming from the left.",
      "Follow the beam one straight section at a time.",
      "The first reflector needs to send the beam toward the other reflector."
     ]
    },
    "after": "The beam reaches the satellite. The robot slides its letter into the transmitter.\n\n“Ready for the next shared signal!”",
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "launch",
    "title": "Synchronize the Satellites",
    "story": "Both satellites sent a startup test together at beat 1. Now they must send the robot’s letter together on their next shared transmission.",
    "puzzle": {
     "type": "periodic-sync",
     "fixed": true,
     "prompt": "After their first simultaneous transmission, at which beat will the satellites next transmit together? Predict the beat, then run the signals.",
     "answerLabel": "Next shared beat",
     "afterBeat": 1,
     "signals": [
      {
       "id": "A",
       "label": "Satellite A",
       "icon": "🛰️",
       "color": "#3f8dab",
       "first": 1,
       "interval": 3
      },
      {
       "id": "B",
       "label": "Satellite B",
       "icon": "🛰️",
       "color": "#9970ba",
       "first": 1,
       "interval": 4
      }
     ],
     "activityHints": [
      "Start at each satellite’s first beat and make jumps of its interval.",
      "Look for a beat that appears in both patterns.",
      "Their opening transmission was just a test. You need the next shared beat after that."
     ]
    },
    "after": "The satellites send together. The robot’s letter reaches its friend!\n\nA reply arrives: “About Nia’s missing moon boot…”",
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   }
  ]
 },
 {
  "id": 10,
  "title": "The Firefly Forest",
  "subtitle": "Follow the lights through the forest.",
  "icon": "🌳",
  "color": "#387d55",
  "rating": "Explorer",
  "guide": "Flick the firefly",
  "ending": "The parade reaches the hollow-tree village. Everyone shares a warm picnic, and Flick lights a tiny lantern just for your team.",
  "scenes": [
   {
    "id": "pattern",
    "title": "The flashing trail",
    "story": "Flick blinks in patterns because talking with a mouth full of pollen is difficult. Follow the next flash.",
    "puzzle": {
     "type": "number",
     "prompt": "What comes next? 3, 7, 11, 15, 19, __",
     "answer": 23,
     "dynamicMath": {
      "kind": "pattern",
      "noun": "lights",
      "container": "branches"
     }
    },
    "after": "The trail lights up between the ferns.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "10:0",
      "guide": "Flick the firefly",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "10:pattern",
      "tier": "Explorer",
      "guide": "Flick the firefly"
     }
    }
   },
   {
    "id": "seeds",
    "title": "The seed picnic",
    "story": "The beetles brought enough seeds, but their baskets are mixed up. Share the picnic fairly.",
    "puzzle": {
     "type": "number",
     "prompt": "Share 24 seeds equally among 6 baskets. How many seeds per group?",
     "answer": 4,
     "dynamicMath": {
      "kind": "divide",
      "noun": "seeds",
      "container": "baskets"
     }
    },
    "after": "Every little beetle gets a picnic basket.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "10:1",
      "guide": "Flick the firefly",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "10:seeds",
      "tier": "Explorer",
      "guide": "Flick the firefly"
     }
    }
   },
   {
    "id": "bridge",
    "title": "The leaf bridge",
    "story": "A sign says: “Moss, Oak, Fern, Pine.” Step on the leaf names in that order.",
    "puzzle": {
     "type": "sequence",
     "prompt": "Type or tap the leaf names in the sign’s order.",
     "answer": [
      "Moss",
      "Oak",
      "Fern",
      "Pine"
     ]
    },
    "after": "The leaf bridge unfolds without a wobble.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "10:2",
      "guide": "Flick the firefly",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "dates",
      "namespace": "10:bridge",
      "tier": "Explorer",
      "level": 0
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "10:bridge",
      "tier": "Explorer",
      "guide": "Flick the firefly"
     }
    }
   },
   {
    "id": "path",
    "title": "The River Ferry",
    "story": "A fox, a rabbit and a basket of carrots wait beside the river. Flick pilots a very small ferry.\n\nThe fox keeps starting games of chase. The rabbit keeps unpacking the carrots.",
    "puzzle": {
     "type": "crossing",
     "fixed": true,
     "prompt": "Ferry everyone and the carrots across the river. Flick always operates the ferry and may cross alone.",
     "items": [
      {
       "id": "fox",
       "label": "Fox",
       "icon": "🦊"
      },
      {
       "id": "rabbit",
       "label": "Rabbit",
       "icon": "🐇"
      },
      {
       "id": "carrots",
       "label": "Carrots",
       "icon": "🥕"
      }
     ],
     "operator": {
      "label": "Flick",
      "icon": "✨"
     },
     "vehicleIcon": "⛵",
     "maxPassengers": 1,
     "allowEmpty": true,
     "actionLabel": "Cross the river",
     "forbiddenPairs": [
      {
       "items": [
        "fox",
        "rabbit"
       ],
       "message": "Those two would start a game of chase without Flick! Choose a crossing that keeps them supervised."
      },
      {
       "items": [
        "rabbit",
        "carrots"
       ],
       "message": "Rabbit would start an unplanned picnic! Flick needs to stay nearby."
      }
     ],
     "factClues": [
      "The ferry carries Flick and at most one other passenger or item.",
      "Do not leave Fox and Rabbit together without Flick.",
      "Do not leave Rabbit and the carrots together without Flick."
     ],
     "activityHints": [
      "Who needs supervision on both sides of the river?",
      "A return crossing can be useful even when nobody new comes along.",
      "You can bring a passenger back if it helps keep the banks peaceful."
     ]
    },
    "after": "The fox, rabbit and carrots reach the far bank. A sleepy snail points out a shortcut beneath a mushroom.\n\n“No racing on the ferry!” Flick calls after the fox.",
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "parade",
    "title": "The lantern parade",
    "story": "Invent a silent lantern signal for the next group of travelers.",
    "puzzle": {
     "type": "physical",
     "prompt": "Make a celebration together. Small gestures, drawings, and solo pretend friends all count.",
     "tasks": [
      "Invent a firefly signal with a finger, wave, or drawing.",
      "Lead a tiny seated or walking parade. Solo: use pretend friends.",
      "Invite the slowest parade member to lead the last step."
     ]
    },
    "after": "Your signal guides the whole parade home.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "10:4",
      "guide": "Flick the firefly",
      "instructionSequence": true
     },
     "solo": {
      "namespace": "10:parade",
      "kind": "poses",
      "pool": [
       "star",
       "heart",
       "mountain",
       "butterfly",
       "magician",
       "robot"
      ]
     },
     "variation": {
      "family": "variety",
      "kind": "letter",
      "letters": [
       "T",
       "Y",
       "X"
      ],
      "onlyPoses": true,
      "namespace": "10:parade",
      "tier": "Explorer",
      "level": 0
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "10:parade",
      "tier": "Explorer",
      "guide": "Flick the firefly"
     }
    }
   }
  ]
 },
 {
  "id": 31,
  "title": "The Snowflake Letter",
  "subtitle": "Decode a magical letter to winter.",
  "icon": "❄️",
  "color": "#497c78",
  "rating": "Legendary 🔥🔥",
  "guide": "Professor Pickles",
  "ending": "The snowflake address sparkles across the sky. Winter replies with a soft flurry and a promise to keep every doorstep clear.",
  "scenes": [
   {
    "id": "frost-fold",
    "title": "The Snowflake Letter",
    "story": "A frost sprite folds a sheet of magical paper and punches two holes. The unfolded pattern is the address on a letter to winter. Predict the whole pattern before opening the sheet.",
    "after": "The first puzzle is solved. Your new clue leads to the snow-mail trail.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "frost-fold"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "31:0",
      "guide": "Professor Pickles",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "31:frost-fold",
      "tier": "Legendary",
      "guide": "Professor Pickles"
     }
    }
   },
   {
    "id": "frost-fold-followup-1",
    "title": "The snow-mail trail",
    "story": "The unfolded letter points through a snowy maze. Find a clear path.",
    "after": "That challenge is complete. One more clue is waiting.",
    "puzzle": {
     "type": "maze",
     "prompt": "Guide the paw to the gem through the clear squares. Use direction buttons or arrow keys. Walls cannot be crossed.",
     "width": 5,
     "height": 5,
     "start": [
      0,
      0
     ],
     "end": [
      4,
      4
     ],
     "walls": [
      [
       1,
       1
      ],
      [
       2,
       1
      ],
      [
       3,
       1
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
       3,
       3
      ]
     ]
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "31:1",
      "guide": "Professor Pickles",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "path",
      "namespace": "31:frost-fold-followup-1",
      "tier": "Legendary",
      "level": 3
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "31:frost-fold-followup-1",
      "tier": "Legendary",
      "guide": "Professor Pickles"
     }
    }
   },
   {
    "id": "frost-fold-followup-2",
    "title": "The winter rune seal",
    "story": "Restore the balanced number seal that keeps the letter warm.",
    "after": "The snowflake address sparkles across the sky. Winter replies with a soft flurry and a promise to keep every doorstep clear.",
    "puzzle": {
     "type": "grid",
     "prompt": "Complete the nine-square rune seal. Use 1–9 once each. Every row, column and diagonal must total 15.",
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
     ],
     "givens": [
      8,
      0,
      0,
      0,
      5,
      0,
      0,
      0,
      2
     ]
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "31:2",
      "guide": "Professor Pickles",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "view",
      "side": "back",
      "namespace": "31:frost-fold-followup-2",
      "tier": "Legendary",
      "level": 3
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "31:frost-fold-followup-2",
      "tier": "Legendary",
      "guide": "Professor Pickles"
     }
    }
   }
  ]
 },
 {
  "id": 11,
  "title": "The Penguin Post Office",
  "subtitle": "Deliver snow mail and rescue a seal.",
  "icon": "🐧",
  "color": "#347c94",
  "rating": "Explorer",
  "guide": "Pip the penguin postmaster",
  "ending": "The seal family is together again. Pip opens a cozy snow café, where every explorer gets a pretend mug of warm cocoa.",
  "scenes": [
   {
    "id": "stamps",
    "title": "The slippery stamp desk",
    "story": "Pip slides into a pile of envelopes. “Excellent filing system!” Count the stamps before they slide away.",
    "puzzle": {
     "type": "number",
     "prompt": "There are 4 sheets with 6 stamps each. How many stamps altogether?",
     "answer": 24,
     "dynamicMath": {
      "kind": "multiply",
      "noun": "stamps",
      "container": "sheets"
     }
    },
    "after": "The letters have all the stamps they need.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "11:0",
      "guide": "Pip the penguin postmaster",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "11:stamps",
      "tier": "Explorer",
      "guide": "Pip the penguin postmaster"
     }
    }
   },
   {
    "id": "packing",
    "title": "The sled checklist",
    "story": "Remember the sled supplies so nothing gets left on the ice.",
    "puzzle": {
     "type": "memory",
     "prompt": "Look at the objects. Say them together, then hide them and recall them in order. You can look again anytime.",
     "items": [
      "hat",
      "fish",
      "rope",
      "bell",
      "map"
     ],
     "answer": [
      "hat",
      "fish",
      "rope",
      "bell",
      "map"
     ],
     "memoryBank": [
      "hat",
      "fish",
      "rope",
      "bell",
      "map",
      "sled",
      "boot",
      "flag",
      "sock",
      "cup",
      "star",
      "coin"
     ]
    },
    "after": "The sled is packed snugly.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "11:1",
      "guide": "Pip the penguin postmaster",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "11:packing",
      "tier": "Explorer",
      "guide": "Pip the penguin postmaster"
     }
    }
   },
   {
    "id": "cocoa",
    "title": "Warm cocoa for everyone",
    "story": "A seal family has made pretend cocoa for the helpers. Work out the fair share.",
    "puzzle": {
     "type": "number",
     "prompt": "Share 24 marshmallows equally among 6 mugs. How many marshmallows per group?",
     "answer": 4,
     "dynamicMath": {
      "kind": "divide",
      "noun": "marshmallows",
      "container": "mugs"
     }
    },
    "after": "The helpers are warm and ready to go.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "11:2",
      "guide": "Pip the penguin postmaster",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "11:cocoa",
      "tier": "Explorer",
      "guide": "Pip the penguin postmaster"
     }
    }
   },
   {
    "id": "sign",
    "title": "The Wobbly Sled",
    "story": "Pip loads six parcels onto a wobbly sled. The seal family is waiting, but the sled keeps leaning sideways.",
    "puzzle": {
     "type": "equal-distribution",
     "fixed": true,
     "prompt": "Put exactly three parcels on each side of the sled. Both sides must have the same total weight.",
     "items": [
      {
       "id": "parcel-1",
       "label": "1 points",
       "icon": "📦",
       "weight": 1
      },
      {
       "id": "parcel-2",
       "label": "2 points",
       "icon": "📦",
       "weight": 2
      },
      {
       "id": "parcel-3",
       "label": "3 points",
       "icon": "📦",
       "weight": 3
      },
      {
       "id": "parcel-4",
       "label": "4 points",
       "icon": "📦",
       "weight": 4
      },
      {
       "id": "parcel-5",
       "label": "5 points",
       "icon": "📦",
       "weight": 5
      },
      {
       "id": "parcel-7",
       "label": "7 points",
       "icon": "📦",
       "weight": 7
      }
     ],
     "slotsPerSide": 3,
     "activityHints": [
      "Both the number of parcels and their weights matter.",
      "Think about what a fair share of all the weight would be.",
      "Try two partners for the heaviest parcel, then compare the other side."
     ],
     "solvedRider": {
      "icon": "🐧",
      "side": 0
     }
    },
    "after": "The sled balances perfectly. Pip jumps aboard—and it tilts again.\n\n“Oh. I forgot to weigh the penguin!”",
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "welcome",
    "title": "The Last Delivery",
    "story": "Pip reaches the delivery station with one final parcel. The seal family needs it before their snow café opens.",
    "puzzle": {
     "type": "timetable",
     "fixed": true,
     "prompt": "Which sled should Pip take?",
     "readyAt": 600,
     "deadline": 630,
     "columns": [
      {
       "key": "label",
       "label": "Sled"
      },
      {
       "key": "departure",
       "label": "Departure"
      },
      {
       "key": "arrival",
       "label": "Arrival"
      }
     ],
     "rows": [
      {
       "id": "A",
       "label": "A",
       "departure": 595,
       "arrival": 615
      },
      {
       "id": "B",
       "label": "B",
       "departure": 605,
       "arrival": 625
      },
      {
       "id": "C",
       "label": "C",
       "departure": 610,
       "arrival": 635
      }
     ],
     "factClues": [
      "Pip reaches the station at 10:00 AM.",
      "The parcel must arrive before 10:30 AM."
     ],
     "activityHints": [
      "Pip cannot catch a sled that has already left.",
      "Compare the arrival times with the café’s opening time.",
      "The chosen sled must fit both time requirements."
     ]
    },
    "after": "The final parcel arrives before the café opens. The seal family waves Pip inside, where cocoa is already waiting.",
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   }
  ]
 },
 {
  "id": 33,
  "title": "The Lantern Towers",
  "subtitle": "Light the way for a lost airship.",
  "icon": "🏯",
  "color": "#a0753c",
  "rating": "Legendary 🔥🔥",
  "guide": "Mango the monkey",
  "ending": "The towers send their signal with the smallest set of runes. A lost airship sees the lights and sails safely into town.",
  "scenes": [
   {
    "id": "tower-network",
    "title": "The Lantern Tower Signal",
    "story": "Five lantern towers are ready to send a welcome signal. Connected towers must use different runes, and the city has only a small rune supply. Find a clever way to reuse it.",
    "after": "The first puzzle is solved. Your new clue leads to the airship cable.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "tower-network"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "33:0",
      "guide": "Mango the monkey",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "33:tower-network",
      "tier": "Legendary",
      "guide": "Mango the monkey"
     }
    }
   },
   {
    "id": "tower-network-followup-1",
    "title": "The airship cable",
    "story": "Connect the signal cable so the lost airship can receive the tower message.",
    "after": "That challenge is complete. One more clue is waiting.",
    "puzzle": {
     "type": "rotation",
     "prompt": "Turn the rune tiles to connect IN on the left to OUT on the right. Every touching edge must connect.",
     "ports": [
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
       2,
       3
      ],
      [
       0,
       2
      ],
      [
       0,
       1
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
      1,
      3,
      2,
      1,
      3,
      1,
      2,
      1
     ],
     "answer": [
      1,
      0,
      0,
      2,
      1,
      2,
      0,
      0,
      1
     ]
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "33:1",
      "guide": "Mango the monkey",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "33:tower-network-followup-1",
      "tier": "Legendary",
      "guide": "Mango the monkey"
     }
    }
   },
   {
    "id": "tower-network-followup-2",
    "title": "The landing-pad seal",
    "story": "Balance the landing-pad numbers before the airship arrives.",
    "after": "The towers send their signal with the smallest set of runes. A lost airship sees the lights and sails safely into town.",
    "puzzle": {
     "type": "grid",
     "prompt": "Complete the nine-square rune seal. Use 1–9 once each. Every row, column and diagonal must total 15.",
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
     ],
     "givens": [
      8,
      0,
      0,
      0,
      5,
      0,
      0,
      0,
      2
     ]
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "33:2",
      "guide": "Mango the monkey",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "tiles",
      "namespace": "33:tower-network-followup-2",
      "tier": "Legendary",
      "level": 3
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "33:tower-network-followup-2",
      "tier": "Legendary",
      "guide": "Mango the monkey"
     }
    }
   }
  ]
 },
 {
  "id": 12,
  "title": "The Island That Disappears",
  "subtitle": "Find Captain Buttons’ treasure before the island vanishes.",
  "icon": "🏴‍☠️",
  "color": "#a36a35",
  "rating": "Adventurer",
  "guide": "Captain Buttons the otter",
  "ending": "Captain Buttons folds the three fake treasure maps into paper hats.\n\nA little crab librarian puts one on.\n\n“Shhh! This is a library!”\n\nCaptain Buttons whispers, “Arrr.”",
  "scenes": [
   {
    "id": "supplies",
    "title": "The One-Hour Island",
    "story": "Every morning, a mysterious island rises out of the sea. One hour later, it disappears again.\n\nCaptain Buttons left his favorite treasure chest there yesterday.\n\n“Quick! We need to get it back!”\n\nHelp the captain pack biscuits for the expedition.",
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
      "tier": "Adventurer",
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
      "tier": "Expert",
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
    "story": "Captain Buttons steps onto a path covered with magical slippery seaweed.\n\n“Whoa! I can’t stop sliding!”\n\nHelp him reach the treasure door.",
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
    "after": "The crew loads the chest onto a little cart.\n\nSuddenly, the exit door closes with a click.\n\nDING!\n\nThe dock bell rings a warning. It’s almost time for the island to disappear!",
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "island-escape-clues",
    "title": "The Forgotten Password",
    "story": "DING! The dock bell rings.\n\nThe exit door is locked!\n\n“Oh no! I set the password yesterday, but I can’t remember it!” says Captain Buttons.\n\nInspect the captain’s belongings to discover the password.",
    "puzzle": {
     "type": "inspection",
     "fixed": true,
     "prompt": "What is the door’s four-digit password?",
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
       "text": "Thanks for lending me Shells yesterday! I still have it at my house."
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
       "label": "Four-digit password"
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
    "after": "CLICK! The door swings open!\n\n“That’s it!” cries Captain Buttons. “Let’s get back to the ship!”\n\nThe crew escapes as the island gently sinks beneath the waves.",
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
 },
 {
  "id": 34,
  "title": "The Stone Bridge",
  "subtitle": "Build a bridge from matching stones.",
  "icon": "🪨",
  "color": "#477c9d",
  "rating": "Legendary 🔥🔥",
  "guide": "Detective Whiskers",
  "ending": "The bridge reaches the far bank. The sea creatures cross in a grateful procession, with the smallest crab carrying the biggest flag.",
  "scenes": [
   {
    "id": "stone-bridge",
    "title": "The Bridge of Matching Stones",
    "story": "Coral finds a river with numbered bridge stones on its bank. Build the longest matching crossing from 1 to 4 so as many stones as possible have a job.",
    "after": "The first puzzle is solved. Your new clue leads to the riverbank trail.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "stone-bridge"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "34:0",
      "guide": "Detective Whiskers",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "34:stone-bridge",
      "tier": "Legendary",
      "guide": "Detective Whiskers"
     }
    }
   },
   {
    "id": "stone-bridge-followup-1",
    "title": "The riverbank trail",
    "story": "Follow the clear bank trail to carry the bridge’s last flag home.",
    "after": "That challenge is complete. One more clue is waiting.",
    "puzzle": {
     "type": "maze",
     "prompt": "Guide the paw to the gem through the clear squares. Use direction buttons or arrow keys. Walls cannot be crossed.",
     "width": 5,
     "height": 5,
     "start": [
      0,
      0
     ],
     "end": [
      4,
      4
     ],
     "walls": [
      [
       1,
       1
      ],
      [
       2,
       1
      ],
      [
       3,
       1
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
       3,
       3
      ]
     ]
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "34:1",
      "guide": "Detective Whiskers",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "path",
      "namespace": "34:stone-bridge-followup-1",
      "tier": "Legendary",
      "level": 3
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "34:stone-bridge-followup-1",
      "tier": "Legendary",
      "guide": "Detective Whiskers"
     }
    }
   },
   {
    "id": "stone-bridge-followup-2",
    "title": "The bridge-builder’s cards",
    "story": "Arrange the number cards into a sentence that repairs the bridge sign.",
    "after": "The bridge reaches the far bank. The sea creatures cross in a grateful procession, with the smallest crab carrying the biggest flag.",
    "puzzle": {
     "type": "expression",
     "fixed": true,
     "prompt": "Use 1, 2, 3 once each to make 7. You may use +, −, ×, ÷ and brackets.",
     "operands": [
      1,
      2,
      3
     ],
     "target": 7,
     "solution": "1+2*3"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "34:2",
      "guide": "Detective Whiskers",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "layers",
      "args": [
       7,
       false
      ],
      "namespace": "34:stone-bridge-followup-2",
      "tier": "Legendary",
      "level": 3
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "34:stone-bridge-followup-2",
      "tier": "Legendary",
      "guide": "Detective Whiskers"
     }
    }
   }
  ]
 },
 {
  "id": 13,
  "title": "Dinosaur Valley Rescue",
  "subtitle": "Help a baby dinosaur find its family.",
  "icon": "🦕",
  "color": "#718b3e",
  "rating": "Adventurer",
  "guide": "Dot the tiny triceratops",
  "ending": "The baby joins its herd. Dot discovers that a tiny triceratops can be a very big helper, and the valley celebrates with a leaf picnic.",
  "scenes": [
   {
    "id": "tracks",
    "title": "The stepping-stone tracks",
    "story": "Dot finds a trail of number stones near the river. Follow the pattern without getting your pretend socks wet.",
    "puzzle": {
     "type": "number",
     "prompt": "What comes next? 3, 7, 11, 15, 19, __",
     "answer": 23,
     "dynamicMath": {
      "kind": "pattern",
      "noun": "tracks",
      "container": "stones"
     }
    },
    "after": "The trail leads to the nursery meadow.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "13:0",
      "guide": "Dot the tiny triceratops",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "reasoning",
      "kind": "pattern",
      "namespace": "13:tracks",
      "tier": "Adventurer",
      "level": 1
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "13:tracks",
      "tier": "Adventurer",
      "guide": "Dot the tiny triceratops"
     }
    }
   },
   {
    "id": "nests",
    "title": "The nest inspector",
    "story": "The hatchlings followed their numbered nest trail in the wrong direction. Remember the six numbers, then guide them back from the last nest to the first.",
    "puzzle": {
     "type": "memory",
     "prompt": "Look at the objects. Say them together, then hide them and recall them in order. You can look again anytime.",
     "items": [
      "leaf",
      "rock",
      "fern",
      "egg",
      "shell",
      "seed"
     ],
     "answer": [
      "leaf",
      "rock",
      "fern",
      "egg",
      "shell",
      "seed"
     ],
     "memoryBank": [
      "leaf",
      "rock",
      "fern",
      "egg",
      "shell",
      "seed",
      "pond",
      "tree",
      "rain",
      "sun",
      "mud",
      "bark"
     ]
    },
    "after": "The hatchlings waddle back to their nests in reverse order. Dot declares it a backwards parade.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "13:1",
      "guide": "Dot the tiny triceratops",
      "instructionSequence": true
     },
     "solo": {
      "namespace": "13:nests",
      "kind": "number-recall",
      "story": "The hatchlings followed their numbered nest trail in the wrong direction. Remember the six numbers, then guide them back from the last nest to the first.",
      "level": {
       "count": 6,
       "min": 1,
       "max": 49,
       "mixed": true
      },
      "recallMode": "backward",
      "activityHints": [
       "Remember the last number as your starting point.",
       "Rehearse the numbers from the end toward the beginning."
      ]
     },
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "13:nests",
      "tier": "Adventurer",
      "guide": "Dot the tiny triceratops"
     }
    },
    "stateVersion": 2
   },
   {
    "id": "snacks",
    "title": "A herd-sized picnic",
    "story": "The herd has plenty of leaves. Work out a fair share for the picnic baskets.",
    "puzzle": {
     "type": "number",
     "prompt": "Share 24 leaves equally among 6 baskets. How many leaves per group?",
     "answer": 4,
     "dynamicMath": {
      "kind": "divide",
      "noun": "leaves",
      "container": "baskets"
     }
    },
    "after": "The herd follows the picnic trail toward the baby.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "13:2",
      "guide": "Dot the tiny triceratops",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "13:snacks",
      "tier": "Adventurer",
      "guide": "Dot the tiny triceratops"
     }
    }
   },
   {
    "id": "keeper",
    "title": "The nursery key",
    "story": "Three friendly valley helpers guard the nursery key. Listen carefully to their clues. Ash says “Birch has the key.” Birch says “I do not have the key.” Cedar says “Ash does not have the key.” Exactly one tells the truth.",
    "puzzle": {
     "type": "logic",
     "prompt": "Only Ash, Birch, or Cedar has the key. Who has it?",
     "options": [
      "Ash",
      "Birch",
      "Cedar"
     ],
     "answers": [
      "Ash"
     ]
    },
    "after": "The nursery gate opens and the baby sees its family.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "13:3",
      "guide": "Dot the tiny triceratops",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "liar",
      "speakers": 3,
      "namespace": "13:keeper",
      "tier": "Adventurer",
      "level": 1
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "13:keeper",
      "tier": "Adventurer",
      "guide": "Dot the tiny triceratops"
     }
    }
   },
   {
    "id": "roar",
    "title": "A gentle victory roar",
    "story": "Make a friendly dinosaur welcome. Quiet roars and hand puppets count!",
    "puzzle": {
     "type": "physical",
     "prompt": "Make a celebration together. Small gestures, drawings, and solo pretend friends all count.",
     "tasks": [
      "Make a gentle dinosaur gesture or describe a dinosaur.",
      "Welcome the baby dinosaur back to its herd.",
      "Each explorer names one way the team helped. Solo: name two."
     ]
    },
    "after": "The whole herd welcomes your team.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "13:4",
      "guide": "Dot the tiny triceratops",
      "instructionSequence": true
     },
     "solo": {
      "namespace": "13:roar",
      "kind": "poses",
      "pool": [
       "rex",
       "tail",
       "hatchling",
       "dino-wings"
      ]
     },
     "variation": {
      "family": "variety",
      "kind": "balance",
      "pose": "flamingo",
      "onlyPoses": true,
      "namespace": "13:roar",
      "tier": "Adventurer",
      "level": 1
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "13:roar",
      "tier": "Adventurer",
      "guide": "Dot the tiny triceratops"
     }
    }
   }
  ]
 },
 {
  "id": 14,
  "title": "The Cloud Bakery",
  "subtitle": "Bake a magical picnic above the clouds.",
  "icon": "🧁",
  "color": "#a26d9d",
  "rating": "Adventurer",
  "guide": "Chef Puff the cloud cat",
  "ending": "The rain cloud brings a gentle rainbow. Chef Puff shares the picnic with every cloud, even the grumbly ones.",
  "scenes": [
   {
    "id": "trays",
    "title": "Buns above the clouds",
    "story": "Chef Puff keeps kneading the clouds instead of the dough. Count the buns on the baking trays.",
    "puzzle": {
     "type": "number",
     "prompt": "There are 4 trays with 6 buns each. How many buns altogether?",
     "answer": 24,
     "dynamicMath": {
      "kind": "multiply",
      "noun": "buns",
      "container": "trays"
     }
    },
    "after": "The sky ovens are ready.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "14:0",
      "guide": "Chef Puff the cloud cat",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "14:trays",
      "tier": "Adventurer",
      "guide": "Chef Puff the cloud cat"
     }
    }
   },
   {
    "id": "oven",
    "title": "The number-card oven",
    "story": "The oven accepts a number sentence instead of a key.",
    "puzzle": {
     "type": "expression",
     "prompt": "Use 2, 3, 4 once each to make 24.",
     "operands": [
      2,
      3,
      4
     ],
     "target": 24,
     "solution": "2*3*4"
    },
    "after": "The oven opens with a puff of cinnamon-scented steam.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "14:1",
      "guide": "Chef Puff the cloud cat",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "reasoning",
      "kind": "expression",
      "namespace": "14:oven",
      "tier": "Adventurer",
      "level": 1
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "14:oven",
      "tier": "Adventurer",
      "guide": "Chef Puff the cloud cat"
     }
    }
   },
   {
    "id": "recipe",
    "title": "The wandering recipe",
    "story": "Chef Puff’s recipe cards keep floating away. Remember their order before hiding them.",
    "puzzle": {
     "type": "memory",
     "prompt": "Look at the objects. Say them together, then hide them and recall them in order. You can look again anytime.",
     "items": [
      "flour",
      "milk",
      "egg",
      "jam",
      "pear",
      "mint"
     ],
     "answer": [
      "flour",
      "milk",
      "egg",
      "jam",
      "pear",
      "mint"
     ],
     "memoryBank": [
      "flour",
      "milk",
      "egg",
      "jam",
      "pear",
      "mint",
      "bun",
      "cake",
      "tea",
      "lime",
      "plum",
      "nut"
     ]
    },
    "after": "The recipe is saved from a passing breeze.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "14:2",
      "guide": "Chef Puff the cloud cat",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "reasoning",
      "kind": "recipe",
      "namespace": "14:recipe",
      "tier": "Adventurer",
      "level": 1
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "14:recipe",
      "tier": "Adventurer",
      "guide": "Chef Puff the cloud cat"
     }
    }
   },
   {
    "id": "rainbow",
    "title": "The rainbow icing",
    "story": "The icing card says Blue, Yellow, Red, Green. Follow it so the picnic banner matches.",
    "puzzle": {
     "type": "sequence",
     "prompt": "Type or tap the icing colors in the card’s order.",
     "answer": [
      "Blue",
      "Yellow",
      "Red",
      "Green"
     ]
    },
    "after": "The shy rain cloud peeks out from behind the bakery.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "14:3",
      "guide": "Chef Puff the cloud cat",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "reasoning",
      "kind": "icing",
      "namespace": "14:rainbow",
      "tier": "Adventurer",
      "level": 1
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "14:rainbow",
      "tier": "Adventurer",
      "guide": "Chef Puff the cloud cat"
     }
    }
   },
   {
    "id": "invite",
    "title": "A place at the picnic",
    "story": "Make an invitation that tells the shy cloud it belongs.",
    "puzzle": {
     "type": "physical",
     "prompt": "Make a celebration together. Small gestures, drawings, and solo pretend friends all count.",
     "tasks": [
      "Make an invitation for the shy rain cloud with words, gestures, or a drawing.",
      "Pretend to serve a cloud picnic.",
      "Give every cloud, including the grumbly one, a friendly welcome."
     ]
    },
    "after": "The cloud accepts and brings a rainbow.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "14:4",
      "guide": "Chef Puff the cloud cat",
      "instructionSequence": true
     },
     "solo": {
      "namespace": "14:invite",
      "kind": "reflection",
      "reflection": [
       "Choose or write an invitation for the shy rain cloud.",
       [
        "Please join our cloud picnic.",
        "There is a special seat for you.",
        "We would love to hear your story."
       ]
      ]
     },
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "14:invite",
      "tier": "Adventurer",
      "guide": "Chef Puff the cloud cat"
     }
    }
   }
  ]
 },
 {
  "id": 37,
  "title": "The Four Gate Festival",
  "subtitle": "Find the right gate for every creature.",
  "icon": "🚪",
  "color": "#a0753c",
  "rating": "Expert 🔥",
  "guide": "Mango the monkey",
  "ending": "Every creature reaches the festival. The gatekeepers hand your team a ribbon woven from four different welcome signs.",
  "scenes": [
   {
    "id": "creature-gates",
    "title": "The Four Gate Festival",
    "story": "Four friendly creatures have invitations to four magical gates. Each invitation has a different rule. Find a place for everyone without making anyone share a gate.",
    "after": "The first puzzle is solved. Your new clue leads to the gatekeeper’s compass.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "creature-gates"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "37:0",
      "guide": "Mango the monkey",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "37:creature-gates",
      "tier": "Expert",
      "guide": "Mango the monkey"
     }
    }
   },
   {
    "id": "creature-gates-followup-1",
    "title": "The gatekeeper’s compass",
    "story": "A gatekeeper has turned around several times. Work out the final heading.",
    "after": "That challenge is complete. One more clue is waiting.",
    "puzzle": {
     "type": "choice",
     "fixed": true,
     "prompt": "The messenger faces north. It turns right, then left, then left without walking. Which way does it face now?",
     "options": [
      "West",
      "North",
      "South",
      "East"
     ],
     "answers": [
      "West"
     ],
     "audit": {
      "kind": "turns",
      "facing": "North",
      "commands": [
       "R",
       "L",
       "L"
      ]
     }
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "37:1",
      "guide": "Mango the monkey",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "view",
      "side": "left",
      "namespace": "37:creature-gates-followup-1",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "37:creature-gates-followup-1",
      "tier": "Expert",
      "guide": "Mango the monkey"
     }
    }
   },
   {
    "id": "creature-gates-followup-2",
    "title": "The welcome procession",
    "story": "Line up the festival banners using all the clues.",
    "after": "Every creature reaches the festival. The gatekeepers hand your team a ribbon woven from four different welcome signs.",
    "puzzle": {
     "type": "sequence",
     "fixed": true,
     "prompt": "Arrange Sun, Moon, Leaf, Star. Sun is before Moon, but is not first. Star is immediately after Leaf. Moon is last. Type or tap the order.",
     "answer": [
      "Leaf",
      "Star",
      "Sun",
      "Moon"
     ],
     "audit": {
      "kind": "order",
      "names": [
       "Sun",
       "Moon",
       "Leaf",
       "Star"
      ],
      "rules": {
       "before": [
        "Sun",
        "Moon"
       ],
       "pair": [
        "Leaf",
        "Star"
       ],
       "notFirst": "Sun",
       "last": "Moon"
      }
     }
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "37:2",
      "guide": "Mango the monkey",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "random-balance",
      "namespace": "37:creature-gates-followup-2",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "37:creature-gates-followup-2",
      "tier": "Expert",
      "guide": "Mango the monkey"
     }
    }
   }
  ]
 },
 {
  "id": 15,
  "title": "The Clockwork City",
  "subtitle": "Fix the festival, one clever cog at a time.",
  "icon": "⚙️",
  "color": "#657d85",
  "rating": "Expert 🔥",
  "guide": "Cogsworth the clockwork hedgehog",
  "ending": "The festival bell rings a happy tune. Cogsworth replaces the city’s hurry-up signs with “There is time to help a friend.”",
  "scenes": [
   {
    "id": "parts",
    "title": "The missing cog delivery",
    "story": "Cogsworth has a screwdriver for a hat and a picnic fork for a tail. Count the spare parts.",
    "puzzle": {
     "type": "number",
     "prompt": "There are 4 boxes with 6 cogs each, plus 3 extra cogs. How many altogether?",
     "answer": 27,
     "dynamicMath": {
      "kind": "mix",
      "noun": "cogs",
      "container": "boxes"
     }
    },
    "after": "The repair cart has every part it needs.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "15:0",
      "guide": "Cogsworth the clockwork hedgehog",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "chain",
      "namespace": "15:parts",
      "tier": "Expert",
      "guide": "Cogsworth the clockwork hedgehog"
     }
    }
   },
   {
    "id": "power",
    "title": "The festival circuit",
    "story": "The bell’s power lines have turned around. Rotate the tiles to make a safe connection.",
    "puzzle": {
     "type": "rotation",
     "prompt": "Turn each tile to connect IN at the left of tile 1 to OUT at the right of tile 9. Paths must touch on both sides. Tap a tile to rotate it clockwise.",
     "ports": [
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
       2,
       3
      ],
      [
       0,
       2
      ],
      [
       0,
       1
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
      1,
      3,
      2,
      1,
      3,
      1,
      2,
      1
     ],
     "answer": [
      1,
      0,
      0,
      2,
      1,
      2,
      0,
      0,
      1
     ]
    },
    "after": "The festival lights blink back on.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "15:1",
      "guide": "Cogsworth the clockwork hedgehog",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "layers",
      "args": [
       6,
       true
      ],
      "namespace": "15:power",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "15:power",
      "tier": "Expert",
      "guide": "Cogsworth the clockwork hedgehog"
     }
    }
   },
   {
    "id": "lock",
    "title": "The workshop number lock",
    "story": "Three number cards can open the workshop. Use every card once.",
    "puzzle": {
     "type": "expression",
     "prompt": "Use 2, 4, 3 once each to make 24.",
     "operands": [
      2,
      4,
      3
     ],
     "target": 24,
     "solution": "2*4*3"
    },
    "after": "The workshop door slides open.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "15:2",
      "guide": "Cogsworth the clockwork hedgehog",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "reasoning",
      "kind": "expression",
      "namespace": "15:lock",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "15:lock",
      "tier": "Expert",
      "guide": "Cogsworth the clockwork hedgehog"
     }
    }
   },
   {
    "id": "keeper",
    "title": "The bell key",
    "story": "The workshop helpers disagree about the bell key. Ash says “Birch has the key.” Birch says “I do not have the key.” Cedar says “Ash does not have the key.” Exactly one tells the truth.",
    "puzzle": {
     "type": "logic",
     "prompt": "Only Ash, Birch, or Cedar has the key. Who has it?",
     "options": [
      "Ash",
      "Birch",
      "Cedar"
     ],
     "answers": [
      "Ash"
     ]
    },
    "after": "The right helper hands you the bell key.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "15:3",
      "guide": "Cogsworth the clockwork hedgehog",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "liar",
      "speakers": 4,
      "namespace": "15:keeper",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "15:keeper",
      "tier": "Expert",
      "guide": "Cogsworth the clockwork hedgehog"
     }
    }
   },
   {
    "id": "festival",
    "title": "A festival for every speed",
    "story": "Celebrate slowly enough for the smallest clockwork mouse to join.",
    "puzzle": {
     "type": "physical",
     "prompt": "Make a celebration together. Small gestures, drawings, and solo pretend friends all count.",
     "tasks": [
      "Act or describe a slow, friendly robot.",
      "Make a gentle pretend bell sound or a silent bell gesture.",
      "Invent a way the smallest robot can join the festival."
     ]
    },
    "after": "Cogsworth starts the everyone-is-welcome festival.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "15:4",
      "guide": "Cogsworth the clockwork hedgehog",
      "instructionSequence": true
     },
     "solo": {
      "namespace": "15:festival",
      "kind": "poses",
      "pool": [
       "robot",
       "robot-wave",
       "robot-freeze",
       "robot-button"
      ]
     },
     "variation": {
      "family": "variety",
      "kind": "balance",
      "pose": "airplane",
      "onlyPoses": true,
      "namespace": "15:festival",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "15:festival",
      "tier": "Expert",
      "guide": "Cogsworth the clockwork hedgehog"
     }
    }
   }
  ]
 },
 {
  "id": 38,
  "title": "The Naughty Baby Dragons",
  "subtitle": "Catch the mischievous hatchlings before bedtime.",
  "icon": "🍼",
  "color": "#477c9d",
  "rating": "Expert 🔥",
  "guide": "Professor Pickles",
  "ending": "Professor Pickles whispers, “Perfectly quiet!”\n\nThen the feather lands on his nose again.\n\n“ACHOO!”\n\nAll five dragons puff out little rings of glitter.\n\nPickles looks for his glasses.\n\nThey’re sitting on top of his hat. He’s been looking through two holes in a blanket!",
  "scenes": [
   {
    "id": "dragon-hiding-clues",
    "title": "Where Is Pipkin?",
    "story": "Professor Pickles looks after five baby dragons. But today, everything is going wrong!\n\nOne dragon is trying to wear his glasses case. Another is chewing his slippers. Two are chasing each other around the nursery.\n\nAnd the smallest dragon has disappeared!\n\n“Pipkin! Where are you?” cries Professor Pickles.\n\nHelp Pickles figure out where to look.",
    "puzzle": {
     "type": "inspection",
     "fixed": true,
     "prompt": "Where should Professor Pickles look for Pipkin? Choose the most promising place to look.",
     "objects": [
      {
       "id": "basket",
       "label": "Blanket basket",
       "icon": "🧺",
       "text": "The blankets are warm. There are tiny pieces of apple peel inside."
      },
      {
       "id": "diary",
       "label": "Pipkin’s diary",
       "icon": "📓",
       "text": "I hate cold places! I always curl up somewhere warm."
      },
      {
       "id": "bench",
       "label": "Garden bench",
       "icon": "🪑",
       "text": "The stone bench is cold. There are tiny pieces of apple peel underneath."
      },
      {
       "id": "snacks",
       "label": "Snack chart",
       "icon": "🥕",
       "text": "Pipkin loves apples. Ember loves carrots. The other dragons love crackers."
      },
      {
       "id": "glasses",
       "label": "Glasses case",
       "icon": "👓",
       "text": "The glasses are missing. A blue ribbon is inside."
      },
      {
       "id": "cupboard",
       "label": "Toy cupboard",
       "icon": "🧸",
       "text": "The sunshine has made the cupboard warm. There are cracker crumbs inside."
      }
     ],
     "fields": [
      {
       "id": "hiding",
       "kind": "choice",
       "label": "The most promising hiding place",
       "options": [
        {
         "id": "cupboard",
         "label": "Toy cupboard",
         "icon": "🧸"
        },
        {
         "id": "bench",
         "label": "Garden bench",
         "icon": "🪑"
        },
        {
         "id": "basket",
         "label": "Blanket basket",
         "icon": "🧺"
        }
       ]
      }
     ],
     "answer": {
      "hiding": "basket"
     },
     "hints": [
      "Have you inspected all the objects? Find out what Pipkin likes.",
      "Read Pipkin’s diary and the snack chart.",
      "Compare the warmth and snack clues at each hiding place."
     ],
     "displayMode": "single"
    },
    "after": "Pipkin pops out, yawns and sneezes a little puff of glitter.\n\nMeanwhile, the other dragons have rolled all their magical warming eggs out of their beds! The eggs cracked when they hit the floor, so Pickles needs replacements.",
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "dragon-trade",
    "title": "The Warm Egg Shop",
    "story": "The baby dragons need magical warm eggs to keep their beds cozy. These are warming stones shaped like eggs, not living dragon eggs.\n\nProfessor Pickles visits a magical shop with 17 sparks in his pocket.",
    "after": "Pickles brings the eggs home. There is even one spare!\n\nUnfortunately, Ember thinks the spare egg is a ball and starts rolling it around the nursery.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "dragon-trade"
    },
    "generator": {
     "fixed": true
    },
    "instruction": "Trade sparks for moons, then moons for magical warm eggs. Get as many warm eggs as possible. Unused supplies are allowed.",
    "widgetCopy": {
     "resourceNames": {
      "spark": "sparks",
      "moon": "moons",
      "egg": "warm eggs"
     },
     "eggName": "warm egg"
    }
   },
   {
    "id": "dragon-scale",
    "title": "The Feather Shield",
    "story": "The baby dragons are throwing their toys everywhere!\n\nPickles needs to open a magical shield above the nursery. To activate it, the scales must balance.",
    "after": "The shield opens just in time to catch the rolling egg.\n\nBut a loose feather floats down and lands on Pickles’ nose.\n\n“ACHOO!”\n\nThe dragons laugh and race into the bathroom.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "dragon-scale"
    },
    "generator": {
     "fixed": true
    },
    "instruction": "Use the balance rules to work out how many feathers balance two suns and one moon."
   },
   {
    "id": "dragon-trade-followup-1",
    "title": "The Magical Bubble Bath",
    "story": "The baby dragons love bubble baths. But the magical bubble maker only works when water arrives from all three tanks at the same time.",
    "puzzle": {
     "type": "water-sync",
     "fixed": true,
     "prompt": "Water travels one marked section every beat. Choose when to open each tank so that all three streams arrive together.",
     "pipes": [
      {
       "id": "A",
       "path": [
        [
         0,
         3
        ],
        [
         1,
         3
        ],
        [
         1,
         4
        ],
        [
         2,
         4
        ],
        [
         2,
         5
        ],
        [
         3,
         5
        ],
        [
         3,
         6
        ],
        [
         4,
         6
        ],
        [
         5,
         6
        ]
       ]
      },
      {
       "id": "B",
       "path": [
        [
         5,
         1
        ],
        [
         5,
         2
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
         5,
         5
        ],
        [
         5,
         6
        ]
       ]
      },
      {
       "id": "C",
       "path": [
        [
         8,
         6
        ],
        [
         7,
         6
        ],
        [
         6,
         6
        ],
        [
         5,
         6
        ]
       ]
      }
     ],
     "releaseRange": [
      1,
      6
     ],
     "activityHints": [
      "Count how many sections the water must travel through in each pipe.",
      "Which tank needs to release its water first?",
      "Water in a shorter pipe must start later if it is to arrive at the same time."
     ],
     "engineLabel": "Bubble maker",
     "engineIcon": "🫧"
    },
    "after": "The magical bubble maker hums into life.\n\n“Bubbles ready!” says Pickles. “Now we need exactly four litres of bath water.”",
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "dragon-bath-jugs",
    "title": "The Perfect Bath",
    "story": "The bubble maker is ready, but the bath needs exactly 4 L of water.\n\n“Not a teaspoon more!” says Pickles, standing well back from the dragons.",
    "puzzle": {
     "type": "jug",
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
     },
     "prompt": "Container A holds 5 liters, and container B holds 3 liters. Your goal is to get exactly 4 liters of bath water in container A.\n\nYou may fill either container, empty it, or pour water from one container into the other. When pouring, continue until one container is empty or the other is full.",
     "activityHints": [
      "Try creating a smaller amount left over after a pour.",
      "Think about empty space as well as water.",
      "Keep track of what remains when a full container fills the other."
     ]
    },
    "after": "The bath is perfect! The machine produces hundreds of bubbles.\n\nOne dragon disappears inside an enormous bubble and floats gently toward the ceiling.\n\n“Bath time is over!” cries Pickles.",
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "dragon-trade-followup-2",
    "title": "The Magical Blanket Cupboard",
    "story": "The dragons are finally clean. Now they need their blankets.\n\nBut the cupboard has six magical lights and four switches. Every switch changes several lights at once.",
    "puzzle": {
     "type": "linked-switches",
     "fixed": true,
     "prompt": "Turn on all six lights to open the cupboard.",
     "initial": [
      true,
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
        2,
        3
       ]
      },
      {
       "id": "C",
       "affects": [
        2,
        3,
        4
       ]
      },
      {
       "id": "D",
       "affects": [
        0,
        4,
        5
       ]
      }
     ],
     "activityHints": [
      "Look for a light that only one switch can change.",
      "If that light is off, think about which switch you need to press.",
      "After choosing a switch, check how it affects the other lights."
     ],
     "closedText": "🗄️ The blanket cupboard is closed.",
     "openText": "🧺 The blanket cupboard is open!"
    },
    "after": "The cupboard bursts open, and five colorful blankets fall directly onto Professor Pickles’ head.\n\n“Where did everybody go?” he asks from underneath the blankets.",
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "dragon-bedrooms",
    "title": "Five Sleepy Dragons",
    "story": "Each dragon wants a particular bed. Help Professor Pickles put everyone in the right place.",
    "puzzle": {
     "type": "small-assignment",
     "fixed": true,
     "activityVersion": 1,
     "layout": "slots",
     "spaceLayout": "row",
     "paletteHeading": "Baby dragons",
     "paletteLabel": "Choose a baby dragon",
     "spacesHeading": "Beds, left to right",
     "spaces": [
      "Red",
      "Blue",
      "Green",
      "Yellow",
      "Purple"
     ],
     "spaceColors": [
      "#e9aaa4",
      "#9fc8ef",
      "#a8d6b3",
      "#f5dc91",
      "#c8afe9"
     ],
     "spaceIcon": "🛏️",
     "pieces": [
      {
       "id": "pipkin",
       "label": "Pipkin",
       "icon": "dragon",
       "color": "#58b4a4",
       "feature": "star"
      },
      {
       "id": "ember",
       "label": "Ember",
       "icon": "dragon",
       "color": "#e6a061",
       "feature": "flame"
      },
      {
       "id": "dot",
       "label": "Dot",
       "icon": "dragon",
       "color": "#b29cda",
       "feature": "dots"
      },
      {
       "id": "noodle",
       "label": "Noodle",
       "icon": "dragon",
       "color": "#a1bc62",
       "feature": "stripes"
      },
      {
       "id": "flick",
       "label": "Flick",
       "icon": "dragon",
       "color": "#78aedd",
       "feature": "wings"
      }
     ],
     "factClues": [
      "Pipkin sleeps in the bed farthest to the left.",
      "Dot sleeps in the green bed.",
      "Ember sleeps immediately to the left of Dot.",
      "Noodle does not like the purple bed."
     ],
     "answer": [
      "pipkin",
      "ember",
      "dot",
      "noodle",
      "flick"
     ],
     "activityHints": [
      "Start with the clues that tell you an exact bed.",
      "Which two dragons need to sleep next to each other?",
      "Look at the two remaining beds and Noodle’s preference."
     ],
     "placementTarget": "a bed"
    },
    "after": "All five baby dragons finally fall asleep.",
    "generator": {
     "fixed": true
    }
   }
  ],
  "storySequence": true
 },
 {
  "id": 16,
  "title": "The Coral Express",
  "subtitle": "Get the underwater train back on track.",
  "icon": "🚂",
  "color": "#287f87",
  "rating": "Expert 🔥",
  "guide": "Conductor Pearl the seahorse",
  "ending": "Pearl opens the enormous suitcase.\n\nOne tiny sandwich sits on a velvet cushion.\n\n“It needed the legroom,” explains the passenger.",
  "scenes": [
   {
    "id": "tickets",
    "title": "The ticket puzzle",
    "story": "Pearl has a ticket punch, a tiny hat, and one very confused suitcase. Share the passenger tickets fairly.",
    "puzzle": {
     "type": "number",
     "prompt": "Share 24 tickets equally among 6 envelopes. How many tickets per group?",
     "answer": 4,
     "dynamicMath": {
      "kind": "divide",
      "noun": "tickets",
      "container": "envelopes"
     }
    },
    "after": "Every passenger has a ticket.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "16:0",
      "guide": "Conductor Pearl the seahorse",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "reasoning",
      "kind": "packs",
      "namespace": "16:tickets",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "16:tickets",
      "tier": "Expert",
      "guide": "Conductor Pearl the seahorse"
     }
    }
   },
   {
    "id": "route",
    "title": "The missing track map",
    "story": "A library key opens the route book at the far end of this maze. Guide the paw to it.",
    "puzzle": {
     "type": "maze",
     "prompt": "Guide the paw from the start to the diamond. Avoid walls marked ×. Use the direction buttons or arrow keys.",
     "width": 5,
     "height": 5,
     "start": [
      0,
      0
     ],
     "end": [
      4,
      4
     ],
     "walls": [
      [
       1,
       1
      ],
      [
       2,
       1
      ],
      [
       3,
       1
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
       3,
       3
      ]
     ]
    },
    "after": "The train’s route book is safe.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "16:1",
      "guide": "Conductor Pearl the seahorse",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "path",
      "namespace": "16:route",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "16:route",
      "tier": "Expert",
      "guide": "Conductor Pearl the seahorse"
     }
    }
   },
   {
    "id": "signal",
    "title": "The signal cabin",
    "story": "Three station helpers know where the signal key is. Ash says “Birch has the key.” Birch says “I do not have the key.” Cedar says “Ash does not have the key.” Exactly one tells the truth.",
    "puzzle": {
     "type": "logic",
     "prompt": "Only Ash, Birch, or Cedar has the key. Who has it?",
     "options": [
      "Ash",
      "Birch",
      "Cedar"
     ],
     "answers": [
      "Ash"
     ]
    },
    "after": "The signal turns to “safe to travel.”",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "16:2",
      "guide": "Conductor Pearl the seahorse",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "liar",
      "speakers": 4,
      "namespace": "16:signal",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "16:signal",
      "tier": "Expert",
      "guide": "Conductor Pearl the seahorse"
     }
    }
   },
   {
    "id": "luggage",
    "title": "The luggage parade",
    "story": "Remember the luggage labels in order. Pearl promises not to put any suitcase on her head again.",
    "puzzle": {
     "type": "memory",
     "prompt": "Look at the objects. Say them together, then hide them and recall them in order. You can look again anytime.",
     "items": [
      "bag",
      "hat",
      "map",
      "cup",
      "book",
      "bell",
      "shell",
      "flag"
     ],
     "answer": [
      "bag",
      "hat",
      "map",
      "cup",
      "book",
      "bell",
      "shell",
      "flag"
     ],
     "memoryBank": [
      "bag",
      "hat",
      "map",
      "cup",
      "book",
      "bell",
      "shell",
      "flag",
      "rope",
      "coin",
      "sock",
      "drum",
      "ring",
      "lamp",
      "fish",
      "star"
     ]
    },
    "after": "The luggage reaches the right carriage.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "16:3",
      "guide": "Conductor Pearl the seahorse",
      "instructionSequence": true
     },
     "solo": {
      "namespace": "16:luggage",
      "kind": "number-recall",
      "story": "Pearl’s suitcases carry number tags. Remember their order so the luggage reaches the right carriage.",
      "level": {
       "count": 6,
       "min": 10,
       "max": 49
      }
     },
     "variation": {
      "family": "reasoning",
      "kind": "luggage",
      "baseNamespace": "16:3",
      "namespace": "16:luggage",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "16:luggage",
      "tier": "Expert",
      "guide": "Conductor Pearl the seahorse"
     }
    }
   },
   {
    "id": "welcome",
    "title": "The Missing Connecting Train",
    "story": "One passenger still needs a connecting train. They stagger along with an enormous suitcase.\n\n“That case needs its own ticket!” says Pearl.",
    "puzzle": {
     "type": "timetable",
     "fixed": true,
     "prompt": "Which train should the passenger take?",
     "readyAt": 540,
     "deadline": 580,
     "requiredPlatform": 2,
     "columns": [
      {
       "key": "label",
       "label": "Train"
      },
      {
       "key": "departure",
       "label": "Departure"
      },
      {
       "key": "duration",
       "label": "Duration"
      },
      {
       "key": "platform",
       "label": "Platform"
      }
     ],
     "rows": [
      {
       "id": "Dolphin",
       "label": "Dolphin",
       "departure": 545,
       "duration": 25,
       "platform": 2
      },
      {
       "id": "Octopus",
       "label": "Octopus",
       "departure": 535,
       "duration": 30,
       "platform": 2
      },
      {
       "id": "Turtle",
       "label": "Turtle",
       "departure": 550,
       "duration": 35,
       "platform": 2
      },
      {
       "id": "Fish",
       "label": "Fish",
       "departure": 555,
       "duration": 15,
       "platform": 3
      }
     ],
     "factClues": [
      "The passenger reaches the station at 9:00 AM.",
      "The train must leave from Platform 2.",
      "The passenger must arrive before 9:40 AM."
     ],
     "activityHints": [
      "First compare the departure times with the passenger’s arrival at the station.",
      "The platform number matters as well as the times.",
      "Add each journey’s duration to its departure time, then check all three requirements."
     ]
    },
    "after": "The connecting train carries the passenger safely onward. Pearl finally gets a chance to look inside that enormous suitcase.",
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   }
  ]
 },
 {
  "id": 39,
  "title": "The Crystal Lighthouse",
  "subtitle": "Light the harbor with three magical crystals.",
  "icon": "💎",
  "color": "#497c78",
  "rating": "Expert 🔥",
  "guide": "Professor Pickles",
  "ending": "The lighthouse shines at just the right strength. The keeper’s hat stays ordinary, which is exactly how the keeper likes it.",
  "scenes": [
   {
    "id": "crystal-reactor",
    "title": "The Three-Crystal Lighthouse",
    "story": "The lighthouse needs exactly three crystals to shine with the right energy. Too little leaves the harbor dark; too much makes the keeper’s hat glow. Find a balanced set.",
    "after": "The first puzzle is solved. Your new clue leads to the lighthouse’s balance seal.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "crystal-reactor"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "39:0",
      "guide": "Professor Pickles",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "39:crystal-reactor",
      "tier": "Expert",
      "guide": "Professor Pickles"
     }
    }
   },
   {
    "id": "crystal-reactor-followup-1",
    "title": "The lighthouse’s balance seal",
    "story": "The crystals are steady. Restore the lighthouse’s nine-square seal.",
    "after": "That challenge is complete. One more clue is waiting.",
    "puzzle": {
     "type": "grid",
     "prompt": "Complete the nine-square rune seal. Use 1–9 once each. Every row, column and diagonal must total 15.",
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
     ],
     "givens": [
      8,
      0,
      0,
      0,
      5,
      0,
      0,
      0,
      2
     ]
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "39:1",
      "guide": "Professor Pickles",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "view",
      "side": "right",
      "namespace": "39:crystal-reactor-followup-1",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "39:crystal-reactor-followup-1",
      "tier": "Expert",
      "guide": "Professor Pickles"
     }
    }
   },
   {
    "id": "crystal-reactor-followup-2",
    "title": "The Broken Lighthouse Lens",
    "story": "The lighthouse lens has split into three transparent layers. Each carries only part of an activation code.\n\n“Some assembly required,” reads a very unhelpful label.",
    "after": "The lens clicks into place. The activation code wakes the lighthouse, and its beam guides the waiting boat safely home.",
    "puzzle": {
     "type": "transparent-overlay",
     "fixed": true,
     "prompt": "Rotate and stack all three transparent lenses in the frame. Read the activation code that their markings reveal, then enter it. Transparent layers can be stacked in any order.",
     "pieces": [
      {
       "id": "A",
       "label": "Lens A",
       "pixels": [
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        "..#...............#....",
        ".....#...............#.",
        ".............#.........",
        "...#.......#...........",
        ".............#.........",
        ".............#.........",
        "...#...................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        "......................."
       ]
      },
      {
       "id": "B",
       "label": "Lens B",
       "pixels": [
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        "...#...............#...",
        ".........#.............",
        ".....#...............#.",
        "....#.......#..........",
        ".....................#.",
        ".....................#.",
        "....#..................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        "......................."
       ]
      },
      {
       "id": "C",
       "label": "Lens C",
       "pixels": [
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        "....#...............#..",
        ".............#.........",
        ".........#.............",
        "..#.......#............",
        ".#.....................",
        ".#.....................",
        "..#....................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        "......................."
       ]
      }
     ],
     "targetRows": [
      ".......................",
      ".......................",
      ".......................",
      ".......................",
      ".......................",
      ".......................",
      ".......................",
      ".......................",
      "..###.............###..",
      ".....#...#...#.......#.",
      ".....#...#...#.......#.",
      "..###.....###..........",
      ".#...........#.......#.",
      ".#...........#.......#.",
      "..###..................",
      ".......................",
      ".......................",
      ".......................",
      ".......................",
      ".......................",
      ".......................",
      ".......................",
      "......................."
     ],
     "initialTurns": {
      "A": 1,
      "B": 2,
      "C": 3
     },
     "answer": "247",
     "answerLabel": "Activation code",
     "answerMode": "numeric",
     "colors": {
      "#": "#174c69"
     },
     "activityHints": [
      "Try lining up short marks so they join into longer strokes.",
      "All three lenses contribute to the picture. Rotate one lens while comparing its marks with the others.",
      "Read the completed markings from left to right."
     ],
     "frameLabel": "Code window · upright, left to right →"
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   }
  ]
 },
 {
  "id": 40,
  "title": "The Singing Window",
  "subtitle": "Repair a window that sings!",
  "icon": "🪟",
  "color": "#75609d",
  "rating": "Expert 🔥",
  "guide": "Oliver the ghost",
  "ending": "The window sings a warm welcome and opens onto a garden of musical flowers. Your team gets the first concert.",
  "scenes": [
   {
    "id": "rune-security",
    "title": "The Singing Window",
    "story": "A magical window has forgotten some of its runes. Each row and column needs every rune once. Restore the missing panes so the window can finish its welcome song.",
    "after": "The first puzzle is solved. Your new clue leads to the garden’s music cards.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "rune-security"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "40:0",
      "guide": "Oliver the ghost",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "40:rune-security",
      "tier": "Expert",
      "guide": "Oliver the ghost"
     }
    }
   },
   {
    "id": "rune-security-followup-1",
    "title": "The garden’s music cards",
    "story": "The window’s song needs its four music cards in order.",
    "after": "That challenge is complete. One more clue is waiting.",
    "puzzle": {
     "type": "sequence",
     "fixed": true,
     "prompt": "Arrange Bell, Drum, Flute, Harp. Bell is first. Flute is immediately after Drum. Harp cannot stand next to Bell. Type or tap the order.",
     "answer": [
      "Bell",
      "Drum",
      "Flute",
      "Harp"
     ],
     "audit": {
      "kind": "order",
      "names": [
       "Bell",
       "Drum",
       "Flute",
       "Harp"
      ],
      "rules": {
       "first": "Bell",
       "pair": [
        "Drum",
        "Flute"
       ],
       "apart": [
        "Bell",
        "Harp"
       ]
      }
     }
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "40:1",
      "guide": "Oliver the ghost",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "escape",
      "target": [
       "cipher"
      ],
      "namespace": "40:rune-security-followup-1",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "40:rune-security-followup-1",
      "tier": "Expert",
      "guide": "Oliver the ghost"
     }
    }
   },
   {
    "id": "rune-security-followup-2",
    "title": "The flower-bed rune seal",
    "story": "Complete the flower-bed number seal for the first concert.",
    "after": "The window sings a warm welcome and opens onto a garden of musical flowers. Your team gets the first concert.",
    "puzzle": {
     "type": "grid",
     "prompt": "Complete the nine-square rune seal. Use 1–9 once each. Every row, column and diagonal must total 15.",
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
     ],
     "givens": [
      8,
      0,
      0,
      0,
      5,
      0,
      0,
      0,
      2
     ]
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "40:2",
      "guide": "Oliver the ghost",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "tiles",
      "namespace": "40:rune-security-followup-2",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "40:rune-security-followup-2",
      "tier": "Expert",
      "guide": "Oliver the ghost"
     }
    }
   }
  ]
 },
 {
  "id": 17,
  "title": "The Library of Lost Dreams",
  "subtitle": "Find the stories that forgot their endings.",
  "icon": "📚",
  "color": "#7661a0",
  "rating": "Expert 🔥",
  "guide": "Bookmark the sleepy owl",
  "ending": "Every dream finds a kind ending. Bookmark falls asleep on the correct page, which is a tremendous improvement over the soup bowl.",
  "scenes": [
   {
    "id": "lock",
    "title": "The whispering book lock",
    "story": "A dream book has locked itself with a three-digit riddle. Every clue gives exact matching counts.",
    "puzzle": {
     "type": "code",
     "prompt": "This lock needs a three-digit code. Digits do not repeat. Zero can come first. Each clue gives the exact number of matches; all other digits in that clue are absent.",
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
    "after": "The dream book opens one page.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "17:0",
      "guide": "Bookmark the sleepy owl",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "escape",
      "target": [
       "digital",
       "upside-down"
      ],
      "namespace": "17:lock",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "17:lock",
      "tier": "Expert",
      "guide": "Bookmark the sleepy owl"
     }
    }
   },
   {
    "id": "pages",
    "title": "The scattered dream pages",
    "story": "Six dream pages float into two rows of three. Remember each page’s number so every dream can return to its own place.",
    "puzzle": {
     "type": "memory",
     "prompt": "Look at the objects. Say them together, then hide them and recall them in order. You can look again anytime.",
     "items": [
      "moon",
      "star",
      "key",
      "bell",
      "leaf",
      "hat",
      "boat",
      "ring"
     ],
     "answer": [
      "moon",
      "star",
      "key",
      "bell",
      "leaf",
      "hat",
      "boat",
      "ring"
     ],
     "memoryBank": [
      "moon",
      "star",
      "key",
      "bell",
      "leaf",
      "hat",
      "boat",
      "ring",
      "book",
      "cup",
      "kite",
      "rose",
      "lamp",
      "coin",
      "frog",
      "pear"
     ]
    },
    "after": "Every dream returns to its own page. Bookmark’s missing bedtime story stops snoring under the wrong cover.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "17:1",
      "guide": "Bookmark the sleepy owl",
      "instructionSequence": true
     },
     "solo": {
      "namespace": "17:pages",
      "kind": "number-recall",
      "story": "Six dream pages float into two rows of three. Remember each page’s number so every dream can return to its own place.",
      "level": {
       "count": 6,
       "min": 10,
       "max": 49
      },
      "recallMode": "positions",
      "activityHints": [
       "Give each page position a little landmark in your mind.",
       "Remember which numbers belong on the top row and which belong on the bottom row."
      ]
     },
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "17:pages",
      "tier": "Expert",
      "guide": "Bookmark the sleepy owl"
     }
    },
    "stateVersion": 2
   },
   {
    "id": "key",
    "title": "The ending room",
    "story": "Three characters guard the key to the ending room. Ash says “Birch has the key.” Birch says “I do not have the key.” Cedar says “Ash does not have the key.” Exactly one tells the truth.",
    "puzzle": {
     "type": "logic",
     "prompt": "Only Ash, Birch, or Cedar has the key. Who has it?",
     "options": [
      "Ash",
      "Birch",
      "Cedar"
     ],
     "answers": [
      "Ash"
     ]
    },
    "after": "A friendly character unlocks the ending room.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "17:2",
      "guide": "Bookmark the sleepy owl",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "liar",
      "speakers": 5,
      "namespace": "17:key",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "17:key",
      "tier": "Expert",
      "guide": "Bookmark the sleepy owl"
     }
    }
   },
   {
    "id": "spell",
    "title": "The binding spell",
    "story": "The book needs a number sentence to hold its pages together.",
    "puzzle": {
     "type": "expression",
     "prompt": "Use 3, 2, 4 once each to make 24.",
     "operands": [
      3,
      2,
      4
     ],
     "target": 24,
     "solution": "3*2*4"
    },
    "after": "The loose pages become a complete book.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "17:3",
      "guide": "Bookmark the sleepy owl",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "reasoning",
      "kind": "expression",
      "namespace": "17:spell",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "17:spell",
      "tier": "Expert",
      "guide": "Bookmark the sleepy owl"
     }
    }
   },
   {
    "id": "ending",
    "title": "Write a kinder ending",
    "story": "Invent a hopeful ending where every character has someone to help them.",
    "puzzle": {
     "type": "physical",
     "prompt": "Make a celebration together. Small gestures, drawings, and solo pretend friends all count.",
     "tasks": [
      "Invent a hopeful ending for a lost dream character.",
      "Let every explorer add an idea. Solo: give two characters a voice.",
      "Give your new story a title and celebrate together."
     ]
    },
    "after": "Bookmark adds your team to the library’s dedication page.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "17:4",
      "guide": "Bookmark the sleepy owl",
      "instructionSequence": true
     },
     "solo": {
      "namespace": "17:ending",
      "kind": "reflection",
      "reflection": [
       "Choose or write a hopeful ending for a lost dream character.",
       [
        "A friendly dragon helps them find home.",
        "They discover a cozy library full of friends.",
        "They follow a lantern trail to a happy picnic."
       ]
      ]
     },
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "17:ending",
      "tier": "Expert",
      "guide": "Bookmark the sleepy owl"
     }
    }
   }
  ]
 },
 {
  "id": 18,
  "title": "The Starlight Observatory",
  "subtitle": "Send a signal to a lost star.",
  "icon": "🔭",
  "color": "#4a5295",
  "rating": "Legendary 🔥🔥",
  "guide": "Nova the astronomer fox",
  "ending": "The complete constellation looks like a fox wearing enormous pajamas.\n\nNova adjusts her telescope. “Those are my pajamas!”\n\nShe asks the sky to keep that part quiet.",
  "scenes": [
   {
    "id": "square",
    "title": "The constellation square",
    "story": "Nova’s telescope points at a number constellation. Every line needs the same amount of light.",
    "puzzle": {
     "type": "grid",
     "prompt": "Use each digit 1–9 once. Every row, column, and diagonal must add to 15.",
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
    "after": "The constellation lines shine evenly.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "18:0",
      "guide": "Nova the astronomer fox",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "18:square",
      "tier": "Legendary",
      "guide": "Nova the astronomer fox"
     }
    }
   },
   {
    "id": "circuit",
    "title": "The telescope circuit",
    "story": "Turn the light paths so the telescope can send a signal to the lost star.",
    "puzzle": {
     "type": "rotation",
     "prompt": "Turn each tile to connect IN at the left of tile 1 to OUT at the right of tile 9. Paths must touch on both sides. Tap a tile to rotate it clockwise.",
     "ports": [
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
       2,
       3
      ],
      [
       0,
       2
      ],
      [
       0,
       1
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
      1,
      3,
      2,
      1,
      3,
      1,
      2,
      1
     ],
     "answer": [
      1,
      0,
      0,
      2,
      1,
      2,
      0,
      0,
      1
     ]
    },
    "after": "The telescope wakes up and hums softly.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "18:1",
      "guide": "Nova the astronomer fox",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "tiles",
      "namespace": "18:circuit",
      "tier": "Legendary",
      "level": 3
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "18:circuit",
      "tier": "Legendary",
      "guide": "Nova the astronomer fox"
     }
    }
   },
   {
    "id": "code",
    "title": "The Three Attempts",
    "story": "Nova finds three earlier attempts on the chart-room lock. The machine only counts digits in the correct position.\n\n“Helpful,” she says. “Though it could try being a little more specific!”",
    "puzzle": {
     "type": "code",
     "fixed": true,
     "matchMode": "position-only",
     "prompt": "Find the three-digit password. The digits are all different. Each attempt counts only digits in the correct position, without saying which ones. Other digits may still belong in the password.",
     "answer": "583",
     "clues": [
      {
       "guess": "013",
       "exact": 1
      },
      {
       "guess": "283",
       "exact": 2
      },
      {
       "guess": "510",
       "exact": 1
      }
     ],
     "activityHints": [
      "Try one possible password against all three attempts. Count matching positions only.",
      "Compare the two attempts that end in the same digit. Think about what must change between them.",
      "A possible password must give the stated count for every attempt, not just one."
     ]
    },
    "after": "The chart room opens. Nova unrolls the lost star’s constellation chart. It is almost as long as her telescope.",
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "fraction",
    "title": "The tiny-light lens",
    "story": "This optional expert lens puzzle uses fractions. Hints and the repair spell are always available.",
    "puzzle": {
     "type": "expression",
     "prompt": "Use 3, 3, 8, 8 once each to make 24. Fractions are allowed.",
     "operands": [
      3,
      3,
      8,
      8
     ],
     "target": 24,
     "solution": "8/(3-8/3)"
    },
    "after": "The lens makes one tiny light bright enough to guide a star.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "18:3",
      "guide": "Nova the astronomer fox",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "reasoning",
      "kind": "fraction",
      "namespace": "18:fraction",
      "tier": "Legendary",
      "level": 3
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "18:fraction",
      "tier": "Legendary",
      "guide": "Nova the astronomer fox"
     }
    }
   },
   {
    "id": "signal",
    "title": "The Flashing Stars",
    "story": "Yellow, Blue and Purple are guiding the lost star home. Their lights follow different patterns.\n\nWhen all three shine together, the lost star will recognize its constellation.",
    "puzzle": {
     "type": "periodic-sync",
     "fixed": true,
     "prompt": "At which beat will all three stars flash together for the first time? Predict the beat, then run the lights.",
     "answerLabel": "First shared beat",
     "afterBeat": 0,
     "signals": [
      {
       "id": "yellow",
       "label": "Yellow",
       "icon": "★",
       "color": "#b18819",
       "first": 1,
       "interval": 3
      },
      {
       "id": "blue",
       "label": "Blue",
       "icon": "★",
       "color": "#397cad",
       "first": 2,
       "interval": 4
      },
      {
       "id": "purple",
       "label": "Purple",
       "icon": "★",
       "color": "#8a59ae",
       "first": 2,
       "interval": 5
      }
     ],
     "activityHints": [
      "Begin with each star’s first flash, then use its interval to find later flashes.",
      "Look for a beat shared by all three patterns, not just two.",
      "Remember that Blue and Purple start later than Yellow."
     ]
    },
    "after": "All three stars shine together. The lost star spots its home and slips back into the constellation.",
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   }
  ]
 },
 {
  "id": 42,
  "title": "The Lantern Gardens",
  "subtitle": "Create four matching festival gardens.",
  "icon": "🏮",
  "color": "#477c9d",
  "rating": "Legendary 🔥🔥",
  "guide": "Detective Whiskers",
  "ending": "Every family plants a matching lantern garden. At dusk, the four gardens glow together like one enormous welcome sign.",
  "scenes": [
   {
    "id": "kingdom-split",
    "title": "The Lantern Garden Promise",
    "story": "Four families want matching gardens for the lantern festival. Each garden needs one lantern, and no square can be left out. Turn and flip the L shapes to make a fair plan.",
    "after": "The first puzzle is solved. Your new clue leads to the lantern welcome line.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "kingdom-split"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "42:0",
      "guide": "Detective Whiskers",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "42:kingdom-split",
      "tier": "Legendary",
      "guide": "Detective Whiskers"
     }
    }
   },
   {
    "id": "kingdom-split-followup-1",
    "title": "The lantern welcome line",
    "story": "Arrange four welcome signs after the matching gardens are ready.",
    "after": "That challenge is complete. One more clue is waiting.",
    "puzzle": {
     "type": "sequence",
     "fixed": true,
     "prompt": "Arrange Apple, Berry, Cherry, Date. Apple is before Berry, but is not first. Date is immediately after Cherry. Berry is last. Type or tap the order.",
     "answer": [
      "Cherry",
      "Date",
      "Apple",
      "Berry"
     ],
     "audit": {
      "kind": "order",
      "names": [
       "Apple",
       "Berry",
       "Cherry",
       "Date"
      ],
      "rules": {
       "before": [
        "Apple",
        "Berry"
       ],
       "pair": [
        "Cherry",
        "Date"
       ],
       "notFirst": "Apple",
       "last": "Berry"
      }
     }
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "42:1",
      "guide": "Detective Whiskers",
      "instructionSequence": true
     },
     "solo": {
      "namespace": "42:kingdom-split-followup-1",
      "kind": "number-recall",
      "story": "The welcome lanterns flash a line of numbers. Remember their order to light the path for every guest.",
      "level": {
       "count": 8,
       "min": 10,
       "max": 99
      }
     },
     "variation": {
      "family": "reasoning",
      "kind": "lanterns",
      "namespace": "42:kingdom-split-followup-1",
      "tier": "Legendary",
      "level": 3
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "42:kingdom-split-followup-1",
      "tier": "Legendary",
      "guide": "Detective Whiskers"
     }
    }
   },
   {
    "id": "kingdom-split-followup-2",
    "title": "The festival’s number lantern",
    "story": "Use every number card to switch on the final lantern.",
    "after": "Every family plants a matching lantern garden. At dusk, the four gardens glow together like one enormous welcome sign.",
    "puzzle": {
     "type": "expression",
     "fixed": true,
     "prompt": "Use 2, 4, 6 once each to make 16. You may use +, −, ×, ÷ and brackets.",
     "operands": [
      2,
      4,
      6
     ],
     "target": 16,
     "solution": "(6-2)*4"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "42:2",
      "guide": "Detective Whiskers",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "best-offers",
      "namespace": "42:kingdom-split-followup-2",
      "tier": "Legendary",
      "guide": "Detective Whiskers"
     }
    }
   }
  ]
 },
 {
  "id": 44,
  "version": 1,
  "storySequence": true,
  "title": "The Secret School for Super Spies",
  "subtitle": "Can your ears solve the school’s biggest mystery?",
  "icon": "🕵️",
  "color": "#2e6b7e",
  "rating": "Adventurer",
  "guide": "Agent Hoot",
  "ending": "Agent Hoot gives you a shiny badge.\n\n“Congratulations! You are now a SUPER SPY.”\n\nHe blows the golden whistle.\n\nSQUEAK!\n\nAgent Duck runs over, holding a rubber duck.\n\n“Oh! I thought that was my toy.”\n\nAgent Hoot tries to look very serious.\n\nHis sunglasses fall into his soup.\n\nSUPER SPY MISSION COMPLETE!",
  "scenes": [
   {
    "id": "spy-entrance",
    "title": "The Secret Entrance",
    "story": "You discover a tiny door behind the school library.\n\nA very serious owl wearing sunglasses peers through the letterbox.\n\n“Agent Hoot. Secret School for Super Spies. Can you follow secret instructions?”",
    "after": "The door opens.\n\nAgent Hoot whispers, “Excellent. You have passed the first test.”\n\nHe walks into the doorframe because his sunglasses are too dark.",
    "hints": [
     "Tap Play to listen closely, or switch to Slower speed to hear each step clearly.",
     "You need three buttons in the exact order Agent Hoot says."
    ],
    "puzzle": {
     "type": "sequence",
     "presentation": "lineup",
     "lineupItems": [
      {
       "id": "Star",
       "label": "Star",
       "icon": "⭐"
      },
      {
       "id": "Moon",
       "label": "Moon",
       "icon": "🌙"
      },
      {
       "id": "Key",
       "label": "Key",
       "icon": "🔑"
      },
      {
       "id": "Bell",
       "label": "Bell",
       "icon": "🔔"
      }
     ],
     "slotPrefix": "Step ",
     "slotLabel": "Button",
     "slotsAria": "Secret entrance button order",
     "paletteAria": "Secret entrance buttons",
     "prompt": "Listen to the secret entrance instructions, then press the correct three buttons in order.",
     "listening": {
      "heading": "🎧 Agent Hoot’s Entrance Instructions",
      "label": "Entrance message",
      "kind": "speech",
      "text": "Press the moon first. Then press the key. Finish with the star."
     },
     "options": [
      "Star",
      "Moon",
      "Key",
      "Bell"
     ],
     "answer": [
      "Moon",
      "Key",
      "Star"
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "sequence",
       "presentation": "lineup",
       "lineupItems": [
        {
         "id": "Star",
         "label": "Star",
         "icon": "⭐"
        },
        {
         "id": "Moon",
         "label": "Moon",
         "icon": "🌙"
        },
        {
         "id": "Key",
         "label": "Key",
         "icon": "🔑"
        },
        {
         "id": "Bell",
         "label": "Bell",
         "icon": "🔔"
        }
       ],
       "slotPrefix": "Step ",
       "slotLabel": "Button",
       "slotsAria": "Secret entrance button order",
       "paletteAria": "Secret entrance buttons",
       "prompt": "Listen to the secret entrance instructions, then press the correct three buttons in order.",
       "listening": {
        "heading": "🎧 Agent Hoot’s Entrance Instructions",
        "label": "Entrance message",
        "kind": "speech",
        "text": "Press the key first. Then press the bell. Finish with the moon."
       },
       "options": [
        "Star",
        "Moon",
        "Key",
        "Bell"
       ],
       "answer": [
        "Key",
        "Bell",
        "Moon"
       ]
      },
      {
       "type": "sequence",
       "presentation": "lineup",
       "lineupItems": [
        {
         "id": "Star",
         "label": "Star",
         "icon": "⭐"
        },
        {
         "id": "Moon",
         "label": "Moon",
         "icon": "🌙"
        },
        {
         "id": "Key",
         "label": "Key",
         "icon": "🔑"
        },
        {
         "id": "Bell",
         "label": "Bell",
         "icon": "🔔"
        }
       ],
       "slotPrefix": "Step ",
       "slotLabel": "Button",
       "slotsAria": "Secret entrance button order",
       "paletteAria": "Secret entrance buttons",
       "prompt": "Listen to the secret entrance instructions, then press the correct three buttons in order.",
       "listening": {
        "heading": "🎧 Agent Hoot’s Entrance Instructions",
        "label": "Entrance message",
        "kind": "speech",
        "text": "Press the star first. Then press the bell. Finish with the key."
       },
       "options": [
        "Star",
        "Moon",
        "Key",
        "Bell"
       ],
       "answer": [
        "Star",
        "Bell",
        "Key"
       ]
      },
      {
       "type": "sequence",
       "presentation": "lineup",
       "lineupItems": [
        {
         "id": "Star",
         "label": "Star",
         "icon": "⭐"
        },
        {
         "id": "Moon",
         "label": "Moon",
         "icon": "🌙"
        },
        {
         "id": "Key",
         "label": "Key",
         "icon": "🔑"
        },
        {
         "id": "Bell",
         "label": "Bell",
         "icon": "🔔"
        }
       ],
       "slotPrefix": "Step ",
       "slotLabel": "Button",
       "slotsAria": "Secret entrance button order",
       "paletteAria": "Secret entrance buttons",
       "prompt": "Listen to the secret entrance instructions, then press the correct three buttons in order.",
       "listening": {
        "heading": "🎧 Agent Hoot’s Entrance Instructions",
        "label": "Entrance message",
        "kind": "speech",
        "text": "Press the bell first. Then press the star. Finish with the moon."
       },
       "options": [
        "Star",
        "Moon",
        "Key",
        "Bell"
       ],
       "answer": [
        "Bell",
        "Star",
        "Moon"
       ]
      }
     ]
    }
   },
   {
    "id": "spy-sounds",
    "title": "The Sound Laboratory",
    "story": "Three little machines make different secret sounds.\n\nOne sounds like a sleepy robot. One sounds like a cheerful bird. The third sounds like a very confused doorbell.\n\nAgent Hoot asks you to remember their signals.",
    "after": "The machines beep together.\n\nA hidden drawer opens, revealing a note.\n\nThe school’s golden signal whistle has disappeared!\n\nWithout it, nobody can begin the graduation ceremony.",
    "hints": [
     "Use the test buttons to compare Low, Middle and High before answering.",
     "The same sound can appear more than once in the four-tone pattern."
    ],
    "puzzle": {
     "type": "sequence",
     "presentation": "tone-pad",
     "prompt": "Listen to the four secret tones, then tap the matching buttons in order. You can test each sound button anytime.",
     "listening": {
      "heading": "🎧 Secret Machine Tones",
      "label": "Tone sequence",
      "kind": "tones",
      "tones": [
       "High",
       "Low",
       "Middle",
       "High"
      ]
     },
     "options": [
      "Low",
      "Middle",
      "High"
     ],
     "answer": [
      "High",
      "Low",
      "Middle",
      "High"
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "sequence",
       "presentation": "tone-pad",
       "prompt": "Listen to the four secret tones, then tap the matching buttons in order. You can test each sound button anytime.",
       "listening": {
        "heading": "🎧 Secret Machine Tones",
        "label": "Tone sequence",
        "kind": "tones",
        "tones": [
         "Low",
         "High",
         "Middle",
         "Low"
        ]
       },
       "options": [
        "Low",
        "Middle",
        "High"
       ],
       "answer": [
        "Low",
        "High",
        "Middle",
        "Low"
       ]
      },
      {
       "type": "sequence",
       "presentation": "tone-pad",
       "prompt": "Listen to the four secret tones, then tap the matching buttons in order. You can test each sound button anytime.",
       "listening": {
        "heading": "🎧 Secret Machine Tones",
        "label": "Tone sequence",
        "kind": "tones",
        "tones": [
         "Middle",
         "High",
         "Low",
         "High"
        ]
       },
       "options": [
        "Low",
        "Middle",
        "High"
       ],
       "answer": [
        "Middle",
        "High",
        "Low",
        "High"
       ]
      },
      {
       "type": "sequence",
       "presentation": "tone-pad",
       "prompt": "Listen to the four secret tones, then tap the matching buttons in order. You can test each sound button anytime.",
       "listening": {
        "heading": "🎧 Secret Machine Tones",
        "label": "Tone sequence",
        "kind": "tones",
        "tones": [
         "High",
         "Middle",
         "Low",
         "Middle"
        ]
       },
       "options": [
        "Low",
        "Middle",
        "High"
       ],
       "answer": [
        "High",
        "Middle",
        "Low",
        "Middle"
       ]
      }
     ]
    }
   },
   {
    "id": "spy-hallway",
    "title": "The Whispering Hallway",
    "story": "Agent Hoot discovers a message left by the school’s security guard.\n\nThe hallway is full of identical doors.\n\nListen carefully to find where the guard saw the missing whistle.",
    "after": "You reach a tiny security office.\n\nThe guard is asleep with his hat over his eyes.\n\nBeside him is a secret radio message.",
    "hints": [
     "Follow one movement instruction at a time, using Replay or Slower speed if needed.",
     "If you make a wrong turn, use Undo to step back without starting over."
    ],
    "puzzle": {
     "type": "maze",
     "orderedPath": true,
     "width": 5,
     "height": 5,
     "walls": [],
     "actor": "🕵️",
     "start": [
      1,
      1
     ],
     "end": [
      2,
      4
     ],
     "expectedMoves": [
      "right",
      "right",
      "down",
      "left",
      "down",
      "down"
     ],
     "prompt": "Listen to the security guard’s directions and follow them step by step on the 5 × 5 floor map.",
     "listening": {
      "heading": "🎧 Security Guard’s Directions",
      "label": "Hallway directions",
      "kind": "speech",
      "text": "Move two squares right. Move one square down. Move one square left. Move two squares down."
     }
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "maze",
       "orderedPath": true,
       "width": 5,
       "height": 5,
       "walls": [],
       "actor": "🕵️",
       "start": [
        0,
        1
       ],
       "end": [
        2,
        3
       ],
       "expectedMoves": [
        "right",
        "right",
        "right",
        "down",
        "down",
        "left"
       ],
       "prompt": "Listen to the security guard’s directions and follow them step by step on the 5 × 5 floor map.",
       "listening": {
        "heading": "🎧 Security Guard’s Directions",
        "label": "Hallway directions",
        "kind": "speech",
        "text": "Move three squares right. Move two squares down. Move one square left."
       }
      },
      {
       "type": "maze",
       "orderedPath": true,
       "width": 5,
       "height": 5,
       "walls": [],
       "actor": "🕵️",
       "start": [
        3,
        0
       ],
       "end": [
        2,
        3
       ],
       "expectedMoves": [
        "left",
        "left",
        "down",
        "down",
        "right",
        "down"
       ],
       "prompt": "Listen to the security guard’s directions and follow them step by step on the 5 × 5 floor map.",
       "listening": {
        "heading": "🎧 Security Guard’s Directions",
        "label": "Hallway directions",
        "kind": "speech",
        "text": "Move two squares left. Move two squares down. Move one square right. Move one square down."
       }
      }
     ]
    }
   },
   {
    "id": "spy-radio",
    "title": "The Radio Code",
    "story": "The security radio crackles.\n\nA message explains how to open the locker containing the next clue.\n\nAgent Hoot hands you a number pad.",
    "after": "The locker opens.\n\nInside are three photographs of trainee spies and a recording from the lost-whistle investigation.",
    "hints": [
     "Start by listening for the first digit, then use it to calculate the second digit.",
     "Work out the last digit from the first digit as well, then check all three together."
    ],
    "puzzle": {
     "type": "code",
     "prompt": "Listen to the radio clues and work out the three-digit locker code.",
     "listening": {
      "heading": "🎧 Crackling Security Radio",
      "label": "Radio code clues",
      "kind": "speech",
      "text": "The first digit is four. The second digit is two more than the first. The last digit is half of the first."
     },
     "answer": "462"
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "code",
       "prompt": "Listen to the radio clues and work out the three-digit locker code.",
       "listening": {
        "heading": "🎧 Crackling Security Radio",
        "label": "Radio code clues",
        "kind": "speech",
        "text": "The first digit is six. The second digit is three more than the first. The last digit is half of the first."
       },
       "answer": "693"
      },
      {
       "type": "code",
       "prompt": "Listen to the radio clues and work out the three-digit locker code.",
       "listening": {
        "heading": "🎧 Crackling Security Radio",
        "label": "Radio code clues",
        "kind": "speech",
        "text": "The first digit is two. The second digit is three more than the first. The last digit is half of the first."
       },
       "answer": "251"
      },
      {
       "type": "code",
       "prompt": "Listen to the radio clues and work out the three-digit locker code.",
       "listening": {
        "heading": "🎧 Crackling Security Radio",
        "label": "Radio code clues",
        "kind": "speech",
        "text": "The first digit is six. The second digit is two more than the first. The last digit is half of the first."
       },
       "answer": "683"
      }
     ]
    }
   },
   {
    "id": "spy-investigation",
    "title": "The Missing Whistle",
    "story": "Three trainee spies were near the music room when the whistle disappeared.\n\nSomeone heard an unusual sound and noticed a piece of clothing.\n\nListen to the witnesses, then compare the suspects.",
    "after": "Agent Fox explains:\n\n“I found the whistle on the floor. I put it somewhere safe.”\n\nHe did not steal it.\n\nUnfortunately, he cannot remember which hiding place he used.\n\nHe left himself two voice reminders.",
    "hints": [
     "Listen to both Witness 1 and Witness 2 — each clue matches two spies.",
     "Only one trainee spy matches both witness clues at the same time."
    ],
    "puzzle": {
     "type": "inspection",
     "fixed": true,
     "displayMode": "single",
     "prompt": "Listen to both witnesses, inspect the three trainee spies, and decide which spy to talk to first.",
     "listening": {
      "heading": "🎧 Witness Recordings",
      "clips": [
       {
        "id": "w1",
        "label": "Witness 1",
        "kind": "speech",
        "text": "I saw a spy wearing a red scarf near the music room."
       },
       {
        "id": "w2",
        "label": "Witness 2",
        "kind": "speech",
        "text": "I heard squeaky shoes just before the whistle disappeared."
       }
      ]
     },
     "objects": [
      {
       "id": "agent-fox",
       "label": "Agent Fox",
       "icon": "🦊",
       "text": "Agent Fox: wearing a red scarf and squeaky shoes."
      },
      {
       "id": "agent-rabbit",
       "label": "Agent Rabbit",
       "icon": "🐇",
       "text": "Agent Rabbit: wearing a red scarf and quiet shoes."
      },
      {
       "id": "agent-duck",
       "label": "Agent Duck",
       "icon": "🦆",
       "text": "Agent Duck: wearing a blue scarf and squeaky shoes."
      }
     ],
     "fields": [
      {
       "id": "spy",
       "label": "Which spy should we talk to first?",
       "kind": "choice",
       "options": [
        {
         "id": "fox",
         "label": "Agent Fox",
         "icon": "🦊"
        },
        {
         "id": "rabbit",
         "label": "Agent Rabbit",
         "icon": "🐇"
        },
        {
         "id": "duck",
         "label": "Agent Duck",
         "icon": "🦆"
        }
       ]
      }
     ],
     "answer": {
      "spy": "fox"
     }
    },
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "spy-final",
    "title": "The Final Spy Mission",
    "story": "Agent Fox’s reminders contain the location of the whistle.\n\nListen to both messages, find the correct hiding place and recover it.",
    "after": "The golden whistle is recovered!\n\nAgent Hoot announces that graduation can begin.",
    "hints": [
     "One reminder tells you the box color, and the other tells you the symbol above it.",
     "Find the one box that matches both reminders together."
    ],
    "puzzle": {
     "type": "choice",
     "shuffleChoices": true,
     "prompt": "Listen to both of Agent Fox’s voice reminders and choose the hiding place with the golden whistle.",
     "listening": {
      "heading": "🎧 Agent Fox’s Voice Reminders",
      "clips": [
       {
        "id": "r1",
        "label": "Reminder 1",
        "kind": "speech",
        "text": "The whistle is inside a blue box."
       },
       {
        "id": "r2",
        "label": "Reminder 2",
        "kind": "speech",
        "text": "Look beneath the moon."
       }
      ]
     },
     "options": [
      "A",
      "B",
      "C",
      "D"
     ],
     "answers": [
      "C"
     ],
     "choiceCards": [
      {
       "value": "A",
       "label": "A · Blue box under star",
       "illustration": "hiding-box",
       "boxColor": "blue",
       "symbol": "star"
      },
      {
       "value": "B",
       "label": "B · Red box under star",
       "illustration": "hiding-box",
       "boxColor": "red",
       "symbol": "star"
      },
      {
       "value": "C",
       "label": "C · Blue box under moon",
       "illustration": "hiding-box",
       "boxColor": "blue",
       "symbol": "moon"
      },
      {
       "value": "D",
       "label": "D · Red box under moon",
       "illustration": "hiding-box",
       "boxColor": "red",
       "symbol": "moon"
      }
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "choice",
       "shuffleChoices": true,
       "prompt": "Listen to both of Agent Fox’s voice reminders and choose the hiding place with the golden whistle.",
       "listening": {
        "heading": "🎧 Agent Fox’s Voice Reminders",
        "clips": [
         {
          "id": "r1",
          "label": "Reminder 1",
          "kind": "speech",
          "text": "The whistle is inside a blue box."
         },
         {
          "id": "r2",
          "label": "Reminder 2",
          "kind": "speech",
          "text": "Look beneath the star."
         }
        ]
       },
       "options": [
        "A",
        "B",
        "C",
        "D"
       ],
       "answers": [
        "A"
       ],
       "choiceCards": [
        {
         "value": "A",
         "label": "A · Blue box under star",
         "illustration": "hiding-box",
         "boxColor": "blue",
         "symbol": "star"
        },
        {
         "value": "B",
         "label": "B · Red box under star",
         "illustration": "hiding-box",
         "boxColor": "red",
         "symbol": "star"
        },
        {
         "value": "C",
         "label": "C · Blue box under moon",
         "illustration": "hiding-box",
         "boxColor": "blue",
         "symbol": "moon"
        },
        {
         "value": "D",
         "label": "D · Red box under moon",
         "illustration": "hiding-box",
         "boxColor": "red",
         "symbol": "moon"
        }
       ]
      },
      {
       "type": "choice",
       "shuffleChoices": true,
       "prompt": "Listen to both of Agent Fox’s voice reminders and choose the hiding place with the golden whistle.",
       "listening": {
        "heading": "🎧 Agent Fox’s Voice Reminders",
        "clips": [
         {
          "id": "r1",
          "label": "Reminder 1",
          "kind": "speech",
          "text": "The whistle is inside a red box."
         },
         {
          "id": "r2",
          "label": "Reminder 2",
          "kind": "speech",
          "text": "Look beneath the star."
         }
        ]
       },
       "options": [
        "A",
        "B",
        "C",
        "D"
       ],
       "answers": [
        "B"
       ],
       "choiceCards": [
        {
         "value": "A",
         "label": "A · Blue box under star",
         "illustration": "hiding-box",
         "boxColor": "blue",
         "symbol": "star"
        },
        {
         "value": "B",
         "label": "B · Red box under star",
         "illustration": "hiding-box",
         "boxColor": "red",
         "symbol": "star"
        },
        {
         "value": "C",
         "label": "C · Blue box under moon",
         "illustration": "hiding-box",
         "boxColor": "blue",
         "symbol": "moon"
        },
        {
         "value": "D",
         "label": "D · Red box under moon",
         "illustration": "hiding-box",
         "boxColor": "red",
         "symbol": "moon"
        }
       ]
      },
      {
       "type": "choice",
       "shuffleChoices": true,
       "prompt": "Listen to both of Agent Fox’s voice reminders and choose the hiding place with the golden whistle.",
       "listening": {
        "heading": "🎧 Agent Fox’s Voice Reminders",
        "clips": [
         {
          "id": "r1",
          "label": "Reminder 1",
          "kind": "speech",
          "text": "The whistle is inside a red box."
         },
         {
          "id": "r2",
          "label": "Reminder 2",
          "kind": "speech",
          "text": "Look beneath the moon."
         }
        ]
       },
       "options": [
        "A",
        "B",
        "C",
        "D"
       ],
       "answers": [
        "D"
       ],
       "choiceCards": [
        {
         "value": "A",
         "label": "A · Blue box under star",
         "illustration": "hiding-box",
         "boxColor": "blue",
         "symbol": "star"
        },
        {
         "value": "B",
         "label": "B · Red box under star",
         "illustration": "hiding-box",
         "boxColor": "red",
         "symbol": "star"
        },
        {
         "value": "C",
         "label": "C · Blue box under moon",
         "illustration": "hiding-box",
         "boxColor": "blue",
         "symbol": "moon"
        },
        {
         "value": "D",
         "label": "D · Red box under moon",
         "illustration": "hiding-box",
         "boxColor": "red",
         "symbol": "moon"
        }
       ]
      }
     ]
    }
   }
  ]
 },
 {
  "id": 45,
  "version": 1,
  "storySequence": true,
  "title": "The Day It Rained Maple Syrup",
  "subtitle": "Save a town from the stickiest rainstorm ever!",
  "icon": "🍁",
  "color": "#b86826",
  "rating": "Adventurer",
  "guide": "Lily",
  "attribution": "Inspired by an original story by Shirley Qi.",
  "ending": "Ordinary rain begins to fall.\n\nThe last syrup washes away, and everyone in town can move again.\n\nThe inventor gives Lily a giant plate of pancakes.\n\n“Fixed forever!” he announces.\n\nHe presses one last button.\n\nPOOF!\n\nPowdered sugar begins to fall from the clouds.\n\nThe inventor quietly puts his screwdriver away.\n\nLily laughs.\n\n“At least this rain isn’t sticky!”\n\nTHE STICKY TOWN IS SAVED!",
  "scenes": [
   {
    "id": "syrup-flour",
    "title": "The Stickiest Place on Earth",
    "story": "Lily jumps into a puddle and lands in a strange town.\n\nSomething brown and sweet is falling from the sky.\n\nMaple syrup!\n\nThe mailman is stuck to a mailbox. The baker is stuck to his own door. Even a dog is stuck halfway through chasing its tail.\n\nLily’s shoes will not move.\n\nA magic flour bag has a recipe that can loosen the syrup.",
    "after": "POP!\n\nLily’s shoes come free.\n\nShe discovers a little rescue cart beside the bakery.",
    "hints": [
     "Find two numbers whose sum is 8 and whose difference is 2.",
     "Once you know Moon and Star, work out Sun, then add Moon + Moon + Star + Sun."
    ],
    "puzzle": {
     "type": "number",
     "prompt": "How many units of magic flour are needed?",
     "factClues": [
      "A Moon scoop and a Star scoop together hold 8 units.",
      "A Star scoop holds 2 more units than a Moon scoop.",
      "A Sun scoop holds 1 more unit than a Moon scoop."
     ],
     "scoopRecipe": {
      "heading": "Magic flour recipe:",
      "recipe": [
       {
        "icon": "🌙",
        "label": "Moon"
       },
       {
        "icon": "🌙",
        "label": "Moon"
       },
       {
        "icon": "⭐",
        "label": "Star"
       },
       {
        "icon": "☀️",
        "label": "Sun"
       }
      ]
     },
     "answer": 15
    },
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "syrup-cart",
    "title": "The Sticky Rescue Cart",
    "story": "Lily sprinkles magic flour around four trapped townspeople.\n\nThey can move again, but the streets are still too sticky to cross on foot.\n\nA remote-controlled rescue cart can carry them across.",
    "after": "Everyone reaches the dry platform.\n\n“My pancakes are getting cold!” cries the baker.\n\nLily looks around.\n\n“I think your entire town is becoming a pancake.”\n\nThe mayor points toward a giant vacuum in the workshop.",
    "hints": [
     "The cart holds at most 2 passengers and at most 7 total weight points.",
     "Because the cart is remote-controlled, you can drive it back across the sticky street empty!"
    ],
    "puzzle": {
     "type": "crossing",
     "allowEmpty": true,
     "maxPassengers": 2,
     "maxWeight": 7,
     "vehicleKind": "cart",
     "vehicleLabel": "Rescue cart",
     "bankLabels": [
      "Sticky street",
      "Dry platform"
     ],
     "actionLabel": "Drive the rescue cart",
     "prompt": "Rescue all four townspeople using the remote-controlled cart. At most 2 passengers and 7 total weight points per trip. The cart can cross empty.",
     "items": [
      {
       "id": "dog",
       "label": "Dog",
       "icon": "🐕",
       "weight": 2
      },
      {
       "id": "mailman",
       "label": "Mailman",
       "icon": "📬",
       "weight": 3
      },
      {
       "id": "baker",
       "label": "Baker",
       "icon": "👨‍🍳",
       "weight": 4
      },
      {
       "id": "mayor",
       "label": "Mayor",
       "icon": "🎩",
       "weight": 5
      }
     ]
    },
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "syrup-energy",
    "title": "The Super Syrup Sucker 3000",
    "story": "The workshop contains an enormous vacuum cleaner.\n\nIt has a long hose, four battery packs and a label:\n\nSUPER SYRUP SUCKER 3000.\n\nThe vacuum needs exactly 40 units of energy.",
    "after": "VRRRRRR!\n\nThe vacuum sucks up syrup, a sock, three pancakes and the mayor’s mustache.\n\n“MY MUSTACHE!”\n\nLily switches off the vacuum and gives it back.\n\nThe vacuum’s syrup tank is now full.",
    "hints": [
     "Count the cells in each battery pack by multiplying rows times columns.",
     "Find the group of battery packs whose cells add up to exactly 40."
    ],
    "puzzle": {
     "type": "subset-sum",
     "target": 40,
     "prompt": "Select the battery packs that provide exactly 40 units of energy.",
     "items": [
      {
       "id": "A",
       "label": "Pack A",
       "rows": 4,
       "cols": 5,
       "value": 20
      },
      {
       "id": "B",
       "label": "Pack B",
       "rows": 3,
       "cols": 6,
       "value": 18
      },
      {
       "id": "C",
       "label": "Pack C",
       "rows": 5,
       "cols": 6,
       "value": 30
      },
      {
       "id": "D",
       "label": "Pack D",
       "rows": 1,
       "cols": 2,
       "value": 2
      }
     ]
    },
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "syrup-barrels",
    "title": "The Great Syrup Traffic Jam",
    "story": "The vacuum cannot collect more syrup until its tank is emptied.\n\nThere are three barrels, and the town’s syrup-recycling machine needs exactly two liters in each barrel.",
    "after": "The barrels are ready, and Lily clears the remaining streets.\n\nEveryone cheers.\n\nSPLAT!\n\nA fresh blob of syrup lands on the mayor’s head.\n\nLily realizes that clearing the streets is not enough.\n\nThey must stop the syrup rain.",
    "hints": [
     "Start by pouring from the 6-liter barrel into the 4-liter barrel.",
     "Once barrel B has 4 liters, pour from B into the 2-liter barrel C."
    ],
    "puzzle": {
     "type": "jug",
     "theme": "syrup",
     "capacities": [
      6,
      4,
      2
     ],
     "initial": [
      6,
      0,
      0
     ],
     "operations": [
      "pour"
     ],
     "goal": {
      "amounts": [
       2,
       2,
       2
      ]
     },
     "prompt": "Barrel A holds 6 liters, barrel B holds 4 liters, and barrel C holds 2 liters. Your goal is to end with exactly 2 liters of syrup in each barrel.\n\nYou may pour syrup from one barrel into another. When pouring, continue until the first barrel is empty or the other is full."
    },
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "syrup-investigation",
    "title": "Mystery Above the Clouds",
    "story": "Lily follows the falling syrup to a floating weather workshop.\n\nAn inventor has connected a rain machine to his enormous breakfast machine.\n\nSomething has gone very wrong.",
    "after": "“The pipes are mixed up!” says Lily.\n\nThe inventor looks at his breakfast plate.\n\n“That explains why my pancakes are swimming.”\n\nLily opens the machine’s repair panel.",
    "hints": [
     "Compare what the Weather machine manual says with the Pipe connection diagram.",
     "Check the Water tank too — does it rule out running out of water?"
    ],
    "puzzle": {
     "type": "inspection",
     "fixed": true,
     "displayMode": "single",
     "prompt": "Inspect the evidence in the workshop and discover why maple syrup is falling from the sky.",
     "objects": [
      {
       "id": "weather-manual",
       "label": "Weather machine manual",
       "icon": "📘",
       "text": "“The rain machine sends whatever liquid enters its Rain pipe into the clouds.”"
      },
      {
       "id": "breakfast-manual",
       "label": "Breakfast machine manual",
       "icon": "📗",
       "text": "“The Pancake pipe sends its liquid onto breakfast plates.”"
      },
      {
       "id": "pipe-diagram",
       "label": "Pipe connection diagram",
       "icon": "🗺️",
       "text": "The Rain pipe is attached to the tank marked Maple Syrup. The Pancake pipe is attached to the tank marked Water."
      },
      {
       "id": "water-tank",
       "label": "Water tank",
       "icon": "💧",
       "text": "Full of ordinary water."
      },
      {
       "id": "breakfast-menu",
       "label": "Breakfast menu",
       "icon": "🥞",
       "text": "Pancakes, toast and orange juice."
      },
      {
       "id": "broom",
       "label": "Broom",
       "icon": "🧹",
       "text": "Completely dry, standing beside the door."
      }
     ],
     "fields": [
      {
       "id": "cause",
       "label": "What caused the syrup rain?",
       "kind": "choice",
       "options": [
        {
         "id": "mixed-pipes",
         "label": "The rain and pancake pipes are connected to the wrong tanks.",
         "icon": "🔧"
        },
        {
         "id": "no-water",
         "label": "The water tank has run out of water.",
         "icon": "💧"
        },
        {
         "id": "spilled-syrup",
         "label": "The inventor spilled syrup while making breakfast.",
         "icon": "🍁"
        }
       ]
      }
     ],
     "answer": {
      "cause": "mixed-pipes"
     }
    },
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "syrup-pipes",
    "title": "The Pancake Weather Machine",
    "story": "The inventor has disconnected the incorrectly attached pipes.\n\nLily must reconnect the water tank to the rain outlet and the syrup tank to the pancake outlet.",
    "after": "CLUNK! WHOOSH!\n\nPure water flows to the rain clouds, and sweet maple syrup flows neatly to the pancake plates.",
    "hints": [
     "Trace the Water path from the left of Row 1 to the Rain outlet on the right of Row 2, avoiding the blocked bricks.",
     "Keep the Syrup path from the left of Row 4 to the Pancakes outlet on the right of Row 3 completely separate so the liquids never mix."
    ],
    "puzzle": {
     "type": "rotation",
     "width": 4,
     "height": 4,
     "blocked": [
      4,
      8
     ],
     "ports": [
      [
       3,
       1
      ],
      [
       3,
       2
      ],
      [
       2,
       1
      ],
      [
       3,
       2
      ],
      [],
      [
       0,
       1
      ],
      [
       3,
       0
      ],
      [
       0,
       1
      ],
      [],
      [
       2,
       1
      ],
      [
       3,
       2
      ],
      [
       2,
       1
      ],
      [
       3,
       1
      ],
      [
       3,
       0
      ],
      [
       0,
       1
      ],
      [
       3,
       0
      ]
     ],
     "initial": [
      1,
      2,
      1,
      3,
      0,
      1,
      2,
      1,
      0,
      3,
      1,
      2,
      1,
      2,
      3,
      1
     ],
     "networks": [
      {
       "id": "water",
       "entry": {
        "cell": 0,
        "dir": 3
       },
       "exit": {
        "cell": 7,
        "dir": 1
       },
       "entryLabel": "💧 Water",
       "exitLabel": "🌧️ Rain"
      },
      {
       "id": "syrup",
       "entry": {
        "cell": 12,
        "dir": 3
       },
       "exit": {
        "cell": 11,
        "dir": 1
       },
       "entryLabel": "🍁 Syrup",
       "exitLabel": "🥞 Pancakes"
      }
     ],
     "prompt": "Rotate the pipe tiles so Water reaches the Rain outlet and Syrup reaches the Pancakes outlet without mixing or leaking."
    },
    "generator": {
     "fixed": true
    }
   }
  ]
 },
 {
  "id": 46,
  "version": 1,
  "storySequence": true,
  "title": "The Homework That Ran Away",
  "subtitle": "Where does homework go when nobody is looking?",
  "icon": "📚",
  "color": "#5a5b94",
  "rating": "Adventurer",
  "guide": "Max",
  "attribution": "Inspired by an original story by Bella Qi.",
  "ending": "MEOW!\n\nMax opens his eyes.\n\nHe is sitting at his desk.\n\nHis papers are scattered all over the room.\n\nIt was a dream!\n\nHis cat is sleeping on the missing homework, using it as a pillow.\n\nMax gently pulls the homework out.\n\nThe cat pulls it back.\n\nThe next morning, Max tells his teacher:\n\n“I did my homework. My cat slept on it.”\n\nThe teacher looks at the little paw print.\n\n“Well, at least somebody rested.”\n\nTHE HOMEWORK MYSTERY IS SOLVED!",
  "scenes": [
   {
    "id": "homework-footprints",
    "title": "The Empty Desk",
    "story": "Max finishes his homework and reaches for his pencil.\n\nWhen he looks back, the homework is gone!\n\nThe window is closed, and the door has not opened.\n\nBehind the bookshelf, Max discovers a tiny footprint shaped like folded paper.",
    "after": "The paper footprints lead to the bookshelf.\n\nA book swings open like a tiny door.\n\nMax steps through and falls into a mountain of worksheets.",
    "hints": [
     "Begin at the START square and follow only the folded-paper marks along the edges.",
     "At intersections, ignore the paw prints and shoe prints — stay on the folded-paper trail to its end."
    ],
    "puzzle": {
     "type": "grid-select",
     "width": 5,
     "height": 5,
     "start": [
      0,
      2
     ],
     "startLabel": "START",
     "answer": [
      4,
      1
     ],
     "gridAria": "5 by 5 floor map with crossing folded-paper, paw and shoe footprint trails",
     "trails": [
      {
       "kind": "paper",
       "points": [
        [
         0,
         2
        ],
        [
         1,
         2
        ],
        [
         1,
         1
        ],
        [
         2,
         1
        ],
        [
         2,
         2
        ],
        [
         3,
         2
        ],
        [
         3,
         1
        ],
        [
         4,
         1
        ]
       ]
      },
      {
       "kind": "paw",
       "points": [
        [
         2,
         0
        ],
        [
         2,
         1
        ],
        [
         2,
         2
        ],
        [
         2,
         3
        ],
        [
         3,
         3
        ],
        [
         4,
         3
        ]
       ]
      },
      {
       "kind": "shoe",
       "points": [
        [
         0,
         4
        ],
        [
         0,
         3
        ],
        [
         0,
         2
        ],
        [
         0,
         1
        ],
        [
         1,
         1
        ],
        [
         1,
         0
        ],
        [
         0,
         0
        ]
       ]
      }
     ],
     "prompt": "Follow the folded-paper footprints from START through the crossing trails and tap the square where they end."
    },
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "homework-note",
    "title": "The Land of Lost Papers",
    "story": "Worksheets flutter through the air like birds.\n\n“Have you checked your spelling?” asks a passing spelling test.\n\nMax spots a torn note on the floor.",
    "after": "The completed note points toward a giant pencil.\n\nThe pencil has two little shoes.\n\nUnfortunately, it walks backward and has forgotten where it started.",
    "hints": [
     "Rotate each torn fragment until the border lines and letters sit upright.",
     "Once all four pieces are placed in the 2 × 2 frame, read the message and pick the object it names."
    ],
    "puzzle": {
     "type": "fragment-assembly",
     "columns": 2,
     "rows": 2,
     "tileSize": 4,
     "noteArt": {
      "lines": [
       "THE PENCIL",
       "KNOWS",
       "WHERE",
       "TO GO."
      ]
     },
     "targetRows": [
      "AA..BB..",
      "A....B..",
      "..A...B.",
      "....B..B",
      "CC..DD..",
      "C..C.D..",
      "..C...DD",
      "C....D.."
     ],
     "pieces": [
      {
       "id": "p3",
       "label": "Piece A",
       "col": 0,
       "row": 1,
       "pixels": [
        "CC..",
        "C..C",
        "..C.",
        "C..."
       ]
      },
      {
       "id": "p1",
       "label": "Piece B",
       "col": 0,
       "row": 0,
       "pixels": [
        "AA..",
        "A...",
        "..A.",
        "...."
       ]
      },
      {
       "id": "p4",
       "label": "Piece C",
       "col": 1,
       "row": 1,
       "pixels": [
        "DD..",
        ".D..",
        "..DD",
        ".D.."
       ]
      },
      {
       "id": "p2",
       "label": "Piece D",
       "col": 1,
       "row": 0,
       "pixels": [
        "BB..",
        ".B..",
        "..B.",
        "B..B"
       ]
      }
     ],
     "initialTurns": {
      "p1": 1,
      "p2": 2,
      "p3": 3,
      "p4": 1
     },
     "allowedTurns": [
      0,
      1,
      2,
      3
     ],
     "frameLabel": "Torn note frame (2 × 2)",
     "responseOptions": [
      {
       "id": "pencil",
       "label": "Pencil",
       "icon": "✏️"
      },
      {
       "id": "eraser",
       "label": "Eraser",
       "icon": "🩹"
      },
      {
       "id": "ruler",
       "label": "Ruler",
       "icon": "📏"
      },
      {
       "id": "book",
       "label": "Book",
       "icon": "📘"
      }
     ],
     "answer": "pencil",
     "prompt": "Reassemble the four pieces of the torn note, read its message, and choose the object that knows where to go."
    },
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "homework-reverse-route",
    "title": "The Pencil That Walks Backward",
    "story": "The pencil remembers its footsteps, but not its original hiding place.\n\nIt shows you where it finished.\n\nMax must work backward to find the starting square.",
    "after": "Max finds the pencil’s original hiding place.\n\nIt is a little box of erasers.\n\nOne eraser opens a secret door into the Homework Factory.",
    "hints": [
     "Begin at the place where the pencil finished.",
     "Undo its last movement first, stepping in the opposite direction each time."
    ],
    "puzzle": {
     "type": "grid-select",
     "width": 5,
     "height": 5,
     "compass": true,
     "finish": [
      4,
      2
     ],
     "finishIcon": "✏️",
     "steps": [
      "One square down.",
      "Two squares right.",
      "One square down."
     ],
     "answer": [
      2,
      0
     ],
     "gridAria": "5 by 5 map showing the pencil finish square at column 5, row 3",
     "prompt": "The pencil followed these steps and finished at the marked square. Where did the pencil start?"
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "grid-select",
       "width": 5,
       "height": 5,
       "compass": true,
       "finish": [
        3,
        4
       ],
       "finishIcon": "✏️",
       "steps": [
        "Two squares down.",
        "One square right.",
        "One square down."
       ],
       "answer": [
        2,
        1
       ],
       "gridAria": "5 by 5 map showing the pencil finish square at column 4, row 5",
       "prompt": "The pencil followed these steps and finished at the marked square. Where did the pencil start?"
      },
      {
       "type": "grid-select",
       "width": 5,
       "height": 5,
       "compass": true,
       "finish": [
        1,
        3
       ],
       "finishIcon": "✏️",
       "steps": [
        "One square left.",
        "Two squares down.",
        "One square left."
       ],
       "answer": [
        3,
        1
       ],
       "gridAria": "5 by 5 map showing the pencil finish square at column 2, row 4",
       "prompt": "The pencil followed these steps and finished at the marked square. Where did the pencil start?"
      }
     ]
    }
   },
   {
    "id": "homework-gears",
    "title": "The Homework Factory",
    "story": "The Homework Factory produces the strangest assignments Max has ever seen.\n\nOne worksheet asks why socks disappear.\n\nAnother asks how many hairs a hamster has.\n\nA third asks why bananas cannot be used as telephones.\n\nThree connected gears control the factory’s sorting machine.",
    "after": "The gears turn correctly.\n\nThe factory stops.\n\nMax grabs a worksheet.\n\n“Oh no! This is somebody else’s homework!”\n\nFour suspicious worksheets slide out of the sorting machine.",
    "hints": [
     "Think about how many teeth move past the point where two gears meet.",
     "The first and third gears turn in the same direction."
    ],
    "puzzle": {
     "type": "gear-train",
     "gears": [
      {
       "id": "A",
       "label": "Gear A",
       "teeth": 12
      },
      {
       "id": "B",
       "label": "Gear B",
       "teeth": 10
      },
      {
       "id": "C",
       "label": "Gear C",
       "teeth": 14
      }
     ],
     "driverIndex": 0,
     "targetIndex": 2,
     "driverTurns": 7,
     "driverDirection": "clockwise",
     "prompt": "Gear A has 12 teeth, Gear B has 10 teeth, and Gear C has 14 teeth. If Gear A makes 7 full turns clockwise, how many full turns does Gear C make, and in which direction?"
    },
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "homework-investigation",
    "title": "The Great Homework Detective",
    "story": "Four worksheets claim to belong to Max.\n\nThey look almost identical.\n\nMax remembers three little details about his real homework.",
    "after": "“That’s mine!” cries Max.\n\nHe reaches for the worksheet.\n\nSuddenly, it grows two little paper legs and runs away.",
    "hints": [
     "Check the Homework diary, Teacher’s reward note, and Memory of the desk.",
     "All three details — subject, sticker, and corner mark — must match the same worksheet."
    ],
    "puzzle": {
     "type": "inspection",
     "fixed": true,
     "displayMode": "single",
     "prompt": "Inspect the evidence and identify which worksheet belongs to Max.",
     "objects": [
      {
       "id": "homework-diary",
       "label": "Homework diary",
       "icon": "📓",
       "text": "“Tonight’s assignment: finish the math worksheet.”"
      },
      {
       "id": "reward-note",
       "label": "Teacher’s reward note",
       "icon": "⭐",
       "text": "“Max earned a star sticker on his homework today.”"
      },
      {
       "id": "desk-memory",
       "label": "Memory of the desk",
       "icon": "🐾",
       "text": "Max remembers a little paw-shaped mark on the corner of his worksheet."
      },
      {
       "id": "pencil-case",
       "label": "Pencil case",
       "icon": "✏️",
       "text": "Contains two pencils and an eraser."
      },
      {
       "id": "school-timetable",
       "label": "School timetable",
       "icon": "🗓️",
       "text": "Math, spelling and art."
      },
      {
       "id": "water-bottle",
       "label": "Water bottle",
       "icon": "🧴",
       "text": "Closed, standing upright beside the books."
      }
     ],
     "fields": [
      {
       "id": "worksheet",
       "label": "Which worksheet belongs to Max?",
       "kind": "choice",
       "options": [
        {
         "id": "A",
         "label": "A · Math · ⭐ Star · ☕ Coffee stain",
         "icon": "📄"
        },
        {
         "id": "B",
         "label": "B · Spelling · ⭐ Star · 🐾 Paw print",
         "icon": "📄"
        },
        {
         "id": "C",
         "label": "C · Math · 🌙 Moon · 🐾 Paw print",
         "icon": "📄"
        },
        {
         "id": "D",
         "label": "D · Math · ⭐ Star · 🐾 Paw print",
         "icon": "📄"
        }
       ]
      }
     ],
     "answer": {
      "worksheet": "D"
     }
    },
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "homework-bells",
    "title": "The Door That Never Opens",
    "story": "The homework runs through a giant door.\n\nTwo strange bells control its lock.\n\nThe door will open only when both bells ring on the same beat.",
    "after": "DING!\n\nBoth bells ring together, and the door opens.\n\nMax sees his homework resting on an enormous throne.\n\nHe rushes toward it.\n\nThe throne begins to purr.\n\nThe room shakes.\n\nMax tries to grab the homework, but it slips away again.\n\nHe becomes so upset that he starts crying.",
    "hints": [
     "Count forward by 4s from beat 2 for Bell A, and by 3s from beat 5 for Bell B.",
     "Find the very first beat number that appears in both lists."
    ],
    "puzzle": {
     "type": "periodic-sync",
     "theme": "bells",
     "runLabel": "Ring the bells",
     "onLabel": "DING!",
     "offLabel": "Quiet",
     "answerLabel": "First beat when both bells ring together",
     "prompt": "Predict the first beat when Bell A and Bell B both ring together.",
     "signals": [
      {
       "id": "A",
       "label": "Bell A",
       "icon": "🔔",
       "color": "#c98a2c",
       "first": 2,
       "interval": 4
      },
      {
       "id": "B",
       "label": "Bell B",
       "icon": "🛎️",
       "color": "#5e6ca8",
       "first": 5,
       "interval": 3
      }
     ]
    },
    "generator": {
     "fixed": true
    }
   }
  ]
 }
];
if(typeof module!=='undefined')module.exports=campaigns;
else root.AdventureDefinitions=campaigns;
})(typeof window!=='undefined'?window:globalThis);
