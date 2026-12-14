(function(root){'use strict';
const adventure={
  "id": 6,
  "version": 2,
  "rating": "Expert 🔥",
  "title": "The Cursed Carnival",
  "subtitle": "Someone has stolen midnight!",
  "icon": "🎡",
  "color": "#ad6228",
  "guide": "Mr Hops the rabbit",
  "storySequence": true,
  "ending": "Oliver turns the clock. DONG! Midnight arrives, all 24 visitors can go home, and the seven golden tickets shine. Mr Hops hangs up a sign: TOMORROW’S CARNIVAL — GHOSTS GET IN FREE! Oliver smiles. “Tomorrow might be even better.”\n\nMr Hops tries to ring the bell with his ears, but accidentally rings the popcorn machine instead. Popcorn rains all over the carnival!",
  "scenes": [
   {
    "id": "mirror",
    "title": "The Hall of Mirrors",
    "story": "You arrive at a carnival that never closes. The clock says 11:59, but it has said that for hours! Twenty-four visitors cannot leave.\n\nA talking rabbit in a top hat bounds over. “I’m Mr Hops. Someone stole midnight! Find seven golden tickets and we can open the clock tower.” The first ticket is trapped behind a mirror.",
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
     "instruction": "Act out your secret character using seated or standing gestures. Keep the card hidden and let another person guess who you are. Tap They guessed it when they guess correctly.",
     "target": {
      "icon": "🤡",
      "label": "Clown",
      "detail": "A clown juggling imaginary balls."
     },
     "secret": true,
     "fixed": true,
     "activityHints": [
      "Simple seated or standing gestures work great—no actual acrobatics needed.",
      "Keep the card hidden and try another gesture if they need another clue."
     ],
     "completionLabel": "They guessed it"
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "performance",
       "prompt": "Act out your secret carnival character.",
       "instruction": "Act out your secret character using seated or standing gestures. Keep the card hidden and let another person guess who you are. Tap They guessed it when they guess correctly.",
       "target": {
        "icon": "🦁",
        "label": "Lion",
        "detail": "A lion giving a mighty roar."
       },
       "secret": true,
       "fixed": true,
       "activityHints": [
        "Simple seated or standing gestures work great—no actual acrobatics needed.",
        "Keep the card hidden and try another gesture if they need another clue."
       ],
       "completionLabel": "They guessed it"
      },
      {
       "type": "performance",
       "prompt": "Act out your secret carnival character.",
       "instruction": "Act out your secret character using seated or standing gestures. Keep the card hidden and let another person guess who you are. Tap They guessed it when they guess correctly.",
       "target": {
        "icon": "🏋️",
        "label": "Strongman",
        "detail": "A strongman lifting a heavy weight."
       },
       "secret": true,
       "fixed": true,
       "activityHints": [
        "Simple seated or standing gestures work great—no actual acrobatics needed.",
        "Keep the card hidden and try another gesture if they need another clue."
       ],
       "completionLabel": "They guessed it"
      },
      {
       "type": "performance",
       "prompt": "Act out your secret carnival character.",
       "instruction": "Act out your secret character using seated or standing gestures. Keep the card hidden and let another person guess who you are. Tap They guessed it when they guess correctly.",
       "target": {
        "icon": "🎩",
        "label": "Magician",
        "detail": "A magician pulling something from a hat."
       },
       "secret": true,
       "fixed": true,
       "activityHints": [
        "Simple seated or standing gestures work great—no actual acrobatics needed.",
        "Keep the card hidden and try another gesture if they need another clue."
       ],
       "completionLabel": "They guessed it"
      },
      {
       "type": "performance",
       "prompt": "Act out your secret carnival character.",
       "instruction": "Act out your secret character using seated or standing gestures. Keep the card hidden and let another person guess who you are. Tap They guessed it when they guess correctly.",
       "target": {
        "icon": "🤖",
        "label": "Robot",
        "detail": "A robot doing a funny dance."
       },
       "secret": true,
       "fixed": true,
       "activityHints": [
        "Simple seated or standing gestures work great—no actual acrobatics needed.",
        "Keep the card hidden and try another gesture if they need another clue."
       ],
       "completionLabel": "They guessed it"
      },
      {
       "type": "performance",
       "prompt": "Act out your secret carnival character.",
       "instruction": "Act out your secret character using seated or standing gestures. Keep the card hidden and let another person guess who you are. Tap They guessed it when they guess correctly.",
       "target": {
        "icon": "🎪",
        "label": "Circus acrobat",
        "detail": "A circus acrobat pretending to balance."
       },
       "secret": true,
       "fixed": true,
       "activityHints": [
        "Simple seated or standing gestures work great—no actual acrobatics needed.",
        "Keep the card hidden and try another gesture if they need another clue."
       ],
       "completionLabel": "They guessed it"
      }
     ]
    },
    "stateVersion": 2
   },
   {
    "id": "coaster",
    "title": "The twisted roller coaster",
    "story": "The roller-coaster rails have twisted into a jumble. Two carriages wait at the entrances.\n\nRepair both tracks so the carriages can reach their own stations.",
    "after": "Both empty carriages roll through the repaired tracks. One delivers Ticket 4 of 7. Under its seat is a scrap of a diary.",
    "puzzle": {
     "type": "rotation",
     "fixed": true,
     "width": 4,
     "height": 4,
     "blocked": [],
     "ports": [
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
       1,
       2
      ],
      [
       0,
       1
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
       0,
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
       1,
       2
      ],
      [
       2,
       3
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
       0,
       3
      ],
      [
       0,
       1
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
       "id": "red",
       "entry": {
        "cell": 0,
        "dir": 3
       },
       "exit": {
        "cell": 3,
        "dir": 1
       },
       "entryLabel": "🔴 Red carriage",
       "exitLabel": "🚩 Red station"
      },
      {
       "id": "blue",
       "entry": {
        "cell": 12,
        "dir": 3
       },
       "exit": {
        "cell": 15,
        "dir": 1
       },
       "entryLabel": "🔵 Blue carriage",
       "exitLabel": "🏁 Blue station"
      }
     ],
     "prompt": "Rotate the track tiles so each carriage reaches its own station. Every opening must connect, and every tile must be used. Keep the two networks separate.",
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
     "fixed": true,
     "variants": [
      {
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
         1,
         2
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
         1,
         3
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
        2,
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
         "id": "red",
         "entry": {
          "cell": 0,
          "dir": 3
         },
         "exit": {
          "cell": 7,
          "dir": 1
         },
         "entryLabel": "🔴 Red carriage",
         "exitLabel": "🚩 Red station"
        },
        {
         "id": "blue",
         "entry": {
          "cell": 12,
          "dir": 3
         },
         "exit": {
          "cell": 11,
          "dir": 1
         },
         "entryLabel": "🔵 Blue carriage",
         "exitLabel": "🏁 Blue station"
        }
       ],
       "prompt": "Rotate the track tiles so each carriage reaches its own station. Every opening must connect, and every tile must be used. Keep the two networks separate.",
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
      }
     ]
    },
    "stateVersion": 2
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
 };
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
