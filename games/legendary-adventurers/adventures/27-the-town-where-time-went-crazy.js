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
     "displayMode": "single",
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
      },
      {
       "id": "calendar",
       "label": "Calendar",
       "icon": "📅",
       "text": "A birthday cake is drawn on tomorrow’s date."
      },
      {
       "id": "toy-watch",
       "label": "Toy watch",
       "icon": "⌚",
       "text": "It has no hands."
      },
      {
       "id": "dinner-menu",
       "label": "Dinner menu",
       "icon": "🥣",
       "text": "Carrot soup and sandwiches."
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
     ]
    },
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "clock-portal",
    "title": "Set the Clock",
    "story": "The clock room has a little practice clock on its door. The caretaker explains that the door opens when the practice clock reaches the time on its instruction card. “This one controls the door, not the town bells.”",
    "instruction": "The practice clock shows 7:00. Move it forward by 90 minutes to open the door.",
    "hints": [
     "How much later is one hour after seven o’clock?",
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
     "prompt": "Study these 6 parade props. Hide them, then put them back in reverse order, from last to first.",
     "items": [
      "Mask",
      "Ribbon",
      "Drum",
      "Hat",
      "Flag",
      "Bell"
     ],
     "answer": [
      "Bell",
      "Flag",
      "Hat",
      "Drum",
      "Ribbon",
      "Mask"
     ],
     "options": [
      "Bell",
      "Drum",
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
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "memory",
       "fixed": true,
       "recallMode": "backward",
       "prompt": "Study these 6 parade props. Hide them, then put them back in reverse order, from last to first.",
       "items": [
        "Ribbon",
        "Flag",
        "Mask",
        "Hat",
        "Drum",
        "Bell"
       ],
       "answer": [
        "Bell",
        "Drum",
        "Hat",
        "Mask",
        "Flag",
        "Ribbon"
       ],
       "options": [
        "Bell",
        "Drum",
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
       "prompt": "Study these 6 parade props. Hide them, then put them back in reverse order, from last to first.",
       "items": [
        "Drum",
        "Hat",
        "Bell",
        "Ribbon",
        "Cape",
        "Whistle"
       ],
       "answer": [
        "Whistle",
        "Cape",
        "Ribbon",
        "Bell",
        "Hat",
        "Drum"
       ],
       "options": [
        "Bell",
        "Cape",
        "Drum",
        "Hat",
        "Ribbon",
        "Whistle"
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
       "prompt": "Study these 6 parade props. Hide them, then put them back in reverse order, from last to first.",
       "items": [
        "Flag",
        "Crown",
        "Mask",
        "Lantern",
        "Drum",
        "Bell"
       ],
       "answer": [
        "Bell",
        "Drum",
        "Lantern",
        "Mask",
        "Crown",
        "Flag"
       ],
       "options": [
        "Bell",
        "Crown",
        "Drum",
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
       "prompt": "Study these 6 parade props. Hide them, then put them back in reverse order, from last to first.",
       "items": [
        "Hat",
        "Scarf",
        "Bell",
        "Flag",
        "Mask",
        "Cape"
       ],
       "answer": [
        "Cape",
        "Mask",
        "Flag",
        "Bell",
        "Scarf",
        "Hat"
       ],
       "options": [
        "Bell",
        "Cape",
        "Flag",
        "Hat",
        "Mask",
        "Scarf"
       ],
       "activityHints": [
        "Make small groups in your mind.",
        "Start with the last prop and work back toward the first."
       ]
      }
     ]
    },
    "stateVersion": 3
   },
   {
    "id": "clock-password",
    "title": "The Clock Keeper’s Secret",
    "story": "A sign on the cupboard reads: “My favorite breakfast, my favorite pet, and my birthday day.” The birthday day means the number on the birthday calendar, not the weekday or hour.\n\nMr Hops investigates the objects around the cupboard.",
    "after": "CLICK! The cupboard opens. Inside sits Milo, holding the big clock’s key. “I wanted my birthday to come sooner,” he whispers. “So I moved the hands!”\n\nThe caretaker smiles. “Moving the clock hands doesn’t make tomorrow arrive any faster.” Together, they return the key and set the clock correctly.",
    "puzzle": {
     "type": "inspection",
     "fixed": true,
     "displayMode": "single",
     "prompt": "Inspect the objects to discover the cupboard password.",
     "objects": [
      {
       "id": "diary",
       "label": "Diary",
       "icon": "📓",
       "text": "“Pancakes are my favorite breakfast. I only eat cereal when I’m late.”"
      },
      {
       "id": "breakfast-tray",
       "label": "Breakfast tray",
       "icon": "🍽️",
       "text": "Contains cereal, toast and pancakes."
      },
      {
       "id": "pet-photo",
       "label": "Pet photograph",
       "icon": "🐢",
       "text": "“My pet is a turtle named Slowpoke.”"
      },
      {
       "id": "calendar",
       "label": "Calendar",
       "icon": "📅",
       "text": "Birthday cake on the 12th, parade on the 9th, school on the 18th."
      },
      {
       "id": "invitation",
       "label": "Birthday invitation",
       "icon": "💌",
       "text": "The birthday is on the 12th."
      },
      {
       "id": "toy-clock",
       "label": "Toy clock",
       "icon": "⏰",
       "text": "Its hands point to six o’clock."
      },
      {
       "id": "drawing",
       "label": "Drawing",
       "icon": "🎈",
       "text": "Three colorful balloons."
      }
     ],
     "fields": [
      {
       "id": "breakfast",
       "kind": "choice",
       "label": "Favorite breakfast",
       "options": [
        {
         "id": "pancakes",
         "label": "Pancakes",
         "icon": "🥞"
        },
        {
         "id": "toast",
         "label": "Toast",
         "icon": "🍞"
        },
        {
         "id": "cereal",
         "label": "Cereal",
         "icon": "🥣"
        }
       ]
      },
      {
       "id": "pet",
       "kind": "choice",
       "label": "Favorite pet",
       "options": [
        {
         "id": "turtle",
         "label": "Turtle",
         "icon": "🐢"
        },
        {
         "id": "cat",
         "label": "Cat",
         "icon": "🐱"
        },
        {
         "id": "dog",
         "label": "Dog",
         "icon": "🐶"
        }
       ]
      },
      {
       "id": "day",
       "kind": "number",
       "label": "Birthday day",
       "inputLabel": "Birthday day (number on the calendar)",
       "length": 2
      }
     ],
     "answer": {
      "breakfast": "pancakes",
      "pet": "turtle",
      "day": "12"
     },
     "hints": [
      "Finding something on a breakfast tray does not mean it is someone’s favorite.",
      "The birthday number comes from the calendar or invitation, not the toy clock."
     ]
    },
    "generator": {
     "fixed": true
    }
   }
  ]
 };
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
