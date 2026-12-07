(function(root){'use strict';const content=[
 {
  "id": 1,
  "version": 2,
  "title": "Survival Island",
  "rating": "Explorer",
  "subtitle": "Three crystals. One dragon-sized escape.",
  "icon": "🏝️",
  "color": "#0c8c79",
  "guide": "Mango the monkey",
  "history": "Shipwrecked explorers escaped a sinking island with three crystals and a monkey on a dragon.",
  "ending": "The crystals shoot three beams of light into the ocean. The island begins to sink!\n\n“Climb aboard!” roars the dragon. Mango jumps onto its tail, still wearing the golden compass like a medal.\n\nYou fly home just as the last palm tree disappears. The three crystals turn into friendship necklaces—one promise that the explorers will meet again.\n\nTHE DRAGON RIDERS!\n\nMango points the compass at the kitchen. “Next expedition: bananas!”",
  "scenes": [
   {
    "id": "chest",
    "title": "Day 1: The mysterious island",
    "story": "CRASH! A storm destroys your ship. You wake on a beach that isn't on any map. Your backpack is empty.\n\nWhat would your team do first? Investigate the shipwreck, explore the jungle, open the treasure chest, or build a shelter? Take a moment to vote or imagine your choice.\n\nAfter exploring the beach, you gather beside an ancient locked chest. A note on its lid gives three clues.",
    "after": "CLICK! Inside are a golden compass, three bottles of water and an ancient map with a red X at a cave.\n\nA monkey swoops down, snatches the compass and disappears into the jungle. “My shiny banana!”",
    "reward": 1,
    "authored": true,
    "puzzle": {
     "type": "code",
     "prompt": "Find the three-digit treasure chest code.",
     "answer": "663",
     "hints": [
      "Start with the last digit. The first and middle digits depend on it.",
      "The first, middle and last digits together are four times the last digit, plus three."
     ],
     "solution": "663",
     "factClues": [
      "The first digit is twice the last digit.",
      "The middle digit is three more than the last digit.",
      "All three digits add up to 15."
     ],
     "fixed": true,
     "activityHints": [
      "Start with the last digit. The first and middle digits depend on it.",
      "The first, middle and last digits together are four times the last digit, plus three."
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "code",
       "prompt": "Find the three-digit treasure chest code.",
       "answer": "663",
       "hints": [
        "Start with the last digit. The first and middle digits depend on it.",
        "The first, middle and last digits together are four times the last digit, plus three."
       ],
       "solution": "663",
       "factClues": [
        "The first digit is twice the last digit.",
        "The middle digit is three more than the last digit.",
        "All three digits add up to 15."
       ],
       "fixed": true,
       "activityHints": [
        "Start with the last digit. The first and middle digits depend on it.",
        "The first, middle and last digits together are four times the last digit, plus three."
       ]
      },
      {
       "type": "code",
       "prompt": "Find the three-digit treasure chest code.",
       "answer": "241",
       "hints": [
        "Start with the last digit. The first and middle digits depend on it.",
        "The first, middle and last digits together are four times the last digit, plus three."
       ],
       "solution": "241",
       "factClues": [
        "The first digit is twice the last digit.",
        "The middle digit is three more than the last digit.",
        "All three digits add up to 7."
       ],
       "fixed": true,
       "activityHints": [
        "Start with the last digit. The first and middle digits depend on it.",
        "The first, middle and last digits together are four times the last digit, plus three."
       ]
      },
      {
       "type": "code",
       "prompt": "Find the three-digit treasure chest code.",
       "answer": "452",
       "hints": [
        "Start with the last digit. The first and middle digits depend on it.",
        "The first, middle and last digits together are four times the last digit, plus three."
       ],
       "solution": "452",
       "factClues": [
        "The first digit is twice the last digit.",
        "The middle digit is three more than the last digit.",
        "All three digits add up to 11."
       ],
       "fixed": true,
       "activityHints": [
        "Start with the last digit. The first and middle digits depend on it.",
        "The first, middle and last digits together are four times the last digit, plus three."
       ]
      },
      {
       "type": "code",
       "prompt": "Find the three-digit treasure chest code.",
       "answer": "874",
       "hints": [
        "Start with the last digit. The first and middle digits depend on it.",
        "The first, middle and last digits together are four times the last digit, plus three."
       ],
       "solution": "874",
       "factClues": [
        "The first digit is twice the last digit.",
        "The middle digit is three more than the last digit.",
        "All three digits add up to 19."
       ],
       "fixed": true,
       "activityHints": [
        "Start with the last digit. The first and middle digits depend on it.",
        "The first, middle and last digits together are four times the last digit, plus three."
       ]
      }
     ]
    },
    "stateVersion": 1
   },
   {
    "id": "shelter",
    "title": "The storm shelter",
    "story": "You follow the monkey’s footprints until thunder rumbles. A storm is coming! You need a dry shelter before nightfall.\n\nThree spots are marked on the map. Choose one using all the clues.",
    "after": "Your shelter survives the storm. The monkey creeps inside to stay dry. You share a little water, and he gives back the compass. His name is Mango.\n\nAt sunrise you find a note: “When the sun rises, the island will begin to sink. Find the three crystals before sunset.”\n\nThe compass points toward the red X.",
    "reward": 1,
    "authored": true,
    "puzzle": {
     "type": "choice",
     "prompt": "Where should you build your shelter?",
     "options": [
      "A — Low beach",
      "B — High rocky ledge",
      "C — Under a loose tree branch"
     ],
     "answers": [
      "B — High rocky ledge"
     ],
     "hints": [
      "The waves will reach the low beach.",
      "Look for high ground with a solid roof and no loose branches."
     ],
     "solution": "B — High rocky ledge",
     "factClues": [
      "A: Low beach, no roof, waves reach it.",
      "B: High rocky ledge, solid overhang, away from loose branches.",
      "C: High ground, but a loose branch hangs directly above.",
      "Choose high ground, a solid roof and no loose branch overhead."
     ],
     "fixed": true,
     "activityHints": [
      "The waves will reach the low beach.",
      "Look for high ground with a solid roof and no loose branches."
     ]
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 1
   },
   {
    "id": "pattern",
    "title": "The blue crystal",
    "story": "Inside the cave, five glowing stepping-stones lead to a blue crystal. The last stone is blank. Far below, you hear water rushing into the cave.\n\n“My tail is not a calculator!” says Mango.",
    "after": "The missing number glows on the last stone. You collect the blue crystal and hurry out of the cave. A trail of fruit symbols leads to an enchanted orchard.",
    "reward": 1,
    "authored": true,
    "puzzle": {
     "type": "number",
     "prompt": "Find the next number: 2, 6, 12, 20, 30, __.",
     "answer": 42,
     "hints": [
      "Find the difference between each pair of neighboring numbers.",
      "The jumps are 4, 6, 8, 10. What should the next jump be?"
     ],
     "solution": "42",
     "fixed": true,
     "activityHints": [
      "Find the difference between each pair of neighboring numbers.",
      "The jumps are 4, 6, 8, 10. What should the next jump be?"
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "number",
       "prompt": "Find the next number: 2, 6, 12, 20, 30, __.",
       "answer": 42,
       "hints": [
        "Find the difference between each pair of neighboring numbers.",
        "The jumps are 4, 6, 8, 10. What should the next jump be?"
       ],
       "solution": "42",
       "fixed": true,
       "activityHints": [
        "Find the difference between each pair of neighboring numbers.",
        "The jumps are 4, 6, 8, 10. What should the next jump be?"
       ]
      },
      {
       "type": "number",
       "prompt": "Find the next number: 3, 6, 11, 18, 27, __.",
       "answer": 38,
       "hints": [
        "Find the difference between each pair of neighboring numbers.",
        "The jumps are 3, 5, 7, 9. What should the next jump be?"
       ],
       "solution": "38",
       "fixed": true,
       "activityHints": [
        "Find the difference between each pair of neighboring numbers.",
        "The jumps are 3, 5, 7, 9. What should the next jump be?"
       ]
      },
      {
       "type": "number",
       "prompt": "Find the next number: 1, 6, 13, 22, 33, __.",
       "answer": 46,
       "hints": [
        "Find the difference between each pair of neighboring numbers.",
        "The jumps are 5, 7, 9, 11. What should the next jump be?"
       ],
       "solution": "46",
       "fixed": true,
       "activityHints": [
        "Find the difference between each pair of neighboring numbers.",
        "The jumps are 5, 7, 9, 11. What should the next jump be?"
       ]
      },
      {
       "type": "number",
       "prompt": "Find the next number: 4, 8, 14, 22, 32, __.",
       "answer": 44,
       "hints": [
        "Find the difference between each pair of neighboring numbers.",
        "The jumps are 4, 6, 8, 10. What should the next jump be?"
       ],
       "solution": "44",
       "fixed": true,
       "activityHints": [
        "Find the difference between each pair of neighboring numbers.",
        "The jumps are 4, 6, 8, 10. What should the next jump be?"
       ]
      }
     ]
    },
    "stateVersion": 1
   },
   {
    "id": "fruit",
    "title": "The green crystal",
    "story": "In the enchanted orchard, a green crystal is trapped inside a tree trunk. A stone tablet gives a number to each kind of fruit. Mango reaches for the apple. “Is this a snack or a password?”",
    "after": "The tree trunk opens and the green crystal drops into your hands. A shadow passes over the jungle. A dragon lands, holding the final red crystal!\n\nIt asks whether your team knows how to work together.",
    "reward": 1,
    "authored": true,
    "puzzle": {
     "type": "number",
     "prompt": "Use the fruit values to solve 🍎 + 🍌 × 🍐.",
     "answer": 26,
     "hints": [
      "Replace each fruit with its number.",
      "Multiply the banana and pear values before adding the apple."
     ],
     "solution": "26",
     "factClues": [
      "🍎 Apple = 6",
      "🍌 Banana = 4",
      "🍐 Pear = 5"
     ],
     "fixed": true,
     "activityHints": [
      "Replace each fruit with its number.",
      "Multiply the banana and pear values before adding the apple."
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "number",
       "prompt": "Use the fruit values to solve 🍎 + 🍌 × 🍐.",
       "answer": 26,
       "hints": [
        "Replace each fruit with its number.",
        "Multiply the banana and pear values before adding the apple."
       ],
       "solution": "26",
       "factClues": [
        "🍎 Apple = 6",
        "🍌 Banana = 4",
        "🍐 Pear = 5"
       ],
       "fixed": true,
       "activityHints": [
        "Replace each fruit with its number.",
        "Multiply the banana and pear values before adding the apple."
       ]
      },
      {
       "type": "number",
       "prompt": "Use the fruit values to solve 🍎 + 🍌 × 🍐.",
       "answer": 17,
       "hints": [
        "Replace each fruit with its number.",
        "Multiply the banana and pear values before adding the apple."
       ],
       "solution": "17",
       "factClues": [
        "🍎 Apple = 3",
        "🍌 Banana = 2",
        "🍐 Pear = 7"
       ],
       "fixed": true,
       "activityHints": [
        "Replace each fruit with its number.",
        "Multiply the banana and pear values before adding the apple."
       ]
      },
      {
       "type": "number",
       "prompt": "Use the fruit values to solve 🍎 + 🍌 × 🍐.",
       "answer": 23,
       "hints": [
        "Replace each fruit with its number.",
        "Multiply the banana and pear values before adding the apple."
       ],
       "solution": "23",
       "factClues": [
        "🍎 Apple = 5",
        "🍌 Banana = 3",
        "🍐 Pear = 6"
       ],
       "fixed": true,
       "activityHints": [
        "Replace each fruit with its number.",
        "Multiply the banana and pear values before adding the apple."
       ]
      },
      {
       "type": "number",
       "prompt": "Use the fruit values to solve 🍎 + 🍌 × 🍐.",
       "answer": 24,
       "hints": [
        "Replace each fruit with its number.",
        "Multiply the banana and pear values before adding the apple."
       ],
       "solution": "24",
       "factClues": [
        "🍎 Apple = 4",
        "🍌 Banana = 5",
        "🍐 Pear = 4"
       ],
       "fixed": true,
       "activityHints": [
        "Replace each fruit with its number.",
        "Multiply the banana and pear values before adding the apple."
       ]
      },
      {
       "type": "number",
       "prompt": "Use the fruit values to solve 🍎 + 🍌 × 🍐.",
       "answer": 22,
       "hints": [
        "Replace each fruit with its number.",
        "Multiply the banana and pear values before adding the apple."
       ],
       "solution": "22",
       "factClues": [
        "🍎 Apple = 7",
        "🍌 Banana = 3",
        "🍐 Pear = 5"
       ],
       "fixed": true,
       "activityHints": [
        "Replace each fruit with its number.",
        "Multiply the banana and pear values before adding the apple."
       ]
      }
     ]
    },
    "stateVersion": 1
   },
   {
    "id": "birthday",
    "title": "The red crystal",
    "story": "The dragon says, “My last crystal belongs to explorers who can help each other without a word.”\n\nMango puts a finger over his mouth, then accidentally puts both hands over his eyes.",
    "after": "The dragon smiles. “Friendship is more powerful than magic.” It gives you the red crystal.\n\nAll three crystals shine. The ground begins to shake, and the dragon lowers its wings.",
    "reward": 1,
    "authored": true,
    "puzzle": {
     "type": "physical",
     "prompt": "Make a silent birthday line, from January to December.",
     "tasks": [
      "Without speaking, use your fingers or a drawing to show each person’s birthday month.",
      "Arrange yourselves from earliest to latest month in the year. Playing alone? Invent two teammates and arrange all three months.",
      "Silently check everyone is in the right order. Ties may stand together in either order."
     ],
     "hints": [
      "January comes first, December last.",
      "For a solo turn, draw three people or use three objects instead."
     ],
     "solution": "Try each activity, then check its box.",
     "fixed": true,
     "activityHints": [
      "January comes first, December last.",
      "For a solo turn, draw three people or use three objects instead."
     ]
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 1
   }
  ],
  "storySequence": true
 },
 {
  "id": 19,
  "title": "The Crooked Fountain",
  "subtitle": "Rescue a wizard’s runaway toothbrush.",
  "icon": "🧩",
  "color": "#497c78",
  "rating": "Explorer",
  "tier": "Explorer",
  "guide": "Professor Pickles",
  "history": "Professor Pickles lands beside a fountain whose floor has fallen apart. “My toothbrush cannot swim!” Help him rebuild the path before his floating toothbrush drifts away.",
  "ending": "The rune fountain flows again. Pickles retrieves his toothbrush and crowns your team Keepers of the Crooked Fountain.",
  "reasoningID": "rune-floor",
  "scenes": [
   {
    "id": "rune-floor",
    "title": "The Crooked Fountain",
    "story": "Professor Pickles lands beside a fountain whose floor has fallen apart. “My toothbrush cannot swim!” Help him rebuild the path before his floating toothbrush drifts away.",
    "after": "The first puzzle is solved. Your new clue leads to the fountain’s labels.",
    "reward": 3,
    "puzzle": {
     "type": "reasoning",
     "roomID": "rune-floor"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "19:0",
      "guide": "Professor Pickles",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "19:rune-floor",
      "tier": "Explorer",
      "guide": "Professor Pickles"
     }
    }
   },
   {
    "id": "rune-floor-followup-1",
    "title": "Five Magical Statues",
    "story": "Five statues block the fountain’s secret canal. Each stands on the wrong pedestal.\n\n“Even the clouds are getting their feet wet!” grumbles Pickles.",
    "after": "The statues lift their stone feet. A hidden canal opens beneath them, and something bristly splashes inside.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "small-assignment",
     "fixed": true,
     "activityVersion": 1,
     "layout": "slots",
     "pieces": [
      {
       "id": "moon",
       "label": "Moon",
       "icon": "🌙"
      },
      {
       "id": "sun",
       "label": "Sun",
       "icon": "☀️"
      },
      {
       "id": "leaf",
       "label": "Leaf",
       "icon": "🍃"
      },
      {
       "id": "star",
       "label": "Star",
       "icon": "⭐"
      },
      {
       "id": "cloud",
       "label": "Cloud",
       "icon": "☁️"
      }
     ],
     "spaces": [
      "1",
      "2",
      "3",
      "4",
      "5"
     ],
     "answer": [
      "sun",
      "moon",
      "star",
      "cloud",
      "leaf"
     ],
     "prompt": "Use all the clues to arrange the pieces.",
     "factClues": [
      "Star is in the middle.",
      "Cloud is exactly two positions to the right of Moon.",
      "Leaf is immediately to the right of Cloud.",
      "Sun is somewhere to the left of Moon."
     ],
     "placementInstruction": "Choose a statue, then tap a pedestal. The pedestals stay in a line from left to right.",
     "activityHints": [
      "Start with a clue that fixes an exact place.",
      "Consider the pieces whose positions are linked.",
      "Check every clue against your complete arrangement."
     ],
     "spaceLayout": "row",
     "paletteHeading": "Statues",
     "paletteLabel": "Choose a statue",
     "spacesHeading": "Pedestals, left to right",
     "placementTarget": "a pedestal"
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "rune-floor-followup-2",
    "title": "The toothbrush canal",
    "story": "Guide the floating toothbrush along the clear canal to its owner.",
    "after": "The rune fountain flows again. Pickles retrieves his toothbrush and crowns your team Keepers of the Crooked Fountain.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "maze",
     "prompt": "Guide the paw to the gem through the clear squares. Use direction buttons or arrow keys. Walls cannot be crossed.",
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
       1,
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
       1,
       3
      ],
      [
       2,
       3
      ],
      [
       3,
       3
      ]
     ],
     "hints": [
      "The top row is clear.",
      "Cross the top, then go down the right edge."
     ],
     "solution": "Right, right, right, right, down, down, down, down."
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "19:2",
      "guide": "Professor Pickles",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "19:rune-floor-followup-2",
      "tier": "Explorer",
      "guide": "Professor Pickles"
     }
    }
   }
  ]
 },
 {
  "id": 20,
  "title": "The Ghost Post Office",
  "subtitle": "Who took Oliver’s birthday invitations?",
  "icon": "🪞",
  "color": "#75609d",
  "rating": "Explorer",
  "tier": "Explorer",
  "guide": "Oliver the ghost",
  "history": "Oliver has set out midnight cupcakes, but every chair is empty. “Even the cake is getting lonely!” His birthday invitations have slipped into the Mirror World. Help him find his friends before the candles melt.",
  "ending": "Bat, Cat, Owl and Frog tumble into the party. Nib stamps his own invitation: GUEST OF HONOUR. Everyone tries the birthday dance. Oliver blows at the candles—but his ghost breath goes straight through them! Nib waves a tiny envelope fan. The candles go out, the cake floats up, and Frog has to eat dessert from the ceiling.",
  "reasoningID": "ghost-mirror",
  "scenes": [
   {
    "id": "ghost-mirror",
    "title": "Nobody at the midnight party",
    "story": "Oliver has set out midnight cupcakes, but every chair is empty. “Even the cake is getting lonely!” His birthday invitations have slipped into the Mirror World. Help him find his friends before the candles melt.",
    "after": "The repaired mirror address glows: NIGHT SORTING ROOM. A cat-shaped mailbag darts through the passage. “That bag has my invitations!” Oliver cries. Follow it before it hides.",
    "reward": 3,
    "puzzle": {
     "type": "reasoning",
     "roomID": "ghost-mirror"
    },
    "transitionTitle": "Through the mirror",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "20:0",
      "guide": "Oliver the ghost",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "20:ghost-mirror",
      "tier": "Explorer",
      "guide": "Oliver the ghost"
     }
    }
   },
   {
    "id": "ghost-mirror-followup-1",
    "title": "The runaway mailbag",
    "story": "Oliver’s birthday chairs are still empty. The mirror address led to the Night Sorting Room, where his cat-shaped mailbag has squeezed behind a gem-marked cupboard. Find the missing invitations!",
    "puzzle": {
     "type": "maze",
     "prompt": "Guide the paw marker to the gem cupboard. Walls block the way. Plan a route, then check your destination.",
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
       1,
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
       1,
       3
      ],
      [
       2,
       3
      ],
      [
       3,
       3
      ]
     ],
     "hints": [
      "The top row is clear.",
      "Cross the top, then go down the right edge."
     ],
     "solution": "Right, right, right, right, down, down, down, down."
    },
    "after": "Behind the cupboard sits Nib, a ghost no bigger than a stamp, hugging the invitations. “If everyone goes to a party, I’ll be alone.” Oliver sits beside him. “Then you’re coming too.”",
    "authored": true,
    "reward": 0,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "20:1",
      "guide": "Oliver the ghost",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "20:ghost-mirror-followup-1",
      "tier": "Explorer",
      "guide": "Oliver the ghost"
     }
    }
   },
   {
    "id": "ghost-mirror-followup-2",
    "title": "Invitations for everyone",
    "story": "Nib gives back the envelopes. “I can help deliver them!” The mail tubes need the guests in the right order before they will carry the invitations through the mirror.",
    "puzzle": {
     "type": "sequence",
     "fixed": true,
     "prompt": "Deliver Bat’s envelope first. Owl’s goes immediately after Cat’s. Frog’s cannot go next to Bat’s. Tap the guest cards in delivery order.",
     "answer": [
      "Bat",
      "Cat",
      "Owl",
      "Frog"
     ],
     "solution": "Bat, Cat, Owl, Frog",
     "hints": [
      "Place fixed positions first.",
      "Treat the neighboring pair as one block."
     ],
     "audit": {
      "kind": "order",
      "names": [
       "Bat",
       "Cat",
       "Owl",
       "Frog"
      ],
      "rules": {
       "first": "Bat",
       "pair": [
        "Cat",
        "Owl"
       ],
       "apart": [
        "Bat",
        "Frog"
       ]
      }
     },
     "pilotDelivery": true
    },
    "after": "Whoosh! The tubes send the invitations home. Bat brings candles, Cat brings confetti, Owl brings a cake, and Frog brings a ladder—“You never know.” Nib peeks out. “Will they know how to say hello to a little ghost?”",
    "authored": true,
    "reward": 0,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "20:2",
      "guide": "Oliver the ghost",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "20:ghost-mirror-followup-2",
      "tier": "Explorer",
      "guide": "Oliver the ghost"
     }
    }
   },
   {
    "id": "ghost-mirror-followup-3",
    "title": "Nib’s first birthday party",
    "story": "Oliver takes Nib’s tiny hand. “We’ll teach everyone a welcome dance.” The guests gather at the mirror, ready to copy your silliest moves.",
    "puzzle": {
     "type": "reflection",
     "fixed": true,
     "prompt": "Choose a dance, try it, then tap its name to welcome Nib. Sitting is fine too.",
     "options": [
      "Wiggle like haunted jelly.",
      "Float like a sleepy balloon.",
      "Do a tiny robot shuffle."
     ]
    },
    "after": "Bat, Cat, Owl and Frog tumble into the party. Nib stamps his own invitation: GUEST OF HONOUR. Everyone tries the birthday dance. Oliver blows at the candles—but his ghost breath goes straight through them! Nib waves a tiny envelope fan. The candles go out, the cake floats up, and Frog has to eat dessert from the ceiling.",
    "authored": true,
    "reward": 0,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "20:3",
      "guide": "Oliver the ghost",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "20:ghost-mirror-followup-3",
      "tier": "Explorer",
      "guide": "Oliver the ghost"
     }
    }
   }
  ],
  "storyPilot": true
 },
 {
  "id": 2,
  "rating": "Adventurer",
  "title": "The Sleepy City Rescue",
  "subtitle": "Can you wake an entire city?",
  "icon": "🧪",
  "color": "#7157ba",
  "guide": "Robot Beta",
  "ending": "Dr Wilson shares the cure. The sleepy “zombies” wake up smiling. Beta awards your team a secret friendship badge.",
  "history": "Cured Dr Wilson and saved the city; unlocked the secret ending.",
  "scenes": [
   {
    "id": "cure",
    "title": "Dr Wilson’s cure",
    "story": "Everyone in town has the sleepy shuffle! Dr Wilson left a recipe, and Beta needs your help.",
    "reward": 2,
    "puzzle": {
     "type": "number",
     "prompt": "Share 24 drops equally among 6 bottles. How many drops in each?",
     "answer": 4,
     "hints": [
      "Think: 6 × what = 24?",
      "Try 4 drops in each bottle."
     ],
     "solution": "4"
    },
    "after": "The cure sparkles and smells like strawberries.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "cure",
      "namespace": "2:0",
      "guide": "Robot Beta",
      "instructionSequence": false
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "context": [
       "drops",
       "bottles"
      ],
      "candy": false,
      "namespace": "2:cure",
      "tier": "Adventurer",
      "guide": "Robot Beta"
     }
    }
   },
   {
    "id": "robot",
    "title": "Which robot is Beta?",
    "story": "Only Beta has the medicine. The label says: “My number is even, greater than 4, and less than 8.”",
    "reward": 1,
    "puzzle": {
     "type": "choice",
     "prompt": "Which numbered robot has the medicine?",
     "options": [
      "3",
      "6",
      "9"
     ],
     "answers": [
      "6"
     ],
     "hints": [
      "Even numbers split into pairs.",
      "Only 6 fits all three clues."
     ],
     "solution": "6"
    },
    "after": "Robot 6 introduces itself: “Beta, at your service!”",
    "authored": true,
    "generator": {
     "base": {
      "kind": "robot-number",
      "namespace": "2:1",
      "guide": "Robot Beta",
      "instructionSequence": false
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "2:robot",
      "tier": "Adventurer",
      "guide": "Robot Beta"
     }
    }
   },
   {
    "id": "make24",
    "title": "The rescue lock",
    "story": "Beta opens the final medicine cupboard with number cards.",
    "reward": 2,
    "puzzle": {
     "type": "expression",
     "prompt": "Use 2, 3, 4 once each to make 24. Use +, −, ×, ÷, and brackets.",
     "operands": [
      2,
      3,
      4
     ],
     "target": 24,
     "solution": "2*3*4",
     "hints": [
      "Try multiplication.",
      "2 × 3 = 6; then use 4."
     ]
    },
    "after": "Dr Wilson is safe and the city begins to wake.",
    "authored": true,
    "challenge": {
     "type": "expression",
     "prompt": "Expert lock: use 3, 3, 8, 8 once each to make 24. Fractions are allowed.",
     "operands": [
      3,
      3,
      8,
      8
     ],
     "target": 24,
     "solution": "8/(3-8/3)",
     "hints": [
      "This optional expert puzzle uses fractions.",
      "3 − 8 ÷ 3 = 1/3. Divide the other 8 by that."
     ]
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "2:2",
      "guide": "Robot Beta",
      "instructionSequence": false
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "2:make24",
      "tier": "Adventurer",
      "guide": "Robot Beta"
     }
    }
   },
   {
    "id": "count",
    "title": "A city in harmony",
    "story": "The cure spreads when everyone takes a turn.",
    "reward": 1,
    "puzzle": {
     "type": "physical",
     "prompt": "Count to 20 as a team without choosing an order first. A restart is fine!",
     "tasks": [
      "Take turns saying numbers. Solo: alternate two character voices.",
      "Reach 20 together."
     ],
     "hints": [
      "Stay seated if you prefer. Small hand movements count.",
      "Work together, or act both parts if you are playing alone."
     ],
     "solution": "Check each task when everyone has tried it."
    },
    "after": "Every window lights up. The city is awake!",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "2:3",
      "guide": "Robot Beta",
      "instructionSequence": false
     },
     "solo": {
      "namespace": "2:count",
      "kind": "number-memory"
     },
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "2:count",
      "tier": "Adventurer",
      "guide": "Robot Beta"
     }
    }
   }
  ]
 },
 {
  "id": 21,
  "title": "The Volcano Picnic",
  "subtitle": "Find a safe path to the picnic.",
  "icon": "🌋",
  "color": "#a0753c",
  "rating": "Adventurer",
  "tier": "Adventurer",
  "guide": "Mango the monkey",
  "history": "Mango the monkey has left a picnic beyond a sleepy volcano. The stepping stones are safe, but some take more energy. Plan the gentlest path so the smallest explorers can come too.",
  "ending": "Everyone crosses with energy to spare. The volcano gives one tiny, polite bubble while the team shares its picnic.",
  "reasoningID": "lava-crossing",
  "scenes": [
   {
    "id": "lava-crossing",
    "title": "The Volcano’s Lost Picnic",
    "story": "Mango the monkey has left a picnic beyond a sleepy volcano. The stepping stones are safe, but some take more energy. Plan the gentlest path so the smallest explorers can come too.",
    "after": "The first puzzle is solved. Your new clue leads to a cooler crossing.",
    "reward": 3,
    "puzzle": {
     "type": "reasoning",
     "roomID": "lava-crossing"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "21:0",
      "guide": "Mango the monkey",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "21:lava-crossing",
      "tier": "Adventurer",
      "guide": "Mango the monkey"
     }
    }
   },
   {
    "id": "lava-crossing-followup-1",
    "title": "A cooler crossing",
    "story": "A second path leads to the picnic blanket. Find a clear route through the sleeping rocks.",
    "after": "That challenge is complete. One more clue is waiting.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "maze",
     "prompt": "Guide the paw to the gem through the clear squares. Use direction buttons or arrow keys. Walls cannot be crossed.",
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
       1,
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
       1,
       3
      ],
      [
       2,
       3
      ],
      [
       3,
       3
      ]
     ],
     "hints": [
      "The top row is clear.",
      "Cross the top, then go down the right edge."
     ],
     "solution": "Right, right, right, right, down, down, down, down."
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "21:1",
      "guide": "Mango the monkey",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "path",
      "namespace": "21:lava-crossing-followup-1",
      "tier": "Adventurer",
      "level": 1
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "21:lava-crossing-followup-1",
      "tier": "Adventurer",
      "guide": "Mango the monkey"
     }
    }
   },
   {
    "id": "lava-crossing-followup-2",
    "title": "The picnic messenger",
    "story": "Point the messenger toward the waiting picnic without taking a step.",
    "after": "Everyone crosses with energy to spare. The volcano gives one tiny, polite bubble while the team shares its picnic.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "choice",
     "fixed": true,
     "prompt": "The messenger faces east. It turns left, then left, then left without walking. Which way does it face now?",
     "options": [
      "West",
      "North",
      "South",
      "East"
     ],
     "answers": [
      "South"
     ],
     "solution": "South",
     "hints": [
      "Turn a finger to track its direction.",
      "A turn changes the heading, not the position."
     ],
     "audit": {
      "kind": "turns",
      "facing": "East",
      "commands": [
       "L",
       "L",
       "L"
      ]
     }
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "21:2",
      "guide": "Mango the monkey",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "21:lava-crossing-followup-2",
      "tier": "Adventurer",
      "guide": "Mango the monkey"
     }
    }
   }
  ]
 },
 {
  "id": 3,
  "version": 2,
  "title": "Haunted Castle",
  "rating": "Adventurer",
  "subtitle": "Three keys, three stones and a ghostly curse.",
  "icon": "🏰",
  "color": "#8055a5",
  "guide": "Oliver the ghost",
  "history": "Found four magical keys and three stones, rescued Oliver and his family, and chose Portal B.",
  "ending": "Oliver and his family float out of the castle as the curse breaks. The sorcerer shrinks into a tiny purple frog!\n\nGrandma puts him in the bathtub. “At least someone will use it.”\n\n“Ribbit!”\n\nSECRET ENDING — THE CURSE OF MIDNIGHT IS BROKEN!",
  "scenes": [
   {
    "id": "bronze",
    "title": "The bronze key",
    "story": "It is nine o’clock at night. You enter a haunted castle and the door slams shut. A voice echoes: “Find my four missing keys before midnight, or remain my guests forever!”\n\nFour doors stand before you. You choose the Forbidden Library, where four symbols guard a locked cabinet.",
    "after": "The library opens. The Bronze Key floats into your hand! A staircase appears, then disappears beneath your feet. You tumble gently into a secret underground room.",
    "reward": 1,
    "authored": true,
    "puzzle": {
     "type": "code",
     "fixed": true,
     "prompt": "Work out the order of the four symbols. Then use their numbers to enter the four-digit library password.",
     "answer": "3972",
     "solution": "3972",
     "factClues": [
      "☀️ SUN comes immediately before 🌙 MOON.",
      "⭐ STAR comes before ☀️ SUN.",
      "☁️ CLOUD is last.",
      "Symbol numbers: 🌙 MOON = 7, ⭐ STAR = 3, ☀️ SUN = 9, ☁️ CLOUD = 2."
     ],
     "hints": [
      "Treat SUN and MOON as a pair. CLOUD is already fixed at the end.",
      "Place STAR before the pair, then read the matching numbers."
     ],
     "activityHints": [
      "Treat SUN and MOON as a pair. CLOUD is already fixed at the end.",
      "Place STAR before the pair, then read the matching numbers."
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "code",
       "fixed": true,
       "prompt": "Work out the order of the four symbols. Then use their numbers to enter the four-digit library password.",
       "answer": "3972",
       "solution": "3972",
       "factClues": [
        "☀️ SUN comes immediately before 🌙 MOON.",
        "⭐ STAR comes before ☀️ SUN.",
        "☁️ CLOUD is last.",
        "Symbol numbers: 🌙 MOON = 7, ⭐ STAR = 3, ☀️ SUN = 9, ☁️ CLOUD = 2."
       ],
       "hints": [
        "Treat SUN and MOON as a pair. CLOUD is already fixed at the end.",
        "Place STAR before the pair, then read the matching numbers."
       ],
       "activityHints": [
        "Treat SUN and MOON as a pair. CLOUD is already fixed at the end.",
        "Place STAR before the pair, then read the matching numbers."
       ]
      },
      {
       "type": "code",
       "fixed": true,
       "prompt": "Work out the order of the four symbols. Then use their numbers to enter the four-digit library password.",
       "answer": "4816",
       "solution": "4816",
       "factClues": [
        "☀️ SUN comes immediately before 🌙 MOON.",
        "⭐ STAR comes before ☀️ SUN.",
        "☁️ CLOUD is last.",
        "Symbol numbers: 🌙 MOON = 1, ⭐ STAR = 4, ☀️ SUN = 8, ☁️ CLOUD = 6."
       ],
       "hints": [
        "Treat SUN and MOON as a pair. CLOUD is already fixed at the end.",
        "Place STAR before the pair, then read the matching numbers."
       ],
       "activityHints": [
        "Treat SUN and MOON as a pair. CLOUD is already fixed at the end.",
        "Place STAR before the pair, then read the matching numbers."
       ]
      },
      {
       "type": "code",
       "fixed": true,
       "prompt": "Work out the order of the four symbols. Then use their numbers to enter the four-digit library password.",
       "answer": "2593",
       "solution": "2593",
       "factClues": [
        "☀️ SUN comes immediately before 🌙 MOON.",
        "⭐ STAR comes before ☀️ SUN.",
        "☁️ CLOUD is last.",
        "Symbol numbers: 🌙 MOON = 9, ⭐ STAR = 2, ☀️ SUN = 5, ☁️ CLOUD = 3."
       ],
       "hints": [
        "Treat SUN and MOON as a pair. CLOUD is already fixed at the end.",
        "Place STAR before the pair, then read the matching numbers."
       ],
       "activityHints": [
        "Treat SUN and MOON as a pair. CLOUD is already fixed at the end.",
        "Place STAR before the pair, then read the matching numbers."
       ]
      },
      {
       "type": "code",
       "fixed": true,
       "prompt": "Work out the order of the four symbols. Then use their numbers to enter the four-digit library password.",
       "answer": "6184",
       "solution": "6184",
       "factClues": [
        "☀️ SUN comes immediately before 🌙 MOON.",
        "⭐ STAR comes before ☀️ SUN.",
        "☁️ CLOUD is last.",
        "Symbol numbers: 🌙 MOON = 8, ⭐ STAR = 6, ☀️ SUN = 1, ☁️ CLOUD = 4."
       ],
       "hints": [
        "Treat SUN and MOON as a pair. CLOUD is already fixed at the end.",
        "Place STAR before the pair, then read the matching numbers."
       ],
       "activityHints": [
        "Treat SUN and MOON as a pair. CLOUD is already fixed at the end.",
        "Place STAR before the pair, then read the matching numbers."
       ]
      },
      {
       "type": "code",
       "fixed": true,
       "prompt": "Work out the order of the four symbols. Then use their numbers to enter the four-digit library password.",
       "answer": "7325",
       "solution": "7325",
       "factClues": [
        "☀️ SUN comes immediately before 🌙 MOON.",
        "⭐ STAR comes before ☀️ SUN.",
        "☁️ CLOUD is last.",
        "Symbol numbers: 🌙 MOON = 2, ⭐ STAR = 7, ☀️ SUN = 3, ☁️ CLOUD = 5."
       ],
       "hints": [
        "Treat SUN and MOON as a pair. CLOUD is already fixed at the end.",
        "Place STAR before the pair, then read the matching numbers."
       ],
       "activityHints": [
        "Treat SUN and MOON as a pair. CLOUD is already fixed at the end.",
        "Place STAR before the pair, then read the matching numbers."
       ]
      }
     ]
    },
    "stateVersion": 1
   },
   {
    "id": "silver",
    "title": "Oliver’s keepsakes",
    "story": "At the bottom of the disappearing staircase, a little ghost named Oliver is trapped in an enchanted cage. He holds the Silver Key.\n\n“Remember my eight treasures and you can open the cage!”",
    "after": "The cage opens! Oliver hands you the Silver Key and does a happy loop. Together you enter a hallway with three golden chests.",
    "reward": 1,
    "authored": true,
    "puzzle": {
     "type": "memory",
     "prompt": "Study all 8 objects in order. Try remembering them in about 20 seconds, or take longer if you need. Hide them, then tap them in the same order. You can look again anytime.",
     "items": [
      "key",
      "moon",
      "book",
      "bell",
      "leaf",
      "cup",
      "star",
      "hat"
     ],
     "answer": [
      "key",
      "moon",
      "book",
      "bell",
      "leaf",
      "cup",
      "star",
      "hat"
     ],
     "options": [
      "key",
      "moon",
      "book",
      "bell",
      "leaf",
      "cup",
      "star",
      "hat"
     ],
     "hints": [
      "Make little groups of three or four objects in your mind.",
      "Picture the objects together in a silly story, then try again."
     ],
     "solution": "key, moon, book, bell, leaf, cup, star, hat",
     "fixed": true,
     "activityHints": [
      "Make little groups of three or four objects in your mind.",
      "Picture the objects together in a silly story, then try again."
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "memory",
       "prompt": "Study all 8 objects in order. Try remembering them in about 20 seconds, or take longer if you need. Hide them, then tap them in the same order. You can look again anytime.",
       "items": [
        "key",
        "moon",
        "book",
        "bell",
        "leaf",
        "cup",
        "star",
        "hat"
       ],
       "answer": [
        "key",
        "moon",
        "book",
        "bell",
        "leaf",
        "cup",
        "star",
        "hat"
       ],
       "options": [
        "key",
        "moon",
        "book",
        "bell",
        "leaf",
        "cup",
        "star",
        "hat"
       ],
       "hints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ],
       "solution": "key, moon, book, bell, leaf, cup, star, hat",
       "fixed": true,
       "activityHints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ]
      },
      {
       "type": "memory",
       "prompt": "Study all 8 objects in order. Try remembering them in about 20 seconds, or take longer if you need. Hide them, then tap them in the same order. You can look again anytime.",
       "items": [
        "bell",
        "moon",
        "key",
        "leaf",
        "cup",
        "book",
        "hat",
        "star"
       ],
       "answer": [
        "bell",
        "moon",
        "key",
        "leaf",
        "cup",
        "book",
        "hat",
        "star"
       ],
       "options": [
        "key",
        "moon",
        "book",
        "bell",
        "leaf",
        "cup",
        "star",
        "hat"
       ],
       "hints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ],
       "solution": "bell, moon, key, leaf, cup, book, hat, star",
       "fixed": true,
       "activityHints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ]
      },
      {
       "type": "memory",
       "prompt": "Study all 8 objects in order. Try remembering them in about 20 seconds, or take longer if you need. Hide them, then tap them in the same order. You can look again anytime.",
       "items": [
        "bell",
        "hat",
        "key",
        "star",
        "cup",
        "leaf",
        "book",
        "moon"
       ],
       "answer": [
        "bell",
        "hat",
        "key",
        "star",
        "cup",
        "leaf",
        "book",
        "moon"
       ],
       "options": [
        "key",
        "moon",
        "book",
        "bell",
        "leaf",
        "cup",
        "star",
        "hat"
       ],
       "hints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ],
       "solution": "bell, hat, key, star, cup, leaf, book, moon",
       "fixed": true,
       "activityHints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ]
      },
      {
       "type": "memory",
       "prompt": "Study all 8 objects in order. Try remembering them in about 20 seconds, or take longer if you need. Hide them, then tap them in the same order. You can look again anytime.",
       "items": [
        "star",
        "hat",
        "leaf",
        "bell",
        "moon",
        "cup",
        "book",
        "key"
       ],
       "answer": [
        "star",
        "hat",
        "leaf",
        "bell",
        "moon",
        "cup",
        "book",
        "key"
       ],
       "options": [
        "key",
        "moon",
        "book",
        "bell",
        "leaf",
        "cup",
        "star",
        "hat"
       ],
       "hints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ],
       "solution": "star, hat, leaf, bell, moon, cup, book, key",
       "fixed": true,
       "activityHints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ]
      },
      {
       "type": "memory",
       "prompt": "Study all 8 objects in order. Try remembering them in about 20 seconds, or take longer if you need. Hide them, then tap them in the same order. You can look again anytime.",
       "items": [
        "book",
        "moon",
        "leaf",
        "star",
        "hat",
        "cup",
        "key",
        "bell"
       ],
       "answer": [
        "book",
        "moon",
        "leaf",
        "star",
        "hat",
        "cup",
        "key",
        "bell"
       ],
       "options": [
        "key",
        "moon",
        "book",
        "bell",
        "leaf",
        "cup",
        "star",
        "hat"
       ],
       "hints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ],
       "solution": "book, moon, leaf, star, hat, cup, key, bell",
       "fixed": true,
       "activityHints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ]
      },
      {
       "type": "memory",
       "prompt": "Study all 8 objects in order. Try remembering them in about 20 seconds, or take longer if you need. Hide them, then tap them in the same order. You can look again anytime.",
       "items": [
        "moon",
        "bell",
        "hat",
        "book",
        "key",
        "star",
        "leaf",
        "cup"
       ],
       "answer": [
        "moon",
        "bell",
        "hat",
        "book",
        "key",
        "star",
        "leaf",
        "cup"
       ],
       "options": [
        "key",
        "moon",
        "book",
        "bell",
        "leaf",
        "cup",
        "star",
        "hat"
       ],
       "hints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ],
       "solution": "moon, bell, hat, book, key, star, leaf, cup",
       "fixed": true,
       "activityHints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ]
      }
     ]
    },
    "stateVersion": 1
   },
   {
    "id": "gold",
    "title": "The golden chest",
    "story": "One of three chests contains the gold key. A stone sign says exactly ONE of the three chest messages is true. Oliver warns you that the sorcerer loves tricky signs.",
    "after": "Chest A opens. You have the Gold Key!\n\nA mirror at the end of the hall ripples. A mysterious ghost steps out of it.",
    "reward": 1,
    "authored": true,
    "puzzle": {
     "type": "choice",
     "prompt": "Which chest contains the gold key?",
     "options": [
      "Chest A",
      "Chest B",
      "Chest C"
     ],
     "answers": [
      "Chest A"
     ],
     "hints": [
      "Imagine the key is in one chest at a time. Count how many messages would be true.",
      "If the key were in Chest B or Chest C, two messages would be true."
     ],
     "solution": "Chest A",
     "illustration": "chests",
     "factClues": [
      "Chest A: The key is in B or C.",
      "Chest B: The key is in A or B.",
      "Chest C: The key is in C.",
      "Exactly one message is true."
     ],
     "fixed": true,
     "activityHints": [
      "Imagine the key is in one chest at a time. Count how many messages would be true.",
      "If the key were in Chest B or Chest C, two messages would be true."
     ]
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 1
   },
   {
    "id": "friend",
    "title": "The ghost in the mirror",
    "story": "A mysterious ghost steps out of the mirror. “I will give you the Crystal Key if you leave Oliver behind.”\n\nOliver lowers his head. “You could go home now. I would understand.”",
    "after": "“You’re coming with us!” you tell Oliver. The ghost smiles and reveals herself as the sad queen—Oliver’s mother!\n\nShe gives you the Crystal Key. You have all four keys. Together they open the rooms of the wisdom, unity and courage stones.",
    "reward": 1,
    "authored": true,
    "puzzle": {
     "type": "choice",
     "prompt": "What will your team do?",
     "options": [
      "Leave Oliver behind",
      "Bring Oliver with us"
     ],
     "answers": [
      "Bring Oliver with us"
     ],
     "hints": [
      "Remember how Oliver helped you.",
      "Can you complete the quest without leaving anyone behind?"
     ],
     "solution": "Bring Oliver with us",
     "fixed": true,
     "activityHints": [
      "Remember how Oliver helped you.",
      "Can you complete the quest without leaving anyone behind?"
     ]
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "wisdom",
    "title": "The wisdom stone",
    "story": "Owls guard a glowing stone. Each owl carries the same number of magical letters. “Please count them,” hoots one. “My glasses are upside down.”",
    "after": "The wisdom stone lights the hallway. You step into a room whose walls are covered in strange shapes.",
    "reward": 1,
    "authored": true,
    "puzzle": {
     "type": "number",
     "prompt": "Three owls each carry 6 letters. How many letters are there altogether?",
     "answer": 18,
     "hints": [
      "Add six letters for each of the three owls.",
      "Try 6 + 6 + 6."
     ],
     "solution": "18",
     "fixed": true,
     "activityHints": [
      "Add six letters for each of the three owls.",
      "Try 6 + 6 + 6."
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "number",
       "prompt": "Three owls each carry 6 letters. How many letters are there altogether?",
       "answer": 18,
       "hints": [
        "Add six letters for each of the three owls.",
        "Try 6 + 6 + 6."
       ],
       "solution": "18",
       "fixed": true,
       "activityHints": [
        "Add six letters for each of the three owls.",
        "Try 6 + 6 + 6."
       ]
      },
      {
       "type": "number",
       "prompt": "4 owls each carry 5 letters. How many letters are there altogether?",
       "answer": 20,
       "hints": [
        "Add the same number of letters for each owl.",
        "Try 4 × 5."
       ],
       "solution": "20",
       "fixed": true,
       "activityHints": [
        "Add the same number of letters for each owl.",
        "Try 4 × 5."
       ]
      },
      {
       "type": "number",
       "prompt": "2 owls each carry 8 letters. How many letters are there altogether?",
       "answer": 16,
       "hints": [
        "Add the same number of letters for each owl.",
        "Try 2 × 8."
       ],
       "solution": "16",
       "fixed": true,
       "activityHints": [
        "Add the same number of letters for each owl.",
        "Try 2 × 8."
       ]
      },
      {
       "type": "number",
       "prompt": "3 owls each carry 7 letters. How many letters are there altogether?",
       "answer": 21,
       "hints": [
        "Add the same number of letters for each owl.",
        "Try 3 × 7."
       ],
       "solution": "21",
       "fixed": true,
       "activityHints": [
        "Add the same number of letters for each owl.",
        "Try 3 × 7."
       ]
      },
      {
       "type": "number",
       "prompt": "4 owls each carry 6 letters. How many letters are there altogether?",
       "answer": 24,
       "hints": [
        "Add the same number of letters for each owl.",
        "Try 4 × 6."
       ],
       "solution": "24",
       "fixed": true,
       "activityHints": [
        "Add the same number of letters for each owl.",
        "Try 4 × 6."
       ]
      }
     ]
    },
    "stateVersion": 1
   },
   {
    "id": "unity",
    "title": "The unity stone",
    "story": "A stone glows when your team works together without speaking. Three shapes appear on the wall. Oliver tries to make a triangle, but his ghostly elbows float through each other.",
    "after": "The unity stone glows brightly. Two stones are yours. A door creaks open to reveal three mysterious passages.",
    "reward": 1,
    "authored": true,
    "puzzle": {
     "type": "physical",
     "prompt": "Silently make these three shapes together. Try every shape.",
     "tasks": [
      "Make a triangle together using hands, bodies or a drawing.",
      "Make a star together.",
      "Make a heart together. Solo? Draw or act out all three shapes without speaking."
     ],
     "hints": [
      "Try pointing or using your hands to show your idea.",
      "Draw the shape if standing or stretching is uncomfortable."
     ],
     "solution": "Try each activity, then check its box.",
     "fixed": true,
     "activityHints": [
      "Try pointing or using your hands to show your idea.",
      "Draw the shape if standing or stretching is uncomfortable."
     ]
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 1
   },
   {
    "id": "courage",
    "title": "The courage stone",
    "story": "A message on the wall says: “To reach the courage stone, pass the clock first, then the bell, without passing the sleeping gargoyle.”\n\nOliver whispers, “That gargoyle snores louder than Grandpa.”",
    "after": "Door C leads to the courage stone. Four keys and three stones shine together. You hear Oliver’s family calling from across the castle moat. A magical platform rises out of the mist.",
    "reward": 1,
    "authored": true,
    "puzzle": {
     "type": "choice",
     "prompt": "Which door follows every instruction?",
     "options": [
      "Door A",
      "Door B",
      "Door C"
     ],
     "answers": [
      "Door C"
     ],
     "hints": [
      "Check which routes pass the clock before the bell.",
      "A correct route must also avoid the gargoyle."
     ],
     "solution": "Door C",
     "factClues": [
      "Door A: Clock → Bell → Gargoyle.",
      "Door B: Bell → Clock → Tower.",
      "Door C: Clock → Bell → Tower."
     ],
     "fixed": true,
     "activityHints": [
      "Check which routes pass the clock before the bell.",
      "A correct route must also avoid the gargoyle."
     ]
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 1
   },
   {
    "id": "escape-bridge",
    "title": "The escape bridge",
    "story": "Oliver and three family members need to cross on the magical platform.\n\n“Excellent,” says Grandma. “A flying bathmat!”",
    "after": "Everyone reaches the far bank safely. Grandma admires the platform. “Lovely. Does it come with a tap?”\n\nThree portals shimmer at the end of the passage.",
    "reward": 1,
    "authored": true,
    "puzzle": {
     "type": "crossing",
     "prompt": "Help every passenger reach the opposite bank. Select passengers on the platform’s bank, then send it across.",
     "items": [
      {
       "id": "oliver",
       "label": "Oliver",
       "icon": "👻",
       "weight": 2
      },
      {
       "id": "cousin",
       "label": "Cousin",
       "icon": "👻",
       "weight": 3
      },
      {
       "id": "grandma",
       "label": "Grandma",
       "icon": "👻",
       "weight": 4
      },
      {
       "id": "grandpa",
       "label": "Grandpa",
       "icon": "👻",
       "weight": 5
      }
     ],
     "maxPassengers": 2,
     "maxWeight": 7,
     "allowEmpty": false,
     "actionLabel": "Send platform across",
     "vehicleIcon": "🛸",
     "factClues": [
      "At most two passengers per crossing.",
      "The platform carries at most seven weight points.",
      "At least one passenger must be aboard on every crossing."
     ],
     "activityHints": [
      "Consider which passengers can share a crossing.",
      "Someone may need to bring the platform back.",
      "Try keeping a lighter passenger available to help with return trips."
     ],
     "vehicleKind": "platform",
     "fixed": true
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 1
   },
   {
    "id": "portal",
    "title": "The final portal",
    "story": "Oliver reads the instructions carved into the wall. “Please don't choose the one that turns us into furniture!”\n\nYour four keys and three stones are glowing. One last choice will break the curse.",
    "after": "Portal B swings open. Oliver’s family rushes through, carrying their favorite belongings.\n\n“Grandma! We don't need the bathtub!” cries Oliver.",
    "reward": 1,
    "authored": true,
    "puzzle": {
     "type": "choice",
     "prompt": "Which portal can free Oliver’s family?",
     "options": [
      "Portal A",
      "Portal B",
      "Portal C"
     ],
     "answers": [
      "Portal B"
     ],
     "hints": [
      "Find the portals that match the first clue.",
      "Check those portals against the second clue."
     ],
     "solution": "Portal B",
     "illustration": "portals",
     "portals": {
      "Portal A": [
       "Moon",
       "Sun"
      ],
      "Portal B": [
       "Moon",
       "Diamond"
      ],
      "Portal C": [
       "Star",
       "Diamond"
      ]
     },
     "factClues": [
      "The safe portal has a diamond.",
      "The safe portal does not have a star."
     ],
     "fixed": true,
     "activityHints": [
      "Find the portals that match the first clue.",
      "Check those portals against the second clue."
     ]
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 1
   }
  ],
  "storySequence": true
 },
 {
  "id": 22,
  "title": "Beta and the Delivery Disaster",
  "subtitle": "Solve the mystery of the town’s mixed-up packages.",
  "icon": "🤖",
  "color": "#477c9d",
  "rating": "Adventurer",
  "tier": "Adventurer",
  "guide": "Beta",
  "history": "“BETA!” shouts the baker. “I ordered strawberries, not muddy boots!”\n\nThe doctor gets a birthday cake. The mayor gets a squeaky rubber duck.\n\nBeta checks his list. “But it says everything was delivered perfectly!”",
  "ending": "Beta puts on his new hat.\n\nQUACK!\n\nA tiny rubber duck pops out of the top.\n\nThe mayor turns around. “Oh no! Another duck?”\n\n“Don’t worry,” says Beta. “This one’s mine!”",
  "reasoningID": "robot-rescue",
  "scenes": [
   {
    "id": "delivery-clues",
    "reward": 0,
    "puzzle": {
     "type": "inspection",
     "fixed": true,
     "prompt": "Where should Beta look for more clues?",
     "objects": [
      {
       "id": "boots-box",
       "label": "Baker’s box",
       "icon": "📦",
       "text": "Muddy boots! The box has these two marks.",
       "marks": [
        {
         "label": "Purple star",
         "color": "#7746ab",
         "kind": "star",
         "symbol": "★"
        },
        {
         "label": "Yellow ribbon",
         "color": "#b58710",
         "kind": "ribbon",
         "symbol": "★"
        }
       ]
      },
      {
       "id": "calendar",
       "label": "Calendar",
       "icon": "📅",
       "text": "The mayor’s birthday is Saturday. The duck race is Sunday."
      },
      {
       "id": "cake-box",
       "label": "Doctor’s box",
       "icon": "🎂",
       "text": "A birthday cake, with the same two marks on its box.",
       "marks": [
        {
         "label": "Purple star",
         "color": "#7746ab",
         "kind": "star",
         "symbol": "★"
        },
        {
         "label": "Yellow ribbon",
         "color": "#b58710",
         "kind": "ribbon",
         "symbol": "★"
        }
       ]
      },
      {
       "id": "notebook",
       "label": "Delivery notebook",
       "icon": "📓",
       "text": "Each shed uses its own pair of marks.",
       "records": [
        {
         "label": "Blue shed",
         "marks": [
          {
           "label": "Purple star",
           "color": "#7746ab",
           "kind": "star",
           "symbol": "★"
          },
          {
           "label": "Yellow ribbon",
           "color": "#b58710",
           "kind": "ribbon",
           "symbol": "★"
          }
         ]
        },
        {
         "label": "Red shed",
         "marks": [
          {
           "label": "Purple star",
           "color": "#7746ab",
           "kind": "star",
           "symbol": "★"
          },
          {
           "label": "Blue ribbon",
           "color": "#276ca6",
           "kind": "ribbon",
           "symbol": "★"
          }
         ]
        },
        {
         "label": "Green shed",
         "marks": [
          {
           "label": "Red star",
           "color": "#bc4747",
           "kind": "star",
           "symbol": "★"
          },
          {
           "label": "Yellow ribbon",
           "color": "#b58710",
           "kind": "ribbon",
           "symbol": "★"
          }
         ]
        }
       ]
      },
      {
       "id": "receipt",
       "label": "Shopping receipt",
       "icon": "🧾",
       "text": "Apples, pencils and jam."
      },
      {
       "id": "duck-box",
       "label": "Mayor’s box",
       "icon": "🦆",
       "text": "A squeaky rubber duck! Its box has these marks too.",
       "marks": [
        {
         "label": "Purple star",
         "color": "#7746ab",
         "kind": "star",
         "symbol": "★"
        },
        {
         "label": "Yellow ribbon",
         "color": "#b58710",
         "kind": "ribbon",
         "symbol": "★"
        }
       ]
      }
     ],
     "fields": [
      {
       "id": "shed",
       "label": "Which shed did the mixed-up packages come from?",
       "kind": "choice",
       "options": [
        {
         "id": "red",
         "label": "Red shed",
         "icon": "🏠"
        },
        {
         "id": "green",
         "label": "Green shed",
         "icon": "🏠"
        },
        {
         "id": "blue",
         "label": "Blue shed",
         "icon": "🏠"
        }
       ]
      }
     ],
     "answer": {
      "shed": "blue"
     },
     "hints": [
      "What do the wrong boxes have in common?",
      "Compare both marks with the delivery notebook."
     ],
     "displayMode": "single"
    },
    "title": "The Mixed-Up Packages",
    "story": "“BETA!” shouts the baker. “I ordered strawberries, not muddy boots!”\n\nThe doctor gets a birthday cake. The mayor gets a squeaky rubber duck.\n\nBeta checks his list. “But it says everything was delivered perfectly!”",
    "after": "All three wrong packages came from the blue shed.\n\n“Let’s look inside,” says Beta.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "22:0",
      "guide": "Beta",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "22:delivery-clues",
      "tier": "Adventurer",
      "guide": "Beta"
     }
    }
   },
   {
    "id": "robot-rescue",
    "title": "Beta Can’t Turn Right",
    "story": "Beta’s delivery bag is across a wall at the blue shed.\n\nHis right-turn button squeaks. “Oh dear. Forward and left still work!”",
    "after": "Inside the bag is a note from Pip: “I have the delivery-room key.”\n\n“Pip follows the same route every day,” says Beta. “Let’s find him!”",
    "reward": 3,
    "puzzle": {
     "type": "reasoning",
     "roomID": "robot-rescue"
    },
    "instruction": "",
    "widgetCopy": {
     "robotGoal": "Delivery bag",
     "robotGoalIcon": "🎒",
     "robotInstruction": "Help Beta reach the delivery bag using as few commands as possible. Beta starts facing right and can only move forward or turn left.",
     "turnQuestion": "How many left turns did Beta need?"
    },
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "22:0",
      "guide": "Detective Whiskers",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "22:robot-rescue",
      "tier": "Adventurer",
      "guide": "Detective Whiskers"
     }
    }
   },
   {
    "id": "patrol-clock",
    "title": "Catch That Robot!",
    "story": "Pip follows the same route every day. Beta needs to find him!",
    "after": "“Something strange happened during lunch,” says Pip. “I found some paper scraps on the table. Maybe you should look inside the delivery room.”\n\nHe gives Beta the key.",
    "reward": 3,
    "puzzle": {
     "type": "reasoning",
     "roomID": "patrol-clock"
    },
    "instruction": "Pip starts at A. He moves one step at a time along this repeating route.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "35:0",
      "guide": "Professor Pickles",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "35:patrol-clock",
      "tier": "Adventurer",
      "guide": "Professor Pickles"
     }
    },
    "widgetCopy": {
     "cycleQuestion": "Where will Pip be after 23 moves?",
     "stationLabel": ""
    }
   },
   {
    "id": "robot-rescue-followup-1",
    "title": "Lights in the Delivery Room",
    "story": "The delivery room is dark. Pip points to some toy-like light tiles.\n\n“Turn these until the line from the battery reaches the lamp.”",
    "after": "The lights come on. Beta sees returned parcels behind a locked shelf—and a lunch area beside the packing table.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "rotation",
     "prompt": "Turn the rune tiles to connect IN on the left to OUT on the right. Every touching edge must connect.",
     "ports": [
      [
       1,
       2
      ],
      [
       2,
       3
      ],
      [
       1,
       2
      ],
      [
       2,
       3
      ],
      [
       0,
       2
      ],
      [
       0,
       1
      ],
      [
       0,
       1
      ],
      [
       1,
       3
      ],
      [
       0,
       3
      ]
     ],
     "initial": [
      2,
      1,
      3,
      2,
      1,
      3,
      1,
      2,
      1
     ],
     "answer": [
      1,
      0,
      0,
      2,
      1,
      2,
      0,
      0,
      1
     ],
     "hints": [
      "Try a path through tiles 1, 4, 5, 6, and 9.",
      "Tile 1 needs a path to the left and down. Tile 9 needs a path up and right."
     ],
     "solution": "Use the repair spell to arrange a working path, then check it."
    },
    "widgetCopy": {
     "circuitIn": "🔋 Battery",
     "circuitOut": "💡 Lamp",
     "circuitOutOn": "💡 Lamp on",
     "showCircuitEndpoints": true
    },
    "presentationReplacements": [
     [
      "rune tiles",
      "light tiles"
     ],
     [
      "IN on the left",
      "the battery on the left"
     ],
     [
      "OUT on the right",
      "the lamp on the right"
     ]
    ],
    "generator": {
     "base": {
      "kind": "",
      "namespace": "22:1",
      "guide": "Detective Whiskers",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "22:robot-rescue-followup-1",
      "tier": "Adventurer",
      "guide": "Detective Whiskers"
     }
    },
    "instruction": "Tap the tiles to turn them. Make a connected path from the battery to the lamp."
   },
   {
    "id": "robot-rescue-followup-2",
    "title": "The Returned Parcels",
    "story": "Beta finds six returned parcels behind a locked shelf.\n\n“My scanner can read their tracking numbers, but its screen keeps going blank!”\n\nHelp Beta remember the numbers in order so he can unlock the shelf.",
    "after": "The shelf opens. Beta notices an address card with a sticky red stain.\n\n“Another clue!”",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "memory",
     "prompt": "Study these travel treasures, then hide them and recall their order. Type or tap the items.",
     "items": [
      "bandage",
      "bottle",
      "blanket",
      "brush",
      "badge"
     ],
     "answer": [
      "bandage",
      "bottle",
      "blanket",
      "brush",
      "badge"
     ],
     "memoryBank": [
      "bandage",
      "bottle",
      "blanket",
      "brush",
      "badge",
      "key",
      "moon",
      "bell",
      "leaf",
      "cup",
      "star",
      "hat",
      "shell",
      "apple",
      "frog",
      "cake"
     ],
     "solution": "bandage, bottle, blanket, brush, badge",
     "hints": [
      "Group items into pairs.",
      "Use a silly story."
     ]
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "22:2",
      "guide": "Detective Whiskers",
      "instructionSequence": true
     },
     "solo": {
      "namespace": "22:robot-rescue-followup-2",
      "kind": "number-recall",
      "story": "Beta’s delivery scanner shows the package numbers. Remember their order so every package reaches the right stop.",
      "level": {
       "count": 6,
       "min": 1,
       "max": 49,
       "mixed": true
      }
     },
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "22:robot-rescue-followup-2",
      "tier": "Adventurer",
      "guide": "Detective Whiskers"
     }
    }
   },
   {
    "id": "sticky-mystery",
    "reward": 0,
    "puzzle": {
     "type": "inspection",
     "fixed": true,
     "prompt": "Work out both parts of the mystery.",
     "objects": [
      {
       "id": "lunchbox",
       "label": "Jam jar",
       "icon": "🫙",
       "text": "An open jar of strawberry jam has tipped over on the packing table."
      },
      {
       "id": "clock",
       "label": "Weather report",
       "icon": "🌦️",
       "text": "Strong winds and heavy rain around lunchtime."
      },
      {
       "id": "packing-book",
       "label": "Packing notebook",
       "icon": "📓",
       "text": "All five packages were packed correctly this morning."
      },
      {
       "id": "pip-photo",
       "label": "Window",
       "icon": "🪟",
       "text": "The window was closed and locked all day. Everything underneath it is dry."
      },
      {
       "id": "labels",
       "label": "Address cards",
       "icon": "🏷️",
       "text": "The address cards have sticky red stains."
      },
      {
       "id": "delivery-list",
       "label": "Delivery checklist",
       "icon": "📋",
       "text": "Beta delivered every package to the address written on its card."
      },
      {
       "id": "wastebasket",
       "label": "Wastebasket",
       "icon": "🗑️",
       "text": "There is a banana peel and a broken pencil inside."
      },
      {
       "id": "pip-note",
       "label": "Pip’s note",
       "icon": "📝",
       "text": "I took the address cards off to clean the boxes. After cleaning, I put one card back on each box."
      }
     ],
     "fields": [
      {
       "id": "mixup",
       "label": "Why did the packages go to the wrong people?",
       "kind": "choice",
       "options": [
        {
         "id": "packed",
         "label": "The wrong things were packed.",
         "icon": "📦"
        },
        {
         "id": "ignored",
         "label": "Beta delivered them to the wrong addresses.",
         "icon": "🤖"
        },
        {
         "id": "labels",
         "label": "The address cards got mixed up.",
         "icon": "🏷️"
        }
       ]
      },
      {
       "id": "cause",
       "label": "What caused the problem with the address cards?",
       "kind": "choice",
       "options": [
        {
         "id": "wind",
         "label": "The wind blew them away.",
         "icon": "💨"
        },
        {
         "id": "rain",
         "label": "Rain made them wet.",
         "icon": "🌧️"
        },
        {
         "id": "jam",
         "label": "Jam spilled on them.",
         "icon": "🫙"
        }
       ]
      }
     ],
     "answer": {
      "mixup": "labels",
      "cause": "jam"
     },
     "hints": [
      "Have you inspected every object? Read all the clues carefully before deciding what happened.",
      "Read Pip’s note again. What did he do before and after cleaning the boxes?",
      "Compare the weather report, the window, the jam jar and the address cards. Which explanation fits all these clues?"
     ],
     "reveal": [
      {
       "icon": "🫙",
       "text": "Strawberry jam spills onto the address cards."
      },
      {
       "icon": "🏷️",
       "text": "Pip removes the cards to clean the boxes."
      },
      {
       "icon": "🤖",
       "text": "Pip puts the cards back on the wrong boxes."
      }
     ]
    },
    "title": "The Sticky Mystery",
    "story": "Beta looks around the delivery room.\n\n“The packages were supposed to go to the right people. What went wrong?”\n\nHelp Beta investigate!",
    "after": "“Oops!” says Pip. “Next time, I’m eating my lunch somewhere else!”",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "22:5",
      "guide": "Beta",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "22:sticky-mystery",
      "tier": "Adventurer",
      "guide": "Beta"
     }
    }
   },
   {
    "id": "correct-deliveries",
    "reward": 0,
    "puzzle": {
     "type": "small-assignment",
     "fixed": true,
     "layout": "slots",
     "activityVersion": "merger-v1|correct-deliveries",
     "prompt": "Give each customer the package they need.",
     "paletteLabel": "Choose a package",
     "placementInstruction": "Choose a package, then tap a customer.",
     "pieces": [
      {
       "id": "boots",
       "label": "Boots",
       "icon": "🥾"
      },
      {
       "id": "cake",
       "label": "Cake",
       "icon": "🎂"
      },
      {
       "id": "strawberries",
       "label": "Strawberries",
       "icon": "🍓"
      },
      {
       "id": "duck",
       "label": "Rubber duck",
       "icon": "🦆"
      },
      {
       "id": "bandages",
       "label": "Bandages",
       "icon": "🩹"
      }
     ],
     "spaces": [
      "Baker",
      "Doctor",
      "Mayor",
      "Gardener",
      "Toy shopkeeper"
     ],
     "answer": [
      "strawberries",
      "bandages",
      "cake",
      "boots",
      "duck"
     ],
     "factClues": [
      "The baker needs fresh fruit for cupcakes.",
      "The doctor treats little cuts.",
      "The mayor needs a birthday dessert to share.",
      "The gardener’s shoes are wet.",
      "The toy shopkeeper needs a squeaky toy."
     ],
     "activityHints": [
      "Read what each customer needs.",
      "Compare a package with the job it could do."
     ],
     "paletteHeading": "Packages",
     "spacesHeading": "Customers",
     "placementTarget": "a customer"
    },
    "title": "Special Delivery",
    "story": "“Now we can put everything right!” says Beta.\n\nMatch each package to the customer who needs it.",
    "after": "All five packages finally reach the right people.\n\nThe grateful toy shopkeeper gives Beta a special yellow hat as a thank-you gift.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "22:6",
      "guide": "Beta",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "22:correct-deliveries",
      "tier": "Adventurer",
      "guide": "Beta"
     }
    }
   }
  ],
  "storySequence": true
 },
 {
  "id": 4,
  "rating": "Explorer",
  "title": "The Lost City of Atlantis",
  "subtitle": "Explore the ruins and rescue the queen.",
  "icon": "🐙",
  "color": "#087fa2",
  "guide": "Coral the octopus",
  "ending": "All five fragments fit! The queen and nine sea creatures are safe, and the sea dragon’s curse dissolves into bubbles.",
  "history": "Collected five fragments, rescued the queen and all nine sea creatures, and freed the dragon.",
  "scenes": [
   {
    "id": "shells",
    "title": "The shell gates",
    "story": "Coral has eight arms but keeps losing count of her shells.",
    "reward": 3,
    "puzzle": {
     "type": "number",
     "prompt": "There are 5 rows of 4 shells. How many shells?",
     "answer": 20,
     "hints": [
      "Multiply rows by shells per row.",
      "5 × 4 = ?"
     ],
     "solution": "20"
    },
    "after": "The first fragments glow beneath the gates.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "shells",
      "namespace": "4:0",
      "guide": "Coral the octopus",
      "instructionSequence": false
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "4:shells",
      "tier": "Explorer",
      "guide": "Coral the octopus"
     }
    }
   },
   {
    "id": "rescue",
    "title": "Nine little friends",
    "story": "Nine sea creatures are waiting in three rescue bubbles.",
    "reward": 3,
    "puzzle": {
     "type": "number",
     "prompt": "9 creatures split equally among 3 bubbles. How many in each?",
     "answer": 3,
     "hints": [
      "Think: 3 × what = 9?",
      "Try 3 in every bubble."
     ],
     "solution": "3"
    },
    "after": "All nine creatures reach the queen safely.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "rescue",
      "namespace": "4:1",
      "guide": "Coral the octopus",
      "instructionSequence": false
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "4:rescue",
      "tier": "Explorer",
      "guide": "Coral the octopus"
     }
    }
   },
   {
    "id": "path",
    "title": "The glowing current",
    "story": "The final current follows five number stones.",
    "reward": 3,
    "puzzle": {
     "type": "number",
     "prompt": "Add the stones: 5 + 9 + 1 + 7 + 3 = ?",
     "answer": 25,
     "hints": [
      "Pair 9 + 1 and 7 + 3.",
      "That makes 10 + 10 + 5."
     ],
     "solution": "25"
    },
    "after": "Five fragments click into place.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "stone-sum",
      "namespace": "4:2",
      "guide": "Coral the octopus",
      "instructionSequence": false
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "4:path",
      "tier": "Explorer",
      "guide": "Coral the octopus"
     }
    }
   },
   {
    "id": "dragon",
    "title": "The Broken Rescue Rune",
    "story": "A sea dragon is trapped in a magical ribbon. Three broken stones hold the rune that can release it.\n\nCoral lays the fragments beside the ribbon’s number lock.",
    "reward": 1,
    "puzzle": {
     "type": "fragment-assembly",
     "fixed": true,
     "prompt": "Rotate the three stone fragments and rebuild the rune in the frame. What number does it reveal?",
     "columns": 1,
     "rows": 3,
     "pieces": [
      {
       "id": "A",
       "label": "Stone A",
       "pixels": [
        "....##...",
        "...##....",
        "..##....."
       ]
      },
      {
       "id": "B",
       "label": "Stone B",
       "pixels": [
        ".##......",
        ".##......",
        "........."
       ]
      },
      {
       "id": "C",
       "label": "Stone C",
       "pixels": [
        ".#######.",
        "......##.",
        ".....##.."
       ]
      }
     ],
     "initialTurns": {
      "A": 2,
      "B": 0,
      "C": 2
     },
     "targetRows": [
      ".#######.",
      "......##.",
      ".....##..",
      "....##...",
      "...##....",
      "..##.....",
      ".##......",
      ".##......",
      "........."
     ],
     "answer": "7",
     "answerMode": "numeric",
     "answerLabel": "Rune number",
     "colors": {
      "#": "#264e58"
     },
     "activityHints": [
      "Look for marks that continue across two stone edges.",
      "Try matching the long strokes before the short ones.",
      "Look at the whole rebuilt rune rather than one fragment."
     ],
     "tileWidth": 9,
     "tileHeight": 3,
     "allowedTurns": [
      0,
      2
     ]
    },
    "after": "The ribbon unravels. The freed dragon snorts happily—and blows an enormous bubble around itself!\n\nIt carries the city toward sunlight, bubble and all.",
    "authored": true,
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   }
  ]
 },
 {
  "id": 23,
  "title": "The Secret Under the Rugs",
  "subtitle": "Find the missing key beneath the rugs.",
  "icon": "🗝️",
  "color": "#497c78",
  "rating": "Adventurer",
  "tier": "Adventurer",
  "guide": "Professor Pickles",
  "history": "Detective Whiskers hears a tiny jingle under four overlapping rugs. A hotel guest has lost a key. Work out which rug can lift first without tugging the others.",
  "ending": "The key returns to its owner. Whiskers declares the mystery solved and requests a nap on the least mysterious rug.",
  "reasoningID": "carpet-clues",
  "scenes": [
   {
    "id": "carpet-clues",
    "title": "The Secret Under the Rugs",
    "story": "Detective Whiskers hears a tiny jingle under four overlapping rugs. A hotel guest has lost a key. Work out which rug can lift first without tugging the others.",
    "after": "The first puzzle is solved. Your new clue leads to the lost-property shelf.",
    "reward": 3,
    "puzzle": {
     "type": "reasoning",
     "roomID": "carpet-clues"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "23:0",
      "guide": "Professor Pickles",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "23:carpet-clues",
      "tier": "Adventurer",
      "guide": "Professor Pickles"
     }
    }
   },
   {
    "id": "carpet-clues-followup-1",
    "title": "The lost-property shelf",
    "story": "Study the objects found under the rugs before putting them away.",
    "after": "That challenge is complete. One more clue is waiting.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "memory",
     "prompt": "Study these travel treasures, then hide them and recall their order. Type or tap the items.",
     "items": [
      "spoon",
      "ribbon",
      "button",
      "coin",
      "feather"
     ],
     "answer": [
      "spoon",
      "ribbon",
      "button",
      "coin",
      "feather"
     ],
     "memoryBank": [
      "spoon",
      "ribbon",
      "button",
      "coin",
      "feather",
      "key",
      "moon",
      "bell",
      "leaf",
      "cup",
      "star",
      "hat",
      "shell",
      "apple",
      "frog",
      "cake"
     ],
     "solution": "spoon, ribbon, button, coin, feather",
     "hints": [
      "Group items into pairs.",
      "Use a silly story."
     ]
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "23:1",
      "guide": "Professor Pickles",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "layers",
      "args": [
       5,
       false
      ],
      "namespace": "23:carpet-clues-followup-1",
      "tier": "Adventurer",
      "level": 1
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "23:carpet-clues-followup-1",
      "tier": "Adventurer",
      "guide": "Professor Pickles"
     }
    }
   },
   {
    "id": "carpet-clues-followup-2",
    "title": "The hotel’s signposts",
    "story": "Four signposts must line up according to the caretaker’s clues.",
    "after": "The key returns to its owner. Whiskers declares the mystery solved and requests a nap on the least mysterious rug.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "sequence",
     "fixed": true,
     "prompt": "Arrange Lobby, Garden, Kitchen, Attic. Lobby is before Garden, but is not first. Attic is immediately after Kitchen. Garden is last. Type or tap the order.",
     "answer": [
      "Kitchen",
      "Attic",
      "Lobby",
      "Garden"
     ],
     "solution": "Kitchen, Attic, Lobby, Garden",
     "hints": [
      "Place fixed positions first.",
      "Treat the neighboring pair as one block."
     ],
     "audit": {
      "kind": "order",
      "names": [
       "Lobby",
       "Garden",
       "Kitchen",
       "Attic"
      ],
      "rules": {
       "before": [
        "Lobby",
        "Garden"
       ],
       "pair": [
        "Kitchen",
        "Attic"
       ],
       "notFirst": "Lobby",
       "last": "Garden"
      }
     }
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "23:2",
      "guide": "Professor Pickles",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "dates",
      "namespace": "23:carpet-clues-followup-2",
      "tier": "Adventurer",
      "level": 1
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "23:carpet-clues-followup-2",
      "tier": "Adventurer",
      "guide": "Professor Pickles"
     }
    }
   }
  ]
 },
 {
  "id": 24,
  "title": "The Upside-Down Palace",
  "subtitle": "Find the queen’s missing magic wand.",
  "icon": "🪸",
  "color": "#75609d",
  "rating": "Adventurer",
  "tier": "Adventurer",
  "guide": "Coral the octopus",
  "history": "The queen’s bed, furniture and breakfast are floating!\n\n“My magic wand is missing,” she cries. “It makes things float and leaves tiny silver stars.”\n\nCoral and Inspector Clack use a block model of the palace to find her bedroom from above.",
  "ending": "Everything finally returns to normal.\n\nThe queen sits down for dinner. Tilly’s toy train rolls happily across the floor.\n\n“Where’s my soup?” asks Inspector Clack.\n\nDRIP. DRIP. DRIP.\n\nEveryone looks up.\n\nClack’s hat is still floating on the ceiling — full of soup!",
  "reasoningID": "sky-castle",
  "scenes": [
   {
    "id": "sky-castle",
    "title": "A Bed on the Ceiling",
    "story": "The queen’s bed, furniture and breakfast are floating!\n\n“My magic wand is missing,” she cries. “It makes things float and leaves tiny silver stars.”\n\nCoral and Inspector Clack use a block model of the palace to find her bedroom from above.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "sky-castle"
    },
    "after": "The overhead picture leads them to the queen’s bedroom.\n\nClack ducks under a floating bed. “Breakfast in bed has gone too far!”\n\nTiny silver stars sparkle beside small wheel tracks.",
    "reward": 3,
    "authored": true,
    "instruction": "Photograph the palace model from above. Tap every square where a palace block would appear.",
    "widgetCopy": {
     "modelDescription": "Clack’s block model of the palace on a three-by-three floor plan.",
     "planHeading": "Palace model · numbers show block heights",
     "photoHeading": "Your picture from above"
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
      "tier": "Adventurer",
      "guide": "Coral the octopus"
     }
    }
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
     },
     "hints": [
      "Compare the trails with one clue at a time.",
      "The same trail must match both clues."
     ]
    },
    "after": "The stars and wheel tracks lead to a shell-shaped archway.\n\nA secret door blocks the way. Beside it, Coral finds a star chart.",
    "reward": 0,
    "authored": true,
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
      "tier": "Adventurer",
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
    "after": "The SEA door opens.\n\nInside, Tilly the turtle hides a toy train behind her shell.\n\n“I borrowed the wand to make my train fly,” she says. “Oops. I made the whole palace float!”\n\nShe points to a high shelf. “The wand landed up there!”",
    "reward": 3,
    "authored": true,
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
      "tier": "Adventurer",
      "guide": "Coral the octopus"
     }
    }
   },
   {
    "id": "temple-blocks",
    "title": "The Wand on the Shelf",
    "story": "Tilly cannot reach the high shelf.\n\nShe finds a plan for toy-block steps, but one stack is too low. Coral helps her finish the staircase.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "temple-blocks"
    },
    "after": "Tilly climbs the toy steps and reaches the wand.\n\n“Next time, I’ll ask first,” she says.\n\n“Especially before flying the breakfast,” says Clack.",
    "reward": 3,
    "authored": true,
    "instruction": "",
    "widgetCopy": {
     "repairHeading": "1. Build the ★ stack",
     "repairInstruction": "Turn the models to look from different sides. Add or remove cubes from the ★ stack to match Tilly’s plan.",
     "targetLabel": "Tilly’s plan",
     "currentLabel": "Your toy staircase",
     "countInstruction": "How many cubes are in your finished staircase? Remember to count the hidden cubes too."
    },
    "hints": [
     "Turn both models and compare the ★ stack from different sides.",
     "Count one stack at a time, including cubes hidden behind or underneath other cubes."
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
      "tier": "Adventurer",
      "guide": "Coral the octopus"
     }
    }
   },
   {
    "id": "palace-safety-order",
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
     "hints": [
      "Look for something that needs a safe place to land.",
      "Think about what must already be in place before someone can sit down to eat."
     ]
    },
    "after": "Everything finally returns to normal.\n\nThe queen sits down for dinner. Tilly’s toy train rolls happily across the floor.\n\n“Where’s my soup?” asks Inspector Clack.\n\nDRIP. DRIP. DRIP.\n\nEveryone looks up.\n\nClack’s hat is still floating on the ceiling — full of soup!",
    "reward": 0,
    "authored": true,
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
      "tier": "Adventurer",
      "guide": "Coral the octopus"
     }
    }
   }
  ],
  "storyPilot": true
 },
 {
  "id": 5,
  "version": 2,
  "title": "The Candy Kingdom",
  "rating": "Adventurer",
  "subtitle": "Six magical candies. One very lonely king.",
  "icon": "🍭",
  "color": "#be557c",
  "guide": "Peppermint Pip",
  "history": "Collected six Rainbow Candies, rescued Princess Sugar and twelve cookie villagers, and broke the Chocolate King’s curse.",
  "ending": "The rainbow carries you to Princess Sugar. The last lock melts and she steps free! The twelve cookie villagers rush to the palace to celebrate.\n\nThe Chocolate King laughs for the first time in ages. His crown shines, and the curse breaks completely.\n\nProfessor Sourpants tries one last sour spell. POP! He turns into a grumpy little lemon.\n\n“I'm not sour!” he squeaks. “I'm just VERY disappointed!”\n\nLEGENDARY VICTORY — all six magical candies found, Princess Sugar and all twelve cookie villagers safe.",
  "scenes": [
   {
    "id": "candies",
    "title": "The red Rainbow Candy",
    "story": "You step through a sugar gate into a kingdom of candy trees and chocolate rivers. Peppermint Pip runs up to you.\n\n“Professor Sourpants has cursed the Chocolate King’s crown! Princess Sugar and twelve cookie villagers are missing. Find six Rainbow Candies to reach them.”\n\nA red candy glows inside a castle lock.",
    "after": "CLICK! The red Rainbow Candy drops into your hands.\n\n1 of 6 Rainbow Candies found. A secret passage leads into the royal pantry.",
    "reward": 1,
    "authored": true,
    "puzzle": {
     "type": "number",
     "fixed": true,
     "prompt": "Open the lock: 6 × 4 + 9 = ?",
     "answer": 33,
     "solution": "33",
     "hints": [
      "Multiply before adding.",
      "Find 6 × 4 first, then add 9."
     ],
     "activityHints": [
      "Multiply before adding.",
      "Find 6 × 4 first, then add 9."
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "number",
       "fixed": true,
       "prompt": "Open the lock: 6 × 4 + 9 = ?",
       "answer": 33,
       "solution": "33",
       "hints": [
        "Multiply before adding.",
        "Find 6 × 4 first, then add 9."
       ],
       "activityHints": [
        "Multiply before adding.",
        "Find 6 × 4 first, then add 9."
       ]
      },
      {
       "type": "number",
       "fixed": true,
       "prompt": "Open the lock: 5 × 3 + 7 = ?",
       "answer": 22,
       "solution": "22",
       "hints": [
        "Multiply before adding.",
        "Find 5 × 3 first, then add 7."
       ],
       "activityHints": [
        "Multiply before adding.",
        "Find 5 × 3 first, then add 7."
       ]
      },
      {
       "type": "number",
       "fixed": true,
       "prompt": "Open the lock: 4 × 7 + 6 = ?",
       "answer": 34,
       "solution": "34",
       "hints": [
        "Multiply before adding.",
        "Find 4 × 7 first, then add 6."
       ],
       "activityHints": [
        "Multiply before adding.",
        "Find 4 × 7 first, then add 6."
       ]
      },
      {
       "type": "number",
       "fixed": true,
       "prompt": "Open the lock: 3 × 8 + 5 = ?",
       "answer": 29,
       "solution": "29",
       "hints": [
        "Multiply before adding.",
        "Find 3 × 8 first, then add 5."
       ],
       "activityHints": [
        "Multiply before adding.",
        "Find 3 × 8 first, then add 5."
       ]
      },
      {
       "type": "number",
       "fixed": true,
       "prompt": "Open the lock: 6 × 3 + 8 = ?",
       "answer": 26,
       "solution": "26",
       "hints": [
        "Multiply before adding.",
        "Find 6 × 3 first, then add 8."
       ],
       "activityHints": [
        "Multiply before adding.",
        "Find 6 × 3 first, then add 8."
       ]
      }
     ]
    },
    "stateVersion": 1
   },
   {
    "id": "memory",
    "title": "The royal pantry",
    "story": "The pantry door will open only for someone who remembers its twelve labels. Pip finds a shelf of jars. “Please don't eat the clues!”",
    "after": "The pantry opens! Two more Rainbow Candies—a blue mint and a green jelly—are hidden behind the jars.\n\n3 of 6 Rainbow Candies found. Pip spots a diary with its pages mixed up.",
    "reward": 1,
    "authored": true,
    "puzzle": {
     "type": "memory",
     "prompt": "Study all 12 objects in order. Hide them, then tap the cards in the same order. You can look again whenever you need to.",
     "items": [
      "apple",
      "cake",
      "pear",
      "mint",
      "plum",
      "bun",
      "lime",
      "jam",
      "fig",
      "nut",
      "tea",
      "pie"
     ],
     "answer": [
      "apple",
      "cake",
      "pear",
      "mint",
      "plum",
      "bun",
      "lime",
      "jam",
      "fig",
      "nut",
      "tea",
      "pie"
     ],
     "options": [
      "apple",
      "cake",
      "pear",
      "mint",
      "plum",
      "bun",
      "lime",
      "jam",
      "fig",
      "nut",
      "tea",
      "pie"
     ],
     "hints": [
      "Make little groups of three or four objects in your mind.",
      "Picture the objects together in a silly story, then try again."
     ],
     "solution": "apple, cake, pear, mint, plum, bun, lime, jam, fig, nut, tea, pie",
     "fixed": true,
     "activityHints": [
      "Make little groups of three or four objects in your mind.",
      "Picture the objects together in a silly story, then try again."
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "memory",
       "prompt": "Study all 12 objects in order. Hide them, then tap the cards in the same order. You can look again whenever you need to.",
       "items": [
        "apple",
        "cake",
        "pear",
        "mint",
        "plum",
        "bun",
        "lime",
        "jam",
        "fig",
        "nut",
        "tea",
        "pie"
       ],
       "answer": [
        "apple",
        "cake",
        "pear",
        "mint",
        "plum",
        "bun",
        "lime",
        "jam",
        "fig",
        "nut",
        "tea",
        "pie"
       ],
       "options": [
        "apple",
        "cake",
        "pear",
        "mint",
        "plum",
        "bun",
        "lime",
        "jam",
        "fig",
        "nut",
        "tea",
        "pie"
       ],
       "hints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ],
       "solution": "apple, cake, pear, mint, plum, bun, lime, jam, fig, nut, tea, pie",
       "fixed": true,
       "activityHints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ]
      },
      {
       "type": "memory",
       "prompt": "Study all 12 objects in order. Hide them, then tap the cards in the same order. You can look again whenever you need to.",
       "items": [
        "tea",
        "mint",
        "apple",
        "pear",
        "jam",
        "pie",
        "cake",
        "nut",
        "bun",
        "plum",
        "lime",
        "fig"
       ],
       "answer": [
        "tea",
        "mint",
        "apple",
        "pear",
        "jam",
        "pie",
        "cake",
        "nut",
        "bun",
        "plum",
        "lime",
        "fig"
       ],
       "options": [
        "apple",
        "cake",
        "pear",
        "mint",
        "plum",
        "bun",
        "lime",
        "jam",
        "fig",
        "nut",
        "tea",
        "pie"
       ],
       "hints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ],
       "solution": "tea, mint, apple, pear, jam, pie, cake, nut, bun, plum, lime, fig",
       "fixed": true,
       "activityHints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ]
      },
      {
       "type": "memory",
       "prompt": "Study all 12 objects in order. Hide them, then tap the cards in the same order. You can look again whenever you need to.",
       "items": [
        "jam",
        "nut",
        "apple",
        "lime",
        "mint",
        "pear",
        "pie",
        "tea",
        "plum",
        "bun",
        "cake",
        "fig"
       ],
       "answer": [
        "jam",
        "nut",
        "apple",
        "lime",
        "mint",
        "pear",
        "pie",
        "tea",
        "plum",
        "bun",
        "cake",
        "fig"
       ],
       "options": [
        "apple",
        "cake",
        "pear",
        "mint",
        "plum",
        "bun",
        "lime",
        "jam",
        "fig",
        "nut",
        "tea",
        "pie"
       ],
       "hints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ],
       "solution": "jam, nut, apple, lime, mint, pear, pie, tea, plum, bun, cake, fig",
       "fixed": true,
       "activityHints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ]
      },
      {
       "type": "memory",
       "prompt": "Study all 12 objects in order. Hide them, then tap the cards in the same order. You can look again whenever you need to.",
       "items": [
        "tea",
        "cake",
        "nut",
        "mint",
        "pie",
        "lime",
        "fig",
        "bun",
        "jam",
        "pear",
        "plum",
        "apple"
       ],
       "answer": [
        "tea",
        "cake",
        "nut",
        "mint",
        "pie",
        "lime",
        "fig",
        "bun",
        "jam",
        "pear",
        "plum",
        "apple"
       ],
       "options": [
        "apple",
        "cake",
        "pear",
        "mint",
        "plum",
        "bun",
        "lime",
        "jam",
        "fig",
        "nut",
        "tea",
        "pie"
       ],
       "hints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ],
       "solution": "tea, cake, nut, mint, pie, lime, fig, bun, jam, pear, plum, apple",
       "fixed": true,
       "activityHints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ]
      },
      {
       "type": "memory",
       "prompt": "Study all 12 objects in order. Hide them, then tap the cards in the same order. You can look again whenever you need to.",
       "items": [
        "pie",
        "bun",
        "tea",
        "plum",
        "fig",
        "nut",
        "lime",
        "pear",
        "apple",
        "jam",
        "cake",
        "mint"
       ],
       "answer": [
        "pie",
        "bun",
        "tea",
        "plum",
        "fig",
        "nut",
        "lime",
        "pear",
        "apple",
        "jam",
        "cake",
        "mint"
       ],
       "options": [
        "apple",
        "cake",
        "pear",
        "mint",
        "plum",
        "bun",
        "lime",
        "jam",
        "fig",
        "nut",
        "tea",
        "pie"
       ],
       "hints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ],
       "solution": "pie, bun, tea, plum, fig, nut, lime, pear, apple, jam, cake, mint",
       "fixed": true,
       "activityHints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ]
      },
      {
       "type": "memory",
       "prompt": "Study all 12 objects in order. Hide them, then tap the cards in the same order. You can look again whenever you need to.",
       "items": [
        "pie",
        "jam",
        "mint",
        "tea",
        "pear",
        "lime",
        "cake",
        "plum",
        "apple",
        "nut",
        "fig",
        "bun"
       ],
       "answer": [
        "pie",
        "jam",
        "mint",
        "tea",
        "pear",
        "lime",
        "cake",
        "plum",
        "apple",
        "nut",
        "fig",
        "bun"
       ],
       "options": [
        "apple",
        "cake",
        "pear",
        "mint",
        "plum",
        "bun",
        "lime",
        "jam",
        "fig",
        "nut",
        "tea",
        "pie"
       ],
       "hints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ],
       "solution": "pie, jam, mint, tea, pear, lime, cake, plum, apple, nut, fig, bun",
       "fixed": true,
       "activityHints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ]
      }
     ]
    },
    "stateVersion": 1
   },
   {
    "id": "diary",
    "title": "The mixed-up royal diary",
    "story": "Four loose pages tumble out of the royal diary. “Someone has scrambled the king’s memories!” says Pip.",
    "after": "The pages glow, revealing a yellow lemon drop.\n\n4 of 6 Rainbow Candies found. The diary also reveals that the king’s birthday guests never arrived. A trail of cookie crumbs leads onward.",
    "reward": 1,
    "authored": true,
    "puzzle": {
     "type": "sequence",
     "prompt": "Put the diary pages in time order, from earliest to latest.",
     "options": [
      "A",
      "B",
      "C",
      "D"
     ],
     "answer": [
      "B",
      "D",
      "C",
      "A"
     ],
     "solution": "B, D, C, A",
     "factClues": [
      "A — After waiting all evening, the king put his untouched cake away.",
      "B — The royal baker finished making the birthday cake.",
      "C — The king waited for guests after the invitations went out.",
      "D — Once the cake was ready, the invitations went out."
     ],
     "hints": [
      "Look for what had to happen before the invitations were sent.",
      "The king waited for guests after the invitations went out. What happened after the wait?"
     ],
     "fixed": true,
     "activityHints": [
      "Look for what had to happen before the invitations were sent.",
      "The king waited for guests after the invitations went out. What happened after the wait?"
     ]
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 1
   },
   {
    "id": "silent-cookie",
    "title": "The silent cookie challenge",
    "story": "A tiny cookie guard blocks the passage. “Sourpants enchanted the floor. Talking makes it squeak!”\n\nThe guard holds up an orange candy. Show that your team can communicate quietly.",
    "after": "The guard giggles silently and hands you the orange twist.\n\n5 of 6 Rainbow Candies found. From behind three doors you hear twelve cookie villagers calling for help.",
    "reward": 1,
    "authored": true,
    "puzzle": {
     "type": "physical",
     "prompt": "Complete the silent cookie challenge without speaking.",
     "tasks": [
      "Silently pretend to mix cookie dough and shape one cookie.",
      "Use gestures to show a teammate which cookie shape you made. Alone? Draw the shape, then act it out.",
      "Silently pretend to share cookies with everyone."
     ],
     "hints": [
      "Try circles, stars or hearts.",
      "Point, draw or gesture instead of speaking."
     ],
     "solution": "Try each activity, then check its box.",
     "fixed": true,
     "activityHints": [
      "Try circles, stars or hearts.",
      "Point, draw or gesture instead of speaking."
     ]
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 1
   },
   {
    "id": "rescue",
    "title": "The twelve missing villagers",
    "story": "Four cookie villagers are trapped in each of three rooms. Pip finds three keys: Star, Heart and Moon. The room doors have been scrambled by Sourpants’ magic. Place each key in the right lock to free everyone.",
    "after": "The three doors spring open, and all twelve cookie villagers hurry out! They give you the last Rainbow Candy: a purple jellybean.\n\n6 of 6 Rainbow Candies found. 12 of 12 villagers safe.\n\nA villager whispers, “Princess Sugar is beyond the rainbow bridge. The king hasn’t smiled since Sourpants spoiled his birthday.”",
    "reward": 1,
    "authored": true,
    "puzzle": {
     "type": "small-assignment",
     "activityVersion": 1,
     "layout": "slots",
     "spaceLayout": "row",
     "pieces": [
      {
       "id": "star",
       "label": "Star",
       "icon": "⭐"
      },
      {
       "id": "heart",
       "label": "Heart",
       "icon": "💗"
      },
      {
       "id": "moon",
       "label": "Moon",
       "icon": "🌙"
      }
     ],
     "spaces": [
      "Room 1",
      "Room 2",
      "Room 3"
     ],
     "answer": [
      "moon",
      "star",
      "heart"
     ],
     "prompt": "Use the clues to put one key at each room.",
     "factClues": [
      "The Star key opens the middle room.",
      "The Heart key opens a room to the right of the Moon key."
     ],
     "placementInstruction": "Choose a key, then tap a room. Rooms are numbered from left to right.",
     "activityHints": [
      "Place the key whose exact room you know first.",
      "There are two rooms left. Which key must be farther right?"
     ],
     "paletteHeading": "Keys",
     "paletteLabel": "Choose a key",
     "spacesHeading": "Rooms, left to right",
     "placementTarget": "a room",
     "fixed": true
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 1
   },
   {
    "id": "party",
    "title": "The Chocolate King’s birthday",
    "story": "At the palace, the Chocolate King sits alone. His crown is dark, and a tiny birthday cake has one unlit candle.\n\n“Everyone ran away,” he sighs. “Even my birthday has been cursed.” Pip realizes the crown feeds on the king’s loneliness. Six magical candies are not enough on their own.\n\nLet's make him a birthday party he will remember!",
    "after": "The king laughs and blows out his imaginary candles. His crown lights up, and the six candies float into the air.\n\n“Thank you!” he says. “Now the bridge can wake up. Princess Sugar is waiting!”",
    "reward": 1,
    "authored": true,
    "puzzle": {
     "type": "physical",
     "prompt": "Throw the Chocolate King a pretend birthday party. Make up your own ideas!",
     "tasks": [
      "Pretend to make or draw a birthday cake for the king.",
      "Sing, say or draw a birthday greeting. You may invent a silly birthday song.",
      "Invite the king and everyone on your team to join the party. Playing alone? Give each pretend guest a welcome."
     ],
     "hints": [
      "Any cake shape, greeting or song is fine. Make it yours.",
      "Think of one thing that would make the king feel included."
     ],
     "solution": "Try each activity, then check its box.",
     "fixed": true,
     "activityHints": [
      "Any cake shape, greeting or song is fine. Make it yours.",
      "Think of one thing that would make the king feel included."
     ]
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 1
   },
   {
    "id": "rainbow",
    "title": "The rainbow bridge",
    "story": "Professor Sourpants blocks the bridge. “Nobody shall cross my perfectly sour rainbow!”\n\nThe six magical candies float beside six empty lights. Pip finds a royal recipe telling you where to place each color.",
    "after": "The six lights blaze in the right order. The bridge carries you toward Princess Sugar. Professor Sourpants waves his wand wildly, but the rainbow is already stronger than his curse.",
    "reward": 1,
    "authored": true,
    "puzzle": {
     "type": "sequence",
     "prompt": "Tap all six colors in the correct order to light the bridge.",
     "options": [
      "Orange",
      "Blue",
      "Green",
      "Red",
      "Yellow",
      "Purple"
     ],
     "answer": [
      "Orange",
      "Blue",
      "Green",
      "Red",
      "Yellow",
      "Purple"
     ],
     "optionLabels": {
      "Orange": "🟠 Orange",
      "Blue": "🔵 Blue",
      "Green": "🟢 Green",
      "Red": "🔴 Red",
      "Yellow": "🟡 Yellow",
      "Purple": "🟣 Purple"
     },
     "factClues": [
      "Orange is first. Blue comes immediately after Orange.",
      "Green comes immediately before Red.",
      "Yellow comes immediately before Purple. Purple is last."
     ],
     "hints": [
      "Place the first pair and the last pair.",
      "Fit the remaining pair into the middle."
     ],
     "solution": "Orange, Blue, Green, Red, Yellow, Purple",
     "fixed": true,
     "activityHints": [
      "Place the first pair and the last pair.",
      "Fit the remaining pair into the middle."
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "sequence",
       "prompt": "Tap all six colors in the correct order to light the bridge.",
       "options": [
        "Orange",
        "Blue",
        "Green",
        "Red",
        "Yellow",
        "Purple"
       ],
       "answer": [
        "Orange",
        "Blue",
        "Green",
        "Red",
        "Yellow",
        "Purple"
       ],
       "optionLabels": {
        "Orange": "🟠 Orange",
        "Blue": "🔵 Blue",
        "Green": "🟢 Green",
        "Red": "🔴 Red",
        "Yellow": "🟡 Yellow",
        "Purple": "🟣 Purple"
       },
       "factClues": [
        "Orange is first. Blue comes immediately after Orange.",
        "Green comes immediately before Red.",
        "Yellow comes immediately before Purple. Purple is last."
       ],
       "hints": [
        "Place the first pair and the last pair.",
        "Fit the remaining pair into the middle."
       ],
       "solution": "Orange, Blue, Green, Red, Yellow, Purple",
       "fixed": true,
       "activityHints": [
        "Place the first pair and the last pair.",
        "Fit the remaining pair into the middle."
       ]
      },
      {
       "type": "sequence",
       "prompt": "Tap all six colors in the correct order to light the bridge.",
       "options": [
        "Orange",
        "Blue",
        "Green",
        "Red",
        "Yellow",
        "Purple"
       ],
       "answer": [
        "Blue",
        "Yellow",
        "Red",
        "Purple",
        "Orange",
        "Green"
       ],
       "optionLabels": {
        "Orange": "🟠 Orange",
        "Blue": "🔵 Blue",
        "Green": "🟢 Green",
        "Red": "🔴 Red",
        "Yellow": "🟡 Yellow",
        "Purple": "🟣 Purple"
       },
       "factClues": [
        "Blue is first. Yellow comes immediately after Blue.",
        "Red comes immediately before Purple.",
        "Orange comes immediately before Green. Green is last."
       ],
       "hints": [
        "Place the first pair and the last pair.",
        "Fit the remaining pair into the middle."
       ],
       "solution": "Blue, Yellow, Red, Purple, Orange, Green",
       "fixed": true,
       "activityHints": [
        "Place the first pair and the last pair.",
        "Fit the remaining pair into the middle."
       ]
      },
      {
       "type": "sequence",
       "prompt": "Tap all six colors in the correct order to light the bridge.",
       "options": [
        "Orange",
        "Blue",
        "Green",
        "Red",
        "Yellow",
        "Purple"
       ],
       "answer": [
        "Green",
        "Orange",
        "Purple",
        "Blue",
        "Red",
        "Yellow"
       ],
       "optionLabels": {
        "Orange": "🟠 Orange",
        "Blue": "🔵 Blue",
        "Green": "🟢 Green",
        "Red": "🔴 Red",
        "Yellow": "🟡 Yellow",
        "Purple": "🟣 Purple"
       },
       "factClues": [
        "Green is first. Orange comes immediately after Green.",
        "Purple comes immediately before Blue.",
        "Red comes immediately before Yellow. Yellow is last."
       ],
       "hints": [
        "Place the first pair and the last pair.",
        "Fit the remaining pair into the middle."
       ],
       "solution": "Green, Orange, Purple, Blue, Red, Yellow",
       "fixed": true,
       "activityHints": [
        "Place the first pair and the last pair.",
        "Fit the remaining pair into the middle."
       ]
      },
      {
       "type": "sequence",
       "prompt": "Tap all six colors in the correct order to light the bridge.",
       "options": [
        "Orange",
        "Blue",
        "Green",
        "Red",
        "Yellow",
        "Purple"
       ],
       "answer": [
        "Yellow",
        "Purple",
        "Orange",
        "Green",
        "Blue",
        "Red"
       ],
       "optionLabels": {
        "Orange": "🟠 Orange",
        "Blue": "🔵 Blue",
        "Green": "🟢 Green",
        "Red": "🔴 Red",
        "Yellow": "🟡 Yellow",
        "Purple": "🟣 Purple"
       },
       "factClues": [
        "Yellow is first. Purple comes immediately after Yellow.",
        "Orange comes immediately before Green.",
        "Blue comes immediately before Red. Red is last."
       ],
       "hints": [
        "Place the first pair and the last pair.",
        "Fit the remaining pair into the middle."
       ],
       "solution": "Yellow, Purple, Orange, Green, Blue, Red",
       "fixed": true,
       "activityHints": [
        "Place the first pair and the last pair.",
        "Fit the remaining pair into the middle."
       ]
      }
     ]
    },
    "stateVersion": 1
   }
  ],
  "storySequence": true
 },
 {
  "id": 43,
  "rating": "Adventurer",
  "title": "The Gingerbread Army",
  "subtitle": "Stop an army of mischievous cookies before they eat the kingdom.",
  "icon": "🍭",
  "color": "#be557c",
  "guide": "Peppermint Pip",
  "ending": "The gingerbread soldiers suddenly stop marching.\n\nTheir tiny general salutes the Chocolate King.\n\n“Your Majesty, we surrender!”\n\nThe king smiles. “Excellent. Who would like a cookie?”\n\nEvery gingerbread soldier screams and runs away.\n\n“Ordinary cookies!” calls the king. “I meant ordinary cookies!”\n\nThe general peeks out from behind a teapot. “We’ll just have the milk.”",
  "history": "Chased the gingerbread army, found the stolen sweets and repaired the Chocolate King’s crown.",
  "scenes": [
   {
    "id": "candies",
    "title": "The Gingerbread Invasion",
    "story": "An army of gingerbread cookies has escaped from the royal kitchen!\n\n“LEFT CRUMB! RIGHT CRUMB!” shouts their tiny general. The soldiers march toward the palace, stealing sweets along the way.\n\nPip must light six candy lanterns to open a shortcut and catch them.",
    "reward": 2,
    "puzzle": {
     "type": "number",
     "prompt": "There are 18 candies and 6 lanterns. Put the same number in each. How many per lantern?",
     "answer": 3,
     "hints": [
      "18 ÷ 6 = ?",
      "6 × 3 = 18."
     ],
     "solution": "3"
    },
    "after": "The lanterns light a trail of tiny cookie footprints.\n\nOne soldier marches straight into a lamppost. “Watch where you’re standing!” he tells it.\n\nPip follows the crumbs to three passages.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "candies",
      "namespace": "5:0",
      "guide": "Peppermint Pip",
      "instructionSequence": false
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "context": [
       "candies",
       "lantern bags"
      ],
      "candy": true,
      "namespace": "5:candies",
      "tier": "Adventurer",
      "guide": "Peppermint Pip"
     }
    }
   },
   {
    "id": "gingerbread-trail",
    "title": "The Sticky Footprints",
    "story": "The gingerbread army has vanished down one of three passages. Pip must find its route to the palace.\n\nPip examines the entrances. “Even a biscuit leaves clues!”",
    "after": "Pip follows the syrupy, star-shaped trail to the royal pantry.\n\nA cookie boot disappears through the door. CLICK! A password lock snaps shut behind it.",
    "reward": 1,
    "authored": true,
    "generator": {
     "fixed": true
    },
    "puzzle": {
     "type": "inspection",
     "fixed": true,
     "displayMode": "single",
     "prompt": "Which passage did the gingerbread army take?",
     "objects": [
      {
       "id": "floor-sample",
       "label": "Floor sample",
       "icon": "👣",
       "text": "The fresh footprints contain sticky golden syrup."
      },
      {
       "id": "witness-note",
       "label": "Witness note",
       "icon": "📝",
       "text": "A witness saw that the soldiers’ boots had tiny star-shaped soles."
      },
      {
       "id": "royal-pantry",
       "label": "Royal pantry entrance",
       "icon": "🚪",
       "text": "Sticky golden syrup and star-shaped footprints."
      },
      {
       "id": "sugar-shed",
       "label": "Sugar shed entrance",
       "icon": "🏚️",
       "text": "Sticky golden syrup and round footprints."
      },
      {
       "id": "flour-mill",
       "label": "Flour mill entrance",
       "icon": "🌾",
       "text": "Dry flour and star-shaped footprints."
      },
      {
       "id": "kitchen-bell",
       "label": "Kitchen bell",
       "icon": "🔔",
       "text": "The bell rang just before breakfast."
      }
     ],
     "fields": [
      {
       "id": "passage",
       "label": "Choose a passage",
       "kind": "choice",
       "options": [
        {
         "id": "royal-pantry",
         "label": "Royal pantry",
         "icon": "🚪"
        },
        {
         "id": "sugar-shed",
         "label": "Sugar shed",
         "icon": "🏚️"
        },
        {
         "id": "flour-mill",
         "label": "Flour mill",
         "icon": "🌾"
        }
       ]
      }
     ],
     "answer": {
      "passage": "royal-pantry"
     },
     "activityHints": [
      "Have you inspected the objects? Look for clues about the soldiers’ footprints.",
      "Compare what the floor sample and witness note tell you.",
      "An entrance must match both clues, not just one."
     ]
    }
   },
   {
    "id": "memory",
    "title": "The Royal Pantry Password",
    "story": "The pantry door needs a secret three-letter word. Its recipe cards hold the clues.\n\nFrom inside comes a tiny voice: “No grown-ups! Or spoons!”",
    "reward": 3,
    "puzzle": {
     "type": "memory",
     "prompt": "Look at the objects. Say them together, then hide them and recall them in order. You can look again anytime.",
     "items": [
      "apple",
      "cake",
      "pear",
      "mint",
      "plum",
      "bun",
      "lime",
      "jam",
      "fig",
      "nut",
      "tea",
      "pie"
     ],
     "answer": [
      "apple",
      "cake",
      "pear",
      "mint",
      "plum",
      "bun",
      "lime",
      "jam",
      "fig",
      "nut",
      "tea",
      "pie"
     ],
     "hints": [
      "Group the objects into pairs.",
      "The first two are apple and cake."
     ],
     "solution": "apple, cake, pear, mint, plum, bun, lime, jam, fig, nut, tea, pie"
    },
    "after": "Inside, Pip finds a note from the royal baker:\n\n“The cookies stole three magical sweets from the Chocolate King’s crown. The damaged crown is bringing the gingerbread to life! Put the sweets back to stop the enchantment.”\n\nThe army has retreated behind two locked candy vaults. A goblin’s key stall stands outside.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "5:1",
      "guide": "Peppermint Pip",
      "instructionSequence": false
     },
     "solo": {
      "namespace": "5:memory",
      "kind": "pantry"
     },
     "variation": {
      "family": "variety",
      "kind": "word",
      "namespace": "5:memory",
      "tier": "Adventurer",
      "level": 1
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "5:memory",
      "tier": "Adventurer",
      "guide": "Peppermint Pip"
     }
    }
   },
   {
    "id": "goblin-market",
    "title": "The Goblin’s Two Keys",
    "story": "“Two vaults, two keys,” says the goblin. “And absolutely NO paying in crumbs.”\n\nPip opens the expedition’s gem purse. Trade carefully to get both keys.",
    "after": "CLACK! CLACK! Both vaults open.\n\nThe cookies race through a fountain beyond them, leaving it clogged with sticky candy.\n\nA soldier writes WE WERE NEVER HERE in the syrup.",
    "reward": 3,
    "puzzle": {
     "type": "reasoning",
     "roomID": "goblin-market"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "25:0",
      "guide": "Mango the monkey",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "25:goblin-market",
      "tier": "Adventurer",
      "guide": "Mango the monkey"
     }
    }
   },
   {
    "id": "goblin-market-followup-1",
    "title": "The Sticky Candy Fountain",
    "story": "The fountain blocks the way to the royal kitchen. Exactly two litres of water will wash the sticky candy away.\n\nPip finds two unmarked containers. “Let’s clear this without flooding the sweets!”",
    "after": "The measured water washes the fountain clear. Behind it is the entrance to the royal kitchen.\n\nA gingerbread guard stands beside a magical number lock, chewing its instructions.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "jug",
     "fixed": true,
     "capacities": [
      4,
      3
     ],
     "initial": [
      0,
      0
     ],
     "operations": [
      "fill",
      "empty",
      "pour"
     ],
     "goal": {
      "container": 0,
      "amount": 2
     },
     "prompt": "Measure exactly 2 L in container A. A holds 4 L and B holds 3 L. You may fill, empty and pour.",
     "activityHints": [
      "Try making a useful leftover.",
      "A full smaller container cannot fill the larger one on its own.",
      "Compare the water left over with the empty space in the other container."
     ],
     "solution": [
      "fill A",
      "pour A to B",
      "empty B",
      "pour A to B",
      "fill A",
      "pour A to B"
     ]
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "goblin-market-followup-2",
    "title": "The Ridiculous Kitchen Lock",
    "story": "“I thought it was a wafer,” says the guard, spitting out a soggy corner of the instructions.\n\nPip can still read the number cards. Make the lock’s number to enter the kitchen.",
    "after": "The kitchen lock opens! In a mixing bowl, Pip finds the stolen lollipop, gummy bear and chocolate.\n\nOutside, the army is escaping across the rainbow bridge toward the palace. Pip needs to get there first.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "expression",
     "fixed": true,
     "prompt": "Use 2, 3, 4 once each to make 18. You may use +, −, ×, ÷ and brackets.",
     "operands": [
      2,
      3,
      4
     ],
     "target": 18,
     "solution": "(2+4)*3",
     "hints": [
      "Try different operation orders.",
      "Work backward from the target."
     ]
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "25:2",
      "guide": "Mango the monkey",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "25:goblin-market-followup-2",
      "tier": "Adventurer",
      "guide": "Mango the monkey"
     }
    }
   },
   {
    "id": "rainbow",
    "title": "The Rainbow Escape",
    "story": "The rainbow bridge has a magical shortcut. Pip can light it with the right color recipe and leap ahead of the army.\n\nBelow, the general shouts, “One, two, three, BISCUIT!”",
    "reward": 3,
    "puzzle": {
     "type": "sequence",
     "prompt": "Type the six colors in recipe order, separated by spaces or commas.",
     "answer": [
      "Orange",
      "Blue",
      "Green",
      "Red",
      "Yellow",
      "Purple"
     ],
     "hints": [
      "Start Orange, Blue, Green.",
      "Finish Red, Yellow, Purple."
     ],
     "solution": "Orange, Blue, Green, Red, Yellow, Purple"
    },
    "after": "The colors blaze, carrying Pip over the marching army and straight to the palace.\n\nThe Chocolate King lifts his damaged crown. Three empty spaces glow.\n\n“My emergency snacks!” he cries. “You found them!”",
    "authored": true,
    "generator": {
     "base": {
      "kind": "rainbow",
      "namespace": "5:2",
      "guide": "Peppermint Pip",
      "instructionSequence": false
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "rainbow",
      "namespace": "5:rainbow",
      "tier": "Adventurer",
      "level": 1
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "5:rainbow",
      "tier": "Adventurer",
      "guide": "Peppermint Pip"
     }
    }
   },
   {
    "id": "party",
    "title": "The Chocolate King’s Crown",
    "story": "Pip reaches the king just before the cookies.\n\nThe three magical sweets belong in the crown’s empty spaces. Put them back correctly to end the runaway enchantment.",
    "reward": 2,
    "puzzle": {
     "chapterTitle": "The Chocolate King’s Crown",
     "type": "small-assignment",
     "story": "Pip reaches the king just before the cookies.\n\nThe three magical sweets belong in the crown’s empty spaces. Put them back correctly to end the runaway enchantment.",
     "prompt": "Put each sweet in its correct place to break the spell.",
     "pieces": [
      {
       "id": "chocolate",
       "label": "Chocolate",
       "icon": "🍫"
      },
      {
       "id": "lollipop",
       "label": "Lollipop",
       "icon": "🍭"
      },
      {
       "id": "gummy",
       "label": "Gummy bear",
       "icon": "gummy"
      }
     ],
     "spaces": [
      "Top",
      "Left",
      "Right"
     ],
     "answer": [
      "lollipop",
      "gummy",
      "chocolate"
     ],
     "factClues": [
      "The lollipop goes higher than both other sweets.",
      "The chocolate goes to the right of the gummy bear."
     ],
     "placementInstruction": "Choose a sweet, then tap a space in the crown.",
     "activityHints": [
      "Which space is higher than the other two?",
      "Imagine the remaining sweets sitting beside each other. Check which one belongs on the right."
     ],
     "after": "The crown shines steadily again. Its magic settles, and every gingerbread soldier stops marching.\n\nTheir tiny general steps forward to speak.",
     "activityVersion": "reflection-a|5:party",
     "fixed": true,
     "placementTarget": "a space in the crown",
     "paletteLabel": "Choose a sweet"
    },
    "after": "The crown shines steadily again. Its magic settles, and every gingerbread soldier stops marching.\n\nTheir tiny general steps forward to speak.",
    "authored": true,
    "generator": {
     "fixed": true
    }
   }
  ],
  "storySequence": true
 },
 {
  "id": 6,
  "rating": "Expert 🔥",
  "title": "The Cursed Carnival",
  "subtitle": "Someone has stolen midnight!",
  "icon": "🎡",
  "color": "#ad6228",
  "guide": "Mr Hops the rabbit",
  "ending": "Oliver turns the midnight clock. All 24 visitors are free.\n\nMr Hops hangs up a new sign:\n\nTOMORROW’S CARNIVAL — GHOSTS GET IN FREE!",
  "history": "Found seven golden tickets, rescued 24 visitors, and helped Oliver let a happy day end.",
  "scenes": [
   {
    "id": "wheel",
    "title": "Balance the Ferris wheel",
    "story": "Three empty baskets need weights. Each clue gives its weight.",
    "reward": 3,
    "puzzle": {
     "type": "sequence",
     "prompt": "Basket A: 2 × 3. Basket B: 18 ÷ 2. Basket C: 12 ÷ 4. Type A, B, C.",
     "answer": [
      "6",
      "9",
      "3"
     ],
     "hints": [
      "Solve one basket at a time.",
      "The first two are 6 and 9."
     ],
     "solution": "6, 9, 3"
    },
    "after": "The Ferris wheel brings the first visitors down.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "wheel",
      "namespace": "6:0",
      "guide": "Mr Hops the rabbit",
      "instructionSequence": false
     },
     "solo": {},
     "variation": {
      "family": "escape",
      "target": [
       "wheel"
      ],
      "namespace": "6:wheel",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "6:wheel",
      "tier": "Expert",
      "guide": "Mr Hops the rabbit"
     }
    }
   },
   {
    "id": "marbles",
    "title": "The marble booth",
    "story": "Mr Hops has 15 marbles. He gives 3 away, then makes groups of 4.",
    "reward": 3,
    "puzzle": {
     "type": "number",
     "prompt": "How many groups of 4 can he make from the marbles left?",
     "answer": 3,
     "hints": [
      "15 − 3 = 12.",
      "12 ÷ 4 = ?"
     ],
     "solution": "3"
    },
    "after": "Another golden ticket pops out with a squeak.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "marbles",
      "namespace": "6:1",
      "guide": "Mr Hops the rabbit",
      "instructionSequence": false
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "context": [
       "marbles",
       "bags"
      ],
      "candy": false,
      "namespace": "6:marbles",
      "tier": "Expert",
      "guide": "Mr Hops the rabbit"
     }
    }
   },
   {
    "id": "diary",
    "title": "The mixed-up diary",
    "story": "B: wake up. D: eat breakfast. C: visit the carnival. A: go to sleep.",
    "reward": 3,
    "puzzle": {
     "type": "sequence",
     "prompt": "Put the diary pages in the order of a normal day. Type the letters.",
     "answer": [
      "B",
      "D",
      "C",
      "A"
     ],
     "hints": [
      "Start with waking up.",
      "Breakfast comes before visiting the carnival."
     ],
     "solution": "B, D, C, A"
    },
    "after": "The diary reveals a secret room.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "diary",
      "namespace": "6:2",
      "guide": "Mr Hops the rabbit",
      "instructionSequence": false
     },
     "solo": {
      "namespace": "6:diary",
      "kind": "diary"
     },
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "6:diary",
      "tier": "Expert",
      "guide": "Mr Hops the rabbit"
     }
    }
   },
   {
    "id": "key",
    "title": "The One-Lie Key",
    "story": "Owl, Fox and Rabbit guard a tiny key. Only one of them has it.\n\n“Let’s hear their stories,” says Mr Hops.",
    "reward": 3,
    "puzzle": {
     "type": "logic",
     "fixed": true,
     "prompt": "Who has the key?",
     "factClues": [
      "Owl: “Either Owl or Fox has the key.”",
      "Fox: “Rabbit does not have the key.”",
      "Rabbit: “Fox has the key.”",
      "Exactly one of these statements is a lie."
     ],
     "options": [
      "Owl",
      "Fox",
      "Rabbit"
     ],
     "answers": [
      "Owl"
     ],
     "activityHints": [
      "Try each animal as the key holder.",
      "For each possibility, check every statement.",
      "Look for a possibility with exactly one false statement."
     ]
    },
    "after": "Owl lifts a wing and reveals the key. Fox bows so deeply that his hat falls into a popcorn bucket.",
    "authored": true,
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "friendship",
    "title": "Tomorrow’s ticket",
    "story": "Oliver doesn’t want his favorite day to end.\n\nMr Hops pulls out an empty carnival ticket. “What if tomorrow is even sillier?”",
    "reward": 3,
    "puzzle": {
     "chapterTitle": "Tomorrow’s ticket",
     "type": "grouped-choice",
     "story": "Oliver doesn’t want his favorite day to end.\n\nMr Hops pulls out an empty carnival ticket. “What if tomorrow is even sillier?”",
     "prompt": "Make a carnival ticket for Oliver.",
     "groups": [
      {
       "id": "ride",
       "label": "Ride",
       "choices": [
        {
         "id": "wheel",
         "label": "Ferris wheel",
         "icon": "🎡"
        },
        {
         "id": "carousel",
         "label": "Carousel",
         "icon": "🎠"
        },
        {
         "id": "coaster",
         "label": "Roller coaster",
         "icon": "🎢"
        }
       ]
      },
      {
       "id": "snack",
       "label": "Snack",
       "choices": [
        {
         "id": "popcorn",
         "label": "Popcorn",
         "icon": "🍿"
        },
        {
         "id": "icecream",
         "label": "Ice cream",
         "icon": "🍦"
        },
        {
         "id": "doughnuts",
         "label": "Doughnuts",
         "icon": "🍩"
        }
       ]
      },
      {
       "id": "guest",
       "label": "Special guest",
       "choices": [
        {
         "id": "duck",
         "label": "Dancing duck",
         "icon": "🦆"
        },
        {
         "id": "frog",
         "label": "Singing frog",
         "icon": "🐸"
        },
        {
         "id": "ghost",
         "label": "Hiccuping ghost",
         "icon": "👻"
        }
       ]
      }
     ],
     "actionLabel": "Print my ticket",
     "designHeading": "Step 1: Design your favorite ticket",
     "designInstruction": "Choose one ride, one snack and one special guest.",
     "countTask": {
      "heading": "Step 2: Count the possibilities",
      "prompt": "If every ticket has one ride, one snack and one special guest, how many different tickets could you make?",
      "answer": 27
     },
     "activityHints": [
      "Imagine choosing the same ride every time. How many different tickets could you make with that ride?",
      "Now think about how many ride choices there are. Each ride has the same number of possible snack-and-guest combinations."
     ],
     "neutralAfter": "Oliver has a wonderful new carnival day to look forward to.",
     "after": "Oliver has a wonderful new carnival day to look forward to.",
     "activityVersion": "reflection-a|6:friendship",
     "fixed": true
    },
    "after": "Oliver has a wonderful new carnival day to look forward to.",
    "authored": true,
    "generator": {
     "fixed": true
    }
   }
  ]
 },
 {
  "id": 7,
  "rating": "Expert 🔥",
  "title": "The Mystery Mansion",
  "subtitle": "A diamond, a detective, and unlimited tuna.",
  "icon": "🔎",
  "color": "#527745",
  "guide": "Detective Whiskers",
  "ending": "Madame Sparkle stole the diamond to save everyone from a curse. Pedestal A breaks it! The mansion becomes a magical hotel; Whiskers is paid unlimited tuna.",
  "history": "Solved ten clues, five suspects, and three secret rooms. Broke the curse; Whiskers became hotel security.",
  "scenes": [
   {
    "id": "books",
    "title": "The secret bookshelf",
    "story": "Whiskers taps a note with one neat paw.",
    "reward": 3,
    "puzzle": {
     "type": "code",
     "prompt": "The shelves are marked 0, 8, 1, 5, in that order. Type all four digits, including the zero.",
     "answer": "0815",
     "hints": [
      "Do not drop the first zero.",
      "The code starts 08."
     ],
     "solution": "0815"
    },
    "after": "A secret room slides open.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "zero-code",
      "namespace": "7:0",
      "guide": "Detective Whiskers",
      "instructionSequence": false
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "books",
      "namespace": "7:books",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "7:books",
      "tier": "Expert",
      "guide": "Detective Whiskers"
     }
    }
   },
   {
    "id": "cupcakes",
    "title": "Seven cupcake clues",
    "story": "Each box lists its weight. The odd cupcake is the only one heavier than 10 grams.",
    "reward": 3,
    "puzzle": {
     "type": "choice",
     "prompt": "Boxes 1–6: 10 g each. Box 7: 12 g. Box 8: 10 g. Which box is heavier?",
     "options": [
      "1",
      "4",
      "7",
      "8"
     ],
     "answers": [
      "7"
     ],
     "hints": [
      "Compare each weight to 10.",
      "12 is greater than 10."
     ],
     "solution": "7"
    },
    "after": "Clue seven is a tiny silver star.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "cupcakes",
      "namespace": "7:1",
      "guide": "Detective Whiskers",
      "instructionSequence": false
     },
     "solo": {},
     "variation": {
      "family": "escape",
      "target": [
       "balance"
      ],
      "namespace": "7:cupcakes",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "7:cupcakes",
      "tier": "Expert",
      "guide": "Detective Whiskers"
     }
    }
   },
   {
    "id": "laser",
    "title": "The light maze",
    "story": "The old maze had a broken route. Whiskers has repaired it. These lights only tickle!",
    "reward": 4,
    "puzzle": {
     "type": "maze",
     "prompt": "Guide Whiskers from the paw to the diamond. Walls are marked with ×. Use the direction buttons or arrow keys.",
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
       1,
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
       1,
       3
      ],
      [
       2,
       3
      ],
      [
       3,
       3
      ]
     ],
     "hints": [
      "The top row is clear.",
      "Cross the top, then go down the right edge."
     ],
     "solution": "Right, right, right, right, down, down, down, down."
    },
    "after": "Eight moves bring Whiskers to the diamond.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "7:2",
      "guide": "Detective Whiskers",
      "instructionSequence": false
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "path",
      "namespace": "7:laser",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "7:laser",
      "tier": "Expert",
      "guide": "Detective Whiskers"
     }
    }
   },
   {
    "id": "piano",
    "title": "The colorful piano",
    "story": "Read the note, then play its words in order. The melody goes forward and back.",
    "reward": 3,
    "puzzle": {
     "type": "sequence",
     "prompt": "Red, Green, Blue, Purple, Yellow, Yellow, Purple, Blue, Green, Red. Type that melody.",
     "answer": [
      "Red",
      "Green",
      "Blue",
      "Purple",
      "Yellow",
      "Yellow",
      "Purple",
      "Blue",
      "Green",
      "Red"
     ],
     "hints": [
      "There are ten notes. The second half mirrors the first.",
      "Start Red Green Blue Purple Yellow."
     ],
     "solution": "Red, Green, Blue, Purple, Yellow, Yellow, Purple, Blue, Green, Red"
    },
    "after": "A compartment reveals a signed letter.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "melody",
      "namespace": "7:3",
      "guide": "Detective Whiskers",
      "instructionSequence": false
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "tiles",
      "namespace": "7:piano",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "7:piano",
      "tier": "Expert",
      "guide": "Detective Whiskers"
     }
    }
   },
   {
    "id": "accuse",
    "title": "The kind-hearted thief",
    "story": "You found a silver-star glove, a star-shaped footprint, and a letter signed “Madame Sparkle.” Mr Stone wears plain gloves. Lady Fern wears leaf shoes.",
    "reward": 3,
    "puzzle": {
     "type": "choice",
     "prompt": "Who took the diamond?",
     "options": [
      "Mr Stone",
      "Lady Fern",
      "Madame Sparkle"
     ],
     "answers": [
      "Madame Sparkle"
     ],
     "hints": [
      "Match the evidence, not appearances.",
      "The signed letter is the strongest clue."
     ],
     "solution": "Madame Sparkle"
    },
    "after": "Sparkle explains that the diamond holds a curse.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "7:4",
      "guide": "Detective Whiskers",
      "instructionSequence": false
     },
     "solo": {},
     "variation": {
      "family": "reasoning",
      "kind": "suspects",
      "namespace": "7:accuse",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "7:accuse",
      "tier": "Expert",
      "guide": "Detective Whiskers"
     }
    }
   },
   {
    "id": "pedestal",
    "title": "The Hidden Painting",
    "story": "Madame Sparkle cannot remember which pedestal breaks the curse. Her painting names it—but the picture has fallen into six fragments.\n\nWhiskers puts down his tuna fork. “Art first. Lunch immediately afterwards.”",
    "reward": 2,
    "puzzle": {
     "type": "fragment-assembly",
     "fixed": true,
     "prompt": "Rebuild Madame Sparkle’s painting. Its hidden letter identifies the curse-breaking pedestal. Then choose that pedestal.",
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
     },
     "activityHints": [
      "Start with frame edges and the curtains.",
      "Look for parts of the picture that continue across a cut.",
      "Read the mark in the rebuilt painting before choosing a pedestal."
     ]
    },
    "after": "The diamond flashes on the named pedestal. The curse breaks, and the guardian opens a magical hotel.",
    "authored": true,
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "charades",
    "title": "The hotel opening",
    "story": "Whiskers has ordered a tuna cake. Everyone gets to be part of the celebration.",
    "reward": 2,
    "puzzle": {
     "type": "physical",
     "prompt": "Take turns acting like an animal.",
     "tasks": [
      "Everyone acts or describes an animal. Solo: try two.",
      "Give every performer a cheer."
     ],
     "hints": [
      "Stay seated if you prefer. Small hand movements count.",
      "Work together, or act both parts if you are playing alone."
     ],
     "solution": "Check each task when everyone has tried it."
    },
    "after": "You are Supreme Legendary Adventurers!",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "7:6",
      "guide": "Detective Whiskers",
      "instructionSequence": false
     },
     "solo": {
      "namespace": "7:charades",
      "kind": "poses",
      "pool": [
       "cat",
       "owl",
       "crab",
       "butterfly"
      ]
     },
     "variation": {
      "family": "variety",
      "kind": "letter",
      "letters": [
       "M",
       "X",
       "K"
      ],
      "onlyPoses": true,
      "namespace": "7:charades",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "7:charades",
      "tier": "Expert",
      "guide": "Detective Whiskers"
     }
    }
   }
  ]
 },
 {
  "id": 27,
  "title": "The Midnight Animal Parade",
  "subtitle": "Untangle a very mixed-up parade.",
  "icon": "🎪",
  "color": "#497c78",
  "rating": "Adventurer",
  "tier": "Adventurer",
  "guide": "Professor Pickles",
  "history": "Mr Hops has four performers and one very tangled parade plan. Each friend has a clue about where to stand. Help the parade begin with everyone in the right place.",
  "ending": "The midnight parade begins. Even the clock waves its hands, which briefly makes the time rather confusing.",
  "reasoningID": "carnival-parade",
  "scenes": [
   {
    "id": "carnival-parade",
    "title": "Circular Seating",
    "story": "The parade performers gather round a table before their midnight march. Cat has already claimed a seat.\n\n“Somebody pass the moon-shaped sandwiches!”",
    "after": "The animals settle around the table. Owl discovers a lantern invitation tucked beneath his plate.",
    "reward": 3,
    "puzzle": {
     "type": "small-assignment",
     "fixed": true,
     "activityVersion": 1,
     "layout": "slots",
     "pieces": [
      {
       "id": "cat",
       "label": "Cat",
       "icon": "🐈"
      },
      {
       "id": "owl",
       "label": "Owl",
       "icon": "🦉"
      },
      {
       "id": "frog",
       "label": "Frog",
       "icon": "🐸"
      },
      {
       "id": "fox",
       "label": "Fox",
       "icon": "🦊"
      },
      {
       "id": "rabbit",
       "label": "Rabbit",
       "icon": "🐇"
      },
      {
       "id": "bat",
       "label": "Bat",
       "icon": "🦇"
      }
     ],
     "spaces": [
      "Start",
      "2",
      "3",
      "4",
      "5",
      "6"
     ],
     "answer": [
      "cat",
      "owl",
      "frog",
      "fox",
      "rabbit",
      "bat"
     ],
     "prompt": "Use all the clues to arrange the pieces.",
     "factClues": [
      "Fox sits opposite Cat.",
      "Frog sits immediately clockwise from Owl.",
      "Rabbit sits opposite Owl.",
      "Bat sits next to Cat."
     ],
     "placementInstruction": "Cat stays in the marked seat. Choose another animal, then tap a seat around the table. Clockwise follows the hands of a clock.",
     "activityHints": [
      "Start with a clue that fixes an exact place.",
      "Consider the pieces whose positions are linked.",
      "Check every clue against your complete arrangement."
     ],
     "spaceLayout": "circle",
     "fixedPlacements": {
      "0": "cat"
     },
     "paletteHeading": "Performers",
     "paletteLabel": "Choose a performer",
     "spacesHeading": "Seats, clockwise from Cat",
     "placementTarget": "a seat",
     "placementNote": "Cat stays in the marked seat. Clockwise follows the hands of a clock."
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "carnival-parade-followup-1",
    "title": "The lantern crew",
    "story": "A second group joins the parade. Use every placement clue.",
    "after": "That challenge is complete. One more clue is waiting.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "sequence",
     "fixed": true,
     "prompt": "Arrange Bat, Owl, Frog, Fox. Bat is first. Frog is immediately after Owl. Fox cannot stand next to Bat. Type or tap the order.",
     "answer": [
      "Bat",
      "Owl",
      "Frog",
      "Fox"
     ],
     "solution": "Bat, Owl, Frog, Fox",
     "hints": [
      "Place fixed positions first.",
      "Treat the neighboring pair as one block."
     ],
     "audit": {
      "kind": "order",
      "names": [
       "Bat",
       "Owl",
       "Frog",
       "Fox"
      ],
      "rules": {
       "first": "Bat",
       "pair": [
        "Owl",
        "Frog"
       ],
       "apart": [
        "Bat",
        "Fox"
       ]
      }
     }
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "27:1",
      "guide": "Professor Pickles",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "escape",
      "target": [
       "shoes"
      ],
      "namespace": "27:carnival-parade-followup-1",
      "tier": "Adventurer",
      "level": 1
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "27:carnival-parade-followup-1",
      "tier": "Adventurer",
      "guide": "Professor Pickles"
     }
    }
   },
   {
    "id": "carnival-parade-followup-2",
    "title": "The costume basket",
    "story": "Study the parade props before the basket lid closes.",
    "after": "The midnight parade begins. Even the clock waves its hands, which briefly makes the time rather confusing.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "memory",
     "prompt": "Study these travel treasures, then hide them and recall their order. Type or tap the items.",
     "items": [
      "mask",
      "ribbon",
      "drum",
      "hat",
      "flag"
     ],
     "answer": [
      "mask",
      "ribbon",
      "drum",
      "hat",
      "flag"
     ],
     "memoryBank": [
      "mask",
      "ribbon",
      "drum",
      "hat",
      "flag",
      "key",
      "moon",
      "bell",
      "leaf",
      "cup",
      "star",
      "shell",
      "apple",
      "frog",
      "cake"
     ],
     "solution": "mask, ribbon, drum, hat, flag",
     "hints": [
      "Group items into pairs.",
      "Use a silly story."
     ]
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "27:2",
      "guide": "Professor Pickles",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "escape",
      "target": [
       "punch"
      ],
      "namespace": "27:carnival-parade-followup-2",
      "tier": "Adventurer",
      "level": 1
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "27:carnival-parade-followup-2",
      "tier": "Adventurer",
      "guide": "Professor Pickles"
     }
    }
   }
  ]
 },
 {
  "id": 28,
  "title": "The Magical Cauldron",
  "subtitle": "Discover the potion’s changing secret pattern.",
  "icon": "🫧",
  "color": "#75609d",
  "rating": "Adventurer",
  "tier": "Adventurer",
  "guide": "Oliver the ghost",
  "history": "A potion recipe changes its runes with every spell. Pickles needs the final pattern before adding the marshmallow dust. Predict the changes in order, without mixing up the symbols.",
  "ending": "The recipe appears and the potion becomes a trail of friendly bubbles. Every bubble carries a tiny picture of a pickle.",
  "reasoningID": "color-cauldron",
  "scenes": [
   {
    "id": "color-cauldron",
    "title": "The Cauldron of Changing Runes",
    "story": "A potion recipe changes its runes with every spell. Pickles needs the final pattern before adding the marshmallow dust. Predict the changes in order, without mixing up the symbols.",
    "after": "The first puzzle is solved. Your new clue leads to the recipe’s signal lock.",
    "reward": 3,
    "puzzle": {
     "type": "reasoning",
     "roomID": "color-cauldron"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "28:0",
      "guide": "Oliver the ghost",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "28:color-cauldron",
      "tier": "Adventurer",
      "guide": "Oliver the ghost"
     }
    }
   },
   {
    "id": "color-cauldron-followup-1",
    "title": "The recipe’s signal lock",
    "story": "A small clue lock guards the marshmallow dust.",
    "after": "That challenge is complete. One more clue is waiting.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "code",
     "prompt": "Decode the three-digit signal. Digits do not repeat and zero may be first. Every clue gives all of its matching digits.",
     "answer": "042",
     "clues": [
      {
       "guess": "682",
       "exact": 1,
       "misplaced": 0
      },
      {
       "guess": "614",
       "exact": 0,
       "misplaced": 1
      },
      {
       "guess": "206",
       "exact": 0,
       "misplaced": 2
      },
      {
       "guess": "738",
       "exact": 0,
       "misplaced": 0
      },
      {
       "guess": "780",
       "exact": 0,
       "misplaced": 1
      }
     ],
     "hints": [
      "7, 3, and 8 are absent. The zero must go first.",
      "The 2 must go third: 0 _ 2.",
      "4 is the remaining digit: 0 4 2."
     ],
     "solution": "042"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "28:1",
      "guide": "Oliver the ghost",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "view",
      "side": "front",
      "namespace": "28:color-cauldron-followup-1",
      "tier": "Adventurer",
      "level": 1
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "28:color-cauldron-followup-1",
      "tier": "Adventurer",
      "guide": "Oliver the ghost"
     }
    }
   },
   {
    "id": "color-cauldron-followup-2",
    "title": "The twice-swapped bottles",
    "story": "The potion bottles dance between two shelves. Track where one bottle finishes.",
    "after": "The recipe appears and the potion becomes a trail of friendly bubbles. Every bubble carries a tiny picture of a pickle.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "choice",
     "fixed": true,
     "prompt": "Seats start Rose, Mint, Berry, Lemon from left to right. Swap seats 1 and 3 2 times. Who finishes in seat 1?",
     "options": [
      "Lemon",
      "Berry",
      "Mint",
      "Rose"
     ],
     "answers": [
      "Rose"
     ],
     "solution": "Rose",
     "hints": [
      "Follow the same two seats through every swap.",
      "Compare what happens after an odd or an even number of swaps."
     ],
     "audit": {
      "kind": "swaps",
      "items": [
       "Rose",
       "Mint",
       "Berry",
       "Lemon"
      ],
      "pair": [
       0,
       2
      ],
      "times": 2,
      "seat": 0
     }
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "28:2",
      "guide": "Oliver the ghost",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "28:color-cauldron-followup-2",
      "tier": "Adventurer",
      "guide": "Oliver the ghost"
     }
    }
   }
  ]
 },
 {
  "id": 8,
  "rating": "Legendary 🔥🔥",
  "title": "The School of Forbidden Magic",
  "subtitle": "Save a school full of magical secrets.",
  "icon": "🐉",
  "color": "#6450ae",
  "guide": "Professor Pickles",
  "ending": "All 30 students, all 12 spells and the headmaster are safe.\n\nAt graduation, Pickles receives a diploma. His hat receives one too.\n\nIt graduates in Running Away.",
  "history": "In progress at the Phoenix code: 15 stars, 26 students rescued, ten spells, five abilities, four classrooms.",
  "scenes": [
   {
    "id": "wand",
    "title": "Welcome to Moonstone Academy",
    "story": "Professor Pickles, a tiny purple dragon in glasses, lands on a magical toothbrush. “My homework turned into a frog!”",
    "reward": 1,
    "puzzle": {
     "type": "choice",
     "prompt": "Choose any wand. Every wand belongs on this team.",
     "options": [
      "Phoenix",
      "Frost",
      "Thunder",
      "Forest",
      "Moonlight",
      "Crystal"
     ],
     "answers": [
      "Phoenix",
      "Frost",
      "Thunder",
      "Forest",
      "Moonlight",
      "Crystal"
     ],
     "hints": [
      "Every choice works.",
      "Pick your favorite."
     ],
     "solution": "Any wand"
    },
    "after": "Your wand glows. Pickles points toward the garden.",
    "authored": false,
    "wand": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "8:0",
      "guide": "Professor Pickles",
      "instructionSequence": false
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "8:wand",
      "tier": "Legendary",
      "guide": "Professor Pickles"
     }
    }
   },
   {
    "id": "square",
    "title": "The fountain room",
    "story": "Six students are trapped in flower bubbles. A square of numbers can free them.",
    "reward": 2,
    "puzzle": {
     "type": "grid",
     "prompt": "Use each digit 1–9 once. Every row, column, and diagonal must add to 15.",
     "hints": [
      "Put 5 in the center. Opposite numbers add to 10.",
      "Try the first row 8, 1, 6. The middle row can be 3, 5, 7."
     ],
     "solution": "8 1 6 / 3 5 7 / 4 9 2",
     "answer": [
      8,
      1,
      6,
      3,
      5,
      7,
      4,
      9,
      2
     ]
    },
    "after": "Six students are free! Learn Blooming Blossom and Healing Harmony.",
    "authored": false,
    "students": 6,
    "ability": "Forest",
    "spells": [
     "Blooming Blossom",
     "Healing Harmony"
    ],
    "room": 1,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "8:1",
      "guide": "Professor Pickles",
      "instructionSequence": false
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "8:square",
      "tier": "Legendary",
      "guide": "Professor Pickles"
     }
    }
   },
   {
    "id": "jug",
    "title": "The bubble laboratory",
    "story": "Four students are trapped behind a bubble wall! Pickles has 8 L of bubble-breaking potion and containers holding 8 L, 5 L and 3 L.\n\nSplit the potion equally between A and B, leaving C empty. No potion may be added or discarded.",
    "reward": 3,
    "puzzle": {
     "type": "jug",
     "fixed": true,
     "capacities": [
      8,
      5,
      3
     ],
     "initial": [
      8,
      0,
      0
     ],
     "operations": [
      "pour"
     ],
     "goal": {
      "amounts": [
       4,
       4,
       0
      ]
     },
     "prompt": "Pour between the containers until A holds 4 L, B holds 4 L and C is empty. Each pour continues until the source is empty or the destination is full.",
     "activityHints": [
      "You must keep all eight litres. Use the empty containers as measuring tools.",
      "Notice which smaller leftovers a full pour creates.",
      "Work toward one four-litre portion while keeping track of where the remaining potion goes."
     ],
     "solution": [
      "pour A to B",
      "pour B to C",
      "pour C to A",
      "pour B to C",
      "pour A to B",
      "pour B to C",
      "pour C to A"
     ]
    },
    "after": "Four more students are safe. Learn Frozen Fortress and Bubble Breaker.",
    "authored": false,
    "students": 4,
    "ability": "Frost",
    "spells": [
     "Frozen Fortress",
     "Bubble Breaker"
    ],
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "circuit",
    "title": "The lightning classroom",
    "story": "Pickles’ six tails are full of static! Fix the classroom’s repaired circuit to free five students.",
    "reward": 3,
    "puzzle": {
     "type": "rotation",
     "prompt": "Turn each tile to connect IN at the left of tile 1 to OUT at the right of tile 9. Paths must touch on both sides. Tap a tile to rotate it clockwise.",
     "ports": [
      [
       1,
       2
      ],
      [
       2,
       3
      ],
      [
       1,
       2
      ],
      [
       2,
       3
      ],
      [
       0,
       2
      ],
      [
       0,
       1
      ],
      [
       0,
       1
      ],
      [
       1,
       3
      ],
      [
       0,
       3
      ]
     ],
     "initial": [
      2,
      1,
      3,
      2,
      1,
      3,
      1,
      2,
      1
     ],
     "answer": [
      1,
      0,
      0,
      2,
      1,
      2,
      0,
      0,
      1
     ],
     "hints": [
      "Try a path through tiles 1, 4, 5, 6, and 9.",
      "Tile 1 needs a path to the left and down. Tile 9 needs a path up and right."
     ],
     "solution": "Use the repair spell to arrange a working path, then check it."
    },
    "after": "Five students are free. Learn Lightning Strike and Speed of Thunder.",
    "authored": true,
    "students": 5,
    "ability": "Thunder",
    "spells": [
     "Lightning Strike",
     "Speed of Thunder"
    ],
    "room": 2,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "8:3",
      "guide": "Professor Pickles",
      "instructionSequence": false
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "8:circuit",
      "tier": "Legendary",
      "guide": "Professor Pickles"
     }
    }
   },
   {
    "id": "owls",
    "title": "Three owls, one truth",
    "story": "Oliver says “Bella has the key.” Bella says “I do not have the key.” Midnight says “Oliver does not have the key.” Exactly one tells the truth.",
    "reward": 3,
    "puzzle": {
     "type": "logic",
     "prompt": "Who has the key? Only these three owls can have it.",
     "options": [
      "Oliver",
      "Bella",
      "Midnight"
     ],
     "answers": [
      "Oliver"
     ],
     "hints": [
      "Oliver and Bella say opposite things, so one must be truthful.",
      "Midnight must be lying. That means Oliver has the key."
     ],
     "solution": "Oliver"
    },
    "after": "Six students emerge from the library. Learn Moonlight Revelation and Illusion Breaker.",
    "authored": false,
    "students": 6,
    "ability": "Moonlight",
    "spells": [
     "Moonlight Revelation",
     "Illusion Breaker"
    ],
    "room": 3,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "8:4",
      "guide": "Professor Pickles",
      "instructionSequence": false
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "8:owls",
      "tier": "Legendary",
      "guide": "Professor Pickles"
     }
    }
   },
   {
    "id": "silent",
    "title": "The Silent Magicians",
    "story": "The crystal room needs teamwork. Pickles promises not to turn anyone’s hair into marshmallows.",
    "reward": 3,
    "puzzle": {
     "type": "physical",
     "prompt": "Try these together. Seated gestures, drawings, or a solo performance all count.",
     "tasks": [
      "Arrange yourselves shortest to tallest without talking, or order pretend friends.",
      "Make a giant M with hands, bodies, or a drawing.",
      "Try a still pose for 20 seconds. Laughing is okay; try again if you like."
     ],
     "hints": [
      "Stay seated if you prefer. Small hand movements count.",
      "Work together, or act both parts if you are playing alone."
     ],
     "solution": "Check each task when everyone has tried it."
    },
    "after": "Five students are safe. Learn Crystal Levitation and Shattering Curse.",
    "authored": true,
    "students": 5,
    "ability": "Crystal",
    "spells": [
     "Crystal Levitation",
     "Shattering Curse"
    ],
    "room": 4,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "8:5",
      "guide": "Professor Pickles",
      "instructionSequence": false
     },
     "solo": {
      "namespace": "8:silent",
      "kind": "poses",
      "pool": [
       "star",
       "heart",
       "mountain",
       "butterfly",
       "magician",
       "robot"
      ]
     },
     "variation": {
      "family": "variety",
      "kind": "balance",
      "pose": "star",
      "onlyPoses": true,
      "namespace": "8:silent",
      "tier": "Legendary",
      "level": 3
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "8:silent",
      "tier": "Legendary",
      "guide": "Professor Pickles"
     }
    }
   },
   {
    "id": "phoenix",
    "title": "The Phoenix gate",
    "story": "A golden Phoenix guards four students and the last two spells. “A clever team will find my code,” it says.",
    "reward": 3,
    "puzzle": {
     "type": "code",
     "prompt": "The Phoenix needs a three-digit code. Digits do not repeat. Zero can come first. Each clue gives the exact number of matches; all other digits in that clue are absent.",
     "answer": "042",
     "clues": [
      {
       "guess": "682",
       "exact": 1,
       "misplaced": 0
      },
      {
       "guess": "614",
       "exact": 0,
       "misplaced": 1
      },
      {
       "guess": "206",
       "exact": 0,
       "misplaced": 2
      },
      {
       "guess": "738",
       "exact": 0,
       "misplaced": 0
      },
      {
       "guess": "780",
       "exact": 0,
       "misplaced": 1
      }
     ],
     "hints": [
      "7, 3, and 8 are absent. The zero must go first.",
      "The 2 must go third: 0 _ 2.",
      "4 is the remaining digit: 0 4 2."
     ],
     "solution": "042"
    },
    "after": "The Phoenix spreads its wings. Four students are free! Learn Phoenix Flight and Ember Embrace.",
    "authored": false,
    "students": 4,
    "ability": "Phoenix",
    "spells": [
     "Phoenix Flight",
     "Ember Embrace"
    ],
    "continuation": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "8:6",
      "guide": "Professor Pickles",
      "instructionSequence": false
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "8:phoenix",
      "tier": "Legendary",
      "guide": "Professor Pickles"
     }
    }
   },
   {
    "id": "wizard",
    "title": "The golden mask",
    "story": "A fresh clue! A library note signed “Professor Quill” says “I wear the golden mask; follow my feather to the secret passage.” Professor Quill’s coat has a missing golden feather. Teacher Moss wears a green cloak and has no mask.",
    "reward": 3,
    "puzzle": {
     "type": "choice",
     "prompt": "Who is the masked wizard hiding the headmaster?",
     "options": [
      "Professor Quill",
      "Teacher Moss"
     ],
     "answers": [
      "Professor Quill"
     ],
     "hints": [
      "Match the signed note and the feather.",
      "Quill signed the note and has the missing feather."
     ],
     "solution": "Professor Quill"
    },
    "after": "Quill admits the spell went wrong. You find the headmaster safe in the secret room.",
    "authored": true,
    "headmaster": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "8:7",
      "guide": "Professor Pickles",
      "instructionSequence": false
     },
     "solo": {},
     "variation": {
      "family": "reasoning",
      "kind": "mask",
      "namespace": "8:wizard",
      "tier": "Legendary",
      "level": 3
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "8:wizard",
      "tier": "Legendary",
      "guide": "Professor Pickles"
     }
    }
   },
   {
    "id": "thirteenth",
    "title": "The thirteenth spell",
    "story": "The spell book says “Share light, never hide it.” Thirty students gather around six lanterns.",
    "reward": 2,
    "puzzle": {
     "type": "number",
     "prompt": "Share 30 light crystals equally among 6 lanterns. How many crystals in each?",
     "answer": 5,
     "hints": [
      "30 ÷ 6 = ?",
      "6 × 5 = 30."
     ],
     "solution": "5"
    },
    "after": "Togetherlight fills the academy. Quill helps undo the last enchantment.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "lanterns",
      "namespace": "8:8",
      "guide": "Professor Pickles",
      "instructionSequence": false
     },
     "solo": {},
     "variation": {
      "family": "reasoning",
      "kind": "mixture",
      "namespace": "8:thirteenth",
      "tier": "Legendary",
      "level": 3
     },
     "arithmetic": {
      "kind": "math",
      "context": [
       "light crystals",
       "lanterns"
      ],
      "candy": false,
      "namespace": "8:thirteenth",
      "tier": "Legendary",
      "guide": "Professor Pickles"
     }
    }
   },
   {
    "id": "together",
    "title": "The runaway hat",
    "story": "Professor Pickles tries a graduation spell.\n\nHis hat grows legs, runs away and hides behind a magical wall!",
    "reward": 2,
    "puzzle": {
     "chapterTitle": "The runaway hat",
     "type": "tower-view",
     "story": "Professor Pickles tries a graduation spell.\n\nHis hat grows legs, runs away and hides behind a magical wall!",
     "prompt": "Pickles must look at the wall from above. Paint every square where a cube would appear in the view from above.",
     "width": 3,
     "height": 3,
     "maxHeight": 2,
     "direction": "top",
     "hideHeights": true,
     "authoredHeights": [
      [
       2,
       1,
       0
      ],
      [
       1,
       0,
       2
      ],
      [
       1,
       1,
       0
      ]
     ],
     "heights": [
      [
       1,
       1,
       0
      ],
      [
       1,
       0,
       2
      ],
      [
       2,
       1,
       0
      ]
     ],
     "activityHints": [
      "Imagine looking straight down from the ceiling.",
      "A tall stack and a short stack each cover one square when viewed from above."
     ],
     "after": "Pickles flies over the wall and finds his hat.\n\nIt has already put on two tiny shoes and enrolled itself in school.",
     "activityVersion": "reflection-a|8:together",
     "varietyVersion": "reflection-a|8:together",
     "fixed": true
    },
    "after": "Pickles flies over the wall and finds his hat.\n\nIt has already put on two tiny shoes and enrolled itself in school.",
    "authored": true,
    "generator": {
     "fixed": true
    }
   }
  ],
  "milestoneSummary": "academy"
 },
 {
  "id": 9,
  "title": "The Moonbase Mail Run",
  "subtitle": "Deliver special letters on the moon.",
  "icon": "🚀",
  "color": "#426e9d",
  "rating": "Explorer",
  "guide": "Nia the astronaut mouse",
  "history": "Deliver the moon mail and help a homesick robot feel welcome.",
  "ending": "Every moon letter reaches its home. The robot opens its friend’s reply.\n\n“Found Nia’s moon boot! We’re using it as a flowerpot. The moon daisies love it.”\n\nNia looks down at her sock. “Could they post it back before lunch?”",
  "scenes": [
   {
    "id": "mailbags",
    "title": "A rocket full of letters",
    "story": "Nia floats past wearing one enormous moon boot. “The other boot is delivering itself!” Help sort the mail.",
    "reward": 2,
    "puzzle": {
     "type": "number",
     "prompt": "There are 4 mailbags with 6 letters each. How many letters altogether?",
     "answer": 24,
     "hints": [
      "Find 4 × 6.",
      "6 + 6 + 6 + 6 = 24."
     ],
     "solution": "24",
     "dynamicMath": {
      "kind": "multiply",
      "noun": "letters",
      "container": "mailbags"
     }
    },
    "after": "The delivery rocket has room for every letter.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "9:0",
      "guide": "Nia the astronaut mouse",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "9:mailbags",
      "tier": "Explorer",
      "guide": "Nia the astronaut mouse"
     }
    }
   },
   {
    "id": "cargo",
    "title": "The cargo checklist",
    "story": "A robot wants to remember the cargo before the airlock closes. Study together, then hide the list.",
    "reward": 2,
    "puzzle": {
     "type": "memory",
     "prompt": "Look at the objects. Say them together, then hide them and recall them in order. You can look again anytime.",
     "items": [
      "moon",
      "boot",
      "flag",
      "star"
     ],
     "answer": [
      "moon",
      "boot",
      "flag",
      "star"
     ],
     "hints": [
      "Group the objects into pairs.",
      "The first two are moon and boot."
     ],
     "solution": "moon, boot, flag, star",
     "memoryBank": [
      "moon",
      "boot",
      "flag",
      "star",
      "ship",
      "rock",
      "map",
      "dish",
      "bolt",
      "lamp",
      "rope",
      "ring"
     ]
    },
    "after": "The cargo is checked. The robot gives a cheerful beep.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "9:1",
      "guide": "Nia the astronaut mouse",
      "instructionSequence": true
     },
     "solo": {
      "namespace": "9:cargo",
      "kind": "number-recall",
      "story": "Nia’s cargo scanner flashes the crate numbers. Memorize their order before hiding the scanner display.",
      "level": {
       "count": 3,
       "min": 1,
       "max": 9
      }
     },
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "9:cargo",
      "tier": "Explorer",
      "guide": "Nia the astronaut mouse"
     }
    }
   },
   {
    "id": "snacks",
    "title": "Snacks for the crew",
    "story": "Even an astronaut mouse needs a snack break. Help every crew member get a fair share.",
    "reward": 2,
    "puzzle": {
     "type": "number",
     "prompt": "Share 24 snacks equally among 6 lunchboxes. How many snacks per group?",
     "answer": 4,
     "hints": [
      "Find 24 ÷ 6.",
      "6 × 4 = 24."
     ],
     "solution": "4",
     "dynamicMath": {
      "kind": "divide",
      "noun": "snacks",
      "container": "lunchboxes"
     }
    },
    "after": "No astronaut is left out.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "9:2",
      "guide": "Nia the astronaut mouse",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "9:snacks",
      "tier": "Explorer",
      "guide": "Nia the astronaut mouse"
     }
    }
   },
   {
    "id": "friend",
    "title": "The Moonbeam Relay",
    "story": "The little robot has a letter for its friend, but the transmitter cannot reach the satellite directly. Nia finds two adjustable reflectors.\n\n“While we’re looking,” she says, “has anyone seen my other moon boot?”",
    "reward": 2,
    "puzzle": {
     "type": "reflector-relay",
     "fixed": true,
     "prompt": "Turn the reflectors, then test the beam. Send the transmitter’s signal to the receiver.",
     "width": 5,
     "height": 5,
     "source": [
      0,
      3
     ],
     "direction": [
      1,
      0
     ],
     "receiver": [
      4,
      1
     ],
     "reflectors": [
      {
       "id": "lower",
       "position": [
        2,
        3
       ],
       "initial": "\\"
      },
      {
       "id": "upper",
       "position": [
        2,
        1
       ],
       "initial": "\\"
      }
     ],
     "activityHints": [
      "Think about where each diagonal sends a beam coming from the left.",
      "Follow the beam one straight section at a time.",
      "The first reflector needs to send the beam toward the other reflector."
     ]
    },
    "after": "The beam reaches the satellite. The robot slides its letter into the transmitter.\n\n“Ready for the next shared signal!”",
    "authored": true,
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "launch",
    "title": "Synchronize the Satellites",
    "story": "Both satellites sent a startup test together at beat 1. Now they must send the robot’s letter together on their next shared transmission.",
    "reward": 2,
    "puzzle": {
     "type": "periodic-sync",
     "fixed": true,
     "prompt": "After their first simultaneous transmission, at which beat will the satellites next transmit together? Predict the beat, then run the signals.",
     "answerLabel": "Next shared beat",
     "afterBeat": 1,
     "signals": [
      {
       "id": "A",
       "label": "Satellite A",
       "icon": "🛰️",
       "color": "#3f8dab",
       "first": 1,
       "interval": 3
      },
      {
       "id": "B",
       "label": "Satellite B",
       "icon": "🛰️",
       "color": "#9970ba",
       "first": 1,
       "interval": 4
      }
     ],
     "activityHints": [
      "Start at each satellite’s first beat and make jumps of its interval.",
      "Look for a beat that appears in both patterns.",
      "Their opening transmission was just a test. You need the next shared beat after that."
     ]
    },
    "after": "The satellites send together. The robot’s letter reaches its friend!\n\nA reply arrives: “About Nia’s missing moon boot…”",
    "authored": true,
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   }
  ]
 },
 {
  "id": 30,
  "title": "The Time-Travel Picnic",
  "subtitle": "Fix the clock before the picnic starts.",
  "icon": "🕰️",
  "color": "#477c9d",
  "rating": "Explorer",
  "tier": "Explorer",
  "guide": "Detective Whiskers",
  "history": "The clockwork picnic portal is running early. Mr Hops knows exactly how far its hands must move. Set the clock so every visitor arrives together.",
  "ending": "The portal opens at the right moment. Nobody misses the picnic, including a very punctual tortoise.",
  "reasoningID": "clock-portal",
  "scenes": [
   {
    "id": "clock-portal",
    "title": "The Picnic Between the Minutes",
    "story": "The clockwork picnic portal is running early. Mr Hops knows exactly how far its hands must move. Set the clock so every visitor arrives together.",
    "after": "The portal opens at the right moment. Nobody misses the picnic, including a very punctual tortoise.",
    "reward": 3,
    "puzzle": {
     "type": "reasoning",
     "roomID": "clock-portal"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "30:0",
      "guide": "Detective Whiskers",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "30:clock-portal",
      "tier": "Explorer",
      "guide": "Detective Whiskers"
     }
    }
   }
  ]
 },
 {
  "id": 10,
  "title": "The Firefly Forest",
  "subtitle": "Follow the lights through the forest.",
  "icon": "🌳",
  "color": "#387d55",
  "rating": "Explorer",
  "guide": "Flick the firefly",
  "history": "Guide a tiny forest parade home before its picnic gets cold.",
  "ending": "The parade reaches the hollow-tree village. Everyone shares a warm picnic, and Flick lights a tiny lantern just for your team.",
  "scenes": [
   {
    "id": "pattern",
    "title": "The flashing trail",
    "story": "Flick blinks in patterns because talking with a mouth full of pollen is difficult. Follow the next flash.",
    "reward": 2,
    "puzzle": {
     "type": "number",
     "prompt": "What comes next? 3, 7, 11, 15, 19, __",
     "answer": 23,
     "hints": [
      "Add 4 each time.",
      "19 + 4 = 23."
     ],
     "solution": "23",
     "dynamicMath": {
      "kind": "pattern",
      "noun": "lights",
      "container": "branches"
     }
    },
    "after": "The trail lights up between the ferns.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "10:0",
      "guide": "Flick the firefly",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "10:pattern",
      "tier": "Explorer",
      "guide": "Flick the firefly"
     }
    }
   },
   {
    "id": "seeds",
    "title": "The seed picnic",
    "story": "The beetles brought enough seeds, but their baskets are mixed up. Share the picnic fairly.",
    "reward": 2,
    "puzzle": {
     "type": "number",
     "prompt": "Share 24 seeds equally among 6 baskets. How many seeds per group?",
     "answer": 4,
     "hints": [
      "Find 24 ÷ 6.",
      "6 × 4 = 24."
     ],
     "solution": "4",
     "dynamicMath": {
      "kind": "divide",
      "noun": "seeds",
      "container": "baskets"
     }
    },
    "after": "Every little beetle gets a picnic basket.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "10:1",
      "guide": "Flick the firefly",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "10:seeds",
      "tier": "Explorer",
      "guide": "Flick the firefly"
     }
    }
   },
   {
    "id": "bridge",
    "title": "The leaf bridge",
    "story": "A sign says: “Moss, Oak, Fern, Pine.” Step on the leaf names in that order.",
    "reward": 2,
    "puzzle": {
     "type": "sequence",
     "prompt": "Type or tap the leaf names in the sign’s order.",
     "answer": [
      "Moss",
      "Oak",
      "Fern",
      "Pine"
     ],
     "hints": [
      "Start Moss, then Oak.",
      "Finish Fern, then Pine."
     ],
     "solution": "Moss, Oak, Fern, Pine"
    },
    "after": "The leaf bridge unfolds without a wobble.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "10:2",
      "guide": "Flick the firefly",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "dates",
      "namespace": "10:bridge",
      "tier": "Explorer",
      "level": 0
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "10:bridge",
      "tier": "Explorer",
      "guide": "Flick the firefly"
     }
    }
   },
   {
    "id": "path",
    "title": "The River Ferry",
    "story": "A fox, a rabbit and a basket of carrots wait beside the river. Flick pilots a very small ferry.\n\nThe fox keeps starting games of chase. The rabbit keeps unpacking the carrots.",
    "reward": 2,
    "puzzle": {
     "type": "crossing",
     "fixed": true,
     "prompt": "Ferry everyone and the carrots across the river. Flick always operates the ferry and may cross alone.",
     "items": [
      {
       "id": "fox",
       "label": "Fox",
       "icon": "🦊"
      },
      {
       "id": "rabbit",
       "label": "Rabbit",
       "icon": "🐇"
      },
      {
       "id": "carrots",
       "label": "Carrots",
       "icon": "🥕"
      }
     ],
     "operator": {
      "label": "Flick",
      "icon": "✨"
     },
     "vehicleIcon": "⛵",
     "maxPassengers": 1,
     "allowEmpty": true,
     "actionLabel": "Cross the river",
     "forbiddenPairs": [
      {
       "items": [
        "fox",
        "rabbit"
       ],
       "message": "Those two would start a game of chase without Flick! Choose a crossing that keeps them supervised."
      },
      {
       "items": [
        "rabbit",
        "carrots"
       ],
       "message": "Rabbit would start an unplanned picnic! Flick needs to stay nearby."
      }
     ],
     "factClues": [
      "The ferry carries Flick and at most one other passenger or item.",
      "Do not leave Fox and Rabbit together without Flick.",
      "Do not leave Rabbit and the carrots together without Flick."
     ],
     "activityHints": [
      "Who needs supervision on both sides of the river?",
      "A return crossing can be useful even when nobody new comes along.",
      "You can bring a passenger back if it helps keep the banks peaceful."
     ]
    },
    "after": "The fox, rabbit and carrots reach the far bank. A sleepy snail points out a shortcut beneath a mushroom.\n\n“No racing on the ferry!” Flick calls after the fox.",
    "authored": true,
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "parade",
    "title": "The lantern parade",
    "story": "Invent a silent lantern signal for the next group of travelers.",
    "reward": 2,
    "puzzle": {
     "type": "physical",
     "prompt": "Make a celebration together. Small gestures, drawings, and solo pretend friends all count.",
     "tasks": [
      "Invent a firefly signal with a finger, wave, or drawing.",
      "Lead a tiny seated or walking parade. Solo: use pretend friends.",
      "Invite the slowest parade member to lead the last step."
     ],
     "hints": [
      "Stay seated if you prefer. Small hand movements count.",
      "Work together, or act both parts if you are playing alone."
     ],
     "solution": "Check each task when everyone has tried it."
    },
    "after": "Your signal guides the whole parade home.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "10:4",
      "guide": "Flick the firefly",
      "instructionSequence": true
     },
     "solo": {
      "namespace": "10:parade",
      "kind": "poses",
      "pool": [
       "star",
       "heart",
       "mountain",
       "butterfly",
       "magician",
       "robot"
      ]
     },
     "variation": {
      "family": "variety",
      "kind": "letter",
      "letters": [
       "T",
       "Y",
       "X"
      ],
      "onlyPoses": true,
      "namespace": "10:parade",
      "tier": "Explorer",
      "level": 0
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "10:parade",
      "tier": "Explorer",
      "guide": "Flick the firefly"
     }
    }
   }
  ]
 },
 {
  "id": 31,
  "title": "The Snowflake Letter",
  "subtitle": "Decode a magical letter to winter.",
  "icon": "❄️",
  "color": "#497c78",
  "rating": "Legendary 🔥🔥",
  "tier": "Legendary",
  "guide": "Professor Pickles",
  "history": "A frost sprite folds a sheet of magical paper and punches two holes. The unfolded pattern is the address on a letter to winter. Predict the whole pattern before opening the sheet.",
  "ending": "The snowflake address sparkles across the sky. Winter replies with a soft flurry and a promise to keep every doorstep clear.",
  "reasoningID": "frost-fold",
  "scenes": [
   {
    "id": "frost-fold",
    "title": "The Snowflake Letter",
    "story": "A frost sprite folds a sheet of magical paper and punches two holes. The unfolded pattern is the address on a letter to winter. Predict the whole pattern before opening the sheet.",
    "after": "The first puzzle is solved. Your new clue leads to the snow-mail trail.",
    "reward": 3,
    "puzzle": {
     "type": "reasoning",
     "roomID": "frost-fold"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "31:0",
      "guide": "Professor Pickles",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "31:frost-fold",
      "tier": "Legendary",
      "guide": "Professor Pickles"
     }
    }
   },
   {
    "id": "frost-fold-followup-1",
    "title": "The snow-mail trail",
    "story": "The unfolded letter points through a snowy maze. Find a clear path.",
    "after": "That challenge is complete. One more clue is waiting.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "maze",
     "prompt": "Guide the paw to the gem through the clear squares. Use direction buttons or arrow keys. Walls cannot be crossed.",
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
       1,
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
       1,
       3
      ],
      [
       2,
       3
      ],
      [
       3,
       3
      ]
     ],
     "hints": [
      "The top row is clear.",
      "Cross the top, then go down the right edge."
     ],
     "solution": "Right, right, right, right, down, down, down, down."
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "31:1",
      "guide": "Professor Pickles",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "path",
      "namespace": "31:frost-fold-followup-1",
      "tier": "Legendary",
      "level": 3
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "31:frost-fold-followup-1",
      "tier": "Legendary",
      "guide": "Professor Pickles"
     }
    }
   },
   {
    "id": "frost-fold-followup-2",
    "title": "The winter rune seal",
    "story": "Restore the balanced number seal that keeps the letter warm.",
    "after": "The snowflake address sparkles across the sky. Winter replies with a soft flurry and a promise to keep every doorstep clear.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "grid",
     "prompt": "Complete the nine-square rune seal. Use 1–9 once each. Every row, column and diagonal must total 15.",
     "answer": [
      8,
      1,
      6,
      3,
      5,
      7,
      4,
      9,
      2
     ],
     "givens": [
      8,
      0,
      0,
      0,
      5,
      0,
      0,
      0,
      2
     ],
     "solution": "8 1 6 / 3 5 7 / 4 9 2",
     "hints": [
      "Consider opposite positions.",
      "Check the rows and columns."
     ]
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "31:2",
      "guide": "Professor Pickles",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "view",
      "side": "back",
      "namespace": "31:frost-fold-followup-2",
      "tier": "Legendary",
      "level": 3
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "31:frost-fold-followup-2",
      "tier": "Legendary",
      "guide": "Professor Pickles"
     }
    }
   }
  ]
 },
 {
  "id": 32,
  "title": "The Ghost’s Seat Shuffle",
  "subtitle": "Who belongs in each seat?",
  "icon": "👻",
  "color": "#75609d",
  "rating": "Expert 🔥",
  "tier": "Expert",
  "guide": "Oliver the ghost",
  "history": "A playful ghost has shuffled the guests’ seats and forgotten where everyone began. Rewind the swaps to restore the seating plan before the puppet show starts.",
  "ending": "Every guest finds the right seat. The ghost volunteers to shuffle the cushions next time instead of the audience.",
  "reasoningID": "ghost-swap",
  "scenes": [
   {
    "id": "ghost-swap",
    "title": "The Ghost’s Disappearing Seats",
    "story": "A playful ghost has shuffled the guests’ seats and forgotten where everyone began. Rewind the swaps to restore the seating plan before the puppet show starts.",
    "after": "The first puzzle is solved. Your new clue leads to the puppet-show props.",
    "reward": 3,
    "puzzle": {
     "type": "reasoning",
     "roomID": "ghost-swap"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "32:0",
      "guide": "Oliver the ghost",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "32:ghost-swap",
      "tier": "Expert",
      "guide": "Oliver the ghost"
     }
    }
   },
   {
    "id": "ghost-swap-followup-1",
    "title": "The puppet-show props",
    "story": "Remember the stage props before the ghost turns off the lantern.",
    "after": "That challenge is complete. One more clue is waiting.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "memory",
     "prompt": "Study these travel treasures, then hide them and recall their order. Type or tap the items.",
     "items": [
      "puppet",
      "crown",
      "drum",
      "ribbon",
      "wand"
     ],
     "answer": [
      "puppet",
      "crown",
      "drum",
      "ribbon",
      "wand"
     ],
     "memoryBank": [
      "puppet",
      "crown",
      "drum",
      "ribbon",
      "wand",
      "key",
      "moon",
      "bell",
      "leaf",
      "cup",
      "star",
      "hat",
      "shell",
      "apple",
      "frog",
      "cake"
     ],
     "solution": "puppet, crown, drum, ribbon, wand",
     "hints": [
      "Group items into pairs.",
      "Use a silly story."
     ]
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "32:1",
      "guide": "Oliver the ghost",
      "instructionSequence": true
     },
     "solo": {
      "namespace": "32:ghost-swap-followup-1",
      "kind": "number-recall",
      "story": "The puppet-show props have numbered tickets. Remember their order before the ghost mixes up the ticket tray.",
      "level": {
       "count": 6,
       "min": 10,
       "max": 49
      }
     },
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "32:ghost-swap-followup-1",
      "tier": "Expert",
      "guide": "Oliver the ghost"
     }
    }
   },
   {
    "id": "ghost-swap-followup-2",
    "title": "One more seat dance",
    "story": "The ghost repeats the same swap. Follow a guest through the dance.",
    "after": "Every guest finds the right seat. The ghost volunteers to shuffle the cushions next time instead of the audience.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "choice",
     "fixed": true,
     "prompt": "Seats start Bat, Cat, Owl, Fox from left to right. Swap seats 2 and 4 3 times. Who finishes in seat 2?",
     "options": [
      "Fox",
      "Owl",
      "Cat",
      "Bat"
     ],
     "answers": [
      "Fox"
     ],
     "solution": "Fox",
     "hints": [
      "Follow the same two seats through every swap.",
      "Compare what happens after an odd or an even number of swaps."
     ],
     "audit": {
      "kind": "swaps",
      "items": [
       "Bat",
       "Cat",
       "Owl",
       "Fox"
      ],
      "pair": [
       1,
       3
      ],
      "times": 3,
      "seat": 1
     }
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "32:2",
      "guide": "Oliver the ghost",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "layers",
      "args": [
       6,
       false
      ],
      "namespace": "32:ghost-swap-followup-2",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "32:ghost-swap-followup-2",
      "tier": "Expert",
      "guide": "Oliver the ghost"
     }
    }
   }
  ]
 },
 {
  "id": 11,
  "title": "The Penguin Post Office",
  "subtitle": "Deliver snow mail and rescue a seal.",
  "icon": "🐧",
  "color": "#347c94",
  "rating": "Explorer",
  "guide": "Pip the penguin postmaster",
  "history": "Sort the snow mail and reunite a seal pup with its family.",
  "ending": "The seal family is together again. Pip opens a cozy snow café, where every explorer gets a pretend mug of warm cocoa.",
  "scenes": [
   {
    "id": "stamps",
    "title": "The slippery stamp desk",
    "story": "Pip slides into a pile of envelopes. “Excellent filing system!” Count the stamps before they slide away.",
    "reward": 2,
    "puzzle": {
     "type": "number",
     "prompt": "There are 4 sheets with 6 stamps each. How many stamps altogether?",
     "answer": 24,
     "hints": [
      "Find 4 × 6.",
      "6 + 6 + 6 + 6 = 24."
     ],
     "solution": "24",
     "dynamicMath": {
      "kind": "multiply",
      "noun": "stamps",
      "container": "sheets"
     }
    },
    "after": "The letters have all the stamps they need.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "11:0",
      "guide": "Pip the penguin postmaster",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "11:stamps",
      "tier": "Explorer",
      "guide": "Pip the penguin postmaster"
     }
    }
   },
   {
    "id": "packing",
    "title": "The sled checklist",
    "story": "Remember the sled supplies so nothing gets left on the ice.",
    "reward": 2,
    "puzzle": {
     "type": "memory",
     "prompt": "Look at the objects. Say them together, then hide them and recall them in order. You can look again anytime.",
     "items": [
      "hat",
      "fish",
      "rope",
      "bell",
      "map"
     ],
     "answer": [
      "hat",
      "fish",
      "rope",
      "bell",
      "map"
     ],
     "hints": [
      "Group the objects into pairs.",
      "The first two are hat and fish."
     ],
     "solution": "hat, fish, rope, bell, map",
     "memoryBank": [
      "hat",
      "fish",
      "rope",
      "bell",
      "map",
      "sled",
      "boot",
      "flag",
      "sock",
      "cup",
      "star",
      "coin"
     ]
    },
    "after": "The sled is packed snugly.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "11:1",
      "guide": "Pip the penguin postmaster",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "11:packing",
      "tier": "Explorer",
      "guide": "Pip the penguin postmaster"
     }
    }
   },
   {
    "id": "cocoa",
    "title": "Warm cocoa for everyone",
    "story": "A seal family has made pretend cocoa for the helpers. Work out the fair share.",
    "reward": 2,
    "puzzle": {
     "type": "number",
     "prompt": "Share 24 marshmallows equally among 6 mugs. How many marshmallows per group?",
     "answer": 4,
     "hints": [
      "Find 24 ÷ 6.",
      "6 × 4 = 24."
     ],
     "solution": "4",
     "dynamicMath": {
      "kind": "divide",
      "noun": "marshmallows",
      "container": "mugs"
     }
    },
    "after": "The helpers are warm and ready to go.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "11:2",
      "guide": "Pip the penguin postmaster",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "11:cocoa",
      "tier": "Explorer",
      "guide": "Pip the penguin postmaster"
     }
    }
   },
   {
    "id": "sign",
    "title": "The Wobbly Sled",
    "story": "Pip loads six parcels onto a wobbly sled. The seal family is waiting, but the sled keeps leaning sideways.",
    "reward": 2,
    "puzzle": {
     "type": "equal-distribution",
     "fixed": true,
     "prompt": "Put exactly three parcels on each side of the sled. Both sides must have the same total weight.",
     "items": [
      {
       "id": "parcel-1",
       "label": "1 points",
       "icon": "📦",
       "weight": 1
      },
      {
       "id": "parcel-2",
       "label": "2 points",
       "icon": "📦",
       "weight": 2
      },
      {
       "id": "parcel-3",
       "label": "3 points",
       "icon": "📦",
       "weight": 3
      },
      {
       "id": "parcel-4",
       "label": "4 points",
       "icon": "📦",
       "weight": 4
      },
      {
       "id": "parcel-5",
       "label": "5 points",
       "icon": "📦",
       "weight": 5
      },
      {
       "id": "parcel-7",
       "label": "7 points",
       "icon": "📦",
       "weight": 7
      }
     ],
     "slotsPerSide": 3,
     "activityHints": [
      "Both the number of parcels and their weights matter.",
      "Think about what a fair share of all the weight would be.",
      "Try two partners for the heaviest parcel, then compare the other side."
     ],
     "solvedRider": {
      "icon": "🐧",
      "side": 0
     }
    },
    "after": "The sled balances perfectly. Pip jumps aboard—and it tilts again.\n\n“Oh. I forgot to weigh the penguin!”",
    "authored": true,
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "welcome",
    "title": "The Last Delivery",
    "story": "Pip reaches the delivery station with one final parcel. The seal family needs it before their snow café opens.",
    "reward": 2,
    "puzzle": {
     "type": "timetable",
     "fixed": true,
     "prompt": "Which sled should Pip take?",
     "readyAt": 600,
     "deadline": 630,
     "columns": [
      {
       "key": "label",
       "label": "Sled"
      },
      {
       "key": "departure",
       "label": "Departure"
      },
      {
       "key": "arrival",
       "label": "Arrival"
      }
     ],
     "rows": [
      {
       "id": "A",
       "label": "A",
       "departure": 595,
       "arrival": 615
      },
      {
       "id": "B",
       "label": "B",
       "departure": 605,
       "arrival": 625
      },
      {
       "id": "C",
       "label": "C",
       "departure": 610,
       "arrival": 635
      }
     ],
     "factClues": [
      "Pip reaches the station at 10:00 AM.",
      "The parcel must arrive before 10:30 AM."
     ],
     "activityHints": [
      "Pip cannot catch a sled that has already left.",
      "Compare the arrival times with the café’s opening time.",
      "The chosen sled must fit both time requirements."
     ]
    },
    "after": "The final parcel arrives before the café opens. The seal family waves Pip inside, where cocoa is already waiting.",
    "authored": true,
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   }
  ]
 },
 {
  "id": 33,
  "title": "The Lantern Towers",
  "subtitle": "Light the way for a lost airship.",
  "icon": "🏯",
  "color": "#a0753c",
  "rating": "Legendary 🔥🔥",
  "tier": "Legendary",
  "guide": "Mango the monkey",
  "history": "Five lantern towers are ready to send a welcome signal. Connected towers must use different runes, and the city has only a small rune supply. Find a clever way to reuse it.",
  "ending": "The towers send their signal with the smallest set of runes. A lost airship sees the lights and sails safely into town.",
  "reasoningID": "tower-network",
  "scenes": [
   {
    "id": "tower-network",
    "title": "The Lantern Tower Signal",
    "story": "Five lantern towers are ready to send a welcome signal. Connected towers must use different runes, and the city has only a small rune supply. Find a clever way to reuse it.",
    "after": "The first puzzle is solved. Your new clue leads to the airship cable.",
    "reward": 3,
    "puzzle": {
     "type": "reasoning",
     "roomID": "tower-network"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "33:0",
      "guide": "Mango the monkey",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "33:tower-network",
      "tier": "Legendary",
      "guide": "Mango the monkey"
     }
    }
   },
   {
    "id": "tower-network-followup-1",
    "title": "The airship cable",
    "story": "Connect the signal cable so the lost airship can receive the tower message.",
    "after": "That challenge is complete. One more clue is waiting.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "rotation",
     "prompt": "Turn the rune tiles to connect IN on the left to OUT on the right. Every touching edge must connect.",
     "ports": [
      [
       1,
       2
      ],
      [
       2,
       3
      ],
      [
       1,
       2
      ],
      [
       2,
       3
      ],
      [
       0,
       2
      ],
      [
       0,
       1
      ],
      [
       0,
       1
      ],
      [
       1,
       3
      ],
      [
       0,
       3
      ]
     ],
     "initial": [
      2,
      1,
      3,
      2,
      1,
      3,
      1,
      2,
      1
     ],
     "answer": [
      1,
      0,
      0,
      2,
      1,
      2,
      0,
      0,
      1
     ],
     "hints": [
      "Try a path through tiles 1, 4, 5, 6, and 9.",
      "Tile 1 needs a path to the left and down. Tile 9 needs a path up and right."
     ],
     "solution": "Use the repair spell to arrange a working path, then check it."
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "33:1",
      "guide": "Mango the monkey",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "33:tower-network-followup-1",
      "tier": "Legendary",
      "guide": "Mango the monkey"
     }
    }
   },
   {
    "id": "tower-network-followup-2",
    "title": "The landing-pad seal",
    "story": "Balance the landing-pad numbers before the airship arrives.",
    "after": "The towers send their signal with the smallest set of runes. A lost airship sees the lights and sails safely into town.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "grid",
     "prompt": "Complete the nine-square rune seal. Use 1–9 once each. Every row, column and diagonal must total 15.",
     "answer": [
      8,
      1,
      6,
      3,
      5,
      7,
      4,
      9,
      2
     ],
     "givens": [
      8,
      0,
      0,
      0,
      5,
      0,
      0,
      0,
      2
     ],
     "solution": "8 1 6 / 3 5 7 / 4 9 2",
     "hints": [
      "Consider opposite positions.",
      "Check the rows and columns."
     ]
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "33:2",
      "guide": "Mango the monkey",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "tiles",
      "namespace": "33:tower-network-followup-2",
      "tier": "Legendary",
      "level": 3
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "33:tower-network-followup-2",
      "tier": "Legendary",
      "guide": "Mango the monkey"
     }
    }
   }
  ]
 },
 {
  "id": 12,
  "title": "The Island That Disappears",
  "subtitle": "Find Captain Buttons’ treasure before the island vanishes.",
  "icon": "🏴‍☠️",
  "color": "#a36a35",
  "rating": "Adventurer",
  "guide": "Captain Buttons the otter",
  "history": "Find the missing kindness map and share the island treasure.",
  "ending": "Captain Buttons folds the three fake treasure maps into paper hats.\n\nA little crab librarian puts one on.\n\n“Shhh! This is a library!”\n\nCaptain Buttons whispers, “Arrr.”",
  "scenes": [
   {
    "id": "supplies",
    "title": "The One-Hour Island",
    "story": "Every morning, a mysterious island rises out of the sea. One hour later, it disappears again.\n\nCaptain Buttons left his favorite treasure chest there yesterday.\n\n“Quick! We need to get it back!”\n\nHelp the captain pack biscuits for the expedition.",
    "reward": 3,
    "puzzle": {
     "type": "number",
     "prompt": "There are 4 crates with 6 biscuits each, plus 3 extra biscuits. How many altogether?",
     "answer": 27,
     "hints": [
      "First multiply 4 × 6.",
      "Then add 3 to 24."
     ],
     "solution": "27",
     "dynamicMath": {
      "kind": "mix",
      "noun": "biscuits",
      "container": "crates"
     }
    },
    "after": "The island rises from the sea. Captain Buttons takes off his hat, and four treasure maps tumble out.\n\n“Oh dear!”",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "12:0",
      "guide": "Captain Buttons the otter",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "12:supplies",
      "tier": "Adventurer",
      "guide": "Captain Buttons the otter"
     }
    }
   },
   {
    "id": "map-forgery",
    "title": "Four Almost-Right Maps",
    "story": "“Oh dear! Only one of these maps is real!”",
    "after": "The real map leads to a shell-shaped chest at the dock.",
    "reward": 3,
    "puzzle": {
     "type": "reasoning",
     "roomID": "map-forgery"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "41:0",
      "guide": "Mango the monkey",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "41:map-forgery",
      "tier": "Expert",
      "guide": "Mango the monkey"
     }
    },
    "instruction": "Each of the three fake maps shares exactly two marked places with the real map. Which map is real?",
    "hints": [
     "Pick one map and compare it with each of the other three maps."
    ],
    "widgetCopy": {
     "mapLandmarks": [
      {
       "id": 1,
       "name": "Palm tree",
       "kind": "palm",
       "x": 40,
       "y": 65
      },
      {
       "id": 2,
       "name": "Shell rock",
       "kind": "shell",
       "x": 155,
       "y": 92
      },
      {
       "id": 3,
       "name": "Bell tower",
       "kind": "bell",
       "x": 105,
       "y": 45
      },
      {
       "id": 4,
       "name": "Cave",
       "kind": "cave",
       "x": 45,
       "y": 145
      },
      {
       "id": 5,
       "name": "Pond",
       "kind": "pond",
       "x": 105,
       "y": 135
      },
      {
       "id": 6,
       "name": "Picnic table",
       "kind": "table",
       "x": 160,
       "y": 150
      }
     ]
    }
   },
   {
    "id": "code",
    "title": "The Secret Shell Lock",
    "story": "Captain Buttons finds a locked chest with four numbered shells beside it.\n\n“I remember the numbers, but I’ve forgotten their order!”",
    "reward": 3,
    "puzzle": {
     "type": "code",
     "fixed": true,
     "availableDigits": [
      "0",
      "2",
      "4",
      "6"
     ],
     "singleUse": true,
     "prompt": "Use each digit exactly once. What is the four-digit code?",
     "factClues": [
      "The first two digits add up to 6.",
      "The last two digits are 2 apart.",
      "The first digit is larger than the second.",
      "The last digit is larger than the third."
     ],
     "answer": "6024",
     "activityHints": [
      "Which pairs of numbers add up to 6?",
      "For each pair, check whether the two remaining numbers are 2 apart."
     ]
    },
    "after": "The chest opens, revealing the island trail and a mysterious card:\n\n“The door home remembers the captain’s books.”",
    "authored": true,
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "trail",
    "title": "The Slippery Island Trail",
    "story": "Captain Buttons steps onto a path covered with magical slippery seaweed.\n\n“Whoa! I can’t stop sliding!”\n\nHelp him reach the treasure door.",
    "reward": 3,
    "puzzle": {
     "type": "maze",
     "fixed": true,
     "movement": "slide",
     "width": 6,
     "height": 6,
     "start": [
      0,
      5
     ],
     "end": [
      5,
      0
     ],
     "walls": [
      [
       4,
       0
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
       5,
       2
      ],
      [
       2,
       3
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
       2,
       5
      ]
     ],
     "actor": "🦦",
     "goalIcon": "🚪",
     "prompt": "Captain Buttons slides in the direction you choose until a rock or the edge stops him. Help him reach the treasure door.",
     "activityHints": [
      "Before sliding, find the square where Captain Buttons will stop.",
      "Some rocks are helpful. They let you stop in places where you couldn’t otherwise stop.",
      "Look at the treasure door. From which direction could you slide into it? Try working backward."
     ]
    },
    "after": "Captain Buttons slides straight through the doorway and lands headfirst in a pile of books.\n\n“Exactly as I planned!”",
    "authored": true,
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "treasure",
    "title": "Which Chest Comes Home?",
    "story": "Two chests sit beside each other. Captain Buttons needs to bring back the missing library supplies.",
    "reward": 3,
    "puzzle": {
     "type": "choice",
     "prompt": "Which chest should the crew bring home?",
     "options": [
      "Only the captain",
      "Books and art for the whole island"
     ],
     "answers": [
      "Books and art for the whole island"
     ],
     "hints": [
      "Your mission is to share.",
      "Choose the treasure for the whole island."
     ],
     "solution": "Books and art for the whole island",
     "fixed": true,
     "illustration": "chests",
     "activityHints": [
      "Think about what the library needs.",
      "Read both chest labels and compare them with your mission."
     ]
    },
    "after": "The crew loads the chest onto a little cart.\n\nSuddenly, the exit door closes with a click.\n\nDING!\n\nThe dock bell rings a warning. It’s almost time for the island to disappear!",
    "authored": true,
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "island-escape-clues",
    "title": "The Forgotten Password",
    "reward": 0,
    "story": "DING! The dock bell rings.\n\nThe exit door is locked!\n\n“Oh no! I set the password yesterday, but I can’t remember it!” says Captain Buttons.\n\nInspect the captain’s belongings to discover the password.",
    "puzzle": {
     "type": "inspection",
     "fixed": true,
     "prompt": "What is the door’s four-digit password?",
     "objects": [
      {
       "id": "diary",
       "label": "Captain’s diary",
       "icon": "📓",
       "text": "Yesterday, I left exactly one of my borrowed books on this island. I used its library number as the door’s password."
      },
      {
       "id": "tide-notice",
       "label": "Tide notice",
       "icon": "🌊",
       "text": "The island appears at 8 o’clock and disappears at 9 o’clock."
      },
      {
       "id": "receipt",
       "label": "Library receipt",
       "icon": "🧾",
       "text": "Captain Buttons’ library record.",
       "sections": [
        {
         "title": "Currently borrowed",
         "items": [
          "Boats",
          "Shells",
          "Silly Hats"
         ]
        },
        {
         "title": "Returned",
         "items": [
          "Ocean Animals"
         ]
        }
       ]
      },
      {
       "id": "letter",
       "label": "Letter from a friend",
       "icon": "✉️",
       "text": "Thanks for lending me Shells yesterday! I still have it at my house."
      },
      {
       "id": "catalog",
       "label": "Library catalog",
       "icon": "📚",
       "text": "Library numbers",
       "table": {
        "headers": [
         "Book",
         "Library number"
        ],
        "rows": [
         [
          "Boats",
          "2481"
         ],
         [
          "Ocean Animals",
          "7315"
         ],
         [
          "Silly Hats",
          "4602"
         ],
         [
          "Shells",
          "5923"
         ]
        ]
       }
      },
      {
       "id": "ship-log",
       "label": "Ship’s log",
       "icon": "🚢",
       "text": "The book Boats has been in the captain’s cabin since yesterday."
      }
     ],
     "fields": [
      {
       "id": "password",
       "kind": "code",
       "length": 4,
       "label": "Four-digit password"
      }
     ],
     "answer": {
      "password": "4602"
     },
     "hints": [
      "Have you inspected all the objects? Read the captain’s diary to understand how he chose the password.",
      "Compare the library receipt with the letter and the ship’s log. Where are the borrowed books now?",
      "Once you know which book was left on the island, look for its number in the library catalog."
     ],
     "displayMode": "single"
    },
    "generator": {
     "fixed": true
    },
    "after": "CLICK! The door swings open!\n\n“That’s it!” cries Captain Buttons. “Let’s get back to the ship!”\n\nThe crew escapes as the island gently sinks beneath the waves.",
    "stateVersion": 2
   },
   {
    "id": "crew",
    "title": "A Pirate Greeting",
    "story": "Back at the dock, Captain Buttons opens a library for everyone.",
    "reward": 3,
    "puzzle": {
     "type": "reflection",
     "fixed": true,
     "prompt": "Choose a friendly way to welcome the library’s first visitors:",
     "options": [
      "You can borrow my storybook!",
      "Let’s draw a treasure map!",
      "I can share my crayons!"
     ],
     "activityHints": []
    },
    "after": "The first visitors hurry in to choose their books. Captain Buttons has one last use for the spare maps…",
    "authored": true,
    "generator": {
     "fixed": true
    }
   }
  ],
  "storySequence": true
 },
 {
  "id": 34,
  "title": "The Stone Bridge",
  "subtitle": "Build a bridge from matching stones.",
  "icon": "🪨",
  "color": "#477c9d",
  "rating": "Legendary 🔥🔥",
  "tier": "Legendary",
  "guide": "Detective Whiskers",
  "history": "Coral finds a river with numbered bridge stones on its bank. Build the longest matching crossing from 1 to 4 so as many stones as possible have a job.",
  "ending": "The bridge reaches the far bank. The sea creatures cross in a grateful procession, with the smallest crab carrying the biggest flag.",
  "reasoningID": "stone-bridge",
  "scenes": [
   {
    "id": "stone-bridge",
    "title": "The Bridge of Matching Stones",
    "story": "Coral finds a river with numbered bridge stones on its bank. Build the longest matching crossing from 1 to 4 so as many stones as possible have a job.",
    "after": "The first puzzle is solved. Your new clue leads to the riverbank trail.",
    "reward": 3,
    "puzzle": {
     "type": "reasoning",
     "roomID": "stone-bridge"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "34:0",
      "guide": "Detective Whiskers",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "34:stone-bridge",
      "tier": "Legendary",
      "guide": "Detective Whiskers"
     }
    }
   },
   {
    "id": "stone-bridge-followup-1",
    "title": "The riverbank trail",
    "story": "Follow the clear bank trail to carry the bridge’s last flag home.",
    "after": "That challenge is complete. One more clue is waiting.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "maze",
     "prompt": "Guide the paw to the gem through the clear squares. Use direction buttons or arrow keys. Walls cannot be crossed.",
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
       1,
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
       1,
       3
      ],
      [
       2,
       3
      ],
      [
       3,
       3
      ]
     ],
     "hints": [
      "The top row is clear.",
      "Cross the top, then go down the right edge."
     ],
     "solution": "Right, right, right, right, down, down, down, down."
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "34:1",
      "guide": "Detective Whiskers",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "path",
      "namespace": "34:stone-bridge-followup-1",
      "tier": "Legendary",
      "level": 3
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "34:stone-bridge-followup-1",
      "tier": "Legendary",
      "guide": "Detective Whiskers"
     }
    }
   },
   {
    "id": "stone-bridge-followup-2",
    "title": "The bridge-builder’s cards",
    "story": "Arrange the number cards into a sentence that repairs the bridge sign.",
    "after": "The bridge reaches the far bank. The sea creatures cross in a grateful procession, with the smallest crab carrying the biggest flag.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "expression",
     "fixed": true,
     "prompt": "Use 1, 2, 3 once each to make 7. You may use +, −, ×, ÷ and brackets.",
     "operands": [
      1,
      2,
      3
     ],
     "target": 7,
     "solution": "1+2*3",
     "hints": [
      "Try different operation orders.",
      "Work backward from the target."
     ]
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "34:2",
      "guide": "Detective Whiskers",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "layers",
      "args": [
       7,
       false
      ],
      "namespace": "34:stone-bridge-followup-2",
      "tier": "Legendary",
      "level": 3
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "34:stone-bridge-followup-2",
      "tier": "Legendary",
      "guide": "Detective Whiskers"
     }
    }
   }
  ]
 },
 {
  "id": 13,
  "title": "Dinosaur Valley Rescue",
  "subtitle": "Help a baby dinosaur find its family.",
  "icon": "🦕",
  "color": "#718b3e",
  "rating": "Adventurer",
  "guide": "Dot the tiny triceratops",
  "history": "Help a baby dinosaur find its herd and protect the valley’s nests.",
  "ending": "The baby joins its herd. Dot discovers that a tiny triceratops can be a very big helper, and the valley celebrates with a leaf picnic.",
  "scenes": [
   {
    "id": "tracks",
    "title": "The stepping-stone tracks",
    "story": "Dot finds a trail of number stones near the river. Follow the pattern without getting your pretend socks wet.",
    "reward": 3,
    "puzzle": {
     "type": "number",
     "prompt": "What comes next? 3, 7, 11, 15, 19, __",
     "answer": 23,
     "hints": [
      "Add 4 each time.",
      "19 + 4 = 23."
     ],
     "solution": "23",
     "dynamicMath": {
      "kind": "pattern",
      "noun": "tracks",
      "container": "stones"
     }
    },
    "after": "The trail leads to the nursery meadow.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "13:0",
      "guide": "Dot the tiny triceratops",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "reasoning",
      "kind": "pattern",
      "namespace": "13:tracks",
      "tier": "Adventurer",
      "level": 1
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "13:tracks",
      "tier": "Adventurer",
      "guide": "Dot the tiny triceratops"
     }
    }
   },
   {
    "id": "nests",
    "title": "The nest inspector",
    "story": "The hatchlings followed their numbered nest trail in the wrong direction. Remember the six numbers, then guide them back from the last nest to the first.",
    "reward": 3,
    "puzzle": {
     "type": "memory",
     "prompt": "Look at the objects. Say them together, then hide them and recall them in order. You can look again anytime.",
     "items": [
      "leaf",
      "rock",
      "fern",
      "egg",
      "shell",
      "seed"
     ],
     "answer": [
      "leaf",
      "rock",
      "fern",
      "egg",
      "shell",
      "seed"
     ],
     "hints": [
      "Group the objects into pairs.",
      "The first two are leaf and rock."
     ],
     "solution": "leaf, rock, fern, egg, shell, seed",
     "memoryBank": [
      "leaf",
      "rock",
      "fern",
      "egg",
      "shell",
      "seed",
      "pond",
      "tree",
      "rain",
      "sun",
      "mud",
      "bark"
     ]
    },
    "after": "The hatchlings waddle back to their nests in reverse order. Dot declares it a backwards parade.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "13:1",
      "guide": "Dot the tiny triceratops",
      "instructionSequence": true
     },
     "solo": {
      "namespace": "13:nests",
      "kind": "number-recall",
      "story": "The hatchlings followed their numbered nest trail in the wrong direction. Remember the six numbers, then guide them back from the last nest to the first.",
      "level": {
       "count": 6,
       "min": 1,
       "max": 49,
       "mixed": true
      },
      "recallMode": "backward",
      "activityHints": [
       "Remember the last number as your starting point.",
       "Rehearse the numbers from the end toward the beginning."
      ]
     },
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "13:nests",
      "tier": "Adventurer",
      "guide": "Dot the tiny triceratops"
     }
    },
    "stateVersion": 2
   },
   {
    "id": "snacks",
    "title": "A herd-sized picnic",
    "story": "The herd has plenty of leaves. Work out a fair share for the picnic baskets.",
    "reward": 3,
    "puzzle": {
     "type": "number",
     "prompt": "Share 24 leaves equally among 6 baskets. How many leaves per group?",
     "answer": 4,
     "hints": [
      "Find 24 ÷ 6.",
      "6 × 4 = 24."
     ],
     "solution": "4",
     "dynamicMath": {
      "kind": "divide",
      "noun": "leaves",
      "container": "baskets"
     }
    },
    "after": "The herd follows the picnic trail toward the baby.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "13:2",
      "guide": "Dot the tiny triceratops",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "13:snacks",
      "tier": "Adventurer",
      "guide": "Dot the tiny triceratops"
     }
    }
   },
   {
    "id": "keeper",
    "title": "The nursery key",
    "story": "Three friendly valley helpers guard the nursery key. Listen carefully to their clues. Ash says “Birch has the key.” Birch says “I do not have the key.” Cedar says “Ash does not have the key.” Exactly one tells the truth.",
    "reward": 3,
    "puzzle": {
     "type": "logic",
     "prompt": "Only Ash, Birch, or Cedar has the key. Who has it?",
     "options": [
      "Ash",
      "Birch",
      "Cedar"
     ],
     "answers": [
      "Ash"
     ],
     "hints": [
      "Ash and Birch say opposite things, so one must tell the truth.",
      "Cedar must be lying. Ash has the key."
     ],
     "solution": "Ash"
    },
    "after": "The nursery gate opens and the baby sees its family.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "13:3",
      "guide": "Dot the tiny triceratops",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "liar",
      "speakers": 3,
      "namespace": "13:keeper",
      "tier": "Adventurer",
      "level": 1
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "13:keeper",
      "tier": "Adventurer",
      "guide": "Dot the tiny triceratops"
     }
    }
   },
   {
    "id": "roar",
    "title": "A gentle victory roar",
    "story": "Make a friendly dinosaur welcome. Quiet roars and hand puppets count!",
    "reward": 3,
    "puzzle": {
     "type": "physical",
     "prompt": "Make a celebration together. Small gestures, drawings, and solo pretend friends all count.",
     "tasks": [
      "Make a gentle dinosaur gesture or describe a dinosaur.",
      "Welcome the baby dinosaur back to its herd.",
      "Each explorer names one way the team helped. Solo: name two."
     ],
     "hints": [
      "Stay seated if you prefer. Small hand movements count.",
      "Work together, or act both parts if you are playing alone."
     ],
     "solution": "Check each task when everyone has tried it."
    },
    "after": "The whole herd welcomes your team.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "13:4",
      "guide": "Dot the tiny triceratops",
      "instructionSequence": true
     },
     "solo": {
      "namespace": "13:roar",
      "kind": "poses",
      "pool": [
       "rex",
       "tail",
       "hatchling",
       "dino-wings"
      ]
     },
     "variation": {
      "family": "variety",
      "kind": "balance",
      "pose": "flamingo",
      "onlyPoses": true,
      "namespace": "13:roar",
      "tier": "Adventurer",
      "level": 1
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "13:roar",
      "tier": "Adventurer",
      "guide": "Dot the tiny triceratops"
     }
    }
   }
  ]
 },
 {
  "id": 14,
  "title": "The Cloud Bakery",
  "subtitle": "Bake a magical picnic above the clouds.",
  "icon": "🧁",
  "color": "#a26d9d",
  "rating": "Adventurer",
  "guide": "Chef Puff the cloud cat",
  "history": "Prepare a floating bakery picnic and invite the shy rain cloud.",
  "ending": "The rain cloud brings a gentle rainbow. Chef Puff shares the picnic with every cloud, even the grumbly ones.",
  "scenes": [
   {
    "id": "trays",
    "title": "Buns above the clouds",
    "story": "Chef Puff keeps kneading the clouds instead of the dough. Count the buns on the baking trays.",
    "reward": 3,
    "puzzle": {
     "type": "number",
     "prompt": "There are 4 trays with 6 buns each. How many buns altogether?",
     "answer": 24,
     "hints": [
      "Find 4 × 6.",
      "6 + 6 + 6 + 6 = 24."
     ],
     "solution": "24",
     "dynamicMath": {
      "kind": "multiply",
      "noun": "buns",
      "container": "trays"
     }
    },
    "after": "The sky ovens are ready.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "14:0",
      "guide": "Chef Puff the cloud cat",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "14:trays",
      "tier": "Adventurer",
      "guide": "Chef Puff the cloud cat"
     }
    }
   },
   {
    "id": "oven",
    "title": "The number-card oven",
    "story": "The oven accepts a number sentence instead of a key.",
    "reward": 3,
    "puzzle": {
     "type": "expression",
     "prompt": "Use 2, 3, 4 once each to make 24.",
     "operands": [
      2,
      3,
      4
     ],
     "target": 24,
     "solution": "2*3*4",
     "hints": [
      "Try multiplication.",
      "2 × 3 = 6. Then use 4."
     ]
    },
    "after": "The oven opens with a puff of cinnamon-scented steam.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "14:1",
      "guide": "Chef Puff the cloud cat",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "reasoning",
      "kind": "expression",
      "namespace": "14:oven",
      "tier": "Adventurer",
      "level": 1
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "14:oven",
      "tier": "Adventurer",
      "guide": "Chef Puff the cloud cat"
     }
    }
   },
   {
    "id": "recipe",
    "title": "The wandering recipe",
    "story": "Chef Puff’s recipe cards keep floating away. Remember their order before hiding them.",
    "reward": 3,
    "puzzle": {
     "type": "memory",
     "prompt": "Look at the objects. Say them together, then hide them and recall them in order. You can look again anytime.",
     "items": [
      "flour",
      "milk",
      "egg",
      "jam",
      "pear",
      "mint"
     ],
     "answer": [
      "flour",
      "milk",
      "egg",
      "jam",
      "pear",
      "mint"
     ],
     "hints": [
      "Group the objects into pairs.",
      "The first two are flour and milk."
     ],
     "solution": "flour, milk, egg, jam, pear, mint",
     "memoryBank": [
      "flour",
      "milk",
      "egg",
      "jam",
      "pear",
      "mint",
      "bun",
      "cake",
      "tea",
      "lime",
      "plum",
      "nut"
     ]
    },
    "after": "The recipe is saved from a passing breeze.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "14:2",
      "guide": "Chef Puff the cloud cat",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "reasoning",
      "kind": "recipe",
      "namespace": "14:recipe",
      "tier": "Adventurer",
      "level": 1
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "14:recipe",
      "tier": "Adventurer",
      "guide": "Chef Puff the cloud cat"
     }
    }
   },
   {
    "id": "rainbow",
    "title": "The rainbow icing",
    "story": "The icing card says Blue, Yellow, Red, Green. Follow it so the picnic banner matches.",
    "reward": 3,
    "puzzle": {
     "type": "sequence",
     "prompt": "Type or tap the icing colors in the card’s order.",
     "answer": [
      "Blue",
      "Yellow",
      "Red",
      "Green"
     ],
     "hints": [
      "Start Blue, then Yellow.",
      "Finish Red, then Green."
     ],
     "solution": "Blue, Yellow, Red, Green"
    },
    "after": "The shy rain cloud peeks out from behind the bakery.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "14:3",
      "guide": "Chef Puff the cloud cat",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "reasoning",
      "kind": "icing",
      "namespace": "14:rainbow",
      "tier": "Adventurer",
      "level": 1
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "14:rainbow",
      "tier": "Adventurer",
      "guide": "Chef Puff the cloud cat"
     }
    }
   },
   {
    "id": "invite",
    "title": "A place at the picnic",
    "story": "Make an invitation that tells the shy cloud it belongs.",
    "reward": 3,
    "puzzle": {
     "type": "physical",
     "prompt": "Make a celebration together. Small gestures, drawings, and solo pretend friends all count.",
     "tasks": [
      "Make an invitation for the shy rain cloud with words, gestures, or a drawing.",
      "Pretend to serve a cloud picnic.",
      "Give every cloud, including the grumbly one, a friendly welcome."
     ],
     "hints": [
      "Stay seated if you prefer. Small hand movements count.",
      "Work together, or act both parts if you are playing alone."
     ],
     "solution": "Check each task when everyone has tried it."
    },
    "after": "The cloud accepts and brings a rainbow.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "14:4",
      "guide": "Chef Puff the cloud cat",
      "instructionSequence": true
     },
     "solo": {
      "namespace": "14:invite",
      "kind": "reflection",
      "reflection": [
       "Choose or write an invitation for the shy rain cloud.",
       [
        "Please join our cloud picnic.",
        "There is a special seat for you.",
        "We would love to hear your story."
       ]
      ]
     },
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "14:invite",
      "tier": "Adventurer",
      "guide": "Chef Puff the cloud cat"
     }
    }
   }
  ]
 },
 {
  "id": 37,
  "title": "The Four Gate Festival",
  "subtitle": "Find the right gate for every creature.",
  "icon": "🚪",
  "color": "#a0753c",
  "rating": "Expert 🔥",
  "tier": "Expert",
  "guide": "Mango the monkey",
  "history": "Four friendly creatures have invitations to four magical gates. Each invitation has a different rule. Find a place for everyone without making anyone share a gate.",
  "ending": "Every creature reaches the festival. The gatekeepers hand your team a ribbon woven from four different welcome signs.",
  "reasoningID": "creature-gates",
  "scenes": [
   {
    "id": "creature-gates",
    "title": "The Four Gate Festival",
    "story": "Four friendly creatures have invitations to four magical gates. Each invitation has a different rule. Find a place for everyone without making anyone share a gate.",
    "after": "The first puzzle is solved. Your new clue leads to the gatekeeper’s compass.",
    "reward": 3,
    "puzzle": {
     "type": "reasoning",
     "roomID": "creature-gates"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "37:0",
      "guide": "Mango the monkey",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "37:creature-gates",
      "tier": "Expert",
      "guide": "Mango the monkey"
     }
    }
   },
   {
    "id": "creature-gates-followup-1",
    "title": "The gatekeeper’s compass",
    "story": "A gatekeeper has turned around several times. Work out the final heading.",
    "after": "That challenge is complete. One more clue is waiting.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "choice",
     "fixed": true,
     "prompt": "The messenger faces north. It turns right, then left, then left without walking. Which way does it face now?",
     "options": [
      "West",
      "North",
      "South",
      "East"
     ],
     "answers": [
      "West"
     ],
     "solution": "West",
     "hints": [
      "Turn a finger to track its direction.",
      "A turn changes the heading, not the position."
     ],
     "audit": {
      "kind": "turns",
      "facing": "North",
      "commands": [
       "R",
       "L",
       "L"
      ]
     }
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "37:1",
      "guide": "Mango the monkey",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "view",
      "side": "left",
      "namespace": "37:creature-gates-followup-1",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "37:creature-gates-followup-1",
      "tier": "Expert",
      "guide": "Mango the monkey"
     }
    }
   },
   {
    "id": "creature-gates-followup-2",
    "title": "The welcome procession",
    "story": "Line up the festival banners using all the clues.",
    "after": "Every creature reaches the festival. The gatekeepers hand your team a ribbon woven from four different welcome signs.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "sequence",
     "fixed": true,
     "prompt": "Arrange Sun, Moon, Leaf, Star. Sun is before Moon, but is not first. Star is immediately after Leaf. Moon is last. Type or tap the order.",
     "answer": [
      "Leaf",
      "Star",
      "Sun",
      "Moon"
     ],
     "solution": "Leaf, Star, Sun, Moon",
     "hints": [
      "Place fixed positions first.",
      "Treat the neighboring pair as one block."
     ],
     "audit": {
      "kind": "order",
      "names": [
       "Sun",
       "Moon",
       "Leaf",
       "Star"
      ],
      "rules": {
       "before": [
        "Sun",
        "Moon"
       ],
       "pair": [
        "Leaf",
        "Star"
       ],
       "notFirst": "Sun",
       "last": "Moon"
      }
     }
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "37:2",
      "guide": "Mango the monkey",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "random-balance",
      "namespace": "37:creature-gates-followup-2",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "37:creature-gates-followup-2",
      "tier": "Expert",
      "guide": "Mango the monkey"
     }
    }
   }
  ]
 },
 {
  "id": 15,
  "title": "The Clockwork City",
  "subtitle": "Fix the festival, one clever cog at a time.",
  "icon": "⚙️",
  "color": "#657d85",
  "rating": "Expert 🔥",
  "guide": "Cogsworth the clockwork hedgehog",
  "history": "Restore the festival bell without leaving any little robot behind.",
  "ending": "The festival bell rings a happy tune. Cogsworth replaces the city’s hurry-up signs with “There is time to help a friend.”",
  "scenes": [
   {
    "id": "parts",
    "title": "The missing cog delivery",
    "story": "Cogsworth has a screwdriver for a hat and a picnic fork for a tail. Count the spare parts.",
    "reward": 4,
    "puzzle": {
     "type": "number",
     "prompt": "There are 4 boxes with 6 cogs each, plus 3 extra cogs. How many altogether?",
     "answer": 27,
     "hints": [
      "First multiply 4 × 6.",
      "Then add 3 to 24."
     ],
     "solution": "27",
     "dynamicMath": {
      "kind": "mix",
      "noun": "cogs",
      "container": "boxes"
     }
    },
    "after": "The repair cart has every part it needs.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "15:0",
      "guide": "Cogsworth the clockwork hedgehog",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "chain",
      "namespace": "15:parts",
      "tier": "Expert",
      "guide": "Cogsworth the clockwork hedgehog"
     }
    }
   },
   {
    "id": "power",
    "title": "The festival circuit",
    "story": "The bell’s power lines have turned around. Rotate the tiles to make a safe connection.",
    "reward": 4,
    "puzzle": {
     "type": "rotation",
     "prompt": "Turn each tile to connect IN at the left of tile 1 to OUT at the right of tile 9. Paths must touch on both sides. Tap a tile to rotate it clockwise.",
     "ports": [
      [
       1,
       2
      ],
      [
       2,
       3
      ],
      [
       1,
       2
      ],
      [
       2,
       3
      ],
      [
       0,
       2
      ],
      [
       0,
       1
      ],
      [
       0,
       1
      ],
      [
       1,
       3
      ],
      [
       0,
       3
      ]
     ],
     "initial": [
      2,
      1,
      3,
      2,
      1,
      3,
      1,
      2,
      1
     ],
     "answer": [
      1,
      0,
      0,
      2,
      1,
      2,
      0,
      0,
      1
     ],
     "hints": [
      "Try a path through tiles 1, 4, 5, 6, and 9.",
      "Tile 1 needs a path to the left and down. Tile 9 needs a path up and right."
     ],
     "solution": "Use the repair spell to arrange a working path, then check it."
    },
    "after": "The festival lights blink back on.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "15:1",
      "guide": "Cogsworth the clockwork hedgehog",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "layers",
      "args": [
       6,
       true
      ],
      "namespace": "15:power",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "15:power",
      "tier": "Expert",
      "guide": "Cogsworth the clockwork hedgehog"
     }
    }
   },
   {
    "id": "lock",
    "title": "The workshop number lock",
    "story": "Three number cards can open the workshop. Use every card once.",
    "reward": 4,
    "puzzle": {
     "type": "expression",
     "prompt": "Use 2, 4, 3 once each to make 24.",
     "operands": [
      2,
      4,
      3
     ],
     "target": 24,
     "solution": "2*4*3",
     "hints": [
      "Try multiplying the cards.",
      "2 × 4 = 8; then use 3."
     ]
    },
    "after": "The workshop door slides open.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "15:2",
      "guide": "Cogsworth the clockwork hedgehog",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "reasoning",
      "kind": "expression",
      "namespace": "15:lock",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "15:lock",
      "tier": "Expert",
      "guide": "Cogsworth the clockwork hedgehog"
     }
    }
   },
   {
    "id": "keeper",
    "title": "The bell key",
    "story": "The workshop helpers disagree about the bell key. Ash says “Birch has the key.” Birch says “I do not have the key.” Cedar says “Ash does not have the key.” Exactly one tells the truth.",
    "reward": 4,
    "puzzle": {
     "type": "logic",
     "prompt": "Only Ash, Birch, or Cedar has the key. Who has it?",
     "options": [
      "Ash",
      "Birch",
      "Cedar"
     ],
     "answers": [
      "Ash"
     ],
     "hints": [
      "Ash and Birch say opposite things, so one must tell the truth.",
      "Cedar must be lying. Ash has the key."
     ],
     "solution": "Ash"
    },
    "after": "The right helper hands you the bell key.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "15:3",
      "guide": "Cogsworth the clockwork hedgehog",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "liar",
      "speakers": 4,
      "namespace": "15:keeper",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "15:keeper",
      "tier": "Expert",
      "guide": "Cogsworth the clockwork hedgehog"
     }
    }
   },
   {
    "id": "festival",
    "title": "A festival for every speed",
    "story": "Celebrate slowly enough for the smallest clockwork mouse to join.",
    "reward": 4,
    "puzzle": {
     "type": "physical",
     "prompt": "Make a celebration together. Small gestures, drawings, and solo pretend friends all count.",
     "tasks": [
      "Act or describe a slow, friendly robot.",
      "Make a gentle pretend bell sound or a silent bell gesture.",
      "Invent a way the smallest robot can join the festival."
     ],
     "hints": [
      "Stay seated if you prefer. Small hand movements count.",
      "Work together, or act both parts if you are playing alone."
     ],
     "solution": "Check each task when everyone has tried it."
    },
    "after": "Cogsworth starts the everyone-is-welcome festival.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "15:4",
      "guide": "Cogsworth the clockwork hedgehog",
      "instructionSequence": true
     },
     "solo": {
      "namespace": "15:festival",
      "kind": "poses",
      "pool": [
       "robot",
       "robot-wave",
       "robot-freeze",
       "robot-button"
      ]
     },
     "variation": {
      "family": "variety",
      "kind": "balance",
      "pose": "airplane",
      "onlyPoses": true,
      "namespace": "15:festival",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "15:festival",
      "tier": "Expert",
      "guide": "Cogsworth the clockwork hedgehog"
     }
    }
   }
  ]
 },
 {
  "id": 38,
  "title": "The Naughty Baby Dragons",
  "subtitle": "Catch the mischievous hatchlings before bedtime.",
  "icon": "🍼",
  "color": "#477c9d",
  "rating": "Expert 🔥",
  "tier": "Expert",
  "guide": "Professor Pickles",
  "history": "A dragon keeper needs warm moonstone eggs for a nursery. Trade sparks carefully to bring home as many eggs as you can. Different good trade plans may work.",
  "ending": "Professor Pickles whispers, “Perfectly quiet!”\n\nThen the feather lands on his nose again.\n\n“ACHOO!”\n\nAll five dragons puff out little rings of glitter.\n\nPickles looks for his glasses.\n\nThey’re sitting on top of his hat. He’s been looking through two holes in a blanket!",
  "reasoningID": "dragon-trade",
  "scenes": [
   {
    "id": "dragon-hiding-clues",
    "title": "Where Is Pipkin?",
    "story": "Professor Pickles looks after five baby dragons. But today, everything is going wrong!\n\nOne dragon is trying to wear his glasses case. Another is chewing his slippers. Two are chasing each other around the nursery.\n\nAnd the smallest dragon has disappeared!\n\n“Pipkin! Where are you?” cries Professor Pickles.\n\nHelp Pickles figure out where to look.",
    "puzzle": {
     "type": "inspection",
     "fixed": true,
     "prompt": "Where should Professor Pickles look for Pipkin? Choose the most promising place to look.",
     "objects": [
      {
       "id": "basket",
       "label": "Blanket basket",
       "icon": "🧺",
       "text": "The blankets are warm. There are tiny pieces of apple peel inside."
      },
      {
       "id": "diary",
       "label": "Pipkin’s diary",
       "icon": "📓",
       "text": "I hate cold places! I always curl up somewhere warm."
      },
      {
       "id": "bench",
       "label": "Garden bench",
       "icon": "🪑",
       "text": "The stone bench is cold. There are tiny pieces of apple peel underneath."
      },
      {
       "id": "snacks",
       "label": "Snack chart",
       "icon": "🥕",
       "text": "Pipkin loves apples. Ember loves carrots. The other dragons love crackers."
      },
      {
       "id": "glasses",
       "label": "Glasses case",
       "icon": "👓",
       "text": "The glasses are missing. A blue ribbon is inside."
      },
      {
       "id": "cupboard",
       "label": "Toy cupboard",
       "icon": "🧸",
       "text": "The sunshine has made the cupboard warm. There are cracker crumbs inside."
      }
     ],
     "fields": [
      {
       "id": "hiding",
       "kind": "choice",
       "label": "The most promising hiding place",
       "options": [
        {
         "id": "cupboard",
         "label": "Toy cupboard",
         "icon": "🧸"
        },
        {
         "id": "bench",
         "label": "Garden bench",
         "icon": "🪑"
        },
        {
         "id": "basket",
         "label": "Blanket basket",
         "icon": "🧺"
        }
       ]
      }
     ],
     "answer": {
      "hiding": "basket"
     },
     "hints": [
      "Have you inspected all the objects? Find out what Pipkin likes.",
      "Read Pipkin’s diary and the snack chart.",
      "Compare the warmth and snack clues at each hiding place."
     ],
     "displayMode": "single"
    },
    "after": "Pipkin pops out, yawns and sneezes a little puff of glitter.\n\nMeanwhile, the other dragons have rolled all their magical warming eggs out of their beds! The eggs cracked when they hit the floor, so Pickles needs replacements.",
    "reward": 0,
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "dragon-trade",
    "title": "The Warm Egg Shop",
    "story": "The baby dragons need magical warm eggs to keep their beds cozy. These are warming stones shaped like eggs, not living dragon eggs.\n\nProfessor Pickles visits a magical shop with 17 sparks in his pocket.",
    "after": "Pickles brings the eggs home. There is even one spare!\n\nUnfortunately, Ember thinks the spare egg is a ball and starts rolling it around the nursery.",
    "reward": 3,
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
    "after": "The shield opens just in time to catch the rolling egg.\n\nBut a loose feather floats down and lands on Pickles’ nose.\n\n“ACHOO!”\n\nThe dragons laugh and race into the bathroom.",
    "reward": 3,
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
    "reward": 0,
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "dragon-bath-jugs",
    "title": "The Perfect Bath",
    "story": "The bubble maker is ready, but the bath needs exactly 4 L of water.\n\n“Not a teaspoon more!” says Pickles, standing well back from the dragons.",
    "puzzle": {
     "type": "jug",
     "fixed": true,
     "capacities": [
      5,
      3
     ],
     "initial": [
      0,
      0
     ],
     "operations": [
      "fill",
      "empty",
      "pour"
     ],
     "goal": {
      "container": 0,
      "amount": 4
     },
     "prompt": "Measure exactly 4 L of bath water in container A. A holds 5 L and B holds 3 L. Fill, empty or pour; each pour ends when one container is empty or the other is full.",
     "activityHints": [
      "Try creating a smaller amount left over after a pour.",
      "Think about empty space as well as water.",
      "Keep track of what remains when a full container fills the other."
     ],
     "solution": [
      "fill A",
      "pour A to B",
      "empty B",
      "pour A to B",
      "fill A",
      "pour A to B"
     ]
    },
    "after": "The bath is perfect! The machine produces hundreds of bubbles.\n\nOne dragon disappears inside an enormous bubble and floats gently toward the ceiling.\n\n“Bath time is over!” cries Pickles.",
    "reward": 0,
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "dragon-trade-followup-2",
    "title": "The Magical Blanket Cupboard",
    "story": "The dragons are finally clean. Now they need their blankets.\n\nBut the cupboard has six magical lights and four switches. Every switch changes several lights at once.",
    "puzzle": {
     "type": "linked-switches",
     "fixed": true,
     "prompt": "Turn on all six lights to open the cupboard.",
     "initial": [
      true,
      false,
      true,
      false,
      true,
      false
     ],
     "target": [
      true,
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
        4,
        5
       ]
      }
     ],
     "activityHints": [
      "Look for a light that only one switch can change.",
      "If that light is off, think about which switch you need to press.",
      "After choosing a switch, check how it affects the other lights."
     ],
     "closedText": "🗄️ The blanket cupboard is closed.",
     "openText": "🧺 The blanket cupboard is open!"
    },
    "after": "The cupboard bursts open, and five colorful blankets fall directly onto Professor Pickles’ head.\n\n“Where did everybody go?” he asks from underneath the blankets.",
    "reward": 0,
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "dragon-bedrooms",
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
     "placementInstruction": "Choose a baby dragon, then tap its bed. The beds stay in one line, from red on the left to purple on the right.",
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
    "reward": 0,
    "generator": {
     "fixed": true
    }
   }
  ],
  "storySequence": true
 },
 {
  "id": 16,
  "title": "The Coral Express",
  "subtitle": "Get the underwater train back on track.",
  "icon": "🚂",
  "color": "#287f87",
  "rating": "Expert 🔥",
  "guide": "Conductor Pearl the seahorse",
  "history": "Repair the underwater train route and bring every passenger home.",
  "ending": "Pearl opens the enormous suitcase.\n\nOne tiny sandwich sits on a velvet cushion.\n\n“It needed the legroom,” explains the passenger.",
  "scenes": [
   {
    "id": "tickets",
    "title": "The ticket puzzle",
    "story": "Pearl has a ticket punch, a tiny hat, and one very confused suitcase. Share the passenger tickets fairly.",
    "reward": 4,
    "puzzle": {
     "type": "number",
     "prompt": "Share 24 tickets equally among 6 envelopes. How many tickets per group?",
     "answer": 4,
     "hints": [
      "Find 24 ÷ 6.",
      "6 × 4 = 24."
     ],
     "solution": "4",
     "dynamicMath": {
      "kind": "divide",
      "noun": "tickets",
      "container": "envelopes"
     }
    },
    "after": "Every passenger has a ticket.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "16:0",
      "guide": "Conductor Pearl the seahorse",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "reasoning",
      "kind": "packs",
      "namespace": "16:tickets",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "16:tickets",
      "tier": "Expert",
      "guide": "Conductor Pearl the seahorse"
     }
    }
   },
   {
    "id": "route",
    "title": "The missing track map",
    "story": "A library key opens the route book at the far end of this maze. Guide the paw to it.",
    "reward": 4,
    "puzzle": {
     "type": "maze",
     "prompt": "Guide the paw from the start to the diamond. Avoid walls marked ×. Use the direction buttons or arrow keys.",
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
       1,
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
       1,
       3
      ],
      [
       2,
       3
      ],
      [
       3,
       3
      ]
     ],
     "hints": [
      "The top row is clear.",
      "Cross the top, then go down the right edge."
     ],
     "solution": "Right, right, right, right, down, down, down, down."
    },
    "after": "The train’s route book is safe.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "16:1",
      "guide": "Conductor Pearl the seahorse",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "path",
      "namespace": "16:route",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "16:route",
      "tier": "Expert",
      "guide": "Conductor Pearl the seahorse"
     }
    }
   },
   {
    "id": "signal",
    "title": "The signal cabin",
    "story": "Three station helpers know where the signal key is. Ash says “Birch has the key.” Birch says “I do not have the key.” Cedar says “Ash does not have the key.” Exactly one tells the truth.",
    "reward": 4,
    "puzzle": {
     "type": "logic",
     "prompt": "Only Ash, Birch, or Cedar has the key. Who has it?",
     "options": [
      "Ash",
      "Birch",
      "Cedar"
     ],
     "answers": [
      "Ash"
     ],
     "hints": [
      "Ash and Birch say opposite things, so one must tell the truth.",
      "Cedar must be lying. Ash has the key."
     ],
     "solution": "Ash"
    },
    "after": "The signal turns to “safe to travel.”",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "16:2",
      "guide": "Conductor Pearl the seahorse",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "liar",
      "speakers": 4,
      "namespace": "16:signal",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "16:signal",
      "tier": "Expert",
      "guide": "Conductor Pearl the seahorse"
     }
    }
   },
   {
    "id": "luggage",
    "title": "The luggage parade",
    "story": "Remember the luggage labels in order. Pearl promises not to put any suitcase on her head again.",
    "reward": 4,
    "puzzle": {
     "type": "memory",
     "prompt": "Look at the objects. Say them together, then hide them and recall them in order. You can look again anytime.",
     "items": [
      "bag",
      "hat",
      "map",
      "cup",
      "book",
      "bell",
      "shell",
      "flag"
     ],
     "answer": [
      "bag",
      "hat",
      "map",
      "cup",
      "book",
      "bell",
      "shell",
      "flag"
     ],
     "hints": [
      "Group the objects into pairs.",
      "The first two are bag and hat."
     ],
     "solution": "bag, hat, map, cup, book, bell, shell, flag",
     "memoryBank": [
      "bag",
      "hat",
      "map",
      "cup",
      "book",
      "bell",
      "shell",
      "flag",
      "rope",
      "coin",
      "sock",
      "drum",
      "ring",
      "lamp",
      "fish",
      "star"
     ]
    },
    "after": "The luggage reaches the right carriage.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "16:3",
      "guide": "Conductor Pearl the seahorse",
      "instructionSequence": true
     },
     "solo": {
      "namespace": "16:luggage",
      "kind": "number-recall",
      "story": "Pearl’s suitcases carry number tags. Remember their order so the luggage reaches the right carriage.",
      "level": {
       "count": 6,
       "min": 10,
       "max": 49
      }
     },
     "variation": {
      "family": "reasoning",
      "kind": "luggage",
      "baseNamespace": "16:3",
      "namespace": "16:luggage",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "16:luggage",
      "tier": "Expert",
      "guide": "Conductor Pearl the seahorse"
     }
    }
   },
   {
    "id": "welcome",
    "title": "The Missing Connecting Train",
    "story": "One passenger still needs a connecting train. They stagger along with an enormous suitcase.\n\n“That case needs its own ticket!” says Pearl.",
    "reward": 4,
    "puzzle": {
     "type": "timetable",
     "fixed": true,
     "prompt": "Which train should the passenger take?",
     "readyAt": 540,
     "deadline": 580,
     "requiredPlatform": 2,
     "columns": [
      {
       "key": "label",
       "label": "Train"
      },
      {
       "key": "departure",
       "label": "Departure"
      },
      {
       "key": "duration",
       "label": "Duration"
      },
      {
       "key": "platform",
       "label": "Platform"
      }
     ],
     "rows": [
      {
       "id": "Dolphin",
       "label": "Dolphin",
       "departure": 545,
       "duration": 25,
       "platform": 2
      },
      {
       "id": "Octopus",
       "label": "Octopus",
       "departure": 535,
       "duration": 30,
       "platform": 2
      },
      {
       "id": "Turtle",
       "label": "Turtle",
       "departure": 550,
       "duration": 35,
       "platform": 2
      },
      {
       "id": "Fish",
       "label": "Fish",
       "departure": 555,
       "duration": 15,
       "platform": 3
      }
     ],
     "factClues": [
      "The passenger reaches the station at 9:00 AM.",
      "The train must leave from Platform 2.",
      "The passenger must arrive before 9:40 AM."
     ],
     "activityHints": [
      "First compare the departure times with the passenger’s arrival at the station.",
      "The platform number matters as well as the times.",
      "Add each journey’s duration to its departure time, then check all three requirements."
     ]
    },
    "after": "The connecting train carries the passenger safely onward. Pearl finally gets a chance to look inside that enormous suitcase.",
    "authored": true,
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   }
  ]
 },
 {
  "id": 39,
  "title": "The Crystal Lighthouse",
  "subtitle": "Light the harbor with three magical crystals.",
  "icon": "💎",
  "color": "#497c78",
  "rating": "Expert 🔥",
  "tier": "Expert",
  "guide": "Professor Pickles",
  "history": "The lighthouse needs exactly three crystals to shine with the right energy. Too little leaves the harbor dark; too much makes the keeper’s hat glow. Find a balanced set.",
  "ending": "The lighthouse shines at just the right strength. The keeper’s hat stays ordinary, which is exactly how the keeper likes it.",
  "reasoningID": "crystal-reactor",
  "scenes": [
   {
    "id": "crystal-reactor",
    "title": "The Three-Crystal Lighthouse",
    "story": "The lighthouse needs exactly three crystals to shine with the right energy. Too little leaves the harbor dark; too much makes the keeper’s hat glow. Find a balanced set.",
    "after": "The first puzzle is solved. Your new clue leads to the lighthouse’s balance seal.",
    "reward": 3,
    "puzzle": {
     "type": "reasoning",
     "roomID": "crystal-reactor"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "39:0",
      "guide": "Professor Pickles",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "39:crystal-reactor",
      "tier": "Expert",
      "guide": "Professor Pickles"
     }
    }
   },
   {
    "id": "crystal-reactor-followup-1",
    "title": "The lighthouse’s balance seal",
    "story": "The crystals are steady. Restore the lighthouse’s nine-square seal.",
    "after": "That challenge is complete. One more clue is waiting.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "grid",
     "prompt": "Complete the nine-square rune seal. Use 1–9 once each. Every row, column and diagonal must total 15.",
     "answer": [
      8,
      1,
      6,
      3,
      5,
      7,
      4,
      9,
      2
     ],
     "givens": [
      8,
      0,
      0,
      0,
      5,
      0,
      0,
      0,
      2
     ],
     "solution": "8 1 6 / 3 5 7 / 4 9 2",
     "hints": [
      "Consider opposite positions.",
      "Check the rows and columns."
     ]
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "39:1",
      "guide": "Professor Pickles",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "view",
      "side": "right",
      "namespace": "39:crystal-reactor-followup-1",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "39:crystal-reactor-followup-1",
      "tier": "Expert",
      "guide": "Professor Pickles"
     }
    }
   },
   {
    "id": "crystal-reactor-followup-2",
    "title": "The Broken Lighthouse Lens",
    "story": "The lighthouse lens has split into three transparent layers. Each carries only part of an activation code.\n\n“Some assembly required,” reads a very unhelpful label.",
    "after": "The lens clicks into place. The activation code wakes the lighthouse, and its beam guides the waiting boat safely home.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "transparent-overlay",
     "fixed": true,
     "prompt": "Rotate and stack all three transparent lenses in the frame. Read the activation code that their markings reveal, then enter it. Transparent layers can be stacked in any order.",
     "pieces": [
      {
       "id": "A",
       "label": "Lens A",
       "pixels": [
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        "..#...............#....",
        ".....#...............#.",
        ".............#.........",
        "...#.......#...........",
        ".............#.........",
        ".............#.........",
        "...#...................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        "......................."
       ]
      },
      {
       "id": "B",
       "label": "Lens B",
       "pixels": [
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        "...#...............#...",
        ".........#.............",
        ".....#...............#.",
        "....#.......#..........",
        ".....................#.",
        ".....................#.",
        "....#..................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        "......................."
       ]
      },
      {
       "id": "C",
       "label": "Lens C",
       "pixels": [
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        "....#...............#..",
        ".............#.........",
        ".........#.............",
        "..#.......#............",
        ".#.....................",
        ".#.....................",
        "..#....................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        ".......................",
        "......................."
       ]
      }
     ],
     "targetRows": [
      ".......................",
      ".......................",
      ".......................",
      ".......................",
      ".......................",
      ".......................",
      ".......................",
      ".......................",
      "..###.............###..",
      ".....#...#...#.......#.",
      ".....#...#...#.......#.",
      "..###.....###..........",
      ".#...........#.......#.",
      ".#...........#.......#.",
      "..###..................",
      ".......................",
      ".......................",
      ".......................",
      ".......................",
      ".......................",
      ".......................",
      ".......................",
      "......................."
     ],
     "initialTurns": {
      "A": 1,
      "B": 2,
      "C": 3
     },
     "answer": "247",
     "answerLabel": "Activation code",
     "answerMode": "numeric",
     "colors": {
      "#": "#174c69"
     },
     "activityHints": [
      "Try lining up short marks so they join into longer strokes.",
      "All three lenses contribute to the picture. Rotate one lens while comparing its marks with the others.",
      "Read the completed markings from left to right."
     ],
     "frameLabel": "Code window · upright, left to right →"
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   }
  ]
 },
 {
  "id": 40,
  "title": "The Singing Window",
  "subtitle": "Repair a window that sings!",
  "icon": "🪟",
  "color": "#75609d",
  "rating": "Expert 🔥",
  "tier": "Expert",
  "guide": "Oliver the ghost",
  "history": "A magical window has forgotten some of its runes. Each row and column needs every rune once. Restore the missing panes so the window can finish its welcome song.",
  "ending": "The window sings a warm welcome and opens onto a garden of musical flowers. Your team gets the first concert.",
  "reasoningID": "rune-security",
  "scenes": [
   {
    "id": "rune-security",
    "title": "The Singing Window",
    "story": "A magical window has forgotten some of its runes. Each row and column needs every rune once. Restore the missing panes so the window can finish its welcome song.",
    "after": "The first puzzle is solved. Your new clue leads to the garden’s music cards.",
    "reward": 3,
    "puzzle": {
     "type": "reasoning",
     "roomID": "rune-security"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "40:0",
      "guide": "Oliver the ghost",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "40:rune-security",
      "tier": "Expert",
      "guide": "Oliver the ghost"
     }
    }
   },
   {
    "id": "rune-security-followup-1",
    "title": "The garden’s music cards",
    "story": "The window’s song needs its four music cards in order.",
    "after": "That challenge is complete. One more clue is waiting.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "sequence",
     "fixed": true,
     "prompt": "Arrange Bell, Drum, Flute, Harp. Bell is first. Flute is immediately after Drum. Harp cannot stand next to Bell. Type or tap the order.",
     "answer": [
      "Bell",
      "Drum",
      "Flute",
      "Harp"
     ],
     "solution": "Bell, Drum, Flute, Harp",
     "hints": [
      "Place fixed positions first.",
      "Treat the neighboring pair as one block."
     ],
     "audit": {
      "kind": "order",
      "names": [
       "Bell",
       "Drum",
       "Flute",
       "Harp"
      ],
      "rules": {
       "first": "Bell",
       "pair": [
        "Drum",
        "Flute"
       ],
       "apart": [
        "Bell",
        "Harp"
       ]
      }
     }
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "40:1",
      "guide": "Oliver the ghost",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "escape",
      "target": [
       "cipher"
      ],
      "namespace": "40:rune-security-followup-1",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "40:rune-security-followup-1",
      "tier": "Expert",
      "guide": "Oliver the ghost"
     }
    }
   },
   {
    "id": "rune-security-followup-2",
    "title": "The flower-bed rune seal",
    "story": "Complete the flower-bed number seal for the first concert.",
    "after": "The window sings a warm welcome and opens onto a garden of musical flowers. Your team gets the first concert.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "grid",
     "prompt": "Complete the nine-square rune seal. Use 1–9 once each. Every row, column and diagonal must total 15.",
     "answer": [
      8,
      1,
      6,
      3,
      5,
      7,
      4,
      9,
      2
     ],
     "givens": [
      8,
      0,
      0,
      0,
      5,
      0,
      0,
      0,
      2
     ],
     "solution": "8 1 6 / 3 5 7 / 4 9 2",
     "hints": [
      "Consider opposite positions.",
      "Check the rows and columns."
     ]
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "40:2",
      "guide": "Oliver the ghost",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "tiles",
      "namespace": "40:rune-security-followup-2",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "40:rune-security-followup-2",
      "tier": "Expert",
      "guide": "Oliver the ghost"
     }
    }
   }
  ]
 },
 {
  "id": 17,
  "title": "The Library of Lost Dreams",
  "subtitle": "Find the stories that forgot their endings.",
  "icon": "📚",
  "color": "#7661a0",
  "rating": "Expert 🔥",
  "guide": "Bookmark the sleepy owl",
  "history": "Recover a dream book and give its lost characters a hopeful ending.",
  "ending": "Every dream finds a kind ending. Bookmark falls asleep on the correct page, which is a tremendous improvement over the soup bowl.",
  "scenes": [
   {
    "id": "lock",
    "title": "The whispering book lock",
    "story": "A dream book has locked itself with a three-digit riddle. Every clue gives exact matching counts.",
    "reward": 4,
    "puzzle": {
     "type": "code",
     "prompt": "This lock needs a three-digit code. Digits do not repeat. Zero can come first. Each clue gives the exact number of matches; all other digits in that clue are absent.",
     "answer": "042",
     "clues": [
      {
       "guess": "682",
       "exact": 1,
       "misplaced": 0
      },
      {
       "guess": "614",
       "exact": 0,
       "misplaced": 1
      },
      {
       "guess": "206",
       "exact": 0,
       "misplaced": 2
      },
      {
       "guess": "738",
       "exact": 0,
       "misplaced": 0
      },
      {
       "guess": "780",
       "exact": 0,
       "misplaced": 1
      }
     ],
     "hints": [
      "7, 3, and 8 are absent. The zero must go first.",
      "The 2 must go third: 0 _ 2.",
      "4 is the remaining digit: 0 4 2."
     ],
     "solution": "042"
    },
    "after": "The dream book opens one page.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "17:0",
      "guide": "Bookmark the sleepy owl",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "escape",
      "target": [
       "digital",
       "upside-down"
      ],
      "namespace": "17:lock",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "17:lock",
      "tier": "Expert",
      "guide": "Bookmark the sleepy owl"
     }
    }
   },
   {
    "id": "pages",
    "title": "The scattered dream pages",
    "story": "Six dream pages float into two rows of three. Remember each page’s number so every dream can return to its own place.",
    "reward": 4,
    "puzzle": {
     "type": "memory",
     "prompt": "Look at the objects. Say them together, then hide them and recall them in order. You can look again anytime.",
     "items": [
      "moon",
      "star",
      "key",
      "bell",
      "leaf",
      "hat",
      "boat",
      "ring"
     ],
     "answer": [
      "moon",
      "star",
      "key",
      "bell",
      "leaf",
      "hat",
      "boat",
      "ring"
     ],
     "hints": [
      "Group the objects into pairs.",
      "The first two are moon and star."
     ],
     "solution": "moon, star, key, bell, leaf, hat, boat, ring",
     "memoryBank": [
      "moon",
      "star",
      "key",
      "bell",
      "leaf",
      "hat",
      "boat",
      "ring",
      "book",
      "cup",
      "kite",
      "rose",
      "lamp",
      "coin",
      "frog",
      "pear"
     ]
    },
    "after": "Every dream returns to its own page. Bookmark’s missing bedtime story stops snoring under the wrong cover.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "17:1",
      "guide": "Bookmark the sleepy owl",
      "instructionSequence": true
     },
     "solo": {
      "namespace": "17:pages",
      "kind": "number-recall",
      "story": "Six dream pages float into two rows of three. Remember each page’s number so every dream can return to its own place.",
      "level": {
       "count": 6,
       "min": 10,
       "max": 49
      },
      "recallMode": "positions",
      "activityHints": [
       "Give each page position a little landmark in your mind.",
       "Remember which numbers belong on the top row and which belong on the bottom row."
      ]
     },
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "17:pages",
      "tier": "Expert",
      "guide": "Bookmark the sleepy owl"
     }
    },
    "stateVersion": 2
   },
   {
    "id": "key",
    "title": "The ending room",
    "story": "Three characters guard the key to the ending room. Ash says “Birch has the key.” Birch says “I do not have the key.” Cedar says “Ash does not have the key.” Exactly one tells the truth.",
    "reward": 4,
    "puzzle": {
     "type": "logic",
     "prompt": "Only Ash, Birch, or Cedar has the key. Who has it?",
     "options": [
      "Ash",
      "Birch",
      "Cedar"
     ],
     "answers": [
      "Ash"
     ],
     "hints": [
      "Ash and Birch say opposite things, so one must tell the truth.",
      "Cedar must be lying. Ash has the key."
     ],
     "solution": "Ash"
    },
    "after": "A friendly character unlocks the ending room.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "17:2",
      "guide": "Bookmark the sleepy owl",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "liar",
      "speakers": 5,
      "namespace": "17:key",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "17:key",
      "tier": "Expert",
      "guide": "Bookmark the sleepy owl"
     }
    }
   },
   {
    "id": "spell",
    "title": "The binding spell",
    "story": "The book needs a number sentence to hold its pages together.",
    "reward": 4,
    "puzzle": {
     "type": "expression",
     "prompt": "Use 3, 2, 4 once each to make 24.",
     "operands": [
      3,
      2,
      4
     ],
     "target": 24,
     "solution": "3*2*4",
     "hints": [
      "Try multiplying all three cards.",
      "3 × 2 = 6, then use 4."
     ]
    },
    "after": "The loose pages become a complete book.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "17:3",
      "guide": "Bookmark the sleepy owl",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "reasoning",
      "kind": "expression",
      "namespace": "17:spell",
      "tier": "Expert",
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "17:spell",
      "tier": "Expert",
      "guide": "Bookmark the sleepy owl"
     }
    }
   },
   {
    "id": "ending",
    "title": "Write a kinder ending",
    "story": "Invent a hopeful ending where every character has someone to help them.",
    "reward": 4,
    "puzzle": {
     "type": "physical",
     "prompt": "Make a celebration together. Small gestures, drawings, and solo pretend friends all count.",
     "tasks": [
      "Invent a hopeful ending for a lost dream character.",
      "Let every explorer add an idea. Solo: give two characters a voice.",
      "Give your new story a title and celebrate together."
     ],
     "hints": [
      "Stay seated if you prefer. Small hand movements count.",
      "Work together, or act both parts if you are playing alone."
     ],
     "solution": "Check each task when everyone has tried it."
    },
    "after": "Bookmark adds your team to the library’s dedication page.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "17:4",
      "guide": "Bookmark the sleepy owl",
      "instructionSequence": true
     },
     "solo": {
      "namespace": "17:ending",
      "kind": "reflection",
      "reflection": [
       "Choose or write a hopeful ending for a lost dream character.",
       [
        "A friendly dragon helps them find home.",
        "They discover a cozy library full of friends.",
        "They follow a lantern trail to a happy picnic."
       ]
      ]
     },
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "17:ending",
      "tier": "Expert",
      "guide": "Bookmark the sleepy owl"
     }
    }
   }
  ]
 },
 {
  "id": 18,
  "title": "The Starlight Observatory",
  "subtitle": "Send a signal to a lost star.",
  "icon": "🔭",
  "color": "#4a5295",
  "rating": "Legendary 🔥🔥",
  "guide": "Nova the astronomer fox",
  "history": "Restore the observatory and send a welcoming light to a lost star.",
  "ending": "The complete constellation looks like a fox wearing enormous pajamas.\n\nNova adjusts her telescope. “Those are my pajamas!”\n\nShe asks the sky to keep that part quiet.",
  "scenes": [
   {
    "id": "square",
    "title": "The constellation square",
    "story": "Nova’s telescope points at a number constellation. Every line needs the same amount of light.",
    "reward": 4,
    "puzzle": {
     "type": "grid",
     "prompt": "Use each digit 1–9 once. Every row, column, and diagonal must add to 15.",
     "hints": [
      "Put 5 in the center. Opposite numbers add to 10.",
      "Try the first row 8, 1, 6. The middle row can be 3, 5, 7."
     ],
     "solution": "8 1 6 / 3 5 7 / 4 9 2",
     "answer": [
      8,
      1,
      6,
      3,
      5,
      7,
      4,
      9,
      2
     ]
    },
    "after": "The constellation lines shine evenly.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "18:0",
      "guide": "Nova the astronomer fox",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "18:square",
      "tier": "Legendary",
      "guide": "Nova the astronomer fox"
     }
    }
   },
   {
    "id": "circuit",
    "title": "The telescope circuit",
    "story": "Turn the light paths so the telescope can send a signal to the lost star.",
    "reward": 4,
    "puzzle": {
     "type": "rotation",
     "prompt": "Turn each tile to connect IN at the left of tile 1 to OUT at the right of tile 9. Paths must touch on both sides. Tap a tile to rotate it clockwise.",
     "ports": [
      [
       1,
       2
      ],
      [
       2,
       3
      ],
      [
       1,
       2
      ],
      [
       2,
       3
      ],
      [
       0,
       2
      ],
      [
       0,
       1
      ],
      [
       0,
       1
      ],
      [
       1,
       3
      ],
      [
       0,
       3
      ]
     ],
     "initial": [
      2,
      1,
      3,
      2,
      1,
      3,
      1,
      2,
      1
     ],
     "answer": [
      1,
      0,
      0,
      2,
      1,
      2,
      0,
      0,
      1
     ],
     "hints": [
      "Try a path through tiles 1, 4, 5, 6, and 9.",
      "Tile 1 needs a path to the left and down. Tile 9 needs a path up and right."
     ],
     "solution": "Use the repair spell to arrange a working path, then check it."
    },
    "after": "The telescope wakes up and hums softly.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "18:1",
      "guide": "Nova the astronomer fox",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "tiles",
      "namespace": "18:circuit",
      "tier": "Legendary",
      "level": 3
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "18:circuit",
      "tier": "Legendary",
      "guide": "Nova the astronomer fox"
     }
    }
   },
   {
    "id": "code",
    "title": "The Three Attempts",
    "story": "Nova finds three earlier attempts on the chart-room lock. The machine only counts digits in the correct position.\n\n“Helpful,” she says. “Though it could try being a little more specific!”",
    "reward": 4,
    "puzzle": {
     "type": "code",
     "fixed": true,
     "matchMode": "position-only",
     "prompt": "Find the three-digit password. The digits are all different. Each attempt counts only digits in the correct position, without saying which ones. Other digits may still belong in the password.",
     "answer": "583",
     "clues": [
      {
       "guess": "013",
       "exact": 1
      },
      {
       "guess": "283",
       "exact": 2
      },
      {
       "guess": "510",
       "exact": 1
      }
     ],
     "activityHints": [
      "Try one possible password against all three attempts. Count matching positions only.",
      "Compare the two attempts that end in the same digit. Think about what must change between them.",
      "A possible password must give the stated count for every attempt, not just one."
     ]
    },
    "after": "The chart room opens. Nova unrolls the lost star’s constellation chart. It is almost as long as her telescope.",
    "authored": true,
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "fraction",
    "title": "The tiny-light lens",
    "story": "This optional expert lens puzzle uses fractions. Hints and the repair spell are always available.",
    "reward": 4,
    "puzzle": {
     "type": "expression",
     "prompt": "Use 3, 3, 8, 8 once each to make 24. Fractions are allowed.",
     "operands": [
      3,
      3,
      8,
      8
     ],
     "target": 24,
     "solution": "8/(3-8/3)",
     "hints": [
      "Try making a small fraction first.",
      "3 − 8 ÷ 3 = 1/3. Divide the other 8 by that."
     ]
    },
    "after": "The lens makes one tiny light bright enough to guide a star.",
    "authored": true,
    "generator": {
     "base": {
      "kind": "",
      "namespace": "18:3",
      "guide": "Nova the astronomer fox",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "reasoning",
      "kind": "fraction",
      "namespace": "18:fraction",
      "tier": "Legendary",
      "level": 3
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "18:fraction",
      "tier": "Legendary",
      "guide": "Nova the astronomer fox"
     }
    }
   },
   {
    "id": "signal",
    "title": "The Flashing Stars",
    "story": "Yellow, Blue and Purple are guiding the lost star home. Their lights follow different patterns.\n\nWhen all three shine together, the lost star will recognize its constellation.",
    "reward": 4,
    "puzzle": {
     "type": "periodic-sync",
     "fixed": true,
     "prompt": "At which beat will all three stars flash together for the first time? Predict the beat, then run the lights.",
     "answerLabel": "First shared beat",
     "afterBeat": 0,
     "signals": [
      {
       "id": "yellow",
       "label": "Yellow",
       "icon": "★",
       "color": "#b18819",
       "first": 1,
       "interval": 3
      },
      {
       "id": "blue",
       "label": "Blue",
       "icon": "★",
       "color": "#397cad",
       "first": 2,
       "interval": 4
      },
      {
       "id": "purple",
       "label": "Purple",
       "icon": "★",
       "color": "#8a59ae",
       "first": 2,
       "interval": 5
      }
     ],
     "activityHints": [
      "Begin with each star’s first flash, then use its interval to find later flashes.",
      "Look for a beat shared by all three patterns, not just two.",
      "Remember that Blue and Purple start later than Yellow."
     ]
    },
    "after": "All three stars shine together. The lost star spots its home and slips back into the constellation.",
    "authored": true,
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   }
  ]
 },
 {
  "id": 42,
  "title": "The Lantern Gardens",
  "subtitle": "Create four matching festival gardens.",
  "icon": "🏮",
  "color": "#477c9d",
  "rating": "Legendary 🔥🔥",
  "tier": "Legendary",
  "guide": "Detective Whiskers",
  "history": "Four families want matching gardens for the lantern festival. Each garden needs one lantern, and no square can be left out. Turn and flip the L shapes to make a fair plan.",
  "ending": "Every family plants a matching lantern garden. At dusk, the four gardens glow together like one enormous welcome sign.",
  "reasoningID": "kingdom-split",
  "scenes": [
   {
    "id": "kingdom-split",
    "title": "The Lantern Garden Promise",
    "story": "Four families want matching gardens for the lantern festival. Each garden needs one lantern, and no square can be left out. Turn and flip the L shapes to make a fair plan.",
    "after": "The first puzzle is solved. Your new clue leads to the lantern welcome line.",
    "reward": 3,
    "puzzle": {
     "type": "reasoning",
     "roomID": "kingdom-split"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "42:0",
      "guide": "Detective Whiskers",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "42:kingdom-split",
      "tier": "Legendary",
      "guide": "Detective Whiskers"
     }
    }
   },
   {
    "id": "kingdom-split-followup-1",
    "title": "The lantern welcome line",
    "story": "Arrange four welcome signs after the matching gardens are ready.",
    "after": "That challenge is complete. One more clue is waiting.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "sequence",
     "fixed": true,
     "prompt": "Arrange Apple, Berry, Cherry, Date. Apple is before Berry, but is not first. Date is immediately after Cherry. Berry is last. Type or tap the order.",
     "answer": [
      "Cherry",
      "Date",
      "Apple",
      "Berry"
     ],
     "solution": "Cherry, Date, Apple, Berry",
     "hints": [
      "Place fixed positions first.",
      "Treat the neighboring pair as one block."
     ],
     "audit": {
      "kind": "order",
      "names": [
       "Apple",
       "Berry",
       "Cherry",
       "Date"
      ],
      "rules": {
       "before": [
        "Apple",
        "Berry"
       ],
       "pair": [
        "Cherry",
        "Date"
       ],
       "notFirst": "Apple",
       "last": "Berry"
      }
     }
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "42:1",
      "guide": "Detective Whiskers",
      "instructionSequence": true
     },
     "solo": {
      "namespace": "42:kingdom-split-followup-1",
      "kind": "number-recall",
      "story": "The welcome lanterns flash a line of numbers. Remember their order to light the path for every guest.",
      "level": {
       "count": 8,
       "min": 10,
       "max": 99
      }
     },
     "variation": {
      "family": "reasoning",
      "kind": "lanterns",
      "namespace": "42:kingdom-split-followup-1",
      "tier": "Legendary",
      "level": 3
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "42:kingdom-split-followup-1",
      "tier": "Legendary",
      "guide": "Detective Whiskers"
     }
    }
   },
   {
    "id": "kingdom-split-followup-2",
    "title": "The festival’s number lantern",
    "story": "Use every number card to switch on the final lantern.",
    "after": "Every family plants a matching lantern garden. At dusk, the four gardens glow together like one enormous welcome sign.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "expression",
     "fixed": true,
     "prompt": "Use 2, 4, 6 once each to make 16. You may use +, −, ×, ÷ and brackets.",
     "operands": [
      2,
      4,
      6
     ],
     "target": 16,
     "solution": "(6-2)*4",
     "hints": [
      "Try different operation orders.",
      "Work backward from the target."
     ]
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "42:2",
      "guide": "Detective Whiskers",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "best-offers",
      "namespace": "42:kingdom-split-followup-2",
      "tier": "Legendary",
      "guide": "Detective Whiskers"
     }
    }
   }
  ]
 }
];if(typeof module!=='undefined')module.exports=content;else root.AdventureDefinitions=content;})(typeof window!=='undefined'?window:globalThis);
