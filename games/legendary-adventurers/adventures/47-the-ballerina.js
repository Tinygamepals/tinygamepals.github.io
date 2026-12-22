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
      "story": "Lily and her friends arrive at ballet class, but the door is locked and nobody is inside.\n\nSuddenly, a pair of ballet shoes begins dancing by itself! A folded note slips out from underneath one of the shoes.",
      "after": "The holes reveal a hidden pattern. On the back of the note is a message: “Ask the animals!”",
      "puzzle": {
        "type": "reasoning",
        "roomID": "ballerina-note"
      },
      "hints": [
        "The punch went through four layers of paper.",
        "Unfold the bottom half first, then the right half. Reflect each hole across each fold."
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
        "columns": 2,
        "rows": 3,
        "tileSize": 6,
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
          "G": "#83b9af"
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
          "BBBBBBBBBBBB",
          "BR........GB",
          "B..P....P..B",
          "B...P..P...B",
          "B....PP....B",
          "B...P..P...B",
          "B..P....P..B",
          "B...PPPP...B",
          "B..PPPPPP..B",
          "B..PYYYYP..B",
          "B..PYYYYP..B",
          "B..PPYYPP..B",
          "B...PPPPP..B",
          "B...PPPPP..B",
          "B...PPPP...B",
          "B...PPPP...B",
          "BG...PP...RB",
          "BBBBBBBBBBBB"
        ],
        "pieces": [
          {
            "id": "D",
            "label": "Piece D",
            "pixels": [
              "..P..B",
              "PP...B",
              "PPP..B",
              "YYP..B",
              "YYP..B",
              "YPP..B"
            ]
          },
          {
            "id": "A",
            "label": "Piece A",
            "pixels": [
              "BBBBBB",
              "BR....",
              "B..P..",
              "B...P.",
              "B....P",
              "B...P."
            ]
          },
          {
            "id": "F",
            "label": "Piece F",
            "pixels": [
              "PPP..B",
              "PPP..B",
              "PP...B",
              "PP...B",
              "P...RB",
              "BBBBBB"
            ]
          },
          {
            "id": "C",
            "label": "Piece C",
            "pixels": [
              "B..P..",
              "B...PP",
              "B..PPP",
              "B..PYY",
              "B..PYY",
              "B..PPY"
            ]
          },
          {
            "id": "B",
            "label": "Piece B",
            "pixels": [
              "BBBBBB",
              "....GB",
              "..P..B",
              ".P...B",
              "P....B",
              ".P...B"
            ]
          },
          {
            "id": "E",
            "label": "Piece E",
            "pixels": [
              "B...PP",
              "B...PP",
              "B...PP",
              "B...PP",
              "BG...P",
              "BBBBBB"
            ]
          }
        ],
        "activityHints": [
          "Start by finding the pieces with two purple borders.",
          "Match the pink ribbons and the outline of the object.",
          "The two pieces with just one outer border go in the middle row."
        ]
      },
      "hints": [
        "Start by finding the pieces with two purple borders.",
        "Match the pink ribbons and the outline of the object.",
        "The two pieces with just one outer border go in the middle row."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "ballerina-password",
      "title": "The Door That Loves Ballet",
      "story": "A message appears on the studio door.\n\n“Keys are boring. If you want to come inside, you must DANCE!” Four numbered cards and two secret keys glow beside it.",
      "after": "The door lights up and performs the secret dance routine. With one final twirl, it swings open!",
      "puzzle": {
        "type": "escape-cipher",
        "fixed": true,
        "prompt": "Decode the numbered dance cards. For each picture, find its letter, then its digit. Enter the digits in card-number order.",
        "pictureKey": [
          {
            "id": "star",
            "icon": "★",
            "name": "Star",
            "glyph": "R",
            "letterName": "R"
          },
          {
            "id": "shoe",
            "icon": "🩰",
            "name": "Ballet shoe",
            "glyph": "D",
            "letterName": "D"
          },
          {
            "id": "moon",
            "icon": "☾",
            "name": "Moon",
            "glyph": "P",
            "letterName": "P"
          },
          {
            "id": "ribbon",
            "icon": "🎀",
            "name": "Ribbon",
            "glyph": "S",
            "letterName": "S"
          }
        ],
        "numberKey": [
          {
            "glyph": "S",
            "name": "S",
            "digit": "0"
          },
          {
            "glyph": "P",
            "name": "P",
            "digit": "8"
          },
          {
            "glyph": "D",
            "name": "D",
            "digit": "4"
          },
          {
            "glyph": "R",
            "name": "R",
            "digit": "2"
          }
        ],
        "cards": [
          {
            "id": "star",
            "icon": "★",
            "name": "Star",
            "position": 4
          },
          {
            "id": "ribbon",
            "icon": "🎀",
            "name": "Ribbon",
            "position": 1
          },
          {
            "id": "moon",
            "icon": "☾",
            "name": "Moon",
            "position": 3
          },
          {
            "id": "shoe",
            "icon": "🩰",
            "name": "Ballet shoe",
            "position": 2
          }
        ],
        "activityHints": [
          "Start with the picture on Card 1. Find its letter, then that letter’s digit.",
          "Repeat for Cards 2 through 4, keeping each digit in the correct order. Remember a leading zero counts."
        ]
      },
      "hints": [
        "Start with the picture on Card 1. Find its letter, then that letter’s digit.",
        "Repeat for Cards 2 through 4, keeping each digit in the correct order. Remember a leading zero counts."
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
      "story": "Lily realizes that ghosts don’t need to dance like humans.\n\nTogether with her reflection, she invents a special dance that combines floating and spinning. Can they put the movements together?",
      "after": "The music begins. The ghosts twirl, float and spin in perfect unison!",
      "puzzle": {
        "type": "reasoning",
        "roomID": "ballerina-dance"
      },
      "hints": [
        "Start with a card that begins at beat 1. Match the next card to its last beat.",
        "There is more than one way to reach beat 6. Try the route that uses the most cards."
      ],
      "generator": {
        "fixed": true
      },
      "widgetCopy": {
        "startLabel": "Start",
        "endLabel": "Finish"
      }
    }
  ]
};
if(typeof module!=='undefined')module.exports=adventure;else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
