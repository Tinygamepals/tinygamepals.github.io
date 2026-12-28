(function(root){'use strict';
const adventure={
  "id": 48,
  "version": 1,
  "ownerUid": "gh7vSQjO5VbbchUmReZiN1A0kO42",
  "submissionRef": "idea-3d684cc2285009303ffdf4bb",
  "storySequence": true,
  "title": "The Locked Room",
  "subtitle": "What happens when the hundred locks begin to open?",
  "icon": "🔒",
  "color": "#9361a6",
  "rating": "Legendary 🔥🔥",
  "guide": "Professor Pickles",
  "attribution": "Inspired by an original adventure idea by Shirley 🦒🦒🦒🦒🦒🦒🦒🦒.",
  "ending": "The clock turns backward! The frog becomes the real king, and the impostor shrinks into a squishy toy. The king happily adds it to his secret collection.\n\nProfessor Pickles squeezes it. “YOU ARE UNDER ARREST!” squeaks the toy. He squeezes it again. “YOUR PROFESSOR IS UNDER ARREST!”\n\nSqueak. Squeak. Squeak.",
  "endingEmphasis": "Squeak. Squeak. Squeak.",
  "scenes": [
    {
      "id": "locked-room-locks",
      "title": "The Hundred Locks",
      "story": "The ancient treasure box of Candy Kingdom has vanished. The king sends Professor Pickles and his guards to find it. They discover a mysterious door covered in 100 locks.\n\nSuddenly, one lock clicks open, and gummy bears begin raining from the ceiling! Quick! Professor Pickles must activate a protective spell.",
      "after": "The crystals glow, slowing down the opening locks. Somewhere down the hallway, a lock starts shouting for lunch.",
      "puzzle": {
        "type": "reasoning",
        "roomID": "locked-room-locks"
      },
      "hints": [
        "Count the rows and columns of each crystal pack instead of counting every crystal.",
        "Find the value of each pack. Look for four that add up to the target."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "locked-room-lunch",
      "title": "A Lock on Its Lunch Break",
      "story": "“I'm not helping anyone until I've had lunch!” complains a magical lock with two mouths.\n\n“And both mouths must get exactly the same amount!”",
      "after": "The lock gobbles its lunch and burps out a clue: “Ask the owl!” Another lock opens, making the palace chandeliers spin.",
      "puzzle": {
        "type": "equal-distribution",
        "fixed": true,
        "freestyle": true,
        "integratedBalance": true,
        "sideLabels": [
          "Left plate",
          "Right plate"
        ],
        "itemNoun": "Candy",
        "instructionText": "Choose a candy, then tap either plate.",
        "balanceAria": "Candy plate balance test.",
        "prompt": "Divide all six candies between the plates so they weigh the same.",
        "items": [
          {
            "id": "c2",
            "label": "Candy 3",
            "icon": "🍫",
            "weight": 11
          },
          {
            "id": "c5",
            "label": "Candy 6",
            "icon": "🧁",
            "weight": 21
          },
          {
            "id": "c0",
            "label": "Candy 1",
            "icon": "🍬",
            "weight": 5
          },
          {
            "id": "c4",
            "label": "Candy 5",
            "icon": "🍩",
            "weight": 17
          },
          {
            "id": "c3",
            "label": "Candy 4",
            "icon": "🍪",
            "weight": 14
          },
          {
            "id": "c1",
            "label": "Candy 2",
            "icon": "🍭",
            "weight": 8
          }
        ]
      },
      "hints": [
        "Add the weights of all six candies and think about the weight each plate needs.",
        "Try placing the heaviest candies first. Each plate can hold a different number of candies."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "locked-room-owl",
      "title": "The Owl’s Riddle",
      "story": "An owl swoops down from a chandelier.\n\n“I know who hides the magical key. Solve my riddle, and I shall tell thee!”",
      "after": "The owl flaps happily. “Seek the cat, the frog and the guard. One of us speaks falsely!”",
      "puzzle": {
        "type": "expression",
        "prompt": "Use each number exactly once to make 24.",
        "operands": [
          2,
          3,
          7,
          8
        ],
        "target": 24,
        "solution": "(7-3)*(8-2)"
      },
      "hints": [
        "Think of pairs of numbers that multiply to 24.",
        "Can you make two useful factors by subtracting pairs of the cards?"
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "locked-room-cat",
      "title": "The Suspicious Royal Cat",
      "story": "Professor Pickles finds four suspicious characters arguing in the hallway.\n\nOne of them is hiding the magical key!",
      "after": "The cat sighs. “Fine! I hid the key and sealed the room with 100 locks. I was trying to protect the kingdom. But the locks are opening themselves!”",
      "puzzle": {
        "type": "one-liar",
        "people": [
          "Owl",
          "Guard",
          "Cat",
          "Frog"
        ],
        "prompt": "Exactly one character has the key and exactly one is lying. Who is it?",
        "statements": [
          {
            "speaker": "Owl",
            "predicate": [
              "either",
              2,
              1
            ],
            "text": "The cat or the guard has it."
          },
          {
            "speaker": "Guard",
            "predicate": [
              "either",
              2,
              3
            ],
            "text": "The cat or the frog has it."
          },
          {
            "speaker": "Cat",
            "predicate": [
              "not",
              2
            ],
            "text": "I don't have the key."
          },
          {
            "speaker": "Frog",
            "predicate": [
              "either",
              2,
              0
            ],
            "text": "The cat or the owl has it."
          }
        ]
      },
      "hints": [
        "Pretend each character has the key in turn.",
        "For each possibility, count the false statements. Only one possibility makes exactly one statement false."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "locked-room-key",
      "title": "The Shape-Shifting Key",
      "story": "The cat reluctantly hands over the magical key. It suddenly wriggles, sneezes and breaks into five pieces!",
      "after": "The key snaps together and changes shape. The frog jumps up. “That's MY key!” At that moment, the king arrives.",
      "puzzle": {
        "type": "tile-fit",
        "fixed": true,
        "width": 5,
        "height": 4,
        "pieces": [
          {
            "id": "A",
            "shape": [
              [
                0,
                0
              ],
              [
                1,
                0
              ],
              [
                2,
                0
              ],
              [
                2,
                1
              ]
            ]
          },
          {
            "id": "B",
            "shape": [
              [
                0,
                0
              ],
              [
                1,
                0
              ],
              [
                0,
                1
              ],
              [
                1,
                1
              ]
            ]
          },
          {
            "id": "C",
            "shape": [
              [
                1,
                0
              ],
              [
                2,
                0
              ],
              [
                0,
                1
              ],
              [
                1,
                1
              ]
            ]
          },
          {
            "id": "D",
            "shape": [
              [
                0,
                0
              ],
              [
                1,
                0
              ],
              [
                0,
                1
              ],
              [
                1,
                1
              ]
            ]
          },
          {
            "id": "E",
            "shape": [
              [
                0,
                0
              ],
              [
                1,
                0
              ],
              [
                2,
                0
              ],
              [
                0,
                1
              ]
            ]
          }
        ],
        "prompt": "Fit all five pieces into the board without gaps or overlaps. You may rotate pieces, but not flip them.",
        "placementInstruction": "Choose a piece, then tap each of its four squares on the board."
      },
      "hints": [
        "Look at the corners and edges of the board. Which pieces can fit together there?",
        "Try rotating the awkward shapes first, and save the square pieces to fill the remaining spaces."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "locked-room-memories",
      "title": "The Two Kings",
      "story": "“I am the king!” shouts the frog.\n\n“No, I am the king!” shouts the king.\n\nBoth remember the same royal secrets. Professor Pickles discovers a mind-reading crown that might reveal the truth.",
      "after": "The crown reveals the king’s embarrassing secret hobby: collecting squishy toys! The frog remembers hiding his newest collectible behind a fake door.",
      "puzzle": {
        "type": "reasoning",
        "roomID": "locked-room-memories"
      },
      "hints": [
        "Compare one memory with each of the other three.",
        "If any comparison shares more or fewer than two objects, that memory cannot be genuine."
      ],
      "generator": {
        "fixed": true
      },
      "widgetCopy": {
        "cardPrefix": "Memory "
      }
    },
    {
      "id": "locked-room-fake-door",
      "title": "The Fake Door",
      "story": "The recovered memory leads Professor Pickles to a door painted on the palace wall.\n\nStrangely, the shape-shifting key fits into the painted keyhole!",
      "after": "The painted door folds away, revealing a hidden compartment and a very squishy-looking box.",
      "puzzle": {
        "type": "reasoning",
        "roomID": "locked-room-fake-door"
      },
      "hints": [
        "Trace the arrows from B1 without tapping the starting square.",
        "Work out every square you pass through, then tap them in the opposite order."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "locked-room-clock",
      "title": "The Backward Clock",
      "story": "Behind the fake door lies the missing treasure — a magical squishy blind box!\n\nThe frog explains how the box transformed him and created a squishy copy of himself. Only the backward clock can undo the spell.",
      "after": "The clock is ready to rewind the box to before the transformation. But the fake king wants to open the last lock and become king forever!",
      "puzzle": {
        "type": "reasoning",
        "roomID": "locked-room-clock"
      },
      "hints": [
        "Imagine looking at the clock outside the mirror. Which side would each hand point to?",
        "Once you know the actual time, subtract the hours and minutes separately."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "locked-room-final",
      "title": "The Final Lock",
      "story": "The fake king races toward the final lock.\n\nProfessor Pickles must activate the backward clock before the impostor opens it and becomes king forever!",
      "after": "The seals flash together! The backward clock whirs, the final lock snaps shut and all the wild magic disappears.",
      "puzzle": {
        "type": "periodic-sync",
        "fixed": true,
        "prompt": "The clock activates when both magical seals flash together. On which beat will this first happen?",
        "answerLabel": "Predicted beat",
        "signalCopy": {"name":"Seal","first":"First flash","every":"Flashes every","on":"Flashing!"},
        "afterBeat": 0,
        "signals": [
          {
            "id": "a",
            "label": "Seal A",
            "icon": "✦",
            "color": "#6570a0",
            "first": 3,
            "interval": 4
          },
          {
            "id": "b",
            "label": "Seal B",
            "icon": "✦",
            "color": "#af7737",
            "first": 4,
            "interval": 5
          }
        ]
      },
      "hints": [
        "Write down the first flash of each seal and keep adding its interval.",
        "Compare the two lists and find the earliest beat that appears in both."
      ],
      "generator": {
        "fixed": true
      }
    }
  ]
};
if(typeof module!=='undefined')module.exports=adventure;else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
