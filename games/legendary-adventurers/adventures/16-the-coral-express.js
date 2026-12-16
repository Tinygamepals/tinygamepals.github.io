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
    "story": "One passenger still needs to catch two trains. They stagger along with an enormous suitcase.\n\n“That case needs its own ticket!” says Pearl.",
    "puzzle": {
     "type": "timetable",
     "fixed": true,
     "readyAt": 600,
     "deadline": 650,
     "minTransfer": 5,
     "deadlineInclusive": true,
     "transferCheckFeedback": "Check the departure time, the five-minute gap between trains, and the arrival deadline.",
     "prompt": "The passenger reaches Coral Station at 10:00 AM.\nThe second train must leave at least 5 minutes after the first train arrives.\nThe passenger must reach Ocean Station by 10:50 AM.\n\nChoose one train from each table.",
     "legs": [
      {
       "label": "Coral Station → Shell Station",
       "columns": [
        {
         "key": "label",
         "label": "Train"
        },
        {
         "key": "departure",
         "label": "Departs"
        },
        {
         "key": "arrival",
         "label": "Arrives"
        }
       ],
       "rows": [
        {
         "id": "A",
         "label": "Train A",
         "departure": 598,
         "arrival": 613
        },
        {
         "id": "B",
         "label": "Train B",
         "departure": 604,
         "arrival": 619
        },
        {
         "id": "C",
         "label": "Train C",
         "departure": 610,
         "arrival": 628
        }
       ]
      },
      {
       "label": "Shell Station → Ocean Station",
       "columns": [
        {
         "key": "label",
         "label": "Train"
        },
        {
         "key": "departure",
         "label": "Departs"
        },
        {
         "key": "arrival",
         "label": "Arrives"
        }
       ],
       "rows": [
        {
         "id": "D",
         "label": "Train D",
         "departure": 622,
         "arrival": 642
        },
        {
         "id": "E",
         "label": "Train E",
         "departure": 624,
         "arrival": 649
        },
        {
         "id": "F",
         "label": "Train F",
         "departure": 634,
         "arrival": 654
        }
       ]
      }
     ],
     "activityHints": [
      "First, check which trains leave Coral Station at or after the passenger arrives.",
      "Add 5 minutes to the first train’s arrival time before choosing the second train."
     ]
    },
    "after": "The two trains carry the passenger safely onward. Pearl finally gets a chance to look inside that enormous suitcase.",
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
