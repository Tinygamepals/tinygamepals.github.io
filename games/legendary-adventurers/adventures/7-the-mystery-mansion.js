(function(root){'use strict';
const adventure={
  "id": 7,
  "version": 2,
  "rating": "Expert 🔥",
  "title": "The Mystery Mansion",
  "subtitle": "A missing diamond and a hundred-year secret.",
  "icon": "🔎",
  "color": "#527745",
  "guide": "Detective Whiskers",
  "storySequence": true,
  "ending": "The guardian bows. “You broke a hundred-year curse—and discovered why the diamond was taken.” Blackwood Mansion becomes a magical hotel, where you can stay for free. Madame Sparkle becomes its magician, and Detective Whiskers runs security for unlimited tuna.\n\nMASTER DETECTIVES! SUPREME LEGENDARY ADVENTURERS! Whiskers puts on his badge. “My first investigation: who ate my tuna?” He looks down at his own whiskers. “Oh.”",
  "scenes": [
   {
    "id": "memory",
    "title": "The missing Diamond of Destiny",
    "story": "At Blackwood Mansion, the famous $100 million Diamond of Destiny has vanished! A talking cat in a detective hat opens the door. “Detective Whiskers, at your service.”\n\nFive suspects were inside. Before entering the crime scene, train your detective memory with his evidence tray.",
    "after": "Whiskers nods. “Excellent memory! You’ll need it. The thief left more than one clue.” A strange mark beside the bookshelf catches your eye.",
    "puzzle": {
     "type": "memory",
     "prompt": "Study these 6 objects. Hide them, then tap them in their original order. You may look again at any time.",
     "activityHints": [
      "Make small groups in your mind.",
      "Link the groups together with a funny story."
     ],
     "fixed": true,
     "items": [
      "key",
      "glove",
      "bell",
      "feather",
      "ribbon",
      "map"
     ],
     "answer": [
      "key",
      "glove",
      "bell",
      "feather",
      "ribbon",
      "map"
     ],
     "options": [
      "bell",
      "feather",
      "glove",
      "key",
      "map",
      "ribbon"
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "memory",
       "prompt": "Study these 6 objects. Hide them, then tap them in their original order. You may look again at any time.",
       "activityHints": [
        "Make small groups in your mind.",
        "Link the groups together with a funny story."
       ],
       "fixed": true,
       "items": [
        "coin",
        "hat",
        "lantern",
        "shell",
        "book",
        "map"
       ],
       "answer": [
        "coin",
        "hat",
        "lantern",
        "shell",
        "book",
        "map"
       ],
       "options": [
        "book",
        "coin",
        "hat",
        "lantern",
        "map",
        "shell"
       ]
      },
      {
       "type": "memory",
       "prompt": "Study these 6 objects. Hide them, then tap them in their original order. You may look again at any time.",
       "activityHints": [
        "Make small groups in your mind.",
        "Link the groups together with a funny story."
       ],
       "fixed": true,
       "items": [
        "button",
        "leaf",
        "ring",
        "spoon",
        "clock",
        "map"
       ],
       "answer": [
        "button",
        "leaf",
        "ring",
        "spoon",
        "clock",
        "map"
       ],
       "options": [
        "button",
        "clock",
        "leaf",
        "map",
        "ring",
        "spoon"
       ]
      },
      {
       "type": "memory",
       "prompt": "Study these 6 objects. Hide them, then tap them in their original order. You may look again at any time.",
       "activityHints": [
        "Make small groups in your mind.",
        "Link the groups together with a funny story."
       ],
       "fixed": true,
       "items": [
        "star",
        "cup",
        "scarf",
        "rose",
        "envelope",
        "map"
       ],
       "answer": [
        "star",
        "cup",
        "scarf",
        "rose",
        "envelope",
        "map"
       ],
       "options": [
        "cup",
        "envelope",
        "map",
        "rose",
        "scarf",
        "star"
       ]
      }
     ]
    },
    "stateVersion": 3
   },
   {
    "id": "books",
    "title": "The secret bookshelf",
    "story": "A library shelf hides a secret door. Four books carry tiny digits. Whiskers discovers a strange handwritten note beside them.",
    "after": "The shelf slides open: secret room 1 of 3. Inside is a silver-star glove caught on a hidden latch. Whiskers puts it in the evidence bag.",
    "puzzle": {
     "type": "code",
     "prompt": "What is the secret code?",
     "activityHints": [
      "What song starts with A and ends with Z?",
      "Think about the names of the book colors.",
      "Put the color names in alphabetical order, then read their digits."
     ],
     "fixed": true,
     "answer": "0158",
     "illustratedBooks": [
      {
       "name": "Red",
       "color": "#c95656",
       "heightCm": 135,
       "digit": "5"
      },
      {
       "name": "Blue",
       "color": "#4d7cb8",
       "heightCm": 151,
       "digit": "0"
      },
      {
       "name": "Yellow",
       "color": "#e4c04c",
       "heightCm": 91,
       "digit": "8"
      },
      {
       "name": "Green",
       "color": "#46966b",
       "heightCm": 113,
       "digit": "1"
      }
     ],
     "factClues": [
      "“When I sing my favorite song, I always start with A and end with Z.”"
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "code",
       "prompt": "What is the secret code?",
       "activityHints": [
        "What song starts with A and ends with Z?",
        "Think about the names of the book colors.",
        "Put the color names in alphabetical order, then read their digits."
       ],
       "fixed": true,
       "answer": "3274",
       "illustratedBooks": [
        {
         "name": "Red",
         "color": "#c95656",
         "heightCm": 135,
         "digit": "7"
        },
        {
         "name": "Blue",
         "color": "#4d7cb8",
         "heightCm": 151,
         "digit": "3"
        },
        {
         "name": "Yellow",
         "color": "#e4c04c",
         "heightCm": 91,
         "digit": "4"
        },
        {
         "name": "Green",
         "color": "#46966b",
         "heightCm": 113,
         "digit": "2"
        }
       ],
       "factClues": [
        "“When I sing my favorite song, I always start with A and end with Z.”"
       ]
      },
      {
       "type": "code",
       "prompt": "What is the secret code?",
       "activityHints": [
        "What song starts with A and ends with Z?",
        "Think about the names of the book colors.",
        "Put the color names in alphabetical order, then read their digits."
       ],
       "fixed": true,
       "answer": "1469",
       "illustratedBooks": [
        {
         "name": "Red",
         "color": "#c95656",
         "heightCm": 135,
         "digit": "6"
        },
        {
         "name": "Blue",
         "color": "#4d7cb8",
         "heightCm": 151,
         "digit": "1"
        },
        {
         "name": "Yellow",
         "color": "#e4c04c",
         "heightCm": 91,
         "digit": "9"
        },
        {
         "name": "Green",
         "color": "#46966b",
         "heightCm": 113,
         "digit": "4"
        }
       ],
       "factClues": [
        "“When I sing my favorite song, I always start with A and end with Z.”"
       ]
      },
      {
       "type": "code",
       "prompt": "What is the secret code?",
       "activityHints": [
        "What song starts with A and ends with Z?",
        "Think about the names of the book colors.",
        "Put the color names in alphabetical order, then read their digits."
       ],
       "fixed": true,
       "answer": "0628",
       "illustratedBooks": [
        {
         "name": "Red",
         "color": "#c95656",
         "heightCm": 135,
         "digit": "2"
        },
        {
         "name": "Blue",
         "color": "#4d7cb8",
         "heightCm": 151,
         "digit": "0"
        },
        {
         "name": "Yellow",
         "color": "#e4c04c",
         "heightCm": 91,
         "digit": "8"
        },
        {
         "name": "Green",
         "color": "#46966b",
         "heightCm": 113,
         "digit": "6"
        }
       ],
       "factClues": [
        "“When I sing my favorite song, I always start with A and end with Z.”"
       ]
      }
     ]
    },
    "stateVersion": 2
   },
   {
    "id": "cupcakes",
    "title": "The cupcake clue",
    "story": "Behind the bookshelf, a kitchen passage leads to eight identical-looking cupcake boxes. One is heavier because a small brass key is inside.\n\n“Not a taste test,” Whiskers tells himself.",
    "after": "You find the brass key. It opens secret room 2 of 3. On the dusty floor is a star-shaped shoe print.",
    "puzzle": {
     "type": "escape-balance",
     "prompt": "Exactly one of these eight cupcake boxes is heavier. Use the balance scale (at most three weighings) to prove which one it is. Then enter its box number.",
     "activityHints": [
      "Weigh equal-sized groups. A balanced scale also tells you something.",
      "Keep track of which boxes could still be heavier, then separate them with another weighing."
     ],
     "fixed": true,
     "boxes": 8,
     "heavy": 7,
     "varietyVersion": "batch2-balance-v1"
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "escape-balance",
       "prompt": "Exactly one of these eight cupcake boxes is heavier. Use the balance scale (at most three weighings) to prove which one it is. Then enter its box number.",
       "activityHints": [
        "Weigh equal-sized groups. A balanced scale also tells you something.",
        "Keep track of which boxes could still be heavier, then separate them with another weighing."
       ],
       "fixed": true,
       "boxes": 8,
       "heavy": 2,
       "varietyVersion": "batch2-balance-v1"
      },
      {
       "type": "escape-balance",
       "prompt": "Exactly one of these eight cupcake boxes is heavier. Use the balance scale (at most three weighings) to prove which one it is. Then enter its box number.",
       "activityHints": [
        "Weigh equal-sized groups. A balanced scale also tells you something.",
        "Keep track of which boxes could still be heavier, then separate them with another weighing."
       ],
       "fixed": true,
       "boxes": 8,
       "heavy": 5,
       "varietyVersion": "batch2-balance-v1"
      },
      {
       "type": "escape-balance",
       "prompt": "Exactly one of these eight cupcake boxes is heavier. Use the balance scale (at most three weighings) to prove which one it is. Then enter its box number.",
       "activityHints": [
        "Weigh equal-sized groups. A balanced scale also tells you something.",
        "Keep track of which boxes could still be heavier, then separate them with another weighing."
       ],
       "fixed": true,
       "boxes": 8,
       "heavy": 8,
       "varietyVersion": "batch2-balance-v1"
      }
     ]
    }
   },
   {
    "id": "laser",
    "title": "The repaired light maze",
    "story": "The passage is protected by a maze of magical light beams. Whiskers spots a broken tile and repairs it before you begin.\n\n“Now there really is a way through.”",
    "after": "You reach the marker and enter secret room 3 of 3: the music room. The diamond is not here, but someone has left a message on the piano.",
    "puzzle": {
     "type": "maze",
     "prompt": "Guide Whiskers from the paw to the diamond marker showing the way to the next secret room. The marked squares are walls. Use the direction buttons, then check your destination.",
     "activityHints": [
      "Plan your path around the walls before moving.",
      "Look for an open corridor leading toward the bottom-right corner."
     ],
     "fixed": true,
     "width": 5,
     "height": 5,
     "start": [
      0,
      0
     ],
     "end": [
      4,
      4
     ],
     "walls": [
      [
       4,
       0
      ],
      [
       1,
       1
      ],
      [
       3,
       1
      ],
      [
       4,
       1
      ],
      [
       0,
       2
      ],
      [
       1,
       2
      ],
      [
       4,
       2
      ],
      [
       0,
       3
      ],
      [
       1,
       3
      ],
      [
       0,
       4
      ],
      [
       1,
       4
      ],
      [
       2,
       4
      ],
      [
       3,
       4
      ]
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "maze",
       "prompt": "Guide Whiskers from the paw to the diamond marker showing the way to the next secret room. The marked squares are walls. Use the direction buttons, then check your destination.",
       "activityHints": [
        "Plan your path around the walls before moving.",
        "Look for an open corridor leading toward the bottom-right corner."
       ],
       "fixed": true,
       "width": 5,
       "height": 5,
       "start": [
        0,
        0
       ],
       "end": [
        4,
        4
       ],
       "walls": [
        [
         2,
         0
        ],
        [
         3,
         0
        ],
        [
         4,
         0
        ],
        [
         2,
         1
        ],
        [
         3,
         1
        ],
        [
         0,
         2
        ],
        [
         4,
         2
        ],
        [
         1,
         3
        ],
        [
         2,
         3
        ],
        [
         4,
         3
        ],
        [
         0,
         4
        ],
        [
         1,
         4
        ],
        [
         2,
         4
        ]
       ]
      },
      {
       "type": "maze",
       "prompt": "Guide Whiskers from the paw to the diamond marker showing the way to the next secret room. The marked squares are walls. Use the direction buttons, then check your destination.",
       "activityHints": [
        "Plan your path around the walls before moving.",
        "Look for an open corridor leading toward the bottom-right corner."
       ],
       "fixed": true,
       "width": 5,
       "height": 5,
       "start": [
        0,
        0
       ],
       "end": [
        4,
        4
       ],
       "walls": [
        [
         3,
         0
        ],
        [
         4,
         0
        ],
        [
         0,
         1
        ],
        [
         2,
         1
        ],
        [
         3,
         1
        ],
        [
         4,
         1
        ],
        [
         0,
         2
        ],
        [
         1,
         3
        ],
        [
         2,
         3
        ],
        [
         0,
         4
        ],
        [
         1,
         4
        ],
        [
         2,
         4
        ],
        [
         3,
         4
        ]
       ]
      }
     ]
    }
   },
   {
    "id": "piano",
    "title": "The colorful piano",
    "story": "A colorful piano guards the secret passage. Each key rings a different group of bells. Whiskers finds a note: “Wake every bell once — no sleepy bells, no double ringing!”",
    "after": "A secret compartment opens. Inside is a torn signed letter. Put the letter with the glove, the footprint and your other evidence.",
    "puzzle": {
     "type": "logic",
     "fixed": true,
     "prompt": "Each key rings the bells shown on it. Every bell from 1 to 8 must ring exactly once.",
     "question": "Which keys should you press?",
     "bellCount": 8,
     "toggleOptions": [
      {
       "id": "Red",
       "label": "Red",
       "color": "#c95656",
       "bells": [
        1,
        4,
        7
       ]
      },
      {
       "id": "Green",
       "label": "Green",
       "color": "#46966b",
       "bells": [
        2,
        5,
        8
       ]
      },
      {
       "id": "Blue",
       "label": "Blue",
       "color": "#4d7cb8",
       "bells": [
        3,
        6,
        7
       ]
      },
      {
       "id": "Purple",
       "label": "Purple",
       "color": "#7f5ab3",
       "bells": [
        2,
        4,
        6
       ]
      },
      {
       "id": "Yellow",
       "label": "Yellow",
       "color": "#e4c04c",
       "bells": [
        3,
        6
       ]
      },
      {
       "id": "Orange",
       "label": "Orange",
       "color": "#ed944b",
       "bells": [
        1,
        5,
        8
       ]
      }
     ],
     "answerSet": [
      "Red",
      "Green",
      "Yellow"
     ],
     "activityHints": [
      "Look for bells that appear on only a few keys.",
      "Avoid ringing any bell twice. Compare the groups of bells before choosing."
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "logic",
       "fixed": true,
       "prompt": "Each key rings the bells shown on it. Every bell from 1 to 8 must ring exactly once.",
       "question": "Which keys should you press?",
       "bellCount": 8,
       "toggleOptions": [
        {
         "id": "Red",
         "label": "Red",
         "color": "#c95656",
         "bells": [
          7,
          1,
          6
         ]
        },
        {
         "id": "Green",
         "label": "Green",
         "color": "#46966b",
         "bells": [
          2,
          5,
          4
         ]
        },
        {
         "id": "Blue",
         "label": "Blue",
         "color": "#4d7cb8",
         "bells": [
          7,
          8,
          5
         ]
        },
        {
         "id": "Purple",
         "label": "Purple",
         "color": "#7f5ab3",
         "bells": [
          2,
          5
         ]
        },
        {
         "id": "Yellow",
         "label": "Yellow",
         "color": "#e4c04c",
         "bells": [
          3,
          1,
          6
         ]
        },
        {
         "id": "Orange",
         "label": "Orange",
         "color": "#ed944b",
         "bells": [
          3,
          8,
          4
         ]
        }
       ],
       "answerSet": [
        "Orange",
        "Red",
        "Purple"
       ],
       "activityHints": [
        "Look for bells that appear on only a few keys.",
        "Avoid ringing any bell twice. Compare the groups of bells before choosing."
       ]
      },
      {
       "type": "logic",
       "fixed": true,
       "prompt": "Each key rings the bells shown on it. Every bell from 1 to 8 must ring exactly once.",
       "question": "Which keys should you press?",
       "bellCount": 8,
       "toggleOptions": [
        {
         "id": "Red",
         "label": "Red",
         "color": "#c95656",
         "bells": [
          6,
          2,
          5
         ]
        },
        {
         "id": "Green",
         "label": "Green",
         "color": "#46966b",
         "bells": [
          3,
          1,
          2
         ]
        },
        {
         "id": "Blue",
         "label": "Blue",
         "color": "#4d7cb8",
         "bells": [
          6,
          2
         ]
        },
        {
         "id": "Purple",
         "label": "Purple",
         "color": "#7f5ab3",
         "bells": [
          8,
          7,
          4
         ]
        },
        {
         "id": "Yellow",
         "label": "Yellow",
         "color": "#e4c04c",
         "bells": [
          8,
          1,
          5
         ]
        },
        {
         "id": "Orange",
         "label": "Orange",
         "color": "#ed944b",
         "bells": [
          3,
          7,
          4
         ]
        }
       ],
       "answerSet": [
        "Yellow",
        "Orange",
        "Blue"
       ],
       "activityHints": [
        "Look for bells that appear on only a few keys.",
        "Avoid ringing any bell twice. Compare the groups of bells before choosing."
       ]
      },
      {
       "type": "logic",
       "fixed": true,
       "prompt": "Each key rings the bells shown on it. Every bell from 1 to 8 must ring exactly once.",
       "question": "Which keys should you press?",
       "bellCount": 8,
       "toggleOptions": [
        {
         "id": "Red",
         "label": "Red",
         "color": "#c95656",
         "bells": [
          5,
          3,
          4
         ]
        },
        {
         "id": "Green",
         "label": "Green",
         "color": "#46966b",
         "bells": [
          8,
          4
         ]
        },
        {
         "id": "Blue",
         "label": "Blue",
         "color": "#4d7cb8",
         "bells": [
          2,
          6,
          7
         ]
        },
        {
         "id": "Purple",
         "label": "Purple",
         "color": "#7f5ab3",
         "bells": [
          2,
          3,
          1
         ]
        },
        {
         "id": "Yellow",
         "label": "Yellow",
         "color": "#e4c04c",
         "bells": [
          5,
          6,
          7
         ]
        },
        {
         "id": "Orange",
         "label": "Orange",
         "color": "#ed944b",
         "bells": [
          8,
          4,
          1
         ]
        }
       ],
       "answerSet": [
        "Purple",
        "Yellow",
        "Green"
       ],
       "activityHints": [
        "Look for bells that appear on only a few keys.",
        "Avoid ringing any bell twice. Compare the groups of bells before choosing."
       ]
      },
      {
       "type": "logic",
       "fixed": true,
       "prompt": "Each key rings the bells shown on it. Every bell from 1 to 8 must ring exactly once.",
       "question": "Which keys should you press?",
       "bellCount": 8,
       "toggleOptions": [
        {
         "id": "Red",
         "label": "Red",
         "color": "#c95656",
         "bells": [
          4,
          1
         ]
        },
        {
         "id": "Green",
         "label": "Green",
         "color": "#46966b",
         "bells": [
          5,
          2,
          3
         ]
        },
        {
         "id": "Blue",
         "label": "Blue",
         "color": "#4d7cb8",
         "bells": [
          5,
          7,
          6
         ]
        },
        {
         "id": "Purple",
         "label": "Purple",
         "color": "#7f5ab3",
         "bells": [
          8,
          2,
          3
         ]
        },
        {
         "id": "Yellow",
         "label": "Yellow",
         "color": "#e4c04c",
         "bells": [
          4,
          1,
          6
         ]
        },
        {
         "id": "Orange",
         "label": "Orange",
         "color": "#ed944b",
         "bells": [
          8,
          7,
          1
         ]
        }
       ],
       "answerSet": [
        "Blue",
        "Purple",
        "Red"
       ],
       "activityHints": [
        "Look for bells that appear on only a few keys.",
        "Avoid ringing any bell twice. Compare the groups of bells before choosing."
       ]
      }
     ]
    },
    "stateVersion": 2
   },
   {
    "id": "accuse",
    "title": "The thief’s escape route",
    "story": "The diamond is gone! Whiskers finds a floor plan recording how many rooms the thief visited in each row and column. Reconstruct the trail to discover where the thief is hiding.",
    "after": "Madame Sparkle lowers her head. “Yes, I took it. But not for money! Every hundred years, the diamond awakens a curse. I was trying to save everyone.”\n\nShe leads you to the diamond and a broken painting. “Help me find the safe pedestal.”",
    "puzzle": {
     "type": "maze",
     "fixed": true,
     "movement": "count-route",
     "width": 5,
     "height": 5,
     "start": [
      0,
      0
     ],
     "end": [
      4,
      4
     ],
     "walls": [],
     "rowCounts": [
      4,
      2,
      3,
      3,
      1
     ],
     "columnCounts": [
      1,
      1,
      3,
      4,
      4
     ],
     "prompt": "Reconstruct the thief's escape route.",
     "factClues": [
      "Move between rooms that share an edge. Never visit a room twice.",
      "Match the number of visited rooms in each row and column. Count the diamond room and the door room too."
     ],
     "activityHints": [
      "Start with a row or column that has very few visited rooms.",
      "The route must join the diamond to the door without crossing itself.",
      "Compare the remaining row and column clues as you plan your route."
     ]
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 3
   },
   {
    "id": "pedestal",
    "title": "The Hidden Painting",
    "story": "Three pedestals wait in the guardian’s hall. Madame Sparkle’s painting shows which one can break the curse, but it has fallen into six fragments.\n\n“Art first,” says Whiskers. “Lunch immediately afterwards.”",
    "after": "You place the diamond on Pedestal A. A bright light washes over the mansion. The guardian wakes, and the curse is broken!",
    "puzzle": {
     "type": "fragment-assembly",
     "prompt": "Rebuild Madame Sparkle’s painting. Its hidden letter identifies the curse-breaking pedestal. Then choose that pedestal.",
     "activityHints": [
      "Start with frame edges and the curtains.",
      "Look for parts of the picture that continue across a cut.",
      "Read the mark in the rebuilt painting before choosing a pedestal."
     ],
     "fixed": true,
     "columns": 3,
     "rows": 2,
     "tileSize": 8,
     "pieces": [
      {
       "id": "A",
       "label": "Fragment A",
       "pixels": [
        "bbiibbbb",
        "iiiibbbb",
        "bbiibbbb",
        "ttiitttt",
        "ttiitttt",
        "ttiitttt",
        "tttttttt",
        "ffffffff"
       ]
      },
      {
       "id": "B",
       "label": "Fragment B",
       "pixels": [
        "ffffffff",
        "bbbbbbbb",
        "bbbbbbbm",
        "bbbbbbmm",
        "iibbbbmm",
        "biibbbmm",
        "bbiibbmm",
        "bbiibbbm"
       ]
      },
      {
       "id": "C",
       "label": "Fragment C",
       "pixels": [
        "bbbbggbf",
        "bbbbggbf",
        "bbbbggbf",
        "ttttggtf",
        "ttttggtf",
        "ttttggtf",
        "ttttggtf",
        "ffffffff"
       ]
      },
      {
       "id": "D",
       "label": "Fragment D",
       "pixels": [
        "ffffffff",
        "fbrrbbbb",
        "fbrrbbbb",
        "fbrrbbbb",
        "fbrrbbbi",
        "fbrrbbii",
        "fbrrbiib",
        "fbrrbiib"
       ]
      },
      {
       "id": "E",
       "label": "Fragment E",
       "pixels": [
        "fbrrbiib",
        "fbrrbiii",
        "fbrrbiib",
        "ftrrtiit",
        "ftrrtiit",
        "ftrrtiit",
        "ftrrtttt",
        "ffffffff"
       ]
      },
      {
       "id": "F",
       "label": "Fragment F",
       "pixels": [
        "ffffffff",
        "bbbbggbf",
        "bbbbggbf",
        "bbbbggbf",
        "bbbbggbf",
        "bbbbggbf",
        "mbbbggbf",
        "mmmmggbf"
       ]
      }
     ],
     "initialTurns": {
      "A": 1,
      "B": 2,
      "C": 3,
      "D": 1,
      "E": 3,
      "F": 2
     },
     "targetRows": [
      "ffffffffffffffffffffffff",
      "fbrrbbbbbbbbbbbbbbbbggbf",
      "fbrrbbbbbbbbbbbmbbbbggbf",
      "fbrrbbbbbbbbbbmmbbbbggbf",
      "fbrrbbbiiibbbbmmbbbbggbf",
      "fbrrbbiibiibbbmmbbbbggbf",
      "fbrrbiibbbiibbmmmbbbggbf",
      "fbrrbiibbbiibbbmmmmmggbf",
      "fbrrbiibbbiibbbbbbbbggbf",
      "fbrrbiiiiiiibbbbbbbbggbf",
      "fbrrbiibbbiibbbbbbbbggbf",
      "ftrrtiitttiittttttttggtf",
      "ftrrtiitttiittttttttggtf",
      "ftrrtiitttiittttttttggtf",
      "ftrrttttttttttttttttggtf",
      "ffffffffffffffffffffffff"
     ],
     "answer": "A",
     "responseOptions": [
      {
       "id": "A",
       "label": "Pedestal A",
       "icon": "🏛️"
      },
      {
       "id": "B",
       "label": "Pedestal B",
       "icon": "🏛️"
      },
      {
       "id": "C",
       "label": "Pedestal C",
       "icon": "🏛️"
      }
     ],
     "colors": {
      "b": "#d5e8f0",
      "t": "#e8d5b5",
      "r": "#d98a94",
      "g": "#80aa96",
      "f": "#94704e",
      "m": "#eecb58",
      "i": "#203845"
     }
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "charades",
    "title": "The hotel opening",
    "story": "The guardian invites everyone to celebrate. Madame Sparkle pulls a rabbit out of a teacup. Whiskers has ordered a giant tuna cake.",
    "after": "Everyone laughs and cheers. The first guests arrive at the new hotel.",
    "puzzle": {
     "type": "performance",
     "prompt": "Imitate your secret animal.",
     "instruction": "Imitate your secret animal without saying its name. Keep the card hidden and let another person guess it. Tap They guessed it when they guess correctly.",
     "target": {
      "icon": "🐘",
      "label": "Elephant"
     },
     "secret": true,
     "fixed": true,
     "activityHints": [
      "Use simple movements or expressions without saying the animal’s name.",
      "Keep the card hidden and try another movement if they need another clue."
     ],
     "completionLabel": "They guessed it"
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "performance",
       "prompt": "Imitate your secret animal.",
       "instruction": "Imitate your secret animal without saying its name. Keep the card hidden and let another person guess it. Tap They guessed it when they guess correctly.",
       "target": {
        "icon": "🐒",
        "label": "Monkey"
       },
       "secret": true,
       "fixed": true,
       "activityHints": [
        "Use simple movements or expressions without saying the animal’s name.",
        "Keep the card hidden and try another movement if they need another clue."
       ],
       "completionLabel": "They guessed it"
      },
      {
       "type": "performance",
       "prompt": "Imitate your secret animal.",
       "instruction": "Imitate your secret animal without saying its name. Keep the card hidden and let another person guess it. Tap They guessed it when they guess correctly.",
       "target": {
        "icon": "🐰",
        "label": "Rabbit"
       },
       "secret": true,
       "fixed": true,
       "activityHints": [
        "Use simple movements or expressions without saying the animal’s name.",
        "Keep the card hidden and try another movement if they need another clue."
       ],
       "completionLabel": "They guessed it"
      },
      {
       "type": "performance",
       "prompt": "Imitate your secret animal.",
       "instruction": "Imitate your secret animal without saying its name. Keep the card hidden and let another person guess it. Tap They guessed it when they guess correctly.",
       "target": {
        "icon": "🐧",
        "label": "Penguin"
       },
       "secret": true,
       "fixed": true,
       "activityHints": [
        "Use simple movements or expressions without saying the animal’s name.",
        "Keep the card hidden and try another movement if they need another clue."
       ],
       "completionLabel": "They guessed it"
      },
      {
       "type": "performance",
       "prompt": "Imitate your secret animal.",
       "instruction": "Imitate your secret animal without saying its name. Keep the card hidden and let another person guess it. Tap They guessed it when they guess correctly.",
       "target": {
        "icon": "🐱",
        "label": "Cat"
       },
       "secret": true,
       "fixed": true,
       "activityHints": [
        "Use simple movements or expressions without saying the animal’s name.",
        "Keep the card hidden and try another movement if they need another clue."
       ],
       "completionLabel": "They guessed it"
      },
      {
       "type": "performance",
       "prompt": "Imitate your secret animal.",
       "instruction": "Imitate your secret animal without saying its name. Keep the card hidden and let another person guess it. Tap They guessed it when they guess correctly.",
       "target": {
        "icon": "🐸",
        "label": "Frog"
       },
       "secret": true,
       "fixed": true,
       "activityHints": [
        "Use simple movements or expressions without saying the animal’s name.",
        "Keep the card hidden and try another movement if they need another clue."
       ],
       "completionLabel": "They guessed it"
      }
     ]
    },
    "stateVersion": 2
   }
  ]
};
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
