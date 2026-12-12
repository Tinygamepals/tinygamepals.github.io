(function(root){'use strict';
const adventure={
  "id": 10,
  "title": "The Firefly Forest",
  "subtitle": "Follow the lights through the forest.",
  "icon": "🌳",
  "color": "#387d55",
  "rating": "Explorer",
  "guide": "Flick the firefly",
  "ending": "The parade reaches the hollow-tree village. Everyone shares a warm picnic, and Flick lights a tiny lantern just for your team.",
  "scenes": [
   {
    "id": "pattern",
    "title": "The flashing trail",
    "story": "Flick blinks in patterns because talking with a mouth full of pollen is difficult. Follow the next flash.",
    "puzzle": {
     "type": "number",
     "prompt": "What comes next? 3, 7, 11, 15, 19, __",
     "answer": 23,
     "dynamicMath": {
      "kind": "pattern",
      "noun": "lights",
      "container": "branches"
     }
    },
    "after": "The trail lights up between the ferns.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "10:0",
      "guide": "Flick the firefly",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "10:pattern",
      "tier": "Explorer",
      "guide": "Flick the firefly"
     }
    }
   },
   {
    "id": "seeds",
    "title": "The seed picnic",
    "story": "The beetles brought enough seeds, but their baskets are mixed up. Share the picnic fairly.",
    "puzzle": {
     "type": "number",
     "prompt": "Share 24 seeds equally among 6 baskets. How many seeds per group?",
     "answer": 4,
     "dynamicMath": {
      "kind": "divide",
      "noun": "seeds",
      "container": "baskets"
     }
    },
    "after": "Every little beetle gets a picnic basket.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "10:1",
      "guide": "Flick the firefly",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "10:seeds",
      "tier": "Explorer",
      "guide": "Flick the firefly"
     }
    }
   },
   {
    "id": "bridge",
    "title": "The leaf bridge",
    "story": "A sign says: “Moss, Oak, Fern, Pine.” Step on the leaf names in that order.",
    "puzzle": {
     "type": "sequence",
     "prompt": "Type or tap the leaf names in the sign’s order.",
     "answer": [
      "Moss",
      "Oak",
      "Fern",
      "Pine"
     ]
    },
    "after": "The leaf bridge unfolds without a wobble.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "10:2",
      "guide": "Flick the firefly",
      "instructionSequence": true
     },
     "solo": {},
     "variation": {
      "family": "variety",
      "kind": "dates",
      "namespace": "10:bridge",
      "tier": "Explorer",
      "level": 0
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "10:bridge",
      "tier": "Explorer",
      "guide": "Flick the firefly"
     }
    }
   },
   {
    "id": "path",
    "title": "The River Ferry",
    "story": "A fox, a rabbit and a basket of carrots wait beside the river. Flick pilots a very small ferry.\n\nThe fox keeps starting games of chase. The rabbit keeps unpacking the carrots.",
    "puzzle": {
     "type": "crossing",
     "fixed": true,
     "prompt": "Ferry everyone and the carrots across the river. Flick always operates the ferry and may cross alone.",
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
      "label": "Flick",
      "icon": "✨"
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
      "The ferry carries Flick and at most one other passenger or item.",
      "Do not leave Fox and Rabbit together without Flick.",
      "Do not leave Rabbit and the carrots together without Flick."
     ],
     "activityHints": [
      "Who needs supervision on both sides of the river?",
      "A return crossing can be useful even when nobody new comes along.",
      "You can bring a passenger back if it helps keep the banks peaceful."
     ]
    },
    "after": "The fox, rabbit and carrots reach the far bank. A sleepy snail points out a shortcut beneath a mushroom.\n\n“No racing on the ferry!” Flick calls after the fox.",
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "parade",
    "title": "The lantern parade",
    "story": "Invent a silent lantern signal for the next group of travelers.",
    "puzzle": {
     "type": "physical",
     "prompt": "Make a celebration together. Small gestures, drawings, and solo pretend friends all count.",
     "tasks": [
      "Invent a firefly signal with a finger, wave, or drawing.",
      "Lead a tiny seated or walking parade. Solo: use pretend friends.",
      "Invite the slowest parade member to lead the last step."
     ]
    },
    "after": "Your signal guides the whole parade home.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "10:4",
      "guide": "Flick the firefly",
      "instructionSequence": true
     },
     "solo": {
      "namespace": "10:parade",
      "kind": "poses",
      "pool": [
       "star",
       "heart",
       "mountain",
       "butterfly",
       "magician",
       "robot"
      ]
     },
     "variation": {
      "family": "variety",
      "kind": "letter",
      "letters": [
       "I",
       "L",
       "V"
      ],
      "onlyPoses": true,
      "namespace": "10:parade",
      "tier": "Explorer",
      "level": 0
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "10:parade",
      "tier": "Explorer",
      "guide": "Flick the firefly"
     }
    },
    "stateVersion": 2
   }
  ]
 };
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
