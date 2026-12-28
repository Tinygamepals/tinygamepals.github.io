(function(root){'use strict';
const adventure={
  "id": 50,
  "version": 1,
  "ownerUid": "fw7wz7YnItTaK7m2myncuoMX3tm2",
  "submissionRef": "idea-7dd404870d9657497b88271e",
  "storySequence": true,
  "title": "The Funniest Day",
  "subtitle": "Can you fix the Mirror of Nonsense?",
  "icon": "🐌",
  "color": "#e4ae58",
  "rating": "Explorer",
  "guide": "The World's Fastest Snail",
  "attribution": "Inspired by an original adventure idea by Bella 🤗🤗🤗.",
  "ending": "Everything was normal again. Except the snail, who still believed he was the fastest animal in the world. He challenged a rock to a race.\n\nThree hours later… “NEW WORLD RECORD!” shouted the snail, inching past the rock.",
  "endingEmphasis": "NEW WORLD RECORD!",
  "scenes": [
    {
      "id": "silly-morning",
      "title": "A Very Silly Morning",
      "story": "One morning, a giant was eating rocks, people were eating magical flames like candy, and dogs were taking their owners for walks! Nobody thought anything was strange.\n\nBella noticed a mirror in the town square. Everything in its reflection looked normal.",
      "after": "The reflection showed a sign for the sock shop. Perhaps someone there knew what was happening!",
      "puzzle": {
        "type": "choice",
        "prompt": "Which reflection shows the same scene, but turns the rock into a sandwich?",
        "mirrorScene": [
          "🐕",
          "🧍",
          "🪨"
        ],
        "options": [
          "🧍 🐕 🥪",
          "🥪 🧍 🐕",
          "🥪 🐕 🧍"
        ],
        "answers": [
          "🥪 🧍 🐕"
        ]
      },
      "hints": [
        "Look at the objects closest to the mirror.",
        "The order of the objects changes in a reflection."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "fastest-snail",
      "title": "The World's Fastest Snail",
      "story": "“Follow me!” said a snail. “I'm the fastest animal in the world!” He zipped forward two whole inches.\n\nAt the sock shop, they found a locked door. Three mysterious symbols were hidden nearby.",
      "after": "The door clicked open. Inside, the shopkeeper was moving backward!",
      "puzzle": {
        "type": "escape-hidden-reveal",
        "prompt": "Which three symbols are hidden?",
        "instructionText": "Some objects can be moved. Try looking around!",
        "mirrorStart": {
          "x": 148,
          "y": 123
        },
        "objects": [
          {
            "id": "plant",
            "icon": "🪴",
            "label": "Plant",
            "x": 48,
            "y": 163,
            "symbol": "heart"
          },
          {
            "id": "clock",
            "icon": "🕰️",
            "label": "Clock",
            "x": 167,
            "y": 47,
            "symbol": "star"
          },
          {
            "id": "box",
            "icon": "📦",
            "label": "Box",
            "x": 252,
            "y": 173,
            "symbol": "diamond"
          },
          {
            "id": "snail",
            "icon": "🐌",
            "label": "Snail",
            "x": 184,
            "y": 171
          }
        ],
        "symbolChoices": [
          {
            "id": "moon",
            "icon": "☾",
            "label": "Moon",
            "color": "#9970CD"
          },
          {
            "id": "star",
            "icon": "★",
            "label": "Star",
            "color": "#D6A32C"
          },
          {
            "id": "triangle",
            "icon": "▲",
            "label": "Triangle",
            "color": "#389E68"
          },
          {
            "id": "diamond",
            "icon": "◆",
            "label": "Diamond",
            "color": "#4281C8"
          },
          {
            "id": "heart",
            "icon": "♥",
            "label": "Heart",
            "color": "#DF5683"
          },
          {
            "id": "clover",
            "icon": "☘",
            "label": "Clover",
            "color": "#389E68"
          }
        ]
      },
      "hints": [
        "Which object shows a reflection? Try dragging it around.",
        "Explore the plant, clock and box. Remember each symbol you see."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "backward-socks",
      "title": "The Backward Socks",
      "story": "“Help!” cried the shopkeeper. “These socks make me walk backward! I can't even get to the door.”\n\nHe had the key to the mirror's control panel, but first Bella needed to guide him out.",
      "after": "The shopkeeper handed Bella the key. “Thank you! Now I'm going to take these socks off!”",
      "puzzle": {
        "type": "maze",
        "movement": "backward",
        "orderedPath": true,
        "prompt": "Tap a direction. The socks move him one square backward.",
        "width": 4,
        "height": 3,
        "start": [
          0,
          2
        ],
        "end": [
          3,
          0
        ],
        "walls": [
          [
            2,
            0
          ],
          [
            1,
            1
          ],
          [
            2,
            1
          ]
        ],
        "actor": "🧦",
        "goalIcon": "🚪",
        "boardAria": "Sock shop floor map"
      },
      "hints": [
        "Think about the opposite direction of where you want to go.",
        "Try facing left if you want the socks to move right."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "mirror-nonsense",
      "title": "The Mirror of Nonsense",
      "story": "Back in the town square, Bella found that the Mirror of Nonsense was hanging upside down. The key opened its secret control panel, but the code could only be seen in the reflection.",
      "after": "The mirror turned the right way up. The dogs dropped their owners' leashes, and the giant's rocks turned into delicious sandwiches!",
      "puzzle": {
        "type": "escape-digital",
        "orientation": "mirror",
        "showMirrorSide": true,
        "prompt": "What is the real code?",
        "answer": "825"
      },
      "hints": [
        "Imagine the whole display reflected across the vertical mirror.",
        "Consider both the shape of each digit and the order of the digits."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "sandwich-towers",
      "title": "The Giant's Sandwich Towers",
      "story": "The giant was delighted that lunch no longer tasted like rocks! He invited three dogs to a picnic.\n\nBut the dogs insisted that their sandwich towers must be exactly the same height.",
      "after": "Three perfect sandwich towers! The dogs happily munched their lunch.",
      "puzzle": {
        "type": "choice",
        "prompt": "Use all the sandwiches to build three equal towers. How many sandwiches should each tower have?",
        "sharingTowers": {
          "total": 12,
          "item": "🥪",
          "guests": [
            "🐶",
            "🐕",
            "🐩"
          ]
        },
        "options": [
          "3",
          "6",
          "2",
          "4"
        ],
        "answers": [
          "4"
        ]
      },
      "hints": [
        "Imagine sharing one sandwich with each dog in turn.",
        "Count how many complete rounds of three sandwiches you can make."
      ],
      "generator": {
        "fixed": true
      }
    }
  ]
};
if(typeof module!=='undefined')module.exports=adventure;else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
