(function(root){'use strict';
const adventure={
  "id": 9,
  "version": 2,
  "title": "The Moon Boot Mystery",
  "subtitle": "Find a missing moon boot before the rocket leaves.",
  "icon": "🚀",
  "color": "#426e9d",
  "rating": "Explorer",
  "guide": "Nia the astronaut mouse",
  "ending": "The robot hands the explorer a note: “NEXT TIME, PLEASE LABEL BOTH BOOTS.” The explorer looks down. One boot is on backward.",
  "scenes": [
   {
    "id": "mailbags",
    "title": "The Punched Space Map",
    "story": "A moon explorer discovers that one boot is missing. A robot has punched a hole through a folded map showing where to search.",
    "after": "The map leads to the cargo room, where four robots disagree about what they packed.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "moon-boot-fold"
    },
    "hints": [
     "The punch goes through both layers of the folded map.",
     "Mirror the hole across the single fold line, keeping the same row."
    ],
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "cargo",
    "title": "The Suspicious Cargo Records",
    "story": "Four robots claim they checked the cargo. Three added objects that were never there. Find the real record.",
    "after": "The real record confirms that a delivery robot carried the boot toward the launch area.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "moon-cargo-records"
    },
    "widgetCopy": {
     "cardPrefix": "Record "
    },
    "hints": [
     "Look for an item that appears on only one record—that record must be fake.",
     "Choose the single record where every listed object also appears on at least one other record."
    ],
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "snacks",
    "title": "The Robot With a Broken Button",
    "story": "The delivery robot spots the boot across a wall. Its right-turn button squeaks like a toy duck. Only Forward and Turn left still work.",
    "after": "The robot retrieves the boot. It cannot cross the dark landing tunnel until the landing light works.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "moon-boot-robot"
    },
    "widgetCopy": {
     "robotGoal": "Moon boot",
     "robotGoalIcon": "🥾",
     "robotInstruction": "Guide the delivery robot to the moon boot using as few commands as possible. The robot starts facing right and can only move forward or turn left."
    },
    "hints": [
     "Check which way the robot starts facing: turning three times left turns you right.",
     "Look for the shortest clear path along the bottom row and up the far right column."
    ],
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "friend",
    "title": "The Moonbeam Relay",
    "story": "The boot is safe inside the robot’s delivery compartment, but the landing tunnel is dark. Guide the beam through the reflectors so the robot can return.",
    "puzzle": {
     "type": "reflector-relay",
     "fixed": true,
     "prompt": "Turn the reflectors, then test the beam. Send the transmitter’s signal to the receiver.",
     "width": 5,
     "height": 5,
     "source": [0, 3],
     "direction": [1, 0],
     "receiver": [4, 1],
     "reflectors": [
      { "id": "lower", "position": [2, 3], "initial": "\\" },
      { "id": "upper", "position": [2, 1], "initial": "\\" }
     ],
     "activityHints": [
      "Think about where each diagonal sends a beam coming from the left.",
      "Follow the beam one straight section at a time.",
      "The first reflector needs to send the beam toward the other reflector."
     ]
    },
    "after": "The tunnel lights up. The robot arrives at the rocket with the missing boot. Only the launch signals remain.",
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "launch",
    "title": "The Satellite Signal",
    "story": "The rocket can launch after the satellite sends five transmissions. The explorer pulls on the recovered boot while the countdown lights blink.",
    "puzzle": {
     "type": "periodic-sync",
     "fixed": true,
     "prompt": "At which beat will Satellite A transmit for the fifth time?",
     "signalCopy": {"name":"Satellite","first":"First transmission","every":"Transmits every","on":"Transmitting!"},
     "answerLabel": "Fifth transmission beat",
     "afterBeat": 0,
     "signals": [
      {
       "id": "A",
       "label": "Satellite A",
       "icon": "🛰️",
       "color": "#3f8dab",
       "first": 1,
       "interval": 3
      }
     ],
     "activityHints": [
      "Start at the first transmission, beat 1.",
      "Count the first transmission as number 1, then add the interval for each later transmission."
     ],
     "flashNumber": 5
    },
    "after": "The satellite sends its fifth transmission and the rocket is ready.",
    "generator": {
     "fixed": true
    },
    "stateVersion": 3
   }
  ]
 };
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
