(function(root){'use strict';
const adventure={
  "id": 17,
  "title": "The Library of Lost Dreams",
  "subtitle": "Find the stories that forgot their endings.",
  "icon": "📚",
  "color": "#7661a0",
  "rating": "Expert 🔥",
  "guide": "Bookmark the sleepy owl",
  "ending": "Every dream finds a kind ending. Bookmark falls asleep on the correct page, which is a tremendous improvement over the soup bowl.",
  "scenes": [
   {
    "id": "lock",
    "title": "The whispering book lock",
    "story": "A dream book has locked itself with a three-digit riddle. Every clue gives exact matching counts.",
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
     ]
    },
    "after": "The dream book opens one page.",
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
      "story": "Eight dream pages float into two rows of four. Remember each page’s number so every dream can return to its own place.",
      "level": {
       "count": 8,
       "min": 10,
       "max": 49,
       "single": 3,
       "double": 5
      },
      "recallMode": "positions",
      "activityHints": [
       "Give each page position a little landmark in your mind.",
       "Remember which numbers belong on the top row and which belong on the bottom row."
      ],
      "recallRevision": "composition-v3"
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
    "stateVersion": 4
   },
   {
    "id": "key",
    "title": "The ending room",
    "story": "Three characters guard the key to the ending room. Ash says “Birch has the key.” Birch says “I do not have the key.” Cedar says “Ash does not have the key.” Exactly one tells the truth.",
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
     ]
    },
    "after": "A friendly character unlocks the ending room.",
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
    "puzzle": {
     "type": "expression",
     "prompt": "Use 3, 2, 4 once each to make 24.",
     "operands": [
      3,
      2,
      4
     ],
     "target": 24,
     "solution": "3*2*4"
    },
    "after": "The loose pages become a complete book.",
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
    "puzzle": {
     "type": "physical",
     "prompt": "Make a celebration together. Small gestures, drawings, and solo pretend friends all count.",
     "tasks": [
      "Invent a hopeful ending for a lost dream character.",
      "Let every explorer add an idea. Solo: give two characters a voice.",
      "Give your new story a title and celebrate together."
     ]
    },
    "after": "Bookmark adds your team to the library’s dedication page.",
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
};
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
