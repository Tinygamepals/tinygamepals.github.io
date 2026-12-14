(function(root){'use strict';
const adventure={
  "id": 45,
  "version": 1,
  "storySequence": true,
  "title": "The Day It Rained Maple Syrup",
  "subtitle": "Save a town from the stickiest rainstorm ever!",
  "icon": "🍁",
  "color": "#b86826",
  "rating": "Expert 🔥",
  "guide": "Tara",
  "attribution": "Inspired by an original story by Shirley Qi.",
  "ending": "Ordinary rain washes away the last syrup, and everyone can move again. The grateful citizens build giant vacuum cleaners to protect Candy Crush Salad from future syrup storms. The inventor gives Tara a giant plate of pancakes. “Fixed forever!” he announces, pressing one last button.\n\nPOOF! Powdered sugar falls from the clouds. The inventor quietly puts his screwdriver away. Tara laughs. “At least this rain isn’t sticky!” THE MAPLE SYRUP HERO!",
  "scenes": [
   {
    "id": "syrup-flour",
    "title": "The Stickiest Place on Earth",
    "story": "Tara arrives in Candy Crush Salad, a mysterious world where almost everything is made from maple syrup. Suddenly, a sticky drop lands on her nose. It's raining maple syrup!\n\nThe mailman is stuck to a mailbox, the baker to his door, and a dog halfway through chasing its tail. Now Tara’s shoes are stuck too! A magic flour recipe might help her break free.",
    "after": "POP! Tara’s shoes come free. She discovers a little rescue cart beside the bakery.",
    "hints": [
     "Find two numbers whose sum is 8 and whose difference is 2.",
     "Once you know Moon and Star, work out Sun, then add Moon + Moon + Star + Sun."
    ],
    "puzzle": {
     "type": "number",
     "prompt": "How many units of magic flour are needed?",
     "factClues": [
      "🌙 Moon + ⭐ Star = 8 units",
      "⭐ Star holds 2 more units than 🌙 Moon.",
      "☀️ Sun holds 1 more unit than 🌙 Moon."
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
    "story": "Tara sprinkles magic flour around four trapped townspeople. They can move again, and she also needs to transport a barrel of magic flour, but the streets are still too sticky to cross on foot. A remote-controlled rescue cart can carry them across.",
    "after": "Everyone and the magic flour barrel reach the dry platform safely. “My pancakes are getting cold!” cries the baker. Tara looks around. “I think your entire town is becoming a pancake.”\n\nThe mayor points toward a giant vacuum in the workshop.",
    "hints": [
     "The cart carries at most 2 passengers or objects and at most 300 lbs per trip, and it can return empty.",
     "Try pairing a heavier passenger with a lighter one so no load goes over 300 lbs, and see if anything must ride alone."
    ],
    "puzzle": {
     "type": "crossing",
     "allowEmpty": true,
     "maxPassengers": 2,
     "maxWeight": 300,
     "weightUnit": "lbs",
     "objective": "fewestLoadedOutboundTrips",
     "vehicleKind": "cart",
     "vehicleLabel": "Rescue cart",
     "bankLabels": [
      "Sticky street",
      "Dry platform"
     ],
     "prompt": "Can you transport everyone and the magic flour to the dry platform in the fewest trips possible?\n\nThe cart can carry up to 2 passengers or objects with a combined weight of no more than 300 lbs. It can return empty.",
     "items": [
      {
       "id": "dog",
       "label": "Dog",
       "icon": "🐕",
       "weight": 40
      },
      {
       "id": "mailman",
       "label": "Mailman",
       "icon": "📬",
       "weight": 130
      },
      {
       "id": "baker",
       "label": "Baker",
       "icon": "👨‍🍳",
       "weight": 160
      },
      {
       "id": "mayor",
       "label": "Mayor",
       "icon": "🎩",
       "weight": 190
      },
      {
       "id": "flour",
       "label": "Flour barrel",
       "icon": "🛢️",
       "weight": 280
      }
     ]
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "syrup-energy",
    "title": "The Super Syrup Sucker 3000",
    "story": "Inside the workshop is an enormous vacuum with a long hose, six battery packs and a label: SUPER SYRUP SUCKER 3000. It needs exactly 40 units of energy.",
    "after": "VRRRRRR! The vacuum sucks up syrup, a sock and three pancakes. Suddenly, it stops working. A giant lump of syrup has clogged it!\n\nTara reverses the vacuum. SPLAT! The sticky lump lands on the mayor’s head, giving him a ridiculous maple syrup hairstyle. Everyone bursts into laughter. The vacuum works again, but the syrup tank is now full.",
    "hints": [
     "Count the cells in each battery pack by multiplying rows times columns.",
     "Find the group of battery packs whose cells add up to exactly 40."
    ],
    "puzzle": {
     // Expert exact-total selection requires counting visual cells before searching combinations.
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
       "rows": 2,
       "cols": 4,
       "value": 8
      },
      {
       "id": "E",
       "label": "Pack E",
       "rows": 3,
       "cols": 5,
       "value": 15
      },
      {
       "id": "F",
       "label": "Pack F",
       "rows": 2,
       "cols": 6,
       "value": 12
      }
     ]
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "syrup-barrels",
    "title": "The Great Syrup Traffic Jam",
    "story": "The vacuum cannot collect more syrup until its tank is emptied.\n\nThere are three barrels — Barrel A is full, Barrel C already holds one liter, and the town’s syrup-recycling machine needs exactly two liters in each barrel.",
    "after": "The barrels are ready, and Tara clears the remaining streets. Everyone cheers. SPLAT! A fresh blob of syrup lands on Tara’s nose.\n\nTara realizes that clearing the streets is not enough. They must stop the syrup rain.",
    "hints": [
     "The total amount of syrup stays the same. Think about how much space is left in each barrel.",
     "Try filling Barrel B from Barrel A first."
    ],
    "puzzle": {
     "type": "jug",
     "theme": "syrup",
     "capacities": [
      5,
      4,
      2
     ],
     "initial": [
      5,
      0,
      1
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
     "prompt": "Barrel A holds 5 liters, Barrel B holds 4 liters, and Barrel C holds 2 liters. Your goal is to end with exactly 2 liters of syrup in each barrel.\n\nYou may pour syrup from one barrel into another. When pouring, continue until the first barrel is empty or the other is full."
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "syrup-investigation",
    "title": "Mystery Above the Clouds",
    "story": "Tara follows the falling syrup to a floating weather workshop. An inventor has connected a rain machine to his enormous breakfast machine. Something has gone very wrong!",
    "after": "“The pipes are mixed up!” says Tara. The inventor looks at his breakfast plate. “That explains why my pancakes are swimming.” Tara opens the machine’s repair panel.",
    "hints": [
     "Compare the two manuals with the pipe diagram.",
     "Trace where each liquid goes, and what the machine does with it."
    ],
    "puzzle": {
     "type": "inspection",
     "fixed": true,
     "displayMode": "inline",
     "prompt": "Inspect the evidence in the workshop.",
     "objects": [
      {
       "id": "weather-manual",
       "label": "Weather machine manual",
       "icon": "📘",
       "text": "“The rain machine sends whatever liquid enters its Rain pipe into the clouds.”",
       "shortLabel": "Machine manual"
      },
      {
       "id": "breakfast-manual",
       "label": "Breakfast machine manual",
       "icon": "📗",
       "text": "“The Pancake pipe sends its liquid onto breakfast plates.”",
       "shortLabel": "Breakfast manual"
      },
      {
       "id": "pipe-diagram",
       "label": "Pipe connection diagram",
       "icon": "🗺️",
       "text": "The Rain pipe is attached to the tank marked Maple Syrup. The Pancake pipe is attached to the tank marked Water.",
       "shortLabel": "Pipe diagram",
       "table": {
        "headers": [
         "Tank",
         "Connected pipe"
        ],
        "rows": [
         [
          "Water",
          "Pancake"
         ],
         [
          "Maple Syrup",
          "Rain"
         ]
        ]
       }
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
     },
     "requiredEvidence": [
      "weather-manual",
      "breakfast-manual",
      "pipe-diagram"
     ],
     "inspectInline": true
    },
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "syrup-pipes",
    "title": "The Pancake Weather Machine",
    "story": "The inventor has disconnected the incorrectly attached pipes.\n\nTara must reconnect the water tank to the rain outlet and the syrup tank to the pancake outlet.",
    "after": "CLUNK! WHOOSH!\n\nPure water flows to the rain clouds, and sweet maple syrup flows neatly to the pancake plates.",
    "puzzle": {
     "type": "rotation",
     "fixed": true,
     "width": 4,
     "height": 4,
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
       1,
       3
      ],
      [
       2,
       3
      ],
      [
       0,
       1,
       2
      ],
      [
       0,
       3
      ],
      [
       2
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
       3
      ],
      [
       1,
       3
      ],
      [
       0,
       1,
       3
      ],
      [
       1,
       3
      ]
     ],
     "initial": [
      3,
      3,
      1,
      1,
      2,
      3,
      3,
      3,
      1,
      2,
      1,
      1,
      2,
      2,
      3,
      3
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
       "id": "water",
       "entry": {
        "cell": 0,
        "dir": 3
       },
       "exit": {
        "cell": 11,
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
        "cell": 15,
        "dir": 1
       },
       "entryLabel": "🍁 Syrup",
       "exitLabel": "🥞 Pancakes"
      }
     ],
     "prompt": "Rotate the pipes to connect Water to Rain and Syrup to Pancakes. Every opening must connect, and every tile must be used. Keep the two networks separate.",
     "checkLabel": "Check the pipes",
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
    "stateVersion": 3
   }
  ]
};
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
