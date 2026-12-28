(function(root){'use strict';
const adventure={
 id:49,version:1,ownerUid:"fw7wz7YnItTaK7m2myncuoMX3tm2",submissionRef:"idea-322b25a143069504e87a52c5",
 storySequence:true,title:"The Castle Made of Ice Cream",subtitle:"Where did the rainbow go?",icon:"🍦",color:"#d18bb5",rating:"Explorer",guide:"Rainbow Ice Cream Unicorn",attribution:"Inspired by an original adventure idea by Bella 🤗🤗🤗.",
 ending:"The unicorn offered its favorite ice cream to the little rainbow. “You gave everyone something sweet. Now it's your turn!”\n\nWith one tiny bite, the rainbow's colors returned! The unicorn's mane sparkled again, and rainbow ice cream scoops began falling from the sky.\n\n“Now there's enough for everyone!” giggled the unicorn.\n\nBella's reflection smiled. “The sweetest magic of all is kindness.”",
 endingEmphasis:"The sweetest magic of all is kindness.",
 scenes:[
 {id:"ice-cream-reflection",title:"The Waving Reflection",
 story:"One day, everything suddenly turned into candy! Even the rivers became chocolate, and a giant ice cream castle appeared.\n\nBella noticed her reflection waving at her. “Something is wrong! Look carefully at my world.”",
 after:"The mirror revealed a rainbow ice cream unicorn calling for help. “Take me with you,” whispered the magical mirror.",
 puzzle:{type:"mirror-mismatch",prompt:"Which candy is wrong in the reflection? Tap it.",width:2,height:2,real:["🍓","🍩","🍬","🍪"],reflection:["🍩","🍓","🍪","🧁"]},generator:{fixed:true}},
 {id:"ice-cream-river",title:"The Chocolate River",
 story:"Bella found the unicorn beside a chocolate river. Its rainbow mane was turning white! It carried its favorite rainbow ice cream scoop in a magical bowl that never melted.\n\n“The rainbow has disappeared!” cried the unicorn. Bella's mirror revealed a hidden path across the river.",
 after:"Together, they reached the ice cream castle.",
 puzzle:{type:"mirror-path",prompt:"Guide both unicorns to their castles.",instructionText:"Move the left unicorn. Its reflection follows in the mirror. If either hits a rock, both stop.",width:3,height:3,starts:[6,8],goals:[2,0],walls:[[4],[5]],actorIcon:"🦄",wallIcon:"🪨",goalIcon:"🏰"},generator:{fixed:true}},
 {id:"ice-cream-count",title:"The Candy Multiplying Mirror",
 story:"“Show me exactly four candies, and I shall open!” announced the castle gate.\n\nBella found only three candies. The unicorn looked at her mirror. “Perhaps we don't need four real candies!”",
 after:"The four lights glowed, and the castle gate swung open.",
 puzzle:{type:"mirror-count",prompt:"Where should you put the mirror to see exactly 4 candies?",instructionText:"Only count the candies to the left of the mirror and their reflections.",personIcon:"🧒",items:["🍬","🍬","🍬"],slots:[1,2,3],target:4},generator:{fixed:true}},
 {id:"ice-cream-paint",title:"The Rainbow's Secret",
 story:"Inside the castle hung a colorless painting. “That's where the rainbow used to live!” cried the unicorn.\n\nBella's magical mirror revealed the painting's original colors.",
 after:"A secret room appeared behind the painting. Inside sat a tiny, colorless rainbow.\n\n“I gave away all my colors to turn the world into candy and make everyone happy. Now I have none left for myself.”",
 puzzle:{type:"mirror-paint",prompt:"Paint the left side to make this rainbow.",width:4,height:4,palette:[{label:"White",color:"#ffffff"},{label:"Red",color:"#ee777e"},{label:"Yellow",color:"#f5d461"},{label:"Blue",color:"#83c9ed"}],target:[0,3,3,0,3,2,2,3,2,1,1,2,1,0,0,1]},generator:{fixed:true}},
 {id:"ice-cream-kindness",title:"A Little Act of Kindness",
 story:"The unicorn looked at its favorite ice cream scoop. “I have an idea!”\n\nBut a magical glass door stood between them and the rainbow. Only a beam of light could open it.",
 after:"The magical door opened, and the unicorn hurried inside.",
 puzzle:{type:"reflector-relay",prompt:"Turn the mirrors to guide the light to the door.",width:4,height:4,source:[0,3],direction:[1,0],receiver:[3,1],sourceIcon:"✨ →",sourceAria:"Light shines to the right.",receiverIcon:"🚪",receiverAria:"Magical door",missMessage:"The light missed the door. Try turning the mirrors.",reflectors:[{position:[2,3],initial:"\\"},{position:[2,1],initial:"\\"}]},hints:["Trace the light from the spark to the first mirror.","Think about how each mirror turns the light toward the next one."],generator:{fixed:true}}
 ]};
if(typeof module!=='undefined')module.exports=adventure;else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
