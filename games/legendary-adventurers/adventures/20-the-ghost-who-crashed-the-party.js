(function(root){'use strict';
const adventure={
  "id": 20,
  "version": 2,
  "storySequence": true,
  "title": "The Ghost Who Crashed the Party",
  "subtitle": "Find the missing invitations, then solve a mysterious party prank.",
  "icon": "👻",
  "color": "#75609d",
  "rating": "Adventurer",
  "guide": "Oliver the ghost",
  "ending": "POOF! Wisp disappears, but his enormous purple glitter scarf floats in the air. Nib stamps it: GUEST OF HONOUR’S SCARF.\n\nOliver laughs. “Next time, let’s make the washing-up disappear!” The scarf dances across the room all by itself. THE MIDNIGHT PARTY MYSTERY IS SOLVED!",
  "scenes": [
   {
    "id": "ghost-mirror",
    "title": "Nobody at the midnight party",
    "story": "Oliver has set out midnight cupcakes, but every chair is empty. “Even the cake is getting lonely!” His birthday invitations have slipped into the Mirror World. Help him find his friends before the candles melt.",
    "after": "The repaired mirror address glows: NIGHT SORTING ROOM. A cat-shaped mailbag darts through the passage. “That bag has my invitations!” Oliver cries. Follow it before it hides.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "ghost-mirror"
    },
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
     ]
    },
    "after": "Behind the cupboard sits Nib, a ghost no bigger than a stamp, hugging the invitations. “If everyone goes to a party, I’ll be alone.” Oliver sits beside him. “Then you’re coming too.”",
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
     "prompt": "Tap the guest envelopes in delivery order.",
     "answer": [
      "Bat",
      "Cat",
      "Owl",
      "Frog"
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
     "pilotDelivery": true,
     "presentation": "lineup",
     "factClues": [
      "Bat’s envelope goes first.",
      "Owl’s goes immediately after Cat’s.",
      "Frog’s cannot go next to Bat’s."
     ],
     "lineupItems": [
      {
       "id": "Bat",
       "label": "Bat",
       "icon": "🦇"
      },
      {
       "id": "Cat",
       "label": "Cat",
       "icon": "🐱"
      },
      {
       "id": "Owl",
       "label": "Owl",
       "icon": "🦉"
      },
      {
       "id": "Frog",
       "label": "Frog",
       "icon": "🐸"
      }
     ],
     "slotPrefix": "Tube ",
     "slotLabel": "Mail tube",
     "slotsAria": "Mail tubes in delivery order",
     "paletteAria": "Guest invitations",
     "options": [
      "Bat",
      "Cat",
      "Owl",
      "Frog"
     ]
    },
    "after": "Whoosh! The tubes send the invitations home. Bat brings candles, Cat brings confetti, Owl brings a cake, and Frog brings a ladder—“You never know.” Nib peeks out. “Will they know how to say hello to a little ghost?”",
    "generator": {
     "fixed": true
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
    "after": "Bat, Cat, Owl and Frog tumble into the party. Nib stamps his invitation: GUEST OF HONOUR. Everyone tries the birthday dance. Oliver’s ghost breath goes straight through the candles, so Nib blows them out with an envelope fan. The cake floats up, and Frog eats dessert from the ceiling!\n\nJust as everyone reaches for a cupcake, the doorbell rings. Nobody is there. Then the chairs start moving!",
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "party-crasher-clues",
    "title": "The Uninvited Guest",
    "story": "WHOOSH! Chairs slide across the room, presents disappear, and someone has taken tiny bites out of the birthday cake.\n\nOliver hears a quiet jingle. “Is someone else at our party?” Nib helps look for clues.",
    "after": "Wisp peeks out from behind the chairs. “I was trying to do a party trick!” His magic accidentally shuffled all the seats.\n\nJust then Fox arrives with a late birthday present. The other guests stand aside while the four animals help Wisp fix the chairs.",
    "puzzle": {
     "type": "inspection",
     "fixed": true,
     "displayMode": "single",
     "prompt": "Inspect the clues.",
     "objects": [
      {
       "id": "birthday-cake",
       "label": "Birthday cake",
       "icon": "🎂",
       "text": "Tiny bites and purple glitter."
      },
      {
       "id": "chair-seat",
       "label": "Chair seat",
       "icon": "🪑",
       "text": "Purple glitter and a tiny jingle bell."
      },
      {
       "id": "guest-list",
       "label": "Guest list",
       "icon": "📋",
       "text": "Bat, Cat, Owl, Frog and Nib."
      },
      {
       "id": "ghost-picture",
       "label": "Picture of three ghosts",
       "icon": "🖼️",
       "text": "Wisp wears a purple glitter scarf with a bell. Puff wears a purple glitter scarf with buttons. Boo wears a blue scarf with a bell.",
       "shortLabel": "Ghost picture"
      },
      {
       "id": "window",
       "label": "Window",
       "icon": "🪟",
       "text": "Closed, with the moon outside."
      },
      {
       "id": "plate",
       "label": "Plate",
       "icon": "🍽️",
       "text": "Ordinary cupcake crumbs."
      },
      {
       "id": "gift-tag",
       "label": "Gift tag",
       "icon": "🏷️",
       "text": "Blue ribbon."
      },
      {
       "id": "dance-card",
       "label": "Nib’s dance card",
       "icon": "💃",
       "text": "Lists the original welcome dances."
      }
     ],
     "fields": [
      {
       "id": "ghost",
       "kind": "choice",
       "label": "Which ghost should Oliver and Nib look for?",
       "options": [
        {
         "id": "wisp",
         "label": "Wisp",
         "icon": "👻"
        },
        {
         "id": "puff",
         "label": "Puff",
         "icon": "👻"
        },
        {
         "id": "boo",
         "label": "Boo",
         "icon": "👻"
        }
       ]
      }
     ],
     "answer": {
      "ghost": "wisp"
     },
     "hints": [
      "Look for objects or marks left behind in the room.",
      "Which ghost matches both the glitter and the bell?"
     ]
    },
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "ghost-swap",
    "title": "The Disappearing Seats",
    "story": "Wisp remembers every magical seat swap, but not where the guests originally sat. “Maybe I should have practiced with cushions instead.” He shows you the final arrangement and the three swaps.",
    "instruction": "Work backward to restore the original seating order.",
    "hints": [
     "Which swap happened last?",
     "Undo the swaps in reverse order.",
     "Repeating a swap between the same two seats reverses it."
    ],
    "after": "The chairs return to their places. Wisp pulls out a bag. “Here are the missing party props! I wanted to make them appear during the puppet show.”\n\nHe wasn't trying to steal the presents, but the props’ numbered tickets are now mixed up.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "ghost-swap"
    },
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "ghost-swap-followup-1",
    "title": "The Missing Party Props",
    "story": "Wisp wants to put the props back in order before the puppet show begins. Each prop has a numbered ticket, but the tickets will disappear when the magical curtain closes.",
    "after": "The props return to their places, revealing the missing cake plate. Wisp blushes. “I only tasted a tiny bit of the cake. Well… maybe three tiny bits.”\n\nEveryone laughs, and Oliver invites Wisp to perform one final chair trick.",
    "puzzle": {
     "type": "memory",
     "prompt": "Study the six ticket numbers in order. Hide them, then recall them in the same order.",
     "items": [
      "12",
      "24",
      "31",
      "38",
      "42",
      "47"
     ],
     "answer": [
      "12",
      "24",
      "31",
      "38",
      "42",
      "47"
     ]
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "20:6",
      "guide": "Oliver the ghost"
     },
     "solo": {
      "namespace": "20:ghost-swap-followup-1",
      "kind": "number-recall",
      "story": "Wisp wants to put the props back in order before the puppet show begins.\n\nEach prop has a numbered ticket.\n\nThe tickets will disappear when the magical curtain closes.",
      "level": {
       "count": 6,
       "min": 10,
       "max": 49
      }
     },
     "variation": null
    }
   },
   {
    "id": "ghost-swap-followup-2",
    "title": "One Last Chair Trick",
    "story": "“Watch carefully!” says Wisp. This time, he explains his trick before trying it. The guests sit in a row, and he prepares to swap two seats several times. Can you predict who will finish in the selected seat?",
    "after": "Wisp performs the trick perfectly! Everyone applauds. Then he bows and tries to make himself disappear.",
    "puzzle": {
     "type": "choice",
     "fixed": true,
     "prompt": "Swap seats 2 and 4 3 times. Who finishes in seat 2?",
     "options": [
      "Fox",
      "Owl",
      "Cat",
      "Bat"
     ],
     "answers": [
      "Fox"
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
     },
     "activityHints": [
      "What happens after one swap?",
      "What happens when you swap the same two seats again?"
     ],
     "compactChoices": true,
     "choiceCards": [
      {
       "value": "Bat",
       "label": "Bat",
       "icon": "🦇",
       "ariaLabel": "Seat 1: Bat"
      },
      {
       "value": "Cat",
       "label": "Cat",
       "icon": "🐱",
       "ariaLabel": "Seat 2: Cat"
      },
      {
       "value": "Owl",
       "label": "Owl",
       "icon": "🦉",
       "ariaLabel": "Seat 3: Owl"
      },
      {
       "value": "Fox",
       "label": "Fox",
       "icon": "🦊",
       "ariaLabel": "Seat 4: Fox"
      }
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "choice",
       "fixed": true,
       "prompt": "Swap seats 2 and 4 4 times. Who finishes in seat 4?",
       "options": [
        "Fox",
        "Owl",
        "Cat",
        "Bat"
       ],
       "answers": [
        "Fox"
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
        "times": 4,
        "seat": 3
       },
       "activityHints": [
        "What happens after one swap?",
        "What happens when you swap the same two seats again?"
       ],
       "compactChoices": true,
       "choiceCards": [
        {
         "value": "Bat",
         "label": "Bat",
         "icon": "🦇",
         "ariaLabel": "Seat 1: Bat"
        },
        {
         "value": "Cat",
         "label": "Cat",
         "icon": "🐱",
         "ariaLabel": "Seat 2: Cat"
        },
        {
         "value": "Owl",
         "label": "Owl",
         "icon": "🦉",
         "ariaLabel": "Seat 3: Owl"
        },
        {
         "value": "Fox",
         "label": "Fox",
         "icon": "🦊",
         "ariaLabel": "Seat 4: Fox"
        }
       ]
      },
      {
       "type": "choice",
       "fixed": true,
       "prompt": "Swap seats 1 and 3 5 times. Who finishes in seat 1?",
       "options": [
        "Fox",
        "Owl",
        "Cat",
        "Bat"
       ],
       "answers": [
        "Owl"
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
         0,
         2
        ],
        "times": 5,
        "seat": 0
       },
       "activityHints": [
        "What happens after one swap?",
        "What happens when you swap the same two seats again?"
       ],
       "compactChoices": true,
       "choiceCards": [
        {
         "value": "Bat",
         "label": "Bat",
         "icon": "🦇",
         "ariaLabel": "Seat 1: Bat"
        },
        {
         "value": "Cat",
         "label": "Cat",
         "icon": "🐱",
         "ariaLabel": "Seat 2: Cat"
        },
        {
         "value": "Owl",
         "label": "Owl",
         "icon": "🦉",
         "ariaLabel": "Seat 3: Owl"
        },
        {
         "value": "Fox",
         "label": "Fox",
         "icon": "🦊",
         "ariaLabel": "Seat 4: Fox"
        }
       ]
      },
      {
       "type": "choice",
       "fixed": true,
       "prompt": "Swap seats 1 and 3 6 times. Who finishes in seat 3?",
       "options": [
        "Fox",
        "Owl",
        "Cat",
        "Bat"
       ],
       "answers": [
        "Owl"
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
         0,
         2
        ],
        "times": 6,
        "seat": 2
       },
       "activityHints": [
        "What happens after one swap?",
        "What happens when you swap the same two seats again?"
       ],
       "compactChoices": true,
       "choiceCards": [
        {
         "value": "Bat",
         "label": "Bat",
         "icon": "🦇",
         "ariaLabel": "Seat 1: Bat"
        },
        {
         "value": "Cat",
         "label": "Cat",
         "icon": "🐱",
         "ariaLabel": "Seat 2: Cat"
        },
        {
         "value": "Owl",
         "label": "Owl",
         "icon": "🦉",
         "ariaLabel": "Seat 3: Owl"
        },
        {
         "value": "Fox",
         "label": "Fox",
         "icon": "🦊",
         "ariaLabel": "Seat 4: Fox"
        }
       ]
      },
      {
       "type": "choice",
       "fixed": true,
       "prompt": "Swap seats 1 and 4 7 times. Who finishes in seat 4?",
       "options": [
        "Fox",
        "Owl",
        "Cat",
        "Bat"
       ],
       "answers": [
        "Bat"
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
         0,
         3
        ],
        "times": 7,
        "seat": 3
       },
       "activityHints": [
        "What happens after one swap?",
        "What happens when you swap the same two seats again?"
       ],
       "compactChoices": true,
       "choiceCards": [
        {
         "value": "Bat",
         "label": "Bat",
         "icon": "🦇",
         "ariaLabel": "Seat 1: Bat"
        },
        {
         "value": "Cat",
         "label": "Cat",
         "icon": "🐱",
         "ariaLabel": "Seat 2: Cat"
        },
        {
         "value": "Owl",
         "label": "Owl",
         "icon": "🦉",
         "ariaLabel": "Seat 3: Owl"
        },
        {
         "value": "Fox",
         "label": "Fox",
         "icon": "🦊",
         "ariaLabel": "Seat 4: Fox"
        }
       ]
      },
      {
       "type": "choice",
       "fixed": true,
       "prompt": "Swap seats 2 and 3 8 times. Who finishes in seat 2?",
       "options": [
        "Fox",
        "Owl",
        "Cat",
        "Bat"
       ],
       "answers": [
        "Cat"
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
         2
        ],
        "times": 8,
        "seat": 1
       },
       "activityHints": [
        "What happens after one swap?",
        "What happens when you swap the same two seats again?"
       ],
       "compactChoices": true,
       "choiceCards": [
        {
         "value": "Bat",
         "label": "Bat",
         "icon": "🦇",
         "ariaLabel": "Seat 1: Bat"
        },
        {
         "value": "Cat",
         "label": "Cat",
         "icon": "🐱",
         "ariaLabel": "Seat 2: Cat"
        },
        {
         "value": "Owl",
         "label": "Owl",
         "icon": "🦉",
         "ariaLabel": "Seat 3: Owl"
        },
        {
         "value": "Fox",
         "label": "Fox",
         "icon": "🦊",
         "ariaLabel": "Seat 4: Fox"
        }
       ]
      }
     ]
    }
   }
  ]
 };
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
