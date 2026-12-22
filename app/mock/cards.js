/* Revision cards: [class, question, answer]. Every card is one question and answer already taught and reviewed in that class; no new facts here.
   The order inside a class fixes the card's id (A00-1, A00-2 …): add new cards at the end of a class, never in the middle. */
const CARDS = [
  ['A00', 'A bank in London draws a draft on an Indian bank, payable in rupees. Is it foreign exchange?', 'Yes. It says rupees, but it was drawn abroad.'],
  ['A00', 'You need more rupees to buy one dollar. Is the rupee stronger or weaker?', 'Weaker. Each rupee buys less of a dollar.'],
  ['A00', 'A spot deal is struck on a Friday. On which day does it settle?', 'Tuesday, the second working day. Saturday and Sunday don’t count.'],
  ['A00', 'A customer’s forward falls due on a holiday known a month ago. Deliver before or after?', 'Before. A known holiday pulls back, a sudden one pushes forward.'],
  ['A00', 'Since when has the market set the rupee’s rate?', 'March 1993. 1991 was the devaluation, and 1992 the dual rate, LERMS.'],
  ['A00', 'Inflation in India runs above inflation in the US. What happens to the rupee?', 'It weakens. The same goods get dearer faster in India.'],
  ['A00', 'Which four currencies are quoted as US dollars for one unit?', 'The pound, the euro, the Australian dollar and the New Zealand dollar.'],

  ['A01', 'A father sends dollars abroad. Is the bank buying or selling?', 'Selling. The dollars go out. Always ask it from the bank’s side.'],
  ['A01', 'Which rate is the highest on the ladder, and which is the lowest?', 'Bill selling is at the top. Bill buying is at the bottom.'],
  ['A01', 'Bill selling: is its margin added to the ask or to TT selling?', 'To TT selling. It is built in two steps.'],
  ['A01', 'An export bill the bank bought comes back unpaid. At which rate is it recovered?', 'TT selling. The bank undoes its purchase, so it flips.'],
  ['A01', 'A customer cancels a forward purchase contract on its due date. Which rate?', 'TT selling. The bank had agreed to buy, so it undoes that by selling.'],
  ['A01', 'Who fixes the bank’s margin: FEDAI, RBI or the bank?', 'The bank itself. FEDAI only says which rate fits which deal.'],

  ['A02', 'An Indian bank writes about its own dollar account in New York. What does it call it?', 'Nostro: our account with you.'],
  ['A02', 'The New York bank replies about that same account. What does it call it?', 'Vostro: your account with us.'],
  ['A02', 'A third bank writes about that account. What does it call it?', 'Loro: their account.'],
  ['A02', 'Does SWIFT settle a payment?', 'No. It carries the message. The money settles in accounts and payment systems.'],
  ['A02', 'Fedwire, CHIPS, CHAPS, T2: which one is private and net?', 'CHIPS. The other three settle each payment in full.'],
  ['A02', 'Can a bank keep a correspondent relationship with a shell bank if its Board approves?', 'No. Never, with any approval.'],
  ['A02', 'Who developed RTGS, and who runs it?', 'IDRBT developed it. RBI runs it.'],

  ['A03', 'Where do buying rates start, and where do selling rates start?', 'Buying from the bid, selling from the ask.'],
  ['A03', 'The margin is 0.15%, taken off a buying rate. What do you multiply by?', '0.9985. For a selling rate you would multiply by 1.0015.'],
  ['A03', 'You rounded TT selling to four decimals. Which figure goes into bill selling?', 'The full one. Round to show, keep full to build.'],
  ['A03', 'The margin is given in paise. Multiply, or add and take away?', 'Add or take away. Per cent means multiply.'],
  ['A03', 'An NRI’s FCNR(B) deposit matures and he wants rupees. Which rate?', 'TT buying. The dollars are already with the bank.'],
  ['A03', 'The bank buys a customer’s foreign cheque today. Which rate?', 'Bill buying. The bank pays first and collects later.'],

  ['A04', 'The dollar sits on opposite sides in the two quotes. Multiply or divide?', 'Multiply, like with like: bid with bid, ask with ask.'],
  ['A04', 'The dollar sits on the same side in both quotes. What do you do?', 'Divide, and cross the sides.'],
  ['A04', 'For the yen-rupee bid, which dollar-yen figure do you divide by?', 'The ask, the bigger one, so the bid comes out smaller.'],
  ['A04', 'What is the last check on any cross rate?', 'The bid must be below the ask.'],
  ['A04', 'In the chain rule, what joins one ring to the next?', 'The same currency. Right side on top, left side below.'],

  ['A05', 'A one-month forward is counted from which date?', 'From spot, not from the day of the deal.'],
  ['A05', 'Forward points read 0.24, 0.20. Premium or discount?', 'Discount. Big then small, so take it off.'],
  ['A05', 'Which currency trades at a forward discount?', 'The one with the higher interest rate.'],
  ['A05', 'The bank sells an option forward and the dollar is at a premium. Which date does it price for?', 'The last date. The premium is biggest there.'],
  ['A05', 'How long can the option period in a forward contract be?', 'One month at most.'],
  ['A05', 'An export bill waits 85 days and the dollar is at a premium. Two months’ premium or three?', 'Two. The bank is buying, so it rounds down to completed months.'],
];
