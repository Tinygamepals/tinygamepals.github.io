(function(root){'use strict';
const adventure={
  "id": 16,
  "title": "The Coral Express",
  "subtitle": "Get the underwater train back on track.",
  "icon": "🚂",
  "color": "#287f87",
  "rating": "Expert 🔥",
  "guide": "Conductor Pearl the seahorse",
  "ending": "Pearl opens the enormous suitcase. One tiny sandwich sits on a velvet cushion. “It needed the legroom,” explains the passenger.",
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
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "16:tickets",
      "guide": "Conductor Pearl the seahorse"
     }
    }
   },
   {
    "id": "route",
    "title": "The Enchanted Track Map",
    "story": "The missing track map is locked inside a magical chest. Pearl must collect enough magic from the enchanted pearls to open it.",
    "puzzle": {
     "type": "score-path",
     "collectionTheme": "pearls",
     "width": 5,
     "height": 5,
     "grid": [
      {
       "kind": "grass",
       "value": 0
      },
      {
       "kind": "pearl-dark",
       "value": -1
      },
      {
       "kind": "grass",
       "value": 0
      },
      {
       "kind": "grass",
       "value": 0
      },
      {
       "kind": "pearl-small",
       "value": 1
      },
      {
       "kind": "grass",
       "value": 0
      },
      {
       "kind": "grass",
       "value": 0
      },
      {
       "kind": "pearl-large",
       "value": 3
      },
      {
       "kind": "grass",
       "value": 0
      },
      {
       "kind": "pearl-large",
       "value": 3
      },
      {
       "kind": "pearl-small",
       "value": 1
      },
      {
       "kind": "grass",
       "value": 0
      },
      {
       "kind": "grass",
       "value": 0
      },
      {
       "kind": "grass",
       "value": 0
      },
      {
       "kind": "pearl-dark",
       "value": -1
      },
      {
       "kind": "pearl-small",
       "value": 1
      },
      {
       "kind": "pearl-dark",
       "value": -1
      },
      {
       "kind": "grass",
       "value": 0
      },
      {
       "kind": "pearl-small",
       "value": 1
      },
      {
       "kind": "pearl-small",
       "value": 1
      },
      {
       "kind": "grass",
       "value": 0
      },
      {
       "kind": "grass",
       "value": 0
      },
      {
       "kind": "grass",
       "value": 0
      },
      {
       "kind": "grass",
       "value": 0
      },
      {
       "kind": "grass",
       "value": 0
      }
     ],
     "prompt": "Move right or down. Reach the treasure chest with the most magic.",
     "activityHints": [
      "Compare routes before moving. A large pearl is worth three small pearls.",
      "Sometimes losing one magic lets you collect more magic later."
     ]
    },
    "after": "The chest pops open and the missing track map floats into Pearl’s fins. The Coral Express is back on track!",
    "generator": {
     "magicCollection": true
    },
    "stateVersion": 3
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
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "16:signal",
      "guide": "Conductor Pearl the seahorse"
     }
    }
   },
   {
    "id": "luggage",
    "title": "The luggage switches",
    "story": "Pearl needs to send both luggage trains to the matching platforms. Red and Blue each start at their own switch.",
    "puzzle": {
     "type": "railway-switches",
     "fixed": true,
     "prompt": "Set the switches so both trains reach their own station.",
     "switches": [
      {
       "id": "S1",
       "states": [
        "left",
        "right"
       ],
       "routes": {
        "left": "S3.upper",
        "right": "siding"
       }
      },
      {
       "id": "S2",
       "states": [
        "left",
        "right"
       ],
       "routes": {
        "left": "siding",
        "right": "S3.lower"
       }
      },
      {
       "id": "S3",
       "states": [
        "straight",
        "crossed"
       ],
       "routes": {
        "straight": {
         "upper": "Red Station",
         "lower": "Blue Station"
        },
        "crossed": {
         "upper": "Blue Station",
         "lower": "Red Station"
        }
       }
      }
     ],
     "trains": [
      {
       "id": "Red",
       "start": "S1",
       "station": "Red Station"
      },
      {
       "id": "Blue",
       "start": "S2",
       "station": "Blue Station"
      }
     ],
     "initial": {
      "S1": "right",
      "S2": "left",
      "S3": "crossed"
     },
     "activityHints": [
      "Follow the Red train first: it must leave S1 toward the junction.",
      "Then send Blue to the lower side of S3 and check which way S3 sends each input."
     ]
    },
    "after": "Both luggage trains reach the right platforms and Pearl waves her flag.",
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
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
 };
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
