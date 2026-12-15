(function(root){'use strict';
const adventure={
  "id": 17,
  "version": 2,
  "title": "The Library of Lost Dreams",
  "subtitle": "Put runaway dreams back into their own books.",
  "icon": "📚",
  "color": "#7661a0",
  "rating": "Expert 🔥",
  "guide": "Bookmark the sleepy owl",
  "storySequence": true,
  "ending": "Bookmark closes the last book. A knight in pajamas waves from the cover. “Finally, my own dream!” Bookmark falls asleep before anyone can answer.",
  "scenes": [
   {
    "id": "lock",
    "title": "The Upside-Down Book Lock",
    "story": "A sleepy owl named Bookmark explains that dreams have escaped their books and mixed up their endings. The first book has a strange lock that only makes sense when viewed upside down.",
    "puzzle": {
     "type": "code",
     "prompt": "Find the three-digit code. Use each digit only once. Zero can come first. Each clue tells you how many digits are in the right spot or the wrong spot. The other digits are not in the code.",
     "answer": "042",
     "clues": [
      { "guess": "682", "exact": 1, "misplaced": 0 },
      { "guess": "614", "exact": 0, "misplaced": 1 },
      { "guess": "206", "exact": 0, "misplaced": 2 },
      { "guess": "738", "exact": 0, "misplaced": 0 },
      { "guess": "780", "exact": 0, "misplaced": 1 }
     ]
    },
    "after": "The book opens, and eight numbered pages flutter into the air.",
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
      "level": 2
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "17:lock",
      "guide": "Bookmark the sleepy owl"
     }
    }
   },
   {
    "id": "pages",
    "title": "The Missing Dream Page",
    "story": "Bookmark the sleepy owl finds five magical dream pages. But one is about to disappear!",
    "puzzle": {
     "type": "memory",
     "prompt": "Remember the five page numbers. Can you find which one is missing?",
     "items": [
      "7",
      "24",
      "3",
      "18",
      "9"
     ],
     "answer": [
      "7",
      "24",
      "3",
      "18",
      "9"
     ],
     "missingQuestion": "Which page number is missing?"
    },
    "after": "The pages settle, but one book whispers that it has forgotten the word that opens it.",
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
      "story": "Bookmark the sleepy owl finds five magical dream pages. But one is about to disappear!",
      "level": {
       "count": 5,
       "min": 1,
       "max": 49,
       "single": 3,
       "double": 2
      },
      "recallMode": "missing-object",
      "activityHints": [
       "Remember the page numbers before hiding them.",
       "Compare the remaining numbers with the ones you remember."
      ],
      "recallRevision": "composition-v4",
      "prompt": "Remember the five page numbers. Can you find which one is missing?"
     },
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "17:pages",
      "guide": "Bookmark the sleepy owl"
     }
    },
    "stateVersion": 5
   },
   {
    "id": "key",
    "title": "The Whispering Book",
    "story": "A book whispers clues about a three-letter animal name. Bookmark suspects the animal has escaped into someone else’s dream.",
    "puzzle": {
     "type": "word-detective",
     "fixed": true,
     "answer": "owl",
     "clues": [
      { "guess": "bow", "exact": 0, "misplaced": 2 },
      { "guess": "old", "exact": 1, "misplaced": 1 },
      { "guess": "win", "exact": 0, "misplaced": 1 },
      { "guess": "sun", "exact": 0, "misplaced": 0 }
     ],
     "prompt": "Find the three-letter animal word. Each clue counts letters in the right spot and matching letters in a different spot. A letter is counted only once. Use every clue together."
    },
    "hints": [
     "A clue with zero matches crosses out every letter in that word.",
     "Use the misplaced-letter clues together to fix which letter starts the word."
    ],
    "after": "The book opens and a very confused dream owl flutters out holding a torn page.",
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "spell",
    "title": "The Torn Dream Page",
    "story": "The dream owl has found a description of another runaway dream character. Its page has been torn apart and mixed with scraps from other books.",
    "puzzle": {
     "type": "fragment-assembly",
     "noteArt": {
      "hidePencil": true,
      "layout": "four-line-riddle",
      "lines": [
       "I have hands but no fingers.",
       "I have a face but no eyes.",
       "I tell you when to wake up.",
       "Who am I?"
      ]
     },
     "pieces": [
      { "id": "p2", "col": 1, "row": 0, "label": "Scrap 1" },
      {
       "id": "d2",
       "col": 1,
       "row": 1,
       "noteArt": {
        "hidePencil": true,
        "layout": "four-line-riddle",
        "lines": [
         "I have two blades.",
         "I open and close.",
         "I cut through paper.",
         "Who am I?"
        ]
       },
       "label": "Scrap 2"
      },
      { "id": "p4", "col": 1, "row": 1, "label": "Scrap 3" },
      { "id": "p1", "col": 0, "row": 0, "label": "Scrap 4" },
      {
       "id": "d1",
       "col": 0,
       "row": 0,
       "noteArt": {
        "hidePencil": true,
        "layout": "four-line-riddle",
        "lines": [
         "I measure things.",
         "I have little marks.",
         "I draw straight lines.",
         "Who am I?"
        ]
       },
       "label": "Scrap 5"
      },
      { "id": "p3", "col": 0, "row": 1, "label": "Scrap 6" }
     ],
     "initialTurns": {
      "p1": 2,
      "p2": 1,
      "p3": 3,
      "p4": 2,
      "d1": 3,
      "d2": 1
     },
     "allowedTurns": [0, 1, 2, 3],
     "question": "Which object is the note describing?",
     "responseOptions": [
      { "id": "mirror", "label": "Mirror", "icon": "🪞" },
      { "id": "glove", "label": "Glove", "icon": "🧤" },
      { "id": "clock", "label": "Clock", "icon": "⏰" },
      { "id": "book", "label": "Book", "icon": "📖" }
     ],
     "answer": "clock",
     "prompt": "Choose and turn scraps, then fit four into the empty frame to rebuild the note. Solve its riddle too. Beware of extra scraps!",
     "columns": 2,
     "rows": 2,
     "noteAssembly": true,
     "solutionPieces": ["p1", "p2", "p3", "p4"]
    },
    "hints": [
     "Look at the torn borders and half-lines of writing. Turn and place scraps so every line meets cleanly.",
     "Two scraps belong to other notes. Both the rebuilt riddle page and your chosen answer must fit."
    ],
    "after": "A dream clock appears, ringing so loudly that four characters tumble out of the wrong books.",
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "ending",
    "title": "The Mixed-Up Dream Characters",
    "story": "Four dream characters were sitting in their own places until the mischievous clock made them swap seats. Bookmark has written down the swaps. Work backward to find where each started.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "dream-character-seats"
    },
    "hints": [
     "Work backward from the final seats, starting with the last swap (1 and 2).",
     "Check your starting arrangement by replaying every swap from first to fourth."
    ],
    "after": "Every character returns to the right book. The clock gives a tiny yawn.",
    "generator": {
     "fixed": true
    }
   }
  ]
};
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
