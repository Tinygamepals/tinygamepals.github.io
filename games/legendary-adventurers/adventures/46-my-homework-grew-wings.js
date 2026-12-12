(function(root){'use strict';
const adventure={
  "id": 46,
  "version": 2,
  "storySequence": true,
  "title": "My Homework Grew Wings!",
  "subtitle": "Where does homework go when nobody is looking?",
  "icon": "✏️",
  "color": "#5a5b94",
  "rating": "Adventurer",
  "guide": "Max",
  "attribution": "Inspired by an original story by Bella Qi.",
  "ending": "MEOW! Max wakes at his desk, surrounded by scattered papers. It was a dream! His cat is using the missing homework as a pillow. Max gently pulls it out, but the cat pulls it back.\n\nThe next morning, Max tells his teacher, “I did my homework. My cat slept on it.” The teacher looks at the little paw print. “Well, at least somebody rested.” THE HOMEWORK MYSTERY IS SOLVED!",
  "scenes": [
   {
    "id": "homework-footprints",
    "title": "The Empty Desk",
    "story": "Max finishes his homework and reaches for his pencil. When he looks back, the homework is gone! The window is closed, and the door hasn’t opened.\n\nBehind the bookshelf, Max discovers a tiny footprint shaped like folded paper.",
    "after": "The paper footprints lead to the bookshelf, where a book swings open like a tiny door. Max steps through and falls into a mountain of worksheets.",
    "hints": [
     "Use code 13 to find the beginning of the green trail.",
     "Read the column number across the top first, then the row number down the left, and stay on the continuous green line to its end."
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
     "gridAria": "5 by 5 numbered map with green paper, orange paw, and blue shoe trails",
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
     "prompt": "The green paper trail begins at code 13. Follow the trail to discover the secret end code.",
     "codeInput": true,
     "placeholder": "Enter end code",
     "showStart": false
    },
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "homework-note",
    "title": "The Land of Lost Papers",
    "story": "Worksheets flutter through the air like birds. “Have you checked your spelling?” asks a passing spelling test. Max spots a torn note on the floor.",
    "after": "The note’s riddle points toward a giant pencil with two little shoes. Unfortunately, it walks backward and has forgotten where it started.",
    "hints": [
     "Tap each paper scrap to rotate it upright, then look for four scraps whose words fit together across the torn edges.",
     "Two scraps belong to other notes! Read the real four-piece riddle and choose the object it describes."
    ],
    "puzzle": {
     "type": "fragment-rotate",
     "noteArt": {
      "hidePencil": true,
      "layout": "four-line-riddle",
      "lines": [
       "I have a head but no brain.",
       "My hat is an eraser.",
       "I get shorter as I work.",
       "Who am I?"
      ]
     },
     "pieces": [
      {
       "id": "p3",
       "col": 0,
       "row": 1
      },
      {
       "id": "d1",
       "col": 0,
       "row": 0,
       "noteArt": {
        "hidePencil": true,
        "layout": "four-line-riddle",
        "lines": [
         "I measure things.",
         "I have little marks.",
         "I draw straight lines.",
         "Who am I?"
        ]
       }
      },
      {
       "id": "p2",
       "col": 1,
       "row": 0
      },
      {
       "id": "p4",
       "col": 1,
       "row": 1
      },
      {
       "id": "p1",
       "col": 0,
       "row": 0
      },
      {
       "id": "d2",
       "col": 1,
       "row": 1,
       "noteArt": {
        "hidePencil": true,
        "layout": "four-line-riddle",
        "lines": [
         "I have two blades.",
         "I open and close.",
         "I cut through paper.",
         "Who am I?"
        ]
       }
      }
     ],
     "initialTurns": {
      "p1": 1,
      "p2": 3,
      "p3": 2,
      "p4": 1,
      "d1": 1,
      "d2": 3
     },
     "allowedTurns": [
      0,
      1,
      2,
      3
     ],
     "question": "Which object is the note describing?",
     "responseOptions": [
      {
       "id": "pencil",
       "label": "Pencil",
       "icon": "✏️"
      },
      {
       "id": "ruler",
       "label": "Ruler",
       "icon": "📏"
      },
      {
       "id": "scissors",
       "label": "Scissors",
       "icon": "✂️"
      },
      {
       "id": "crayon",
       "label": "Crayon",
       "icon": "🖍️"
      }
     ],
     "answer": "pencil",
     "prompt": "Rotate the pieces of the torn note, find the real message, and solve its riddle. Beware of extra scraps!"
    },
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "homework-reverse-route",
    "title": "The Pencil That Walks Backward",
    "story": "The pencil remembers its footsteps, but not its original hiding place. It shows you where it finished. Max must work backward to find the starting square.",
    "after": "Max finds the pencil’s original hiding place: a little box of erasers. One eraser opens a secret door into the Homework Factory.",
    "hints": [
     "Start at the pencil’s finish square and undo the last move first.",
     "Reverse each arrow direction one step at a time, then enter the starting square’s code (column number then row number)."
    ],
    "puzzle": {
     "type": "grid-select",
     "codeInput": true,
     "width": 5,
     "height": 5,
     "finish": [
      4,
      2
     ],
     "finishIcon": "✏️",
     "moves": [
      {
       "dir": "down",
       "arrow": "↓",
       "count": 1
      },
      {
       "dir": "right",
       "arrow": "→",
       "count": 2
      },
      {
       "dir": "down",
       "arrow": "↓",
       "count": 1
      }
     ],
     "answer": [
      2,
      0
     ],
     "placeholder": "Enter starting code",
     "gridAria": "5 by 5 numbered map showing the pencil finish square at code 53",
     "prompt": "The pencil made these moves and stopped at code 53. Can you discover its starting code?"
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "grid-select",
       "codeInput": true,
       "width": 5,
       "height": 5,
       "finish": [
        3,
        4
       ],
       "finishIcon": "✏️",
       "moves": [
        {
         "dir": "down",
         "arrow": "↓",
         "count": 2
        },
        {
         "dir": "right",
         "arrow": "→",
         "count": 1
        },
        {
         "dir": "down",
         "arrow": "↓",
         "count": 1
        }
       ],
       "answer": [
        2,
        1
       ],
       "placeholder": "Enter starting code",
       "gridAria": "5 by 5 numbered map showing the pencil finish square at code 45",
       "prompt": "The pencil made these moves and stopped at code 45. Can you discover its starting code?"
      },
      {
       "type": "grid-select",
       "codeInput": true,
       "width": 5,
       "height": 5,
       "finish": [
        1,
        3
       ],
       "finishIcon": "✏️",
       "moves": [
        {
         "dir": "left",
         "arrow": "←",
         "count": 1
        },
        {
         "dir": "down",
         "arrow": "↓",
         "count": 2
        },
        {
         "dir": "left",
         "arrow": "←",
         "count": 1
        }
       ],
       "answer": [
        3,
        1
       ],
       "placeholder": "Enter starting code",
       "gridAria": "5 by 5 numbered map showing the pencil finish square at code 24",
       "prompt": "The pencil made these moves and stopped at code 24. Can you discover its starting code?"
      }
     ]
    }
   },
   {
    "id": "homework-gears",
    "title": "The Homework Factory",
    "story": "The Homework Factory makes the strangest assignments: Why do socks disappear? How many hairs does a hamster have? Why can’t bananas be used as telephones?\n\nThree connected gears control the factory’s sorting machine.",
    "after": "The gears turn correctly, and the factory stops. Max grabs a worksheet. “Oh no! This is somebody else’s homework!” Four suspicious worksheets slide out of the sorting machine.",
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
       "teeth": 8
      },
      {
       "id": "B",
       "label": "Gear B",
       "teeth": 6
      },
      {
       "id": "C",
       "label": "Gear C",
       "teeth": 4
      }
     ],
     "driverIndex": 0,
     "targetIndex": 2,
     "driverTurns": 3,
     "driverDirection": "clockwise",
     "prompt": "Gear A makes 3 full turns clockwise. How many full turns does Gear C make, and in which direction?"
    },
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "homework-investigation",
    "title": "The Great Homework Detective",
    "story": "Four worksheets claim to belong to Max, and they look almost identical. Max remembers three little details about his real homework.",
    "after": "“That’s mine!” cries Max, reaching for the worksheet. Suddenly, it grows two little paper legs and runs away.",
    "hints": [
     "Check the Homework diary, Teacher’s reward note, and Memory of the desk.",
     "All three details — subject, sticker, and corner mark — must match the same worksheet."
    ],
    "puzzle": {
     "type": "inspection",
     "fixed": true,
     "displayMode": "single",
     "prompt": "Tap the objects to discover clues.",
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
       "text": "“Max earned a star sticker on his homework today.”",
       "shortLabel": "Reward note"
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
         "title": "A",
         "label": "Worksheet A: Math (2 + 3 = ?), Star sticker, Coffee ring",
         "worksheetArt": {
          "subject": "2 + 3 = ?",
          "sticker": "⭐",
          "mark": "coffee"
         }
        },
        {
         "id": "B",
         "title": "B",
         "label": "Worksheet B: Spelling (ABC), Star sticker, Paw print",
         "worksheetArt": {
          "subject": "ABC",
          "sticker": "⭐",
          "mark": "paw"
         }
        },
        {
         "id": "C",
         "title": "C",
         "label": "Worksheet C: Math (2 + 3 = ?), Moon sticker, Paw print",
         "worksheetArt": {
          "subject": "2 + 3 = ?",
          "sticker": "🌙",
          "mark": "paw"
         }
        },
        {
         "id": "D",
         "title": "D",
         "label": "Worksheet D: Math (2 + 3 = ?), Star sticker, Paw print",
         "worksheetArt": {
          "subject": "2 + 3 = ?",
          "sticker": "⭐",
          "mark": "paw"
         }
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
    "story": "The homework runs through a giant door. Two strange bells control its lock. The door will open only when both bells ring on the same beat.",
    "after": "DING! Both bells ring together, and the door opens. Max sees his homework on an enormous throne and rushes toward it.\n\nThe throne begins to purr, and the room shakes. Max tries to grab his homework, but it slips away again. He becomes so upset that he starts crying.",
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
 };
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
