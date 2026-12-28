(function(root){'use strict';
const adventure={
  "id": 52,
  "version": 1,
  "ownerUid": "fw7wz7YnItTaK7m2myncuoMX3tm2",
  "submissionRef": "idea-e393234e80e05528b55b22a0",
  "storySequence": true,
  "title": "The Unusual Day",
  "subtitle": "Catch the magical Santa hat!",
  "icon": "🎅",
  "color": "#e6aaaa",
  "rating": "Explorer",
  "guide": "The Talking Santa Hat",
  "attribution": "Inspired by an original adventure idea by Bella 🤗🤗🤗.",
  "ending": "The ghost gives the wrapped-up person an enormous hug.\n\n“Finally! A present that hugs me back!”\n\nEveryone laughs and invites the ghost to celebrate Christmas with them every year.",
  "endingEmphasis": "“Finally! A present that hugs me back!”",
  "scenes": [
    {
      "id": "mischievous-hat",
      "title": "The Mischievous Santa Hat",
      "story": "On Christmas Day, everyone is opening presents and dressing up as Santa.\n\nSuddenly, a Santa hat shouts, “Who wants to be a REAL magical Santa?” Everyone tries it on, but instead of becoming Santa, they turn into magical creatures!\n\n“Catch me if you can!” shouts the hat as it hides inside a Christmas present.",
      "after": "“You caught me! But only my owner knows how to turn everyone back!”",
      "puzzle": {
        "type": "choice",
        "prompt": "Watch where the hat hides!",
        "shellGame": {
          "startIndex": 1,
          "swaps": [
            [
              0,
              1
            ],
            [
              1,
              2
            ],
            [
              0,
              2
            ]
          ]
        },
        "options": [
          "left",
          "middle",
          "right"
        ],
        "answers": [
          "right"
        ],
        "selectionFeedback": true
      },
      "hints": [
        "Keep your eyes on the present with the hat inside.",
        "Watch just that present as it moves. You can start the animation again."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "mysterious-present",
      "title": "The Mysterious Present",
      "story": "The hat explains that its owner lives inside one of the presents. But the mirror shows its name backwards.",
      "after": "You open the present and discover an entire Christmas house inside!",
      "puzzle": {
        "type": "choice",
        "prompt": "Which present belongs to the hat's owner?",
        "giftTag": "R A T S",
        "giftChoices": [
          {
            "value": "Moon",
            "color": "#7099cb",
            "symbol": "🌙"
          },
          {
            "value": "Star",
            "color": "#d95b5b",
            "symbol": "⭐"
          },
          {
            "value": "Heart",
            "color": "#70ae8b",
            "symbol": "❤️"
          }
        ],
        "options": [
          "Moon",
          "Star",
          "Heart"
        ],
        "answers": [
          "Star"
        ],
        "selectionFeedback": true
      },
      "hints": [
        "Look at the letters in the mirror.",
        "Try reading the letters in the other direction."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "unfinished-tree",
      "title": "The Unfinished Christmas Tree",
      "story": "A magical Christmas tree on the front door is missing half its shape.",
      "after": "The door opens, and a friendly ghost rushes over to give you a hug!",
      "puzzle": {
        "type": "mirror-corners",
        "prompt": "Tap the matching corners to complete the Christmas tree.",
        "halfWidth": 3,
        "height": 5,
        "outline": [
          [
            3,
            0
          ],
          [
            1,
            2
          ],
          [
            2,
            2
          ],
          [
            0,
            3
          ],
          [
            2,
            3
          ],
          [
            2,
            4
          ],
          [
            3,
            4
          ]
        ]
      },
      "hints": [
        "Look at how far each corner is from the mirror line.",
        "Find the point on the same row and the same distance from the line on the other side."
      ],
      "generator": {
        "fixed": true
      }
    },
    {
      "id": "magical-hats",
      "title": "The Ghost's Magical Hats",
      "story": "The ghost has three magical hats that can turn the creatures back into people.",
      "after": "Everyone changes back into themselves and invites the ghost to the Christmas party.",
      "puzzle": {
        "type": "small-assignment",
        "prompt": "Give each creature the correct hat.",
        "factClues": [
          "🐉 The dragon cannot wear the green hat.",
          "🦄 The unicorn wears the blue hat.",
          "🐸 The frog cannot wear the red hat."
        ],
        "layout": "slots",
        "spaceLayout": "row",
        "compactAssignment": true,
        "spaces": [
          "Dragon",
          "Unicorn",
          "Frog"
        ],
        "spaceIcons": [
          "🐉",
          "🦄",
          "🐸"
        ],
        "pieces": [
          {
            "id": "red",
            "label": "Red hat",
            "icon": "santa-hat",
            "color": "#d14d4d"
          },
          {
            "id": "blue",
            "label": "Blue hat",
            "icon": "santa-hat",
            "color": "#4b86c7"
          },
          {
            "id": "green",
            "label": "Green hat",
            "icon": "santa-hat",
            "color": "#359963"
          }
        ],
        "answer": [
          "red",
          "blue",
          "green"
        ]
      },
      "hints": [
        "Start with the creature whose hat is already known.",
        "Once one hat is placed, compare the two remaining hats with the clues."
      ],
      "generator": {
        "fixed": true
      },
      "interaction": {
        "family": "placement",
        "instruction": "Choose a hat, then tap a creature."
      }
    },
    {
      "id": "moving-present",
      "title": "A Present That Moves!",
      "story": "Everyone is happily wrapping presents when suddenly, one of the presents starts wiggling!",
      "after": "You find someone who accidentally wrapped themselves instead of a present!",
      "puzzle": {
        "type": "choice",
        "prompt": "Swipe the foggy mirrors to reveal their reflections.",
        "swipeGiftMirrors": true,
        "giftChoices": [
          {
            "value": "red",
            "color": "#c95555",
            "mirror": true
          },
          {
            "value": "yellow",
            "color": "#e8b74b",
            "mirror": true,
            "feet": true
          },
          {
            "value": "green",
            "color": "#65a77e",
            "mirror": true
          }
        ],
        "options": [
          "red",
          "yellow",
          "green"
        ],
        "answers": [
          "yellow"
        ],
        "selectionFeedback": true
      },
      "hints": [
        "Keep your finger on the mirror as you swipe to look at the reflection.",
        "Look for something a normal present would not have."
      ],
      "generator": {
        "fixed": true
      }
    }
  ]
};
if(typeof module!=='undefined')module.exports=adventure;else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
