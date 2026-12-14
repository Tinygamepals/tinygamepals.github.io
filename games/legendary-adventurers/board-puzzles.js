(function(root){'use strict';
const records=[
  {
    "id": "rune-floor",
    "title": "Rune Floor Workshop",
    "tier": "Explorer",
    "icon": "🧩",
    "mechanic": "tile_placement",
    "instruction": "Cover the rune floor with every piece, leaving no gaps or overlaps.",
    "data": {
      "board": [
        "...",
        "..."
      ],
      "pieces": {
        "L": [
          [
            0,
            0
          ],
          [
            0,
            1
          ],
          [
            1,
            1
          ]
        ],
        "I": [
          [
            0,
            0
          ],
          [
            1,
            0
          ]
        ],
        "dot": [
          [
            0,
            0
          ]
        ]
      },
      "coordinates": "zero-based x,y"
    }
  },
  {
    "id": "ghost-mirror",
    "title": "Oliver’s Mirror Mail",
    "tier": "Explorer",
    "icon": "🪞",
    "mechanic": "arrow_reflection",
    "instruction": "The mirror stands to the right of the arrow card. Which row is its exact reflection?",
    "data": {
      "row": [
        "→",
        "↑",
        "↓"
      ],
      "options": [
        [
          "↓",
          "↑",
          "←"
        ],
        [
          "↓",
          "↑",
          "→"
        ],
        [
          "←",
          "↑",
          "↓"
        ]
      ]
    }
  },
  {
    "id": "lava-crossing",
    "title": "The Sleepy Volcano Trail",
    "tier": "Adventurer",
    "icon": "🌋",
    "mechanic": "weighted_path",
    "instruction": "Plan a trail from the paw to the flag, moving right or down. Each new tile uses its number of energy. Find the gentlest route.",
    "data": {
      "grid": [
        [
          0,
          4,
          1
        ],
        [
          1,
          1,
          5
        ],
        [
          4,
          1,
          1
        ]
      ],
      "start": [
        0,
        0
      ],
      "end": [
        2,
        2
      ]
    }
  },
  {
    "id": "robot-rescue",
    "title": "Beta’s Left-Turn Delivery",
    "tier": "Adventurer",
    "icon": "🤖",
    "mechanic": "restricted_navigation",
    "instruction": "Guide Beta to the medicine with the fewest commands. Beta faces right at first and can only go forward or turn left.",
    "data": {
      "grid": [
        "...",
        ".#.",
        "S#G"
      ],
      "start": [
        0,
        2
      ],
      "goal": [
        2,
        2
      ],
      "facing": "E"
    }
  },
  {
    "id": "carpet-clues",
    "title": "Whiskers’ Rug Mystery",
    "tier": "Adventurer",
    "icon": "🗝️",
    "mechanic": "layer_order",
    "instruction": "Plan a top-to-bottom rug-lifting order. A rug must be uncovered before it can lift. The key waits underneath them all.",
    "data": {
      "bottomToTop": [
        "moon",
        "star",
        "sun",
        "leaf"
      ],
      "rectangles": {
        "moon": [
          0,
          0,
          4,
          4
        ],
        "star": [
          1,
          1,
          4,
          4
        ],
        "sun": [
          2,
          2,
          4,
          4
        ],
        "leaf": [
          3,
          3,
          4,
          4
        ]
      }
    }
  },
  {
    "id": "sky-castle",
    "title": "Coral’s Sky Camera",
    "tier": "Explorer",
    "icon": "🪸",
    "mechanic": "top_view",
    "instruction": "Coral photographs the towers from directly above. Tap every square that would have a tower in the photo.",
    "data": {
      "heights": [
        [
          2,
          0,
          1
        ],
        [
          0,
          3,
          0
        ],
        [
          1,
          1,
          0
        ]
      ]
    }
  },
  {
    "id": "goblin-market",
    "title": "The Goblin Key Shop",
    "tier": "Adventurer",
    "icon": "🛒",
    "mechanic": "resource_exchange",
    "instruction": "Trade your gems into coins, then trade coins into keys. Make as many keys as the stall allows. Leftover coins are fine.",
    "data": {
      "inventory": {
        "emerald": 3,
        "silver": 1,
        "key": 0
      },
      "rules": [
        [
          1,
          "emerald",
          2,
          "silver"
        ],
        [
          3,
          "silver",
          1,
          "key"
        ]
      ]
    }
  },
  {
    "id": "dragon-scale",
    "title": "Pickles’ Feather Balance",
    "tier": "Adventurer",
    "icon": "⚖️",
    "mechanic": "balance",
    "instruction": "Use the balance rules below to work out how many feathers would balance two suns and one moon. Type your answer.",
    "data": {
      "moon": 2,
      "sun": 3
    }
  },
  {
    "id": "carnival-parade",
    "title": "The Animal Parade",
    "tier": "Adventurer",
    "icon": "🎪",
    "mechanic": "ordering",
    "instruction": "Arrange the four animals into a parade that follows every clue below.",
    "data": {
      "characters": [
        "Fox",
        "Owl",
        "Frog",
        "Cat"
      ]
    }
  },
  {
    "id": "color-cauldron",
    "title": "The Shape-Safe Cauldron",
    "tier": "Adventurer",
    "icon": "🫧",
    "mechanic": "sequential_transform",
    "instruction": "Work out the final rune row after all three spells below. Paint your prediction.",
    "data": {
      "initial": [
        "red",
        "green",
        "blue",
        "red",
        "blue"
      ],
      "steps": [
        "swap red/blue simultaneously",
        "green to yellow",
        "swap first/last"
      ]
    }
  },
  {
    "id": "star-chart",
    "title": "The Sea-Star Message",
    "tier": "Explorer",
    "icon": "⭐",
    "mechanic": "coordinate_decode",
    "instruction": "Decode the sea-star message by tapping the chart squares in the coordinate order shown below.",
    "data": {
      "columns": "ABC",
      "rows": [
        1,
        2,
        3
      ],
      "grid": [
        "SOM",
        "EAP",
        "RNT"
      ],
      "coordinates": [
        "A1",
        "A2",
        "B2"
      ]
    }
  },
  {
    "id": "clock-portal",
    "title": "The Clockwork Picnic Portal",
    "tier": "Explorer",
    "icon": "🕰️",
    "mechanic": "clock",
    "instruction": "The portal opens 90 minutes after seven o’clock. Move the clock to opening time.",
    "data": {
      "start": "07:00",
      "minutes": 90
    }
  },
  {
    "id": "frost-fold",
    "title": "The Frost Paper Workshop",
    "tier": "Expert",
    "icon": "❄️",
    "mechanic": "fold_unfold",
    "instruction": "Use the folded-sheet clues below to mark every hole on the unfolded sheet.",
    "data": {
      "size": 6,
      "holes": [
        [
          0,
          1
        ],
        [
          2,
          0
        ]
      ],
      "coordinates": "zero-based x,y from top left"
    }
  },
  {
    "id": "ghost-swap",
    "title": "The Ghost’s Mixed-Up Seats",
    "tier": "Expert",
    "icon": "👻",
    "mechanic": "reverse_swaps",
    "instruction": "Work backward from the final seats and the swaps below to recover the starting order.",
    "data": {
      "final": [
        "Owl",
        "Fox",
        "Cat",
        "Bat"
      ],
      "swaps": [
        [
          1,
          4
        ],
        [
          2,
          3
        ],
        [
          1,
          2
        ]
      ]
    }
  },
  {
    "id": "tower-network",
    "title": "The Three-Rune Tower Network",
    "tier": "Legendary",
    "icon": "🏯",
    "mechanic": "graph_coloring",
    "instruction": "Give every tower a rune. Towers linked by a wire need different runes. Use as few rune types as possible.",
    "data": {
      "nodes": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "edges": [
        "AB",
        "BC",
        "CA",
        "CD",
        "DE",
        "EC"
      ],
      "colors": [
        "sun",
        "moon",
        "leaf",
        "star"
      ]
    }
  },
  {
    "id": "stone-bridge",
    "title": "The Matching-Stone Bridge",
    "tier": "Legendary",
    "icon": "🪨",
    "mechanic": "domino_chain",
    "instruction": "Build the longest possible bridge between the start and goal shown below. Stone ends must match; each stone can be used only once. Stones turn to fit.",
    "data": {
      "stones": [
        [
          1,
          2
        ],
        [
          2,
          3
        ],
        [
          3,
          1
        ],
        [
          1,
          4
        ],
        [
          4,
          2
        ]
      ],
      "start": 1,
      "end": 4
    }
  },
  {
    "id": "patrol-clock",
    "title": "The Robot’s Repeating Patrol",
    "tier": "Adventurer",
    "icon": "🛰️",
    "mechanic": "cycle_prediction",
    "instruction": "Use the patrol loop below to predict the robot’s station after 17 moves.",
    "data": {
      "cycle": [
        "A",
        "C",
        "B",
        "D",
        "C"
      ],
      "moves": 17
    }
  },
  {
    "id": "temple-blocks",
    "title": "The Missing Coral Cubes",
    "tier": "Expert",
    "icon": "🧱",
    "mechanic": "voxel_reconstruction",
    "instruction": "Rebuild the damaged stack to match the builder’s plan, then choose the total number of cubes.",
    "data": {
      "heights": [
        [
          2,
          0,
          1
        ],
        [
          1,
          4,
          2
        ],
        [
          0,
          1,
          3
        ]
      ],
      "damaged": [
        1,
        1
      ],
      "remaining": 1
    }
  },
  {
    "id": "creature-gates",
    "title": "The Creature Gatekeepers",
    "tier": "Expert",
    "icon": "🚪",
    "mechanic": "constraint_assignment",
    "instruction": "Assign one gate to each creature. Owl needs Sun. Fox needs Leaf or Moon. Bat cannot use Sun, Leaf, or Star. Frog cannot use Moon.",
    "data": {
      "creatures": [
        "Bat",
        "Fox",
        "Owl",
        "Frog"
      ],
      "gates": [
        "Sun",
        "Leaf",
        "Moon",
        "Star"
      ]
    }
  },
  {
    "id": "dragon-trade",
    "title": "The Dragon-Egg Exchange",
    "tier": "Expert",
    "icon": "🥚",
    "mechanic": "resource_optimization",
    "instruction": "Use your spark budget and the trades below to collect as many dragon eggs as possible. Unused supplies are allowed.",
    "data": {
      "sparks": 17,
      "trades": [
        [
          4,
          3
        ],
        [
          3,
          2
        ]
      ],
      "moonsPerEgg": 2
    }
  },
  {
    "id": "crystal-reactor",
    "title": "The Three-Crystal Reactor",
    "tier": "Adventurer",
    "icon": "💎",
    "mechanic": "subset_sum",
    "instruction": "Turn on exactly three different crystals. Together they must light the reactor with 24 energy. More than one combination may work.",
    "data": {
      "values": [
        3,
        5,
        8,
        10,
        11,
        14
      ],
      "target": 24,
      "count": 3
    }
  },
  {
    "id": "rune-security",
    "title": "The Rune Security Window",
    "tier": "Expert",
    "icon": "🪟",
    "mechanic": "latin_grid",
    "instruction": "Fill the empty window panes. Each row and each column needs Sun, Moon, Leaf, and Star once. The etched panes cannot change.",
    "data": {
      "grid": [
        [
          "sun",
          null,
          null,
          null
        ],
        [
          null,
          "star",
          null,
          "moon"
        ],
        [
          null,
          null,
          null,
          "leaf"
        ],
        [
          null,
          "leaf",
          "moon",
          null
        ]
      ],
      "symbols": [
        "sun",
        "moon",
        "leaf",
        "star"
      ]
    }
  },
  {
    "id": "map-forgery",
    "title": "The Four Treasure Maps",
    "tier": "Expert",
    "icon": "🗺️",
    "mechanic": "set_deduction",
    "instruction": "One map is real. Every other map shares exactly two marked places with the real one. Compare the copies and choose the real map.",
    "data": {
      "copies": {
        "A": [
          1,
          2,
          3
        ],
        "B": [
          1,
          2,
          4
        ],
        "C": [
          1,
          3,
          5
        ],
        "D": [
          2,
          3,
          6
        ]
      }
    }
  },
  {
    "id": "kingdom-split",
    "title": "The Lantern Garden Festival",
    "tier": "Legendary",
    "icon": "🏮",
    "mechanic": "partition",
    "instruction": "Divide the festival floor into five matching gardens. Each must contain exactly one lantern, with no gaps or overlaps.",
    "data": {
      "width": 5,
      "height": 4,
      "lanterns": [
        [
          0,
          0
        ],
        [
          4,
          0
        ],
        [
          0,
          1
        ],
        [
          0,
          2
        ],
        [
          3,
          3
        ]
      ],
      "shape": [
        [
          0,
          0
        ],
        [
          1,
          0
        ],
        [
          2,
          0
        ],
        [
          3,
          0
        ]
      ],
      "shapeName": "Straight",
      "markerIcon": "🏮",
      "markerName": "lantern",
      "piecePrefix": "Garden ",
      "rules": [
        "Each garden is four squares in a straight line. Shapes may rotate or flip.",
        "Each 🏮 lantern belongs to one garden, with no gaps or overlaps."
      ]
    }
  },
  {
    "id": "clock-chain",
    "title": "The Broken Clock Chain",
    "tier": "Adventurer",
    "icon": "🧩",
    "mechanic": "domino_chain",
    "instruction": "Build the longest possible chain from the clock to the bell. Connect matching numbers. Each link can be used once and turned around.",
    "data": {
      "stones": [
        [
          1,
          2
        ],
        [
          2,
          3
        ],
        [
          3,
          4
        ],
        [
          4,
          2
        ],
        [
          2,
          5
        ],
        [
          5,
          1
        ],
        [
          3,
          5
        ]
      ],
      "start": 1,
      "end": 4
    }
  },
  {
    "id": "pipkin-hideout",
    "title": "Pipkin’s Secret Hideout",
    "tier": "Expert",
    "icon": "🧩",
    "mechanic": "voxel_reconstruction",
    "instruction": "Rebuild Pipkin’s block wall. Match the footprint, both views and the total of 12 cubes.",
    "data": {
      "footprint": [
        [
          1,
          1,
          0
        ],
        [
          1,
          0,
          1
        ],
        [
          0,
          1,
          1
        ]
      ],
      "front": [
        3,
        2,
        4
      ],
      "side": [
        2,
        3,
        4
      ],
      "cubeCount": 12,
      "maxHeight": 4
    }
  },
  {
    "id": "homework-traffic",
    "title": "Homework Traffic Jam",
    "tier": "Adventurer",
    "icon": "🧩",
    "mechanic": "graph_coloring",
    "instruction": "Paint the lanes using the fewest colors. Connected lanes must have different colors.",
    "data": {
      "nodes": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "edges": [
        [
          "A",
          "B"
        ],
        [
          "B",
          "C"
        ],
        [
          "C",
          "D"
        ],
        [
          "D",
          "E"
        ],
        [
          "E",
          "A"
        ],
        [
          "A",
          "C"
        ]
      ],
      "colors": [
        "red",
        "blue",
        "green",
        "gold"
      ]
    }
  },
  {
    "id": "backward-robot",
    "title": "The Backward Breakfast",
    "tier": "Expert",
    "icon": "🤖",
    "mechanic": "restricted_navigation",
    "instruction": "Guide the robot to collect the wrench, then reach the control panel. Use Forward and Turn left. Find a shortest program.",
    "data": {
      "grid": [
        "...G",
        ".#..",
        "S..."
      ],
      "start": [
        0,
        2
      ],
      "waypoint": [
        2,
        0
      ],
      "goal": [
        3,
        0
      ],
      "facing": "E",
      "requireTurnCount": false
    }
  },
  {
    "id": "mouse-conveyor",
    "title": "Catch That Mouse!",
    "tier": "Expert",
    "icon": "🧀",
    "mechanic": "cycle_prediction",
    "instruction": "The mouse runs around the loop one station per move starting at A (Cheese) on move 0. Caught at C (Tools) after 27 moves, where did he drop the key 8 moves earlier?",
    "data": {
      "cycle": [
        "A",
        "B",
        "C",
        "B",
        "D"
      ],
      "moves": 27,
      "offset": -8,
      "stationNames": {
        "A": "Cheese",
        "B": "Hat",
        "C": "Tools",
        "D": "Toast"
      }
    }
  },
  {
    "id": "moon-maps",
    "title": "The Night That Got Too Dark",
    "tier": "Adventurer",
    "icon": "🗺️",
    "mechanic": "set_deduction",
    "instruction": "The real map has no landmark that appears only on that map. Each fake map has at least one landmark that appears nowhere else. Which map is real?",
    "data": {
      "rule": "no-unique-landmark",
      "copies": {
        "A": [
          "Oak",
          "Mushroom",
          "Pond"
        ],
        "B": [
          "Oak",
          "Rock",
          "Tower"
        ],
        "C": [
          "Mushroom",
          "Rock",
          "Igloo"
        ],
        "D": [
          "Pond",
          "Rock",
          "Castle"
        ]
      },
      "landmarks": {
        "Oak": {
          "icon": "🌳",
          "name": "Oak"
        },
        "Mushroom": {
          "icon": "🍄",
          "name": "Mushroom"
        },
        "Pond": {
          "icon": "💧",
          "name": "Pond"
        },
        "Rock": {
          "icon": "🪨",
          "name": "Rock"
        },
        "Tower": {
          "icon": "🗼",
          "name": "Tower"
        },
        "Igloo": {
          "icon": "🧊",
          "name": "Igloo"
        },
        "Castle": {
          "icon": "🏰",
          "name": "Castle"
        }
      }
    }
  },
  {
    "id": "moth-garden",
    "title": "The Moth’s Secret Garden",
    "tier": "Adventurer",
    "icon": "🌸",
    "mechanic": "graph_coloring",
    "instruction": "Give connected flowers different colors. Use as few colors as possible.",
    "data": {
      "nodes": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "edges": [
        "AB",
        "BC",
        "CD",
        "DE",
        "EA"
      ],
      "colors": [
        "sun",
        "moon",
        "leaf",
        "star"
      ],
      "positions": [
        [
          175,
          48
        ],
        [
          282,
          118
        ],
        [
          242,
          232
        ],
        [
          108,
          232
        ],
        [
          68,
          118
        ]
      ],
      "theme": "flowers"
    }
  },
  {
    "id": "frozen-postal-map",
    "title": "The Frozen Postal Map",
    "tier": "Expert",
    "icon": "📮",
    "mechanic": "coordinate_decode",
    "instruction": "Start at B1. Move down one square and record its letter. Move down one more square and record its letter. Move right one square and record its letter. Tap the three letters along this route, in order.",
    "data": {
      "columns": "ABCD",
      "rows": [
        1,
        2,
        3,
        4
      ],
      "grid": [
        "SNOW",
        "RHEF",
        "CATP",
        "IULM"
      ],
      "start": [
        1,
        0
      ],
      "steps": [
        "down",
        "down",
        "right"
      ]
    }
  },
  {
    "id": "bridge-support",
    "title": "The Missing Bridge Supports",
    "tier": "Adventurer",
    "icon": "🧱",
    "mechanic": "voxel_reconstruction",
    "instruction": "Rebuild both supports, then enter the total number of blocks you added.",
    "data": {
      "heights": [
        [
          1,
          2,
          0
        ],
        [
          4,
          3,
          1
        ],
        [
          0,
          2,
          3
        ]
      ],
      "damagedColumns": [
        {
          "pos": [
            0,
            1
          ],
          "remaining": 1
        },
        {
          "pos": [
            2,
            2
          ],
          "remaining": 1
        }
      ],
      "countMode": "added"
    }
  },
  {
    "id": "garden-partition",
    "title": "The Great Garden Mix-Up",
    "tier": "Adventurer",
    "icon": "🌷",
    "mechanic": "partition",
    "instruction": "Divide the garden into four matching L shapes. Each must contain exactly one flower, with no gaps or overlaps.",
    "data": {
      "width": 4,
      "height": 3,
      "lanterns": [
        [
          0,
          1
        ],
        [
          3,
          0
        ],
        [
          0,
          2
        ],
        [
          3,
          1
        ]
      ],
      "shape": [
        [
          0,
          0
        ],
        [
          0,
          1
        ],
        [
          1,
          1
        ]
      ],
      "shapeName": "L",
      "markerIcon": "🌸",
      "markerName": "flower",
      "piecePrefix": "Bed ",
      "rules": [
        "Each bed is three squares in an L shape. Shapes may rotate or flip.",
        "Each 🌸 flower belongs to one bed, with no gaps or overlaps."
      ]
    }
  },
  {
    "id": "moon-seed-shop",
    "title": "The Moon Seed Shop",
    "tier": "Legendary",
    "icon": "🌱",
    "mechanic": "resource_optimization",
    "instruction": "Trade sparks for moon tokens, then moon tokens for moon seeds. Get as many moon seeds as possible. Unused supplies are allowed.",
    "data": {
      "sparks": 19,
      "trades": [
        [
          5,
          4
        ],
        [
          3,
          2
        ]
      ],
      "moonsPerEgg": 3
    }
  },
  {
    "id": "airship-platform-supports",
    "title": "The Wobbly Landing Platform",
    "tier": "Legendary",
    "icon": "🧱",
    "mechanic": "voxel_reconstruction",
    "instruction": "Rebuild the landing platform’s support blocks. Match the footprint, both views and the total of 17 cubes.",
    "data": {
      "footprint": [
        [
          1,
          1,
          1
        ],
        [
          1,
          0,
          1
        ],
        [
          0,
          1,
          1
        ]
      ],
      "front": [
        1,
        3,
        4
      ],
      "side": [
        3,
        2,
        4
      ],
      "cubeCount": 17,
      "maxHeight": 4
    }
  },
  {
    "id": "airship-landing-sign",
    "title": "The Spinning Landing Sign",
    "tier": "Legendary",
    "icon": "🪧",
    "mechanic": "cycle_prediction",
    "instruction": "The landing sign starts at the first A and advances one station per move along this repeating sequence. It advances 38 moves, goes back 8 moves, then advances 6 moves. Which station is displayed?",
    "data": {
      "cycle": [
        "A",
        "B",
        "C",
        "B",
        "D",
        "C",
        "B"
      ],
      "moves": 38,
      "offsets": [
        -8,
        6
      ]
    }
  },
  {
    "id": "lighthouse-mirror",
    "title": "The Reflected Signal",
    "tier": "Expert",
    "icon": "🪞",
    "mechanic": "reflection",
    "instruction": "A mirror stands at the right edge of the signal card. Rebuild the image you would see in the mirror.",
    "data": {
      "grid": [
        ".AD",
        "B..",
        "CDA"
      ],
      "legend": {
        "A": "star",
        "B": "moon",
        "C": "triangle",
        "D": "gem",
        ".": "empty"
      }
    }
  },
  {
    "id": "lighthouse-storage-chart",
    "title": "The Missing Lens Cabinet",
    "tier": "Expert",
    "icon": "🗂️",
    "mechanic": "coordinate_decode",
    "instruction": "Start at B1. Follow each arrow one square at a time and record the letter of every square you enter. Tap all six squares along this route, in order.",
    "data": {
      "columns": "ABCD",
      "rows": [
        1,
        2,
        3,
        4
      ],
      "grid": [
        "ABCD",
        "XLEY",
        "ZQNS",
        "FGSE"
      ],
      "start": [
        1,
        0
      ],
      "steps": [
        "down",
        "right",
        "down",
        "right",
        "down",
        "left"
      ]
    }
  },
  {
    "id": "dream-character-seats",
    "title": "The Mixed-Up Dream Characters",
    "tier": "Expert",
    "icon": "🦉",
    "mechanic": "reverse_swaps",
    "instruction": "Work backward from the final seats and the swaps below to recover the starting order.",
    "data": {
      "final": [
        "Bat",
        "Cat",
        "Owl",
        "Fox"
      ],
      "swaps": [
        [
          1,
          3
        ],
        [
          2,
          4
        ],
        [
          3,
          4
        ],
        [
          1,
          2
        ]
      ]
    }
  },
  {
    "id": "moon-boot-fold",
    "title": "The Punched Space Map",
    "tier": "Explorer",
    "icon": "🗺️",
    "mechanic": "fold_unfold",
    "instruction": "Use the folded-map clues below to mark every hole on the unfolded map.",
    "data": {
      "size": 4,
      "holes": [
        [
          0,
          0
        ]
      ],
      "coordinates": "zero-based x,y from top left"
    }
  },
  {
    "id": "moon-cargo-records",
    "title": "The Suspicious Cargo Records",
    "tier": "Explorer",
    "icon": "📋",
    "mechanic": "set_deduction",
    "instruction": "Every object on the real record appears on at least one other record. Each fake record has at least one object that appears nowhere else. Which record is real?",
    "data": {
      "rule": "no-unique-landmark",
      "copies": {
        "A": [
          "Battery",
          "Glove",
          "Cheese"
        ],
        "B": [
          "Torch",
          "Battery",
          "Moon rock"
        ],
        "C": [
          "Glove",
          "Battery",
          "Banana"
        ],
        "D": [
          "Torch",
          "Glove",
          "Battery"
        ]
      },
      "landmarks": {
        "Battery": {
          "icon": "🔋",
          "name": "Battery"
        },
        "Glove": {
          "icon": "🧤",
          "name": "Glove"
        },
        "Cheese": {
          "icon": "🧀",
          "name": "Cheese"
        },
        "Torch": {
          "icon": "🔦",
          "name": "Torch"
        },
        "Moon rock": {
          "icon": "🪨",
          "name": "Moon rock"
        },
        "Banana": {
          "icon": "🍌",
          "name": "Banana"
        }
      }
    }
  },
  {
    "id": "moon-boot-robot",
    "title": "The Robot With a Broken Button",
    "tier": "Explorer",
    "icon": "🤖",
    "mechanic": "restricted_navigation",
    "instruction": "Guide the delivery robot to the moon boot using as few commands as possible. The robot starts facing right and can only move forward or turn left.",
    "data": {
      "grid": [
        "S#G",
        ".#.",
        "..."
      ],
      "start": [
        0,
        0
      ],
      "goal": [
        2,
        0
      ],
      "facing": "E",
      "requireTurnCount": false
    }
  },
  {
    "id": "ice-bridge-chain",
    "title": "The Broken Ice Bridge",
    "tier": "Explorer",
    "icon": "🧊",
    "mechanic": "domino_chain",
    "instruction": "Build the longest possible ice bridge from Start to Café. Connect matching numbers. Each ice block can be used once and turned around.",
    "data": {
      "stones": [
        [
          2,
          3
        ],
        [
          3,
          1
        ],
        [
          1,
          5
        ],
        [
          5,
          6
        ],
        [
          2,
          4
        ],
        [
          4,
          6
        ]
      ],
      "start": 2,
      "end": 6
    }
  },
  {
    "id": "carnival-mirror",
    "title": "The Hall of Mirrors",
    "tier": "Expert",
    "icon": "🪞",
    "mechanic": "reflection",
    "instruction": "A mirror stands at the right edge of the card. Rebuild its reflection.",
    "data": {
      "grid": [
        "AB.",
        "C.A",
        ".DB"
      ],
      "legend": {
        "A": "star",
        "B": "moon",
        "C": "triangle",
        "D": "gem",
        ".": "empty"
      }
    }
  }
];
if(typeof module!=='undefined')module.exports=records;else root.BoardPuzzles=records;
})(typeof window!=='undefined'?window:globalThis);
