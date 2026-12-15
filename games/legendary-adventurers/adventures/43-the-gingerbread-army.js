(function(root){'use strict';
const adventure={
  "id": 43,
  "rating": "Adventurer",
  "title": "The Gingerbread Army",
  "subtitle": "Stop an army of mischievous cookies before they eat the kingdom.",
  "icon": "🍪",
  "color": "#be557c",
  "guide": "Peppermint Pip",
  "ending": "The gingerbread soldiers stop marching. Their tiny general salutes the Chocolate King. “Your Majesty, we surrender!” The king smiles. “Excellent. Who would like a cookie?”\n\nEvery soldier screams and runs away. “Ordinary cookies!” calls the king. “I meant ordinary cookies!” The general peeks out from behind a teapot. “We’ll just have the milk.”",
  "scenes": [
   {
    "id": "candies",
    "title": "The Gingerbread Invasion",
    "story": "An army of gingerbread cookies has escaped from the royal kitchen! “LEFT CRUMB! RIGHT CRUMB!” shouts their tiny general. The soldiers march toward the palace, stealing sweets along the way.\n\nPip must light six candy lanterns to open a shortcut and catch them.",
    "puzzle": {
     "type": "number",
     "prompt": "There are 18 candies and 6 lanterns. Put the same number in each. How many per lantern?",
     "answer": 3
    },
    "after": "The lanterns light a trail of tiny cookie footprints. One soldier marches straight into a lamppost. “Watch where you’re standing!” he tells it. Pip follows the crumbs to three passages.",
    "generator": {
     "base": {
      "kind": "candies",
      "namespace": "5:0",
      "guide": "Peppermint Pip",
      "instructionSequence": false
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "context": [
       "candies",
       "lantern bags"
      ],
      "candy": true,
      "namespace": "5:candies",
      "guide": "Peppermint Pip"
     }
    }
   },
   {
    "id": "gingerbread-trail",
    "title": "The Gingerbread Signal",
    "story": "The gingerbread soldiers dash behind a sugar wall. Pip spots the royal pantry’s signal lamp beyond it.\n\n“If I light that lamp, the pantry gate will open!” Three dusty mirrors can carry the beam around the wall.",
    "after": "The signal lamp lights up, and the pantry gate swings open. Pip hurries through.\n\nCLICK! A gingerbread guard slams the pantry’s password lock. “No spoons allowed!”",
    "generator": {
     "fixed": true
    },
    "puzzle": {
     "type": "reflector-relay",
     "fixed": true,
     "width": 5,
     "height": 5,
     "source": [
      0,
      4
     ],
     "direction": [
      1,
      0
     ],
     "receiver": [
      4,
      3
     ],
     "reflectors": [
      {
       "id": "A",
       "position": [
        2,
        4
       ],
       "initial": "\\"
      },
      {
       "id": "B",
       "position": [
        2,
        1
       ],
       "initial": "/"
      },
      {
       "id": "C",
       "position": [
        4,
        1
       ],
       "initial": "/"
      }
     ],
     "prompt": "Turn the mirrors, then test the beam. Carry the signal from the transmitter to the pantry lamp.",
     "activityHints": [
      "Follow the beam from the transmitter to the first mirror.",
      "A mirror turns the beam through a right angle. Look ahead to the next mirror or lamp."
     ]
    },
    "stateVersion": 1
   },
   {
    "id": "memory",
    "title": "The Royal Pantry Password",
    "story": "The pantry door needs a secret three-letter word. Its recipe cards hold the clues.\n\nFrom inside comes a tiny voice: “No grown-ups! Or spoons!”",
    "puzzle": {
     "type": "word-detective",
     "answer": "jam",
     "clues": [
      {
       "guess": "ham",
       "exact": 2,
       "misplaced": 0
      },
      {
       "guess": "jar",
       "exact": 2,
       "misplaced": 0
      },
      {
       "guess": "hen",
       "exact": 0,
       "misplaced": 0
      },
      {
       "guess": "bed",
       "exact": 0,
       "misplaced": 0
      }
     ],
     "story": "The pantry door has a secret three-letter word. Its recipe cards hold the clues.",
     "prompt": "Find the three-letter English word. Each clue counts letters in the right spot and matching letters in a different spot. A letter is counted only once. Use every clue together."
    },
    "after": "Inside, Pip finds a note from the royal baker: “The cookies stole three magical sweets from the Chocolate King’s crown. The damaged crown is bringing the gingerbread to life! Put the sweets back to stop the enchantment.”\n\nThe army has retreated behind two locked candy vaults. A goblin’s key stall stands outside.",
    "generator": {
     "base": {
      "kind": "",
      "namespace": "5:1",
      "guide": "Peppermint Pip",
      "instructionSequence": false
     },
     "variation": {
      "family": "variety",
      "kind": "word",
      "namespace": "5:memory",
      "level": 1
     },
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "5:memory",
      "guide": "Peppermint Pip"
     }
    }
   },
   {
    "id": "goblin-market",
    "title": "The Goblin’s Two Keys",
    "story": "“Two vaults, two keys,” says the goblin. “And absolutely NO paying in crumbs.”\n\nPip opens the expedition’s gem purse. Trade carefully to get both keys.",
    "after": "CLACK! CLACK! Both vaults open. The cookies race through a fountain, leaving it clogged with sticky candy. A soldier writes WE WERE NEVER HERE in the syrup.",
    "puzzle": {
     "type": "reasoning",
     "roomID": "goblin-market"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "25:0",
      "guide": "Mango the monkey",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "25:goblin-market",
      "guide": "Mango the monkey"
     }
    }
   },
   {
    "id": "goblin-market-followup-1",
    "title": "The Sticky Candy Fountain",
    "story": "The fountain blocks the way to the royal kitchen. Exactly two litres of water will wash the sticky candy away.\n\nPip finds two unmarked containers. “Let’s clear this without flooding the sweets!”",
    "after": "The measured water washes the fountain clear. Behind it is the entrance to the royal kitchen.\n\nA gingerbread guard stands beside a magical number lock, chewing its instructions.",
    "puzzle": {
     "type": "jug",
     "fixed": true,
     "capacities": [
      4,
      3
     ],
     "initial": [
      0,
      0
     ],
     "operations": [
      "fill",
      "empty",
      "pour"
     ],
     "goal": {
      "container": 0,
      "amount": 2
     },
     "prompt": "Container A holds 4 liters, and container B holds 3 liters. Your goal is to get exactly 2 liters in container A.\n\nYou may fill either container, empty it, or pour water from one container into the other. When pouring, continue until one container is empty or the other is full.",
     "activityHints": [
      "Try making a useful leftover.",
      "A full smaller container cannot fill the larger one on its own.",
      "Compare the water left over with the empty space in the other container."
     ]
    },
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "goblin-market-followup-2",
    "title": "The Ridiculous Kitchen Lock",
    "story": "“I thought it was a wafer,” says the guard, spitting out a soggy corner of the instructions.\n\nPip can still read the number cards. Make the lock’s number to enter the kitchen.",
    "after": "The kitchen lock opens! In a mixing bowl, Pip finds the stolen lollipop, gummy bear and chocolate.\n\nOutside, the army is escaping across the rainbow bridge toward the palace. Pip needs to get there first.",
    "puzzle": {
     "type": "expression",
     "fixed": true,
     "prompt": "Use 2, 3, 4 once each to make 18. You may use +, −, ×, ÷ and brackets.",
     "operands": [
      2,
      3,
      4
     ],
     "target": 18,
     "solution": "(2+4)*3"
    },
    "generator": {
     "base": {
      "kind": "",
      "namespace": "25:2",
      "guide": "Mango the monkey",
      "instructionSequence": true
     },
     "solo": {},
     "variation": null,
     "arithmetic": {
      "kind": "math",
      "candy": false,
      "namespace": "25:goblin-market-followup-2",
      "guide": "Mango the monkey"
     }
    }
   },
   {
    "id": "rainbow",
    "interaction": {"family": "sequence", "instruction": "Tap the colors in the new order.", "question": "Apply the rules to the starting row."},
    "title": "The Rainbow Escape",
    "story": "The enchanted shortcut rearranges the rainbow’s lights. Pip must predict the new order before the army reaches the palace.\n\nBelow, the general shouts, “One, two, three, BISCUIT!”",
    "puzzle": {
     "type": "sequence",
     "fixed": true,
     "presentation": "rainbow-bridge",
     "allowRepeat": true,
     "prompt": "The rainbow shortcut applies the rules in order. Tap the six colors that will light the bridge.",
     "startColors": [
      "Orange",
      "Blue",
      "Green",
      "Red",
      "Yellow",
      "Purple"
     ],
     "rules": [
      "Reverse the row.",
      "Change every Blue to Yellow. Leave every other color alone."
     ],
     "options": [
      "Orange",
      "Blue",
      "Green",
      "Red",
      "Yellow",
      "Purple"
     ],
     "answer": [
      "Purple",
      "Yellow",
      "Red",
      "Green",
      "Yellow",
      "Orange"
     ],
     "activityHints": [
      "Apply Rule 1 first: write the starting row backward from Purple to Orange.",
      "Apply Rule 2 to that reversed row: replace every Blue with Yellow and leave every other color alone."
     ]
    },
    "after": "The colors blaze, carrying Pip over the marching army and straight to the palace. The Chocolate King lifts his damaged crown. Three empty spaces glow. “My emergency snacks!” he cries. “You found them!”",
    "generator": {
     "fixed": true
    },
    "stateVersion": 2
   },
   {
    "id": "party",
    "interaction": {"family": "placement", "instruction": "Match each sweet with its correct spot.", "question": ""},
    "title": "The Chocolate King’s Crown",
    "story": "Pip reaches the king just before the cookies.\n\nThe three magical sweets belong in the crown’s empty spaces. Put them back correctly to end the runaway enchantment.",
    "puzzle": {
     "type": "small-assignment",
     "prompt": "Put each sweet in its correct place to break the spell.",
     "pieces": [
      {
       "id": "chocolate",
       "label": "Chocolate",
       "icon": "🍫"
      },
      {
       "id": "lollipop",
       "label": "Lollipop",
       "icon": "🍭"
      },
      {
       "id": "gummy",
       "label": "Gummy bear",
       "icon": "gummy"
      }
     ],
     "spaces": [
      "Top",
      "Left",
      "Right"
     ],
     "answer": [
      "lollipop",
      "gummy",
      "chocolate"
     ],
     "factClues": [
      "The lollipop goes higher than both other sweets.",
      "The chocolate goes to the right of the gummy bear."
     ],
     "activityHints": [
      "Which space is higher than the other two?",
      "Imagine the remaining sweets sitting beside each other. Check which one belongs on the right."
     ],
     "activityVersion": "reflection-a|5:party",
     "fixed": true,
     "placementTarget": "a space in the crown",
     "paletteLabel": "Choose a sweet"
    },
    "after": "The crown shines steadily again. Its magic settles, and every gingerbread soldier stops marching.\n\nTheir tiny general steps forward to speak.",
    "generator": {
     "fixed": true
    }
   }
  ],
  "storySequence": true
};
if(typeof module!=='undefined')module.exports=adventure;
else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
