(function(root){'use strict';
const adventure={
  "id": 53,
  "version": 1,
  "ownerUid": "gh7vSQjO5VbbchUmReZiN1A0kO42",
  "submissionRef": "idea-161056dc467eb0e6c067b34b",
  "storySequence": true,
  "title": "The Grey and Sad Rainbow",
  "subtitle": "Discover the secret of the Great Rainbow Competition!",
  "icon": "🌈",
  "color": "#b7cde7",
  "rating": "Explorer",
  "guide": "The Giraffe with Rainbow Glasses",
  "attribution": "Inspired by an original adventure idea by Shirley 🦒🦒🦒🦒🦒🦒🦒🦒.",
  "ending": "The strange creations transform into an enormous sunshine machine!\n\nThe mysterious contestant removes its disguise. It is the grumpy little cloud, who secretly entered the competition to cheer up its friend.\n\nSunshine pours through the clouds, and the grey rainbow bursts into seven brilliant colors.\n\nThe sheep gets so excited that it sneezes all its wool off.\n\nThe frog quickly grabs his paintbrush and paints the naked sheep in rainbow colors instead!",
  "endingEmphasis": "The frog quickly grabs his paintbrush and paints the naked sheep in rainbow colors instead!",
  "scenes": [
    {
      "id": "laughing-cloud",
      "title": "The Laughing Cloud",
      "story": "It was Rainbow Day, but the rainbow had turned grey. It was sad because it spent more time in the rain than in the sunshine.\n\nSuddenly, a cloud burst out laughing and changed into a strange shape!",
      "after": "The cloud announces the Great Rainbow Competition!",
      "puzzle": {
        "type": "choice",
        "prompt": "Which block sculpture has the same shape as the cloud?",
        "blockMatch": {
          "target": [
            [
              2,
              1
            ],
            [
              1,
              0
            ]
          ],
          "models": [
            [
              [
                2,
                1
              ],
              [
                0,
                1
              ]
            ],
            [
              [
                1,
                2
              ],
              [
                0,
                1
              ]
            ],
            [
              [
                1,
                2,
                1
              ]
            ]
          ]
        },
        "options": [
          "A",
          "B",
          "C"
        ],
        "answers": [
          "B"
        ],
        "selectionFeedback": true,
        "fixed": true
      },
      "hints": [
        "Imagine turning the cloud around.",
        "Look at where the tallest stack is."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "wool-cannon",
      "title": "The Sheep's Wool Cannon",
      "story": "A color-changing sheep enters the competition. Suddenly, it sneezes so hard that its colorful curls shoot across the field!",
      "after": "The sheep puts its colorful curls back on — upside down!",
      "puzzle": {
        "type": "choice",
        "prompt": "Turn the bouncing pads to guide the flying wool into the basket.",
        "woolCannon": {
          "width": 4,
          "height": 4,
          "start": [
            0,
            0
          ],
          "goal": [
            3,
            3
          ],
          "pads": [
            [
              1,
              0
            ],
            [
              1,
              3
            ]
          ],
          "initial": [
            0,
            0
          ]
        },
        "options": [
          "00",
          "01",
          "10",
          "11"
        ],
        "answers": [
          "11"
        ],
        "fixed": true
      },
      "hints": [
        "The wool changes direction when it hits a pad.",
        "Follow the path from the sheep to the basket."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "xray-glasses",
      "title": "The Giraffe's X-Ray Glasses",
      "story": "A giraffe wearing enormous rainbow glasses spots a mysterious contestant building something very strange.\n\nThe contestant asks her to find a special magical block.",
      "after": "The giraffe accidentally looks at the sheep through her glasses. “Why are you wearing invisible socks?”",
      "puzzle": {
        "type": "choice",
        "prompt": "Find the striped blue block with a hidden star.",
        "xrayBlocks": {
          "cards": [
            {
              "color": "#80addd",
              "stripe": false,
              "symbol": "⭐"
            },
            {
              "color": "#efbba1",
              "stripe": true,
              "symbol": "⭐"
            },
            {
              "color": "#80addd",
              "stripe": true,
              "symbol": "🎀"
            },
            {
              "color": "#b19ad6",
              "stripe": false,
              "symbol": "🧦"
            },
            {
              "color": "#80addd",
              "stripe": true,
              "symbol": "⭐"
            },
            {
              "color": "#efbba1",
              "stripe": false,
              "symbol": "🥸"
            }
          ],
          "target": {
            "color": "#80addd",
            "stripe": true,
            "symbol": "⭐"
          }
        },
        "options": [
          "A",
          "B",
          "C",
          "D",
          "E",
          "F"
        ],
        "answers": [
          "E"
        ],
        "selectionFeedback": true,
        "fixed": true
      },
      "hints": [
        "Find the blue striped blocks first.",
        "Use the glasses to see what's inside them."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "frog-painted",
      "title": "The Frog Who Painted Everything Wrong",
      "story": "A frog offers to paint the competition blocks. Unfortunately, he gets so confused that he paints the wrong side of everything!",
      "after": "The frog proudly holds up his masterpiece. Then he realizes he has painted his own feet!",
      "puzzle": {
        "type": "choice",
        "prompt": "Turn the cube so its colors match the original.",
        "turnCube": {
          "initial": [
            "blue",
            "green",
            "red",
            "orange",
            "yellow",
            "purple"
          ],
          "target": [
            "yellow",
            "blue",
            "red",
            "green",
            "orange",
            "purple"
          ],
          "colors": {
            "blue": "#719fd9",
            "green": "#7fbe9c",
            "red": "#df7777",
            "orange": "#f2a36d",
            "yellow": "#f4cf54",
            "purple": "#aa8ed5"
          }
        },
        "options": [
          "blue,green,red,orange,yellow,purple",
          "yellow,blue,red,green,orange,purple",
          "green,orange,red,yellow,blue,purple",
          "blue,red,yellow,orange,purple,green",
          "blue,purple,green,orange,red,yellow",
          "orange,yellow,red,blue,green,purple",
          "yellow,red,orange,green,purple,blue",
          "yellow,purple,blue,green,red,orange",
          "green,red,blue,yellow,purple,orange",
          "green,purple,orange,yellow,red,blue",
          "purple,blue,yellow,red,orange,green",
          "red,orange,yellow,purple,blue,green",
          "blue,yellow,purple,orange,green,red",
          "red,blue,green,purple,orange,yellow",
          "purple,orange,green,red,blue,yellow",
          "orange,red,green,blue,purple,yellow",
          "orange,purple,yellow,blue,red,green",
          "purple,yellow,orange,red,green,blue",
          "red,green,orange,purple,yellow,blue",
          "yellow,orange,purple,green,blue,red",
          "red,yellow,blue,purple,green,orange",
          "purple,green,blue,red,yellow,orange",
          "green,blue,purple,yellow,orange,red",
          "orange,green,purple,blue,yellow,red"
        ],
        "answers": [
          "yellow,blue,red,green,orange,purple"
        ],
        "fixed": true
      },
      "hints": [
        "Compare the top and front faces.",
        "Try bringing the blue face to the front."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "pillow-fight",
      "title": "The Great Cloud Pillow Fight",
      "story": "A group of clouds starts a huge pillow fight! One of the mysterious contestant's machine parts gets buried underneath the pillows.",
      "after": "Underneath the pillows is a mysterious golden gear!",
      "puzzle": {
        "type": "layer-lift",
        "kind": "pillows",
        "prompt": "Tap the symbols in the order you would lift the pillows, starting with the top pillow.",
        "objects": [
          {
            "id": "moon",
            "symbol": "🌙",
            "color": "#b9a1dc",
            "stroke": "#8d71bb",
            "rect": [
              85,
              72,
              150,
              105
            ],
            "turn": [
              -16,
              160,
              120
            ],
            "label": [
              105,
              152
            ],
            "points": [
              [
                74.675,
                94.532
              ],
              [
                218.864,
                53.187
              ],
              [
                247.806,
                154.119
              ],
              [
                103.617,
                195.465
              ]
            ]
          },
          {
            "id": "star",
            "symbol": "⭐",
            "color": "#edc96f",
            "stroke": "#c1a14f",
            "rect": [
              119,
              37,
              145,
              90
            ],
            "turn": [
              20,
              185,
              94
            ],
            "label": [
              225,
              72
            ],
            "points": [
              [
                142.475,
                17.864
              ],
              [
                278.731,
                67.457
              ],
              [
                247.949,
                152.029
              ],
              [
                111.694,
                102.437
              ]
            ]
          },
          {
            "id": "drop",
            "symbol": "💧",
            "color": "#9bc8e8",
            "stroke": "#6c9fc6",
            "rect": [
              31,
              63,
              125,
              91
            ],
            "turn": [
              -22,
              95,
              113
            ],
            "label": [
              55,
              105
            ],
            "points": [
              [
                16.93,
                90.616
              ],
              [
                132.828,
                43.79
              ],
              [
                166.917,
                128.164
              ],
              [
                51.019,
                174.989
              ]
            ]
          },
          {
            "id": "clover",
            "symbol": "🍀",
            "color": "#a4d5b5",
            "stroke": "#70ae8b",
            "rect": [
              136,
              123,
              143,
              84
            ],
            "turn": [
              9,
              200,
              166
            ],
            "label": [
              203,
              177
            ],
            "points": [
              [
                143.515,
                113.518
              ],
              [
                284.754,
                135.888
              ],
              [
                271.614,
                218.854
              ],
              [
                130.374,
                196.483
              ]
            ]
          }
        ],
        "symbolOrder": [
          "moon",
          "star",
          "drop",
          "clover"
        ],
        "answer": [
          "clover",
          "drop",
          "star",
          "moon"
        ],
        "fixed": true
      },
      "hints": [
        "Look at which pillow covers the edge of another.",
        "Work from the top of the pile downward."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "magical-stack",
      "title": "That Doesn't Look Like a Rainbow!",
      "story": "The competition is almost over. Everyone has built beautiful rainbows except the mysterious contestant, who is still stacking strange magical blocks!\n\n“What on earth are you building?” asks the giraffe.",
      "after": "The magical blocks begin to glow. Suddenly, all the mysterious contestant's creations start joining together!",
      "puzzle": {
        "type": "sequence",
        "prompt": "Stack the four magical blocks in the correct order.",
        "stackBlocks": {
          "pieces": [
            {
              "id": "star",
              "icon": "⭐",
              "label": "Star",
              "color": "#f5dfa4"
            },
            {
              "id": "gear",
              "icon": "⚙️",
              "label": "Gear",
              "color": "#c5ddcb"
            },
            {
              "id": "feather",
              "icon": "🪶",
              "label": "Feather",
              "color": "#deccec"
            },
            {
              "id": "raindrop",
              "icon": "💧",
              "label": "Raindrop",
              "color": "#bdd9f0"
            }
          ],
          "clues": [
            "The gear block goes at the bottom.",
            "The star block sits directly above the raindrop block.",
            "The feather block goes above the star block."
          ]
        },
        "options": [
          "star",
          "gear",
          "feather",
          "raindrop"
        ],
        "answer": [
          "gear",
          "raindrop",
          "star",
          "feather"
        ],
        "fixed": true
      },
      "hints": [
        "Start with the block that must be at the bottom.",
        "The star and raindrop must touch each other."
      ],
      "generator": {
        "fixed": true
      }
    }
  ]
};
if(typeof module!=='undefined')module.exports=adventure;else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
