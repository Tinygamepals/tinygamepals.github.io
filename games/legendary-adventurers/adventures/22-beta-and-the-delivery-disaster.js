(function(root){'use strict';
const adventure={
  "id": 22,
  "title": "Beta and the Delivery Disaster",
  "subtitle": "Solve the mystery of the town’s mixed-up packages.",
  "icon": "🤖",
  "color": "#477c9d",
  "rating": "Adventurer",
  "guide": "Beta",
  "ending": "Beta puts on his new hat. QUACK! A tiny rubber duck pops out of the top.\n\nThe mayor turns around. “Oh no! Another duck?” “Don’t worry,” says Beta. “This one’s mine!”",
  "scenes": [
   {
    "id": "delivery-clues",
    "puzzle": {
     "type": "inspection",
     "fixed": true,
     "prompt": "Inspect the evidence to find where the packages came from.",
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
    "story": "“BETA!” shouts the baker. “I ordered strawberries, not muddy boots!” The doctor gets a birthday cake, and the mayor gets a squeaky rubber duck.\n\nBeta checks his list. “But it says everything was delivered perfectly!”",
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
     "cycleQuestion": "Where will Pip be after 17 moves?",
     "stationLabel": ""
    }
   },
   {
    "id": "robot-rescue-followup-1",
    "title": "Lights in the Delivery Room",
    "story": "The delivery room is dark. Pip points to some toy-like light tiles.\n\n“Turn these until the battery powers both lamps.”",
    "after": "The lights come on. Beta sees returned parcels behind a locked shelf—and a lunch area beside the packing table.",
    "puzzle": {
     "type": "rotation",
     "fixed": true,
     "width": 3,
     "height": 3,
     "blocked": [],
     "ports": [
      [
       2
      ],
      [
       1
      ],
      [
       1,
       2,
       3
      ],
      [
       0,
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
       0,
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
       1,
       3
      ]
     ],
     "initial": [
      1,
      2,
      1,
      0,
      1,
      3,
      2,
      3,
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
      0
     ],
     "networks": [
      {
       "id": "power",
       "entry": {
        "cell": 3,
        "dir": 3
       },
       "exits": [
        {
         "cell": 2,
         "dir": 1,
         "label": "💡 Lamp 1"
        },
        {
         "cell": 8,
         "dir": 1,
         "label": "🏮 Lamp 2"
        }
       ],
       "entryLabel": "🔋 Battery",
       "exitLabel": "💡 Lamps"
      }
     ],
     "prompt": "Rotate the light tiles so the battery powers both lamps. Every opening must connect, and every tile must be used.",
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
    "stateVersion": 2
   },
   {
    "id": "robot-rescue-followup-2",
    "title": "The Returned Parcels",
    "story": "Beta finds six returned parcels behind a locked shelf. “My scanner can read their tracking numbers, but its screen keeps going blank!” Help Beta remember the numbers in order to unlock the shelf.",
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
       "mixed": true,
       "single": 2,
       "double": 4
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
     "prompt": "Inspect the evidence to work out both parts of the mystery.",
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
    "story": "Beta looks around the delivery room. “The packages were supposed to go to the right people. What went wrong?” Help Beta investigate!",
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
};
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
