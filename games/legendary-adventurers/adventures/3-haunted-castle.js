(function(root){'use strict';
const adventure={
  "id": 3,
  "version": 2,
  "title": "Haunted Castle",
  "rating": "Adventurer",
  "subtitle": "Three keys, three stones and a ghostly curse.",
  "icon": "🏰",
  "color": "#8055a5",
  "guide": "Oliver the ghost",
  "ending": "Oliver and his family float out of the castle as the curse breaks. The sorcerer shrinks into a tiny purple frog!\n\nGrandma puts him in the bathtub. “At least someone will use it.” “Ribbit!” SECRET ENDING — THE CURSE OF MIDNIGHT IS BROKEN!",
  "scenes": [
   {
    "id": "bronze",
    "title": "The bronze key",
    "story": "It is nine o’clock at night. You enter a haunted castle and the door slams shut. A voice echoes: “Find my four missing keys before midnight, or remain my guests forever!”\n\nFour doors stand before you. You choose the Forbidden Library, where four symbols guard a locked cabinet.",
    "after": "The library opens. The Bronze Key floats into your hand! A staircase appears, then disappears beneath your feet. You tumble gently into a secret underground room.",
    "puzzle": {
     "type": "code",
     "fixed": true,
     "prompt": "Work out the order of the four symbols. Then use their numbers to enter the four-digit library password.",
     "answer": "3972",
     "factClues": [
      "☀️ SUN comes immediately before 🌙 MOON.",
      "⭐ STAR comes before ☀️ SUN.",
      "☁️ CLOUD is last.",
      "Symbol numbers: 🌙 MOON = 7, ⭐ STAR = 3, ☀️ SUN = 9, ☁️ CLOUD = 2."
     ],
     "activityHints": [
      "Treat SUN and MOON as a pair. CLOUD is already fixed at the end.",
      "Place STAR before the pair, then read the matching numbers."
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "code",
       "fixed": true,
       "prompt": "Work out the order of the four symbols. Then use their numbers to enter the four-digit library password.",
       "answer": "4816",
       "factClues": [
        "☀️ SUN comes immediately before 🌙 MOON.",
        "⭐ STAR comes before ☀️ SUN.",
        "☁️ CLOUD is last.",
        "Symbol numbers: 🌙 MOON = 1, ⭐ STAR = 4, ☀️ SUN = 8, ☁️ CLOUD = 6."
       ],
       "activityHints": [
        "Treat SUN and MOON as a pair. CLOUD is already fixed at the end.",
        "Place STAR before the pair, then read the matching numbers."
       ]
      },
      {
       "type": "code",
       "fixed": true,
       "prompt": "Work out the order of the four symbols. Then use their numbers to enter the four-digit library password.",
       "answer": "2593",
       "factClues": [
        "☀️ SUN comes immediately before 🌙 MOON.",
        "⭐ STAR comes before ☀️ SUN.",
        "☁️ CLOUD is last.",
        "Symbol numbers: 🌙 MOON = 9, ⭐ STAR = 2, ☀️ SUN = 5, ☁️ CLOUD = 3."
       ],
       "activityHints": [
        "Treat SUN and MOON as a pair. CLOUD is already fixed at the end.",
        "Place STAR before the pair, then read the matching numbers."
       ]
      },
      {
       "type": "code",
       "fixed": true,
       "prompt": "Work out the order of the four symbols. Then use their numbers to enter the four-digit library password.",
       "answer": "6184",
       "factClues": [
        "☀️ SUN comes immediately before 🌙 MOON.",
        "⭐ STAR comes before ☀️ SUN.",
        "☁️ CLOUD is last.",
        "Symbol numbers: 🌙 MOON = 8, ⭐ STAR = 6, ☀️ SUN = 1, ☁️ CLOUD = 4."
       ],
       "activityHints": [
        "Treat SUN and MOON as a pair. CLOUD is already fixed at the end.",
        "Place STAR before the pair, then read the matching numbers."
       ]
      },
      {
       "type": "code",
       "fixed": true,
       "prompt": "Work out the order of the four symbols. Then use their numbers to enter the four-digit library password.",
       "answer": "7325",
       "factClues": [
        "☀️ SUN comes immediately before 🌙 MOON.",
        "⭐ STAR comes before ☀️ SUN.",
        "☁️ CLOUD is last.",
        "Symbol numbers: 🌙 MOON = 2, ⭐ STAR = 7, ☀️ SUN = 3, ☁️ CLOUD = 5."
       ],
       "activityHints": [
        "Treat SUN and MOON as a pair. CLOUD is already fixed at the end.",
        "Place STAR before the pair, then read the matching numbers."
       ]
      }
     ]
    },
    "stateVersion": 1
   },
   {
    "id": "silver",
    "title": "Oliver’s keepsakes",
    "story": "At the bottom of the disappearing staircase, a little ghost named Oliver is trapped in an enchanted cage. He holds the Silver Key.\n\n“Remember my eight treasures and you can open the cage!”",
    "after": "The cage opens! Oliver hands you the Silver Key and does a happy loop. Together you enter a hallway with three golden chests.",
    "puzzle": {
     "type": "memory",
     "prompt": "Study all 8 objects in order. Hide them, then tap the cards in the same order. You can look again anytime.",
     "items": [
      "key",
      "moon",
      "book",
      "bell",
      "leaf",
      "cup",
      "star",
      "hat"
     ],
     "answer": [
      "key",
      "moon",
      "book",
      "bell",
      "leaf",
      "cup",
      "star",
      "hat"
     ],
     "options": [
      "key",
      "moon",
      "book",
      "bell",
      "leaf",
      "cup",
      "star",
      "hat"
     ],
     "fixed": true,
     "activityHints": [
      "Make little groups of three or four objects in your mind.",
      "Picture the objects together in a silly story, then try again."
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "memory",
       "prompt": "Study all 8 objects in order. Hide them, then tap the cards in the same order. You can look again anytime.",
       "items": [
        "bell",
        "moon",
        "key",
        "leaf",
        "cup",
        "book",
        "hat",
        "star"
       ],
       "answer": [
        "bell",
        "moon",
        "key",
        "leaf",
        "cup",
        "book",
        "hat",
        "star"
       ],
       "options": [
        "key",
        "moon",
        "book",
        "bell",
        "leaf",
        "cup",
        "star",
        "hat"
       ],
       "fixed": true,
       "activityHints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ]
      },
      {
       "type": "memory",
       "prompt": "Study all 8 objects in order. Hide them, then tap the cards in the same order. You can look again anytime.",
       "items": [
        "bell",
        "hat",
        "key",
        "star",
        "cup",
        "leaf",
        "book",
        "moon"
       ],
       "answer": [
        "bell",
        "hat",
        "key",
        "star",
        "cup",
        "leaf",
        "book",
        "moon"
       ],
       "options": [
        "key",
        "moon",
        "book",
        "bell",
        "leaf",
        "cup",
        "star",
        "hat"
       ],
       "fixed": true,
       "activityHints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ]
      },
      {
       "type": "memory",
       "prompt": "Study all 8 objects in order. Hide them, then tap the cards in the same order. You can look again anytime.",
       "items": [
        "star",
        "hat",
        "leaf",
        "bell",
        "moon",
        "cup",
        "book",
        "key"
       ],
       "answer": [
        "star",
        "hat",
        "leaf",
        "bell",
        "moon",
        "cup",
        "book",
        "key"
       ],
       "options": [
        "key",
        "moon",
        "book",
        "bell",
        "leaf",
        "cup",
        "star",
        "hat"
       ],
       "fixed": true,
       "activityHints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ]
      },
      {
       "type": "memory",
       "prompt": "Study all 8 objects in order. Hide them, then tap the cards in the same order. You can look again anytime.",
       "items": [
        "book",
        "moon",
        "leaf",
        "star",
        "hat",
        "cup",
        "key",
        "bell"
       ],
       "answer": [
        "book",
        "moon",
        "leaf",
        "star",
        "hat",
        "cup",
        "key",
        "bell"
       ],
       "options": [
        "key",
        "moon",
        "book",
        "bell",
        "leaf",
        "cup",
        "star",
        "hat"
       ],
       "fixed": true,
       "activityHints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ]
      },
      {
       "type": "memory",
       "prompt": "Study all 8 objects in order. Hide them, then tap the cards in the same order. You can look again anytime.",
       "items": [
        "moon",
        "bell",
        "hat",
        "book",
        "key",
        "star",
        "leaf",
        "cup"
       ],
       "answer": [
        "moon",
        "bell",
        "hat",
        "book",
        "key",
        "star",
        "leaf",
        "cup"
       ],
       "options": [
        "key",
        "moon",
        "book",
        "bell",
        "leaf",
        "cup",
        "star",
        "hat"
       ],
       "fixed": true,
       "activityHints": [
        "Make little groups of three or four objects in your mind.",
        "Picture the objects together in a silly story, then try again."
       ]
      }
     ]
    },
    "stateVersion": 1
   },
   {
    "id": "gold",
    "title": "The golden chest",
    "story": "One of three chests contains the gold key. A stone sign says exactly ONE of the three chest messages is true. Oliver warns you that the sorcerer loves tricky signs.",
    "after": "Chest A opens. You have the Gold Key!\n\nA mirror at the end of the hall ripples. A mysterious ghost steps out of it.",
    "puzzle": {
     "type": "choice",
     "prompt": "Which chest contains the gold key?",
     "options": [
      "Chest A",
      "Chest B",
      "Chest C"
     ],
     "answers": [
      "Chest A"
     ],
     "fixed": true,
     "activityHints": [
      "Imagine the key is in one chest at a time. Count how many messages would be true.",
      "If the key were in Chest B or Chest C, two messages would be true."
     ],
     "factClues": [
      "Chest A: The key is in B or C.",
      "Chest B: The key is in A or B.",
      "Chest C: The key is in C.",
      "Exactly one message is true."
     ]
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 1
   },
   {
    "id": "friend",
    "title": "The ghost in the mirror",
    "story": "A mysterious ghost steps out of the mirror. “I will give you the Crystal Key if you leave Oliver behind.”\n\nOliver lowers his head. “You could take the key and leave me here. I would understand.”",
    "after": "“You’re coming with us!” you tell Oliver. The ghost smiles and reveals herself as the sad queen—Oliver’s mother!\n\nShe gives you the Crystal Key. You have all four keys. Together they open the rooms of the wisdom, unity and courage stones.",
    "puzzle": {
     "type": "choice",
     "prompt": "What will your team do?",
     "options": [
      "Leave Oliver behind",
      "Bring Oliver with us"
     ],
     "answers": [
      "Bring Oliver with us"
     ],
     "fixed": true,
     "activityHints": [
      "Remember how Oliver helped you.",
      "Can you complete the quest without leaving anyone behind?"
     ],
     "wrongFeedback": {
      "Leave Oliver behind": "Oliver lowers his eyes quietly. After everything you have been through together, leaving your friend behind doesn’t feel right. You can still choose to bring him with you."
     }
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "wisdom",
    "title": "The wisdom stone",
    "story": "Owls guard a glowing stone. Each owl carries the same number of magical letters. “Please count them,” hoots one. “My glasses are upside down.”",
    "after": "The wisdom stone lights the hallway. You step into a room whose walls are covered in strange shapes.",
    "puzzle": {
     "type": "number",
     "prompt": "Three owls each carry 6 letters. How many letters are there altogether?",
     "answer": 18,
     "fixed": true,
     "activityHints": [
      "Add six letters for each of the three owls.",
      "Try 6 + 6 + 6."
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "number",
       "prompt": "4 owls each carry 5 letters. How many letters are there altogether?",
       "answer": 20,
       "fixed": true,
       "activityHints": [
        "Add the same number of letters for each owl.",
        "Try 4 × 5."
       ]
      },
      {
       "type": "number",
       "prompt": "2 owls each carry 8 letters. How many letters are there altogether?",
       "answer": 16,
       "fixed": true,
       "activityHints": [
        "Add the same number of letters for each owl.",
        "Try 2 × 8."
       ]
      },
      {
       "type": "number",
       "prompt": "3 owls each carry 7 letters. How many letters are there altogether?",
       "answer": 21,
       "fixed": true,
       "activityHints": [
        "Add the same number of letters for each owl.",
        "Try 3 × 7."
       ]
      },
      {
       "type": "number",
       "prompt": "4 owls each carry 6 letters. How many letters are there altogether?",
       "answer": 24,
       "fixed": true,
       "activityHints": [
        "Add the same number of letters for each owl.",
        "Try 4 × 6."
       ]
      }
     ]
    },
    "stateVersion": 1
   },
   {
    "id": "unity",
    "title": "The unity stone",
    "story": "A stone glows when your team works together without speaking. Three shapes appear on the wall. Oliver tries to make a triangle, but his ghostly elbows float through each other.",
    "after": "The unity stone glows brightly. Two stones are yours. A door creaks open to reveal three mysterious passages.",
    "puzzle": {
     "type": "performance",
     "prompt": "Make your team’s silent shape without speaking.",
     "instruction": "Make this shape without speaking, using your hands, body or a drawing. If you’re playing with someone else, work together!",
     "target": {
      "icon": "🔺",
      "label": "Triangle"
     },
     "secret": false,
     "fixed": true,
     "activityHints": [
      "Use your hands, arms or a quick drawing to show the shape without talking.",
      "Simple seated gestures count too."
     ],
     "completionLabel": "We made the shape!"
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "performance",
       "prompt": "Make your team’s silent shape without speaking.",
       "instruction": "Make this shape without speaking, using your hands, body or a drawing. If you’re playing with someone else, work together!",
       "target": {
        "icon": "⭐",
        "label": "Star"
       },
       "secret": false,
       "fixed": true,
       "activityHints": [
        "Use your hands, arms or a quick drawing to show the shape without talking.",
        "Simple seated gestures count too."
       ],
       "completionLabel": "We made the shape!"
      },
      {
       "type": "performance",
       "prompt": "Make your team’s silent shape without speaking.",
       "instruction": "Make this shape without speaking, using your hands, body or a drawing. If you’re playing with someone else, work together!",
       "target": {
        "icon": "❤️",
        "label": "Heart"
       },
       "secret": false,
       "fixed": true,
       "activityHints": [
        "Use your hands, arms or a quick drawing to show the shape without talking.",
        "Simple seated gestures count too."
       ],
       "completionLabel": "We made the shape!"
      }
     ]
    },
    "stateVersion": 2
   },
   {
    "id": "courage",
    "title": "The courage stone",
    "story": "A message on the wall says: “To reach the courage stone, pass the clock first, then the bell, without passing the sleeping gargoyle.”\n\nOliver whispers, “That gargoyle snores louder than Grandpa.”",
    "after": "Door C leads to the courage stone. Four keys and three stones shine together. You hear Oliver’s family calling from across the castle moat. A magical platform rises out of the mist.",
    "puzzle": {
     "type": "choice",
     "prompt": "Which door follows every instruction?",
     "options": [
      "Door A",
      "Door B",
      "Door C"
     ],
     "answers": [
      "Door C"
     ],
     "fixed": true,
     "activityHints": [
      "Check which routes pass the clock before the bell.",
      "A correct route must also avoid the gargoyle."
     ],
     "factClues": [
      "Door A: Clock → Bell → Gargoyle.",
      "Door B: Bell → Clock → Tower.",
      "Door C: Clock → Bell → Tower."
     ]
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 1
   },
   {
    "id": "escape-bridge",
    "title": "The escape bridge",
    "story": "Oliver and three family members need to cross on the magical platform.\n\n“Excellent,” says Grandma. “A flying bathmat!”",
    "after": "Everyone reaches the far bank safely. Grandma admires the platform. “Lovely. Does it come with a tap?”\n\nThree portals shimmer at the end of the passage.",
    "puzzle": {
     "type": "crossing",
     "prompt": "Help every passenger reach the opposite bank. Select passengers on the platform’s bank, then send it across.",
     "items": [
      {
       "id": "oliver",
       "label": "Oliver",
       "icon": "👻",
       "weight": 2
      },
      {
       "id": "cousin",
       "label": "Cousin",
       "icon": "👻",
       "weight": 3
      },
      {
       "id": "grandma",
       "label": "Grandma",
       "icon": "👻",
       "weight": 4
      },
      {
       "id": "grandpa",
       "label": "Grandpa",
       "icon": "👻",
       "weight": 5
      }
     ],
     "maxPassengers": 2,
     "maxWeight": 7,
     "allowEmpty": false,
     "actionLabel": "Send platform across",
     "vehicleIcon": "🛸",
     "factClues": [
      "At most two passengers per crossing.",
      "The platform carries at most seven weight points.",
      "At least one passenger must be aboard on every crossing."
     ],
     "activityHints": [
      "Consider which passengers can share a crossing.",
      "Someone may need to bring the platform back.",
      "Try keeping a lighter passenger available to help with return trips."
     ],
     "vehicleKind": "platform",
     "fixed": true
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 1
   },
   {
    "id": "portal",
    "title": "The final portal",
    "story": "Oliver reads the instructions carved into the wall. “Please don't choose the one that turns us into furniture!”\n\nYour four keys and three stones are glowing. One last choice will break the curse.",
    "after": "Portal B swings open. Oliver’s family rushes through, carrying their favorite belongings.\n\n“Grandma! We don't need the bathtub!” cries Oliver.",
    "puzzle": {
     "type": "choice",
     "prompt": "Which portal can free Oliver’s family?",
     "options": [
      "Portal A",
      "Portal B",
      "Portal C"
     ],
     "answers": [
      "Portal B"
     ],
     "illustration": "portals",
     "portals": {
      "Portal A": [
       "Moon",
       "Sun"
      ],
      "Portal B": [
       "Moon",
       "Diamond"
      ],
      "Portal C": [
       "Star",
       "Diamond"
      ]
     },
     "factClues": [
      "The safe portal has a diamond.",
      "The safe portal does not have a star."
     ],
     "fixed": true,
     "activityHints": [
      "Find the portals that match the first clue.",
      "Check those portals against the second clue."
     ]
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 1
   }
  ],
  "storySequence": true
 };
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
