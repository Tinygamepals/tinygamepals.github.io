(function(root){'use strict';
const adventure={
  "id": 24,
  "title": "The Upside-Down Palace",
  "subtitle": "Find the queen’s missing magic wand.",
  "icon": "🪸",
  "color": "#75609d",
  "rating": "Adventurer",
  "guide": "Coral the octopus",
  "ending": "Everything returns to normal. The queen sits down for dinner, and Tilly’s toy train rolls across the floor. “Where’s my soup?” asks Inspector Clack.\n\nDRIP. DRIP. DRIP. Everyone looks up. Clack’s hat is still floating on the ceiling — full of soup!",
  "scenes": [
    {
      "id": "sky-castle",
      "title": "A Bed on the Ceiling",
      "story": "The queen’s bed, furniture and breakfast are floating! “My magic wand is missing,” she cries. “It makes things float and leaves tiny silver stars.”\n\nCoral and Inspector Clack use a block model of the palace to find her bedroom from the front.",
      "puzzle": {
        "type": "reasoning",
        "roomID": "sky-castle"
      },
      "after": "The front picture leads them to the queen’s bedroom. Clack ducks under a floating bed. “Breakfast in bed has gone too far!”\n\nTiny silver stars sparkle beside small wheel tracks.",
      "instruction": "Photograph the block model from the front. Tap every square where a block would appear.",
      "widgetCopy": {
        "planHeading": "Block model · numbers show block heights",
        "photoHeading": "Your picture from the front"
      },
      "generator": {
        "base": {
          "kind": "",
          "namespace": "24:0",
          "guide": "Coral the octopus",
          "instructionSequence": true
        },
        "solo": {},
        "variation": null,
        "arithmetic": {
          "kind": "math",
          "candy": false,
          "namespace": "24:sky-castle",
          "guide": "Coral the octopus"
        }
      },
      "hints": [
        "Look along the rows or columns from the named side.",
        "Only the tallest stack along each line determines the silhouette."
      ],
      "stateVersion": 2
    },
    {
      "id": "portrait-traces",
      "title": "The Trail of Silver Stars",
      "story": "The wand leaves silver stars. By the bed, Coral also spots tiny wheel tracks.\n\n“Follow both clues,” says Clack. “My footprints are much less tidy!”",
      "puzzle": {
        "type": "choice",
        "fixed": true,
        "prompt": "Which trail has both the silver stars and the small wheel tracks?",
        "options": [
          "The shell archway",
          "The dressing room",
          "The snack room"
        ],
        "answers": [
          "The shell archway"
        ],
        "clueTable": {
          "caption": "Trails outside the bedroom",
          "headers": [
            "Trail",
            "Silver stars?",
            "Tracks"
          ],
          "rows": [
            [
              "The shell archway",
              "Yes",
              "Small wheel tracks"
            ],
            [
              "The dressing room",
              "Yes",
              "Slipper prints"
            ],
            [
              "The snack room",
              "No",
              "Small wheel tracks"
            ]
          ]
        }
      },
      "after": "The stars and wheel tracks lead to a shell-shaped archway.\n\nA secret door blocks the way. Beside it, Coral finds a star chart.",
      "hints": [
        "Compare the trails with one clue at a time.",
        "The same trail must match both clues."
      ],
      "generator": {
        "base": {
          "kind": "",
          "namespace": "24:1",
          "guide": "Coral the octopus",
          "instructionSequence": true
        },
        "solo": {},
        "variation": null,
        "arithmetic": {
          "kind": "math",
          "candy": false,
          "namespace": "24:portrait-traces",
          "guide": "Coral the octopus"
        }
      }
    },
    {
      "id": "star-chart",
      "title": "The Secret Message",
      "story": "The secret door has three word-buttons: SKY, SEA and SUN.\n\n“Someone has hidden the playroom behind a puzzle!” whispers Clack.",
      "puzzle": {
        "type": "reasoning",
        "roomID": "star-chart"
      },
      "after": "The SEA door opens. Inside, Tilly the turtle hides a toy train behind her shell. “I borrowed the wand to make my train fly,” she says. “Oops. I made the whole palace float!”\n\nShe points to a high shelf. “The wand landed up there!”",
      "instruction": "Use the star chart and coordinates to decode the secret playroom’s door word.",
      "generator": {
        "base": {
          "kind": "",
          "namespace": "24:2",
          "guide": "Coral the octopus",
          "instructionSequence": true
        },
        "solo": {},
        "variation": null,
        "arithmetic": {
          "kind": "math",
          "candy": false,
          "namespace": "24:star-chart",
          "guide": "Coral the octopus"
        }
      }
    },
    {
      "id": "temple-blocks",
      "title": "The Wand on the Shelf",
      "story": "Tilly cannot reach the high shelf. She finds a model of toy-block steps. Coral needs a picture from the left to find the safe staircase.",
      "puzzle": {
        "type": "reasoning",
        "roomID": "temple-blocks"
      },
      "after": "Tilly climbs the toy steps and reaches the wand. “Next time, I’ll ask first,” she says. “Especially before flying the breakfast,” says Clack.",
      "instruction": "Photograph the block model from the left. Tap every square where a block would appear.",
      "widgetCopy": {
        "planHeading": "Block model · numbers show block heights",
        "photoHeading": "Your picture from the left"
      },
      "hints": [
        "Look along the rows or columns from the named side.",
        "Only the tallest stack along each line determines the silhouette."
      ],
      "generator": {
        "base": {
          "kind": "",
          "namespace": "24:3",
          "guide": "Coral the octopus",
          "instructionSequence": true
        },
        "solo": {},
        "variation": null,
        "arithmetic": {
          "kind": "math",
          "candy": false,
          "namespace": "24:temple-blocks",
          "guide": "Coral the octopus"
        }
      },
      "stateVersion": 2
    },
    {
      "id": "palace-safety-order",
    "interaction": {"family": "sequence", "instruction": "Tap the cards in a safe order.", "question": ""},
      "title": "Back to the Floor!",
      "story": "“My wand can bring things down gently, one group at a time,” says the queen.\n\n“Let’s give everything a safe place to land.”",
      "puzzle": {
        "type": "sequence",
        "fixed": true,
        "prompt": "Tap the cards in a safe order to bring dinner back down.",
        "optionLabels": {
          "Anchor": "Lower the table",
          "Lock": "Sit down for dinner",
          "Lower": "Lower the food",
          "Switch": "Lower the plates"
        },
        "options": [
          "Anchor",
          "Lock",
          "Lower",
          "Switch"
        ],
        "answer": [
          "Anchor",
          "Switch",
          "Lower",
          "Lock"
        ],
        "factClues": [
          "The plates must land on the table.",
          "The food must land on the plates.",
          "Sit down only after the food has landed."
        ],
        "question": "What is the correct order?"
      },
      "after": "Everything returns to normal. The queen sits down for dinner, and Tilly’s toy train rolls across the floor. “Where’s my soup?” asks Inspector Clack.\n\nDRIP. DRIP. DRIP. Everyone looks up. Clack’s hat is still floating on the ceiling — full of soup!",
      "hints": [
        "Look for something that needs a safe place to land.",
        "Think about what must already be in place before someone can sit down to eat."
      ],
      "generator": {
        "base": {
          "kind": "",
          "namespace": "24:4",
          "guide": "Coral the octopus",
          "instructionSequence": true
        },
        "solo": {},
        "variation": null,
        "arithmetic": {
          "kind": "math",
          "candy": false,
          "namespace": "24:palace-safety-order",
          "guide": "Coral the octopus"
        }
      }
    }
  ]
};
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
