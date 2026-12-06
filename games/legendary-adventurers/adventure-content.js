(function(root){'use strict';const content=[
 {
  "id": 1,
  "rating": "Explorer",
  "title": "Survival Island",
  "subtitle": "Three crystals. One dragon-sized escape.",
  "icon": "🏝️",
  "color": "#0c8c79",
  "guide": "Mango the monkey",
  "ending": "The blue, green, and red crystals shine! A friendly dragon carries you and Mango home.",
  "history": "Escaped with a monkey on a dragon after collecting all three crystals.",
  "scenes": [
   {
    "id": "pattern",
    "title": "The blue crystal",
    "story": "Mango finds stepping-stones that light up in a pattern. “My tail is not a calculator!” he says.",
    "reward": 2,
    "puzzle": {
     "type": "number",
     "prompt": "What comes next? 7, 14, 21, 28, 35, __",
     "answer": 42,
     "hints": [
      "Add the same amount each time.",
      "35 + 7 is the next step."
     ],
     "solution": "42"
    },
    "after": "The blue crystal joins your backpack.",
    "authored": true,
    "generation": {
     "adventure": 1,
     "index": 0,
     "guide": "Mango the monkey",
     "scene": {
      "id": "pattern",
      "title": "The blue crystal",
      "story": "Mango finds stepping-stones that light up in a pattern. “My tail is not a calculator!” he says.",
      "reward": 2,
      "puzzle": {
       "type": "number",
       "prompt": "What comes next? 7, 14, 21, 28, 35, __",
       "answer": 42,
       "hints": [
        "Add the same amount each time.",
        "35 + 7 is the next step."
       ],
       "solution": "42"
      },
      "after": "The blue crystal joins your backpack.",
      "authored": true
     }
    }
   },
   {
    "id": "fruit",
    "title": "The green crystal",
    "story": "The dragon needs a picnic before takeoff. Count the fruit together.",
    "reward": 2,
    "puzzle": {
     "type": "number",
     "prompt": "There are 4 baskets with 6 mangoes each, plus 2 more mangoes. How many mangoes?",
     "answer": 26,
     "hints": [
      "First find 4 × 6.",
      "24 + 2 = ?"
     ],
     "solution": "26"
    },
    "after": "A well-fed dragon gives you the green crystal.",
    "authored": true,
    "generation": {
     "adventure": 1,
     "index": 1,
     "guide": "Mango the monkey",
     "scene": {
      "id": "fruit",
      "title": "The green crystal",
      "story": "The dragon needs a picnic before takeoff. Count the fruit together.",
      "reward": 2,
      "puzzle": {
       "type": "number",
       "prompt": "There are 4 baskets with 6 mangoes each, plus 2 more mangoes. How many mangoes?",
       "answer": 26,
       "hints": [
        "First find 4 × 6.",
        "24 + 2 = ?"
       ],
       "solution": "26"
      },
      "after": "A well-fed dragon gives you the green crystal.",
      "authored": true
     }
    }
   },
   {
    "id": "birthday",
    "title": "The red crystal",
    "story": "A shy crab will share its crystal when you show quiet teamwork.",
    "reward": 1,
    "puzzle": {
     "type": "physical",
     "prompt": "Make a silent birthday line, from January to December.",
     "tasks": [
      "Use fingers to show your birthday month, or choose pretend months.",
      "Arrange yourselves in month order. Solo: arrange two pretend friends."
     ],
     "hints": [
      "Stay seated if you prefer. Small hand movements count.",
      "Work together, or act both parts if you are playing alone."
     ],
     "solution": "Check each task when everyone has tried it."
    },
    "after": "The red crystal glows. Time to fly!",
    "authored": true,
    "generation": {
     "adventure": 1,
     "index": 2,
     "guide": "Mango the monkey",
     "scene": {
      "id": "birthday",
      "title": "The red crystal",
      "story": "A shy crab will share its crystal when you show quiet teamwork.",
      "reward": 1,
      "puzzle": {
       "type": "physical",
       "prompt": "Make a silent birthday line, from January to December.",
       "tasks": [
        "Use fingers to show your birthday month, or choose pretend months.",
        "Arrange yourselves in month order. Solo: arrange two pretend friends."
       ],
       "hints": [
        "Stay seated if you prefer. Small hand movements count.",
        "Work together, or act both parts if you are playing alone."
       ],
       "solution": "Check each task when everyone has tried it."
      },
      "after": "The red crystal glows. Time to fly!",
      "authored": true
     }
    }
   }
  ]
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
    "generation": {
     "adventure": 19,
     "index": 0,
     "guide": "Professor Pickles",
     "scene": {
      "id": "rune-floor",
      "title": "The Crooked Fountain",
      "story": "Professor Pickles lands beside a fountain whose floor has fallen apart. “My toothbrush cannot swim!” Help him rebuild the path before his floating toothbrush drifts away.",
      "after": "The first puzzle is solved. Your new clue leads to the fountain’s labels.",
      "reward": 3,
      "puzzle": {
       "type": "reasoning",
       "roomID": "rune-floor"
      }
     }
    }
   },
   {
    "id": "rune-floor-followup-1",
    "title": "The fountain’s labels",
    "story": "Three channels need their labels restored before the water can flow.",
    "after": "That challenge is complete. One more clue is waiting.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "sequence",
     "fixed": true,
     "prompt": "Arrange Moon, Sun, Leaf, Star. Moon is first. Leaf is immediately after Sun. Star cannot stand next to Moon. Type or tap the order.",
     "answer": [
      "Moon",
      "Sun",
      "Leaf",
      "Star"
     ],
     "solution": "Moon, Sun, Leaf, Star",
     "hints": [
      "Place fixed positions first.",
      "Treat the neighboring pair as one block."
     ],
     "audit": {
      "kind": "order",
      "names": [
       "Moon",
       "Sun",
       "Leaf",
       "Star"
      ],
      "rules": {
       "first": "Moon",
       "pair": [
        "Sun",
        "Leaf"
       ],
       "apart": [
        "Moon",
        "Star"
       ]
      }
     }
    },
    "generation": {
     "adventure": 19,
     "index": 1,
     "guide": "Professor Pickles",
     "scene": {
      "id": "rune-floor-followup-1",
      "title": "The fountain’s labels",
      "story": "Three channels need their labels restored before the water can flow.",
      "after": "That challenge is complete. One more clue is waiting.",
      "authored": true,
      "reward": 0,
      "puzzle": {
       "type": "sequence",
       "fixed": true,
       "prompt": "Arrange Moon, Sun, Leaf, Star. Moon is first. Leaf is immediately after Sun. Star cannot stand next to Moon. Type or tap the order.",
       "answer": [
        "Moon",
        "Sun",
        "Leaf",
        "Star"
       ],
       "solution": "Moon, Sun, Leaf, Star",
       "hints": [
        "Place fixed positions first.",
        "Treat the neighboring pair as one block."
       ],
       "audit": {
        "kind": "order",
        "names": [
         "Moon",
         "Sun",
         "Leaf",
         "Star"
        ],
        "rules": {
         "first": "Moon",
         "pair": [
          "Sun",
          "Leaf"
         ],
         "apart": [
          "Moon",
          "Star"
         ]
        }
       }
      }
     }
    }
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
    "generation": {
     "adventure": 19,
     "index": 2,
     "guide": "Professor Pickles",
     "scene": {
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
      }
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
    "generation": {
     "adventure": 20,
     "index": 0,
     "guide": "Oliver the ghost",
     "scene": {
      "id": "ghost-mirror",
      "title": "Nobody at the midnight party",
      "story": "Oliver has set out midnight cupcakes, but every chair is empty. “Even the cake is getting lonely!” His birthday invitations have slipped into the Mirror World. Help him find his friends before the candles melt.",
      "after": "The repaired mirror address glows: NIGHT SORTING ROOM. A cat-shaped mailbag darts through the passage. “That bag has my invitations!” Oliver cries. Follow it before it hides.",
      "reward": 3,
      "puzzle": {
       "type": "reasoning",
       "roomID": "ghost-mirror"
      },
      "transitionTitle": "Through the mirror"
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
    "generation": {
     "adventure": 20,
     "index": 1,
     "guide": "Oliver the ghost",
     "scene": {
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
      "reward": 0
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
    "generation": {
     "adventure": 20,
     "index": 2,
     "guide": "Oliver the ghost",
     "scene": {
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
      "reward": 0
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
    "generation": {
     "adventure": 20,
     "index": 3,
     "guide": "Oliver the ghost",
     "scene": {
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
      "reward": 0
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
    "generation": {
     "adventure": 2,
     "index": 0,
     "guide": "Robot Beta",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 2,
     "index": 1,
     "guide": "Robot Beta",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 2,
     "index": 2,
     "guide": "Robot Beta",
     "scene": {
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
      }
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
    "generation": {
     "adventure": 2,
     "index": 3,
     "guide": "Robot Beta",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 21,
     "index": 0,
     "guide": "Mango the monkey",
     "scene": {
      "id": "lava-crossing",
      "title": "The Volcano’s Lost Picnic",
      "story": "Mango the monkey has left a picnic beyond a sleepy volcano. The stepping stones are safe, but some take more energy. Plan the gentlest path so the smallest explorers can come too.",
      "after": "The first puzzle is solved. Your new clue leads to a cooler crossing.",
      "reward": 3,
      "puzzle": {
       "type": "reasoning",
       "roomID": "lava-crossing"
      }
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
    "generation": {
     "adventure": 21,
     "index": 1,
     "guide": "Mango the monkey",
     "scene": {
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
      }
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
    "generation": {
     "adventure": 21,
     "index": 2,
     "guide": "Mango the monkey",
     "scene": {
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
      }
     }
    }
   }
  ]
 },
 {
  "id": 3,
  "rating": "Adventurer",
  "title": "The Midnight Castle",
  "subtitle": "Break a mysterious ghostly curse.",
  "icon": "🏰",
  "color": "#8055a5",
  "guide": "Oliver the ghost",
  "ending": "Oliver’s family is free at last. The sorcerer shrinks into a tiny purple frog.\n\nGrandma puts him in the bathtub.\n\n“Ribbit!”",
  "history": "Freed Oliver and his family, chose portal B, and broke the curse; secret ending found.",
  "scenes": [
   {
    "id": "bronze",
    "title": "The bronze door",
    "story": "Oliver waves a see-through hand. “I left a clue for every digit!”",
    "reward": 1,
    "puzzle": {
     "type": "code",
     "prompt": "Read the digits in order: 3 stars, 9 bats, 7 candles, 2 moons. Type the four-digit password.",
     "answer": "3972",
     "hints": [
      "Write one digit for each group, in the same order.",
      "Start with 39, then 72."
     ],
     "solution": "3972"
    },
    "after": "The bronze key floats into your hand.",
    "authored": true,
    "generation": {
     "adventure": 3,
     "index": 0,
     "guide": "Oliver the ghost",
     "scene": {
      "id": "bronze",
      "title": "The bronze door",
      "story": "Oliver waves a see-through hand. “I left a clue for every digit!”",
      "reward": 1,
      "puzzle": {
       "type": "code",
       "prompt": "Read the digits in order: 3 stars, 9 bats, 7 candles, 2 moons. Type the four-digit password.",
       "answer": "3972",
       "hints": [
        "Write one digit for each group, in the same order.",
        "Start with 39, then 72."
       ],
       "solution": "3972"
      },
      "after": "The bronze key floats into your hand.",
      "authored": true
     }
    }
   },
   {
    "id": "silver",
    "title": "Oliver’s keepsakes",
    "story": "A silver chest asks you to remember Oliver’s favorite things.",
    "reward": 2,
    "puzzle": {
     "type": "memory",
     "prompt": "Look at the objects. Say them together, then hide them and recall them in order. You can look again anytime.",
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
     "hints": [
      "Group the objects into pairs.",
      "The first two are key and moon."
     ],
     "solution": "key, moon, book, bell, leaf, cup, star, hat"
    },
    "after": "The silver key appears, and Oliver does a happy loop.",
    "authored": true,
    "generation": {
     "adventure": 3,
     "index": 1,
     "guide": "Oliver the ghost",
     "scene": {
      "id": "silver",
      "title": "Oliver’s keepsakes",
      "story": "A silver chest asks you to remember Oliver’s favorite things.",
      "reward": 2,
      "puzzle": {
       "type": "memory",
       "prompt": "Look at the objects. Say them together, then hide them and recall them in order. You can look again anytime.",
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
       "hints": [
        "Group the objects into pairs.",
        "The first two are key and moon."
       ],
       "solution": "key, moon, book, bell, leaf, cup, star, hat"
      },
      "after": "The silver key appears, and Oliver does a happy loop.",
      "authored": true
     }
    }
   },
   {
    "id": "wisdom",
    "title": "The wisdom stone",
    "story": "The stone wants a little number magic.",
    "reward": 1,
    "puzzle": {
     "type": "number",
     "prompt": "Three owls carry 6 letters each. How many letters altogether?",
     "answer": 18,
     "hints": [
      "Find 3 × 6.",
      "6 + 6 + 6 = ?"
     ],
     "solution": "18"
    },
    "after": "The wisdom stone lights the hallway.",
    "authored": true,
    "generation": {
     "adventure": 3,
     "index": 2,
     "guide": "Oliver the ghost",
     "scene": {
      "id": "wisdom",
      "title": "The wisdom stone",
      "story": "The stone wants a little number magic.",
      "reward": 1,
      "puzzle": {
       "type": "number",
       "prompt": "Three owls carry 6 letters each. How many letters altogether?",
       "answer": 18,
       "hints": [
        "Find 3 × 6.",
        "6 + 6 + 6 = ?"
       ],
       "solution": "18"
      },
      "after": "The wisdom stone lights the hallway.",
      "authored": true
     }
    }
   },
   {
    "id": "friend",
    "title": "Leave no ghost behind",
    "story": "A sign offers treasure if you leave Oliver behind. Another offers a slower path with everyone together.",
    "reward": 1,
    "puzzle": {
     "type": "choice",
     "prompt": "Which path will you take?",
     "options": [
      "Leave Oliver",
      "Bring Oliver"
     ],
     "answers": [
      "Bring Oliver"
     ],
     "hints": [
      "Your mission is to help people.",
      "A good adventure has room for every friend."
     ],
     "solution": "Bring Oliver"
    },
    "after": "A crystal appears. Oliver whispers, “You chose me!”",
    "authored": true,
    "generation": {
     "adventure": 3,
     "index": 3,
     "guide": "Oliver the ghost",
     "scene": {
      "id": "friend",
      "title": "Leave no ghost behind",
      "story": "A sign offers treasure if you leave Oliver behind. Another offers a slower path with everyone together.",
      "reward": 1,
      "puzzle": {
       "type": "choice",
       "prompt": "Which path will you take?",
       "options": [
        "Leave Oliver",
        "Bring Oliver"
       ],
       "answers": [
        "Bring Oliver"
       ],
       "hints": [
        "Your mission is to help people.",
        "A good adventure has room for every friend."
       ],
       "solution": "Bring Oliver"
      },
      "after": "A crystal appears. Oliver whispers, “You chose me!”",
      "authored": true
     }
    }
   },
   {
    "id": "unity",
    "title": "The unity stone",
    "story": "The walls echo your laughter, not scary noises.",
    "reward": 1,
    "puzzle": {
     "type": "physical",
     "prompt": "Make three shapes together. Hands or drawings work too.",
     "tasks": [
      "Make a triangle.",
      "Make a star.",
      "Make a heart."
     ],
     "hints": [
      "Stay seated if you prefer. Small hand movements count.",
      "Work together, or act both parts if you are playing alone."
     ],
     "solution": "Check each task when everyone has tried it."
    },
    "after": "The unity stone opens the last room.",
    "authored": true,
    "generation": {
     "adventure": 3,
     "index": 4,
     "guide": "Oliver the ghost",
     "scene": {
      "id": "unity",
      "title": "The unity stone",
      "story": "The walls echo your laughter, not scary noises.",
      "reward": 1,
      "puzzle": {
       "type": "physical",
       "prompt": "Make three shapes together. Hands or drawings work too.",
       "tasks": [
        "Make a triangle.",
        "Make a star.",
        "Make a heart."
       ],
       "hints": [
        "Stay seated if you prefer. Small hand movements count.",
        "Work together, or act both parts if you are playing alone."
       ],
       "solution": "Check each task when everyone has tried it."
      },
      "after": "The unity stone opens the last room.",
      "authored": true
     }
    }
   },
   {
    "id": "portal",
    "title": "The final portal",
    "story": "Three portals appear. Oliver reads the escape instructions carved into the wall.\n\n“Please don’t choose the one that turns us into furniture!”",
    "reward": 1,
    "puzzle": {
     "type": "choice",
     "prompt": "Which portal frees Oliver’s family?",
     "options": [
      "A",
      "B"
     ],
     "answers": [
      "B"
     ],
     "hints": [
      "Find the portal that helps everyone.",
      "Choose B."
     ],
     "solution": "B"
    },
    "after": "Portal B swings open. Oliver’s family rushes through, carrying their favorite belongings.\n\n“Grandma! We don’t need the bathtub!” cries Oliver.",
    "authored": true,
    "generation": {
     "adventure": 3,
     "index": 5,
     "guide": "Oliver the ghost",
     "scene": {
      "id": "portal",
      "title": "The final portal",
      "story": "Three portals appear. Oliver reads the escape instructions carved into the wall.\n\n“Please don’t choose the one that turns us into furniture!”",
      "reward": 1,
      "puzzle": {
       "type": "choice",
       "prompt": "Which portal frees Oliver’s family?",
       "options": [
        "A",
        "B"
       ],
       "answers": [
        "B"
       ],
       "hints": [
        "Find the portal that helps everyone.",
        "Choose B."
       ],
       "solution": "B"
      },
      "after": "Portal B swings open. Oliver’s family rushes through, carrying their favorite belongings.\n\n“Grandma! We don’t need the bathtub!” cries Oliver.",
      "authored": true
     }
    }
   }
  ]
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
  "ending": "Beta finds a box addressed to him: a beautiful yellow hat!\n\nHe puts it on. QUACK! An extra tiny toy duck pops out.\n\n“Perfect delivery!” says Beta. “QUACK!” says the hat.",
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
       "id": "calendar",
       "label": "Calendar",
       "icon": "📅",
       "text": "The mayor’s birthday is Saturday. The duck race is Sunday."
      }
     ],
     "fields": [
      {
       "id": "shed",
       "label": "Which shed?",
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
     ]
    },
    "title": "The Mixed-Up Packages",
    "story": "“BETA!” shouts the baker. “I ordered strawberries, not muddy boots!”\n\nThe doctor gets a birthday cake. The mayor gets a squeaky rubber duck.\n\nBeta checks his list. “But it says everything was delivered perfectly!”",
    "after": "All three wrong packages came from the blue shed.\n\n“Let’s look inside,” says Beta.",
    "authored": true,
    "generation": {
     "adventure": 22,
     "index": 0,
     "guide": "Beta",
     "scene": {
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
         "id": "calendar",
         "label": "Calendar",
         "icon": "📅",
         "text": "The mayor’s birthday is Saturday. The duck race is Sunday."
        }
       ],
       "fields": [
        {
         "id": "shed",
         "label": "Which shed?",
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
       ]
      },
      "title": "The Mixed-Up Packages",
      "story": "“BETA!” shouts the baker. “I ordered strawberries, not muddy boots!”\n\nThe doctor gets a birthday cake. The mayor gets a squeaky rubber duck.\n\nBeta checks his list. “But it says everything was delivered perfectly!”",
      "after": "All three wrong packages came from the blue shed.\n\n“Let’s look inside,” says Beta.",
      "authored": true
     }
    }
   },
   {
    "id": "robot-rescue",
    "title": "Beta Can’t Turn Right",
    "story": "Beta’s delivery bag is across a wall at the blue shed.\n\nHis right-turn button squeaks. “Oh dear. Forward and left still work!”",
    "after": "Inside the bag is a note: Pip found some loose address labels this morning.\n\n“Pip always walks the same route,” says Beta. “We can catch him at a stop.”",
    "reward": 3,
    "puzzle": {
     "type": "reasoning",
     "roomID": "robot-rescue"
    },
    "instruction": "Help Beta reach the delivery bag. Use forward steps and left turns, then count your own left turns.",
    "widgetCopy": {
     "robotGoal": "Delivery bag",
     "robotInstruction": "Guide Beta to the delivery bag using as few commands as possible. Beta starts facing right and can only move forward or turn left."
    },
    "authored": true,
    "generation": {
     "adventure": 22,
     "index": 0,
     "guide": "Detective Whiskers",
     "scene": {
      "id": "robot-rescue",
      "title": "Beta’s Twisty Delivery",
      "story": "Beta’s right-turn button has become a jam sandwich. A clinic still needs its medicine. Help Beta deliver it with a short program using only forward steps and left turns.",
      "after": "The first puzzle is solved. Your new clue leads to the clinic’s power line.",
      "reward": 3,
      "puzzle": {
       "type": "reasoning",
       "roomID": "robot-rescue"
      }
     }
    }
   },
   {
    "id": "patrol-clock",
    "title": "Catch That Robot!",
    "story": "Pip walks the same route every day.\n\nPip will take 23 moves before Beta meets him. Which stop should Beta choose?",
    "after": "“Some labels fell off this morning,” says Pip. “I stuck them back wherever a label was missing.”\n\nHe gives Beta the key to the delivery room.",
    "reward": 3,
    "puzzle": {
     "type": "reasoning",
     "roomID": "patrol-clock"
    },
    "instruction": "Pip starts at A before any moves. Find his stop after 23 moves.",
    "authored": true,
    "generation": {
     "adventure": 35,
     "index": 0,
     "guide": "Professor Pickles",
     "scene": {
      "id": "patrol-clock",
      "title": "The Robot’s Endless Round",
      "story": "A rescue robot follows the same patrol again and again. Its friend wants to meet it after 23 moves. Use the repeating route to choose the meeting station without tracing every step.",
      "after": "The friends meet at the correct station. The robot agrees that a good pattern can save a great deal of walking.",
      "reward": 3,
      "puzzle": {
       "type": "reasoning",
       "roomID": "patrol-clock"
      }
     }
    }
   },
   {
    "id": "robot-rescue-followup-1",
    "title": "Lights in the Delivery Room",
    "story": "The delivery room is dark. Pip points to some toy-like light tiles.\n\n“Turn these until the line from the battery reaches the lamp.”",
    "after": "The lights come on. Beta sees returned parcels on a shelf—and an open lunchbox.",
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
     "circuitIn": "🔋 Battery · tile 1",
     "circuitOut": "💡 Lamp · tile 9"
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
    "generation": {
     "adventure": 22,
     "index": 1,
     "guide": "Detective Whiskers",
     "scene": {
      "id": "robot-rescue-followup-1",
      "title": "The clinic’s power line",
      "story": "The medicine arrived, but the clinic’s rune wire needs reconnecting.",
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
      }
     }
    }
   },
   {
    "id": "robot-rescue-followup-2",
    "title": "The Returned Parcels",
    "story": "The returned parcels have number tags.\n\nBeta carries them to the table. Study their numbers, then cover them and put the tags back in the same order.",
    "after": "A loose label flutters out of a parcel. There is a sticky red mark on it.",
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
    "generation": {
     "adventure": 22,
     "index": 2,
     "guide": "Detective Whiskers",
     "scene": {
      "id": "robot-rescue-followup-2",
      "title": "The delivery checklist",
      "story": "Help Beta remember the parcels before the clinic door closes.",
      "after": "Beta delivers the medicine and trades the jam sandwich for a proper button. The clinic sends your team a thank-you badge.",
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
      }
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
       "label": "Open lunchbox",
       "icon": "🥪",
       "text": "An open jam sandwich has scraps of paper stuck to its jam."
      },
      {
       "id": "labels",
       "label": "Loose labels",
       "icon": "🏷️",
       "text": "Red sticky jam marks cover the labels. One has a torn corner."
      },
      {
       "id": "morning-photo",
       "label": "Morning photograph",
       "icon": "📷",
       "text": "The jam side of the open sandwich is touching the address labels on the packages."
      },
      {
       "id": "packing-book",
       "label": "Packing notebook",
       "icon": "📓",
       "text": "Before lunch, all five boxes were packed correctly:\nStrawberries → baker. Bandages → doctor. Cake → mayor. Boots → gardener. Rubber duck → toy shop."
      },
      {
       "id": "wastebasket",
       "label": "Wastebasket",
       "icon": "🗑️",
       "text": "A banana peel, a pencil shaving and a blue ribbon."
      },
      {
       "id": "pip-photo",
       "label": "Pip’s photograph",
       "icon": "🤖",
       "text": "Pip is wearing a very big yellow hat."
      },
      {
       "id": "delivery-list",
       "label": "Delivery list",
       "icon": "📋",
       "text": "Beta took every box to the name written on its address label."
      },
      {
       "id": "clock",
       "label": "Lunch clock",
       "icon": "🕛",
       "text": "The clock shows 12."
      },
      {
       "id": "pip-note",
       "label": "Pip’s reminder",
       "icon": "💬",
       "text": "“I put the loose labels wherever a label was missing.”"
      }
     ],
     "fields": [
      {
       "id": "mixup",
       "label": "What went wrong?",
       "kind": "choice",
       "options": [
        {
         "id": "packed",
         "label": "The wrong contents were packed",
         "icon": "📦"
        },
        {
         "id": "ignored",
         "label": "Beta ignored the addresses",
         "icon": "🤖"
        },
        {
         "id": "labels",
         "label": "Labels went back on the wrong boxes",
         "icon": "🏷️"
        }
       ]
      },
      {
       "id": "cause",
       "label": "What made the labels come off?",
       "kind": "choice",
       "options": [
        {
         "id": "wind",
         "label": "Wind",
         "icon": "💨"
        },
        {
         "id": "jam",
         "label": "Strawberry jam",
         "icon": "🍓"
        },
        {
         "id": "rain",
         "label": "Rain",
         "icon": "🌧️"
        }
       ]
      }
     ],
     "answer": {
      "mixup": "labels",
      "cause": "jam"
     },
     "hints": [
      "Were the boxes packed correctly at first?",
      "Compare the sandwich with the marks on the labels."
     ],
     "reveal": [
      {
       "icon": "🥪📦",
       "text": "The jam touches the paper labels."
      },
      {
       "icon": "🥪🏷️",
       "text": "The sticky sandwich lifts the labels away."
      },
      {
       "icon": "🤖📦",
       "text": "Pip puts the loose labels on the wrong boxes."
      }
     ]
    },
    "title": "The Sticky Mystery",
    "story": "The boxes, labels and lunchbox are on the table.\n\nPip reminds Beta, “I put the loose labels wherever a label was missing.”\n\nWhat happened at lunchtime?",
    "after": "The jam stuck to the labels and lifted them off. Pip put them back on the wrong boxes.\n\n“Oh! I thought those were the crunchy bits!” says Pip.",
    "authored": true,
    "generation": {
     "adventure": 22,
     "index": 5,
     "guide": "Beta",
     "scene": {
      "id": "sticky-mystery",
      "reward": 0,
      "puzzle": {
       "type": "inspection",
       "fixed": true,
       "prompt": "Work out both parts of the mystery.",
       "objects": [
        {
         "id": "lunchbox",
         "label": "Open lunchbox",
         "icon": "🥪",
         "text": "An open jam sandwich has scraps of paper stuck to its jam."
        },
        {
         "id": "labels",
         "label": "Loose labels",
         "icon": "🏷️",
         "text": "Red sticky jam marks cover the labels. One has a torn corner."
        },
        {
         "id": "morning-photo",
         "label": "Morning photograph",
         "icon": "📷",
         "text": "The jam side of the open sandwich is touching the address labels on the packages."
        },
        {
         "id": "packing-book",
         "label": "Packing notebook",
         "icon": "📓",
         "text": "Before lunch, all five boxes were packed correctly:\nStrawberries → baker. Bandages → doctor. Cake → mayor. Boots → gardener. Rubber duck → toy shop."
        },
        {
         "id": "wastebasket",
         "label": "Wastebasket",
         "icon": "🗑️",
         "text": "A banana peel, a pencil shaving and a blue ribbon."
        },
        {
         "id": "pip-photo",
         "label": "Pip’s photograph",
         "icon": "🤖",
         "text": "Pip is wearing a very big yellow hat."
        },
        {
         "id": "delivery-list",
         "label": "Delivery list",
         "icon": "📋",
         "text": "Beta took every box to the name written on its address label."
        },
        {
         "id": "clock",
         "label": "Lunch clock",
         "icon": "🕛",
         "text": "The clock shows 12."
        },
        {
         "id": "pip-note",
         "label": "Pip’s reminder",
         "icon": "💬",
         "text": "“I put the loose labels wherever a label was missing.”"
        }
       ],
       "fields": [
        {
         "id": "mixup",
         "label": "What went wrong?",
         "kind": "choice",
         "options": [
          {
           "id": "packed",
           "label": "The wrong contents were packed",
           "icon": "📦"
          },
          {
           "id": "ignored",
           "label": "Beta ignored the addresses",
           "icon": "🤖"
          },
          {
           "id": "labels",
           "label": "Labels went back on the wrong boxes",
           "icon": "🏷️"
          }
         ]
        },
        {
         "id": "cause",
         "label": "What made the labels come off?",
         "kind": "choice",
         "options": [
          {
           "id": "wind",
           "label": "Wind",
           "icon": "💨"
          },
          {
           "id": "jam",
           "label": "Strawberry jam",
           "icon": "🍓"
          },
          {
           "id": "rain",
           "label": "Rain",
           "icon": "🌧️"
          }
         ]
        }
       ],
       "answer": {
        "mixup": "labels",
        "cause": "jam"
       },
       "hints": [
        "Were the boxes packed correctly at first?",
        "Compare the sandwich with the marks on the labels."
       ],
       "reveal": [
        {
         "icon": "🥪📦",
         "text": "The jam touches the paper labels."
        },
        {
         "icon": "🥪🏷️",
         "text": "The sticky sandwich lifts the labels away."
        },
        {
         "icon": "🤖📦",
         "text": "Pip puts the loose labels on the wrong boxes."
        }
       ]
      },
      "title": "The Sticky Mystery",
      "story": "The boxes, labels and lunchbox are on the table.\n\nPip reminds Beta, “I put the loose labels wherever a label was missing.”\n\nWhat happened at lunchtime?",
      "after": "The jam stuck to the labels and lifted them off. Pip put them back on the wrong boxes.\n\n“Oh! I thought those were the crunchy bits!” says Pip.",
      "authored": true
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
     ]
    },
    "title": "Special Delivery",
    "story": "“Now we can put everything right!” says Beta.\n\nMatch each package to the customer who needs it.",
    "after": "Beta finds a box addressed to him: a beautiful yellow hat!\n\nHe puts it on. QUACK! An extra tiny toy duck pops out.\n\n“Perfect delivery!” says Beta. “QUACK!” says the hat.",
    "authored": true,
    "generation": {
     "adventure": 22,
     "index": 6,
     "guide": "Beta",
     "scene": {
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
       ]
      },
      "title": "Special Delivery",
      "story": "“Now we can put everything right!” says Beta.\n\nMatch each package to the customer who needs it.",
      "after": "Beta finds a box addressed to him: a beautiful yellow hat!\n\nHe puts it on. QUACK! An extra tiny toy duck pops out.\n\n“Perfect delivery!” says Beta. “QUACK!” says the hat.",
      "authored": true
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
    "generation": {
     "adventure": 4,
     "index": 0,
     "guide": "Coral the octopus",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 4,
     "index": 1,
     "guide": "Coral the octopus",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 4,
     "index": 2,
     "guide": "Coral the octopus",
     "scene": {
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
      "authored": true
     }
    }
   },
   {
    "id": "dragon",
    "title": "A dragon needs a friend",
    "story": "The sea dragon is lonely and tangled in a ribbon of magic.",
    "reward": 1,
    "puzzle": {
     "type": "choice",
     "prompt": "How will you help?",
     "options": [
      "Offer help and untangle it",
      "Swim away"
     ],
     "answers": [
      "Offer help and untangle it"
     ],
     "hints": [
      "The dragon needs kindness.",
      "Stay and help."
     ],
     "solution": "Offer help and untangle it"
    },
    "after": "The dragon gently carries the city to sunlight.",
    "authored": true,
    "generation": {
     "adventure": 4,
     "index": 3,
     "guide": "Coral the octopus",
     "scene": {
      "id": "dragon",
      "title": "A dragon needs a friend",
      "story": "The sea dragon is lonely and tangled in a ribbon of magic.",
      "reward": 1,
      "puzzle": {
       "type": "choice",
       "prompt": "How will you help?",
       "options": [
        "Offer help and untangle it",
        "Swim away"
       ],
       "answers": [
        "Offer help and untangle it"
       ],
       "hints": [
        "The dragon needs kindness.",
        "Stay and help."
       ],
       "solution": "Offer help and untangle it"
      },
      "after": "The dragon gently carries the city to sunlight.",
      "authored": true
     }
    }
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
    "generation": {
     "adventure": 23,
     "index": 0,
     "guide": "Professor Pickles",
     "scene": {
      "id": "carpet-clues",
      "title": "The Secret Under the Rugs",
      "story": "Detective Whiskers hears a tiny jingle under four overlapping rugs. A hotel guest has lost a key. Work out which rug can lift first without tugging the others.",
      "after": "The first puzzle is solved. Your new clue leads to the lost-property shelf.",
      "reward": 3,
      "puzzle": {
       "type": "reasoning",
       "roomID": "carpet-clues"
      }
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
    "generation": {
     "adventure": 23,
     "index": 1,
     "guide": "Professor Pickles",
     "scene": {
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
      }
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
    "generation": {
     "adventure": 23,
     "index": 2,
     "guide": "Professor Pickles",
     "scene": {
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
      }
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
    "generation": {
     "adventure": 24,
     "index": 0,
     "guide": "Coral the octopus",
     "scene": {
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
      }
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
    "generation": {
     "adventure": 24,
     "index": 1,
     "guide": "Coral the octopus",
     "scene": {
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
      ]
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
    "generation": {
     "adventure": 24,
     "index": 2,
     "guide": "Coral the octopus",
     "scene": {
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
      "instruction": "Use the star chart and coordinates to decode the secret playroom’s door word."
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
    "generation": {
     "adventure": 24,
     "index": 3,
     "guide": "Coral the octopus",
     "scene": {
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
      ]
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
    "generation": {
     "adventure": 24,
     "index": 4,
     "guide": "Coral the octopus",
     "scene": {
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
      ]
     }
    }
   }
  ],
  "storyPilot": true
 },
 {
  "id": 5,
  "rating": "Adventurer",
  "title": "The Candy Kingdom",
  "subtitle": "Something strange is happening in Candy Kingdom.",
  "icon": "🍭",
  "color": "#be557c",
  "guide": "Peppermint Pip",
  "ending": "The princess and all twelve villagers are safe. The Chocolate King joins their party.\n\nProfessor Sourpants turns into a grumpy lemon. Nobody puts him in the lemonade.",
  "history": "Collected six candies, rescued twelve villagers and the princess, and threw a party for the lonely king.",
  "scenes": [
   {
    "id": "candies",
    "title": "Six candy lanterns",
    "story": "Pip needs to share candies fairly to light the path.",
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
    "after": "The six lanterns light the way.",
    "authored": true,
    "generation": {
     "adventure": 5,
     "index": 0,
     "guide": "Peppermint Pip",
     "scene": {
      "id": "candies",
      "title": "Six candy lanterns",
      "story": "Pip needs to share candies fairly to light the path.",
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
      "after": "The six lanterns light the way.",
      "authored": true
     }
    }
   },
   {
    "id": "memory",
    "title": "The royal pantry",
    "story": "Remember the order of the pantry labels. Take as many looks as you need.",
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
    "after": "All twelve villagers find their picnic baskets.",
    "authored": true,
    "generation": {
     "adventure": 5,
     "index": 1,
     "guide": "Peppermint Pip",
     "scene": {
      "id": "memory",
      "title": "The royal pantry",
      "story": "Remember the order of the pantry labels. Take as many looks as you need.",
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
      "after": "All twelve villagers find their picnic baskets.",
      "authored": true
     }
    }
   },
   {
    "id": "rainbow",
    "title": "The rainbow bridge",
    "story": "A recipe card says: Orange before Blue, then Green. Red follows Green, then Yellow, then Purple.",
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
    "after": "The princess crosses the bright bridge.",
    "authored": true,
    "generation": {
     "adventure": 5,
     "index": 2,
     "guide": "Peppermint Pip",
     "scene": {
      "id": "rainbow",
      "title": "The rainbow bridge",
      "story": "A recipe card says: Orange before Blue, then Green. Red follows Green, then Yellow, then Purple.",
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
      "after": "The princess crosses the bright bridge.",
      "authored": true
     }
    }
   },
   {
    "id": "party",
    "title": "The crown’s secret",
    "story": "Pip discovers that three magical sweets are missing from the king’s crown.\n\n“No wonder he’s grumpy. Someone stole his emergency snacks!”",
    "reward": 2,
    "puzzle": {
     "type": "physical",
     "prompt": "Throw a pretend birthday party. No real food or candles needed.",
     "tasks": [
      "Make a pretend cake or draw one.",
      "Sing, hum, or wave a birthday greeting.",
      "Invite the king and every teammate."
     ],
     "hints": [
      "Stay seated if you prefer. Small hand movements count.",
      "Work together, or act both parts if you are playing alone."
     ],
     "solution": "Check each task when everyone has tried it."
    },
    "after": "POP! The crown bursts into harmless sprinkles.\n\nThe Chocolate King looks in a mirror.\n\n“Chocolate frosting in my hair? Finally, a hairstyle I can eat!”",
    "authored": true,
    "generation": {
     "adventure": 5,
     "index": 3,
     "guide": "Peppermint Pip",
     "scene": {
      "id": "party",
      "title": "The crown’s secret",
      "story": "Pip discovers that three magical sweets are missing from the king’s crown.\n\n“No wonder he’s grumpy. Someone stole his emergency snacks!”",
      "reward": 2,
      "puzzle": {
       "type": "physical",
       "prompt": "Throw a pretend birthday party. No real food or candles needed.",
       "tasks": [
        "Make a pretend cake or draw one.",
        "Sing, hum, or wave a birthday greeting.",
        "Invite the king and every teammate."
       ],
       "hints": [
        "Stay seated if you prefer. Small hand movements count.",
        "Work together, or act both parts if you are playing alone."
       ],
       "solution": "Check each task when everyone has tried it."
      },
      "after": "POP! The crown bursts into harmless sprinkles.\n\nThe Chocolate King looks in a mirror.\n\n“Chocolate frosting in my hair? Finally, a hairstyle I can eat!”",
      "authored": true
     }
    }
   }
  ]
 },
 {
  "id": 25,
  "title": "The Goblin’s Treasure Shop",
  "subtitle": "Trade gems to unlock the candy vaults.",
  "icon": "🛒",
  "color": "#a0753c",
  "rating": "Adventurer",
  "tier": "Adventurer",
  "guide": "Mango the monkey",
  "history": "A cheerful goblin has misplaced the keys to two candy vaults. His trade stall can help, if your team spends its gems carefully. Work together to bring back the best haul of keys.",
  "ending": "The candy vaults open for the village picnic. The goblin adds a sign: “Good ideas accepted here.”",
  "reasoningID": "goblin-market",
  "scenes": [
   {
    "id": "goblin-market",
    "title": "The Two-Key Treasure Stall",
    "story": "A cheerful goblin has misplaced the keys to two candy vaults. His trade stall can help, if your team spends its gems carefully. Work together to bring back the best haul of keys.",
    "after": "The first puzzle is solved. Your new clue leads to the candy-water measure.",
    "reward": 3,
    "puzzle": {
     "type": "reasoning",
     "roomID": "goblin-market"
    },
    "generation": {
     "adventure": 25,
     "index": 0,
     "guide": "Mango the monkey",
     "scene": {
      "id": "goblin-market",
      "title": "The Two-Key Treasure Stall",
      "story": "A cheerful goblin has misplaced the keys to two candy vaults. His trade stall can help, if your team spends its gems carefully. Work together to bring back the best haul of keys.",
      "after": "The first puzzle is solved. Your new clue leads to the candy-water measure.",
      "reward": 3,
      "puzzle": {
       "type": "reasoning",
       "roomID": "goblin-market"
      }
     }
    }
   },
   {
    "id": "goblin-market-followup-1",
    "title": "The candy-water measure",
    "story": "The goblin needs exactly four litres for a pretend candy fountain.",
    "after": "That challenge is complete. One more clue is waiting.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "jug",
     "prompt": "Measure exactly 4 litres in the big 5-litre jug using the small 3-litre jug. Fill, empty or pour with the buttons.",
     "solution": "Fill A, pour A to B, empty B, pour A to B, fill A, pour A to B",
     "hints": [
      "Create a useful leftover.",
      "Think about empty space as well as water."
     ]
    },
    "generation": {
     "adventure": 25,
     "index": 1,
     "guide": "Mango the monkey",
     "scene": {
      "id": "goblin-market-followup-1",
      "title": "The candy-water measure",
      "story": "The goblin needs exactly four litres for a pretend candy fountain.",
      "after": "That challenge is complete. One more clue is waiting.",
      "authored": true,
      "reward": 0,
      "puzzle": {
       "type": "jug",
       "prompt": "Measure exactly 4 litres in the big 5-litre jug using the small 3-litre jug. Fill, empty or pour with the buttons.",
       "solution": "Fill A, pour A to B, empty B, pour A to B, fill A, pour A to B",
       "hints": [
        "Create a useful leftover.",
        "Think about empty space as well as water."
       ]
      }
     }
    }
   },
   {
    "id": "goblin-market-followup-2",
    "title": "The clever price tag",
    "story": "Use every number card to repair the stall’s price tag.",
    "after": "The candy vaults open for the village picnic. The goblin adds a sign: “Good ideas accepted here.”",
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
    "generation": {
     "adventure": 25,
     "index": 2,
     "guide": "Mango the monkey",
     "scene": {
      "id": "goblin-market-followup-2",
      "title": "The clever price tag",
      "story": "Use every number card to repair the stall’s price tag.",
      "after": "The candy vaults open for the village picnic. The goblin adds a sign: “Good ideas accepted here.”",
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
      }
     }
    }
   }
  ]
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
    "generation": {
     "adventure": 6,
     "index": 0,
     "guide": "Mr Hops the rabbit",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 6,
     "index": 1,
     "guide": "Mr Hops the rabbit",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 6,
     "index": 2,
     "guide": "Mr Hops the rabbit",
     "scene": {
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
      "authored": true
     }
    }
   },
   {
    "id": "key",
    "title": "The key keeper",
    "story": "Fox says: “Owl has the key.” Owl says: “I do not have the key.” Rabbit says: “Fox is wrong.” Exactly one animal tells the truth.",
    "reward": 3,
    "puzzle": {
     "type": "logic",
     "prompt": "Who has the key? Only Owl, Fox, or Rabbit can have it.",
     "options": [
      "Owl",
      "Fox",
      "Rabbit"
     ],
     "answers": [
      "Owl"
     ],
     "hints": [
      "Try each animal as the key holder.",
      "If Owl has it, only Fox tells the truth."
     ],
     "solution": "Owl"
    },
    "after": "Owl shares the key. Fox bows: “Truth wins!”",
    "authored": true,
    "generation": {
     "adventure": 6,
     "index": 3,
     "guide": "Mr Hops the rabbit",
     "scene": {
      "id": "key",
      "title": "The key keeper",
      "story": "Fox says: “Owl has the key.” Owl says: “I do not have the key.” Rabbit says: “Fox is wrong.” Exactly one animal tells the truth.",
      "reward": 3,
      "puzzle": {
       "type": "logic",
       "prompt": "Who has the key? Only Owl, Fox, or Rabbit can have it.",
       "options": [
        "Owl",
        "Fox",
        "Rabbit"
       ],
       "answers": [
        "Owl"
       ],
       "hints": [
        "Try each animal as the key holder.",
        "If Owl has it, only Fox tells the truth."
       ],
       "solution": "Owl"
      },
      "after": "Owl shares the key. Fox bows: “Truth wins!”",
      "authored": true
     }
    }
   },
   {
    "id": "friendship",
    "title": "Tomorrow’s ticket",
    "story": "Oliver doesn’t want his favorite day to end.\n\nMr Hops pulls out an empty carnival ticket. “What if tomorrow is even sillier?”",
    "reward": 3,
    "puzzle": {
     "type": "physical",
     "prompt": "Make a new happy memory together.",
     "tasks": [
      "Act out a funny carnival character.",
      "Each person suggests something kind to do tomorrow. Solo: suggest two things."
     ],
     "hints": [
      "Stay seated if you prefer. Small hand movements count.",
      "Work together, or act both parts if you are playing alone."
     ],
     "solution": "Check each task when everyone has tried it."
    },
    "after": "Oliver has a wonderful new carnival day to look forward to.",
    "authored": true,
    "generation": {
     "adventure": 6,
     "index": 4,
     "guide": "Mr Hops the rabbit",
     "scene": {
      "id": "friendship",
      "title": "Tomorrow’s ticket",
      "story": "Oliver doesn’t want his favorite day to end.\n\nMr Hops pulls out an empty carnival ticket. “What if tomorrow is even sillier?”",
      "reward": 3,
      "puzzle": {
       "type": "physical",
       "prompt": "Make a new happy memory together.",
       "tasks": [
        "Act out a funny carnival character.",
        "Each person suggests something kind to do tomorrow. Solo: suggest two things."
       ],
       "hints": [
        "Stay seated if you prefer. Small hand movements count.",
        "Work together, or act both parts if you are playing alone."
       ],
       "solution": "Check each task when everyone has tried it."
      },
      "after": "Oliver has a wonderful new carnival day to look forward to.",
      "authored": true
     }
    }
   }
  ]
 },
 {
  "id": 26,
  "title": "Pickles’ Feather Shield",
  "subtitle": "Build a magical shield with a feather.",
  "icon": "⚖️",
  "color": "#477c9d",
  "rating": "Adventurer",
  "tier": "Adventurer",
  "guide": "Detective Whiskers",
  "history": "Professor Pickles has collected moon gems, sun gems, and a feather that keeps tickling his nose. Balance the shield scale so he can protect the academy’s new seedlings.",
  "ending": "The dragon shield opens like a gentle umbrella over the seedlings. Pickles sneezes a harmless shower of glitter.",
  "reasoningID": "dragon-scale",
  "scenes": [
   {
    "id": "dragon-scale",
    "title": "Pickles and the Feather Shield",
    "story": "Professor Pickles has collected moon gems, sun gems, and a feather that keeps tickling his nose. Balance the shield scale so he can protect the academy’s new seedlings.",
    "after": "The dragon shield opens like a gentle umbrella over the seedlings. Pickles sneezes a harmless shower of glitter.",
    "reward": 3,
    "puzzle": {
     "type": "reasoning",
     "roomID": "dragon-scale"
    },
    "generation": {
     "adventure": 26,
     "index": 0,
     "guide": "Detective Whiskers",
     "scene": {
      "id": "dragon-scale",
      "title": "Pickles and the Feather Shield",
      "story": "Professor Pickles has collected moon gems, sun gems, and a feather that keeps tickling his nose. Balance the shield scale so he can protect the academy’s new seedlings.",
      "after": "The dragon shield opens like a gentle umbrella over the seedlings. Pickles sneezes a harmless shower of glitter.",
      "reward": 3,
      "puzzle": {
       "type": "reasoning",
       "roomID": "dragon-scale"
      }
     }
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
    "generation": {
     "adventure": 7,
     "index": 0,
     "guide": "Detective Whiskers",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 7,
     "index": 1,
     "guide": "Detective Whiskers",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 7,
     "index": 2,
     "guide": "Detective Whiskers",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 7,
     "index": 3,
     "guide": "Detective Whiskers",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 7,
     "index": 4,
     "guide": "Detective Whiskers",
     "scene": {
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
      "authored": true
     }
    }
   },
   {
    "id": "pedestal",
    "title": "The curse breaker",
    "story": "Pedestal A says “Free everyone.” B says “Keep the curse.” C says “Try another day.”",
    "reward": 2,
    "puzzle": {
     "type": "choice",
     "prompt": "Where should the diamond go?",
     "options": [
      "A",
      "B",
      "C"
     ],
     "answers": [
      "A"
     ],
     "hints": [
      "Choose the promise to help everyone.",
      "A frees everyone."
     ],
     "solution": "A"
    },
    "after": "The guardian opens a magical hotel.",
    "authored": true,
    "generation": {
     "adventure": 7,
     "index": 5,
     "guide": "Detective Whiskers",
     "scene": {
      "id": "pedestal",
      "title": "The curse breaker",
      "story": "Pedestal A says “Free everyone.” B says “Keep the curse.” C says “Try another day.”",
      "reward": 2,
      "puzzle": {
       "type": "choice",
       "prompt": "Where should the diamond go?",
       "options": [
        "A",
        "B",
        "C"
       ],
       "answers": [
        "A"
       ],
       "hints": [
        "Choose the promise to help everyone.",
        "A frees everyone."
       ],
       "solution": "A"
      },
      "after": "The guardian opens a magical hotel.",
      "authored": true
     }
    }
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
    "generation": {
     "adventure": 7,
     "index": 6,
     "guide": "Detective Whiskers",
     "scene": {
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
      "authored": true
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
    "title": "The Midnight Animal Parade",
    "story": "Mr Hops has four performers and one very tangled parade plan. Each friend has a clue about where to stand. Help the parade begin with everyone in the right place.",
    "after": "The first puzzle is solved. Your new clue leads to the lantern crew.",
    "reward": 3,
    "puzzle": {
     "type": "reasoning",
     "roomID": "carnival-parade"
    },
    "generation": {
     "adventure": 27,
     "index": 0,
     "guide": "Professor Pickles",
     "scene": {
      "id": "carnival-parade",
      "title": "The Midnight Animal Parade",
      "story": "Mr Hops has four performers and one very tangled parade plan. Each friend has a clue about where to stand. Help the parade begin with everyone in the right place.",
      "after": "The first puzzle is solved. Your new clue leads to the lantern crew.",
      "reward": 3,
      "puzzle": {
       "type": "reasoning",
       "roomID": "carnival-parade"
      }
     }
    }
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
    "generation": {
     "adventure": 27,
     "index": 1,
     "guide": "Professor Pickles",
     "scene": {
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
      }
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
    "generation": {
     "adventure": 27,
     "index": 2,
     "guide": "Professor Pickles",
     "scene": {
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
      }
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
    "generation": {
     "adventure": 28,
     "index": 0,
     "guide": "Oliver the ghost",
     "scene": {
      "id": "color-cauldron",
      "title": "The Cauldron of Changing Runes",
      "story": "A potion recipe changes its runes with every spell. Pickles needs the final pattern before adding the marshmallow dust. Predict the changes in order, without mixing up the symbols.",
      "after": "The first puzzle is solved. Your new clue leads to the recipe’s signal lock.",
      "reward": 3,
      "puzzle": {
       "type": "reasoning",
       "roomID": "color-cauldron"
      }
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
    "generation": {
     "adventure": 28,
     "index": 1,
     "guide": "Oliver the ghost",
     "scene": {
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
      }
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
    "generation": {
     "adventure": 28,
     "index": 2,
     "guide": "Oliver the ghost",
     "scene": {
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
      }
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
    "generation": {
     "adventure": 8,
     "index": 0,
     "guide": "Professor Pickles",
     "scene": {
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
      "wand": true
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
    "generation": {
     "adventure": 8,
     "index": 1,
     "guide": "Professor Pickles",
     "scene": {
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
      "room": 1
     }
    }
   },
   {
    "id": "jug",
    "title": "The bubble laboratory",
    "story": "“I ordered pickle juice, not bubble juice!” says Pickles. Measure exactly 4 liters in the big jug.",
    "reward": 3,
    "puzzle": {
     "type": "jug",
     "prompt": "You have 5 L and 3 L jugs. Fill, empty, and pour until the 5 L jug holds exactly 4 L. No guessing marks on the jug.",
     "hints": [
      "Fill the big jug, then pour into the small one.",
      "Empty the small jug and pour the big jug’s remaining 2 L into it. Refill the big jug, then top up the small jug."
     ],
     "solution": "Fill A; pour A to B; empty B; pour A to B; fill A; pour A to B."
    },
    "after": "Four more students are safe. Learn Frozen Fortress and Bubble Breaker.",
    "authored": false,
    "students": 4,
    "ability": "Frost",
    "spells": [
     "Frozen Fortress",
     "Bubble Breaker"
    ],
    "generation": {
     "adventure": 8,
     "index": 2,
     "guide": "Professor Pickles",
     "scene": {
      "id": "jug",
      "title": "The bubble laboratory",
      "story": "“I ordered pickle juice, not bubble juice!” says Pickles. Measure exactly 4 liters in the big jug.",
      "reward": 3,
      "puzzle": {
       "type": "jug",
       "prompt": "You have 5 L and 3 L jugs. Fill, empty, and pour until the 5 L jug holds exactly 4 L. No guessing marks on the jug.",
       "hints": [
        "Fill the big jug, then pour into the small one.",
        "Empty the small jug and pour the big jug’s remaining 2 L into it. Refill the big jug, then top up the small jug."
       ],
       "solution": "Fill A; pour A to B; empty B; pour A to B; fill A; pour A to B."
      },
      "after": "Four more students are safe. Learn Frozen Fortress and Bubble Breaker.",
      "authored": false,
      "students": 4,
      "ability": "Frost",
      "spells": [
       "Frozen Fortress",
       "Bubble Breaker"
      ]
     }
    }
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
    "generation": {
     "adventure": 8,
     "index": 3,
     "guide": "Professor Pickles",
     "scene": {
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
      "room": 2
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
    "generation": {
     "adventure": 8,
     "index": 4,
     "guide": "Professor Pickles",
     "scene": {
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
      "room": 3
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
    "generation": {
     "adventure": 8,
     "index": 5,
     "guide": "Professor Pickles",
     "scene": {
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
      "room": 4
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
    "generation": {
     "adventure": 8,
     "index": 6,
     "guide": "Professor Pickles",
     "scene": {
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
      "continuation": true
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
    "generation": {
     "adventure": 8,
     "index": 7,
     "guide": "Professor Pickles",
     "scene": {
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
      "headmaster": true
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
    "generation": {
     "adventure": 8,
     "index": 8,
     "guide": "Professor Pickles",
     "scene": {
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
      "authored": true
     }
    }
   },
   {
    "id": "together",
    "title": "The runaway hat",
    "story": "Professor Pickles tries a graduation spell.\n\nHis hat grows legs, runs away and hides behind a magical wall!",
    "reward": 2,
    "puzzle": {
     "type": "physical",
     "prompt": "Celebrate your adventure.",
     "tasks": [
      "Each teammate shares one helpful thing someone did. Solo: name something you did well.",
      "Invent a friendly spell and say or act it together."
     ],
     "hints": [
      "Stay seated if you prefer. Small hand movements count.",
      "Work together, or act both parts if you are playing alone."
     ],
     "solution": "Check each task when everyone has tried it."
    },
    "after": "Pickles flies over the wall and finds his hat.\n\nIt has already put on two tiny shoes and enrolled itself in school.",
    "authored": true,
    "generation": {
     "adventure": 8,
     "index": 9,
     "guide": "Professor Pickles",
     "scene": {
      "id": "together",
      "title": "The runaway hat",
      "story": "Professor Pickles tries a graduation spell.\n\nHis hat grows legs, runs away and hides behind a magical wall!",
      "reward": 2,
      "puzzle": {
       "type": "physical",
       "prompt": "Celebrate your adventure.",
       "tasks": [
        "Each teammate shares one helpful thing someone did. Solo: name something you did well.",
        "Invent a friendly spell and say or act it together."
       ],
       "hints": [
        "Stay seated if you prefer. Small hand movements count.",
        "Work together, or act both parts if you are playing alone."
       ],
       "solution": "Check each task when everyone has tried it."
      },
      "after": "Pickles flies over the wall and finds his hat.\n\nIt has already put on two tiny shoes and enrolled itself in school.",
      "authored": true
     }
    }
   }
  ]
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
  "ending": "Every moon letter reaches its home. The homesick robot finds a drawing from a friend, and Nia gives your team a rocket-shaped stamp.",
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
    "generation": {
     "adventure": 9,
     "index": 0,
     "guide": "Nia the astronaut mouse",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 9,
     "index": 1,
     "guide": "Nia the astronaut mouse",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 9,
     "index": 2,
     "guide": "Nia the astronaut mouse",
     "scene": {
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
      "authored": true
     }
    }
   },
   {
    "id": "friend",
    "title": "A lonely little robot",
    "story": "The last parcel has no address. Inside is a note: “I miss my friends.” The robot looks down at its wheels.",
    "reward": 2,
    "puzzle": {
     "type": "choice",
     "prompt": "How can your team help?",
     "options": [
      "Invite the robot to deliver mail with you",
      "Leave without the robot"
     ],
     "answers": [
      "Invite the robot to deliver mail with you"
     ],
     "hints": [
      "A lonely friend needs company.",
      "Invite the robot along."
     ],
     "solution": "Invite the robot to deliver mail with you"
    },
    "after": "The robot helps you find the last address.",
    "authored": true,
    "generation": {
     "adventure": 9,
     "index": 3,
     "guide": "Nia the astronaut mouse",
     "scene": {
      "id": "friend",
      "title": "A lonely little robot",
      "story": "The last parcel has no address. Inside is a note: “I miss my friends.” The robot looks down at its wheels.",
      "reward": 2,
      "puzzle": {
       "type": "choice",
       "prompt": "How can your team help?",
       "options": [
        "Invite the robot to deliver mail with you",
        "Leave without the robot"
       ],
       "answers": [
        "Invite the robot to deliver mail with you"
       ],
       "hints": [
        "A lonely friend needs company.",
        "Invite the robot along."
       ],
       "solution": "Invite the robot to deliver mail with you"
      },
      "after": "The robot helps you find the last address.",
      "authored": true
     }
    }
   },
   {
    "id": "launch",
    "title": "A stamp of friendship",
    "story": "Nia invites you to design a stamp for the next moon mission.",
    "reward": 2,
    "puzzle": {
     "type": "physical",
     "prompt": "Make a celebration together. Small gestures, drawings, and solo pretend friends all count.",
     "tasks": [
      "Draw a space stamp or make a rocket shape with your hands.",
      "Pretend to deliver a letter to a teammate or imaginary friend.",
      "Say or draw a kind message for the homesick robot."
     ],
     "hints": [
      "Stay seated if you prefer. Small hand movements count.",
      "Work together, or act both parts if you are playing alone."
     ],
     "solution": "Check each task when everyone has tried it."
    },
    "after": "Your friendship stamp is ready for takeoff.",
    "authored": true,
    "generation": {
     "adventure": 9,
     "index": 4,
     "guide": "Nia the astronaut mouse",
     "scene": {
      "id": "launch",
      "title": "A stamp of friendship",
      "story": "Nia invites you to design a stamp for the next moon mission.",
      "reward": 2,
      "puzzle": {
       "type": "physical",
       "prompt": "Make a celebration together. Small gestures, drawings, and solo pretend friends all count.",
       "tasks": [
        "Draw a space stamp or make a rocket shape with your hands.",
        "Pretend to deliver a letter to a teammate or imaginary friend.",
        "Say or draw a kind message for the homesick robot."
       ],
       "hints": [
        "Stay seated if you prefer. Small hand movements count.",
        "Work together, or act both parts if you are playing alone."
       ],
       "solution": "Check each task when everyone has tried it."
      },
      "after": "Your friendship stamp is ready for takeoff.",
      "authored": true
     }
    }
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
    "generation": {
     "adventure": 30,
     "index": 0,
     "guide": "Detective Whiskers",
     "scene": {
      "id": "clock-portal",
      "title": "The Picnic Between the Minutes",
      "story": "The clockwork picnic portal is running early. Mr Hops knows exactly how far its hands must move. Set the clock so every visitor arrives together.",
      "after": "The portal opens at the right moment. Nobody misses the picnic, including a very punctual tortoise.",
      "reward": 3,
      "puzzle": {
       "type": "reasoning",
       "roomID": "clock-portal"
      }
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
    "generation": {
     "adventure": 10,
     "index": 0,
     "guide": "Flick the firefly",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 10,
     "index": 1,
     "guide": "Flick the firefly",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 10,
     "index": 2,
     "guide": "Flick the firefly",
     "scene": {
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
      "authored": true
     }
    }
   },
   {
    "id": "path",
    "title": "A snail at the crossroads",
    "story": "One path says “Fast, but leave slow friends behind.” The other says “Room for everyone.”",
    "reward": 2,
    "puzzle": {
     "type": "choice",
     "prompt": "Which path keeps the parade together?",
     "options": [
      "Room for everyone",
      "Leave slow friends behind"
     ],
     "answers": [
      "Room for everyone"
     ],
     "hints": [
      "The parade is a team.",
      "Choose room for everyone."
     ],
     "solution": "Room for everyone"
    },
    "after": "The snail shows you a shortcut under a mushroom.",
    "authored": true,
    "generation": {
     "adventure": 10,
     "index": 3,
     "guide": "Flick the firefly",
     "scene": {
      "id": "path",
      "title": "A snail at the crossroads",
      "story": "One path says “Fast, but leave slow friends behind.” The other says “Room for everyone.”",
      "reward": 2,
      "puzzle": {
       "type": "choice",
       "prompt": "Which path keeps the parade together?",
       "options": [
        "Room for everyone",
        "Leave slow friends behind"
       ],
       "answers": [
        "Room for everyone"
       ],
       "hints": [
        "The parade is a team.",
        "Choose room for everyone."
       ],
       "solution": "Room for everyone"
      },
      "after": "The snail shows you a shortcut under a mushroom.",
      "authored": true
     }
    }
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
    "generation": {
     "adventure": 10,
     "index": 4,
     "guide": "Flick the firefly",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 31,
     "index": 0,
     "guide": "Professor Pickles",
     "scene": {
      "id": "frost-fold",
      "title": "The Snowflake Letter",
      "story": "A frost sprite folds a sheet of magical paper and punches two holes. The unfolded pattern is the address on a letter to winter. Predict the whole pattern before opening the sheet.",
      "after": "The first puzzle is solved. Your new clue leads to the snow-mail trail.",
      "reward": 3,
      "puzzle": {
       "type": "reasoning",
       "roomID": "frost-fold"
      }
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
    "generation": {
     "adventure": 31,
     "index": 1,
     "guide": "Professor Pickles",
     "scene": {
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
      }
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
    "generation": {
     "adventure": 31,
     "index": 2,
     "guide": "Professor Pickles",
     "scene": {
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
      }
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
    "generation": {
     "adventure": 32,
     "index": 0,
     "guide": "Oliver the ghost",
     "scene": {
      "id": "ghost-swap",
      "title": "The Ghost’s Disappearing Seats",
      "story": "A playful ghost has shuffled the guests’ seats and forgotten where everyone began. Rewind the swaps to restore the seating plan before the puppet show starts.",
      "after": "The first puzzle is solved. Your new clue leads to the puppet-show props.",
      "reward": 3,
      "puzzle": {
       "type": "reasoning",
       "roomID": "ghost-swap"
      }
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
    "generation": {
     "adventure": 32,
     "index": 1,
     "guide": "Oliver the ghost",
     "scene": {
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
      }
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
    "generation": {
     "adventure": 32,
     "index": 2,
     "guide": "Oliver the ghost",
     "scene": {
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
      }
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
    "generation": {
     "adventure": 11,
     "index": 0,
     "guide": "Pip the penguin postmaster",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 11,
     "index": 1,
     "guide": "Pip the penguin postmaster",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 11,
     "index": 2,
     "guide": "Pip the penguin postmaster",
     "scene": {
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
      "authored": true
     }
    }
   },
   {
    "id": "sign",
    "title": "The friendly signpost",
    "story": "The seal pup needs to reach its family. A blue sign says “Seal family.” A red sign says “Empty shed.”",
    "reward": 2,
    "puzzle": {
     "type": "choice",
     "prompt": "Which sign should Pip follow?",
     "options": [
      "Blue sign",
      "Red sign"
     ],
     "answers": [
      "Blue sign"
     ],
     "hints": [
      "Read the destination on each sign.",
      "Blue points to the seal family."
     ],
     "solution": "Blue sign"
    },
    "after": "A happy seal family waves from the snowbank.",
    "authored": true,
    "generation": {
     "adventure": 11,
     "index": 3,
     "guide": "Pip the penguin postmaster",
     "scene": {
      "id": "sign",
      "title": "The friendly signpost",
      "story": "The seal pup needs to reach its family. A blue sign says “Seal family.” A red sign says “Empty shed.”",
      "reward": 2,
      "puzzle": {
       "type": "choice",
       "prompt": "Which sign should Pip follow?",
       "options": [
        "Blue sign",
        "Red sign"
       ],
       "answers": [
        "Blue sign"
       ],
       "hints": [
        "Read the destination on each sign.",
        "Blue points to the seal family."
       ],
       "solution": "Blue sign"
      },
      "after": "A happy seal family waves from the snowbank.",
      "authored": true
     }
    }
   },
   {
    "id": "welcome",
    "title": "A very cozy welcome",
    "story": "Give your rescue team a cozy, pretend café welcome.",
    "reward": 2,
    "puzzle": {
     "type": "physical",
     "prompt": "Make a celebration together. Small gestures, drawings, and solo pretend friends all count.",
     "tasks": [
      "Pretend to serve warm cocoa. No real hot drinks needed.",
      "Draw a welcome sign or wave to the seal family.",
      "Each explorer shares a kind welcome. Solo: try two."
     ],
     "hints": [
      "Stay seated if you prefer. Small hand movements count.",
      "Work together, or act both parts if you are playing alone."
     ],
     "solution": "Check each task when everyone has tried it."
    },
    "after": "Pip hangs your team badge over the café door.",
    "authored": true,
    "generation": {
     "adventure": 11,
     "index": 4,
     "guide": "Pip the penguin postmaster",
     "scene": {
      "id": "welcome",
      "title": "A very cozy welcome",
      "story": "Give your rescue team a cozy, pretend café welcome.",
      "reward": 2,
      "puzzle": {
       "type": "physical",
       "prompt": "Make a celebration together. Small gestures, drawings, and solo pretend friends all count.",
       "tasks": [
        "Pretend to serve warm cocoa. No real hot drinks needed.",
        "Draw a welcome sign or wave to the seal family.",
        "Each explorer shares a kind welcome. Solo: try two."
       ],
       "hints": [
        "Stay seated if you prefer. Small hand movements count.",
        "Work together, or act both parts if you are playing alone."
       ],
       "solution": "Check each task when everyone has tried it."
      },
      "after": "Pip hangs your team badge over the café door.",
      "authored": true
     }
    }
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
    "generation": {
     "adventure": 33,
     "index": 0,
     "guide": "Mango the monkey",
     "scene": {
      "id": "tower-network",
      "title": "The Lantern Tower Signal",
      "story": "Five lantern towers are ready to send a welcome signal. Connected towers must use different runes, and the city has only a small rune supply. Find a clever way to reuse it.",
      "after": "The first puzzle is solved. Your new clue leads to the airship cable.",
      "reward": 3,
      "puzzle": {
       "type": "reasoning",
       "roomID": "tower-network"
      }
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
    "generation": {
     "adventure": 33,
     "index": 1,
     "guide": "Mango the monkey",
     "scene": {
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
      }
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
    "generation": {
     "adventure": 33,
     "index": 2,
     "guide": "Mango the monkey",
     "scene": {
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
      }
     }
    }
   }
  ]
 },
 {
  "id": 12,
  "title": "The Missing Pirate Map",
  "subtitle": "Hunt for Captain Buttons’ missing treasure map.",
  "icon": "🏴‍☠️",
  "color": "#a36a35",
  "rating": "Adventurer",
  "guide": "Captain Buttons the otter",
  "history": "Find the missing kindness map and share the island treasure.",
  "ending": "The treasure is a chest of books, art supplies, and friendship badges. Captain Buttons opens an island library for everyone.",
  "scenes": [
   {
    "id": "supplies",
    "title": "The otter’s inventory",
    "story": "Captain Buttons has excellent manners and a terrible memory for supplies. Count the cargo before sailing.",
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
    "after": "The ship is supplied for the whole crew.",
    "authored": true,
    "generation": {
     "adventure": 12,
     "index": 0,
     "guide": "Captain Buttons the otter",
     "scene": {
      "id": "supplies",
      "title": "The otter’s inventory",
      "story": "Captain Buttons has excellent manners and a terrible memory for supplies. Count the cargo before sailing.",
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
      "after": "The ship is supplied for the whole crew.",
      "authored": true
     }
    }
   },
   {
    "id": "code",
    "title": "The shell lock",
    "story": "A shell-shaped lock has a note beside it. Keep every digit, including any zero.",
    "reward": 3,
    "puzzle": {
     "type": "code",
     "prompt": "Read the groups in order: 2 stars, 0 bats, 6 candles, 4 moons. Type the four digits.",
     "answer": "2064",
     "hints": [
      "Use one digit per group.",
      "Start 20, then 64."
     ],
     "solution": "2064"
    },
    "after": "The map chest opens with a polite click.",
    "authored": true,
    "generation": {
     "adventure": 12,
     "index": 1,
     "guide": "Captain Buttons the otter",
     "scene": {
      "id": "code",
      "title": "The shell lock",
      "story": "A shell-shaped lock has a note beside it. Keep every digit, including any zero.",
      "reward": 3,
      "puzzle": {
       "type": "code",
       "prompt": "Read the groups in order: 2 stars, 0 bats, 6 candles, 4 moons. Type the four digits.",
       "answer": "2064",
       "hints": [
        "Use one digit per group.",
        "Start 20, then 64."
       ],
       "solution": "2064"
      },
      "after": "The map chest opens with a polite click.",
      "authored": true
     }
    }
   },
   {
    "id": "trail",
    "title": "The island trail",
    "story": "The map points to a diamond-shaped library key. Guide the paw along the safe trail.",
    "reward": 3,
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
    "after": "The library key shines in Captain Buttons’ paw.",
    "authored": true,
    "generation": {
     "adventure": 12,
     "index": 2,
     "guide": "Captain Buttons the otter",
     "scene": {
      "id": "trail",
      "title": "The island trail",
      "story": "The map points to a diamond-shaped library key. Guide the paw along the safe trail.",
      "reward": 3,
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
      "after": "The library key shines in Captain Buttons’ paw.",
      "authored": true
     }
    }
   },
   {
    "id": "treasure",
    "title": "Who gets the treasure?",
    "story": "One chest label says “Only the captain.” Another says “Books and art for the whole island.”",
    "reward": 3,
    "puzzle": {
     "type": "choice",
     "prompt": "Which treasure matches your mission?",
     "options": [
      "Books and art for the whole island",
      "Only the captain"
     ],
     "answers": [
      "Books and art for the whole island"
     ],
     "hints": [
      "Your mission is to share.",
      "Choose the treasure for the whole island."
     ],
     "solution": "Books and art for the whole island"
    },
    "after": "The islanders bring shelves for their new library.",
    "authored": true,
    "generation": {
     "adventure": 12,
     "index": 3,
     "guide": "Captain Buttons the otter",
     "scene": {
      "id": "treasure",
      "title": "Who gets the treasure?",
      "story": "One chest label says “Only the captain.” Another says “Books and art for the whole island.”",
      "reward": 3,
      "puzzle": {
       "type": "choice",
       "prompt": "Which treasure matches your mission?",
       "options": [
        "Books and art for the whole island",
        "Only the captain"
       ],
       "answers": [
        "Books and art for the whole island"
       ],
       "hints": [
        "Your mission is to share.",
        "Choose the treasure for the whole island."
       ],
       "solution": "Books and art for the whole island"
      },
      "after": "The islanders bring shelves for their new library.",
      "authored": true
     }
    }
   },
   {
    "id": "crew",
    "title": "The kindness crew",
    "story": "Invent a friendly pirate greeting without any shouting or sword fighting.",
    "reward": 3,
    "puzzle": {
     "type": "physical",
     "prompt": "Make a celebration together. Small gestures, drawings, and solo pretend friends all count.",
     "tasks": [
      "Invent a friendly pirate greeting.",
      "Draw a tiny treasure map or trace one in the air.",
      "Choose one book or art supply to share with an imaginary island friend."
     ],
     "hints": [
      "Stay seated if you prefer. Small hand movements count.",
      "Work together, or act both parts if you are playing alone."
     ],
     "solution": "Check each task when everyone has tried it."
    },
    "after": "Captain Buttons names you honorary library pirates.",
    "authored": true,
    "generation": {
     "adventure": 12,
     "index": 4,
     "guide": "Captain Buttons the otter",
     "scene": {
      "id": "crew",
      "title": "The kindness crew",
      "story": "Invent a friendly pirate greeting without any shouting or sword fighting.",
      "reward": 3,
      "puzzle": {
       "type": "physical",
       "prompt": "Make a celebration together. Small gestures, drawings, and solo pretend friends all count.",
       "tasks": [
        "Invent a friendly pirate greeting.",
        "Draw a tiny treasure map or trace one in the air.",
        "Choose one book or art supply to share with an imaginary island friend."
       ],
       "hints": [
        "Stay seated if you prefer. Small hand movements count.",
        "Work together, or act both parts if you are playing alone."
       ],
       "solution": "Check each task when everyone has tried it."
      },
      "after": "Captain Buttons names you honorary library pirates.",
      "authored": true
     }
    }
   }
  ]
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
    "generation": {
     "adventure": 34,
     "index": 0,
     "guide": "Detective Whiskers",
     "scene": {
      "id": "stone-bridge",
      "title": "The Bridge of Matching Stones",
      "story": "Coral finds a river with numbered bridge stones on its bank. Build the longest matching crossing from 1 to 4 so as many stones as possible have a job.",
      "after": "The first puzzle is solved. Your new clue leads to the riverbank trail.",
      "reward": 3,
      "puzzle": {
       "type": "reasoning",
       "roomID": "stone-bridge"
      }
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
    "generation": {
     "adventure": 34,
     "index": 1,
     "guide": "Detective Whiskers",
     "scene": {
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
      }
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
    "generation": {
     "adventure": 34,
     "index": 2,
     "guide": "Detective Whiskers",
     "scene": {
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
      }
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
    "generation": {
     "adventure": 13,
     "index": 0,
     "guide": "Dot the tiny triceratops",
     "scene": {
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
      "authored": true
     }
    }
   },
   {
    "id": "nests",
    "title": "The nest inspector",
    "story": "Remember the nursery supplies so every nest stays comfy.",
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
    "after": "Every nest has its supplies.",
    "authored": true,
    "generation": {
     "adventure": 13,
     "index": 1,
     "guide": "Dot the tiny triceratops",
     "scene": {
      "id": "nests",
      "title": "The nest inspector",
      "story": "Remember the nursery supplies so every nest stays comfy.",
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
      "after": "Every nest has its supplies.",
      "authored": true
     }
    }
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
    "generation": {
     "adventure": 13,
     "index": 2,
     "guide": "Dot the tiny triceratops",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 13,
     "index": 3,
     "guide": "Dot the tiny triceratops",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 13,
     "index": 4,
     "guide": "Dot the tiny triceratops",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 14,
     "index": 0,
     "guide": "Chef Puff the cloud cat",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 14,
     "index": 1,
     "guide": "Chef Puff the cloud cat",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 14,
     "index": 2,
     "guide": "Chef Puff the cloud cat",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 14,
     "index": 3,
     "guide": "Chef Puff the cloud cat",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 14,
     "index": 4,
     "guide": "Chef Puff the cloud cat",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 37,
     "index": 0,
     "guide": "Mango the monkey",
     "scene": {
      "id": "creature-gates",
      "title": "The Four Gate Festival",
      "story": "Four friendly creatures have invitations to four magical gates. Each invitation has a different rule. Find a place for everyone without making anyone share a gate.",
      "after": "The first puzzle is solved. Your new clue leads to the gatekeeper’s compass.",
      "reward": 3,
      "puzzle": {
       "type": "reasoning",
       "roomID": "creature-gates"
      }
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
    "generation": {
     "adventure": 37,
     "index": 1,
     "guide": "Mango the monkey",
     "scene": {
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
      }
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
    "generation": {
     "adventure": 37,
     "index": 2,
     "guide": "Mango the monkey",
     "scene": {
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
      }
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
    "generation": {
     "adventure": 15,
     "index": 0,
     "guide": "Cogsworth the clockwork hedgehog",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 15,
     "index": 1,
     "guide": "Cogsworth the clockwork hedgehog",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 15,
     "index": 2,
     "guide": "Cogsworth the clockwork hedgehog",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 15,
     "index": 3,
     "guide": "Cogsworth the clockwork hedgehog",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 15,
     "index": 4,
     "guide": "Cogsworth the clockwork hedgehog",
     "scene": {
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
      "authored": true
     }
    }
   }
  ]
 },
 {
  "id": 38,
  "title": "The Dragon Egg Rescue",
  "subtitle": "Collect eggs for the dragon nursery.",
  "icon": "🥚",
  "color": "#477c9d",
  "rating": "Expert 🔥",
  "tier": "Expert",
  "guide": "Detective Whiskers",
  "history": "A dragon keeper needs warm moonstone eggs for a nursery. Trade sparks carefully to bring home as many eggs as you can. Different good trade plans may work.",
  "ending": "The nursery has its best possible bundle of eggs. Tiny dragon snores rise from the blankets while the keeper thanks your team.",
  "reasoningID": "dragon-trade",
  "scenes": [
   {
    "id": "dragon-trade",
    "title": "The Dragon Egg Rescue Shop",
    "story": "A dragon keeper needs warm moonstone eggs for a nursery. Trade sparks carefully to bring home as many eggs as you can. Different good trade plans may work.",
    "after": "The first puzzle is solved. Your new clue leads to the nursery’s water jug.",
    "reward": 3,
    "puzzle": {
     "type": "reasoning",
     "roomID": "dragon-trade"
    },
    "generation": {
     "adventure": 38,
     "index": 0,
     "guide": "Detective Whiskers",
     "scene": {
      "id": "dragon-trade",
      "title": "The Dragon Egg Rescue Shop",
      "story": "A dragon keeper needs warm moonstone eggs for a nursery. Trade sparks carefully to bring home as many eggs as you can. Different good trade plans may work.",
      "after": "The first puzzle is solved. Your new clue leads to the nursery’s water jug.",
      "reward": 3,
      "puzzle": {
       "type": "reasoning",
       "roomID": "dragon-trade"
      }
     }
    }
   },
   {
    "id": "dragon-trade-followup-1",
    "title": "The nursery’s water jug",
    "story": "Measure four litres of pretend warm water for the dragon nursery.",
    "after": "That challenge is complete. One more clue is waiting.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "jug",
     "prompt": "Measure exactly 4 litres in the big 5-litre jug using the small 3-litre jug. Fill, empty or pour with the buttons.",
     "solution": "Fill A, pour A to B, empty B, pour A to B, fill A, pour A to B",
     "hints": [
      "Create a useful leftover.",
      "Think about empty space as well as water."
     ]
    },
    "generation": {
     "adventure": 38,
     "index": 1,
     "guide": "Detective Whiskers",
     "scene": {
      "id": "dragon-trade-followup-1",
      "title": "The nursery’s water jug",
      "story": "Measure four litres of pretend warm water for the dragon nursery.",
      "after": "That challenge is complete. One more clue is waiting.",
      "authored": true,
      "reward": 0,
      "puzzle": {
       "type": "jug",
       "prompt": "Measure exactly 4 litres in the big 5-litre jug using the small 3-litre jug. Fill, empty or pour with the buttons.",
       "solution": "Fill A, pour A to B, empty B, pour A to B, fill A, pour A to B",
       "hints": [
        "Create a useful leftover.",
        "Think about empty space as well as water."
       ]
      }
     }
    }
   },
   {
    "id": "dragon-trade-followup-2",
    "title": "The nursery number lock",
    "story": "Use the three number cards once each to open the blanket cupboard.",
    "after": "The nursery has its best possible bundle of eggs. Tiny dragon snores rise from the blankets while the keeper thanks your team.",
    "authored": true,
    "reward": 0,
    "puzzle": {
     "type": "expression",
     "fixed": true,
     "prompt": "Use 2, 3, 4 once each to make 14. You may use +, −, ×, ÷ and brackets.",
     "operands": [
      2,
      3,
      4
     ],
     "target": 14,
     "solution": "3*4+2",
     "hints": [
      "Try different operation orders.",
      "Work backward from the target."
     ]
    },
    "generation": {
     "adventure": 38,
     "index": 2,
     "guide": "Detective Whiskers",
     "scene": {
      "id": "dragon-trade-followup-2",
      "title": "The nursery number lock",
      "story": "Use the three number cards once each to open the blanket cupboard.",
      "after": "The nursery has its best possible bundle of eggs. Tiny dragon snores rise from the blankets while the keeper thanks your team.",
      "authored": true,
      "reward": 0,
      "puzzle": {
       "type": "expression",
       "fixed": true,
       "prompt": "Use 2, 3, 4 once each to make 14. You may use +, −, ×, ÷ and brackets.",
       "operands": [
        2,
        3,
        4
       ],
       "target": 14,
       "solution": "3*4+2",
       "hints": [
        "Try different operation orders.",
        "Work backward from the target."
       ]
      }
     }
    }
   }
  ]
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
  "ending": "The Coral Express reaches every station. Pearl gives your team lifetime pretend tickets and an extra-long bubble whistle.",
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
    "generation": {
     "adventure": 16,
     "index": 0,
     "guide": "Conductor Pearl the seahorse",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 16,
     "index": 1,
     "guide": "Conductor Pearl the seahorse",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 16,
     "index": 2,
     "guide": "Conductor Pearl the seahorse",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 16,
     "index": 3,
     "guide": "Conductor Pearl the seahorse",
     "scene": {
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
      "authored": true
     }
    }
   },
   {
    "id": "welcome",
    "title": "The last station",
    "story": "Give the arriving passengers a kind station welcome.",
    "reward": 4,
    "puzzle": {
     "type": "physical",
     "prompt": "Make a celebration together. Small gestures, drawings, and solo pretend friends all count.",
     "tasks": [
      "Make a friendly pretend station announcement, spoken or written.",
      "Help an imaginary passenger carry a suitcase with a gesture or story.",
      "Wave every passenger home."
     ],
     "hints": [
      "Stay seated if you prefer. Small hand movements count.",
      "Work together, or act both parts if you are playing alone."
     ],
     "solution": "Check each task when everyone has tried it."
    },
    "after": "The last passenger is home before the seaweed soup cools.",
    "authored": true,
    "generation": {
     "adventure": 16,
     "index": 4,
     "guide": "Conductor Pearl the seahorse",
     "scene": {
      "id": "welcome",
      "title": "The last station",
      "story": "Give the arriving passengers a kind station welcome.",
      "reward": 4,
      "puzzle": {
       "type": "physical",
       "prompt": "Make a celebration together. Small gestures, drawings, and solo pretend friends all count.",
       "tasks": [
        "Make a friendly pretend station announcement, spoken or written.",
        "Help an imaginary passenger carry a suitcase with a gesture or story.",
        "Wave every passenger home."
       ],
       "hints": [
        "Stay seated if you prefer. Small hand movements count.",
        "Work together, or act both parts if you are playing alone."
       ],
       "solution": "Check each task when everyone has tried it."
      },
      "after": "The last passenger is home before the seaweed soup cools.",
      "authored": true
     }
    }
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
    "generation": {
     "adventure": 39,
     "index": 0,
     "guide": "Professor Pickles",
     "scene": {
      "id": "crystal-reactor",
      "title": "The Three-Crystal Lighthouse",
      "story": "The lighthouse needs exactly three crystals to shine with the right energy. Too little leaves the harbor dark; too much makes the keeper’s hat glow. Find a balanced set.",
      "after": "The first puzzle is solved. Your new clue leads to the lighthouse’s balance seal.",
      "reward": 3,
      "puzzle": {
       "type": "reasoning",
       "roomID": "crystal-reactor"
      }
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
    "generation": {
     "adventure": 39,
     "index": 1,
     "guide": "Professor Pickles",
     "scene": {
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
      }
     }
    }
   },
   {
    "id": "crystal-reactor-followup-2",
    "title": "The harbor signal code",
    "story": "Send the boat a three-digit signal that matches every clue.",
    "after": "The lighthouse shines at just the right strength. The keeper’s hat stays ordinary, which is exactly how the keeper likes it.",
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
    "generation": {
     "adventure": 39,
     "index": 2,
     "guide": "Professor Pickles",
     "scene": {
      "id": "crystal-reactor-followup-2",
      "title": "The harbor signal code",
      "story": "Send the boat a three-digit signal that matches every clue.",
      "after": "The lighthouse shines at just the right strength. The keeper’s hat stays ordinary, which is exactly how the keeper likes it.",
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
      }
     }
    }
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
    "generation": {
     "adventure": 40,
     "index": 0,
     "guide": "Oliver the ghost",
     "scene": {
      "id": "rune-security",
      "title": "The Singing Window",
      "story": "A magical window has forgotten some of its runes. Each row and column needs every rune once. Restore the missing panes so the window can finish its welcome song.",
      "after": "The first puzzle is solved. Your new clue leads to the garden’s music cards.",
      "reward": 3,
      "puzzle": {
       "type": "reasoning",
       "roomID": "rune-security"
      }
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
    "generation": {
     "adventure": 40,
     "index": 1,
     "guide": "Oliver the ghost",
     "scene": {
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
      }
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
    "generation": {
     "adventure": 40,
     "index": 2,
     "guide": "Oliver the ghost",
     "scene": {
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
      }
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
    "generation": {
     "adventure": 17,
     "index": 0,
     "guide": "Bookmark the sleepy owl",
     "scene": {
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
      "authored": true
     }
    }
   },
   {
    "id": "pages",
    "title": "The scattered dream pages",
    "story": "Remember the page symbols before they float away into the reading lamps.",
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
    "after": "The dream pages return in order.",
    "authored": true,
    "generation": {
     "adventure": 17,
     "index": 1,
     "guide": "Bookmark the sleepy owl",
     "scene": {
      "id": "pages",
      "title": "The scattered dream pages",
      "story": "Remember the page symbols before they float away into the reading lamps.",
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
      "after": "The dream pages return in order.",
      "authored": true
     }
    }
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
    "generation": {
     "adventure": 17,
     "index": 2,
     "guide": "Bookmark the sleepy owl",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 17,
     "index": 3,
     "guide": "Bookmark the sleepy owl",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 17,
     "index": 4,
     "guide": "Bookmark the sleepy owl",
     "scene": {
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
      "authored": true
     }
    }
   }
  ]
 },
 {
  "id": 41,
  "title": "The Mystery of Four Maps",
  "subtitle": "Only one treasure map is real.",
  "icon": "🗺️",
  "color": "#a0753c",
  "rating": "Expert 🔥",
  "tier": "Expert",
  "guide": "Mango the monkey",
  "history": "Mango has four maps, but only one is real. The other copies share a clue with it. Compare the marked places and discover which map can guide the island rescue team.",
  "ending": "The real map leads the rescue team home. Mango uses the other maps to make excellent paper hats.",
  "reasoningID": "map-forgery",
  "scenes": [
   {
    "id": "map-forgery",
    "title": "The Island of Almost-Right Maps",
    "story": "Mango has four maps, but only one is real. The other copies share a clue with it. Compare the marked places and discover which map can guide the island rescue team.",
    "after": "The real map leads the rescue team home. Mango uses the other maps to make excellent paper hats.",
    "reward": 3,
    "puzzle": {
     "type": "reasoning",
     "roomID": "map-forgery"
    },
    "generation": {
     "adventure": 41,
     "index": 0,
     "guide": "Mango the monkey",
     "scene": {
      "id": "map-forgery",
      "title": "The Island of Almost-Right Maps",
      "story": "Mango has four maps, but only one is real. The other copies share a clue with it. Compare the marked places and discover which map can guide the island rescue team.",
      "after": "The real map leads the rescue team home. Mango uses the other maps to make excellent paper hats.",
      "reward": 3,
      "puzzle": {
       "type": "reasoning",
       "roomID": "map-forgery"
      }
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
  "ending": "The lost star finds its constellation. Nova names a new pattern in the sky “The Helping Hands,” after your team.",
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
    "generation": {
     "adventure": 18,
     "index": 0,
     "guide": "Nova the astronomer fox",
     "scene": {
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
      "authored": true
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
    "generation": {
     "adventure": 18,
     "index": 1,
     "guide": "Nova the astronomer fox",
     "scene": {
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
      "authored": true
     }
    }
   },
   {
    "id": "code",
    "title": "The star chart lock",
    "story": "The chart room is sealed by a three-digit clue lock. Take your time; the stars are patient.",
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
    "after": "The chart reveals the lost star’s constellation.",
    "authored": true,
    "generation": {
     "adventure": 18,
     "index": 2,
     "guide": "Nova the astronomer fox",
     "scene": {
      "id": "code",
      "title": "The star chart lock",
      "story": "The chart room is sealed by a three-digit clue lock. Take your time; the stars are patient.",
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
      "after": "The chart reveals the lost star’s constellation.",
      "authored": true
     }
    }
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
    "generation": {
     "adventure": 18,
     "index": 3,
     "guide": "Nova the astronomer fox",
     "scene": {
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
      "authored": true
     }
    }
   },
   {
    "id": "signal",
    "title": "A light that says welcome",
    "story": "Invent a safe, pretend signal that tells the lost star it has friends.",
    "reward": 4,
    "puzzle": {
     "type": "physical",
     "prompt": "Make a celebration together. Small gestures, drawings, and solo pretend friends all count.",
     "tasks": [
      "Draw a constellation or make one with your hands.",
      "Invent a safe, pretend welcome signal. No real flashing lights needed.",
      "Each explorer names one team idea that helped. Solo: name two."
     ],
     "hints": [
      "Stay seated if you prefer. Small hand movements count.",
      "Work together, or act both parts if you are playing alone."
     ],
     "solution": "Check each task when everyone has tried it."
    },
    "after": "Your signal reaches the star’s constellation.",
    "authored": true,
    "generation": {
     "adventure": 18,
     "index": 4,
     "guide": "Nova the astronomer fox",
     "scene": {
      "id": "signal",
      "title": "A light that says welcome",
      "story": "Invent a safe, pretend signal that tells the lost star it has friends.",
      "reward": 4,
      "puzzle": {
       "type": "physical",
       "prompt": "Make a celebration together. Small gestures, drawings, and solo pretend friends all count.",
       "tasks": [
        "Draw a constellation or make one with your hands.",
        "Invent a safe, pretend welcome signal. No real flashing lights needed.",
        "Each explorer names one team idea that helped. Solo: name two."
       ],
       "hints": [
        "Stay seated if you prefer. Small hand movements count.",
        "Work together, or act both parts if you are playing alone."
       ],
       "solution": "Check each task when everyone has tried it."
      },
      "after": "Your signal reaches the star’s constellation.",
      "authored": true
     }
    }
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
    "generation": {
     "adventure": 42,
     "index": 0,
     "guide": "Detective Whiskers",
     "scene": {
      "id": "kingdom-split",
      "title": "The Lantern Garden Promise",
      "story": "Four families want matching gardens for the lantern festival. Each garden needs one lantern, and no square can be left out. Turn and flip the L shapes to make a fair plan.",
      "after": "The first puzzle is solved. Your new clue leads to the lantern welcome line.",
      "reward": 3,
      "puzzle": {
       "type": "reasoning",
       "roomID": "kingdom-split"
      }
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
    "generation": {
     "adventure": 42,
     "index": 1,
     "guide": "Detective Whiskers",
     "scene": {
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
      }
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
    "generation": {
     "adventure": 42,
     "index": 2,
     "guide": "Detective Whiskers",
     "scene": {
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
      }
     }
    }
   }
  ]
 }
];if(typeof module!=='undefined')module.exports=content;else root.AdventureDefinitions=content;})(typeof window!=='undefined'?window:globalThis);
