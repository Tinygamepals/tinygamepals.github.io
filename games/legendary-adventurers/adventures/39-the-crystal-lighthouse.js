(function(root){'use strict';
const adventure={
  "id": 39,
  "version": 2,
  "title": "The Lighthouse That Shone Backward",
  "subtitle": "Guide a lost supply ship through the fog.",
  "icon": "💎",
  "color": "#497c78",
  "rating": "Expert 🔥",
  "guide": "Professor Pickles",
  "ending": "The keeper finally takes off his sunglasses. The captain delivers a box labeled “EMERGENCY SUNGLASSES.” Pickles laughs.",
  "scenes": [
   {
    "id": "crystal-reactor",
    "title": "The Lighthouse That Shone Backward",
    "story": "Pickles finds a lighthouse shining straight into the keeper’s bedroom instead of out to sea. A supply ship is approaching through thick fog. The keeper is wearing sunglasses in bed. “Please fix the lighthouse!”",
    "after": "The reactor powers up. Pickles discovers that the directional control is reading a reflected signal card.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "crystal-reactor"
    },
    "hints": [
     "After choosing one crystal, think about how much energy the remaining two must add up to.",
     "Remember you must turn on exactly three different crystals."
    ],
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "crystal-reactor-followup-1",
    "title": "The Reflected Signal",
    "story": "The lighthouse reads its direction from a card reflected in a mirror. The original is clear, but the control needs its mirror image.",
    "after": "The directional control points out to sea again, but the beam is still too dim. The keeper has misplaced the lenses. A storage chart on the wall contains their location clue.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "lighthouse-mirror"
    },
    "hints": [
     "A mirror at the right edge swaps left and right within each row while keeping every row on the same level.",
     "Remember to copy empty squares cleanly too."
    ],
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "lighthouse-storage-chart",
    "title": "The Missing Lens Cabinet",
    "story": "The keeper remembers a route through the storage chart but not the letters it spells. Pickles follows the instructions to discover what is hidden behind the next cabinet door.",
    "after": "The clue leads Pickles to a cabinet with three transparent lenses. The supply ship’s horn sounds through the fog. There is just enough time to align them.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "lighthouse-storage-chart"
    },
    "hints": [
     "B is a column, and row 1 is at the top. Move from B1 without tapping B1 itself.",
     "After tapping a square’s letter, keep your place on the chart before following the next arrow."
    ],
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "crystal-reactor-followup-2",
    "title": "The Three Lighthouse Lenses",
    "story": "Three transparent lenses contain fragments of the lighthouse’s activation code. Pickles needs to align them before the ship reaches the rocks.",
    "after": "A bright beam cuts through the fog. The supply ship follows it safely into the harbor.",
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
 };
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
