(function(root){
'use strict';
// Story definitions are enabled only after the shared migration gate is verified.
const scenes={
 "22": {
  "delivery-clues": {
   "title": "The Mixed-Up Packages",
   "story": "“BETA!” shouts the baker. “I ordered strawberries, not muddy boots!”\n\nThe doctor gets a birthday cake. The mayor gets a squeaky rubber duck.\n\nBeta checks his list. “But it says everything was delivered perfectly!”",
   "after": "All three wrong packages came from the blue shed.\n\n“Let’s look inside,” says Beta.",
   "puzzle": {
    "type": "inspection",
    "fixed": true,
    "prompt": "Where should Beta look for more clues?",
    "objects": [
     {
      "id": "boots-box",
      "label": "Baker’s box",
      "icon": "📦",
      "text": "Muddy boots! The box has these two marks.",
      "marks": [
       {
        "label": "Purple star",
        "color": "#7746ab",
        "kind": "star",
        "symbol": "★"
       },
       {
        "label": "Yellow ribbon",
        "color": "#b58710",
        "kind": "ribbon",
        "symbol": "★"
       }
      ]
     },
     {
      "id": "cake-box",
      "label": "Doctor’s box",
      "icon": "🎂",
      "text": "A birthday cake, with the same two marks on its box.",
      "marks": [
       {
        "label": "Purple star",
        "color": "#7746ab",
        "kind": "star",
        "symbol": "★"
       },
       {
        "label": "Yellow ribbon",
        "color": "#b58710",
        "kind": "ribbon",
        "symbol": "★"
       }
      ]
     },
     {
      "id": "duck-box",
      "label": "Mayor’s box",
      "icon": "🦆",
      "text": "A squeaky rubber duck! Its box has these marks too.",
      "marks": [
       {
        "label": "Purple star",
        "color": "#7746ab",
        "kind": "star",
        "symbol": "★"
       },
       {
        "label": "Yellow ribbon",
        "color": "#b58710",
        "kind": "ribbon",
        "symbol": "★"
       }
      ]
     },
     {
      "id": "notebook",
      "label": "Delivery notebook",
      "icon": "📓",
      "text": "Each shed uses its own pair of marks.",
      "records": [
       {
        "label": "Blue shed",
        "marks": [
         {
          "label": "Purple star",
          "color": "#7746ab",
          "kind": "star",
          "symbol": "★"
         },
         {
          "label": "Yellow ribbon",
          "color": "#b58710",
          "kind": "ribbon",
          "symbol": "★"
         }
        ]
       },
       {
        "label": "Red shed",
        "marks": [
         {
          "label": "Purple star",
          "color": "#7746ab",
          "kind": "star",
          "symbol": "★"
         },
         {
          "label": "Blue ribbon",
          "color": "#276ca6",
          "kind": "ribbon",
          "symbol": "★"
         }
        ]
       },
       {
        "label": "Green shed",
        "marks": [
         {
          "label": "Red star",
          "color": "#bc4747",
          "kind": "star",
          "symbol": "★"
         },
         {
          "label": "Yellow ribbon",
          "color": "#b58710",
          "kind": "ribbon",
          "symbol": "★"
         }
        ]
       }
      ]
     },
     {
      "id": "receipt",
      "label": "Shopping receipt",
      "icon": "🧾",
      "text": "Apples, pencils and jam."
     },
     {
      "id": "calendar",
      "label": "Calendar",
      "icon": "📅",
      "text": "The mayor’s birthday is Saturday. The duck race is Sunday."
     }
    ],
    "fields": [
     {
      "id": "shed",
      "label": "Which shed?",
      "kind": "choice",
      "options": [
       {
        "id": "red",
        "label": "Red shed",
        "icon": "🏠"
       },
       {
        "id": "green",
        "label": "Green shed",
        "icon": "🏠"
       },
       {
        "id": "blue",
        "label": "Blue shed",
        "icon": "🏠"
       }
      ]
     }
    ],
    "answer": {
     "shed": "blue"
    },
    "hints": [
     "What do the wrong boxes have in common?",
     "Compare both marks with the delivery notebook."
    ]
   }
  },
  "robot-rescue": {
   "title": "Beta Can’t Turn Right",
   "story": "Beta’s delivery bag is across a wall at the blue shed.\n\nHis right-turn button squeaks. “Oh dear. Forward and left still work!”",
   "after": "Inside the bag is a note: Pip found some loose address labels this morning.\n\n“Pip always walks the same route,” says Beta. “We can catch him at a stop.”",
   "instruction": "Help Beta reach the delivery bag. Use forward steps and left turns, then count your own left turns.",
   "widgetCopy": {
    "robotGoal": "Delivery bag",
    "robotInstruction": "Guide Beta to the delivery bag using as few commands as possible. Beta starts facing right and can only move forward or turn left."
   }
  },
  "patrol-clock": {
   "title": "Catch That Robot!",
   "story": "Pip walks the same route every day.\n\nPip will take 23 moves before Beta meets him. Which stop should Beta choose?",
   "after": "“Some labels fell off this morning,” says Pip. “I stuck them back wherever a label was missing.”\n\nHe gives Beta the key to the delivery room.",
   "instruction": "Pip starts at A before any moves. Find his stop after 23 moves."
  },
  "robot-rescue-followup-1": {
   "title": "Lights in the Delivery Room",
   "story": "The delivery room is dark. Pip points to some toy-like light tiles.\n\n“Turn these until the line from the battery reaches the lamp.”",
   "after": "The lights come on. Beta sees returned parcels on a shelf—and an open lunchbox.",
   "widgetCopy": {
    "circuitIn": "🔋 Battery · tile 1",
    "circuitOut": "💡 Lamp · tile 9"
   },
   "presentationReplacements": [
    [
     "rune tiles",
     "light tiles"
    ],
    [
     "IN on the left",
     "the battery on the left"
    ],
    [
     "OUT on the right",
     "the lamp on the right"
    ]
   ]
  },
  "robot-rescue-followup-2": {
   "title": "The Returned Parcels",
   "story": "The returned parcels have number tags.\n\nBeta carries them to the table. Study their numbers, then cover them and put the tags back in the same order.",
   "after": "A loose label flutters out of a parcel. There is a sticky red mark on it."
  },
  "sticky-mystery": {
   "title": "The Sticky Mystery",
   "story": "The boxes, labels and lunchbox are on the table.\n\nPip reminds Beta, “I put the loose labels wherever a label was missing.”\n\nWhat happened at lunchtime?",
   "after": "The jam stuck to the labels and lifted them off. Pip put them back on the wrong boxes.\n\n“Oh! I thought those were the crunchy bits!” says Pip.",
   "puzzle": {
    "type": "inspection",
    "fixed": true,
    "prompt": "Work out both parts of the mystery.",
    "objects": [
     {
      "id": "lunchbox",
      "label": "Open lunchbox",
      "icon": "🥪",
      "text": "An open jam sandwich has scraps of paper stuck to its jam."
     },
     {
      "id": "labels",
      "label": "Loose labels",
      "icon": "🏷️",
      "text": "Red sticky jam marks cover the labels. One has a torn corner."
     },
     {
      "id": "morning-photo",
      "label": "Morning photograph",
      "icon": "📷",
      "text": "The jam side of the open sandwich is touching the address labels on the packages."
     },
     {
      "id": "packing-book",
      "label": "Packing notebook",
      "icon": "📓",
      "text": "Before lunch, all five boxes were packed correctly:\nStrawberries → baker. Bandages → doctor. Cake → mayor. Boots → gardener. Rubber duck → toy shop."
     },
     {
      "id": "wastebasket",
      "label": "Wastebasket",
      "icon": "🗑️",
      "text": "A banana peel, a pencil shaving and a blue ribbon."
     },
     {
      "id": "pip-photo",
      "label": "Pip’s photograph",
      "icon": "🤖",
      "text": "Pip is wearing a very big yellow hat."
     },
     {
      "id": "delivery-list",
      "label": "Delivery list",
      "icon": "📋",
      "text": "Beta took every box to the name written on its address label."
     },
     {
      "id": "clock",
      "label": "Lunch clock",
      "icon": "🕛",
      "text": "The clock shows 12."
     },
     {
      "id": "pip-note",
      "label": "Pip’s reminder",
      "icon": "💬",
      "text": "“I put the loose labels wherever a label was missing.”"
     }
    ],
    "fields": [
     {
      "id": "mixup",
      "label": "What went wrong?",
      "kind": "choice",
      "options": [
       {
        "id": "packed",
        "label": "The wrong contents were packed",
        "icon": "📦"
       },
       {
        "id": "ignored",
        "label": "Beta ignored the addresses",
        "icon": "🤖"
       },
       {
        "id": "labels",
        "label": "Labels went back on the wrong boxes",
        "icon": "🏷️"
       }
      ]
     },
     {
      "id": "cause",
      "label": "What made the labels come off?",
      "kind": "choice",
      "options": [
       {
        "id": "wind",
        "label": "Wind",
        "icon": "💨"
       },
       {
        "id": "jam",
        "label": "Strawberry jam",
        "icon": "🍓"
       },
       {
        "id": "rain",
        "label": "Rain",
        "icon": "🌧️"
       }
      ]
     }
    ],
    "answer": {
     "mixup": "labels",
     "cause": "jam"
    },
    "hints": [
     "Were the boxes packed correctly at first?",
     "Compare the sandwich with the marks on the labels."
    ],
    "reveal": [
     {
      "icon": "🥪📦",
      "text": "The jam touches the paper labels."
     },
     {
      "icon": "🥪🏷️",
      "text": "The sticky sandwich lifts the labels away."
     },
     {
      "icon": "🤖📦",
      "text": "Pip puts the loose labels on the wrong boxes."
     }
    ]
   }
  },
  "correct-deliveries": {
   "title": "Special Delivery",
   "story": "“Now we can put everything right!” says Beta.\n\nMatch each package to the customer who needs it.",
   "after": "Beta finds a box addressed to him: a beautiful yellow hat!\n\nHe puts it on. QUACK! An extra tiny toy duck pops out.\n\n“Perfect delivery!” says Beta. “QUACK!” says the hat.",
   "puzzle": {
    "type": "small-assignment",
    "fixed": true,
    "layout": "slots",
    "activityVersion": "merger-v1|correct-deliveries",
    "prompt": "Give each customer the package they need.",
    "paletteLabel": "Choose a package",
    "placementInstruction": "Choose a package, then tap a customer.",
    "pieces": [
     {
      "id": "boots",
      "label": "Boots",
      "icon": "🥾"
     },
     {
      "id": "cake",
      "label": "Cake",
      "icon": "🎂"
     },
     {
      "id": "strawberries",
      "label": "Strawberries",
      "icon": "🍓"
     },
     {
      "id": "duck",
      "label": "Rubber duck",
      "icon": "🦆"
     },
     {
      "id": "bandages",
      "label": "Bandages",
      "icon": "🩹"
     }
    ],
    "spaces": [
     "Baker",
     "Doctor",
     "Mayor",
     "Gardener",
     "Toy shopkeeper"
    ],
    "answer": [
     "strawberries",
     "bandages",
     "cake",
     "boots",
     "duck"
    ],
    "factClues": [
     "The baker needs fresh fruit for cupcakes.",
     "The doctor treats little cuts.",
     "The mayor needs a birthday dessert to share.",
     "The gardener’s shoes are wet.",
     "The toy shopkeeper needs a squeaky toy."
    ],
    "activityHints": [
     "Read what each customer needs.",
     "Compare a package with the job it could do."
    ]
   }
  }
 }
};
function apply(campaigns,snapshot,plans){
 for(const p of plans){const old=snapshot.find(c=>c.id===p.host),chapters=p.chapters.map(entry=>{
  let scene;if(entry.from){const source=snapshot.find(c=>c.id===entry.from.adventure),index=source.scenes.findIndex(s=>s.id===entry.from.scene);scene=structuredClone(source.scenes[index]);scene.generationSource={adventure:source.id,scene:scene.id,index};}else scene={id:entry.scene,reward:0,puzzle:{type:'inspection',fixed:true}};
  const copy=scenes[p.host]?.[entry.scene];if(!copy)throw Error('Missing consolidation chapter '+p.host+':'+entry.scene);
  return{...scene,...copy,id:entry.scene,authored:true};
 });
 const merged={...structuredClone(old),title:p.title,subtitle:p.subtitle,guide:p.guide,history:chapters[0].story,ending:chapters.at(-1).after,scenes:chapters,max:[p.host,...p.retired].reduce((n,id)=>n+snapshot.find(c=>c.id===id).max,0),consolidationVersion:1,storySequence:true};delete merged.legacySceneCount;
 campaigns[campaigns.findIndex(c=>c.id===p.host)]=merged;
 }
 return campaigns;
}
const api={scenes,apply};if(typeof module!=='undefined')module.exports=api;else root.AdventureMergerContent=api;
})(typeof window!=='undefined'?window:globalThis);
