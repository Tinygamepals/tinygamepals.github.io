(function(root){'use strict';
const adventure={
  "id": 27,
  "version": 2,
  "storySequence": true,
  "title": "The Town Where Time Went Crazy",
  "subtitle": "Why is everyone eating breakfast at bedtime?",
  "icon": "🕰️",
  "color": "#497c78",
  "rating": "Adventurer",
  "guide": "Mr Hops",
  "ending": "The bells ring at the right times again. The baker stops making midnight pancakes, the parade performers put away their pajamas, and everyone goes back to bed.\n\nA very punctual turtle arrives at the parade with a pillow. “Am I early for tomorrow?” Mr Hops notices his pajama hat. “Oh dear. I think I’ll march straight back to bed!” THE TOWN CLOCK MYSTERY IS SOLVED!",
  "scenes": [
   {
    "id": "time-mystery",
    "title": "Breakfast at Bedtime",
    "story": "DING-DONG! Mr Hops jumps out of bed. “Breakfast already?” But the moon is still shining!\n\nOutside, the parade band marches in pajamas, and the baker makes midnight pancakes. Something is terribly wrong.",
    "after": "“The town clock!” cries Mr Hops. The clock caretaker rushes over in slippers. “Someone moved its hands! We must get inside the clock room.” He points to a small practice clock beside the locked door.",
    "puzzle": {
     "type": "inspection",
     "fixed": true,
     "displayMode": "inline",
     "prompt": "Inspect the clues.",
     "objects": [
      {
       "id": "bakery-note",
       "label": "Bakery note",
       "icon": "🥞",
       "text": "“We start baking when the big town clock rings, even if it is dark.”"
      },
      {
       "id": "school-note",
       "label": "School bell note",
       "icon": "🔔",
       "text": "“Our school bell rings whenever the town clock rings.”"
      },
      {
       "id": "bedroom-alarm",
       "label": "Bedroom alarm",
       "icon": "⏰",
       "text": "It shows midnight and has not rung."
      },
      {
       "id": "town-clock",
       "label": "Town clock",
       "icon": "🕰️",
       "text": "Its hands show morning, but the moon is shining behind it."
      }
     ],
     "fields": [
      {
       "id": "target",
       "kind": "choice",
       "label": "Which clock or bell should Mr Hops investigate first?",
       "options": [
        {
         "id": "town-clock",
         "label": "The town clock",
         "icon": "🕰️"
        },
        {
         "id": "school-bell",
         "label": "The school bell",
         "icon": "🔔"
        },
        {
         "id": "bedroom-alarm",
         "label": "Mr Hops’ bedroom alarm",
         "icon": "⏰"
        }
       ]
      }
     ],
     "answer": {
      "target": "town-clock"
     },
     "hints": [
      "What do the bakery and the school bell have in common?",
      "Compare the town clock with the moon outside."
     ],
     "inspectInline": true
    },
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "clock-portal",
    "title": "Set the Clock",
    "story": "The clock room has a little practice clock on its door. The caretaker explains that the door opens when the practice clock reaches the time on its instruction card. “This one controls the door, not the town bells.”",
    "instruction": "The clock room opens 1 hour and 30 minutes after the time shown. What time will it open?",
    "hints": [
     "Read the small and large hands first.",
     "Split 90 minutes into an hour and another half hour."
    ],
    "after": "CLICK! The clock room opens. Inside, six parade performers argue about where to sit. Cat wears pajamas, and Owl holds a breakfast plate.\n\n“We saw someone near the clock last night,” says Cat. “But first, help us sort out this mess!”",
    "puzzle": {
     "type": "reasoning",
     "roomID": "clock-portal"
    },
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "carnival-parade",
    "title": "The Pajama Parade",
    "story": "Six parade performers gather around a circular table. Cat has already claimed a seat. “Somebody pass the moon-shaped sandwiches!” Help everyone find their seats so they can explain what happened.",
    "after": "Everyone sits down. Cat remembers a little rabbit carrying a birthday card into the clock room. “Perhaps the rabbit saw something?”\n\nMr Hops notices how dark it is inside the giant clock. “We’ll need the lantern crew!”",
    "puzzle": {
     "type": "small-assignment",
     "fixed": true,
     "activityVersion": 1,
     "layout": "slots",
     "pieces": [
      {
       "id": "cat",
       "label": "Cat",
       "icon": "🐈"
      },
      {
       "id": "owl",
       "label": "Owl",
       "icon": "🦉"
      },
      {
       "id": "frog",
       "label": "Frog",
       "icon": "🐸"
      },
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
       "id": "bat",
       "label": "Bat",
       "icon": "🦇"
      }
     ],
     "spaces": [
      "Start",
      "2",
      "3",
      "4",
      "5",
      "6"
     ],
     "answer": [
      "cat",
      "owl",
      "frog",
      "fox",
      "rabbit",
      "bat"
     ],
     "prompt": "Use all the clues to arrange the pieces.",
     "factClues": [
      "Fox sits opposite Cat.",
      "Frog sits immediately clockwise from Owl.",
      "Rabbit sits opposite Owl.",
      "Bat sits next to Cat."
     ],
     "activityHints": [
      "Which seat is directly opposite Cat?",
      "Owl, Frog and Rabbit have linked positions.",
      "Check whether Bat can fit beside Cat without breaking the other clues."
     ],
     "spaceLayout": "circle",
     "fixedPlacements": {
      "0": "cat"
     },
     "paletteHeading": "Performers",
     "paletteLabel": "Choose a performer",
     "spacesHeading": "Seats, clockwise from Cat",
     "placementTarget": "a seat",
     "placementNote": "Cat stays in the marked seat. Clockwise follows the hands of a clock."
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "carnival-parade-followup-1",
    "title": "The Lantern Crew",
    "story": "Four animals arrive carrying lanterns. They must stand in the correct order to light the inside of the clock. One lantern is so large that Frog has disappeared behind it.",
    "after": "The lanterns illuminate a tiny cupboard inside the clock. Its door has three picture-password slots. The caretaker remembers leaving a clue note underneath the parade costume basket.",
    "puzzle": {
     "type": "sequence",
     "presentation": "lineup",
     "fixed": true,
     "prompt": "Arrange the lantern helpers from left to right using all three clues.",
     "factClues": [
      "Owl stands exactly two positions after Bat.",
      "Fox stands immediately before Owl.",
      "Frog stands somewhere before Bat."
     ],
     "lineupItems": [
      {
       "id": "Bat",
       "label": "Bat",
       "icon": "🦇"
      },
      {
       "id": "Owl",
       "label": "Owl",
       "icon": "🦉"
      },
      {
       "id": "Frog",
       "label": "Frog",
       "icon": "🐸"
      },
      {
       "id": "Fox",
       "label": "Fox",
       "icon": "🦊"
      }
     ],
     "slotPrefix": "#",
     "slotLabel": "Lantern spot",
     "slotsAria": "Lantern helpers from left to right",
     "paletteAria": "Lantern helper animals",
     "options": [
      "Bat",
      "Owl",
      "Frog",
      "Fox"
     ],
     "answer": [
      "Frog",
      "Bat",
      "Fox",
      "Owl"
     ],
     "audit": {
      "kind": "order",
      "names": [
       "Bat",
       "Owl",
       "Fox",
       "Frog"
      ],
      "rules": {
       "offset": [
        "Bat",
        "Owl",
        2
       ],
       "pair": [
        "Fox",
        "Owl"
       ],
       "before": [
        "Frog",
        "Bat"
       ]
      }
     },
     "activityHints": [
      "Consider the three consecutive places occupied by Bat, Fox, and Owl.",
      "Since Frog stands somewhere before Bat, Bat cannot be first—place the Bat–Fox–Owl group in the remaining three spots."
     ]
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "carnival-parade-followup-2",
    "title": "The Costume Basket",
    "story": "The costume helper lifts the lid of a basket. Inside are parade props stacked on top of the caretaker’s note. “We must pack them back from the top of the stack, in reverse order, so the last prop you saw goes in first!”",
    "after": "Under the last prop, the helper discovers a folded note: “My birthday comes tomorrow. I wish it were today!”\n\nMr Hops looks at the cupboard. “Perhaps the writer knows where the clock key is.” Three password pictures begin to glow.",
    "puzzle": {
     "type": "memory",
     "fixed": true,
     "recallMode": "backward",
     "prompt": "Study these 4 parade props. Hide them, then put them back in reverse order, from last to first.",
     "items": [
      "Mask",
      "Ribbon",
      "Drum",
      "Hat"
     ],
     "answer": [
      "Hat",
      "Drum",
      "Ribbon",
      "Mask"
     ],
     "options": [
      "Drum",
      "Hat",
      "Mask",
      "Ribbon"
     ],
     "activityHints": [
      "Make small groups in your mind.",
      "Start with the last prop and work back toward the first."
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "memory",
       "fixed": true,
       "recallMode": "backward",
       "prompt": "Study these 4 parade props. Hide them, then put them back in reverse order, from last to first.",
       "items": [
        "Ribbon",
        "Flag",
        "Mask",
        "Hat"
       ],
       "answer": [
        "Hat",
        "Mask",
        "Flag",
        "Ribbon"
       ],
       "options": [
        "Flag",
        "Hat",
        "Mask",
        "Ribbon"
       ],
       "activityHints": [
        "Make small groups in your mind.",
        "Start with the last prop and work back toward the first."
       ]
      },
      {
       "type": "memory",
       "fixed": true,
       "recallMode": "backward",
       "prompt": "Study these 4 parade props. Hide them, then put them back in reverse order, from last to first.",
       "items": [
        "Drum",
        "Hat",
        "Bell",
        "Ribbon"
       ],
       "answer": [
        "Ribbon",
        "Bell",
        "Hat",
        "Drum"
       ],
       "options": [
        "Bell",
        "Drum",
        "Hat",
        "Ribbon"
       ],
       "activityHints": [
        "Make small groups in your mind.",
        "Start with the last prop and work back toward the first."
       ]
      },
      {
       "type": "memory",
       "fixed": true,
       "recallMode": "backward",
       "prompt": "Study these 4 parade props. Hide them, then put them back in reverse order, from last to first.",
       "items": [
        "Flag",
        "Crown",
        "Mask",
        "Lantern"
       ],
       "answer": [
        "Lantern",
        "Mask",
        "Crown",
        "Flag"
       ],
       "options": [
        "Crown",
        "Flag",
        "Lantern",
        "Mask"
       ],
       "activityHints": [
        "Make small groups in your mind.",
        "Start with the last prop and work back toward the first."
       ]
      },
      {
       "type": "memory",
       "fixed": true,
       "recallMode": "backward",
       "prompt": "Study these 4 parade props. Hide them, then put them back in reverse order, from last to first.",
       "items": [
        "Hat",
        "Scarf",
        "Bell",
        "Flag"
       ],
       "answer": [
        "Flag",
        "Bell",
        "Scarf",
        "Hat"
       ],
       "options": [
        "Bell",
        "Flag",
        "Hat",
        "Scarf"
       ],
       "activityHints": [
        "Make small groups in your mind.",
        "Start with the last prop and work back toward the first."
       ]
      }
     ]
    },
    "stateVersion": 4
   },
   {
    "id": "clock-password",
    "title": "The Broken Clock Chain",
    "story": "The clock’s chain has snapped! Its numbered links lie beside the cupboard. “Connect the clock to the bell,” reads a note.\n\nMr Hops hears a sniffle from inside. Someone is hiding with the clock’s key.",
    "after": "CLICK! The cupboard opens. Inside sits Milo, holding the big clock’s key. “I wanted my birthday to come sooner,” he whispers. “So I moved the hands!”\n\nThe caretaker smiles. “Moving the clock hands doesn’t make tomorrow arrive any faster.” Together, they return the key and set the clock correctly.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "clock-chain"
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 1,
    "hints": [
     "Choose a link whose left number matches the end of your chain.",
     "A shorter route might leave useful links behind. Try another branch before heading to the bell."
    ]
   }
  ]
};
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
