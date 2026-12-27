(function(root){'use strict';
const adventure={
 id:49,version:1,ownerUid:"fw7wz7YnItTaK7m2myncuoMX3tm2",submissionRef:"idea-322b25a143069504e87a52c5",
 storySequence:true,title:"The Castle Made of Ice Cream",subtitle:"Where did the rainbow go?",icon:"🍦",color:"#d18bb5",rating:"Explorer",guide:"Rainbow Ice Cream Unicorn",attribution:"Inspired by a player’s original adventure idea.",
 ending:"The unicorn held out its favorite ice cream scoop.\n\n“You gave everyone something sweet. Now it's your turn!”\n\nThe little rainbow took a tiny bite. Suddenly, a red stripe appeared. Then orange, yellow, green, blue, and purple!\n\nThe rainbow grew bigger and brighter until it burst out of the castle and stretched across the entire sky. Colors returned to the candy world. The unicorn's beautiful rainbow mane sparkled again.\n\nThen something wonderful happened. Tiny rainbow ice cream scoops began falling gently from the sky! The unicorn caught one and giggled. “Now there's enough for everyone!”\n\nBella looked into her magical mirror one last time. Her reflection smiled and whispered, “The sweetest magic of all is kindness.”",
 endingEmphasis:"The sweetest magic of all is kindness.",
 scenes:[
 {id:"ice-cream-reflection",title:"The Waving Reflection",
 story:"One day, everything suddenly turned into candy! The floors became chocolate, the trees grew lollipops, and even the rivers were made of chocolate. In the distance stood a magnificent castle made of ice cream.\n\nSuddenly, Bella noticed her reflection waving at her, even though she hadn't moved!\n\n“Something is wrong! Look carefully at my world.”",
 after:"The mirror sparkled and revealed a rainbow ice cream unicorn calling for help.\n\n“Take me with you,” whispered the magical mirror. “I can reveal things that ordinary eyes cannot see.”",
 puzzle:{type:"mirror-mismatch",prompt:"Which candy is wrong in the reflection? Tap it.",width:2,height:2,real:["🍓","🍩","🍬","🍪"],reflection:["🍩","🍓","🍪","🧁"]},generator:{fixed:true}},
 {id:"ice-cream-river",title:"The Chocolate River",
 story:"Bella found the unicorn beside a chocolate river. Its beautiful rainbow mane was slowly turning white.\n\n“The rainbow has disappeared! Even the candies are losing their colors!”\n\nThe unicorn was carrying a special rainbow ice cream scoop in a magical bowl that never melted. “It's my absolute favorite! I'm saving it for later.”\n\nWhen Bella held up the magical mirror, another unicorn appeared. A hidden path across the river appeared in both worlds.",
 after:"Together, they reached the ice cream castle.",
 puzzle:{type:"mirror-path",prompt:"Guide both unicorns to their castles.",instructionText:"Move the left unicorn. Its reflection follows in the mirror. If either hits a rock, both stop.",width:3,height:3,starts:[6,8],goals:[2,0],walls:[[4],[5]],actorIcon:"🦄",wallIcon:"🪨",goalIcon:"🏰"},generator:{fixed:true}},
 {id:"ice-cream-count",title:"The Candy Multiplying Mirror",
 story:"Four candy-shaped lights decorated the castle gate.\n\n“Show me exactly four candies, and I shall open!” announced the gate.\n\nBella searched around but found only three candies. The unicorn looked at Bella's magical mirror. “Perhaps we don't need four real candies!”",
 after:"The four lights glowed, and the castle gate swung open.",
 puzzle:{type:"mirror-count",prompt:"Where should you put the mirror to see exactly 4 candies?",instructionText:"Only count the candies to the left of the mirror and their reflections.",personIcon:"🧒",items:["🍬","🍬","🍬"],slots:[1,2,3],target:4},generator:{fixed:true}},
 {id:"ice-cream-paint",title:"The Rainbow's Secret",
 story:"Inside the castle hung an enormous painting with all its colors missing.\n\n“That's where the rainbow used to live!” cried the unicorn.\n\nBella held up her magical mirror. A colorful picture appeared inside it, showing what the painting once looked like.",
 after:"As the painting filled with colors, the mirror revealed a secret room behind it. Inside sat a tiny, colorless rainbow.\n\n“I wished to make everyone happy by turning the world into candy,” whispered the rainbow. “But the magic needed all my colors. I gave them away.”\n\nThe little rainbow looked sadly at the colorful painting. “I don't have any colors left for myself.”",
 puzzle:{type:"mirror-paint",prompt:"Paint the left side to make this rainbow.",width:4,height:4,palette:[{label:"White",color:"#ffffff"},{label:"Red",color:"#ee777e"},{label:"Yellow",color:"#f5d461"},{label:"Blue",color:"#83c9ed"}],target:[0,3,3,0,3,2,2,3,2,1,1,2,1,0,0,1]},generator:{fixed:true}},
 {id:"ice-cream-kindness",title:"A Little Act of Kindness",
 story:"The unicorn looked at its precious rainbow ice cream scoop. Then it looked at the little rainbow.\n\n“I have an idea!”\n\nBut a magical glass door separated them from the rainbow. Bella's mirror revealed that only a beam of light could open it.",
 after:"The magical door opened, and the unicorn hurried inside.",
 puzzle:{type:"reflector-relay",prompt:"Turn the mirrors to guide the light to the door.",width:4,height:4,source:[0,3],direction:[1,0],receiver:[3,1],sourceIcon:"✨ →",sourceAria:"Light shines to the right.",receiverIcon:"🚪",receiverAria:"Magical door",missMessage:"The light missed the door. Try turning the mirrors.",reflectors:[{position:[2,3],initial:"\\"},{position:[2,1],initial:"\\"}]},hints:["Trace the light from the spark to the first mirror.","Think about how each mirror turns the light toward the next one."],generator:{fixed:true}}
 ]};
if(typeof module!=='undefined')module.exports=adventure;else (root.AdventureModules||(root.AdventureModules={}))[adventure.id]=adventure;
})(typeof window!=='undefined'?window:globalThis);
