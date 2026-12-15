(function(root){'use strict';
const adventure={
  "id": 38,
  "title": "The Naughty Baby Dragons",
  "subtitle": "Catch the mischievous hatchlings before bedtime.",
  "icon": "🍼",
  "color": "#477c9d",
  "rating": "Expert 🔥",
  "guide": "Professor Pickles",
  "ending": "“Perfectly quiet!” whispers Professor Pickles. Then the feather lands on his nose again. “ACHOO!” All five dragons puff out little rings of glitter.\n\nPickles looks for his glasses. They’re on top of his hat. He’s been looking through two holes in a blanket!",
  "scenes": [
    {
      "id": "dragon-hiding-clues",
      "title": "Pipkin’s Secret Hideout",
      "story": "Professor Pickles looks after five mischievous baby dragons. Pipkin hides behind a wall of toy blocks. Repair the damaged stack to match his blueprint.",
      "puzzle": {
        "type": "reasoning",
        "roomID": "pipkin-hideout"
      },
      "after": "Pipkin pops out, yawns and sneezes a little puff of glitter.\n\nMeanwhile, the other dragons have rolled all their magical warming eggs out of their beds! The eggs cracked when they hit the floor, so Pickles needs replacements.",
      "generator": {
        "fixed": true
      },
      "hints": [
        "Turn both models and compare the marked stack.",
        "Count each stack, including cubes hidden behind others."
      ],
      "stateVersion": 3,
      "widgetCopy": {
        "repairHeading": "1. Repair the ★ stack",
        "repairInstruction": "Turn the models and compare the ★ stack. Add or remove cubes to match the blueprint.",
        "targetLabel": "Blueprint",
        "currentLabel": "Your block wall",
        "countInstruction": "How many cubes are in your finished wall? Remember to count hidden cubes too."
      }
    },
    {
      "id": "dragon-trade",
      "title": "The Warm Egg Shop",
      "story": "The baby dragons need magical warm eggs to keep their beds cozy. These are warming stones shaped like eggs, not living dragon eggs.\n\nProfessor Pickles visits a magical shop with 17 sparks in his pocket.",
      "after": "Pickles brings the eggs home. There is even one spare!\n\nUnfortunately, Ember thinks the spare egg is a ball and starts rolling it around the nursery.",
      "puzzle": {
        "type": "reasoning",
        "roomID": "dragon-trade"
      },
      "generator": {
        "fixed": true
      },
      "instruction": "Trade sparks for moons, then moons for magical warm eggs. Get as many warm eggs as possible. Unused supplies are allowed.",
      "widgetCopy": {
        "resourceNames": {
          "spark": "sparks",
          "moon": "moons",
          "egg": "warm eggs"
        },
        "eggName": "warm egg"
      }
    },
    {
      "id": "dragon-scale",
      "title": "The Feather Shield",
      "story": "The baby dragons are throwing their toys everywhere!\n\nPickles needs to open a magical shield above the nursery. To activate it, the scales must balance.",
      "after": "The shield opens just in time to catch the rolling egg. A loose feather lands on Pickles’ nose. “ACHOO!” The dragons laugh and race into the bathroom.",
      "puzzle": {
        "type": "reasoning",
        "roomID": "dragon-scale"
      },
      "generator": {
        "fixed": true
      },
      "instruction": "Use the balance rules to work out how many feathers balance two suns and one moon."
    },
    {
      "id": "dragon-trade-followup-1",
      "title": "The Magical Bubble Bath",
      "story": "The baby dragons love bubble baths. But the magical bubble maker only works when water arrives from all three tanks at the same time.",
      "puzzle": {
        "type": "water-sync",
        "fixed": true,
        "prompt": "Water travels one marked section every beat. Choose when to open each tank so that all three streams arrive together.",
        "pipes": [
          {
            "id": "A",
            "path": [
              [
                0,
                3
              ],
              [
                1,
                3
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
                2,
                5
              ],
              [
                3,
                5
              ],
              [
                3,
                6
              ],
              [
                4,
                6
              ],
              [
                5,
                6
              ]
            ]
          },
          {
            "id": "B",
            "path": [
              [
                5,
                1
              ],
              [
                5,
                2
              ],
              [
                5,
                3
              ],
              [
                5,
                4
              ],
              [
                5,
                5
              ],
              [
                5,
                6
              ]
            ]
          },
          {
            "id": "C",
            "path": [
              [
                8,
                6
              ],
              [
                7,
                6
              ],
              [
                6,
                6
              ],
              [
                5,
                6
              ]
            ]
          }
        ],
        "releaseRange": [
          1,
          6
        ],
        "activityHints": [
          "Count how many sections the water must travel through in each pipe.",
          "Which tank needs to release its water first?",
          "Water in a shorter pipe must start later if it is to arrive at the same time."
        ],
        "engineLabel": "Bubble maker",
        "engineIcon": "🫧"
      },
      "after": "The magical bubble maker hums into life.\n\n“Bubbles ready!” says Pickles. “Now we need exactly four litres of bath water.”",
      "generator": {
        "fixed": true
      },
      "stateVersion": 2
    },
    {
      "id": "dragon-bath-jugs",
      "title": "The Perfect Bath",
      "story": "The bubble maker is ready, and the twin dragons need two baths of exactly 4 liters each. Container C is a small helper jug.\n\n“Not a teaspoon more!” says Pickles, standing well back from the dragons.",
      "puzzle": {
        "type": "jug",
        "fixed": true,
        "capacities": [
          7,
          5,
          3
        ],
        "initial": [
          0,
          0,
          0
        ],
        "operations": [
          "fill",
          "empty",
          "pour"
        ],
        "goal": {
          "amounts": [
            4,
            4,
            0
          ]
        },
        "prompt": "Container A holds 7 liters, B holds 5 liters, and C holds 3 liters. Get exactly 4 liters in A and 4 liters in B, with C empty. You may fill, empty or pour between containers. Pour until the source is empty or the destination is full.",
        "activityHints": [
          "Start by collecting eight liters using two of the jugs.",
          "Try using the 7-liter jug to leave one liter behind in the 5-liter jug."
        ]
      },
      "after": "Both baths are perfect! The machine produces hundreds of bubbles. One dragon disappears inside an enormous bubble and floats toward the ceiling. “Bath time is over!” cries Pickles.",
      "generator": {
        "fixed": true
      },
      "stateVersion": 2
    },
    {
      "id": "dragon-trade-followup-2",
      "title": "The Magical Blanket Cupboard",
      "story": "Five sleepy dragons want their blankets, but the magical cupboard won't open! One dragon is already snoring in a laundry basket.",
      "puzzle": {
        "type": "linked-switches",
        "fixed": true,
        "prompt": "Turn on all five lights. Each switch flips the lights connected to it.",
        "initial": [
          true,
          false,
          true,
          false,
          true
        ],
        "target": [
          true,
          true,
          true,
          true,
          true
        ],
        "switches": [
          {
            "id": "A",
            "affects": [
              0,
              1,
              2
            ]
          },
          {
            "id": "B",
            "affects": [
              1,
              2,
              3
            ]
          },
          {
            "id": "C",
            "affects": [
              2,
              3,
              4
            ]
          },
          {
            "id": "D",
            "affects": [
              0,
              4
            ]
          }
        ],
        "activityHints": [
          "Compare the lights that are shared by two switches.",
          "Try tracking which lights flip twice.",
          "Check that all five lights are on."
        ],
        "closedText": "🗄️ The blanket cupboard is closed.",
        "openText": "🧺 The blanket cupboard is open!"
      },
      "after": "The cupboard bursts open, and five colorful blankets fall directly onto Professor Pickles’ head.\n\n“Where did everybody go?” he asks from underneath the blankets.",
      "generator": {
        "fixed": true
      },
      "stateVersion": 2
    },
    {
      "id": "dragon-bedrooms",
    "interaction": {"family": "placement", "instruction": "Match each dragon with its correct bed.", "question": ""},
      "title": "Five Sleepy Dragons",
      "story": "Each dragon wants a particular bed. Help Professor Pickles put everyone in the right place.",
      "puzzle": {
        "type": "small-assignment",
        "fixed": true,
        "activityVersion": 1,
        "layout": "slots",
        "spaceLayout": "row",
        "paletteHeading": "Baby dragons",
        "paletteLabel": "Choose a baby dragon",
        "spacesHeading": "Beds, left to right",
        "spaces": [
          "Red",
          "Blue",
          "Green",
          "Yellow",
          "Purple"
        ],
        "spaceColors": [
          "#e9aaa4",
          "#9fc8ef",
          "#a8d6b3",
          "#f5dc91",
          "#c8afe9"
        ],
        "spaceIcon": "🛏️",
        "pieces": [
          {
            "id": "pipkin",
            "label": "Pipkin",
            "icon": "dragon",
            "color": "#58b4a4",
            "feature": "star"
          },
          {
            "id": "ember",
            "label": "Ember",
            "icon": "dragon",
            "color": "#e6a061",
            "feature": "flame"
          },
          {
            "id": "dot",
            "label": "Dot",
            "icon": "dragon",
            "color": "#b29cda",
            "feature": "dots"
          },
          {
            "id": "noodle",
            "label": "Noodle",
            "icon": "dragon",
            "color": "#a1bc62",
            "feature": "stripes"
          },
          {
            "id": "flick",
            "label": "Flick",
            "icon": "dragon",
            "color": "#78aedd",
            "feature": "wings"
          }
        ],
        "factClues": [
          "Pipkin sleeps in the bed farthest to the left.",
          "Dot sleeps in the green bed.",
          "Ember sleeps immediately to the left of Dot.",
          "Noodle does not like the purple bed."
        ],
        "answer": [
          "pipkin",
          "ember",
          "dot",
          "noodle",
          "flick"
        ],
        "activityHints": [
          "Start with the clues that tell you an exact bed.",
          "Which two dragons need to sleep next to each other?",
          "Look at the two remaining beds and Noodle’s preference."
        ],
        "placementTarget": "a bed"
      },
      "after": "All five baby dragons finally fall asleep.",
      "generator": {
        "fixed": true
      }
    }
  ],
  "storySequence": true
};
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
