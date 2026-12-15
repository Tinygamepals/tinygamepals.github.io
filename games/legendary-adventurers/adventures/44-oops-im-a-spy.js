(function(root){'use strict';
const adventure={
  "id": 44,
  "version": 1,
  "storySequence": true,
  "title": "Oops! I'm a Spy! 🔊",
  "subtitle": "Can your ears solve the school’s biggest mystery?",
  "icon": "🕵️",
  "color": "#2e6b7e",
  "rating": "Explorer",
  "guide": "Agent Hoot",
  "ending": "Agent Hoot gives you a shiny SUPER SPY badge and blows the golden whistle. SQUEAK! Agent Duck runs over holding a rubber duck. “Oh! I thought that was my toy.”\n\nAgent Hoot tries to look very serious, but his sunglasses fall into his soup. SUPER SPY MISSION COMPLETE!",
  "scenes": [
   {
    "id": "spy-entrance",
    "interaction": {"family": "sequence", "instruction": "Tap the symbols in the correct order.", "question": "Listen to the secret entrance instructions."},
    "title": "The Secret Entrance",
    "story": "You discover a tiny door behind the school library. A very serious owl wearing sunglasses peers through the letterbox. “Agent Hoot. Secret School for Super Spies. Can you follow secret instructions?”",
    "after": "The door opens. Agent Hoot whispers, “Excellent. You have passed the first test.” He walks into the doorframe because his sunglasses are too dark.",
    "hints": [
     "Tap Listen again anytime to hear each step clearly.",
     "You need three buttons in the exact order Agent Hoot says."
    ],
    "puzzle": {
     "type": "sequence",
     "presentation": "lineup",
     "lineupItems": [
      {
       "id": "Star",
       "label": "Star",
       "icon": "⭐"
      },
      {
       "id": "Moon",
       "label": "Moon",
       "icon": "🌙"
      },
      {
       "id": "Key",
       "label": "Key",
       "icon": "🔑"
      },
      {
       "id": "Bell",
       "label": "Bell",
       "icon": "🔔"
      }
     ],
     "slotPrefix": "Step ",
     "slotLabel": "Button",
     "slotsAria": "Secret entrance button order",
     "paletteAria": "Secret entrance buttons",
     "prompt": "Listen to the secret entrance instructions, then press the correct three buttons in order.",
     "listening": {
      "heading": "🎧 Agent Hoot’s Entrance Instructions",
      "label": "Entrance message",
      "kind": "speech",
      "text": "Press the moon first. Then press the key. Finish with the star."
     },
     "options": [
      "Star",
      "Moon",
      "Key",
      "Bell"
     ],
     "answer": [
      "Moon",
      "Key",
      "Star"
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "sequence",
       "presentation": "lineup",
       "lineupItems": [
        {
         "id": "Star",
         "label": "Star",
         "icon": "⭐"
        },
        {
         "id": "Moon",
         "label": "Moon",
         "icon": "🌙"
        },
        {
         "id": "Key",
         "label": "Key",
         "icon": "🔑"
        },
        {
         "id": "Bell",
         "label": "Bell",
         "icon": "🔔"
        }
       ],
       "slotPrefix": "Step ",
       "slotLabel": "Button",
       "slotsAria": "Secret entrance button order",
       "paletteAria": "Secret entrance buttons",
       "prompt": "Listen to the secret entrance instructions, then press the correct three buttons in order.",
       "listening": {
        "heading": "🎧 Agent Hoot’s Entrance Instructions",
        "label": "Entrance message",
        "kind": "speech",
        "text": "Press the key first. Then press the bell. Finish with the moon."
       },
       "options": [
        "Star",
        "Moon",
        "Key",
        "Bell"
       ],
       "answer": [
        "Key",
        "Bell",
        "Moon"
       ]
      },
      {
       "type": "sequence",
       "presentation": "lineup",
       "lineupItems": [
        {
         "id": "Star",
         "label": "Star",
         "icon": "⭐"
        },
        {
         "id": "Moon",
         "label": "Moon",
         "icon": "🌙"
        },
        {
         "id": "Key",
         "label": "Key",
         "icon": "🔑"
        },
        {
         "id": "Bell",
         "label": "Bell",
         "icon": "🔔"
        }
       ],
       "slotPrefix": "Step ",
       "slotLabel": "Button",
       "slotsAria": "Secret entrance button order",
       "paletteAria": "Secret entrance buttons",
       "prompt": "Listen to the secret entrance instructions, then press the correct three buttons in order.",
       "listening": {
        "heading": "🎧 Agent Hoot’s Entrance Instructions",
        "label": "Entrance message",
        "kind": "speech",
        "text": "Press the star first. Then press the bell. Finish with the key."
       },
       "options": [
        "Star",
        "Moon",
        "Key",
        "Bell"
       ],
       "answer": [
        "Star",
        "Bell",
        "Key"
       ]
      },
      {
       "type": "sequence",
       "presentation": "lineup",
       "lineupItems": [
        {
         "id": "Star",
         "label": "Star",
         "icon": "⭐"
        },
        {
         "id": "Moon",
         "label": "Moon",
         "icon": "🌙"
        },
        {
         "id": "Key",
         "label": "Key",
         "icon": "🔑"
        },
        {
         "id": "Bell",
         "label": "Bell",
         "icon": "🔔"
        }
       ],
       "slotPrefix": "Step ",
       "slotLabel": "Button",
       "slotsAria": "Secret entrance button order",
       "paletteAria": "Secret entrance buttons",
       "prompt": "Listen to the secret entrance instructions, then press the correct three buttons in order.",
       "listening": {
        "heading": "🎧 Agent Hoot’s Entrance Instructions",
        "label": "Entrance message",
        "kind": "speech",
        "text": "Press the bell first. Then press the star. Finish with the moon."
       },
       "options": [
        "Star",
        "Moon",
        "Key",
        "Bell"
       ],
       "answer": [
        "Bell",
        "Star",
        "Moon"
       ]
      }
     ]
    }
   },
   {
    "id": "spy-sounds",
    "interaction": {"family": "sequence", "allowRepeat": true, "instruction": "Tap the tones in the correct order.", "question": "Listen to the four secret tones. You can test each sound."},
    "title": "The Sound Laboratory",
    "story": "Three little machines make different secret sounds: a sleepy robot, a cheerful bird and a very confused doorbell. Agent Hoot asks you to remember their signals.",
    "after": "The machines beep together, and a hidden drawer opens. A note reveals that the school’s golden signal whistle has disappeared! Without it, nobody can begin the graduation ceremony.",
    "hints": [
     "Use the test buttons to compare Low, Middle and High before answering.",
     "The same sound can appear more than once in the four-tone pattern."
    ],
    "puzzle": {
     "type": "sequence",
     "presentation": "tone-pad",
     "prompt": "Listen to the four secret tones, then tap the matching buttons in order. You can test each sound button anytime.",
     "listening": {
      "heading": "🎧 Secret Machine Tones",
      "label": "Tone sequence",
      "kind": "tones",
      "tones": [
       "High",
       "Low",
       "Middle",
       "High"
      ]
     },
     "options": [
      "Low",
      "Middle",
      "High"
     ],
     "answer": [
      "High",
      "Low",
      "Middle",
      "High"
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "sequence",
       "presentation": "tone-pad",
       "prompt": "Listen to the four secret tones, then tap the matching buttons in order. You can test each sound button anytime.",
       "listening": {
        "heading": "🎧 Secret Machine Tones",
        "label": "Tone sequence",
        "kind": "tones",
        "tones": [
         "Low",
         "High",
         "Middle",
         "Low"
        ]
       },
       "options": [
        "Low",
        "Middle",
        "High"
       ],
       "answer": [
        "Low",
        "High",
        "Middle",
        "Low"
       ]
      },
      {
       "type": "sequence",
       "presentation": "tone-pad",
       "prompt": "Listen to the four secret tones, then tap the matching buttons in order. You can test each sound button anytime.",
       "listening": {
        "heading": "🎧 Secret Machine Tones",
        "label": "Tone sequence",
        "kind": "tones",
        "tones": [
         "Middle",
         "High",
         "Low",
         "High"
        ]
       },
       "options": [
        "Low",
        "Middle",
        "High"
       ],
       "answer": [
        "Middle",
        "High",
        "Low",
        "High"
       ]
      },
      {
       "type": "sequence",
       "presentation": "tone-pad",
       "prompt": "Listen to the four secret tones, then tap the matching buttons in order. You can test each sound button anytime.",
       "listening": {
        "heading": "🎧 Secret Machine Tones",
        "label": "Tone sequence",
        "kind": "tones",
        "tones": [
         "High",
         "Middle",
         "Low",
         "Middle"
        ]
       },
       "options": [
        "Low",
        "Middle",
        "High"
       ],
       "answer": [
        "High",
        "Middle",
        "Low",
        "Middle"
       ]
      }
     ]
    }
   },
   {
    "id": "spy-hallway",
    "title": "The Whispering Hallway",
    "story": "Agent Hoot discovers a message left by the school’s security guard. The hallway is full of identical doors. Listen carefully to find where the guard saw the missing whistle.",
    "after": "You reach a tiny security office. The guard is asleep with his hat over his eyes. Beside him is a secret radio message.",
    "hints": [
     "Follow one movement instruction at a time, and tap Listen again to hear each step.",
     "If you make a wrong turn, use Undo to step back without starting over."
    ],
    "puzzle": {
     "type": "maze",
     "orderedPath": true,
     "width": 5,
     "height": 5,
     "walls": [],
     "actor": "🕵️",
     "start": [
      1,
      1
     ],
     "end": [
      2,
      4
     ],
     "expectedMoves": [
      "right",
      "right",
      "down",
      "left",
      "down",
      "down"
     ],
     "prompt": "Listen to the security guard’s directions and follow them step by step on the 5 × 5 floor map.",
     "listening": {
      "heading": "🎧 Security Guard’s Directions",
      "label": "Hallway directions",
      "kind": "speech",
      "text": "Right, two steps. Down, one step. Left, one step. Down, two steps."
     }
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "maze",
       "orderedPath": true,
       "width": 5,
       "height": 5,
       "walls": [],
       "actor": "🕵️",
       "start": [
        0,
        1
       ],
       "end": [
        2,
        3
       ],
       "expectedMoves": [
        "right",
        "right",
        "right",
        "down",
        "down",
        "left"
       ],
       "prompt": "Listen to the security guard’s directions and follow them step by step on the 5 × 5 floor map.",
       "listening": {
        "heading": "🎧 Security Guard’s Directions",
        "label": "Hallway directions",
        "kind": "speech",
        "text": "Right, three steps. Down, two steps. Left, one step."
       }
      },
      {
       "type": "maze",
       "orderedPath": true,
       "width": 5,
       "height": 5,
       "walls": [],
       "actor": "🕵️",
       "start": [
        3,
        0
       ],
       "end": [
        2,
        3
       ],
       "expectedMoves": [
        "left",
        "left",
        "down",
        "down",
        "right",
        "down"
       ],
       "prompt": "Listen to the security guard’s directions and follow them step by step on the 5 × 5 floor map.",
       "listening": {
        "heading": "🎧 Security Guard’s Directions",
        "label": "Hallway directions",
        "kind": "speech",
        "text": "Left, two steps. Down, two steps. Right, one step. Down, one step."
       }
      }
     ]
    }
   },
   {
    "id": "spy-radio",
    "title": "The Radio Code",
    "story": "The security radio crackles. A message explains how to open the locker containing the next clue. Agent Hoot asks you to enter the code.",
    "after": "The locker opens.\n\nInside are three photographs of trainee spies and a recording from the lost-whistle investigation.",
    "hints": [
     "Start by listening for the first digit, then use it to calculate the second digit.",
     "Work out the last digit from the first digit as well, then check all three together."
    ],
    "puzzle": {
     "type": "code",
     "prompt": "Listen to the radio clues and work out the three-digit locker code.",
     "listening": {
      "heading": "🎧 Crackling Security Radio",
      "label": "Radio code clues",
      "kind": "speech",
      "text": "The first digit is four. The second digit is two more than the first. The last digit is half of the first."
     },
     "answer": "462"
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "code",
       "prompt": "Listen to the radio clues and work out the three-digit locker code.",
       "listening": {
        "heading": "🎧 Crackling Security Radio",
        "label": "Radio code clues",
        "kind": "speech",
        "text": "The first digit is six. The second digit is three more than the first. The last digit is half of the first."
       },
       "answer": "693"
      },
      {
       "type": "code",
       "prompt": "Listen to the radio clues and work out the three-digit locker code.",
       "listening": {
        "heading": "🎧 Crackling Security Radio",
        "label": "Radio code clues",
        "kind": "speech",
        "text": "The first digit is two. The second digit is three more than the first. The last digit is half of the first."
       },
       "answer": "251"
      },
      {
       "type": "code",
       "prompt": "Listen to the radio clues and work out the three-digit locker code.",
       "listening": {
        "heading": "🎧 Crackling Security Radio",
        "label": "Radio code clues",
        "kind": "speech",
        "text": "The first digit is six. The second digit is two more than the first. The last digit is half of the first."
       },
       "answer": "683"
      }
     ]
    }
   },
   {
    "id": "spy-investigation",
    "title": "The Missing Whistle",
    "story": "Three trainee spies were near the music room when the whistle disappeared. Someone heard an unusual sound and noticed a piece of clothing. Listen to the witnesses, then compare the suspects.",
    "after": "“I found the whistle on the floor and put it somewhere safe,” explains Agent Fox. He did not steal it, but he cannot remember his hiding place.\n\nLuckily, he left himself two voice reminders.",
    "hints": [
     "Listen to both Witness 1 and Witness 2 — each clue matches two spies.",
     "Only one trainee spy matches both witness clues at the same time."
    ],
    "puzzle": {
     "type": "inspection",
     "fixed": true,
     "displayMode": "inline",
     "prompt": "Listen to both witnesses and compare the three spies.",
     "listening": {
      "heading": "🎧 Witness Recordings",
      "clips": [
       {
        "id": "w1",
        "label": "Witness 1",
        "kind": "speech",
        "text": "I saw a spy wearing a red scarf near the music room."
       },
       {
        "id": "w2",
        "label": "Witness 2",
        "kind": "speech",
        "text": "I heard squeaky shoes just before the whistle disappeared."
       }
      ]
     },
     "objects": [
      {
       "id": "agent-fox",
       "label": "Fox",
       "icon": "🦊",
       "text": "Red scarf, squeaky shoes."
      },
      {
       "id": "agent-rabbit",
       "label": "Rabbit",
       "icon": "🐇",
       "text": "Red scarf, quiet shoes."
      },
      {
       "id": "agent-duck",
       "label": "Duck",
       "icon": "🦆",
       "text": "Blue scarf, squeaky shoes."
      }
     ],
     "fields": [
      {
       "id": "spy",
       "label": "Which spy should we talk to first?",
       "kind": "choice",
       "presentation": "compact",
       "options": [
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
         "id": "duck",
         "label": "Duck",
         "icon": "🦆"
        }
       ]
      }
     ],
     "answer": {
      "spy": "fox"
     }
    },
    "generator": {
     "fixed": true
    }
   },
   {
    "id": "spy-final",
    "title": "The Final Spy Mission",
    "story": "Agent Fox’s reminders contain the location of the whistle.\n\nListen to both messages, find the correct hiding place and recover it.",
    "after": "The golden whistle is recovered!\n\nAgent Hoot announces that graduation can begin.",
    "hints": [
     "One reminder tells you the box color, and the other tells you the symbol above it.",
     "Find the one box that matches both reminders together."
    ],
    "puzzle": {
     "type": "choice",
     "shuffleChoices": true,
     "prompt": "Listen to both of Agent Fox’s voice reminders and choose the hiding place with the golden whistle.",
     "listening": {
      "heading": "🎧 Agent Fox’s Voice Reminders",
      "clips": [
       {
        "id": "r1",
        "label": "Reminder 1",
        "kind": "speech",
        "text": "The whistle is inside a blue box."
       },
       {
        "id": "r2",
        "label": "Reminder 2",
        "kind": "speech",
        "text": "Look beneath the moon."
       }
      ]
     },
     "options": [
      "A",
      "B",
      "C",
      "D"
     ],
     "answers": [
      "C"
     ],
     "choiceCards": [
      {
       "value": "A",
       "label": "A · Blue box under star",
       "illustration": "hiding-box",
       "boxColor": "blue",
       "symbol": "star"
      },
      {
       "value": "B",
       "label": "B · Red box under star",
       "illustration": "hiding-box",
       "boxColor": "red",
       "symbol": "star"
      },
      {
       "value": "C",
       "label": "C · Blue box under moon",
       "illustration": "hiding-box",
       "boxColor": "blue",
       "symbol": "moon"
      },
      {
       "value": "D",
       "label": "D · Red box under moon",
       "illustration": "hiding-box",
       "boxColor": "red",
       "symbol": "moon"
      }
     ]
    },
    "generator": {
     "fixed": true,
     "variants": [
      {
       "type": "choice",
       "shuffleChoices": true,
       "prompt": "Listen to both of Agent Fox’s voice reminders and choose the hiding place with the golden whistle.",
       "listening": {
        "heading": "🎧 Agent Fox’s Voice Reminders",
        "clips": [
         {
          "id": "r1",
          "label": "Reminder 1",
          "kind": "speech",
          "text": "The whistle is inside a blue box."
         },
         {
          "id": "r2",
          "label": "Reminder 2",
          "kind": "speech",
          "text": "Look beneath the star."
         }
        ]
       },
       "options": [
        "A",
        "B",
        "C",
        "D"
       ],
       "answers": [
        "A"
       ],
       "choiceCards": [
        {
         "value": "A",
         "label": "A · Blue box under star",
         "illustration": "hiding-box",
         "boxColor": "blue",
         "symbol": "star"
        },
        {
         "value": "B",
         "label": "B · Red box under star",
         "illustration": "hiding-box",
         "boxColor": "red",
         "symbol": "star"
        },
        {
         "value": "C",
         "label": "C · Blue box under moon",
         "illustration": "hiding-box",
         "boxColor": "blue",
         "symbol": "moon"
        },
        {
         "value": "D",
         "label": "D · Red box under moon",
         "illustration": "hiding-box",
         "boxColor": "red",
         "symbol": "moon"
        }
       ]
      },
      {
       "type": "choice",
       "shuffleChoices": true,
       "prompt": "Listen to both of Agent Fox’s voice reminders and choose the hiding place with the golden whistle.",
       "listening": {
        "heading": "🎧 Agent Fox’s Voice Reminders",
        "clips": [
         {
          "id": "r1",
          "label": "Reminder 1",
          "kind": "speech",
          "text": "The whistle is inside a red box."
         },
         {
          "id": "r2",
          "label": "Reminder 2",
          "kind": "speech",
          "text": "Look beneath the star."
         }
        ]
       },
       "options": [
        "A",
        "B",
        "C",
        "D"
       ],
       "answers": [
        "B"
       ],
       "choiceCards": [
        {
         "value": "A",
         "label": "A · Blue box under star",
         "illustration": "hiding-box",
         "boxColor": "blue",
         "symbol": "star"
        },
        {
         "value": "B",
         "label": "B · Red box under star",
         "illustration": "hiding-box",
         "boxColor": "red",
         "symbol": "star"
        },
        {
         "value": "C",
         "label": "C · Blue box under moon",
         "illustration": "hiding-box",
         "boxColor": "blue",
         "symbol": "moon"
        },
        {
         "value": "D",
         "label": "D · Red box under moon",
         "illustration": "hiding-box",
         "boxColor": "red",
         "symbol": "moon"
        }
       ]
      },
      {
       "type": "choice",
       "shuffleChoices": true,
       "prompt": "Listen to both of Agent Fox’s voice reminders and choose the hiding place with the golden whistle.",
       "listening": {
        "heading": "🎧 Agent Fox’s Voice Reminders",
        "clips": [
         {
          "id": "r1",
          "label": "Reminder 1",
          "kind": "speech",
          "text": "The whistle is inside a red box."
         },
         {
          "id": "r2",
          "label": "Reminder 2",
          "kind": "speech",
          "text": "Look beneath the moon."
         }
        ]
       },
       "options": [
        "A",
        "B",
        "C",
        "D"
       ],
       "answers": [
        "D"
       ],
       "choiceCards": [
        {
         "value": "A",
         "label": "A · Blue box under star",
         "illustration": "hiding-box",
         "boxColor": "blue",
         "symbol": "star"
        },
        {
         "value": "B",
         "label": "B · Red box under star",
         "illustration": "hiding-box",
         "boxColor": "red",
         "symbol": "star"
        },
        {
         "value": "C",
         "label": "C · Blue box under moon",
         "illustration": "hiding-box",
         "boxColor": "blue",
         "symbol": "moon"
        },
        {
         "value": "D",
         "label": "D · Red box under moon",
         "illustration": "hiding-box",
         "boxColor": "red",
         "symbol": "moon"
        }
       ]
      }
     ]
    }
   }
  ]
 };
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
