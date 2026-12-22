(function(root){'use strict';
const adventure={
  "id": 47,
  "version": 1,
  "ownerUid": "gh7vSQjO5VbbchUmReZiN1A0kO42",
  "storySequence": true,
  "title": "The Ballerina",
  "subtitle": "What is hiding behind the ballet studio door?",
  "icon": "🩰",
  "color": "#b45c91",
  "rating": "Expert 🔥",
  "guide": "Lily",
  "attribution": "Inspired by an original adventure idea by Shirley.",
  "ending": "The ghosts perform their very first ballet, floating and spinning beautifully across the classroom. Lily’s reflection couldn’t be prouder.\n\nAt the end, a little ghost asks Lily to demonstrate the most difficult human trick of all.\n\nStanding still without floating away.\n\nThe entire class fails.",
  "endingEmphasis": "Standing still without floating away.",
  "scenes": [
    {
      "id": "ballerina-note",
      "title": "The Runaway Ballet Shoes",
      "story": "Lily and her friends arrive at ballet class, but the studio door is locked and nobody is inside.\n\nSuddenly, a pair of ballet shoes dances into a cupboard. CLICK! A little magic mirror lies nearby, beside a note: “Some secrets can only be seen in a reflection.”",
      "after": "CLICK! The cupboard opens. The shoes hop out, and Lily finds a note: “Ask the animals!”",
      "puzzle": {
        "type": "escape-hidden-reveal",
        "prompt": "Drag the magic mirror around the room to reveal hidden numbers.",
        "objects": [
          {
            "id": "clock",
            "icon": "🕰️",
            "label": "Clock",
            "x": 160,
            "y": 48,
            "digit": "7"
          },
          {
            "id": "flowers",
            "icon": "💐",
            "label": "Flowers",
            "x": 55,
            "y": 128,
            "digit": "9"
          },
          {
            "id": "bear",
            "icon": "🧸",
            "label": "Teddy bear",
            "x": 132,
            "y": 151
          },
          {
            "id": "ribbon",
            "icon": "🎀",
            "label": "Ribbon",
            "x": 211,
            "y": 129
          },
          {
            "id": "shoes",
            "icon": "🩰",
            "label": "Ballet shoes",
            "x": 210,
            "y": 204,
            "digit": "3"
          },
          {
            "id": "music-box",
            "icon": "🎵",
            "label": "Music box",
            "x": 54,
            "y": 202
          }
        ],
        "mirrorStart": {
          "x": 53,
          "y": 50
        },
        "order": [
          {
            "objectId": "flowers",
            "text": "First, something that grows."
          },
          {
            "objectId": "shoes",
            "text": "Then, something that dances."
          },
          {
            "objectId": "clock",
            "text": "Last, something that tells time."
          }
        ]
      },
      "hints": [
        "Move the mirror slowly over the objects. Some hide numbers you cannot see normally.",
        "Which object grows, which dances, and which tells time? Use the note to put their numbers in order."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "ballerina-witnesses",
      "title": "The Untrustworthy Witnesses",
      "story": "The note leads Lily to a mouse, a rabbit and a very suspicious-looking cat.\n\n“I know everything,” announces the cat. “But somebody here is lying!”",
      "after": "The mouse blushes. The cat pulls a clue from under its paw. “Look at the mirror!”",
      "puzzle": {
        "type": "one-liar",
        "people": [
          "Mouse",
          "Rabbit",
          "Cat"
        ],
        "statements": [
          {
            "speaker": "Mouse",
            "predicate": [
              "is",
              0
            ],
            "text": "I have the next clue."
          },
          {
            "speaker": "Rabbit",
            "predicate": [
              "not",
              0
            ],
            "text": "Mouse does not have the clue."
          },
          {
            "speaker": "Cat",
            "predicate": [
              "neither",
              0,
              1
            ],
            "text": "Neither Mouse nor Rabbit has the clue."
          }
        ],
        "prompt": "Exactly one animal has the clue, and exactly one is lying. Who is lying?",
        "activityHints": [
          "Try imagining that Mouse has the clue. How many animals would be lying?",
          "Test each possible clue holder. Only one choice makes exactly one statement false."
        ]
      },
      "hints": [
        "Try imagining that Mouse has the clue. How many animals would be lying?",
        "Test each possible clue holder. Only one choice makes exactly one statement false."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "ballerina-reflection",
      "title": "The Mischievous Reflection",
      "story": "Lily discovers a mysterious mirror. Her reflection waves at her, even though Lily hasn’t moved!\n\nIt holds up a picture, tears it into pieces and disappears.",
      "after": "The picture shows a ballet shoe! Lily notices matching symbols on the studio door.",
      "puzzle": {
        "type": "fragment-assembly",
        "fixed": true,
        "columns": 3,
        "rows": 2,
        "paletteColumns": 3,
        "tileSize": 12,
        "allowedTurns": [
          0,
          1,
          2,
          3
        ],
        "initialTurns": {
          "A": 1,
          "B": 3,
          "C": 2,
          "D": 1,
          "E": 3,
          "F": 2
        },
        "colors": {
          "B": "#49365e",
          "P": "#db729e",
          "Y": "#f9c6d9",
          "R": "#e4b34f",
          "G": "#83b9af",
          "V": "#9564b6"
        },
        "backgroundColor": "#f8f2fa",
        "frameLabel": "Mirror picture frame",
        "prompt": "Rotate and arrange all six pieces to reveal the picture. Then choose what it shows.",
        "question": "Which object is in the picture?",
        "responseOptions": [
          {
            "id": "shoe",
            "label": "Ballet shoe",
            "icon": "🩰"
          },
          {
            "id": "crown",
            "label": "Crown",
            "icon": "👑"
          },
          {
            "id": "wand",
            "label": "Wand",
            "icon": "🪄"
          },
          {
            "id": "bell",
            "label": "Bell",
            "icon": "🔔"
          }
        ],
        "answer": "shoe",
        "targetRows": [
          "BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB",
          "B..................................B",
          "B.....PPPPPPP.......R....VVV.......B",
          "B............P.....RRRVVVVVVVVV....B",
          "B.......VVVVVVBBB...RVVVVVVVVVVV...B",
          "B.....VVVVVVVBPPBBB.VVVVV...VVVVV..B",
          "B....VVVVVVBBYYYYPBBBV.....R...VVV.B",
          "B...VVVV...BBYYYYYYPBB....RRR...VVVB",
          "B..VVV.......PYYYYYYPBB....R...VVV.B",
          "B..VVV.......PYYYYYYYPB.......VVVV.B",
          "B..VVR.......BPYYYYYYPPBB..VVVVVV..B",
          "B..VRRR......BBPYYYYPPPBBVVVVVVV...B",
          "B..VRRR......BBPYYYYPPPBBVVVVVVV...B",
          "B.VVV..........BBPPPYPYYYVV.....R..B",
          "B.VVV.....R.....BBPPYPYYYBB....RRR.B",
          "B.VVV....RRRR....BPPYYPPPPPBB...R..B",
          "B..VVV....R.....PBBPPPPPPPPPPB.....B",
          "B..VVV.........P..BBPPPPPYYPPPB....B",
          "B...VPV.......P....BBPPPPPPYYPB....B",
          "B....VPP...PPP......BBPPPPPPPYPBV..B",
          "B.......PPP....R......BPPPPPPPBVVV.B",
          "B.............RRR......BBPPPBBBVV..B",
          "B..............R..........BBB......B",
          "BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB"
        ],
        "pieces": [
          {
            "id": "D",
            "label": "Piece D",
            "pixels": [
              "B..VRRR.....",
              "B.VVV.......",
              "B.VVV.....R.",
              "B.VVV....RRR",
              "B..VVV....R.",
              "B..VVV......",
              "B...VPV.....",
              "B....VPP...P",
              "B.......PPP.",
              "B...........",
              "B...........",
              "BBBBBBBBBBBB"
            ]
          },
          {
            "id": "A",
            "label": "Piece A",
            "pixels": [
              "BBBBBBBBBBBB",
              "B...........",
              "B.....PPPPPP",
              "B...........",
              "B.......VVVV",
              "B.....VVVVVV",
              "B....VVVVVVB",
              "B...VVVV...B",
              "B..VVV......",
              "B..VVV......",
              "B..VVR......",
              "B..VRRR....."
            ]
          },
          {
            "id": "F",
            "label": "Piece F",
            "pixels": [
              "BVVVVVVV...B",
              "YVV.....R..B",
              "YBB....RRR.B",
              "PPPBB...R..B",
              "PPPPPB.....B",
              "PYYPPPB....B",
              "PPPYYPB....B",
              "PPPPPYPBV..B",
              "PPPPPPBVVV.B",
              "BPPPBBBVV..B",
              "..BBB......B",
              "BBBBBBBBBBBB"
            ]
          },
          {
            "id": "C",
            "label": "Piece C",
            "pixels": [
              "BBBBBBBBBBBB",
              "...........B",
              ".VVV.......B",
              "VVVVVVV....B",
              "VVVVVVVV...B",
              "V...VVVVV..B",
              "...R...VVV.B",
              "..RRR...VVVB",
              "...R...VVV.B",
              "......VVVV.B",
              "B..VVVVVV..B",
              "BVVVVVVV...B"
            ]
          },
          {
            "id": "B",
            "label": "Piece B",
            "pixels": [
              "BBBBBBBBBBBB",
              "............",
              "P.......R...",
              ".P.....RRRVV",
              "VVBBB...RVVV",
              "VBPPBBB.VVVV",
              "BYYYYPBBBV..",
              "BYYYYYYPBB..",
              ".PYYYYYYPBB.",
              ".PYYYYYYYPB.",
              ".BPYYYYYYPPB",
              ".BBPYYYYPPPB"
            ]
          },
          {
            "id": "E",
            "label": "Piece E",
            "pixels": [
              ".BBPYYYYPPPB",
              "...BBPPPYPYY",
              "....BBPPYPYY",
              "R....BPPYYPP",
              "....PBBPPPPP",
              "...P..BBPPPP",
              "..P....BBPPP",
              "PP......BBPP",
              "...R......BP",
              "..RRR......B",
              "...R........",
              "BBBBBBBBBBBB"
            ]
          }
        ],
        "activityHints": [
          "Start by finding the pieces with two purple frame edges.",
          "Match the winding ribbon, stars and outline across the cuts.",
          "The two pieces with just one outer border go in the middle column."
        ]
      },
      "hints": [
        "Start by finding the pieces with two purple frame edges.",
        "Match the winding ribbon, stars and outline across the cuts.",
        "The two pieces with just one outer border go in the middle column."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "ballerina-password",
      "title": "The Door That Loves Ballet",
      "story": "A message appears on the studio door.\n\n“Keys are boring. If you want to come inside, you must DANCE!” Ten numbered ballet shoes appear on the door. One is dancing the wrong way.",
      "after": "The door lights up and performs the secret dance routine. With one final twirl, it swings open!",
      "puzzle": {
        "type": "escape-shoes",
        "fixed": true,
        "shoeRule": "prime",
        "prompt": "One ballet shoe is pointing the wrong way. Can you find it?",
        "shoes": [
          {
            "size": 2,
            "direction": "up"
          },
          {
            "size": 3,
            "direction": "up"
          },
          {
            "size": 4,
            "direction": "down"
          },
          {
            "size": 5,
            "direction": "up"
          },
          {
            "size": 6,
            "direction": "down"
          },
          {
            "size": 7,
            "direction": "up"
          },
          {
            "size": 8,
            "direction": "down"
          },
          {
            "size": 9,
            "direction": "down"
          },
          {
            "size": 10,
            "direction": "up"
          },
          {
            "size": 11,
            "direction": "up"
          }
        ],
        "activityHints": [
          "Write down all the numbers on the shoes pointing up. Can you find a rule that fits all but one?",
          "Which of those numbers are prime numbers?"
        ]
      },
      "hints": [
        "Write down all the numbers on the shoes pointing up. Can you find a rule that fits all but one?",
        "Which of those numbers are prime numbers?"
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "ballerina-formation",
      "title": "A Classroom Full of Ghosts",
      "story": "The door opens into a magical world behind the mirror.\n\nInside, dozens of ghosts are attempting ballet. One floats through the ceiling, another gets tangled in a tutu, and a third screams when it sees Lily. “AAAAAH! HUMANS!”",
      "after": "The ghosts finally find their places. “HEADMISTRESS!” they call. “We have visitors!”",
      "puzzle": {
        "type": "reasoning",
        "roomID": "ballerina-formation"
      },
      "hints": [
        "Look first at a row or column with just one empty square.",
        "Each row and column needs one Sun, Moon, Leaf and Star. Use the fixed symbols to rule out choices."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "ballerina-pirouette",
      "title": "The Ambitious Headmistress",
      "story": "Their teacher is Lily’s own reflection! She has opened her very own ballet academy and appointed herself headmistress, principal dancer and employee of the month.\n\nThere’s just one tiny problem: nobody has learned how to dance.",
      "after": "Lily helps the reflection work out where the music box stopped. “Maybe ghosts don’t need to dance exactly like humans,” she says.",
      "puzzle": {
        "type": "reasoning",
        "roomID": "ballerina-pirouette"
      },
      "hints": [
        "Five moves bring you back to the same position.",
        "Work out the number of moves after the rewind. Remove all the complete five-move cycles."
      ],
      "generator": {
        "fixed": true
      },
      "widgetCopy": {
        "cycleQuestion": "Which ballet movement comes after 32 moves forward and 4 moves backward?"
      }
    },
    {
      "id": "ballerina-dance",
      "title": "A Dance of Their Own",
      "story": "Lily and her reflection invent a dance that both humans and ghosts can perform. But one dance move is missing!",
      "after": "The music begins. The ghosts twirl, float and spin in perfect unison!",
      "puzzle": {
        "type": "choice",
        "fixed": true,
        "prompt": "Each row shows three dance moves. Look for a pattern across the rows.",
        "question": "Which move completes the last row?",
        "arrowRows": [
          [
            "↑",
            "→",
            "↓"
          ],
          [
            "→",
            "↓",
            "←"
          ],
          [
            "↓",
            "←",
            "↑"
          ],
          [
            "←",
            "↑",
            "?"
          ]
        ],
        "rowIcon": "👻",
        "options": [
          "↑",
          "→",
          "↓",
          "←"
        ],
        "answers": [
          "→"
        ],
        "activityHints": [
          "Compare the first dance move in each row. How does its direction change?",
          "Look at the last dance move in each row. Does it follow the same pattern?"
        ]
      },
      "hints": [
        "Compare the first dance move in each row. How does its direction change?",
        "Look at the last dance move in each row. Does it follow the same pattern?"
      ],
      "generator": {
        "fixed": true
      }
    }
  ]
};
if(typeof module!=='undefined')module.exports=adventure;else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
