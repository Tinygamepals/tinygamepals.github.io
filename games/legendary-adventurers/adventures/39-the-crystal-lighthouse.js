(function(root){'use strict';
const adventure={
  "id": 39,
  "title": "The Crystal Lighthouse",
  "subtitle": "Light the harbor with three magical crystals.",
  "icon": "💎",
  "color": "#497c78",
  "rating": "Expert 🔥",
  "guide": "Professor Pickles",
  "ending": "The lighthouse shines at just the right strength. The keeper’s hat stays ordinary, which is exactly how the keeper likes it.",
  "scenes": [
   {
    "id": "crystal-reactor",
    "title": "The Three-Crystal Lighthouse",
    "story": "The lighthouse needs exactly three crystals to shine with the right energy. Too little leaves the harbor dark; too much makes the keeper’s hat glow. Find a balanced set.",
    "after": "The first puzzle is solved. Your new clue leads to the lighthouse’s balance seal.",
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
