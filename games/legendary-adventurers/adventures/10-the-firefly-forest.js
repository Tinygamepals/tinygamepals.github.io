(function(root){'use strict';
const adventure={
  "id": 10,
  "version": 2,
  "title": "Who Stole the Moon?",
  "subtitle": "Follow the trail of the forest's missing moon lantern.",
  "icon": "✨",
  "color": "#387d55",
  "rating": "Adventurer",
  "guide": "Flick the firefly",
  "ending": "The moon lantern shines again. Flick proudly switches on his own tiny light. Immediately, twenty moths follow him home. ‘I’m a firefly! Not a bus!’ THE FOREST MYSTERY IS SOLVED!",
  "scenes": [
   {
    "id": "pattern",
    "title": "The Night That Got Too Dark",
    "story": "Every evening, the fireflies turn on their enormous moon lantern. Tonight it’s gone! Flick flies straight into a mushroom. ‘Definitely darker than usual.’ Four maps have fallen out of a suspicious bag. Three have invented landmarks.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "moon-maps"
    },
    "hints": [
     "Look for a landmark that appears on only one map.",
     "Eliminate the map that contains an invented landmark."
    ],
    "after": "The real map points toward the river. A trail of yellow dust glows across a patch of mushrooms. Flick lands on one and WHOOSH! Slides straight into a fern.",
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "seeds",
    "title": "The Runaway Mushroom",
    "story": "The mushrooms are slippery. Once Flick starts moving, he slides until a rock or the edge stops him. The yellow dust trail continues at the far corner.",
    "puzzle": {
     "type": "maze",
     "fixed": true,
     "movement": "slide",
     "objective": "fewest-slides",
     "prompt": "Slide until a rock or the edge stops you. Reach the trail in the fewest moves.",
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
       4,
       0
      ],
      [
       4,
       1
      ],
      [
       3,
       3
      ],
      [
       0,
       2
      ],
      [
       2,
       4
      ]
     ],
     "actor": "🐝",
     "actorName": "Flick",
     "goalIcon": "🌼",
     "boardAria": "Slippery mushroom clearing",
     "activityHints": [
      "The rock just below the middle row helps you stop before sliding again.",
      "Count only your entered slide directions, and compare routes to find the fewest moves."
     ]
    },
    "hints": [
     "The rock just below the middle row helps you stop before sliding again.",
     "Count only your entered slide directions, and compare routes to find the fewest moves."
    ],
    "after": "Flick slides off the last mushroom and lands on a tiny ferry. A fox, a rabbit and a basket of carrots are waiting. Across the river, something yellow is glowing.",
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "path",
    "title": "The River Ferry",
    "story": "Flick the firefly pilots the ferry. The fox keeps trying to chase the rabbit. The rabbit keeps trying to eat the carrots. ‘There is no time for an unplanned picnic!’ says Flick.",
    "puzzle": {
     "type": "crossing",
     "fixed": true,
     "prompt": "Help Flick ferry the fox, rabbit and carrots across the river. Select Flick for every trip. He can travel alone or take one passenger.",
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
      "id": "flick",
      "label": "Flick",
      "icon": "🐝"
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
      "Select Flick on every trip. He can carry at most one passenger or item.",
      "Do not leave Fox and Rabbit together without Flick.",
      "Do not leave Rabbit and the carrots together without Flick."
     ],
     "activityHints": [
      "Who needs supervision on both sides of the river?",
      "A return crossing can be useful even when nobody new comes along.",
      "You can bring a passenger back if it helps keep the banks peaceful."
     ]
    },
    "hints": [
     "Who needs supervision on both sides of the river?",
     "A return crossing can be useful even when nobody new comes along.",
     "You can bring a passenger back if it helps keep the banks peaceful."
    ],
    "after": "Everyone reaches the far bank safely. A sleepy snail points toward a hidden garden. ‘A giant moth flew past carrying something round and glowing,’ he says. ‘She was in quite a hurry. For a moth.’",
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "bridge",
    "title": "The Moth's Secret Garden",
    "story": "Five huge flowers guard the secret garden. Their vines form a loop. The garden gate opens only when connected flowers have different glowing colors.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "moth-garden"
    },
    "hints": [
     "Try alternating two colors around the loop and see why the last flower conflicts.",
     "Use a third color only when needed."
    ],
    "after": "The flowers glow. The gate opens. Behind it sits a giant moth holding the moon lantern. ‘My baby is afraid of the dark,’ she whispers. Flick notices a tiny spare light and three mirrors. ‘We can make a night-light!’",
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "parade",
    "title": "A Light for the Little Moth",
    "story": "Flick wants to send the spare light into the baby moth’s bedroom. Three mirrors can guide the beam around the garden.",
    "puzzle": {
     "type": "reflector-relay",
     "fixed": true,
     "prompt": "Turn the mirrors, then test the beam. Send the light into the baby’s bedroom.",
     "width": 5,
     "height": 5,
     "source": [
      0,
      1
     ],
     "direction": [
      1,
      0
     ],
     "receiver": [
      1,
      4
     ],
     "reflectors": [
      {
       "position": [
        3,
        1
       ],
       "initial": "/"
      },
      {
       "position": [
        3,
        3
       ],
       "initial": "\\"
      },
      {
       "position": [
        1,
        3
       ],
       "initial": "\\"
      }
     ],
     "sourceIcon": "✨ →",
     "receiverIcon": "🛏️",
     "sourceAria": "Spare light sends a beam to the right.",
     "receiverAria": "Baby moth’s bedroom",
     "missMessage": "The light missed the baby’s bedroom. Adjust the mirrors and test the beam again.",
     "activityHints": [
      "The first mirror must turn the light downward.",
      "Trace each straight section from the mirror toward the next corner."
     ]
    },
    "hints": [
     "The first mirror must turn the light downward.",
     "Trace each straight section from the mirror toward the next corner."
    ],
    "after": "The bedroom lights up. The baby moth yawns and falls asleep. The giant moth carries the moon lantern back to the forest.",
    "generator": {
     "fixed": true
    }
   }
  ]
 };
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
