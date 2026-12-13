(function(root){'use strict';
const adventure={
  "id": 42,
  "version": 2,
  "title": "The Garden That Grew Overnight",
  "subtitle": "Stop a gardening machine before it grows an entire forest.",
  "icon": "🏮",
  "color": "#477c9d",
  "rating": "Legendary 🔥🔥",
  "guide": "Detective Whiskers",
  "ending": "“At least somebody is ready for summer!” says Whiskers. The lantern festival begins.",
  "scenes": [
   {
    "id": "kingdom-split",
    "title": "The Garden That Grew Overnight",
    "story": "The lantern festival is about to begin when an enormous cucumber rolls across the entrance. Vines climb the houses, and a pumpkin has swallowed the mayor’s bicycle. Detective Whiskers discovers five families whose lantern gardens have become tangled together.",
    "after": "The five gardens glow, and the vines shrink just enough to reveal a noisy gardening machine. Its fuel compartment is empty. A squirrel beside it is selling moon seeds.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "kingdom-split"
    },
    "hints": [
     "Each straight four-square garden must include exactly one lantern.",
     "Corners and edge rows force several gardens before you place the rest."
    ],
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "kingdom-split-followup-1",
    "title": "The Moon Seed Shop",
    "story": "“The machine needs moon seeds,” says the squirrel. “But I only accept moon tokens!” Whiskers has 19 sparks and must buy as many seeds as possible.",
    "after": "The squirrel hands over the seeds. A giant vine snatches the bag and carries it across the garden. Whiskers must reach the machine before the vine drops the seeds into a hungry pumpkin.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "moon-seed-shop"
    },
    "widgetCopy": {
     "resourceNames": {
      "spark": "sparks",
      "moon": "moon tokens",
      "egg": "moon seeds"
     },
     "eggName": "moon seed"
    },
    "hints": [
     "Compare useful bundles of spark trades rather than trading greedily once.",
     "Leftover resources are fine; see how many moon tokens three 5-spark trades produce."
    ],
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "seed-rescue-route",
    "title": "The Hungry Pumpkin",
    "story": "The vine drops the bag of seeds beside the gardening machine, on the opposite side of a muddy garden. Whiskers has twenty stepping stones to build a path. A pumpkin opens its mouth every time he gets close.",
    "after": "Whiskers reaches the seeds just as the pumpkin snaps shut on its own leaf. He tips the seeds into the machine, opens its cover and finds the control panel has fallen apart.",
    "puzzle": {
     "type": "score-path",
     "fixed": true,
     "hideRunningSum": true,
     "width": 5,
     "height": 5,
     "budget": 20,
     "grid": [
      { "kind": "stone", "value": 0 },
      { "kind": "stone", "value": 3 },
      { "kind": "stone", "value": 6 },
      { "kind": "stone", "value": 2 },
      { "kind": "stone", "value": 4 },
      { "kind": "stone", "value": 2 },
      { "kind": "stone", "value": 5 },
      { "kind": "stone", "value": 1 },
      { "kind": "stone", "value": 4 },
      { "kind": "stone", "value": 3 },
      { "kind": "stone", "value": 4 },
      { "kind": "stone", "value": 1 },
      { "kind": "stone", "value": 5 },
      { "kind": "stone", "value": 2 },
      { "kind": "stone", "value": 6 },
      { "kind": "stone", "value": 2 },
      { "kind": "stone", "value": 4 },
      { "kind": "stone", "value": 3 },
      { "kind": "stone", "value": 6 },
      { "kind": "stone", "value": 1 },
      { "kind": "stone", "value": 5 },
      { "kind": "stone", "value": 2 },
      { "kind": "stone", "value": 4 },
      { "kind": "stone", "value": 3 },
      { "kind": "stone", "value": 0 }
     ],
     "prompt": "Move only right or down from Start to Finish. Each square you enter uses the shown stone units. Spend all 20 stone units by Finish.",
     "activityHints": [
      "Keep track of your total as you go, since you must spend all 20 stone units by Finish.",
      "Compare cheaper and steeper paths down the left side before turning right."
     ]
    },
    "hints": [
     "Keep track of your total as you go, since you must spend all 20 stone units by Finish.",
     "Compare cheaper and steeper paths down the left side before turning right."
    ],
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "kingdom-split-followup-2",
    "title": "The Gardening Machine",
    "story": "The broken control panel keeps flashing “GROW ONE FOREST” instead of “GROW ONE FLOWER!”",
    "after": "The machine finally stops growing enormous vegetables. The mayor pulls his bicycle out of a pumpkin. Whiskers presses the flower button and a sunflower wearing sunglasses pops out.",
    "puzzle": {
     "type": "tile-fit",
     "fixed": true,
     "width": 5,
     "height": 4,
     "pieces": [
      { "id": "A", "shape": [[0, 0], [1, 0], [2, 0], [2, 1]] },
      { "id": "B", "shape": [[0, 0], [0, 1], [0, 2], [0, 3]] },
      { "id": "C", "shape": [[0, 0], [0, 1], [0, 2], [1, 2]] },
      { "id": "D", "shape": [[1, 0], [2, 0], [0, 1], [1, 1]] },
      { "id": "E", "shape": [[0, 0], [0, 1], [1, 1], [1, 2]] }
     ],
     "prompt": "Choose a piece, then tap the panel squares it should cover. Fit all five pieces with no gaps or overlaps. You may turn pieces, but not flip them over."
    },
    "hints": [
     "Start with the straight four-square bar to narrow down how the remaining pieces fit.",
     "Remember pieces can rotate but cannot flip over; watch the two S/Z shapes carefully."
    ],
    "generator": {
     "fixed": true
    }
   }
  ]
};
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
