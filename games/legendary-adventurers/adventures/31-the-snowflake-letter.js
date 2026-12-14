(function(root){'use strict';
const adventure={
  "id": 31,
  "version": 2,
  "title": "Oops! Too Much Snow!",
  "subtitle": "Stop a magical snow delivery before it buries the town.",
  "icon": "❄️",
  "color": "#497c78",
  "rating": "Explorer",
  "guide": "Professor Pickles",
  "ending": "The snow stops. All the snowmen are melting. Pickles opens a cupboard and finds one final snowman happily eating his cereal. A letter arrives from Winter: ‘Sorry about the snow. Here is your replacement order.’ A truck pulls up carrying fifty enormous ice creams. Pickles grins. ‘Don’t cancel that one.’ THE SNOW EMERGENCY IS OVER!",
  "scenes": [
   {
    "id": "frost-fold",
    "title": "Snowflakes for Breakfast",
    "story": "Professor Pickles wakes up to find a snowman in his kitchen. Another snowman is in his bathtub. A third is wearing his pajamas! He asked Winter for a few snowflakes, but thousands have arrived. The folded delivery receipt contains the address of the Snow Factory.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "frost-fold"
    },
    "hints": [
     "The punch goes through both halves of the folded paper.",
     "Mirror the hole across the single fold line, keeping the same row."
    ],
    "after": "The unfolded receipt reveals the snowy postal route. Pickles heads for the post office. His map is frozen onto a window, upside down!",
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "frost-fold-followup-1",
    "title": "The Frozen Postal Map",
    "story": "The postman has frozen his map against the window. Pickles can still read the little grid, and the delivery receipt gives a route across it. The three letters along the route spell Winter’s office.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "frozen-postal-map"
    },
    "hints": [
     "B is a column, and row 1 is at the top.",
     "After recording a letter, keep your place before moving again."
    ],
    "after": "H-A-T! Winter’s postal office is inside an enormous woolly hat. The postman points to a little station. ‘The next shipment leaves soon. Take two trains to the factory!’",
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "frost-fold-followup-2",
    "title": "The Last Snow Express",
    "story": "Pickles reaches the station at 9:00 AM. He must reach the Snow Factory by 9:55 AM. He needs at least five minutes to change trains at Snow Junction.",
    "puzzle": {
     "type": "timetable",
     "fixed": true,
     "readyAt": 540,
     "deadline": 595,
     "minTransfer": 5,
     "deadlineInclusive": true,
     "prompt": "Pickles arrives at Town Station at 9:00 AM and needs at least 5 minutes at Snow Junction. Choose one train for each leg to reach the Snow Factory by 9:55 AM.",
     "factClues": [
      "Ready to board at Town Station: 9:00 AM.",
      "Minimum transfer time at Snow Junction: 5 minutes.",
      "Must reach the Snow Factory by 9:55 AM."
     ],
     "legs": [
      {
       "label": "Leg 1 · Town Station → Snow Junction",
       "columns": [
        {
         "key": "label",
         "label": "Train"
        },
        {
         "key": "departure",
         "label": "Departs"
        },
        {
         "key": "arrival",
         "label": "Arrives"
        }
       ],
       "rows": [
        {
         "id": "A",
         "label": "Train A",
         "departure": 540,
         "arrival": 560
        },
        {
         "id": "B",
         "label": "Train B",
         "departure": 545,
         "arrival": 570
        },
        {
         "id": "C",
         "label": "Train C",
         "departure": 535,
         "arrival": 555
        }
       ]
      },
      {
       "label": "Leg 2 · Snow Junction → Snow Factory",
       "columns": [
        {
         "key": "label",
         "label": "Train"
        },
        {
         "key": "departure",
         "label": "Departs"
        },
        {
         "key": "arrival",
         "label": "Arrives"
        }
       ],
       "rows": [
        {
         "id": "D",
         "label": "Train D",
         "departure": 563,
         "arrival": 585
        },
        {
         "id": "E",
         "label": "Train E",
         "departure": 568,
         "arrival": 592
        },
        {
         "id": "F",
         "label": "Train F",
         "departure": 577,
         "arrival": 600
        }
       ]
      }
     ],
     "activityHints": [
      "Discard trains that have already left before 9:00 AM.",
      "After arriving at Snow Junction, add five minutes before looking for a second train."
     ]
    },
    "hints": [
     "Discard trains that have already left before 9:00 AM.",
     "After arriving at Snow Junction, add five minutes before looking for a second train."
    ],
    "after": "The train carries Pickles straight into the chimney of the Snow Factory. Snowmen are being packed into enormous boxes. ‘STOP!’ he cries. The worker holds up a broken cancellation stamp.",
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "snow-cancel-stamp",
    "title": "The Broken Cancellation Stamp",
    "story": "The factory’s cancellation code is split across two transparent stamp sheets. Rotate both sheets and put them together to read the code.",
    "puzzle": {
     "type": "transparent-overlay",
     "fixed": true,
     "prompt": "Rotate each transparent stamp sheet and place both into the frame so their marks combine cleanly. Then enter the two-digit cancellation code.",
     "frameLabel": "Stamp frame",
     "answerMode": "numeric",
     "answerLabel": "Cancellation code",
     "allowedTurns": [
      0,
      1,
      2,
      3
     ],
     "initialTurns": {
      "A": 1,
      "B": 3
     },
     "colors": {
      "#": "#17426b"
     },
     "targetRows": [
      "...............",
      "...............",
      "...............",
      "...............",
      "...###...###...",
      "...#.......#...",
      "...###...###...",
      "...#.#...#.....",
      "...###...###...",
      "...............",
      "...............",
      "...............",
      "...............",
      "...............",
      "..............."
     ],
     "pieces": [
      {
       "id": "A",
       "label": "Sheet A",
       "pixels": [
        "...............",
        "...............",
        "...............",
        "...............",
        "....#.....#....",
        "...#.......#...",
        "....#.....#....",
        "...#.#...#.....",
        "....#.....#....",
        "...............",
        "...............",
        "...............",
        "...............",
        "...............",
        "..............."
       ]
      },
      {
       "id": "B",
       "label": "Sheet B",
       "pixels": [
        "...............",
        "...............",
        "...............",
        "...............",
        "...#.#...#.#...",
        "...............",
        "...#.#...#.#...",
        "...............",
        "...#.#...#.#...",
        "...............",
        "...............",
        "...............",
        "...............",
        "...............",
        "..............."
       ]
      }
     ],
     "answer": "62",
     "activityHints": [
      "Align the marks until they join into straight strokes.",
      "Read the two digits from left to right."
     ]
    },
    "hints": [
     "Align the marks until they join into straight strokes.",
     "Read the two digits from left to right."
    ],
    "after": "STAMP! The order is canceled. The factory shuts off its snow cannon. Pickles hurries home.",
    "generator": {
     "fixed": true
    }
   }
  ]
 };
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
