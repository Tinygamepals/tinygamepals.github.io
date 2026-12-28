(function(root){'use strict';
const adventure={
  "id": 47,
  "version": 1,
  "ownerUid": "gh7vSQjO5VbbchUmReZiN1A0kO42",
  "submissionRef": "idea-f64ff5d56754b0432d700f3a",
  "storySequence": true,
  "title": "The Ballerina",
  "subtitle": "What is hiding behind the ballet studio door?",
  "icon": "🩰",
  "color": "#b45c91",
  "rating": "Expert 🔥",
  "guide": "Lily",
  "attribution": "Inspired by an original adventure idea by Shirley 🦒🦒🦒🦒🦒🦒🦒🦒.",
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
        "prompt": "Explore the room. Some objects can be moved.",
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
        "Which object shows a reflection? Try dragging it around the room.",
        "Look for hidden numbers using the mirror. The mysterious note tells you their order."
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
        "tileSize": 24,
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
        "pieces": [
          {
            "id": "D",
            "label": "Piece D",
            "col": 0,
            "row": 1
          },
          {
            "id": "A",
            "label": "Piece A",
            "col": 0,
            "row": 0
          },
          {
            "id": "F",
            "label": "Piece F",
            "col": 2,
            "row": 1
          },
          {
            "id": "C",
            "label": "Piece C",
            "col": 2,
            "row": 0
          },
          {
            "id": "B",
            "label": "Piece B",
            "col": 1,
            "row": 0
          },
          {
            "id": "E",
            "label": "Piece E",
            "col": 1,
            "row": 1
          }
        ],
        "activityHints": [
          "Start by finding the pieces with two purple frame edges.",
          "Match the winding ribbon, stars and outline across the cuts.",
          "The two pieces with just one outer border go in the middle column."
        ],
        "pictureArt": [
          ["rect",{"x":0,"y":0,"width":72,"height":48,"rx":1,"fill":"#f1eaf5"}],
          ["rect",{"x":0.6,"y":0.6,"width":70.8,"height":46.8,"rx":1,"fill":"none","stroke":"#49365e","stroke-width":1.2}],
          ["path",{"d":"M5.6 5.2 Q31 -2 27.2 10 M39.6 20 L66.6 12.4 Q69.6 11.6 66.8 16.6 L56.4 42 Q54.8 45 69.4 43.8","fill":"none","stroke":"#9862b6","stroke-width":2.2,"stroke-linecap":"round","stroke-linejoin":"round"}],
          ["path",{"d":"M20 16.6 L24.8 11.2 L31.6 8.6 L40.8 19.4 Q52.6 26 51.6 34 Q50.4 41.4 40.4 42 Q31.8 42.2 28.2 34.6 L26.4 28.4 Z","fill":"#efa4c8","stroke":"#a54b80","stroke-width":0.7}],
          ["ellipse",{"cx":28.6,"cy":16.6,"rx":4.6,"ry":4.6,"fill":"#f6cfe1","stroke":"#a54b80","stroke-width":1.4}],
          ["path",{"d":"M37.4 18.4 L31.8 34.6 M27.2 26.4 L44.2 26.4","fill":"none","stroke":"#ffedf5","stroke-width":1.8}],
          ["path",{"d":"M36.8 40.8 Q45 38.2 48.8 31.6","fill":"none","stroke":"#bc6598","stroke-width":0.7}],
          ["path",{"d":"M17.4 12 l0.6 1.4 1.4 0.6 -1.4 0.6 -0.6 1.4 -0.6 -1.4 -1.4 -0.6 1.4 -0.6 Z","fill":"#e4b33e"}],
          ["path",{"d":"M59.2 6 l1.2 2.8 2.8 1.2 -2.8 1.2 -1.2 2.8 -1.2 -2.8 -2.8 -1.2 2.8 -1.2 Z","fill":"#e4b33e"}],
          ["path",{"d":"M7.6 30.4 l0.96 2.24 2.24 0.96 -2.24 0.96 -0.96 2.24 -0.96 -2.24 -2.24 -0.96 2.24 -0.96 Z","fill":"#e4b33e"}],
          ["path",{"d":"M50.6 39.4 l0.6 1.4 1.4 0.6 -1.4 0.6 -0.6 1.4 -0.6 -1.4 -1.4 -0.6 1.4 -0.6 Z","fill":"#e4b33e"}],
          ["path",{"d":"M65.6 30.8 l0.42 0.98 0.98 0.42 -0.98 0.42 -0.42 0.98 -0.42 -0.98 -0.98 -0.42 0.98 -0.42 Z","fill":"#e4b33e"}]
        ],
        "solutionPieces": [
          "A",
          "B",
          "C",
          "D",
          "E",
          "F"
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
        "prompt": "Each dancer changes the order of the moves. Can you complete the choreography?",
        "question": "Which dance move is missing?",
        "arrowRows": [
          ["🩰", "🌀", "⭐"],
          ["🌀", "⭐", "🩰"],
          ["⭐", "🩰", "🌀"],
          ["🩰", "🌀", "?"]
        ],
        "rowIcon": "👻",
        "options": ["🩰", "🌀", "⭐"],
        "answers": ["⭐"],
        "activityHints": [
          "Compare the first dance move in each row. What repeats?",
          "Look at the last dance move in each row. Does it follow the same pattern?"
        ]
      },
      "hints": [
        "Compare the first dance move in each row. What repeats?",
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
