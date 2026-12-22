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
        "tileSize": 120,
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
          ["rect",{"x":0,"y":0,"width":360,"height":240,"fill":"#fbf3fa"}],
          ["rect",{"x":5,"y":5,"width":350,"height":230,"rx":5,"fill":"none","stroke":"#49365e","stroke-width":7}],
          ["path",{"d":"M13 33 Q68 11 105 27 T187 19 T279 36 T346 22","fill":"none","stroke":"#e6d4eb","stroke-width":2}],
          ["path",{"d":"M16 208 Q72 169 114 199 T201 219 T296 205 T345 222","fill":"none","stroke":"#e6d4eb","stroke-width":2}],
          ["path",{"d":"M166 72 C103 8 31 38 53 88 C78 132 150 49 180 106 C205 157 99 188 51 147 C12 113 23 188 95 209 C178 233 176 157 243 129 C301 104 340 139 319 182 C306 209 266 221 236 202","fill":"none","stroke":"#70459a","stroke-width":16,"stroke-linecap":"round","stroke-linejoin":"round"}],
          ["path",{"d":"M166 72 C103 8 31 38 53 88 C78 132 150 49 180 106 C205 157 99 188 51 147 C12 113 23 188 95 209 C178 233 176 157 243 129 C301 104 340 139 319 182 C306 209 266 221 236 202","fill":"none","stroke":"#b78bdd","stroke-width":10,"stroke-linecap":"round","stroke-linejoin":"round"}],
          ["path",{"d":"M166 72 C103 8 31 38 53 88 C78 132 150 49 180 106 C205 157 99 188 51 147 C12 113 23 188 95 209 C178 233 176 157 243 129 C301 104 340 139 319 182 C306 209 266 221 236 202","fill":"none","stroke":"#d9b9ef","stroke-width":2,"stroke-linecap":"round"}],
          ["path",{"d":"M143 42 Q163 27 183 49 C206 73 207 108 234 132 Q256 151 285 163 Q299 171 298 190 L286 210 Q268 221 250 206 C217 192 187 163 169 136 C151 108 124 75 133 52 Q135 46 143 42Z","fill":"#df83aa","stroke":"#633d68","stroke-width":3.5,"stroke-linejoin":"round"}],
          ["path",{"d":"M142 51 Q160 35 180 57 Q191 75 187 101 Q179 121 162 99 Q135 68 142 51Z","fill":"#9f547f","stroke":"#633d68","stroke-width":2.5}],
          ["path",{"d":"M149 54 Q162 44 174 60 Q184 76 180 94 Q173 103 161 87 Q148 69 149 54Z","fill":"#fae6e9"}],
          ["path",{"d":"M187 102 Q214 143 256 163 Q281 172 286 185 L276 201 Q244 193 217 170 Q189 145 175 119Z","fill":"#f5bfd4"}],
          ["path",{"d":"M179 109 Q202 142 240 164","fill":"none","stroke":"#fff0f7","stroke-width":4,"stroke-linecap":"round"}],
          ["path",{"d":"M254 174 Q279 180 291 193 L285 206 Q267 216 249 202 Q255 187 254 174Z","fill":"#e7a3bd","stroke":"#a55f91","stroke-width":1.6}],
          ["path",{"d":"M147 45 Q108 54 104 90 Q101 111 124 134 M177 50 Q205 24 235 43 Q265 66 242 94","fill":"none","stroke":"#b55e97","stroke-width":9,"stroke-linecap":"round"}],
          ["path",{"d":"M147 45 Q108 54 104 90 Q101 111 124 134 M177 50 Q205 24 235 43 Q265 66 242 94","fill":"none","stroke":"#f2b9d3","stroke-width":5,"stroke-linecap":"round"}],
          ["path",{"d":"M156 95 Q180 93 198 83 M162 111 Q185 110 205 101","fill":"none","stroke":"#fbe1e9","stroke-width":6,"stroke-linecap":"round"}],
          ["path",{"d":"M38 18 Q40 27 49 29 Q40 31 38 40 Q36 31 27 29 Q36 27 38 18Z","fill":"#efc267","stroke":"#c18b38","stroke-width":1.2}],
          ["path",{"d":"M112 9 Q114 14 119 16 Q114 18 112 23 Q110 18 105 16 Q110 14 112 9Z","fill":"#efc267","stroke":"#c18b38","stroke-width":1.2}],
          ["path",{"d":"M284 43 Q286 56 299 58 Q286 60 284 73 Q282 60 269 58 Q282 56 284 43Z","fill":"#efc267","stroke":"#c18b38","stroke-width":1.2}],
          ["path",{"d":"M239 102 Q241 111 250 113 Q241 115 239 124 Q237 115 228 113 Q237 111 239 102Z","fill":"#efc267","stroke":"#c18b38","stroke-width":1.2}],
          ["path",{"d":"M32 113 Q34 121 42 123 Q34 125 32 133 Q30 125 22 123 Q30 121 32 113Z","fill":"#efc267","stroke":"#c18b38","stroke-width":1.2}],
          ["path",{"d":"M117 164 Q119 174 129 176 Q119 178 117 188 Q115 178 105 176 Q115 174 117 164Z","fill":"#efc267","stroke":"#c18b38","stroke-width":1.2}],
          ["path",{"d":"M205 205 Q207 212 214 214 Q207 216 205 223 Q203 216 196 214 Q203 212 205 205Z","fill":"#efc267","stroke":"#c18b38","stroke-width":1.2}],
          ["path",{"d":"M323 93 Q325 100 332 102 Q325 104 323 111 Q321 104 314 102 Q321 100 323 93Z","fill":"#efc267","stroke":"#c18b38","stroke-width":1.2}],
          ["path",{"d":"M303 213 Q305 217 309 219 Q305 221 303 225 Q301 221 297 219 Q301 217 303 213Z","fill":"#efc267","stroke":"#c18b38","stroke-width":1.2}],
          ["circle",{"cx":19,"cy":69,"r":2.5,"fill":"#d8a84b"}],
          ["circle",{"cx":70,"cy":119,"r":2.5,"fill":"#d8a84b"}],
          ["circle",{"cx":99,"cy":39,"r":2.5,"fill":"#d8a84b"}],
          ["circle",{"cx":214,"cy":26,"r":2.5,"fill":"#d8a84b"}],
          ["circle",{"cx":305,"cy":28,"r":2.5,"fill":"#d8a84b"}],
          ["circle",{"cx":337,"cy":70,"r":2.5,"fill":"#d8a84b"}],
          ["circle",{"cx":22,"cy":195,"r":2.5,"fill":"#d8a84b"}],
          ["circle",{"cx":161,"cy":217,"r":2.5,"fill":"#d8a84b"}],
          ["circle",{"cx":198,"cy":170,"r":2.5,"fill":"#d8a84b"}],
          ["circle",{"cx":330,"cy":207,"r":2.5,"fill":"#d8a84b"}]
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
