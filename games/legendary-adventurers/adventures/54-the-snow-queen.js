(function(root){'use strict';
const adventure={
  "id": 54,
  "version": 1,
  "ownerUid": "gh7vSQjO5VbbchUmReZiN1A0kO42",
  "submissionRef": "idea-13f64d191feeb98bcdc058e0",
  "storySequence": true,
  "title": "The Snow Queen",
  "subtitle": "Uncover the mystery of the disappearing faces!",
  "icon": "❄️",
  "color": "#91bddd",
  "rating": "Legendary 🔥🔥",
  "guide": "The Snow Queen",
  "attribution": "Inspired by an original adventure idea by Shirley 🦒🦒🦒🦒🦒🦒🦒🦒.",
  "ending": "The magician’s cloak falls to the ground. Three tiny snowmen tumble out! They were standing on each other’s shoulders, pretending to be a powerful magician. Their magic accidentally started borrowing everybody’s faces. The Snow Queen reverses the spell.\n\n“I FEAR NOTHING!” declares the heroic snowman. One tiny snowman sneezes a snowball. “AAAAAH!” The hero jumps behind the queen and knocks off her nose.\n\nThe queen picks up a potato and sticks it on her face. “Much better!”",
  "endingEmphasis": "“Much better!”",
  "scenes": [
    {
      "id": "snow-queen-letter",
      "title": "The Snowflake's Secret",
      "story": "One day, a boy and a girl meet a queen made entirely of snow. A snowflake lands on her hand and unfolds into a secret letter!\n\n“At sunset, nobody will look like themselves! Meet me at the...”",
      "after": "“The gate! Follow me!” says the talking snowflake.",
      "puzzle": {
        "type": "code",
        "prompt": "Where does the secret letter want you to go?",
        "symbolCipher": {
          "words": [
            [
              "SNOW",
              [
                "🧤",
                "🕯️",
                "🌙",
                "👑"
              ]
            ],
            [
              "GOAT",
              [
                "❄️",
                "🌙",
                "⭐",
                "🔔"
              ]
            ],
            [
              "TREE",
              [
                "🔔",
                "🔑",
                "💎",
                "💎"
              ]
            ]
          ],
          "message": [
            "❄️",
            "⭐",
            "🔔",
            "💎"
          ]
        },
        "answer": "GATE",
        "fixed": true
      },
      "hints": [
        "Each symbol stands for a letter.",
        "Find the four matching symbols in the three words."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "snow-queen-noses",
      "title": "That's MY Nose!",
      "story": "At the gate, four snowmen are arguing over whose nose is real!",
      "after": "The red-hatted snowman remembers a masked magician dropping carrot crumbs. “I'll help you find him! I'm a hero! Unless... there are snowballs.”",
      "puzzle": {
        "type": "small-assignment",
        "prompt": "Give each snowman his original nose.",
        "spaces": [
          "Red Hat",
          "Blue Hat",
          "Green Hat",
          "Purple Hat"
        ],
        "pieces": [
          {
            "id": "carrot",
            "label": "Carrot",
            "icon": "🥕"
          },
          {
            "id": "potato",
            "label": "Potato",
            "icon": "🥔"
          },
          {
            "id": "banana",
            "label": "Banana",
            "icon": "🍌"
          },
          {
            "id": "cucumber",
            "label": "Cucumber",
            "icon": "🥒"
          }
        ],
        "answer": [
          "potato",
          "banana",
          "carrot",
          "cucumber"
        ],
        "layout": "slots",
        "spaceLayout": "row",
        "compactAssignment": true,
        "spaceGraphic": "snowman",
        "spaceColors": [
          "#d95757",
          "#4193d7",
          "#43a56e",
          "#9162b8"
        ],
        "pieceLabels": true,
        "plainFacts": true,
        "factClues": [
          "🥔 Potato is immediately to the left of 🍌 Banana.",
          "🥕 Carrot is somewhere to the left of 🥒 Cucumber.",
          "🔵 Blue Hat has either 🥕 Carrot or 🍌 Banana."
        ],
        "interaction": {
          "family": "placement",
          "instruction": "Choose a nose, then tap a snowman."
        },
        "fixed": true
      },
      "hints": [
        "Try the two possible noses for the blue hat.",
        "The potato and banana must be next to each other."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "snow-queen-globe",
      "title": "The Watching Snow Globe",
      "story": "The Snow Queen shakes a magical snow globe. Inside, a sculpture appears in two shadows, but four of its towers have vanished!",
      "after": "The snowman sneezes into the globe. A secret entrance to the royal gallery appears!",
      "puzzle": {
        "type": "reasoning",
        "roomID": "snow-queen-globe"
      },
      "hints": [
        "Look at the tallest stack in each column from the front.",
        "The right view shows the tallest stack in each row, in reverse order."
      ],
      "generator": {
        "fixed": true
      },
      "instruction": ""
    },
    {
      "id": "snow-queen-portrait",
      "title": "The Snowman in the Portrait",
      "story": "A royal portrait keeps changing whenever nobody is looking. Suddenly, the snowman in the painting shrinks into a tiny snowflake!\n\n“Oh dear! Help me become a snowman again!”",
      "after": "The restored snowman points behind the portrait, where a shattered ice message is hidden.",
      "puzzle": {
        "type": "code",
        "prompt": "Merge two matching shapes to make the next shape.",
        "snowMerge": {
          "columns": 4,
          "rows": 3,
          "stages": 5,
          "questions": [
            "How many size-1 snowflakes are needed to make one snowman?",
            "How many merges are needed to turn all those snowflakes into one snowman?"
          ]
        },
        "answer": "16,15",
        "fixed": true
      },
      "hints": [
        "Two matching shapes make the next shape. Work backward from the snowman.",
        "Every merge decreases the number of separate shapes by one."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "snow-queen-crystals",
      "title": "The Shattered Ice Message",
      "story": "Behind the portrait lie six magical ice crystals. “Each crystal carries a little magic,” says the queen. “Connect as many as possible to open the door!”",
      "after": "The crystals glow, and a hidden door opens into the magician’s workshop.",
      "puzzle": {
        "type": "reasoning",
        "roomID": "snow-queen-crystals"
      },
      "hints": [
        "Start with a crystal that has a 4 at one end.",
        "The shortest route is not the goal. Try using more crystals."
      ],
      "generator": {
        "fixed": true
      },
      "widgetCopy": {
        "rotateLabel": "Rotate",
        "connectLabel": "Connect",
        "startLabel": "Start",
        "endLabel": "Goal"
      }
    },
    {
      "id": "snow-queen-gloves",
      "title": "The Magician's Magical Gloves",
      "story": "In the workshop, the children find two magical gloves and a snowball. The talking snowflake whispers, “Each glove transforms whatever it touches!”",
      "after": "The snowball becomes a snowman, who points to four mysterious cloaks.",
      "puzzle": {
        "type": "sequence",
        "prompt": "Turn the snowball into a snowman using exactly four transformations.",
        "options": [
          "blue",
          "purple"
        ],
        "answer": [
          "blue",
          "purple",
          "blue",
          "purple"
        ],
        "gloveTransforms": {
          "start": "⚪",
          "end": "⛄",
          "steps": 4,
          "rows": [
            [
              "⚪",
              "🐉",
              "🐧"
            ],
            [
              "🐇",
              "🐧",
              "⛄"
            ],
            [
              "🐧",
              "🐇",
              "🐉"
            ],
            [
              "🐉",
              "⚪",
              "🐧"
            ],
            [
              "⛄",
              "🐇",
              "⚪"
            ]
          ]
        },
        "fixed": true
      },
      "hints": [
        "Follow one row at a time, starting with the snowball.",
        "Work backward from the snowman. Which creature becomes a snowman?"
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "snow-queen-cloaks",
      "title": "The Magician's Final Disguise",
      "story": "Four magical cloaks begin to talk. One is hiding the magician, and exactly one cloak is telling the truth.",
      "after": "The green cloak begins to wobble. Something very strange is hiding inside!",
      "puzzle": {
        "type": "choice",
        "prompt": "Which cloak is hiding the magician?",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "answers": [
          "C"
        ],
        "cloakMystery": {
          "cards": [
            {
              "color": "#4f83c7",
              "quote": "I'm empty!",
              "crumbs": false,
              "not": 0
            },
            {
              "color": "#9060bd",
              "quote": "The magician is in D.",
              "crumbs": true,
              "is": 3
            },
            {
              "color": "#55a878",
              "quote": "The magician is in B.",
              "crumbs": true,
              "is": 1
            },
            {
              "color": "#e49a45",
              "quote": "The magician is in A.",
              "crumbs": false,
              "is": 0
            }
          ],
          "extraClue": "Suddenly, the snowman remembers something. “Wait! The magician dropped carrot crumbs!”"
        },
        "fixed": true
      },
      "hints": [
        "Pretend the magician is in each cloak. Count how many statements are true.",
        "Which of the possible cloaks also has carrot crumbs?"
      ],
      "generator": {
        "fixed": true
      }
    }
  ]
};
if(typeof module!=='undefined')module.exports=adventure;else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
