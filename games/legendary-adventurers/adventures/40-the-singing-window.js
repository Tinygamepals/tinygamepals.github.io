(function(root){'use strict';
const adventure={
  "id": 40,
  "version": 2,
  "title": "The Window That Went Bananas",
  "subtitle": "Stop a magical garden from growing the wrong things!",
  "icon": "🪟",
  "color": "#75609d",
  "rating": "Adventurer",
  "guide": "Oliver the ghost",
  "ending": "The cat steps on another button. Every rose suddenly grows a tiny mustache. Oliver looks around. ‘Actually, let’s keep that setting.’ THE GARDEN IS BACK TO NORMAL… MOSTLY!",
  "scenes": [
   {
    "id": "rune-security",
    "title": "The Dancing Flowerpots",
    "story": "Oliver discovers a magical window that controls the palace garden. Today the roses are doing cartwheels, and a cactus is attempting ballet. Four magical symbols have been scrambled across the window.",
    "after": "The flowers stop dancing. Then every tree begins growing bananas. Even the apple trees! Oliver finds a coded note under a flowerpot.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "rune-security"
    },
    "hints": [
     "Look for rows or columns with the most filled panes.",
     "Keep the etched givens unchanged and make sure every row and column has each symbol once."
    ],
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "rune-security-followup-1",
    "title": "The Gardener's Secret Message",
    "story": "The gardener left a picture code for the emergency control room. Two small keys explain the symbols. ‘If anything goes bananas,’ says a scribble on the note, ‘check the fruit controls.’",
    "after": "The door opens. A cat-shaped shadow vanishes behind the glass. A broken control picture lies on the floor. ‘Someone has been pressing buttons,’ says Oliver.",
    "puzzle": {
     "type": "escape-cipher",
     "fixed": true,
     "prompt": "Use the picture key to find each letter, then the letter key to find its digit. Enter the four digits in card-number order.",
     "pictureKey": [
      {
       "id": "sun",
       "icon": "☀",
       "name": "Sun",
       "glyph": "C",
       "letterName": "C"
      },
      {
       "id": "star",
       "icon": "★",
       "name": "Star",
       "glyph": "A",
       "letterName": "A"
      },
      {
       "id": "moon",
       "icon": "☾",
       "name": "Moon",
       "glyph": "T",
       "letterName": "T"
      },
      {
       "id": "leaf",
       "icon": "❧",
       "name": "Leaf",
       "glyph": "P",
       "letterName": "P"
      }
     ],
     "numberKey": [
      {
       "glyph": "C",
       "name": "C",
       "digit": "6"
      },
      {
       "glyph": "A",
       "name": "A",
       "digit": "1"
      },
      {
       "glyph": "T",
       "name": "T",
       "digit": "9"
      },
      {
       "glyph": "P",
       "name": "P",
       "digit": "3"
      }
     ],
     "cards": [
      {
       "id": "moon",
       "icon": "☾",
       "name": "Moon",
       "position": 3
      },
      {
       "id": "sun",
       "icon": "☀",
       "name": "Sun",
       "position": 1
      },
      {
       "id": "leaf",
       "icon": "❧",
       "name": "Leaf",
       "position": 4
      },
      {
       "id": "star",
       "icon": "★",
       "name": "Star",
       "position": 2
      }
     ],
     "activityHints": [
      "Read each picture’s letter before finding its number.",
      "Start with Card 1, then follow Cards 2, 3 and 4 in order."
     ]
    },
    "hints": [
     "Read each picture’s letter before finding its number.",
     "Start with Card 1, then follow Cards 2, 3 and 4 in order."
    ],
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "rune-security-followup-2",
    "title": "The Shattered Picture",
    "story": "The control panel’s picture has broken into four pieces. Put them together to find which setting made the trees grow bananas.",
    "after": "The picture shows a banana. The cat was chasing a butterfly and stepped on the window’s fruit setting! Oliver switches the fruit setting back. Now the plants must return to their garden beds.",
    "puzzle": {
     "type": "fragment-assembly",
     "fixed": true,
     "columns": 2,
     "rows": 2,
     "tileSize": 6,
     "pieceSize": 70,
     "frameSize": 140,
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
      "D": 1
     },
     "colors": {
      "B": "#3e2058",
      "Y": "#f5cf3d",
      "G": "#388e52",
      "R": "#d94343"
     },
     "backgroundColor": "#e6f2fa",
     "frameLabel": "Control picture frame",
     "prompt": "Rotate and place all four picture pieces into the frame, then choose the fruit setting they reveal.",
     "question": "What fruit appeared in the window setting?",
     "responseOptions": [
      {
       "id": "banana",
       "label": "Banana",
       "icon": "🍌"
      },
      {
       "id": "apple",
       "label": "Apple",
       "icon": "🍎"
      },
      {
       "id": "carrot",
       "label": "Carrot",
       "icon": "🥕"
      },
      {
       "id": "pear",
       "label": "Pear",
       "icon": "🍐"
      }
     ],
     "answer": "banana",
     "targetRows": [
      "BBBBBBBBBBBB",
      "B.R........B",
      "B........G.B",
      "B.......YY.B",
      "B.......YY.B",
      "B.Y....YYY.B",
      "B.YY..YYYY.B",
      "B.YYYYYYY..B",
      "B..YYYYY...B",
      "B...YYY....B",
      "B.........GB",
      "BBBBBBBBBBBB"
     ],
     "pieces": [
      {
       "id": "C",
       "label": "Piece C",
       "pixels": [
        "B.YY..",
        "B.YYYY",
        "B..YYY",
        "B...YY",
        "B.....",
        "BBBBBB"
       ]
      },
      {
       "id": "A",
       "label": "Piece A",
       "pixels": [
        "BBBBBB",
        "B.R...",
        "B.....",
        "B.....",
        "B.....",
        "B.Y..."
       ]
      },
      {
       "id": "D",
       "label": "Piece D",
       "pixels": [
        "YYYY.B",
        "YYY..B",
        "YY...B",
        "Y....B",
        "....GB",
        "BBBBBB"
       ]
      },
      {
       "id": "B",
       "label": "Piece B",
       "pixels": [
        "BBBBBB",
        ".....B",
        "...G.B",
        "..YY.B",
        "..YY.B",
        ".YYY.B"
       ]
      }
     ],
     "activityHints": [
      "Match the colored border and corner marks.",
      "Line up the yellow curved shape across piece edges."
     ]
    },
    "hints": [
     "Match the colored border and corner marks.",
     "Line up the yellow curved shape across piece edges."
    ],
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "garden-partition",
    "title": "The Great Garden Mix-Up",
    "story": "The flowers are scattered across the garden. Four matching beds will settle the magic. Each bed must contain exactly one flower.",
    "after": "The four beds glow. The apple trees grow apples again. The cat sits very still beside the control window. Oliver turns to congratulate it.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "garden-partition"
    },
    "hints": [
     "Begin with a flower near an edge.",
     "Consider rotated T shapes so every bed holds one flower with no gaps or overlaps."
    ],
    "generator": {
     "fixed": true
    }
   }
  ]
 };
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
