(function(root){'use strict';
const adventure={
  "id": 34,
  "version": 2,
  "title": "The Bridge That Walked Away",
  "subtitle": "Find a runaway bridge and its very unusual thief.",
  "icon": "🦀",
  "color": "#477c9d",
  "rating": "Adventurer",
  "guide": "Coral the octopus",
  "ending": "Everyone crosses the repaired bridge. The crab proudly walks away in his new umbrella hat. A moment later he returns wearing the mayor’s garden shed. Coral sighs. ‘We really need to teach him what a hat is.’ THE RUNAWAY BRIDGE IS HOME!",
  "scenes": [
    {
      "id": "stone-bridge",
      "title": "Bridges Don't Usually Have Legs",
      "story": "Coral arrives at the river just as the entire stone bridge stands up. It walks sideways into the sea. ‘That’s a very unusual bridge,’ Coral says. Several numbered stones have fallen off. Can you build a small crossing from them?",
      "after": "The little crossing holds. Coral discovers a trail of enormous crab footprints on the other side. ‘Bridges with crab feet. Now that is suspicious!’",
      "puzzle": {
        "type": "reasoning",
        "roomID": "stone-bridge"
      },
      "widgetCopy": {
        "startLabel": "Start",
        "endLabel": "Goal"
      },
      "hints": [
        "Match the left number of each new stone to the right number of the previous stone.",
        "Compare different routes to 4 before choosing the longest."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "stone-bridge-followup-1",
      "title": "Following the Giant Footprints",
      "story": "The footprints lead across a muddy construction site. Coral has exactly twelve stone units left to build a dry trail. Use all twelve, with no stones left over.",
      "after": "Coral reaches the sea. A giant crab is wearing the bridge as a hat. It keeps tipping over. ‘It’s fashionable!’ says the crab. ‘Just a little heavy.’",
      "puzzle": {
        "type": "score-path",
        "fixed": true,
        "width": 4,
        "height": 3,
        "budget": 12,
        "grid": [
          {
            "kind": "stone",
            "value": 0
          },
          {
            "kind": "stone",
            "value": 3
          },
          {
            "kind": "stone",
            "value": 5
          },
          {
            "kind": "stone",
            "value": 0
          },
          {
            "kind": "stone",
            "value": 0
          },
          {
            "kind": "stone",
            "value": 0
          },
          {
            "kind": "stone",
            "value": 2
          },
          {
            "kind": "stone",
            "value": 5
          },
          {
            "kind": "stone",
            "value": 5
          },
          {
            "kind": "stone",
            "value": 4
          },
          {
            "kind": "stone",
            "value": 5
          },
          {
            "kind": "stone",
            "value": 0
          }
        ],
        "prompt": "Move only right or down from Start to Finish. Each numbered square uses the shown stone units. Empty squares cost nothing. Spend all 12 stone units by Finish.",
        "activityHints": [
          "Try reaching the bottom row without spending too much too early.",
          "Compare possible route totals carefully so you hit exactly 12."
        ]
      },
      "hints": [
        "Try reaching the bottom row without spending too much too early.",
        "Compare possible route totals carefully so you hit exactly 12."
      ],
      "generator": {
        "fixed": true
      },
      "stateVersion": 2
    },
    {
      "id": "stone-bridge-followup-2",
      "title": "The Crab's Terrible Hat",
      "story": "The crab agrees to give the bridge back if Coral helps balance a smaller practice hat. One side has two hooks. The other has four. Each side must carry the same weight.",
      "after": "The hat stops tipping. ‘Perfect!’ says the crab. He takes the bridge off his head and puts it back. But two stone supports underneath have broken.",
      "puzzle": {
        "type": "equal-distribution",
        "fixed": true,
        "slotsBySide": [
          2,
          4
        ],
        "sideLabels": [
          "Left claw (2 hooks)",
          "Right side (4 hooks)"
        ],
        "itemNoun": "Stone",
        "instructionText": "Choose a stone, then tap a hook on either side of the hat.",
        "balanceAria": "Crab hat balance test. Place two stones on the left and four on the right.",
        "prompt": "Place two stones on the left and four on the right so both sides weigh the same.",
        "items": [
          {
            "id": "s1",
            "label": "Stone 1",
            "weight": 1,
            "icon": "🪨"
          },
          {
            "id": "s2",
            "label": "Stone 2",
            "weight": 2,
            "icon": "🪨"
          },
          {
            "id": "s3",
            "label": "Stone 3",
            "weight": 3,
            "icon": "🪨"
          },
          {
            "id": "s4",
            "label": "Stone 4",
            "weight": 4,
            "icon": "🪨"
          },
          {
            "id": "s6",
            "label": "Stone 6",
            "weight": 6,
            "icon": "🪨"
          },
          {
            "id": "s8",
            "label": "Stone 8",
            "weight": 8,
            "icon": "🪨"
          }
        ],
        "activityHints": [
          "Both sides together weigh 24 units.",
          "Find the two stones on the left claw that make half of 24."
        ]
      },
      "hints": [
        "Both sides together weigh 24 units.",
        "Find the two stones on the left claw that make half of 24."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "bridge-support",
      "title": "The Missing Bridge Supports",
      "story": "Coral finds the bridge builder’s block model. Photograph the supports from the right to identify their outline.",
      "after": "The last support clicks into place. The bridge stands steady again. Coral gives the crab a picnic umbrella to wear instead.",
      "puzzle": {
        "type": "reasoning",
        "roomID": "bridge-support"
      },
      "widgetCopy": {
        "planHeading": "Block model · numbers show block heights",
        "photoHeading": "Your picture from the right"
      },
      "hints": [
        "Look along the rows or columns from the named side.",
        "Only the tallest stack along each line determines the silhouette."
      ],
      "generator": {
        "fixed": true
      },
      "instruction": "Photograph the block model from the right. Tap every square where a block would appear.",
      "stateVersion": 2
    }
  ]
};
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
