// Daily set (rescheduled 2026-11-29: Unit 1 intro inserted on Nov 30). Week 1 (Number Theory), Day 3: remainders & repeating patterns.
// Builds toward units-digit cycles (diagnostic #5) and modular arithmetic (AMC 10 set #7).
(function () {
const TOPIC = { NT: 'Number Theory' };

const lessonCards = [
{ title: '🗺 Big picture: arithmetic with remainders',
  html: `<p>Remember from the Unit 1 intro: every division gives a quotient and a <b>remainder</b> (a = b × q + r). So far we mostly cared about remainder 0 (divisibility). Today the <b>remainder itself</b> is the star.</p>
  <div class="why"><b>The big discovery:</b> you can often <b>throw away the quotient</b> and calculate with remainders alone. Mathematicians call this <b>modular arithmetic</b>, and Gauss wrote the first full theory of it in 1801.
  You already use it every day: a clock works "mod 12". 3 hours after 11 o'clock is 2 o'clock, because 11 + 3 = 14, and 14 leaves remainder 2 when divided by 12.</div>
  <p>Today: why remainders can be added and multiplied, why patterns repeat in cycles, and how to find "the 2026th thing" in a pattern.</p>` },

{ title: '1. What a remainder really is',
  html: `<p>When you divide N by d, you get a quotient q and a remainder r:</p>
  <div class="ex"><b>N = d × q + r</b>, and the remainder is always <b>0 ≤ r &lt; d</b>.<br>
  47 ÷ 5: 47 = 5 × 9 + <b>2</b> → remainder 2. (A remainder of 7 would be impossible here: 7 ≥ 5 means another 5 still fits.)</div>
  <div class="why"><b>Useful way to think:</b> "N leaves remainder 7 when divided by 12" means N = 12k + 7 for some whole number k: N is one of 7, 19, 31, 43, …</div>`,
  check: { q: 'What is the remainder when 100 is divided by 7?', c: ['1', '2', '3', '4', '6'], a: 1,
    hint: 'Find the biggest multiple of 7 that is at most 100.', why: '7 × 14 = 98 and 100 − 98 = 2.' } },

{ title: '2. Clock and calendar math: cycles',
  html: `<p>Anything that repeats every k steps only cares about the <b>remainder when you divide by k</b>.</p>
  <div class="ex">Days repeat every 7. <b>100 days from Wednesday:</b> 100 = 7 × 14 + 2, so 14 full weeks land on Wednesday again, then +2 days → <b>Friday</b>.<br>
  A clock repeats every 12 hours: <b>50 hours after 3 o'clock</b>: 50 = 12 × 4 + 2 → 5 o'clock.</div>
  <div class="why"><b>Digit-sum bonus:</b> a number leaves the same remainder as its digit sum when divided by 9 (or 3). Example: 2026 → 2 + 0 + 2 + 6 = 10 → remainder 1. (That's why the rule for 9 works!)</div>`,
  check: { q: 'Today is Monday. What day of the week is it 30 days from today?', c: ['Tuesday', 'Wednesday', 'Thursday', 'Saturday', 'Sunday'], a: 1,
    hint: '30 = 7 × 4 + 2. Move 2 days forward from Monday.', why: '4 full weeks bring you back to Monday; 2 more days → Wednesday.' } },

{ title: '3. Remainders of sums and products',
  html: `<p>You can replace each number by its remainder <b>before</b> adding or multiplying.</p>
  <div class="ex"><b>(37 × 59) ÷ 5:</b> 37 leaves 2 and 59 leaves 4 → 2 × 4 = 8 → remainder <b>3</b>.<br>
  <b>(48 + 76) ÷ 7:</b> 48 leaves 6, 76 leaves 6 → 6 + 6 = 12 → remainder <b>5</b>.</div>
  <div class="why"><b>Why it works:</b> 37 = 5·7 + 2 and 59 = 5·11 + 4. When you multiply them out, every part except 2 × 4 contains a factor of 5, so only 2 × 4 = 8 matters for the remainder.</div>`,
  check: { q: 'What is the remainder when 23 × 24 is divided by 5?', c: ['0', '1', '2', '3', '4'], a: 2,
    hint: '23 leaves 3 and 24 leaves 4. Multiply the remainders: 3 × 4 = 12.', why: '12 = 5 × 2 + 2 → remainder 2. (Check: 23 × 24 = 552, which ends in 2.)' } },

{ title: '4. "What is the 2026th…?" Repeating patterns',
  html: `<p>For a pattern that repeats every k items, item number n matches item (remainder of n ÷ k).</p>
  <div class="ex">Pattern red, blue, green, red, blue, green, … (k = 3).<br>50th item: 50 = 3 × 16 + 2 → 2nd color → <b>blue</b>.<br>
  51st item: 51 = 3 × 17 + <b>0</b> → remainder 0 → the <b>LAST</b> color → <b>green</b>.</div>
  <div class="why"><b>⚠️ The #1 trap:</b> remainder 0 means "end of a full cycle", so it's the LAST item, not the first.</div>`,
  check: { q: 'The letters A B C D repeat forever: A B C D A B C D … What is the 40th letter?', c: ['A', 'B', 'C', 'D', 'Cannot tell'], a: 3,
    hint: '40 ÷ 4 = 10 remainder 0. What does remainder 0 mean?', why: 'Remainder 0 → the last letter of the cycle → D.' } },

{ title: '5. Two clever remainder tricks',
  html: `<div class="ex"><b>Trick 1: "remainder 1 every time".</b> N leaves remainder 1 when divided by 3, 4 and 5 → N − 1 is a multiple of all three → N − 1 = LCM(3, 4, 5) = 60 → N = <b>61</b>.</div>
  <div class="ex"><b>Trick 2: "one short every time".</b> N leaves remainder 2 ÷ 3, remainder 3 ÷ 4, remainder 4 ÷ 5. Each time N is 1 short of a multiple → N + 1 = 60 → N = <b>59</b>.</div>
  <div class="why">Both tricks turn a remainder puzzle into an <b>LCM</b> problem, connecting yesterday's lesson to today's.</div>`,
  check: { q: 'What is the smallest number greater than 1 that leaves remainder 1 when divided by 2, by 3, and by 4?', c: ['5', '7', '13', '25', '24'], a: 2,
    hint: 'N − 1 must be a multiple of 2, 3 and 4. Smallest one: LCM(2, 3, 4).', why: 'LCM(2, 3, 4) = 12, so N = 13. Check: 13 = 2·6+1 = 3·4+1 = 4·3+1 ✓' } },

{ title: '6. Counting numbers with a given remainder (and the AMC 8)',
  html: `<p>Numbers that leave remainder 3 when divided by 7 are 3, 10, 17, 24, …, which is 7k + 3.</p>
  <div class="ex"><b>How many from 1 to 100?</b> The biggest is 94 = 7 × 13 + 3, so k runs from 0 to 13 → <b>14 numbers</b>. (Off-by-one trap: 0 to 13 is 14 values, not 13.)</div>
  <div class="amc"><b>🧭 On the AMC 8:</b> remainder ideas appear about 1–2 times per test: days of the week, repeating patterns, "the 2026th digit", and units digits (tomorrow's lesson!).</div>`,
  check: { q: 'How many numbers from 1 to 50 leave a remainder of 2 when divided by 5?', c: ['9', '10', '11', '12', '25'], a: 1,
    hint: 'They are 2, 7, 12, …, 47. Write them as 5k + 2. What values does k take?', why: '47 = 5 × 9 + 2, so k = 0, 1, …, 9 → 10 numbers.' } }
];

const Q = [
{ t:'NT', skill:'NT.remainders', q:`Today is Wednesday. What day of the week will it be 100 days from today?`,
  c:['Monday','Thursday','Friday','Saturday','Sunday'], a:2,
  h:[`The days repeat every 7. Only the remainder of 100 ÷ 7 matters.`,
     `100 = 7 × 14 + 2. Move forward 2 days from Wednesday.`],
  steps:[
   `Every 7 days it's Wednesday again, so throw away full weeks.`,
   `100 ÷ 7 = 14 remainder 2 (since 7 × 14 = 98).`,
   `Move 2 days forward from Wednesday: Thursday, <b>Friday</b>.` ] },

{ t:'NT', skill:'NT.remainders', q:`What is the remainder when 2026 is divided by 9?`,
  c:['0','1','2','4','8'], a:1,
  h:[`A number and its digit sum leave the same remainder when divided by 9.`,
     `2 + 0 + 2 + 6 = 10. What is the remainder of 10 ÷ 9?`],
  steps:[
   `Shortcut: a number leaves the same remainder as its digit sum when divided by 9 (and by 3).`,
   `Digit sum: 2 + 0 + 2 + 6 = 10.`,
   `10 ÷ 9 = 1 remainder <b>1</b>.`,
   `Check: 9 × 225 = 2025, and 2026 − 2025 = 1 ✓` ] },

{ t:'NT', skill:'NT.remainders', q:`What is the remainder when 37 × 59 is divided by 5?`,
  c:['0','1','2','3','4'], a:3,
  h:[`You don't need to multiply 37 × 59. Find each number's remainder when divided by 5 first.`,
     `37 leaves 2 and 59 leaves 4. Multiply the remainders: 2 × 4 = 8. Now find 8's remainder.`],
  steps:[
   `37 = 35 + 2 → remainder 2.`,
   `59 = 55 + 4 → remainder 4.`,
   `Multiply the remainders: 2 × 4 = 8.`,
   `8 ÷ 5 = 1 remainder <b>3</b>.`,
   `Check: 37 × 59 = 2183, which ends in 3, so dividing by 5 leaves 3 ✓` ] },

{ t:'NT', skill:'NT.remainders', q:`What is the smallest positive integer that leaves remainder 2 when divided by 3, remainder 3 when divided by 4, and remainder 4 when divided by 5?`,
  c:['29','47','53','58','59'], a:4,
  h:[`Notice each remainder is exactly 1 less than the divisor. What happens if you add 1 to the number?`,
     `N + 1 is divisible by 3, 4, and 5. The smallest such number is LCM(3, 4, 5).`],
  steps:[
   `Each remainder is 1 less than its divisor, so N is "1 short" of a multiple of 3, of 4, and of 5.`,
   `That means N + 1 is a multiple of 3, 4, and 5.`,
   `The smallest common multiple: LCM(3, 4, 5) = 60.`,
   `N + 1 = 60, so N = <b>59</b>.`,
   `Check: 59 = 3·19 + 2 ✓, 59 = 4·14 + 3 ✓, 59 = 5·11 + 4 ✓` ] },

{ t:'NT', skill:'NT.remainders', q:`Beads are put on a string in the repeating color pattern red, blue, green, yellow, purple, red, blue, green, yellow, purple, … What color is the 2026th bead?`,
  c:['red','blue','green','yellow','purple'], a:0,
  h:[`The pattern repeats every 5 beads. Find the remainder of 2026 ÷ 5.`,
     `2026 = 5 × 405 + 1. Remainder 1 means the 1st color in the cycle.`],
  steps:[
   `The cycle has 5 colors, so bead number n has the same color as bead (remainder of n ÷ 5).`,
   `2026 ÷ 5 = 405 remainder 1 (since 5 × 405 = 2025).`,
   `Remainder 1 → the 1st color: <b>red</b>.`,
   `⚠️ If the remainder were 0, it would be the LAST color (purple), not the first.` ] },

{ t:'NT', skill:'NT.remainders', q:`How many integers from 1 to 100 leave a remainder of 3 when divided by 7?`,
  c:['12','13','14','15','16'], a:2,
  h:[`List them: 3, 10, 17, 24, … (start at 3 and keep adding 7).`,
     `The biggest one up to 100 is 94. Count how many steps of 7 go from 3 to 94.`],
  steps:[
   `The numbers are 3, 10, 17, …, each 7 more than the one before.`,
   `The largest one ≤ 100: 7 × 13 + 3 = 94 (the next, 101, is too big).`,
   `They are 7k + 3 for k = 0, 1, 2, …, 13.`,
   `That's 13 − 0 + 1 = <b>14</b> numbers.`,
   `⚠️ Off-by-one trap: k from 0 to 13 is 14 values, not 13.` ] },

{ t:'NT', skill:'NT.remainders', q:`When a number N is divided by 12, the remainder is 7. What is the remainder when N is divided by 4?`,
  c:['0','1','2','3','Not enough information'], a:3,
  h:[`Write N = 12k + 7 for some whole number k. Try a few: 7, 19, 31, …`,
     `12k is always a multiple of 4, so only the 7 matters. What is 7 ÷ 4's remainder?`],
  steps:[
   `N = 12k + 7 (some multiple of 12, plus 7).`,
   `12k = 4 × 3k is always divisible by 4, so it leaves no remainder.`,
   `So N leaves the same remainder as 7: 7 = 4 + 3 → remainder <b>3</b>.`,
   `Check with examples: 7 → 3, 19 → 3, 31 → 3 ✓ (the answer IS determined, since 4 divides 12).` ] },

{ t:'NT', skill:'NT.remainders', q:`What is the remainder when 1 + 2 + 3 + … + 100 is divided by 7?`,
  c:['0','1','2','3','4'], a:3,
  h:[`First find the sum: 1 + 2 + … + n = n(n + 1) ÷ 2.`,
     `The sum is 100 × 101 ÷ 2 = 5050. Now divide by 7: 7 × 721 = 5047.`],
  steps:[
   `Sum formula: 1 + 2 + … + 100 = 100 × 101 ÷ 2 = 5050.`,
   `Divide by 7: 7 × 700 = 4900, and 5050 − 4900 = 150.`,
   `150 = 7 × 21 + 3.`,
   `So the remainder is <b>3</b>. (Check: 7 × 721 = 5047 and 5050 − 5047 = 3 ✓)` ] }
];

// 📘 "Learn as you go" group (two-group design, preview 2026-12-03): each problem carries a short lesson box (teach), shown without
// pressing hint. Skip the lesson → this group first, then the 8 regular problems. Lesson done → the 8 regular problems (this group = bonus).
const P2 = [
{ t:'NT', skill:'NT.remainders',
  teach:{ title:'What a remainder is', html:`<p>Dividing N by d gives <b>N = d × q + r</b>, and the remainder is always smaller than d.</p>
    <div class="ex">"N leaves remainder 5 when divided by 8" means <b>N = 8k + 5</b>: start at 5 and keep adding 8 → 5, 13, 21, 29, …</div>` },
  q:`A number N leaves remainder 5 when divided by 8. Which of these could be N?`,
  c:['20','27','37','44','51'], a:2,
  h:[`Write the list 8k + 5: start at 5 and keep adding 8.`, `5, 13, 21, 29, 37, … Which choice is on the list?`],
  steps:[`Numbers with remainder 5 when divided by 8 are 5, 13, 21, 29, <b>37</b>, 45, …`, `Check: 37 = 8 × 4 + 5 ✓`, `The others: 20 → 4, 27 → 3, 44 → 4, 51 → 3.`] },

{ t:'NT', skill:'NT.remainders',
  teach:{ title:'Days of the week repeat every 7', html:`<p>Full weeks don't change the day, so only the <b>remainder when you divide by 7</b> matters.</p>
    <div class="ex">100 days from Wednesday: 100 = 7 × 14 + <b>2</b> → 14 full weeks, then 2 more days → <b>Friday</b>.</div>` },
  q:`Today is Saturday. What day of the week will it be 50 days from today?`,
  c:['Monday','Sunday','Tuesday','Friday','Saturday'], a:1,
  h:[`Divide 50 by 7 and keep only the remainder.`, `50 = 7 × 7 + 1. Move 1 day forward from Saturday.`],
  steps:[`7 full weeks (49 days) bring you back to Saturday.`, `50 = 49 + 1, so move 1 more day.`, `Saturday + 1 day = <b>Sunday</b>.`] },

{ t:'NT', skill:'NT.remainders',
  teach:{ title:'The digit-sum shortcut for 9', html:`<p>A number leaves the <b>same remainder as its digit sum</b> when divided by 9 (or by 3).</p>
    <div class="ex">2026 → 2 + 0 + 2 + 6 = 10 → 10 ÷ 9 leaves <b>1</b>. So 2026 ÷ 9 leaves remainder 1.</div>` },
  q:`What is the remainder when 123,456 is divided by 9?`,
  c:['0','4','6','8','3'], a:4,
  h:[`Add the digits: 1 + 2 + 3 + 4 + 5 + 6.`, `The digit sum is 21. What does 21 leave when divided by 9?`],
  steps:[`Digit sum: 1 + 2 + 3 + 4 + 5 + 6 = 21.`, `21 = 9 × 2 + 3 → remainder <b>3</b>.`, `Check: 9 × 13,717 = 123,453, and 123,456 − 123,453 = 3 ✓`] },

{ t:'NT', skill:'NT.remainders',
  teach:{ title:'Multiply the remainders, not the big numbers', html:`<p>Replace each number by its remainder <b>first</b>, then multiply.</p>
    <div class="ex">(37 × 59) ÷ 5: 37 leaves 2, 59 leaves 4 → 2 × 4 = 8 → 8 leaves <b>3</b>.</div>` },
  q:`What is the remainder when 43 × 78 is divided by 5?`,
  c:['0','1','2','3','4'], a:4,
  h:[`43 leaves 3 and 78 leaves 3 when divided by 5.`, `Multiply the remainders: 3 × 3 = 9. What does 9 leave when divided by 5?`],
  steps:[`43 = 40 + 3 → remainder 3.`, `78 = 75 + 3 → remainder 3.`, `3 × 3 = 9 = 5 + 4 → remainder <b>4</b>.`, `Check: 43 × 78 = 3354, which ends in 4 ✓`] },

{ t:'NT', skill:'NT.remainders',
  teach:{ title:'Add the remainders too', html:`<p>Sums work the same way: add the remainders, then take the remainder again.</p>
    <div class="ex">(48 + 76) ÷ 7: 48 leaves 6, 76 leaves 6 → 6 + 6 = 12 → 12 leaves <b>5</b>.</div>` },
  q:`What is the remainder when 50 + 51 + 52 is divided by 7?`,
  c:['5','6','0','2','4'], a:1,
  h:[`49 is a multiple of 7, so 50 leaves 1. What do 51 and 52 leave?`, `The remainders are 1, 2 and 3. Add them.`],
  steps:[`50 = 49 + 1, 51 = 49 + 2, 52 = 49 + 3.`, `Add the remainders: 1 + 2 + 3 = <b>6</b> (less than 7, so that's the remainder).`, `Check: 50 + 51 + 52 = 153 = 7 × 21 + 6 ✓`] },

{ t:'NT', skill:'NT.remainders',
  teach:{ title:'Repeating patterns (and the remainder-0 trap)', html:`<p>If a pattern repeats every k items, item n matches the remainder of n ÷ k.</p>
    <div class="ex">red, blue, green, red, blue, green, … The 51st: 51 = 3 × 17 + <b>0</b>. Remainder 0 = a full cycle just ended → the <b>LAST</b> color, green.</div>` },
  q:`The symbols ★ ● ▲ repeat forever: ★ ● ▲ ★ ● ▲ … What is the 60th symbol?`,
  c:['★','●','▲','■','Cannot tell'], a:2,
  h:[`The pattern repeats every 3 symbols. Find the remainder of 60 ÷ 3.`, `Remainder 0. Is that the first symbol or the last one?`],
  steps:[`60 = 3 × 20 + 0.`, `Remainder 0 means 20 full cycles just finished.`, `So the 60th symbol is the last one in the cycle: <b>▲</b>.`] },

{ t:'NT', skill:'NT.remainders',
  teach:{ title:'The "remainder 1 every time" trick', html:`<p>If N leaves remainder 1 when divided by several numbers, then <b>N − 1 is a multiple of all of them</b>.</p>
    <div class="ex">Remainder 1 when divided by 3, 4 and 5 → N − 1 = LCM(3, 4, 5) = 60 → N = <b>61</b>.</div>` },
  q:`What is the smallest number greater than 1 that leaves remainder 1 when divided by 4, by 5, and by 6?`,
  c:['21','31','41','61','121'], a:3,
  h:[`N − 1 must be a multiple of 4, 5 and 6.`, `The smallest common multiple is LCM(4, 5, 6) = 60.`],
  steps:[`N − 1 is divisible by 4, 5 and 6.`, `LCM(4, 5, 6) = 60, so N − 1 = 60 and N = <b>61</b>.`, `Check: 61 = 4·15 + 1 = 5·12 + 1 = 6·10 + 1 ✓ (121 also works but is not the smallest.)`] },

{ t:'NT', skill:'NT.remainders',
  teach:{ title:'Counting numbers with a given remainder', html:`<p>Numbers that leave remainder 3 when divided by 7 are <b>7k + 3</b>: 3, 10, 17, … Count the values of k.</p>
    <div class="ex">From 1 to 100: the biggest is 94 = 7 × 13 + 3, so k = 0, 1, …, 13 → <b>14</b> numbers (not 13!).</div>` },
  q:`How many numbers from 1 to 60 leave a remainder of 4 when divided by 9?`,
  c:['6','7','8','9','5'], a:1,
  h:[`List them: 4, 13, 22, … (keep adding 9).`, `The biggest one up to 60 is 58 = 9 × 6 + 4. So k goes from 0 to 6.`],
  steps:[`The numbers are 9k + 4: 4, 13, 22, 31, 40, 49, 58.`, `The next one, 67, is too big.`, `k = 0, 1, …, 6 → <b>7</b> numbers.`] }
];
[1,2,2,4,3,5,0,2].forEach((r, i) => { Q[i].ref = r + 1; });   // which lesson card each problem uses

// Typed concept questions (one per lesson card, same order as lessonCards). He types first; then he sees the model answer.
const ASKS = [
 { q: 'What does it mean that a clock works "mod 12"?', model: 'Only the remainder after dividing by 12 matters for the clock: 14 o\'clock is the same as 2 o\'clock, because 14 = 12 + 2.' },
 { q: 'When you divide by 7, why must the remainder be less than 7?', model: 'If the remainder were 7 or more, another 7 would still fit, so the quotient could go up by 1.' },
 { q: 'How do you find what day of the week it will be 100 days from now? Explain the idea.', model: 'Days repeat every 7, so full weeks don\'t matter. Only the remainder of 100 ÷ 7 (which is 2) matters, so move 2 days forward.' },
 { q: 'Why can you multiply the remainders instead of the big numbers?', model: 'Each number is (a multiple of 5) + its remainder. When you multiply, every part except remainder × remainder contains a 5, so only remainder × remainder affects the answer.' },
 { q: 'In a repeating pattern, what does a remainder of 0 tell you?', model: 'The item is the LAST one in the cycle, because a whole number of cycles has just finished.' },
 { q: 'Explain the "N + 1" trick for: remainder 2 ÷ 3, remainder 3 ÷ 4, remainder 4 ÷ 5.', model: 'Each time N is one short of a multiple, so N + 1 is a multiple of 3, 4 and 5. The smallest is LCM = 60, so N = 59.' },
 { q: 'How many numbers from 1 to 50 leave remainder 1 when divided by 10? Explain how you counted.', model: '1, 11, 21, 31, 41: that\'s 5. They are 10k + 1 for k = 0, 1, 2, 3, 4.' }
];
lessonCards.forEach((c, i) => { if (ASKS[i]) c.ask = ASKS[i]; });

registerSet({
  id: '2026-12-03-remainders', kind: 'practice', warmupFrom: '2026-12-02-divisors', limitMin: 40, color: '#2f8f6f',
  titleText: 'Day 3: Remainders & Patterns', title: '🔁 Day 3: Remainders &amp; Patterns',
  limitNote: 'Time to wrap up today\'s quest.',
  intro: `<p class="big">Week 1 · Number Theory · Day 3. Read the lesson, then beat 8 problems. Reopen the lesson any time with 📘.</p>`,
  lessonCards, topics: TOPIC, questions: Q, practice2: P2
});
})();
