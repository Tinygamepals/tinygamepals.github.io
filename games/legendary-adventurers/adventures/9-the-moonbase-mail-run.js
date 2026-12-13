(function(root){'use strict';
const adventure={
  "id": 9,
  "title": "The Moonbase Mail Run",
  "subtitle": "Deliver special letters on the moon.",
  "icon": "🚀",
  "color": "#426e9d",
  "rating": "Explorer",
  "guide": "Nia the astronaut mouse",
  "ending": "Every moon letter reaches its home. The robot opens its friend’s reply: “Found Nia’s moon boot! We’re using it as a flowerpot. The moon daisies love it.”\n\nNia looks down at her sock. “Could they post it back before lunch?”",
  "scenes": [
   {
    "id": "mailbags",
    "title": "A rocket full of letters",
    "story": "Nia floats past wearing one enormous moon boot. “The other boot is delivering itself!” Help sort the mail.",
    "puzzle": {
     "type": "number",
     "prompt": "There are 4 mailbags with 6 letters each. How many letters altogether?",
     "answer": 24,
     "dynamicMath": {
      "kind": "multiply",
      "noun": "letters",
      "container": "mailbags"
     }
    },
    "after": "The delivery rocket has room for every letter.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "9:0",
      "guide": "Nia the astronaut mouse",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "9:mailbags",
      "tier": "Explorer",
      "guide": "Nia the astronaut mouse"
     }
    }
   },
   {
    "id": "cargo",
    "title": "The cargo checklist",
    "story": "A robot wants to remember the cargo before the airlock closes. Study together, then hide the list.",
    "puzzle": {
     "type": "memory",
     "prompt": "Look at the objects. Say them together, then hide them and recall them in order. You can look again anytime.",
     "items": [
      "moon",
      "boot",
      "flag",
      "star"
     ],
     "answer": [
      "moon",
      "boot",
      "flag",
      "star"
     ],
     "memoryBank": [
      "moon",
      "boot",
      "flag",
      "star",
      "ship",
      "rock",
      "map",
      "dish",
      "bolt",
      "lamp",
      "rope",
      "ring"
     ]
    },
    "after": "The cargo is checked. The robot gives a cheerful beep.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "9:1",
      "guide": "Nia the astronaut mouse",
      "instructionSequence": true
     },
     "solo": {
      "namespace": "9:cargo",
      "kind": "number-recall",
      "story": "Nia’s cargo scanner flashes the crate numbers. Memorize their order before hiding the scanner display.",
      "level": {
       "count": 4,
       "min": 1,
       "max": 9,
       "single": 4,
       "double": 0
      }
     },
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "9:cargo",
      "tier": "Explorer",
      "guide": "Nia the astronaut mouse"
     }
    },
    "stateVersion": 2
   },
   {
    "id": "snacks",
    "title": "Snacks for the crew",
    "story": "Before launch, Nia and the crew must check the snack cargo weight on the moonbase scale.",
    "puzzle": {
     "type": "number",
     "fixed": true,
     "prompt": "An empty lunchbox weighs 2 units. The same lunchbox with 3 identical snack packs weighs 14 units. How many units does one snack pack weigh?",
     "visualCardsAria": "Cargo scale readings",
     "visualCards": [
      {
       "icon": "⚖️",
       "label": "Empty lunchbox",
       "value": "2 units",
       "detail": "📦 box only"
      },
      {
       "icon": "⚖️",
       "label": "Lunchbox + 3 packs",
       "value": "14 units",
       "detail": "📦 + 🥪🥪🥪"
      }
     ],
     "answer": 4,
     "activityHints": [
      "Remove the empty lunchbox’s weight before dividing.",
      "Subtract 2 from 14 to find the weight of three snack packs, then divide by 3."
     ]
    },
    "after": "Every snack pack is weighed and logged for the flight.",
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "friend",
    "title": "The Moonbeam Relay",
    "story": "The little robot has a letter for its friend, but the transmitter cannot reach the satellite directly. Nia finds two adjustable reflectors.\n\n“While we’re looking,” she says, “has anyone seen my other moon boot?”",
    "puzzle": {
     "type": "reflector-relay",
     "fixed": true,
     "prompt": "Turn the reflectors, then test the beam. Send the transmitter’s signal to the receiver.",
     "width": 5,
     "height": 5,
     "source": [
      0,
      3
     ],
     "direction": [
      1,
      0
     ],
     "receiver": [
      4,
      1
     ],
     "reflectors": [
      {
       "id": "lower",
       "position": [
        2,
        3
       ],
       "initial": "\\"
      },
      {
       "id": "upper",
       "position": [
        2,
        1
       ],
       "initial": "\\"
      }
     ],
     "activityHints": [
      "Think about where each diagonal sends a beam coming from the left.",
      "Follow the beam one straight section at a time.",
      "The first reflector needs to send the beam toward the other reflector."
     ]
    },
    "after": "The beam reaches the satellite. The robot slides its letter into the transmitter.\n\n“Ready for the next shared signal!”",
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "launch",
    "title": "Synchronize the Satellites",
    "story": "Both satellites sent a startup test together at beat 1. Now they must send the robot’s letter together on their next shared transmission.",
    "puzzle": {
     "type": "periodic-sync",
     "fixed": true,
     "prompt": "After their first simultaneous transmission, at which beat will the satellites next transmit together? Use Next beat to observe, then enter your prediction and check your answer.",
     "answerLabel": "Next shared beat",
     "afterBeat": 1,
     "signals": [
      {
       "id": "A",
       "label": "Satellite A",
       "icon": "🛰️",
       "color": "#3f8dab",
       "first": 1,
       "interval": 3
      },
      {
       "id": "B",
       "label": "Satellite B",
       "icon": "🛰️",
       "color": "#9970ba",
       "first": 1,
       "interval": 4
      }
     ],
     "activityHints": [
      "Start at each satellite’s first beat and make jumps of its interval.",
      "Look for a beat that appears in both patterns.",
      "Their opening transmission was just a test. You need the next shared beat after that."
     ]
    },
    "after": "The satellites send together. The robot’s letter reaches its friend!\n\nA reply arrives: “About Nia’s missing moon boot…”",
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
