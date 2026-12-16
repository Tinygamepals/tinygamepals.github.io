// Child-facing hint copy, keyed by "<adventure>:<scene id>".
// A scene maps to its own array of 0-3 hints, a shared ladder name, or (for generated puzzles) a variant table.
// Shared ladders are stored once under `ladders`. Resolution lives in HintPolicy.hints.
(function(root){
'use strict';
const ladders={
 "number-pattern": [
  "Look at the jumps between the numbers, not just the numbers themselves.",
  "Write the first three jumps underneath the row. Look at how much bigger each jump is than the last.",
  "Find the next jump in that pattern. Add it to the last number shown."
 ],
 "fruit-multiply-add": [
  "Look at the fruit key. Which two fruit values are joined by the multiplication sign?",
  "Replace the fruits with their numbers. Multiply the two joined by ×, then add the other number."
 ],
 "tile-fit": [
  "Which gap has the fewest ways a piece could fit into it?",
  "Try a piece in one tight corner. Look at the shape of the empty spaces it leaves.",
  "Start with the gap that has the fewest fitting pieces. Compare its corners with each unused piece. Undo the previous placement if none fits."
 ],
 "gear-forward": [
  "Imagine the first gear moves one tooth. How many teeth must the next gear move?",
  "Imagine the first gear makes a whole turn. How many teeth pass the touching spot?",
  "Multiply the first gear's teeth by its turns. Divide that by the last gear's teeth. Touching gears spin opposite ways."
 ],
 "timing-water": [
  "If two tanks open together, which stream arrives first?",
  "Try counting the sections in two pipes. Imagine giving the longer pipe a head start by their difference.",
  "Add the longest pipe's travel time to its opening beat. Subtract each other pipe's travel time to find its opening beat."
 ],
 "view-side": [
  "Imagine your eye at the camera. Which cubes would hide behind taller cubes?",
  "Pick one line going away from the camera. Imagine the stacks sliding behind the tallest one.",
  "Use the tallest stack in each line as its height. Draw each height from the bottom up in camera order."
 ],
 "constraints-choice": [
  "Can a choice fit one clue but break another?",
  "Pick one clue and try ruling out a choice that does not fit.",
  "Give each choice a check for every clue it fits. Look for a choice that gets a check every time."
 ],
 "coord-direct": [
  "Use one finger to find the named column and another for the row. See where they meet.",
  "Try that with the first pair of labels. Tap the squares in the order given."
 ],
 "story-order": [
  "Which event could happen without anything else happening first?",
  "Imagine that card has already happened. Look for a card that can happen next because of it.",
  "Pick the next card only when everything it needs has already happened."
 ],
 "multiply-add": [
  "Which part makes equal groups of things?",
  "Work out the multiplication first. Then add the other amount."
 ],
 "memory-objects": [
  "Try making a silly story that connects the pictures in order.",
  "Say the story out loud in little groups. Hide the pictures and try telling it again."
 ],
 "gesture": [
  "What would make someone recognize your card without hearing a word?",
  "Use your hands or body to show that feature. Try a different feature next."
 ],
 "side-slot-order": [
  "Which clue tells you exactly where something belongs or keeps things together?",
  "Draw the empty places. Try fitting a linked pair around any places that are already fixed.",
  "Mark the places each character cannot use. Place characters with only one possible spot first. Use the remaining clues to settle the last places."
 ],
 "equal-slices": [
  "Imagine a cut all the way across the cake. How many slice edges does it make?",
  "Picture a clock face. Try placing the next cut so the spaces are evenly spread.",
  "Divide a full turn by the number of slices. Space the edges that far apart, joining opposite edges."
 ],
 "order-clues": [
  "Which two things must stay together? Imagine joining them into one piece.",
  "Draw the spaces. Try fitting the joined pair in the empty places after marking any fixed spots.",
  "Use the before and after clues to test the open spaces. Move the pair together when you need to."
 ],
 "subtract-divide-share": [
  "Some candies have already lit the gate. Can those candies still be shared?",
  "Imagine putting the leftover candies into a pile. How many candies would be there?",
  "Subtract the candies used for the gate. Divide what's left by the number of lanterns."
 ],
 "reflector": [
  "When the beam hits a mirror, which way does it turn? Try following it with your finger.",
  "Look at the first mirror. Try picturing the beam leaving in each direction the mirror can send it.",
  "Trace backward from the target to find where the beam must enter it. At each mirror, test both slants with your finger. Reject paths that miss the target."
 ],
 "word-clues": [
  "Can a letter belong in the word but sit in the wrong spot?",
  "Pick two clues with a letter in common. Imagine moving that letter and see which counts could change.",
  "Try a word on paper. Count letters in the right spot first, then matching letters in other spots."
 ],
 "trade-chain": [
  "Can you buy a key with just part of the coins it costs?",
  "Imagine trading all your gems. Find how many coins you could have before buying keys.",
  "Divide your coin total by the cost of one key. Count only whole keys."
 ],
 "subset-exact": [
  "Which packs together might reach the target without going over it?",
  "Imagine starting with one big pack. Work out the gap between its total and the target.",
  "Write the unused pack sizes. Cross out sizes bigger than the gap. Test single packs first, then pairs and larger groups without repeats."
 ],
 "pipe-connect-two": [
  "Trace just one path with your finger. Where does its first broken link appear?",
  "Try turning the next tile so the path continues toward its own end.",
  "Trace one route backward from its destination. Set aside its tiles while tracing the other route. At each break, test rotations that keep the routes separate."
 ],
 "fold-single": [
  "When you open folded paper, where would the other hole appear?",
  "Mark a matching hole the same distance across the fold line for every hole you see."
 ],
 "coord-route": [
  "Imagine taking the first step. Notice that the clue is where you land, not where you started.",
  "Trace the moves with your finger, writing the letter at each landing spot. Tap those letters in order."
 ],
 "timetable-transfer": [
  "What happens if the next train leaves just as your first train arrives?",
  "Pick one first train you can catch. Imagine arriving at the next station and adding the time needed to change trains.",
  "Find second trains leaving at or after that time. Check their arrival against the deadline. Try other first trains as needed."
 ],
 "overlay": [
  "Look for broken lines on the first sheet. Move the other sheet over them and watch what changes.",
  "Try turning one sheet. See whether more of the broken strokes join together.",
  "Try the different ways to turn the sheets. Look for two complete readable characters."
 ],
 "railway": [
  "Follow one track with your finger. Where could a wrong turn lead it away from its station?",
  "Try the switch nearest one vehicle. Trace how far that setting lets it travel toward its station.",
  "Trace from the junction toward each correct station. Choose switch settings that let both paths work."
 ],
 "balance-fixed-slots": [
  "If both sides balance, how much of the total weight should each side have?",
  "Add the four parcel weights. Imagine sharing that total between the two sides.",
  "Divide the total by two. Pick one parcel and subtract its weight from that amount to find its partner."
 ],
 "domino-longest": [
  "Look at the matching numbers. Could reaching the goal too soon leave useful pieces behind?",
  "Try one starting piece. Look at the unused pieces with a left number matching its right number.",
  "Start at the goal and list pieces whose right number matches it. Work backward through unused pieces. Compare completed paths by length."
 ],
 "graph-deduction": [
  "Which clue tells you something that not every choice has?",
  "Pick a clue and see which choices it rules out. Try the same with another clue.",
  "Make a row for each remaining choice. Mark a cross whenever a clue rules it out. Use the clue with the fewest matches first."
 ],
 "restricted-robot": [
  "Can you make the robot face right using only left turns? Try it with your finger.",
  "Trace a path around the walls. At the first corner, try turning your finger left until it faces the path.",
  "Write forward steps for each straight path and left turns for each corner. Count the commands before checking."
 ],
 "cycle": [
  "Imagine taking one full trip around the loop. Notice where you end up.",
  "Count the steps in one loop. Imagine taking two whole trips—where would you be?",
  "Divide the total moves by the loop size. Start at the given spot and move only the leftover steps."
 ],
 "pipe-connect": [
  "Which openings have nowhere to go? Look for one pointing at a wall.",
  "Try turning one tile beside a fixed end. Look for a way to make their openings meet.",
  "Start at the destination and trace backward through matching openings. At a break, test which neighboring tile can connect both sides. Repeat toward the start."
 ],
 "memory-numbers": [
  "Try saying the numbers like a song, two at a time.",
  "Say each small group out loud before hiding the numbers. Recall the groups in order."
 ],
 "gear-inverse": [
  "Imagine the last gear moves one tooth. How many teeth must its neighbor move?",
  "Imagine the last gear makes a whole turn. How many teeth pass the touching spot?",
  "Multiply the last gear's teeth by the turns it needs. Divide that by the first gear's teeth. Touching gears spin opposite ways."
 ],
 "linked-lights": [
  "What happens to a light when two switches both flip it? Try flipping it twice.",
  "Pick one light and look at the switches joined to it. Imagine the light after flipping just one of those switches.",
  "Write the lights each switch flips. Cross out pairs of flips to the same light and check what remains."
 ],
 "grid-trail": [
  "How do the two digits in the starting code tell you where to look?",
  "Find the starting column and row. Trace the first bend of the green trail with your finger.",
  "Follow the trail to the end. Read the column first and the row second to build your code."
 ],
 "fragment-riddle": [
  "Which scraps look like parts of the same sentence?",
  "Find a corner or the start of a sentence. Try two scraps together and see whether the words continue.",
  "Read your finished note. Find the choice that fits every line of the riddle."
 ],
 "grid-backtrack": [
  "If the pencil moved right to get here, which way would undo that move?",
  "Start at the ending square. Try reversing just the last arrow with your finger.",
  "Read the arrows backward and reverse each direction. At the starting square, read the column then the row."
 ],
 "color-graph": [
  "Do two things need different colors when no line joins them?",
  "Pick two spots joined by a line and imagine giving them different colors. Look for somewhere to reuse a color.",
  "For each uncolored spot, cross out the colors of spots joined to it. Choose from the colors left."
 ],
 "periodic-double-next": [
  "Both bells ring now. When might their next rings land on the same beat again?",
  "Write the first few ring beats for each bell in two rows. Look for a number in both rows.",
  "Keep adding each bell's own wait time. Find the first matching beat after beat 1."
 ],
 "exact-budget": [
  "The biggest numbers aren't always your friends. Could taking one make your total too big?",
  "Try a few steps. Subtract the running total from the target to find how much you still need.",
  "Work backward from Finish, adding the costs of the last few steps. Compare those sums with your remaining amount. Undo earlier steps if none match."
 ],
 "balance-distribution": [
  "If all the weights are shared equally, what part of the total belongs on each side?",
  "Imagine sharing the total weight between two empty sides. Find the weight that each side needs.",
  "Start with the heaviest weight. Subtract it from half the total and find pieces that fill the gap."
 ],
 "partition": [
  "Can you fit a piece around a corner marker without covering another marker?",
  "Try a piece at an edge marker. Turn it and see whether each nearby marker still has enough room.",
  "Every marker needs its own piece. Undo a piece that traps another marker."
 ],
 "trade-optimize": [
  "A tempting deal can leave you with things you cannot spend. Look at what you get from each offer.",
  "Try spending as many sparks as you can on one offer, then use the leftovers on the other.",
  "Try one fewer first trade each time, spending the rest on the other. Divide each moon total by the cost of one final item. Compare how many whole items you can get."
 ],
 "latin": [
  "Which symbol is missing from an almost full row or column?",
  "Pick one empty spot. Imagine trying a missing symbol there and look down its column for a clash.",
  "Cross out symbols already in its row and column. Fill a spot when only one symbol is left."
 ],
 "word-cipher": [
  "Could a picture turn into a letter, and then into a number?",
  "Try following just the first picture through both keys. See what number it becomes.",
  "Do the same for each picture in order. Keep every digit, even a zero at the start."
 ],
 "fragment-picture": [
  "Look at the outside edges first. Imagine where a piece with two straight sides belongs in the frame.",
  "Try turning a corner piece to fit the border. Look for a neighboring piece that continues its lines.",
  "Match the lines and colors along every edge. Use the finished picture to solve the last clue."
 ],
 "unique-landmark": [
  "Can you find one object that appears in only one record?",
  "Pick an object and hunt for it in the other records. Mark it when it has no match.",
  "Check every object in each record. Cross out a record when it has an object with no match anywhere else."
 ],
 "periodic-single": [
  "Does the first flash need a wait, or is it already flash number one?",
  "Write the first flash beat. Try counting forward by the same wait time twice.",
  "Take the flash number asked for, minus one. Multiply by the wait and add the first beat."
 ],
 "maze-slide": [
  "Imagine a slide along one open row. Notice where the rock or edge would stop you.",
  "Look at the goal. Which direction could you slide from and actually stop there?",
  "Work backward from the goal. Find a spot in its row or column where a slide could stop. Trace possible slides back toward your starting spot."
 ],
 "view-top": [
  "Imagine looking straight down through a camera. Picture how a tall stack looks from there.",
  "Look down at each floor square. Mark it when at least one cube stands there."
 ],
 "timetable-single": [
  "Could a shuttle leave in time but still arrive too late?",
  "Try working out one shuttle's arrival by adding its journey time to its departure.",
  "Rule out shuttles with the wrong platform or departure time. Compare the remaining arrival times with the deadline."
 ],
 "add-subtract-groups": [
  "Imagine the equal groups before anything changes. How many things are there altogether?",
  "Draw two of the groups. Think of a quick way to count all the other groups too.",
  "Multiply the number of groups by the amount in each. Then add or subtract the story's change."
 ],
 "math-change-then-multiply": [
  "Does the number of groups stay the same after the change?",
  "Imagine the groups before and after that change. Find how many are there now.",
  "Multiply the new number of groups by how many things are in each."
 ],
 "math-change-then-divide": [
  "How many things can you really share after the story's first change?",
  "Imagine putting all the things you have after the change into one pile. Find its size.",
  "Divide that amount by the number or group size given in the question."
 ],
 "math-subtract-add": [
  "Imagine the things being used up before new ones arrive. What happens to the amount?",
  "Subtract what was used from the starting amount. Then add what arrives."
 ],
 "map-comparison": [
  "Could a map look right beside one map but wrong beside another?",
  "Pick a map and count how many marks it shares with another map. Try a different comparison.",
  "Write each map's matching counts with the others. Find the row where every count fits the clue."
 ],
 "max-score": [
  "Two paths can reach the same square. Which path would you want to keep?",
  "Try a square you can reach from above and from the left. Add the scores for both paths.",
  "For each square, add its value to the better score from above or left. Trace the best path back from Finish."
 ],
 "subset-crystals": [
  "Can you count a pack by using its rows instead of counting every crystal?",
  "Try one pack: count one row and imagine copying that row for the rest of the pack.",
  "Multiply rows by crystals per row for each pack. Subtract one pack from the target and find packs that fill the gap."
 ],
 "mirror-grid": [
  "Put your finger on a square next to the mirror. Imagine another finger the same distance across.",
  "Try matching the first two squares across the mirror. Notice what happens to their order.",
  "Copy each row from right to left, including empty squares. Keep each symbol in its original row."
 ],
 "coord-reverse": [
  "Is the order you travel the same as the order you need to tap?",
  "Follow the first two moves normally and write their landing letters. Leave out the starting square.",
  "Finish the route and write each landing letter. Read the list backward and tap the letters in that order."
 ],
 "periodic-double": [
  "Look at each star's first flash and the wait between flashes. How might you find a shared beat?",
  "Try writing a short row of flash beats for each star. Notice where each row jumps next.",
  "Continue both rows by their own wait times. Find the first beat that appears in both."
 ],
 "listen-sequence": [
  "Can you split the sounds into smaller groups to help you remember them?",
  "Replay the first group and say it out loud. Listen for the next group.",
  "Replay the whole recording. Compare each group with the buttons you picked, in order."
 ],
 "listen-tones": [
  "Try humming the first sound back to yourself. Listen for whether the next one is higher or lower.",
  "Replay the first two tones. Try the test buttons until you find sounds like them.",
  "Listen in small groups. Keep repeated tones in their own places and replay to check the order."
 ],
 "listen-route": [
  "Imagine a little traveler on the starting square. Each direction tells it where to move next.",
  "Replay the first two directions. Walk your finger along the map and leave it where you land.",
  "Replay and follow the remaining directions one at a time. Move from the square you are on."
 ],
 "listen-evidence": [
  "Which detail in a recording might rule out one choice?",
  "Replay one recording and say its important clue out loud. Do the same with the next recording.",
  "Check each choice against both things you heard. Replay to check any detail you are unsure about."
 ],
 "mirror-arrow": [
  "Imagine pointing left while looking in a mirror. Which way would your mirror copy point?",
  "Try the arrow nearest the mirror. Imagine pointing the same way and watching your own mirror copy.",
  "Read the row backward. Switch left and right arrows, but keep up and down arrows the same."
 ],
 "maze-walk": [
  "Look near the finish. Which open hallway can actually get you there?",
  "Trace that hallway backward with your finger until you reach a corner you can get to.",
  "Trace the whole path from Start with your finger first. Follow it one turn at a time."
 ],
 "open-choice": [
  "Which choice would you enjoy most?"
 ],
 "reverse-swaps": [
  "What would you do to undo just the very last swap?",
  "Try copying the final row and swapping the last two named items back. See what the earlier row looks like.",
  "Read the swaps from bottom to top. Change the two named places each time."
 ],
 "swap-parity": [
  "What happens when the same two people swap seats twice?",
  "Cross out pairs of swaps. Work out what any leftover swap does to the starting seats."
 ],
 "truth-check": [
  "What happens to each statement if you pretend the first choice has the key?",
  "Try that idea with one choice. Say which statements would be true and which would be false.",
  "Make a row of true or false marks for each possible choice. Find the count that fits the rule."
 ],
 "equal-groups": [
  "What do you notice about the number of things in each group?",
  "Multiply how many groups there are by how many things are in each one."
 ],
 "subtract-divide-groups": [
  "Can you use marbles that have already been set aside?",
  "Imagine pushing the marbles that are left into a pile. Find how many are there.",
  "Subtract the marbles set aside. Divide the rest by the size of one group. Count only full groups."
 ],
 "weigh-heavy": [
  "When two equal groups balance, could the heavier box be on either pan?",
  "Make groups of three, three and two. Weigh the groups of three and keep the possible hiding group.",
  "Compare two boxes from that group. A heavier side holds the heavy box. If they balance, look at the box left out."
 ],
 "pipe-minimum": [
  "Where does a pipe stop even though it should keep going?",
  "Look at the two tiles beside one break. See whether turning just one could fix both openings.",
  "Trace from each fixed end until you reach a break. Test the neighboring tiles before turning either. Count changed tiles and undo unnecessary turns."
 ],
 "voxel-repair": [
  "Can a tall stack hide a shorter stack in the photo?",
  "Look along the line through the damaged stack. Find the space where the model is shorter than the photo.",
  "Change only the damaged stacks until the views match. Add the heights of all stacks, even hidden ones."
 ],
 "digital-rotation": [
  "Imagine turning the whole display halfway around. Watch which end becomes the beginning.",
  "Pick the original last character. Imagine it turning upside down and see what its lines look like.",
  "Turn the whole display in your mind. Read each character from the new left edge, keeping any starting zero."
 ],
 "memory-missing": [
  "Can you give each page number a place in your memory, like seats in a row?",
  "Say the original numbers aloud in little groups. Compare each group with the pages that are left."
 ]
};
const scenes={
 "1:chest": [
  "Which digit appears in both clues about the other digits?",
  "Imagine the last digit as a box. Draw two boxes for the first digit and one plus three for the middle.",
  "The three digits together make four boxes plus three. Subtract three from the sum, divide by four, then build the digits."
 ],
 "1:shelter": [
  "Would a roof alone keep you safe from the rising water and wind?",
  "Imagine the water rising to the height in the clue. Which shelters would still be above it?",
  "Look at the roof and entrances of those shelters. Find one that keeps out both rain and wind."
 ],
 "1:pattern": "number-pattern",
 "1:fruit": "fruit-multiply-add",
 "1:birthday": [
  "Where does your birthday month come in the year? Start counting with January.",
  "Say the months aloud as you count. Put the three month numbers in order from smallest to biggest."
 ],
 "19:rune-floor": "tile-fit",
 "19:rune-floor-followup-1": "gear-forward",
 "19:rune-floor-followup-2": "timing-water",
 "24:sky-castle": "view-side",
 "24:portrait-traces": "constraints-choice",
 "24:star-chart": "coord-direct",
 "24:temple-blocks": "view-side",
 "24:palace-safety-order": "story-order",
 "5:candies": "multiply-add",
 "5:memory": "memory-objects",
 "5:diary": [
  "The cake was still untouched at bedtime. What kind of event could explain that?",
  "Draw the events in order, leaving a gap for the missing event. Test which choice fits that gap."
 ],
 "5:silent-cookie": "gesture",
 "5:rescue": "side-slot-order",
 "5:party": "equal-slices",
 "5:rainbow": "order-clues",
 "43:candies": "subtract-divide-share",
 "43:gingerbread-trail": "reflector",
 "43:memory": "word-clues",
 "43:goblin-market": "trade-chain",
 "43:goblin-market-followup-1": [
  "What happens when a full four-liter jug fills a three-liter jug? Look at what is left.",
  "Try filling A and pouring it into B until B is full. Notice the small amount left in A.",
  "Empty B, then pour A's leftover water into B. Fill A again. Think about how B's empty space can help."
 ],
 "43:goblin-market-followup-2": [
  "Which number could you multiply by 3 to make 18?",
  "Divide 18 by 3. Try making that amount with the other two cards, then use brackets and the 3."
 ],
 "43:rainbow": [
  "Does the second spell act on the first row or the row after it changes?",
  "Imagine the first spell flipping the row around. Write that new row on paper.",
  "Go through the new row one spot at a time. Change only the colors named by the second spell."
 ],
 "43:party": "side-slot-order",
 "45:syrup-flour": [
  "Star has more than Moon. What would happen if you took that extra amount away from Star?",
  "Imagine two bars for Star and Moon. Take the extra amount off Star and see how the bars match.",
  "Subtract the difference from their combined total, then divide by two for Moon. Find Star and Sun using their clues. Add the amounts shown in the recipe."
 ],
 "45:syrup-cart": [
  "Can a heavy item share the cart with a light one?",
  "Pick a heavy item. Imagine how much weight the cart could still carry beside it.",
  "Subtract that weight from the cart limit to find partners. Make as many safe pairs as you can without repeats. Count single trips too."
 ],
 "45:syrup-energy": "subset-exact",
 "45:syrup-barrels": [
  "A full barrel can help you measure syrup. What happens when you pour into a smaller barrel?",
  "Try filling barrel B from A. Look at how much syrup is left in A.",
  "Pour C into A until C is empty. Leave A alone. How can you use the empty space in C to share what remains?"
 ],
 "45:syrup-investigation": [
  "Do the pipes tell you what the liquids become, or just where they go?",
  "Follow one liquid along its pipe. Look in the manuals to see what it becomes.",
  "Do the same for the second liquid. Find the explanation that fits both paths and both manuals."
 ],
 "45:syrup-pipes": "pipe-connect-two",
 "31:frost-fold": "fold-single",
 "31:frost-fold-followup-1": "coord-route",
 "31:frost-fold-followup-2": "timetable-transfer",
 "31:snow-cancel-stamp": "overlay",
 "11:stamps": [
  "When two groups weigh the same, where could the heavy parcel still be?",
  "Make three groups of two parcels. Weigh two groups and work out which group could hide the heavy parcel.",
  "Compare the two parcels in that group. Use the scale to decide which one is heavier."
 ],
 "11:packing": "memory-objects",
 "11:cocoa": "railway",
 "11:sign": "balance-fixed-slots",
 "11:welcome": "domino-longest",
 "22:delivery-clues": "graph-deduction",
 "22:robot-rescue": "restricted-robot",
 "22:patrol-clock": "cycle",
 "22:robot-rescue-followup-1": "pipe-connect",
 "22:robot-rescue-followup-2": "memory-numbers",
 "22:sticky-mystery": [
  "Some clues tell us about the boxes before cleaning. Sort them from the clues about what happened afterward.",
  "Try placing Pip's note in the middle of a before-and-after picture. Match the jam and address clues to it.",
  "For each question, cross out choices that break a clue. Look for two explanations that fit the whole story."
 ],
 "22:correct-deliveries": [
  "Think of the packages as tools. What job does each customer need to do?",
  "Find the customer with the clearest need. Try matching a package to that job.",
  "Say each remaining customer's job aloud. Compare it with the packages left and use each package once."
 ],
 "15:parts": [
  "Can you turn right using only left turns? Try it with your finger.",
  "Trace a path to the wrench first, then to the panel. At a corner, try turning your finger left.",
  "Write forward moves for the straight parts and left turns at corners. Count the commands for both parts."
 ],
 "15:lock": [
  "What happens when you push farther from the middle of a seesaw?",
  "Compare the actions. Which could make the low side push less or the high side push more?"
 ],
 "15:power": "cycle",
 "15:reverse-gears": "gear-inverse",
 "15:keeper": [
  "Which switch can change the light that must stay off?",
  "Imagine flipping the switch connected to red. Notice what happens to the other lights too.",
  "Write which lights each switch flips. Two flips cancel each other. Look for switches that change the needed lights without changing red overall."
 ],
 "15:festival": "linked-lights",
 "46:homework-footprints": "grid-trail",
 "46:homework-note": "fragment-riddle",
 "46:homework-reverse-route": "grid-backtrack",
 "46:homework-gears": "gear-forward",
 "46:homework-investigation": "color-graph",
 "46:homework-bells": "periodic-double-next",
 "34:stone-bridge": "domino-longest",
 "34:stone-bridge-followup-1": "exact-budget",
 "34:stone-bridge-followup-2": "balance-distribution",
 "34:bridge-support": "view-side",
 "42:kingdom-split": "partition",
 "42:kingdom-split-followup-1": "trade-optimize",
 "42:seed-rescue-route": "exact-budget",
 "42:kingdom-split-followup-2": "tile-fit",
 "40:rune-security": "latin",
 "40:rune-security-followup-1": "word-cipher",
 "40:rune-security-followup-2": "fragment-picture",
 "40:garden-partition": "partition",
 "9:mailbags": "fold-single",
 "9:cargo": "unique-landmark",
 "9:snacks": "restricted-robot",
 "9:friend": "reflector",
 "9:launch": "periodic-single",
 "10:pattern": "unique-landmark",
 "10:seeds": "maze-slide",
 "10:path": [
  "Which pair of passengers must never be left alone together?",
  "Imagine a first trip. Look at the pair left behind when the driver leaves.",
  "List the possible first passengers. Cross out trips that leave the unsafe pair alone. After each safe trip, test which return trip keeps both banks safe."
 ],
 "10:bridge": "color-graph",
 "10:parade": "reflector",
 "33:tower-network": "color-graph",
 "33:tower-network-followup-1": "pipe-connect",
 "33:airship-platform-supports": "view-top",
 "33:tower-network-followup-2": "cycle",
 "33:airship-docking-schedule": "timetable-single",
 "12:supplies": {
  "multiply-add": "add-subtract-groups",
  "multiply-subtract": "add-subtract-groups",
  "add-multiply": "math-change-then-multiply",
  "subtract-multiply": "math-change-then-multiply",
  "add-divide": "math-change-then-divide",
  "subtract-divide": "math-change-then-divide",
  "subtract-add": "math-subtract-add"
 },
 "12:map-forgery": "map-comparison",
 "12:code": [
  "Imagine breaking the code into two pairs. Each pair has its own clue.",
  "Try finding a pair that makes the first sum with the bigger digit first.",
  "For each possible first pair, use the two digits left. Check their difference and order yourself."
 ],
 "12:trail": "maze-slide",
 "12:treasure": [
  "What does the crew need to find for the library?",
  "Read the mission again and imagine opening each chest. Which treasure would help the mission?"
 ],
 "12:island-escape-clues": [
  "Does the diary tell you the password itself, or how to find it?",
  "Follow the borrowed books through the receipt, letter and ship log. Look for the book that fits the diary's rule.",
  "Find that book in the catalog. Use the number the diary asks for."
 ],
 "12:crew": [],
 "16:tickets": [
  "Could a big ticket pack save trips but leave the wrong number of tickets to buy?",
  "Try imagining as many big packs as fit. Find the gap that the small packs would need to fill.",
  "Try one fewer big pack at a time. Fill each gap with small packs and compare the total pack counts."
 ],
 "16:route": "max-score",
 "16:signal": [
  "If exactly one friend lies, what must be true about the other friends?",
  "Pretend the first friend is lying. See whether all the other statements could be true.",
  "Try each friend in turn. Mark the statements true or false and look for exactly one false statement."
 ],
 "16:luggage": "railway",
 "16:welcome": "timetable-transfer",
 "39:crystal-reactor": "subset-crystals",
 "39:crystal-reactor-followup-1": "mirror-grid",
 "39:lighthouse-storage-chart": "coord-reverse",
 "39:crystal-reactor-followup-2": "overlay",
 "18:square": [
  "When you add all three sides, which spots get counted twice?",
  "Add the three side totals. Take away the total of all six pieces to find the corner sum.",
  "Fit the corners using that sum. Subtract each side’s two corner numbers from its target to find the middle."
 ],
 "18:circuit": [
  "Where would the top-left corner go after a turn to the right?",
  "Trace just the top row with your finger. Imagine the row swinging around to the right side.",
  "Turn each row into a column in your mind. Compare the resulting picture with the choices."
 ],
 "18:code": [
  "Does a correct digit count when it sits in the wrong place?",
  "Compare two attempts sharing a digit in the same spot. Notice what changed in their other spots.",
  "Write the possible digits for each position. Use each clue to cross out impossible combinations. Test the remaining codes against all the clue counts."
 ],
 "18:fraction": {
  "1,2,3,9": [
   "Could making a number close to 24 help you reach it with the other cards?",
   "Try pairing 9 with 3 using multiplication. Look at how close you get to 24.",
   "Find the gap from your product to 24. Use the two unused cards to make that gap."
  ],
  "2,4,5,6": [
   "Could a number bigger than 24 help you get there?",
   "Try pairing 5 with 6 using multiplication. Look at how close you get to 24.",
   "Find the gap between your product and 24. Use the two cards left to make that gap."
  ],
  "2,3,7,7": [
   "What if the two sevens worked in different parts of the expression?",
   "Try doubling just one of the sevens. Think about how close that brings you to 24.",
   "Use the unused seven and three to make the missing amount. Join the two parts yourself."
  ],
  "2,3,4,8": [
   "What small number could you multiply by 8 to make 24?",
   "Imagine 8 in one part of the expression. Find the amount the other three cards must make.",
   "Divide 24 by 8 to find that amount. Try adding two unused cards and subtracting the third inside brackets. Multiply the bracket by 8."
  ]
 },
 "18:signal": "periodic-double",
 "44:spy-entrance": "listen-sequence",
 "44:spy-sounds": "listen-tones",
 "44:spy-hallway": "listen-route",
 "44:spy-radio": [
  "Which digit in the recording helps you work out the other two?",
  "Replay the first clue and find the starting digit yourself. Imagine using it to solve the next clue.",
  "Replay the last clue and use its rule. Write the digits in speaking order and check each clue."
 ],
 "44:spy-investigation": "listen-evidence",
 "44:spy-final": "listen-evidence",
 "20:ghost-mirror": "mirror-arrow",
 "20:ghost-mirror-followup-1": "maze-walk",
 "20:ghost-mirror-followup-2": "order-clues",
 "20:ghost-mirror-followup-3": "open-choice",
 "20:party-crasher-clues": "graph-deduction",
 "20:ghost-swap": "reverse-swaps",
 "20:ghost-swap-followup-1": "memory-numbers",
 "20:ghost-swap-followup-2": "swap-parity",
 "27:time-mystery": "graph-deduction",
 "27:clock-portal": [
  "What happens to the hour hand when the minute hand makes a full trip around?",
  "Read the clock first. Imagine jumping ahead by just the whole hours of the wait.",
  "Add the remaining minutes. Move to the next hour for each full 60 minutes, then set the clock."
 ],
 "27:carnival-parade": [
  "Imagine sitting around a circle. Where would someone directly across from you sit?",
  "Draw lines between pairs who sit opposite each other. Try fitting them around any fixed seat.",
  "Fit the remaining people around the circle. Use the neighbor clues to test each empty seat."
 ],
 "27:carnival-parade-followup-1": [
  "Which helpers must stay near each other?",
  "Draw three spots and try fitting the two distance clues together before picking their places.",
  "Slide that group along the four places. Check whether the last helper can fit without breaking a clue."
 ],
 "27:carnival-parade-followup-2": [
  "Which end of a shoe tells you which way it points?",
  "Try the first numbered shoe. Look at its wide toe and see whether it faces up or down.",
  "Write Up or Down for each shoe number. Use your list in number order."
 ],
 "27:clock-password": "domino-longest",
 "3:bronze": [
  "Which symbols need to stay side by side like friends holding hands?",
  "Draw the four spots. Try placing the joined pair around the symbol whose spot you already know.",
  "Use the before clue to check the open spots. Look up the digits once every symbol is in place."
 ],
 "3:silver": "memory-objects",
 "3:gold": "truth-check",
 "3:friend": [
  "Think about how the ghost helped the team. Which choice might help everyone?"
 ],
 "3:wisdom": "equal-groups",
 "3:unity": "gesture",
 "3:courage": "constraints-choice",
 "3:escape-bridge": [
  "After two people cross, how will the platform get back to the others?",
  "Try imagining a pair that fits the weight limit. Leave room in your plan for someone to return.",
  "Plan a trip there and a trip back together. Check each pair's weight before sending them across."
 ],
 "3:portal": "constraints-choice",
 "6:mirror": "mirror-grid",
 "6:wheel": [
  "Which two available weights could be twice as heavy as each other?",
  "Pick a possible weight for C. Imagine two of that weight on the other side to find A.",
  "Double C for A, then add 3 kg to A for B. Check that each weight is available and used once."
 ],
 "6:performance": "gesture",
 "6:coaster": "pipe-connect-two",
 "6:marbles": "subtract-divide-groups",
 "6:diary": "story-order",
 "6:key": "truth-check",
 "6:friendship": [
  "Pick just one ride. How many different snack and guest pairs could go with it?",
  "Try making a little list of guests for one snack. Imagine making another list for every other snack.",
  "Multiply snacks by guests to count tickets for one ride. Multiply that amount by the number of rides."
 ],
 "7:memory": "memory-objects",
 "7:books": [
  "Why might a song going from A to Z help you arrange the colors?",
  "Try saying the color names aloud like the start of an ABC list. Look at their first letters.",
  "Put the names in ABC order, using later letters to break ties. Look up each color's number in that order."
 ],
 "7:cupcakes": "weigh-heavy",
 "7:laser": "maze-walk",
 "7:piano": [
  "Which bell has the fewest keys that can ring it?",
  "Try one key that rings that bell. Cross off every bell it rings.",
  "Choose a bell not crossed off yet. Try a key that rings it without ringing a crossed-off bell again."
 ],
 "7:accuse": [
  "Imagine a trail of visited rooms. Notice that the side numbers count rooms, not footsteps.",
  "Find a row or column with a tiny count. Imagine a path that visits only that many rooms there.",
  "Draw a path from Start. Subtract one from its row and column counts each time you visit a room."
 ],
 "7:pedestal": "fragment-picture",
 "7:charades": "gesture",
 "8:wand": "open-choice",
 "8:square": [
  "Which line has only one empty square?",
  "Try adding the numbers already in that line. Find how far their sum is from the line total.",
  "For each new empty spot, subtract the other numbers in its line. Check the rows, columns and diagonals."
 ],
 "8:jug": [
  "What is left when a full big jug fills the small jug?",
  "Try filling A and pouring into B until it's full. Notice the small amount left in A.",
  "Empty B, then pour A's leftover water into B. Fill A again. How could B's empty space help?"
 ],
 "8:circuit": "pipe-minimum",
 "8:owls": "truth-check",
 "8:silent": "gesture",
 "8:phoenix": [
  "Can a digit be part of the code without being in the right spot?",
  "Pick two clues that use the same digit. Imagine moving it and see which counts could change.",
  "Try a code on paper. Count right-digit, right-spot matches first, then the digits in the wrong spots."
 ],
 "8:wizard": "graph-deduction",
 "8:thirteenth": "linked-lights",
 "8:together": "voxel-repair",
 "38:dragon-hiding-clues": "voxel-repair",
 "38:dragon-trade": "trade-optimize",
 "38:dragon-scale": [
  "If a moon balances some feathers, could you trade one for the other without changing the weight?",
  "Imagine replacing the moon on the sun's scale with its matching feathers. Notice the new piles of feathers.",
  "Find each moon and sun's feather weight. Add the feather weights for two suns and one moon."
 ],
 "38:dragon-trade-followup-1": "timing-water",
 "38:dragon-bath-jugs": [
  "Could two jugs hold all the water you need for the bath? Look at their sizes.",
  "Fill B and C. Pour C into A, then B into A until A is full. Notice the leftover water.",
  "Fill C from A. Now A has the right amount. Think how B could get the water left in C."
 ],
 "38:dragon-trade-followup-2": "linked-lights",
 "38:dragon-bedrooms": "side-slot-order",
 "17:lock": "digital-rotation",
 "17:pages": "memory-missing",
 "17:key": "word-clues",
 "17:spell": "fragment-riddle",
 "17:ending": "reverse-swaps"
};
const api={ladders,scenes};if(typeof module!=='undefined')module.exports=api;root.HintCopy=api;
})(typeof window!=='undefined'?window:globalThis);
