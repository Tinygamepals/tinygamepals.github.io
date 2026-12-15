(function(root){'use strict';
const adventure={
  "id": 1,
  "version": 2,
  "title": "Survival Island",
  "rating": "Explorer",
  "subtitle": "Three crystals. One dragon-sized escape.",
  "icon": "🏝️",
  "color": "#0c8c79",
  "guide": "Mango the monkey",
  "ending": "The three crystals shoot beams into the ocean, and the island begins to sink! “Climb aboard!” roars the dragon. Mango jumps onto its tail, wearing the golden compass like a medal.\n\nYou fly home just as the last palm tree disappears. The crystals become friendship necklaces, promising another adventure together. THE DRAGON RIDERS! Mango points the compass at the kitchen. “Next expedition: bananas!”",
  "scenes": [
   {
    "id": "chest",
    "title": "Day 1: The mysterious island",
    "story": "CRASH! A storm destroys your ship. You wake on an island that isn’t on any map. Your backpack is empty.\n\nAfter exploring the beach, you find an ancient locked chest. A note on its lid gives three clues.",
    "after": "CLICK! Inside are a golden compass, three bottles of water and an ancient map with a red X at a cave.\n\nA monkey swoops down, snatches the compass and disappears into the jungle. “My shiny banana!”",
    "puzzle": {
     "type": "code",
     "numberFamily": true,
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
     "randomNumberCode": "island",
     "fixed": true,
     "variants": [
      {
       "type": "code",
     "numberFamily": true,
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
     "numberFamily": true,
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
     "numberFamily": true,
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
    "after": "Your shelter survives the storm. The monkey creeps inside to stay dry. You share a little water, and he gives back the compass. His name is Mango.\n\nAt sunrise you find a note: “When the sun rises, the island will begin to sink. Find the three crystals before sunset.” The compass points toward the red X.",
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
       "details": [
        "2 meters above usual sea level",
        "Rock roof",
        "Entrance faces east"
       ],
       "icon": "🏠",
       "high": false,
       "roof": true,
       "facing": "east"
      },
      {
       "value": "B",
       "label": "B. Mountain cave",
       "details": [
        "5 meters above usual sea level",
        "Rock roof",
        "Entrance faces west"
       ],
       "icon": "🏠",
       "high": true,
       "roof": true,
       "facing": "west"
      },
      {
       "value": "C",
       "label": "C. Forest clearing",
       "details": [
        "6 meters above usual sea level",
        "No roof",
        "Sheltered from wind"
       ],
       "icon": "🏠",
       "high": true,
       "roof": false,
       "facing": "east"
      },
      {
       "value": "D",
       "label": "D. Rocky hideout",
       "details": [
        "4 meters above usual sea level",
        "Rock roof",
        "Entrance faces east"
       ],
       "icon": "🏠",
       "high": true,
       "roof": true,
       "facing": "east"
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
         "details": [
          "7 meters above usual sea level",
          "No roof",
          "Sheltered from wind"
         ],
         "icon": "🏠",
         "high": true,
         "roof": false,
         "facing": "west"
        },
        {
         "value": "B",
         "label": "B. Stone hollow",
         "details": [
          "6 meters above usual sea level",
          "Rock roof",
          "Entrance faces west"
         ],
         "icon": "🏠",
         "high": true,
         "roof": true,
         "facing": "west"
        },
        {
         "value": "C",
         "label": "C. Tide cave",
         "details": [
          "3 meters above usual sea level",
          "Rock roof",
          "Entrance faces west"
         ],
         "icon": "🏠",
         "high": false,
         "roof": true,
         "facing": "west"
        },
        {
         "value": "D",
         "label": "D. Ridge den",
         "details": [
          "5 meters above usual sea level",
          "Rock roof",
          "Entrance faces east"
         ],
         "icon": "🏠",
         "high": true,
         "roof": true,
         "facing": "east"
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
         "details": [
          "1 meter above usual sea level",
          "Rock roof",
          "Entrance faces east"
         ],
         "icon": "🏠",
         "high": false,
         "roof": true,
         "facing": "east"
        },
        {
         "value": "B",
         "label": "B. Pine glade",
         "details": [
          "5 meters above usual sea level",
          "No roof",
          "Sheltered from wind"
         ],
         "icon": "🏠",
         "high": true,
         "roof": false,
         "facing": "east"
        },
        {
         "value": "C",
         "label": "C. Granite nook",
         "details": [
          "4 meters above usual sea level",
          "Rock roof",
          "Entrance faces east"
         ],
         "icon": "🏠",
         "high": true,
         "roof": true,
         "facing": "east"
        },
        {
         "value": "D",
         "label": "D. Windy cavern",
         "details": [
          "6 meters above usual sea level",
          "Rock roof",
          "Entrance faces west"
         ],
         "icon": "🏠",
         "high": true,
         "roof": true,
         "facing": "west"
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
         "details": [
          "7 meters above usual sea level",
          "Rock roof",
          "Entrance faces west"
         ],
         "icon": "🏠",
         "high": true,
         "roof": true,
         "facing": "west"
        },
        {
         "value": "B",
         "label": "B. Sea grotto",
         "details": [
          "4 meters above usual sea level",
          "Rock roof",
          "Entrance faces west"
         ],
         "icon": "🏠",
         "high": false,
         "roof": true,
         "facing": "west"
        },
        {
         "value": "C",
         "label": "C. Sunrise cave",
         "details": [
          "8 meters above usual sea level",
          "Rock roof",
          "Entrance faces east"
         ],
         "icon": "🏠",
         "high": true,
         "roof": true,
         "facing": "east"
        },
        {
         "value": "D",
         "label": "D. Meadow overlook",
         "details": [
          "9 meters above usual sea level",
          "No roof",
          "Sheltered from wind"
         ],
         "icon": "🏠",
         "high": true,
         "roof": false,
         "facing": "west"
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
     "factClues": [
      "🍎 Apple = 6",
      "🍌 Banana = 4",
      "🍐 Pear = 5"
     ]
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
       "factClues": [
        "🍎 Apple = 3",
        "🍌 Banana = 2",
        "🍐 Pear = 7"
       ]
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
       "factClues": [
        "🍎 Apple = 5",
        "🍌 Banana = 3",
        "🍐 Pear = 6"
       ]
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
       "factClues": [
        "🍎 Apple = 4",
        "🍌 Banana = 5",
        "🍐 Pear = 4"
       ]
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
       "factClues": [
        "🍎 Apple = 7",
        "🍌 Banana = 3",
        "🍐 Pear = 5"
       ]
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
 };
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
