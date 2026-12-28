(function(root){'use strict';
const adventure={
  "id": 51,
  "version": 1,
  "ownerUid": "gh7vSQjO5VbbchUmReZiN1A0kO42",
  "submissionRef": "idea-5cd791bc55c58145e0868b83",
  "storySequence": true,
  "title": "Sweet Kingdom",
  "subtitle": "Catch the runaway marshmallow and rescue the royal crown!",
  "icon": "🍭",
  "color": "#e6a2be",
  "rating": "Explorer",
  "guide": "The Detective Giraffe",
  "attribution": "Inspired by an original adventure idea by Shirley 🦒🦒🦒🦒🦒🦒🦒🦒.",
  "ending": "“Catch the king!” shouts the duck.\n\nThe marshmallow grabs the duck instead. After all, he's wearing the crown! The crown flies into the air and lands on the chicken. The monster screams and runs away.\n\nThe real king finally retrieves his crown, but his trousers fall down, revealing bright gummy bear underwear!\n\nJust then, the snail arrives. “What did I miss?”",
  "endingEmphasis": "“What did I miss?”",
  "scenes": [
    {
      "id": "runaway-marshmallow",
      "title": "The Runaway Marshmallow",
      "story": "During Sweet Kingdom's candy festival, a giant marshmallow falls from the sky. Suddenly, it sprouts legs, grabs the king's crown and runs away!\n\nA giraffe wearing a detective hat rushes over. “Quick! We must follow its footprints!”",
      "after": "You follow the correct trail and discover a tiny letter that fell out of the marshmallow.",
      "puzzle": {
        "type": "choice",
        "prompt": "The marshmallow leaves the same three footprints over and over. Which trail belongs to it?",
        "arrowRows": [
          [
            "●",
            "●",
            "▲"
          ]
        ],
        "options": [
          "🍭  ● ● ▲　● ▲ ●　● ▲ ●",
          "🍬  ● ● ▲　● ● ▲　● ● ▲",
          "🧁  ● ● ▲　▲ ● ●　▲ ▲ ●"
        ],
        "answers": [
          "🍬  ● ● ▲　● ● ▲　● ● ▲"
        ],
        "selectionFeedback": true,
        "trailChoices": true,
        "patternLabel": "Marshmallow's footprint pattern"
      },
      "hints": [
        "Look at the three footprints in the pattern.",
        "Compare each group of three footprints in a trail."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "mysterious-letter",
      "title": "The Tiny Mysterious Letter",
      "story": "The giraffe unfolds the letter. “A secret message! Whoever wrote this must know where the crown is going.”",
      "after": "The letter leads you to a mysterious castle above the clouds.",
      "puzzle": {
        "type": "escape-cipher",
        "prompt": "Decode the secret letter.",
        "wordCipher": true,
        "letterPrefix": "Bring the crown to the",
        "pictureKey": [
          {
            "id": "🍩",
            "icon": "🍩",
            "name": "Doughnut",
            "glyph": "D"
          },
          {
            "id": "🍒",
            "icon": "🍒",
            "name": "Cherries",
            "glyph": "A"
          },
          {
            "id": "🍬",
            "icon": "🍬",
            "name": "Candy",
            "glyph": "L"
          },
          {
            "id": "🍪",
            "icon": "🍪",
            "name": "Cookie",
            "glyph": "S"
          },
          {
            "id": "🧁",
            "icon": "🧁",
            "name": "Cupcake",
            "glyph": "U"
          },
          {
            "id": "🍓",
            "icon": "🍓",
            "name": "Strawberry",
            "glyph": "T"
          },
          {
            "id": "🍭",
            "icon": "🍭",
            "name": "Lollipop",
            "glyph": "C"
          },
          {
            "id": "🍫",
            "icon": "🍫",
            "name": "Chocolate",
            "glyph": "O"
          }
        ],
        "cards": [
          {
            "position": 1,
            "id": "🍭",
            "icon": "🍭",
            "name": "Lollipop"
          },
          {
            "position": 2,
            "id": "🍬",
            "icon": "🍬",
            "name": "Candy"
          },
          {
            "position": 3,
            "id": "🍫",
            "icon": "🍫",
            "name": "Chocolate"
          },
          {
            "position": 4,
            "id": "🧁",
            "icon": "🧁",
            "name": "Cupcake"
          },
          {
            "position": 5,
            "id": "🍩",
            "icon": "🍩",
            "name": "Doughnut"
          },
          {
            "position": 6,
            "id": "🍪",
            "icon": "🍪",
            "name": "Cookie"
          }
        ]
      },
      "hints": [
        "Match each candy in the letter to the candy alphabet.",
        "Read the matching letters from left to right."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "fastest-messenger",
      "title": "The Kingdom's Fastest Messenger",
      "story": "A snail zooms toward you. Well… almost. “I'm the fastest messenger in the kingdom!” he announces.\n\nHis magical candy-powered shoes need as many candy points as possible to carry him to the castle.",
      "after": "The snail races off to deliver the message. Or at least, he thinks he's racing.",
      "puzzle": {
        "type": "score-path",
        "collectionTheme": "numbers",
        "actor": "🐌",
        "goalIcon": "🏁",
        "scoreLabel": "Candy points collected",
        "width": 3,
        "height": 3,
        "grid": [
          {
            "kind": "stone",
            "value": 0
          },
          {
            "kind": "stone",
            "value": 4
          },
          {
            "kind": "stone",
            "value": 1
          },
          {
            "kind": "stone",
            "value": 3
          },
          {
            "kind": "stone",
            "value": 2
          },
          {
            "kind": "stone",
            "value": 8
          },
          {
            "kind": "stone",
            "value": 9
          },
          {
            "kind": "stone",
            "value": 6
          },
          {
            "kind": "stone",
            "value": 0
          }
        ],
        "prompt": "Collect as many candy points as possible. Move only right or down."
      },
      "hints": [
        "Compare the total points on different routes.",
        "The biggest number nearby is not always part of the best route."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "secret-candy-door",
      "title": "The Secret Candy Door",
      "story": "You discover an enormous piece of magical candy. A flat candy wrapper is lying beside it.\n\nThe detective giraffe examines it. “This wrapper folds into a cube. I think it's the key to a secret door!”",
      "after": "The wrapper magically folds into a giant candy cube. A secret door opens, revealing a staircase made entirely of clouds.",
      "puzzle": {
        "type": "choice",
        "prompt": "Imagine folding this wrapper into a cube.",
        "cubeNet": {
          "faces": [
            {
              "icon": "🍓",
              "label": "Strawberry",
              "color": "#fbd0df"
            },
            {
              "icon": "🍋",
              "label": "Lemon",
              "color": "#fff1a6"
            },
            {
              "icon": "🍬",
              "label": "Candy",
              "color": "#d2eaff"
            },
            {
              "icon": "🍇",
              "label": "Grapes",
              "color": "#e4d2ff"
            },
            {
              "icon": "🍒",
              "label": "Cherries",
              "color": "#ffced0"
            },
            {
              "icon": "🍫",
              "label": "Chocolate",
              "color": "#e5c9a9"
            }
          ],
          "oppositeOf": "Strawberry"
        },
        "options": [
          "Grapes",
          "Cherries",
          "Chocolate"
        ],
        "answers": [
          "Cherries"
        ],
        "question": "Which candy will be on the opposite side of the strawberry?"
      },
      "hints": [
        "Imagine the middle candy square staying flat while its neighbors fold up.",
        "Two opposite faces never share an edge on the finished cube."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "cloud-monster",
      "title": "The Terrifying Cloud Monster",
      "story": "At the top of the staircase stands an enormous monster guarding the castle. “ROOOAAAR!”\n\nThree animals know what frightens it, but one of them is lying.",
      "after": "A tiny chicken steps forward. The enormous monster screams and jumps behind a cloud, leaving the castle entrance unguarded.",
      "puzzle": {
        "type": "choice",
        "prompt": "Only one thing frightens the monster, and exactly one animal is lying.",
        "question": "What frightens the monster?",
        "speakerClues": [
          {"icon": "🐱", "label": "Cat", "quote": "The monster is afraid of chickens."},
          {"icon": "🐸", "label": "Frog", "quote": "The monster is afraid of mice."},
          {"icon": "🦉", "label": "Owl", "quote": "The monster is not afraid of mice."}
        ],
        "options": [
          "Mouse",
          "Chicken",
          "Bee"
        ],
        "answers": [
          "Chicken"
        ],
        "choiceCards": [
          {
            "value": "Mouse",
            "icon": "🐭",
            "label": "Mouse"
          },
          {
            "value": "Chicken",
            "icon": "🐔",
            "label": "Chicken"
          },
          {
            "value": "Bee",
            "icon": "🐝",
            "label": "Bee"
          }
        ],
        "compactChoices": true,
        "selectionFeedback": true
      },
      "hints": [
        "Try imagining each possible answer.",
        "For each possibility, count how many animals would be lying."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "suspicious-duck",
      "title": "The Suspicious Duck",
      "story": "Inside the castle sits a duck wearing the stolen crown. All the guards bow to him. “Your Majesty!”\n\nThe detective giraffe spots four mysterious boxes. One contains the duck's secret orders.",
      "after": "You discover the duck's secret: the giant marshmallow obeys whoever wears the royal crown!",
      "puzzle": {
        "type": "choice",
        "prompt": "Which box contains the secret orders?",
        "factClues": [
          "The box has a star and a heart.",
          "Its fruit is not yellow."
        ],
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "answers": [
          "C"
        ],
        "choiceCards": [
          {
            "value": "A",
            "icon": "📦",
            "label": "Box A",
            "quote": "🍓 ⭐ 🔵"
          },
          {
            "value": "B",
            "icon": "📦",
            "label": "Box B",
            "quote": "🍋 💗 ⭐"
          },
          {
            "value": "C",
            "icon": "📦",
            "label": "Box C",
            "quote": "🍇 ⭐ 💗"
          },
          {
            "value": "D",
            "icon": "📦",
            "label": "Box D",
            "quote": "🍊 🔶 💗"
          }
        ],
        "selectionFeedback": true,
        "choiceColumns": 2
      },
      "hints": [
        "Find all boxes with both of the required shapes.",
        "Use the fruit clue to narrow down your choices."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "ducks-plan",
      "title": "The Duck's Brilliant Plan",
      "story": "The duck has trapped the real king behind a magical gate. “I'm the king now!” he declares.\n\nYou must turn off all three magical lights to open the gate.",
      "after": "The magical gate opens, and the real king escapes.",
      "puzzle": {
        "type": "linked-switches",
        "prompt": "Each switch changes two lights. Turn all three lights off.",
        "lightsLabel": "Magical lights",
        "initial": [
          true,
          false,
          true
        ],
        "target": [
          false,
          false,
          false
        ],
        "switches": [
          {
            "id": "A",
            "affects": [
              0,
              1
            ]
          },
          {
            "id": "B",
            "affects": [
              1,
              2
            ]
          }
        ]
      },
      "hints": [
        "Watch which lights change when you tap each switch.",
        "A light that changes twice returns to its original state."
      ],
      "generator": {
        "fixed": true
      }
    }
  ]
};
if(typeof module!=='undefined')module.exports=adventure;else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
