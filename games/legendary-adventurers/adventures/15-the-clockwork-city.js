(function(root){'use strict';
const adventure={
  "id": 15,
  "version": 2,
  "title": "The City That Ran Backward",
  "subtitle": "Fix a city where everything runs in reverse!",
  "icon": "⚙️",
  "color": "#657d85",
  "rating": "Explorer",
  "guide": "Cogsworth the clockwork hedgehog",
  "ending": "The fountains flow normally. Robots deliver packages. Festival balloons float upward. Cogsworth puts a fresh slice of bread into the toaster. POP! An enormous wedding cake flies out. The mouse quietly slides a sign over the control panel: DO NOT TOUCH. ESPECIALLY IF HUNGRY. THE CITY IS SAVED!",
  "scenes": [
   {
    "id": "parts",
    "title": "The Backward Breakfast",
    "story": "A slice of toast flies off a plate and disappears into a toaster. Cogsworth rushes past you backward. ‘Goodbye! I mean, hello!’ Delivery robots are returning packages to factories, fountains are sucking water upward, and the festival balloons are diving into their boxes. One repair robot still works. It can only turn left!",
    "puzzle": {
     "type": "reasoning",
     "roomID": "backward-robot"
    },
    "widgetCopy": {
     "robotInstruction": "Guide the robot to collect the wrench, then reach the control panel. Use Forward and Turn left. Find a shortest program.",
     "waypointIcon": "🔧",
     "robotGoalIcon": "⚑"
    },
    "hints": [
     "Collect the wrench before arriving at the control panel.",
     "Three left turns can turn the robot right."
    ],
    "after": "CLICK! The panel opens. A giant lever is stuck in REVERSE. Cogsworth climbs onto it, but it does not move. He puts his screwdriver hat on it too. ‘Perhaps I should have eaten a bigger breakfast.’",
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "lock",
    "title": "The Enormous Lever",
    "story": "A heavy treasure chest is on the left side of the lever. A little duck is on the right. The left side is too low. Cogsworth cries, ‘Oh, ducky! You’re going to need some help!’",
    "puzzle": {
      "type": "choice",
      "fixed": true,
      "prompt": "Which action can help balance the lever?",
      "options": [
        "Put the duck on a skateboard so it rolls closer to the pivot.",
        "Let the duck climb farther from the pivot.",
        "Ask a sleepy hippo to sit on the treasure chest.",
        "Tell the duck to sit down and pretend to be heavier."
      ],
      "answers": [
        "Let the duck climb farther from the pivot."
      ],
      "leverReasoning": {
        "mode": "help",
        "initial": {
          "left": 2,
          "right": 2,
          "heavy": 3,
          "light": 2
        },
        "actions": {
          "Put the duck on a skateboard so it rolls closer to the pivot.": "skate-close",
          "Let the duck climb farther from the pivot.": "duck-far",
          "Ask a sleepy hippo to sit on the treasure chest.": "hippo",
          "Tell the duck to sit down and pretend to be heavier.": "sit"
        }
      },
      "wrongFeedback": {
        "Put the duck on a skateboard so it rolls closer to the pivot.": "QUACK! The skateboard rolls the wrong way. Moving closer makes the duck push down less.",
        "Ask a sleepy hippo to sit on the treasure chest.": "THUMP! The hippo makes the chest side even heavier!",
        "Tell the duck to sit down and pretend to be heavier.": "The duck sits down and looks very serious. Looking heavier doesn't make you heavier!"
      },
      "activityHints": [
        "Look at which side is too low.",
        "An object farther from the pivot has a stronger effect on the lever."
      ]
    },
    "hints": ["Look at which side is too low.","An object farther from the pivot has a stronger effect on the lever."],
    "after": "The duck climbs farther from the pivot and pushes down more strongly. CLUNK! The lever balances! A tiny mechanical mouse grabs the control key and jumps onto a moving conveyor belt. ‘Catch that mouse!’ cries Cogsworth.",
    "generator": {
     "fixed": true
    },
    "stateVersion": 4
   },
   {
    "id": "power",
    "title": "Catch That Mouse!",
    "story": "The mouse rides the same conveyor loop again and again. He goes forward 8 moves before dropping the key. Where did it fall?",
    "puzzle": {
     "type": "reasoning",
     "roomID": "mouse-conveyor"
    },
    "widgetCopy": {
     "cycleQuestion": "Starting at Cheese, go forward 8 moves. Where is the key?"
    },
    "hints": [
     "Find the length of one complete loop.",
     "Trace eight moves, starting at Cheese."
    ],
    "after": "The key is underneath a toolbox. The mouse pops out of it. ‘I only wanted to turn burnt toast back into bread!’ he squeaks. ‘I didn’t mean to reverse the whole city!’ He shows you the gear control.",
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "reverse-gears",
    "title": "The Gear That Goes the Wrong Way",
    "story": "The mouse explains that Gear C must turn exactly six times clockwise to put the city back into forward mode. Cogsworth can turn only Gear A. He needs you to work out how far to turn it.",
    "puzzle": {
      "type": "gear-train",
      "fixed": true,
      "questionMode": "inverse",
      "preview": true,
      "prompt": "How many full turns must you give Gear A, and in which direction?",
      "gears": [
        {
          "id": "A",
          "label": "Gear A",
          "shortLabel": "A",
          "teeth": 6
        },
        {
          "id": "C",
          "label": "Gear C",
          "shortLabel": "C",
          "teeth": 6
        }
      ],
      "driverIndex": 0,
      "targetIndex": 1,
      "targetTurns": 6,
      "targetDirection": "clockwise",
      "factClues": [
        "Teeth: Gear A has 6 and Gear C has 6.",
        "Target: Gear C must make 6 full clockwise turns.",
        "Meshed neighbors move the same number of teeth and turn opposite ways."
      ],
      "activityHints": [
        "The same number of teeth pass every mesh.",
        "Neighboring gears turn opposite ways."
      ]
    },
    "hints": [
     "The same number of teeth pass every mesh.",
     "Neighboring gears turn opposite ways."
    ],
    "after": "The gears click into place. The control-room door lights up. Three little warning lamps tell you which switches the mouse left on.",
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "keeper",
    "title": "The Secret Control Room",
    "story": "Cogsworth finds a note explaining the three warning lamps. ‘The lamps remember the old settings,’ he says. ‘We need to work out which switches were on.’",
    "puzzle": {
     "type": "logic",
     "fixed": true,
     "prompt": "Which switches were on?",
     "factClues": [
      "The Green lamp is on exactly when A AND B are on.",
      "The Amber lamp is on when B OR C (or both) is on.",
      "The Red lamp is on exactly when C is on."
     ],
     "visualCardsAria": "Recorded lights: Green ON, Amber ON, Red OFF",
     "visualCards": [
      {
       "icon": "🟢",
       "label": "Green lamp",
       "value": "ON"
      },
      {
       "icon": "🟠",
       "label": "Amber lamp",
       "value": "ON"
      },
      {
       "icon": "🔴",
       "label": "Red lamp",
       "value": "OFF"
      }
     ],
     "toggleGroupLabel": "Control-room switches",
     "toggleOptions": [
      {
       "id": "A",
       "label": "Switch A"
      },
      {
       "id": "B",
       "label": "Switch B"
      },
      {
       "id": "C",
       "label": "Switch C"
      }
     ],
     "answerSet": [
      "A",
      "B"
     ],
     "activityHints": [
      "Start with the red light: it tells you about switch C.",
      "Green requires two switches to be on together."
     ]
    },
    "hints": [
     "Start with the red light: it tells you about switch C.",
     "Green requires two switches to be on together."
    ],
    "after": "The door slides open. Inside, six city machines are still stuck in reverse. Cogsworth uncovers four linked switches. ‘This is where everything went wrong!’",
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "festival",
    "title": "The Great Forward Button",
    "story": "The toaster, fountains, robot workshop, clock tower, balloons and festival gate all have indicator lights. Every light must be on to return the city to normal. Each switch flips several lights at once.",
    "puzzle": {
     "type": "linked-switches",
     "fixed": true,
     "requireCheck": true,
     "lightsLabel": "City machine indicator lights",
     "prompt": "Flip the linked switches until all six indicator lights are on, then check your answer.",
     "initial": [
      false,
      false,
      false,
      true,
      false,
      false
     ],
     "target": [
      true,
      true,
      true,
      true,
      true,
      true
     ],
     "switches": [
      {
       "id": "A",
       "affects": [
        0,
        1
       ]
      },
      {
       "id": "B",
       "affects": [
        1,
        2,
        4
       ]
      },
      {
       "id": "C",
       "affects": [
        2,
        3
       ]
      },
      {
       "id": "D",
       "affects": [
        3,
        4,
        5
       ]
      }
     ],
     "closedText": "Some city machines are still in reverse — all six lights must be ON.",
     "openText": "All six city machine lights glow!",
     "activityHints": [
      "Light 6 can only be flipped by Switch D.",
      "Light 1 can only be flipped by Switch A."
     ]
    },
    "hints": [
     "Light 6 can only be flipped by Switch D.",
     "Light 1 can only be flipped by Switch A."
    ],
    "after": "All six lights glow. Cogsworth presses the Great Forward Button. The city shudders, stops, then starts moving normally!",
    "generator": {
     "fixed": true
    }
   }
  ]
 };
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
