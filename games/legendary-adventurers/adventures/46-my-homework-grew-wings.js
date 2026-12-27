(function(root){'use strict';
const adventure={
  "id": 46,
  "version": 2,
  "storySequence": true,
  "title": "My Homework Grew Wings!",
  "subtitle": "Where does homework go when nobody is looking?",
  "icon": "✏️",
  "color": "#5a5b94",
  "rating": "Expert 🔥",
  "guide": "Andy",
  "attribution": "Inspired by an original story by Bella Qi.",
  "ending": "Suddenly, Andy wakes up.\n\nIt was only a dream! Books are scattered across his bedroom floor, and his mischievous cat is snoring with Andy’s homework under its fluffy head like a pillow. Andy gently pulls it out, but the cat pulls it back. Andy laughs. From that day on, he packs his backpack the night before. THE HOMEWORK MYSTERY IS SOLVED!",
  "scenes": [
   {
    "id": "homework-footprints",
    "title": "The Empty Desk",
    "story": "Every morning, Andy proudly turns in his homework. Today, he opens his backpack and freezes. His homework is gone!\n\nHe searches every pocket, under his desk and inside his cubby. Nothing! Behind the classroom bookshelf, Andy discovers a tiny footprint shaped like folded paper.",
    "after": "The paper footprints lead to the bookshelf, where a book swings open like a tiny door. Andy steps through and falls into a mountain of worksheets.",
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
    "story": "Worksheets flutter through the air like birds. “Have you checked your spelling?” asks a passing spelling test. Andy spots a torn note on the floor.",
    "after": "The note’s riddle points toward a giant pencil with two little shoes. Unfortunately, it walks backward and has forgotten where it started.",
    "hints": [
     "Look at the torn edges and half-lines of writing. Turn and place scraps to join them.",
     "Two scraps belong to other notes. Your assembled note and riddle answer must both fit."
    ],
    "puzzle": {
     "type": "fragment-assembly",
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
       "row": 1,
       "label": "Scrap 1"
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
       },
       "label": "Scrap 2"
      },
      {
       "id": "p2",
       "col": 1,
       "row": 0,
       "label": "Scrap 3"
      },
      {
       "id": "p4",
       "col": 1,
       "row": 1,
       "label": "Scrap 4"
      },
      {
       "id": "p1",
       "col": 0,
       "row": 0,
       "label": "Scrap 5"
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
       },
       "label": "Scrap 6"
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
     "prompt": "Choose and turn scraps, then fit four into the empty frame to rebuild the note. Solve its riddle too. Beware of extra scraps!",
     "columns": 2,
     "rows": 2,
     "noteAssembly": true,
     "solutionPieces": [
      "p1",
      "p2",
      "p3",
      "p4"
     ]
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 1
   },
   {
    "id": "homework-reverse-route",
    "title": "The Pencil That Walks Backward",
    "story": "The pencil remembers its footsteps, but not its original hiding place. It shows you where it finished. Andy must work backward to find the starting square.",
    "after": "Andy finds the pencil’s original hiding place: a little box of erasers. One eraser opens a secret door into the Homework Factory.",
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
    "story": "The Homework Factory makes the strangest assignments: Why do socks disappear? How many hairs does a hamster have? Why can’t bananas be used as telephones?\n\nTwo meshed gears control the factory’s sorting machine.",
    "after": "The sorting machine stops. Andy’s worksheet swoops toward a tangle of flying paper lanes. “Wait! That one’s mine!”",
    "hints": [
     "Count the teeth. Think about how many pass the place where the gears meet.",
     "Touching gears turn in opposite directions. Try the preview and watch the reference marks."
    ],
    "puzzle": {
     // Expert uses a non-integer reduced ratio while the required full turns remain integral.
     "type": "gear-train",
     "gears": [
      {
       "id": "A",
       "label": "Gear A",
       "teeth": 6
      },
      {
       "id": "B",
       "label": "Gear B",
       "teeth": 9
      }
     ],
     "driverIndex": 0,
     "targetIndex": 1,
     "driverTurns": 3,
     "driverDirection": "clockwise",
     "prompt": "Count the teeth on A and B. Gear A turns clockwise three times. Predict how many turns B makes and its direction.",
     "countTeeth": true,
     "preview": true
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 1
   },
   {
    "id": "homework-investigation",
    "title": "Homework Traffic Jam",
    "story": "The factory spits Andy’s worksheet into a tangle of flying paper lanes. Papers on connected lanes keep bumping into each other!\n\nGive connected lanes different signal colors. Use as few colors as possible so Andy can follow his worksheet.",
    "after": "The paper lanes untangle. “That’s mine!” cries Andy, reaching for his worksheet. Suddenly, it grows two little paper legs and runs away.",
    "hints": [
     "Look for a group of lanes that are all connected to each other.",
     "After coloring a small group, check which colors can be reused elsewhere."
    ],
    "puzzle": {
     "type": "reasoning",
     "roomID": "homework-traffic"
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 1
   },
   {
    "id": "homework-bells",
    "title": "The Door That Never Opens",
    "story": "The homework runs through a giant door. Two strange bells control its lock. The door will open only when both bells ring on the same beat.",
    "after": "DING! Both bells ring together, and the door opens. Andy sees his homework on an enormous throne and rushes toward it.\n\nThe throne begins to purr, and the room shakes. Andy tries to grab his homework, but it slips away again. Tears roll down his cheeks. “What am I going to do?” he cries.",
    "hints": [
     "Both bells begin at beat 1. Count forward by 4s for Bell A and by 3s for Bell B.",
     "Find the first shared beat after beat 1."
    ],
    "puzzle": {
     "type": "periodic-sync",
     "theme": "bells",
     "onLabel": "DING!",
     "offLabel": "Quiet",
     "answerLabel": "Next shared beat",
     "prompt": "Both bells ring at beat 1. At which beat will they next ring together?",
     "signalCopy": {"name":"Bell","first":"First ring","every":"Rings every","on":"Ringing!"},
     "signals": [
      {
       "id": "A",
       "label": "Bell A",
       "icon": "🔔",
       "color": "#c98a2c",
       "first": 1,
       "interval": 4
      },
      {
       "id": "B",
       "label": "Bell B",
       "icon": "🛎️",
       "color": "#5e6ca8",
       "first": 1,
       "interval": 3
      }
     ],
     "afterBeat": 1
    },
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
