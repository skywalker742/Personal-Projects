/* Winter Break Study Lab: reading schedule and quiz content.
   Daily question: [guide, question, [correct, wrong, wrong, wrong], explanation].
   Comprehensive MC: [question, [correct, wrong, wrong, wrong], explanation].
   ANSWER_KEY was generated at random first (balanced A–D, no letter three times in a row);
   the page places each correct option at the letter the key gives. */
const ANSWER_KEY = {
 "cb101": {
  "days": [
   "BDDBAACC",
   "CDDCABBA",
   "ACBDDACB",
   "BADCCADB"
  ],
  "comp": "CBAABDACDCDB"
 },
 "price": {
  "days": [
   "CBBDAA",
   "BCDBCA",
   "ABCABD",
   "CCDABD",
   "BAACCD"
  ],
  "comp": "DABABCCDADCB"
 },
 "repo": {
  "days": [
   "CABBDC",
   "DBCABC",
   "CCBADB",
   "BACABD",
   "DBBCAC",
   "ABCCBD"
  ],
  "comp": "ADCADBCADBBC"
 },
 "blinder": {
  "days": [
   "ADDBBC",
   "DAADBC",
   "BAACCD",
   "ACADDB",
   "DCDBBA",
   "DDABBC",
   "CACADB",
   "DCCAAB",
   "CDABBC",
   "CBCBAD"
  ],
  "comp": "CDCADDCABABB"
 },
 "tbtf": {
  "days": [
   "BDAC",
   "DCAB",
   "BDCA",
   "BADC",
   "CABD"
  ],
  "comp": ""
 },
 "tdt": {
  "days": [
   "DBCA",
   "CBDA",
   "ACDB",
   "DCAB",
   "BDAC",
   "CDAB"
  ],
  "comp": ""
 }
};
const CONTENT = {};

CONTENT.cb101 = {
 "days": [
  {
   "date": "2026-12-13",
   "read": "Ch 1–2: Types of Money · The Money Creators",
   "pages": "PDF pp. 8–46 · about 39 pages",
   "Q": [
    [
     "Ch 1: reserves and nonbanks",
     "A pension fund sells $50 million of Treasuries to the Fed. Right after the trade, which change shows up in the banking system?",
     [
      "Reserves and deposits both rise by $50 million",
      "Reserves rise by $50 million; deposits don't move",
      "Deposits rise by $50 million; reserves don't move",
      "Reserves fall as the bank buys the bonds"
     ],
     "The pension fund can't hold reserves, so the Fed pays its bank in reserves and the bank credits the fund with a new deposit. Both go up."
    ],
    [
     "Ch 1: why Treasuries are money",
     "Why does Wang argue that Treasuries work as money for a large institutional investor?",
     [
      "Big deposits exceed insurance, and repo makes Treasuries liquid",
      "Treasuries are legal tender for paying all private debts",
      "Anyone can hold Treasuries as reserves in an account at the Fed",
      "The Fed guarantees to buy Treasuries back at par value"
     ],
     "Big investors can't hold reserves and their deposits are mostly uninsured. Treasuries are safe, pay interest and can be turned into cash at once through sales or repo."
    ],
    [
     "Ch 1: the hierarchy",
     "In Wang's picture, which statement about the four types of money is correct?",
     [
      "They trade one-for-one in normal times but can break apart in a crisis",
      "They are always perfect substitutes because the Fed guarantees all four",
      "Only reserves and currency count as money; the others are just credit",
      "Treasuries rank above reserves because they pay a higher rate of interest"
     ],
     "In normal times all four convert freely. In stress, the links break, which is when the Fed has to step in."
    ],
    [
     "Ch 1: TGA flows",
     "On a big tax date, money moves from bank accounts into the Treasury General Account. What happens to bank reserves?",
     [
      "They fall, because the TGA sits at the Fed",
      "They rise, because the Treasury banks privately",
      "They stay flat, since only deposits move",
      "They rise, because the Fed buys bills that day"
     ],
     "The TGA is an account at the Fed, so payments into it drain reserves. That's why tax dates can tighten funding markets, as in September 2019."
    ],
    [
     "Ch 1: scarce to ample",
     "Why did the Fed switch from steering rates by changing the quantity of reserves to paying administered rates?",
     [
      "QE left so many reserves that small changes no longer moved rates",
      "Congress banned open market operations after the 2008 crisis",
      "Banks stopped needing reserves once deposit insurance was raised",
      "Primary dealers refused to trade with the Fed after Lehman's fall"
     ],
     "With about $30 billion in reserves before 2008, small operations moved the funds rate. With trillions after QE, the Fed sets a floor with interest on reserves and ON RRP."
    ],
    [
     "Ch 1: bank lending",
     "A bank makes a $1,000 loan and credits the borrower's account. What has the bank done?",
     [
      "Created a new $1,000 deposit, which is new money",
      "Lent out $1,000 of reserves it already held",
      "Moved $1,000 of its own equity to the borrower",
      "Borrowed $1,000 from the Fed's discount window"
     ],
     "The loan (asset) and the deposit (liability) appear together. Banks create deposits when they lend, which is why Wang calls them money creators."
    ],
    [
     "Ch 2: the Treasury as money creator",
     "In what sense does Wang call the Treasury a money creator?",
     [
      "It issues Treasuries, which act as money for investors",
      "It prints the paper currency and coins used by the Fed",
      "It can create new reserves by spending from the TGA",
      "It sets the reserve requirement for every U.S. bank"
     ],
     "Because Treasuries are a type of money in Wang's framework, issuing them creates money for the investors who hold them."
    ],
    [
     "Ch 2: the purpose of QE",
     "According to Wang, what is the main goal of quantitative easing?",
     [
      "To lower longer-term yields once overnight rates are at zero",
      "To give banks more reserves so they will lend more to firms",
      "To raise inflation directly by printing money for spending",
      "To fund the government's deficit at a cheaper interest rate"
     ],
     "Wang stresses that QE works by buying long-dated bonds to push down their yields. The extra reserves are a side effect, not the goal."
    ]
   ]
  },
  {
   "date": "2026-12-14",
   "read": "Ch 3–4: The Shadow Banks · The Eurodollar Market",
   "pages": "PDF pp. 47–89 · about 43 pages",
   "Q": [
    [
     "Ch 3: shadow bank weakness",
     "What weakness do shadow banks have that commercial banks mostly don't?",
     [
      "No insured deposits or routine Fed backstop, so they face runs",
      "They can't hold Treasuries or agency securities on their books",
      "They must keep 100% reserves against all short-term borrowing",
      "They are banned from lending for longer than one year at a time"
     ],
     "Shadow banks fund long assets with short borrowing like banks do, but without deposit insurance or the discount window."
    ],
    [
     "Ch 3: primary dealer duties",
     "Which obligation comes with being a primary dealer?",
     [
      "Bidding at every Treasury auction and trading with the Fed",
      "Holding all reserves for the U.S. Treasury at all times",
      "Keeping a fixed share of assets in agency mortgage bonds",
      "Lending to small businesses at the Fed's discount rate"
     ],
     "Primary dealers are the Fed's counterparties and must bid at auctions. Nearly all are owned by big banks."
    ],
    [
     "Ch 3: matched book",
     "A dealer lends cash to a hedge fund for one month and funds it with overnight repo. What is its main risk?",
     [
      "Overnight lenders refuse to roll the funding",
      "The hedge fund's collateral pays a coupon early",
      "Treasury auctions are too large to bid on",
      "The Fed raises interest on reserves too slowly"
     ],
     "The spread comes from borrowing short and lending longer. If overnight funding dries up, the dealer is stuck, as Bear Stearns found in 2008."
    ],
    [
     "Ch 3: Bear Stearns",
     "What did the Fed create in March 2008, around Bear Stearns's collapse?",
     [
      "The Primary Dealer Credit Facility",
      "The Money Market Liquidity Facility",
      "The Main Street Lending Program",
      "The Standing Repo Facility for banks"
     ],
     "The PDCF let primary dealers borrow from the Fed directly under Section 13(3), since they had no discount window access."
    ],
    [
     "Ch 3: September 2019",
     "Why does Wang say the September 2019 repo spike happened even though reserves were in the trillions?",
     [
      "Big banks wouldn't lend their reserves despite high repo rates",
      "The Fed had stopped paying any interest on excess reserves",
      "Money funds had moved nearly all their cash into stock funds",
      "Treasury auctions had been suspended for the whole month"
     ],
     "Regulation and internal liquidity rules made big banks hold on to reserves, so a tax date and settlement drained cash and rates spiked."
    ],
    [
     "Ch 3: the FHLBs",
     "How do the Federal Home Loan Banks connect to money markets?",
     [
      "They borrow from money funds and lend to member banks",
      "They create reserves and lend them to primary dealers",
      "They insure money market funds against breaking the buck",
      "They run the tri-party repo platform for the whole market"
     ],
     "The FHLBs issue short-term debt, much of it bought by government money funds, and lend the proceeds to banks as advances."
    ],
    [
     "Ch 4: Eurodollar origin",
     "What does Wang give as a main driver of the Eurodollar market's growth?",
     [
      "Regulatory arbitrage plus global demand for dollars",
      "A Fed rule that required banks to lend dollars abroad",
      "European governments printing dollars to pay for imports",
      "The return to the gold standard after World War Two"
     ],
     "Offshore banks avoided U.S. rules like reserve requirements and rate caps, while the world needed dollars for trade and finance."
    ],
    [
     "Ch 4: dollar shortages",
     "Why can a global crisis cause a shortage of dollars outside the U.S.?",
     [
      "Foreign firms owe dollars but can't create them",
      "The Fed stops paying interest on offshore dollars",
      "Foreign central banks must sell all dollar reserves",
      "Dollar coupons on Treasuries are paid only in the U.S."
     ],
     "Foreign banks and companies borrow in dollars, but only the Fed creates them. When funding dries up, they scramble for dollars."
    ]
   ]
  },
  {
   "date": "2026-12-15",
   "read": "Ch 5–7: Interest Rates · Money Markets · Capital Markets",
   "pages": "PDF pp. 90–155 · about 66 pages",
   "Q": [
    [
     "Ch 5: the rate floor",
     "Why don't money market funds lend in the market below the ON RRP rate?",
     [
      "They can always lend to the Fed at that rate",
      "They are legally banned from lending to banks",
      "They earn interest on reserves at a higher rate",
      "Their shareholders vote against low-rate loans"
     ],
     "ON RRP gives nonbanks like money funds a risk-free option at the Fed, so it sets a floor under market rates."
    ],
    [
     "Ch 5: term premium",
     "The 10-year yield rises while expected future short rates stay the same. What has changed?",
     [
      "The term premium has gone up",
      "The Fed has cut overnight rates",
      "Interest on reserves has fallen",
      "Real inflation has turned negative"
     ],
     "Long yields equal expected short rates plus a term premium. If expectations are unchanged, the premium did the work."
    ],
    [
     "Ch 5: reading futures",
     "If Eurodollar futures prices fell sharply after a Fed speech, what would traders conclude?",
     [
      "Markets now expect higher short-term rates ahead",
      "Markets now expect the Fed to cut rates soon",
      "The euro is set to gain ground against the dollar",
      "The Fed plans to shrink its bond holdings soon"
     ],
     "Futures were priced as 100 minus the rate. Falling prices mean higher expected rates."
    ],
    [
     "Ch 6: tri-party repo",
     "Who usually lends cash in the tri-party repo market?",
     [
      "Money market funds lending against collateral",
      "Hedge funds borrowing to buy Treasury bonds",
      "The Fed lending reserves to primary dealers",
      "Foreign central banks swapping their euros"
     ],
     "Money funds are the big cash lenders in tri-party, with dealers borrowing against general collateral."
    ],
    [
     "Ch 6: SOFR vs LIBOR",
     "Why was SOFR chosen to replace LIBOR?",
     [
      "It rests on a deep market of real secured trades",
      "It builds in a premium for banks' credit risk",
      "It is set each day by a panel of large banks",
      "It covers unsecured loans in many currencies"
     ],
     "LIBOR relied on bank estimates in a thin market. SOFR is based on around $1 trillion of actual overnight repo trades."
    ],
    [
     "Ch 6: commercial paper",
     "In a panic, why is commercial paper more fragile than repo?",
     [
      "It is unsecured, so lenders have no collateral",
      "It is always longer than one year to maturity",
      "Only the Treasury is allowed to issue it",
      "It can only be bought by foreign central banks"
     ],
     "CP has nothing behind it but the issuer's credit, so lenders pull back fast when they're nervous, as in 2008 and 2020."
    ],
    [
     "Ch 7: convexity",
     "Rates fall sharply. Why does an Agency MBS holder gain less than a Treasury holder with similar duration?",
     [
      "Homeowners refinance, so bonds are repaid early",
      "Agency bonds lose their government guarantee",
      "The Fed must sell all of its MBS when rates fall",
      "MBS coupons reset lower right away to match"
     ],
     "Prepayments cap price gains, which is negative convexity."
    ],
    [
     "Ch 7: auctions",
     "Why does every Treasury auction get fully covered?",
     [
      "Primary dealers are required to bid",
      "The Fed buys whatever is left over",
      "Banks must buy a set share by law",
      "The Treasury lowers the price until filled"
     ],
     "Primary dealers' bidding obligation ensures the auction is fully covered, although a weak auction can still clear at a higher yield."
    ]
   ]
  },
  {
   "date": "2026-12-16",
   "read": "Ch 8–9: Crisis Monetary Policy · How to Fed Watch",
   "pages": "PDF pp. 156–201 · about 46 pages",
   "Q": [
    [
     "Ch 8: 13(3) limits",
     "What limits come with Section 13(3) emergency lending?",
     [
      "Needs unusual and exigent circumstances and Treasury approval",
      "Can be used only to lend to commercial banks and their parents",
      "Must be repaid within one week and only in physical currency",
      "Requires a vote of Congress before each new loan can be made"
     ],
     "Since Dodd-Frank, 13(3) programs must be broad-based and approved by the Treasury Secretary."
    ],
    [
     "Ch 8: Treasury equity",
     "Why did the 2020 corporate credit facilities need Treasury equity?",
     [
      "It took first losses so the Fed's lending stayed protected",
      "The Fed had used up all its reserves on Treasury purchases",
      "The Fed can't lend to anyone without an act of Congress",
      "Treasury had to own the bonds so the Fed could earn interest"
     ],
     "The Fed is meant to lend against good collateral. Treasury money from the CARES Act absorbed losses first."
    ],
    [
     "Ch 8: announcement effect",
     "The Fed bought only a small amount of corporate bonds in 2020. Why did spreads still tighten sharply?",
     [
      "Promising to buy calmed fear enough to restore private demand",
      "The Fed secretly bought far more than it reported each month",
      "Companies were banned from issuing new bonds during the crisis",
      "Banks were ordered to buy every bond the Fed did not buy"
     ],
     "The backstop itself was the main tool. Once investors knew the Fed stood behind the market, they came back."
    ],
    [
     "Ch 8: yield curve control",
     "How does yield curve control differ from regular QE?",
     [
      "It targets a yield level, not a quantity of purchases",
      "It only buys short-term bills, never long-term bonds",
      "It is done by the Treasury instead of the central bank",
      "It raises long-term rates instead of lowering them"
     ],
     "Under YCC the central bank buys whatever amount it takes to hold a set yield, as the Bank of Japan does."
    ],
    [
     "Ch 9: the 2020 framework",
     "Under the 2020 framework, how should the Fed respond to unemployment below estimates of its natural rate?",
     [
      "It shouldn't tighten for that alone without inflation",
      "It should raise rates early to head off any inflation",
      "It should sell bonds to cool down the labor market",
      "It should raise its inflation target to four percent"
     ],
     "The Fed said it would respond to shortfalls of employment, not deviations, so low unemployment alone isn't a reason to hike."
    ],
    [
     "Ch 9: dot plot",
     "What is a known limitation of the dot plot?",
     [
      "It shows views, not a commitment, and isn't tied to members",
      "It is released only after each rate decision has been made",
      "It shows only the Chair's view of the path of interest rates",
      "It covers only the next meeting, not the coming several years"
     ],
     "The dots are anonymous projections that change with the data. They aren't a promise."
    ],
    [
     "Ch 9: H.4.1",
     "A Fed watcher wants to know this week's level of reserves and ON RRP usage. Which release should they check?",
     [
      "The weekly H.4.1",
      "The Beige Book",
      "The FOMC minutes",
      "The SEP projections"
     ],
     "The weekly H.4.1 shows the Fed's balance sheet, including reserves, the TGA and reverse repos."
    ],
    [
     "Ch 9: reading minutes",
     "FOMC minutes show weak support for yield curve control. What would you expect to happen?",
     [
      "Longer-term Treasury yields drift higher",
      "Overnight repo rates drop below zero",
      "The dollar weakens sharply right away",
      "The Fed raises interest on reserves"
     ],
     "Markets had partly priced in YCC. Learning it was unlikely let longer yields rise, which happened in 2020."
    ]
   ]
  }
 ],
 "comp": {
  "mc": [
   [
    "A Treasury General Account balance rises by $200 billion while nothing else changes. What happens to bank reserves?",
    [
     "They fall by about $200 billion",
     "They rise by about $200 billion",
     "They stay flat; only deposits move",
     "They rise as banks buy new bills"
    ],
    "The TGA is at the Fed, so money moving into it drains reserves."
   ],
   [
    "Which of these does NOT create new money in Wang's framework?",
    [
     "A bank selling a bond to another bank",
     "A bank making a loan to a business",
     "The Treasury issuing new securities",
     "The Fed buying Treasuries from a fund"
    ],
    "A bank-to-bank trade just moves existing reserves around."
   ],
   [
    "Why can a dealer's matched book become dangerous in a crisis?",
    [
     "Its funding is overnight while its loans run longer",
     "It must hold all of its assets as central bank reserves",
     "It isn't allowed to use Treasuries as collateral",
     "It can only borrow from the Fed's discount window"
    ],
    "Funding mismatch exposes dealers to runs."
   ],
   [
    "Before 2008, how did the Fed hit its funds rate target?",
    [
     "Small daily changes in the quantity of reserves",
     "Paying interest on reserves and running ON RRP",
     "Setting the prime rate for all commercial banks",
     "Buying long-term bonds to push yields down"
    ],
    "In a scarce-reserves system, small operations moved the rate."
   ],
   [
    "Why might large banks hoard reserves even when repo rates are high?",
    [
     "Liquidity rules and internal limits favor holding reserves",
     "Reserves pay more interest than any repo trade ever could",
     "The Fed bans banks from lending reserves to dealers",
     "Reserves can only be used to pay the Treasury's taxes"
    ],
    "This was a key cause of the September 2019 spike."
   ],
   [
    "What happens when a foreign bank can't roll its dollar funding?",
    [
     "It must find dollars it can't create itself",
     "Its own central bank can simply print more dollars",
     "It can switch its dollar debts to euros at no cost",
     "It gets a higher return on its dollar assets"
    ],
    "That's why the Fed uses swap lines in crises."
   ],
   [
    "The FIMA repo facility lets foreign central banks",
    [
     "Borrow dollars against their Treasuries without selling",
     "Buy new Treasuries directly from the Fed at auction",
     "Swap their own currency for gold held at the New York Fed",
     "Hold reserves at the Fed on the same terms as banks"
    ],
    "It keeps foreign central banks from dumping Treasuries in a panic."
   ],
   [
    "Long-term yields fall while the Fed holds overnight rates steady. Which is the most likely cause?",
    [
     "A lower term premium or lower expected future rates",
     "A rise in interest on reserves at the next meeting",
     "Higher overnight repo rates across the money market",
     "A rule change that raises bank capital requirements"
    ],
    "Long yields reflect expected short rates plus a term premium."
   ],
   [
    "Why is SOFR seen as a sturdier benchmark than LIBOR?",
    [
     "It is based on large volumes of real secured trades",
     "It adds a premium for the credit risk of large banks",
     "It is set by a panel of banks each morning in London",
     "It moves only when the Fed changes its policy rate"
    ],
    "LIBOR relied on bank estimates in a thin market."
   ],
   [
    "A rise in mortgage rates usually does what to Agency MBS duration?",
    [
     "Lengthens it, as fewer homeowners refinance",
     "Shortens it, as more homeowners refinance",
     "Leaves it unchanged, since coupons are fixed",
     "Ends it, since the Fed must buy the bonds"
    ],
    "Slower prepayments stretch duration, which is negative convexity."
   ],
   [
    "Which change came to Section 13(3) after the 2008 crisis?",
    [
     "Lending must be broad-based and approved by the Treasury",
     "The Fed may now lend to individual firms without limits",
     "The power was removed and moved to the FDIC entirely",
     "Every loan now needs a vote in both houses of Congress"
    ],
    "Dodd-Frank barred loans to single failing firms."
   ],
   [
    "Under flexible average inflation targeting, what does the Fed do after years of inflation below 2%?",
    [
     "Aims for inflation moderately above 2% for a time",
     "Raises rates early to keep inflation from rising",
     "Lowers its long-run inflation goal to one percent",
     "Ignores inflation and targets only unemployment"
    ],
    "Past shortfalls are made up with modest overshoots."
   ]
  ],
  "written": {
   "q": "Using Central Banking 101, explain how a Fed purchase of Treasuries (QE) moves through the financial system. Who ends up holding what, why does it lower longer-term rates, and why might it lift asset prices more than inflation?",
   "rubric": [
    "QE is paid for with new reserves, so banks hold more reserves and nonbanks hold more deposits in place of Treasuries",
    "Buying long-term Treasuries raises their prices and lowers their yields and the term premium",
    "Investors rebalance into riskier assets like corporate bonds and stocks, which lifts asset prices",
    "Money moved out of Treasuries wasn't going to be spent, so QE doesn't necessarily boost demand or inflation much"
   ],
   "model": "When the Fed buys Treasuries it pays with newly created reserves. If the seller is a nonbank, its bank receives the reserves and credits it with a deposit, so the system ends up holding more reserves and deposits and fewer Treasuries. By buying long-dated Treasuries, the Fed raises their price and pushes down their yield, lowering longer-term rates when the overnight rate is already at zero. Nonbanks who lost their Treasuries tend to buy higher-yielding assets like corporate debt and stocks, and banks may buy Agency MBS, so asset prices rise. But that money mostly wasn't going to be spent on goods and services, so QE lifts financial asset prices more reliably than it lifts inflation, which matches the Fed, BOJ and ECB missing their inflation targets for years."
  }
 }
};

CONTENT.price = {
 "days": [
  {
   "date": "2026-12-17",
   "read": "Ch 1–3: The Price of Money Is Going Up · From Wicksell to Bernanke · A New Model of the Natural Rate",
   "pages": "about 43 pages",
   "Q": [
    [
     "Core idea: r*",
     "Which description of the natural rate of interest (r*) is most accurate?",
     [
      "The real rate consistent with full employment and stable inflation",
      "The nominal rate the Fed sets at each of its eight yearly meetings",
      "The average yield on ten-year Treasuries over the past decade",
      "The real rate at which inflation expectations equal exactly zero"
     ],
     "r* is a real rate, set by saving and investment, that neither stimulates nor restrains the economy. It can't be seen directly."
    ],
    [
     "Ch 1: thesis",
     "What is the book's central forecast?",
     [
      "Forces that pushed r* down for decades are reversing",
      "r* will stay near zero as long as inflation stays low",
      "Central banks will soon be able to set r* by decree",
      "r* will fall further as AI cuts the need for capital"
     ],
     "The authors argue that demographics, debt, geopolitics and other forces now point toward a higher price of money."
    ],
    [
     "Ch 2: Wicksell",
     "In Wicksell's framework, what happens if the market rate stays below the natural rate?",
     [
      "Credit expands and prices tend to rise",
      "Saving surges and prices tend to fall",
      "Investment collapses and output falls",
      "The currency strengthens sharply abroad"
     ],
     "When money is cheaper than the natural rate, borrowing and spending run hot, pushing up prices. Wicksell called this the cumulative process."
    ],
    [
     "Ch 2: from Wicksell to Bernanke",
     "What was Bernanke's 'global saving glut' idea meant to explain?",
     [
      "Why long-term rates stayed low as the Fed raised short rates",
      "Why inflation spiked in the 1970s after the oil shocks",
      "Why U.S. households saved more than those of any other country",
      "Why the Fed's balance sheet grew after the 2008 crisis"
     ],
     "Bernanke argued that heavy saving in Asia and oil exporters flowed into U.S. bonds, holding long rates down in the mid-2000s."
    ],
    [
     "Ch 3: estimating r*",
     "Why are estimates of r* so uncertain?",
     [
      "It's unobservable and inferred from models of output and inflation",
      "The Fed keeps its own estimate secret from the public and markets",
      "It changes every day with movements in the stock market",
      "It can only be measured once a recession has fully ended"
     ],
     "Models like Laubach-Williams infer r* from the output gap and inflation, and the error bands are wide."
    ],
    [
     "Ch 3: a new model",
     "What does a saving-and-investment model of r* do that a simple trend estimate doesn't?",
     [
      "Links r* to drivers like aging, debt and productivity",
      "Assumes r* is fixed by the central bank's policy rule",
      "Uses only market yields to read off the natural rate",
      "Treats r* as the same in every country at all times"
     ],
     "Tying r* to underlying forces lets the authors forecast how it may change as those forces shift."
    ]
   ]
  },
  {
   "date": "2026-12-18",
   "read": "Ch 4–6: Hard Times, Happy Days, and Electric Sheep · Demographic Destiny · No More Free Lunch",
   "pages": "about 43 pages",
   "Q": [
    [
     "Ch 4: productivity and r*",
     "Faster productivity growth tends to push r* up mainly because it",
     [
      "Raises returns on new investment, lifting demand for funds",
      "Makes households save much more for an uncertain retirement",
      "Lowers government borrowing needs as tax revenue rises",
      "Reduces the labor force and so the economy's capacity"
     ],
     "Higher expected returns increase investment demand, and higher expected incomes reduce the urge to save."
    ],
    [
     "Ch 4: hard times, happy days",
     "Why might a burst of AI-driven growth not lower inflation in the way cheap goods once did?",
     [
      "The investment boom adds demand before the productivity pays off",
      "AI makes all goods free, so measured inflation can't be calculated",
      "Central banks would have to cut rates to zero to pay for AI",
      "AI raises saving so sharply that demand collapses at once"
     ],
     "Building data centers, power and chips is spending today; the supply gains come later. In the meantime, rates can rise."
    ],
    [
     "Ch 5: demographic destiny",
     "How did the baby boom's middle years push r* down?",
     [
      "Peak earners saving for retirement raised the supply of saving",
      "Young families borrowed heavily and pushed up investment demand",
      "Retirees spent down savings and lowered national saving rates",
      "Immigration fell and the labor force stopped growing for years"
     ],
     "Workers in their 40s and 50s save the most. A huge cohort at that age flooded markets with saving."
    ],
    [
     "Ch 5: the turn",
     "As a population ages past its saving peak, what does the book expect?",
     [
      "Saving falls as retirees draw down assets, lifting r*",
      "Saving rises as retirees put more money into bonds",
      "Investment demand surges as workers enter the market",
      "Government spending falls as health costs go down"
     ],
     "Retirees dissave, and fewer workers means less saving, so the supply of funds shrinks."
    ],
    [
     "Ch 6: r minus g",
     "What is the 'free lunch' that the authors say is ending?",
     [
      "Borrowing costs below growth, so debt shrinks relative to GDP",
      "Central banks buying bonds with no effect on future inflation",
      "Zero tax on capital gains for long-term bond investors",
      "Trade deficits paid for by foreign central banks for free"
     ],
     "When r < g, governments can run deficits while debt-to-GDP stays stable or falls. As rates rise, that ends."
    ],
    [
     "Ch 6: debt and r*",
     "How does a rising stock of government debt tend to affect r*?",
     [
      "It absorbs saving, so a higher rate is needed to clear the market",
      "It lowers r* because governments are the safest borrowers",
      "It has no real effect because the debt is just owed to ourselves",
      "It lowers r* because central banks must buy the debt"
     ],
     "More public borrowing competes for a fixed pool of saving and crowds out private investment unless rates rise."
    ]
   ]
  },
  {
   "date": "2026-12-19",
   "read": "Ch 7–9: Temperature Rising · The Return of History · China Shock",
   "pages": "about 43 pages",
   "Q": [
    [
     "Ch 7: two climate channels",
     "Which pair of climate effects pulls r* in opposite directions?",
     [
      "Damage lowers growth, while green investment raises demand",
      "Heat raises saving, while floods raise government revenue",
      "Carbon taxes cut inflation, while subsidies cut interest rates",
      "Warming raises immigration, while drought raises productivity"
     ],
     "Physical damage lowers returns and growth; the transition requires massive new investment."
    ],
    [
     "Ch 7: net zero",
     "Why would the authors expect the net-zero push to lean toward higher r*?",
     [
      "It needs trillions in new capital spending in a short time",
      "It cuts government deficits as fossil fuel subsidies end",
      "It raises household saving as energy bills fall sharply",
      "It shrinks the capital stock as old plants are retired"
     ],
     "A large, front-loaded investment boom raises the demand for funds."
    ],
    [
     "Ch 8: return of history",
     "Why might a new cold war between great powers raise r*?",
     [
      "Defense spending and duplicate supply chains raise investment",
      "Trade surpluses rise in both blocs, raising global saving",
      "Military conflict lowers oil prices for importing countries",
      "Fewer exports mean firms invest less in new capacity at home"
     ],
     "Rearmament and reshoring mean more borrowing and investment, and less efficient global saving flows."
    ],
    [
     "Ch 8: globalization's legacy",
     "In the authors' account, what did the era after the Cold War do to rates?",
     [
      "Cheap labor and integrated markets helped hold rates down",
      "Peace dividends pushed up spending and raised rates sharply",
      "Fixed exchange rates forced central banks to keep rates high",
      "Shrinking trade made saving scarce and lifted interest rates"
     ],
     "Global integration lowered costs and inflation and moved saving freely, helping push r* lower."
    ],
    [
     "Ch 9: China shock",
     "Through which channel did China's growth most directly push down U.S. long-term rates?",
     [
      "Its surplus saving was recycled into U.S. Treasuries",
      "Its exports raised U.S. inflation and real interest rates",
      "It borrowed heavily from U.S. banks to build its factories",
      "It pegged its currency to gold and drained U.S. reserves"
     ],
     "China's high saving and reserve accumulation meant huge purchases of Treasuries, holding yields down."
    ],
    [
     "Ch 9: China's turn",
     "If China rebalances toward consumption and buys fewer Treasuries, the book expects U.S. rates to",
     [
      "Drift higher, as a big foreign buyer steps back",
      "Fall, as Chinese savers move money into U.S. stocks",
      "Stay fixed, since only the Fed sets long-term rates",
      "Turn negative, as Chinese imports flood U.S. markets"
     ],
     "Less foreign demand for U.S. debt means U.S. borrowers must pay more to attract funds."
    ]
   ]
  },
  {
   "date": "2026-12-20",
   "read": "Ch 10–12: The Problem with Petrodollars · Russia's Revenge · The Rich Get Richer, the Rates Get Lower",
   "pages": "about 43 pages",
   "Q": [
    [
     "Ch 10: petrodollars",
     "How did petrodollar recycling hold U.S. rates down?",
     [
      "Oil exporters put surplus dollars into U.S. financial assets",
      "OPEC lent dollars to the Fed at below-market interest rates",
      "Oil prices fell, which lowered U.S. inflation for decades",
      "Gulf states pegged oil prices to U.S. Treasury yields"
     ],
     "Gulf states ran big surpluses and parked much of them in Treasuries and other U.S. assets."
    ],
    [
     "Ch 10: spending at home",
     "What is the point of the chapter's examples of mega-projects and star athletes in the Gulf?",
     [
      "Oil money is staying home rather than buying U.S. bonds",
      "Gulf states are moving their reserves into gold and silver",
      "Oil revenue is falling as demand shifts toward renewables",
      "Gulf states are borrowing heavily from U.S. banks again"
     ],
     "Spending surpluses domestically on development means less recycling into Treasuries."
    ],
    [
     "Ch 11: weaponized dollar",
     "Why did freezing Russia's reserves in 2022 matter for the price of money?",
     [
      "Other states may hold fewer dollars, cutting demand for Treasuries",
      "It forced Russia to buy more Treasuries to rebuild its reserves",
      "It lowered oil prices, which cut U.S. inflation and yields",
      "It made the dollar a gold-backed currency for allied nations"
     ],
     "Countries fearing sanctions diversify away from dollar assets, which reduces a key source of demand."
    ],
    [
     "Ch 11: Russia's revenge",
     "Which is the most likely way for a sanctioned country to reduce exposure to the dollar system?",
     [
      "Shift reserves into gold and trade in other currencies",
      "Buy more Treasuries through banks in friendly nations",
      "Peg its currency to the dollar at a fixed exchange rate",
      "Borrow in dollars from the IMF to rebuild reserves"
     ],
     "Gold buying and settling trade in yuan or local currencies are the main routes."
    ],
    [
     "Ch 12: inequality",
     "Why does rising inequality tend to lower r*?",
     [
      "The rich save a larger share of income, so saving rises",
      "The poor borrow more, which raises investment demand",
      "Governments tax the rich more, which cuts borrowing",
      "Wealthy households spend more, which raises inflation"
     ],
     "Shifting income to high savers raises total saving and pushes the natural rate down."
    ],
    [
     "Ch 12: reversal",
     "Which change would most weaken the inequality channel holding r* down?",
     [
      "Policies that shift income toward lower-income households",
      "Larger tax cuts concentrated on the highest earners",
      "Rising stock prices that mainly benefit existing asset owners",
      "Slower wage growth for workers at the bottom end"
     ],
     "If more income goes to people who spend most of it, aggregate saving falls and r* rises."
    ]
   ]
  },
  {
   "date": "2026-12-21",
   "read": "Ch 13–15: The End of Falling Rates · Monetary Policy in an Age of Scarcity · A More Expensive World",
   "pages": "about 43 pages",
   "Q": [
    [
     "Ch 13: the end of falling rates",
     "What does the chapter title 'The End of Falling Rates Is Over' mean?",
     [
      "Rates are no longer stuck low; the long decline has ended",
      "Rates will keep falling, just more slowly than before",
      "Rates have hit a floor at zero and now can't go any lower",
      "Central banks have stopped setting any rates at all"
     ],
     "The double negative signals the end of the low-rate era."
    ],
    [
     "Ch 13: adding up",
     "How do the authors combine the separate forces into one call on r*?",
     [
      "Most forces now lean up, so on net r* is likely higher",
      "Forces cancel out, so r* will likely stay where it is",
      "Only demographics matter, and they point to lower r*",
      "Only central banks matter, so forces are irrelevant"
     ],
     "Weighing aging, debt, geopolitics, climate and technology, they conclude the balance tilts higher."
    ],
    [
     "Ch 14: policy in scarcity",
     "If r* has risen but the central bank thinks it is still low, what risk follows?",
     [
      "Policy is looser than intended, so inflation runs hot",
      "Policy is tighter than intended, causing a recession",
      "The currency weakens because rates are set too high",
      "Banks stop lending because rates are set too high"
     ],
     "Mistaking a higher r* for a low one means a 'neutral' setting is actually stimulative."
    ],
    [
     "Ch 14: supply shocks",
     "In an age of scarcity, why are supply shocks harder for central banks?",
     [
      "They push inflation up and growth down at the same time",
      "They lower inflation and raise growth at the same time",
      "They can only be fixed by cutting rates to zero quickly",
      "They only affect financial markets, not the real economy"
     ],
     "Fighting inflation from supply shocks means accepting weaker growth, a hard trade-off."
    ],
    [
     "Ch 15: a more expensive world",
     "Which group is likely to be hurt most by a higher price of money?",
     [
      "Heavily indebted governments and borrowers",
      "Savers holding short-term bank deposits",
      "Pension funds that buy long-term bonds",
      "Retirees living on fixed annuity income"
     ],
     "Higher rates raise debt service costs; savers and annuity buyers benefit."
    ],
    [
     "Ch 15: investors",
     "What does a higher r* imply for asset prices that rose during the low-rate era?",
     [
      "Valuations face pressure as future cash flows are discounted more",
      "Valuations rise as cheaper money flows into stocks and housing",
      "Valuations are unaffected, since only earnings growth matters",
      "Valuations rise as investors flee bonds for riskier assets"
     ],
     "A higher discount rate lowers the present value of long-dated cash flows."
    ]
   ]
  }
 ],
 "comp": {
  "mc": [
   [
    "Which pair of forces did the most to pull r* down before 2020, in the standard account?",
    [
     "Aging savers and slow productivity growth",
     "Rising public debt and higher defense spending",
     "Climate damage and costly green investment",
     "Deglobalization and sanctions on rival states"
    ],
    "High saving from aging and weak investment demand from slow productivity."
   ],
   [
    "Wicksell would say that when the market rate sits above the natural rate,",
    [
     "Credit tightens and prices tend to fall",
     "Credit expands and prices tend to rise",
     "Saving falls and investment surges",
     "Output rises above its full potential"
    ],
    "Money is too expensive relative to the natural rate."
   ],
   [
    "Bernanke's saving glut mainly described saving from",
    [
     "Asian economies and oil exporters",
     "U.S. households in peak earning years",
     "European pension funds and insurers",
     "Large U.S. technology corporations"
    ],
    "Surplus saving abroad flowed into U.S. bonds."
   ],
   [
    "An investment boom in AI and data centers would, all else equal,",
    [
     "Raise demand for funds and push r* up",
     "Raise saving and push r* down sharply",
     "Lower deficits and leave r* unchanged",
     "Lower inflation and push r* to zero"
    ],
    "More investment demand lifts the natural rate."
   ],
   [
    "Why do retirees tend to raise r* as a population ages?",
    [
     "They draw down savings, cutting supply",
     "They borrow heavily to buy new homes",
     "They invest more in long-term bonds",
     "They work longer and save more income"
    ],
    "Dissaving reduces the pool of funds."
   ],
   [
    "When r is below g, a government's debt-to-GDP ratio",
    [
     "Can stay stable even with modest deficits",
     "Must rise unless it runs large surpluses",
     "Is unaffected by the level of interest rates",
     "Falls only if the central bank buys the debt"
    ],
    "That is the 'free lunch' the book says is ending."
   ],
   [
    "Which climate effect points to a lower r*?",
    [
     "Physical damage that lowers growth",
     "Clean-energy investment spending",
     "Rebuilding after major disasters",
     "Grid upgrades for electric vehicles"
    ],
    "Damage lowers returns; the other three raise investment demand."
   ],
   [
    "China buying fewer Treasuries would most likely",
    [
     "Push U.S. long-term yields higher",
     "Push U.S. long-term yields lower",
     "Leave U.S. yields where they are",
     "Make the U.S. dollar much stronger"
    ],
    "Less foreign demand for U.S. debt."
   ],
   [
    "Freezing Russia's reserves may raise U.S. rates over time because",
    [
     "Other countries diversify away from dollars",
     "Russia buys Treasuries to rebuild reserves",
     "Oil prices fall and U.S. inflation drops",
     "The Fed must sell bonds to fund sanctions"
    ],
    "Fewer foreign buyers of dollar assets."
   ],
   [
    "Rising inequality tends to lower r* because",
    [
     "High earners save more of each extra dollar",
     "Low earners borrow more to fund spending",
     "Governments tax the rich and borrow less",
     "Wealthy savers mostly hold physical cash"
    ],
    "Saving rises when income shifts to the top."
   ],
   [
    "If a central bank underestimates a rising r*, its policy will be",
    [
     "Looser than it thinks, adding to inflation",
     "Tighter than it thinks, causing a recession",
     "Exactly neutral, since r* doesn't matter",
     "Ineffective, since rates can't go below zero"
    ],
    "A setting it thinks is neutral is actually stimulative."
   ],
   [
    "Who gains most in the 'more expensive world' the book describes?",
    [
     "Savers earning higher real returns",
     "Governments with large debts to roll",
     "Homebuyers taking new mortgages",
     "Firms funded with short-term loans"
    ],
    "Higher real rates reward savers and hurt borrowers."
   ]
  ],
  "written": {
   "q": "The Price of Money argues the long decline in the natural rate of interest is ending. Explain what the natural rate is, name two forces that pushed it down in past decades, and name two forces that may push it up now.",
   "rubric": [
    "Defines the natural rate as the neutral real rate that balances saving and investment at full employment with stable inflation",
    "Names at least one downward force, such as boomer saving, slower productivity, a global saving glut or inequality",
    "Names at least one upward force, such as rising debt, aging and dissaving, net zero investment, a second Cold War or less petrodollar recycling",
    "Ties each force to its effect on saving or investment"
   ],
   "model": "The natural rate, r*, is the real interest rate that balances desired saving and desired investment when the economy is at full employment with stable inflation, so policy above it is tight and below it is loose. It fell for decades as baby boomers saved heavily for retirement, productivity growth slowed and cut investment demand, and countries like China ran large saving surpluses that flowed into U.S. assets. Rising inequality added to saving too. Now several forces may push it back up. Governments are much more indebted and absorb more saving, boomers are retiring and spending down savings, net zero and reshoring call for huge investment, and Gulf states and sanctioned countries are recycling less money into Treasuries. More investment demand and less saving mean a higher natural rate."
  }
 }
};

CONTENT.repo = {
 "days": [
  {
   "date": "2026-12-22",
   "read": "History: Introduction · Early History · Drysdale and the Dawn of the Modern Repo Market · Broker-Dealer Bankruptcies and the Beginning of Tri-Party · Shadow Banking",
   "pages": "about 53 pages",
   "Q": [
    [
     "History: what a repo is",
     "Legally a repo is a sale and repurchase. Economically, why is it treated as a loan?",
     [
      "The seller keeps price risk and buys back at a set price",
      "The buyer keeps all coupons and any gain on the security",
      "The trade settles through the Fed instead of a dealer",
      "The repurchase price floats with the stock market index"
     ],
     "The original owner bears the bond's gains and losses and pays the repo rate, so it works as a collateralized loan."
    ],
    [
     "History: early repo",
     "Why did the Fed use repo-like transactions in its early years?",
     [
      "To add reserves temporarily without buying bonds outright",
      "To fund the Treasury directly during peacetime deficits",
      "To set a fixed price for gold held by member banks",
      "To lend to households during farm and bank failures"
     ],
     "Repos let the Fed supply reserves for a short time and then take them back automatically."
    ],
    [
     "History: Drysdale",
     "What pricing flaw did Drysdale Government Securities exploit in 1982?",
     [
      "Repo collateral was valued without accrued interest",
      "Haircuts were set by the Fed instead of by dealers",
      "Treasury coupons were paid only once every decade",
      "Settlement took a full month for every repo trade"
     ],
     "Drysdale borrowed high-coupon bonds, sold them with accrued interest and used the cash. When it couldn't pay coupons, it collapsed."
    ],
    [
     "History: Drysdale's legacy",
     "What lasting change followed Drysdale's collapse?",
     [
      "Accrued interest was added to repo collateral pricing",
      "Short selling of Treasuries was banned for ten years",
      "The Fed took over all repo trading from the dealers",
      "Repo was moved onto stock exchanges for transparency"
     ],
     "Including accrued interest closed the loophole and made repo pricing reflect full value."
    ],
    [
     "History: tri-party",
     "Why did failures like Lombard-Wall and ESM push lenders toward tri-party repo?",
     [
      "Lenders lost collateral and wanted a custodian to hold it",
      "Dealers wanted higher rates and fewer limits on leverage",
      "The Fed ordered every repo to settle through its accounts",
      "Tri-party removed the need for any collateral at all"
     ],
     "When dealers failed, lenders found their collateral missing or pledged twice. A clearing bank holding it fixed that."
    ],
    [
     "History: shadow banking",
     "Why is repo called the funding engine of shadow banking?",
     [
      "It lets dealers and funds finance assets with short loans",
      "It is the only market where banks can borrow from the Fed",
      "It is insured by the FDIC like regular bank deposits",
      "It allows firms to issue stock without registration"
     ],
     "Repo lets nonbanks borrow against securities, mimicking deposit funding without deposit insurance."
    ]
   ]
  },
  {
   "date": "2026-12-23",
   "read": "Basics: Classic Repo · Federal Reserve · Treasury Market · Other Interest Rates · Settlement and Clearing · Fails",
   "pages": "about 53 pages",
   "Q": [
    [
     "Basics: haircut",
     "A lender gives $98 million against $100 million of bonds. What is the haircut, and whom does it protect?",
     [
      "2%, protecting the cash lender",
      "2%, protecting the bond owner",
      "98%, protecting the cash lender",
      "2%, protecting the clearing bank"
     ],
     "The 2% cushion protects the lender if the collateral falls in value or the borrower defaults."
    ],
    [
     "Basics: GC vs specific",
     "In a general collateral (GC) repo, what is the cash lender mainly focused on?",
     [
      "Earning a return on cash against any acceptable bond",
      "Getting one particular bond it needs for a short sale",
      "Lowering its haircut so it can borrow more cheaply",
      "Locking in a long-term fixed rate for several years"
     ],
     "GC is about lending money; the specific bond doesn't matter as long as it's eligible."
    ],
    [
     "Basics: Fed operations",
     "When the Fed does a reverse repo with a money fund, what happens to reserves?",
     [
      "They fall, since cash moves from banks to the Fed",
      "They rise, since the Fed pays cash into the banks",
      "They stay the same, since only bonds change hands",
      "They rise, since money funds deposit at the banks"
     ],
     "The money fund's cash leaves its bank and goes to the Fed, draining reserves."
    ],
    [
     "Basics: Treasury market link",
     "Why are repo rates closely tied to the Treasury market?",
     [
      "Dealers fund their Treasury holdings in repo",
      "Treasury sets the repo rate at each auction",
      "Repo rates are pegged to the 10-year yield",
      "Only Treasuries can legally be used in repo"
     ],
     "Dealers finance their Treasury inventory in repo, so the two markets move together."
    ],
    [
     "Basics: fails",
     "Why do settlement fails rise when interest rates are near zero?",
     [
      "Failing costs little, since cash earns almost nothing",
      "The Fed stops settling trades when rates hit zero",
      "Haircuts turn negative and buyers then refuse to pay",
      "The Treasury stops issuing new bonds at zero interest"
     ],
     "A seller who fails just loses interest on the cash. At zero rates that's almost free, which is why a fails charge was added in 2009."
    ],
    [
     "Basics: clearing",
     "What is the main benefit of central clearing through FICC?",
     [
      "Netting trades reduces exposures and balance sheet use",
      "It guarantees every trader a profit on each single trade",
      "It removes all haircuts on Treasury collateral in repo",
      "It lets dealers borrow directly from the Treasury"
     ],
     "Netting offsetting trades shrinks gross positions and counterparty risk."
    ]
   ]
  },
  {
   "date": "2026-12-24",
   "read": "Shorts, Shortages, and Squeezes: Supply and Demand · Calendar Events · Securities Lending · Volatility and Velocity · Short Selling · Specials Theory",
   "pages": "about 53 pages",
   "Q": [
    [
     "S&D: calendar",
     "Why do repo rates often jump around quarter-ends?",
     [
      "Banks shrink balance sheets for reporting dates",
      "The Fed raises its policy rate each quarter-end",
      "Treasury coupons are paid only at quarter-ends",
      "Money funds must close for the whole last week"
     ],
     "Foreign banks especially window-dress for quarterly reporting, pulling back from repo."
    ],
    [
     "S&D: tax dates",
     "How does a big corporate tax date usually affect repo?",
     [
      "Rates rise as cash drains from markets into the TGA",
      "Rates fall as companies lend tax refunds in repo",
      "Rates turn negative as the Treasury buys bonds",
      "No effect, since tax payments never touch repo"
     ],
     "Cash leaving money funds and banks for the Treasury reduces supply in repo."
    ],
    [
     "S&D: securities lending",
     "In securities lending, what does the borrower usually give the lender?",
     [
      "Cash or other collateral, plus a fee",
      "Nothing until the bond is returned",
      "A share of the bond's future coupons",
      "An option to buy the bond at par"
     ],
     "The borrower posts collateral and pays a fee or accepts a lower rebate rate on cash."
    ],
    [
     "S&D: shorts",
     "How does a short seller of a Treasury get the bond to deliver?",
     [
      "Borrows it through a reverse repo, lending cash",
      "Buys it from the Fed at the next auction",
      "Waits until the bond matures and pays par",
      "Issues a matching bond to the buyer directly"
     ],
     "The short does a reverse repo: lending cash and taking in the specific bond to deliver."
    ],
    [
     "S&D: specials theory",
     "A bond's repo rate falls to 0.5% while GC is 3%. What does that tell you?",
     [
      "Demand to borrow that bond far exceeds supply",
      "The bond's issuer is close to defaulting on it",
      "The Fed has stopped accepting it as collateral",
      "Cash is scarce across the whole repo market"
     ],
     "A special rate below GC means lenders accept less interest to get that bond."
    ],
    [
     "S&D: value of specialness",
     "Why does a bond that trades special often trade at a higher price?",
     [
      "Holders can finance it cheaply in repo",
      "It pays a larger coupon than other bonds",
      "The Fed guarantees its price at maturity",
      "It is exempt from all state income taxes"
     ],
     "Cheap financing is worth something, so investors pay up for the bond."
    ]
   ]
  },
  {
   "date": "2026-12-26",
   "read": "The Era of the Short Squeeze · The Salomon 2-Year Note Squeeze · CTD Squeezes · Negative Rates · Risk Management · Accounting Rules and Scandals",
   "pages": "about 53 pages",
   "Q": [
    [
     "Squeezes: the setup",
     "What conditions make a short squeeze in a Treasury most likely?",
     [
      "A big short base and a holder controlling supply",
      "A new issue that is far larger than expected",
      "Falling demand for the bond from foreign buyers",
      "Higher haircuts on general collateral repo"
     ],
     "Shorts must deliver. If one holder controls the float, they can't find bonds."
    ],
    [
     "Squeezes: Salomon 1991",
     "What rule did Salomon Brothers break in the May 1991 two-year note auction?",
     [
      "The 35% cap on any one bidder's share",
      "The ban on dealers bidding for clients",
      "The rule against shorting a new issue",
      "The limit on repo financing at the Fed"
     ],
     "Salomon used unauthorized customer bids to control far more than 35%, then squeezed shorts."
    ],
    [
     "Squeezes: CTD",
     "Why is the cheapest-to-deliver bond a natural squeeze target?",
     [
      "Futures shorts need it to meet delivery",
      "It has the highest coupon of any bond",
      "It can be borrowed only from the Fed",
      "It matures earlier than the futures"
     ],
     "Controlling the CTD can force futures shorts to deliver costlier bonds or pay up."
    ],
    [
     "Squeezes: negative rates",
     "Why might a lender accept a negative repo rate?",
     [
      "It badly needs the bond it receives",
      "It wants to lose money for tax reasons",
      "The Fed requires it in every crisis",
      "Cash pays interest only when negative"
     ],
     "Paying to lend cash only makes sense if the bond you get is worth more to you than the interest."
    ],
    [
     "Risk: managing exposure",
     "In repo, what is the main risk if a counterparty defaults?",
     [
      "Collateral may be worth less than the cash",
      "The Fed may cancel the trade without notice",
      "Coupons on the bond stop being paid at once",
      "The haircut is returned to the defaulter"
     ],
     "The lender sells collateral to recover cash; if prices dropped beyond the haircut, it loses."
    ],
    [
     "Risk: accounting",
     "What did Lehman's Repo 105 accounting accomplish?",
     [
      "Hid leverage by booking repos as sales",
      "Raised cash by selling stock to the Fed",
      "Moved its bonds into a tax-free account",
      "Lowered haircuts on its Treasury trades"
     ],
     "Treating repos as sales at quarter-end took assets off the balance sheet and made leverage look lower."
    ]
   ]
  },
  {
   "date": "2026-12-27",
   "read": "Fire Sales · Flights to Quality · The 2007 Liquidity Crisis · The 2008 Financial Crisis",
   "pages": "about 53 pages",
   "Q": [
    [
     "Fire sales: the spiral",
     "Which sequence best describes a repo fire-sale spiral?",
     [
      "Prices fall, haircuts rise, firms sell, prices fall",
      "Rates fall, haircuts fall, firms buy, prices rise",
      "Fed hikes, deposits rise, banks lend, prices rise",
      "Prices rise, margins fall, firms buy, prices fall"
     ],
     "Higher haircuts force deleveraging, which pushes prices down further."
    ],
    [
     "Flights to quality",
     "In a flight to quality, what typically happens to the GC repo rate relative to T-bill yields?",
     [
      "Bill yields fall faster as cash floods into bills",
      "Repo rates fall far below zero while bills rise",
      "Both rise sharply as investors sell Treasuries",
      "Neither moves, since the Fed fixes both rates"
     ],
     "Investors pile into bills, pushing their yields down, often below repo."
    ],
    [
     "2007 liquidity crisis",
     "Why did repo lending to dealers shrink in 2007 even though it was secured?",
     [
      "Lenders doubted the value of mortgage collateral",
      "The Fed banned repo backed by any mortgage bonds",
      "Dealers had too much cash and stopped borrowing",
      "Repo rates were capped below the inflation rate"
     ],
     "Collateral that couldn't be valued became unacceptable, so funding for those assets vanished."
    ],
    [
     "2008: Bear Stearns",
     "What made Bear Stearns so exposed in March 2008?",
     [
      "Heavy overnight repo funding of illiquid assets",
      "Large deposits that were insured by the FDIC",
      "A ban on borrowing from other primary dealers",
      "A huge holding of short-dated Treasury bills"
     ],
     "When lenders refused to roll, Bear couldn't fund its book."
    ],
    [
     "2008: tri-party risk",
     "What weakness in tri-party repo became clear in 2008?",
     [
      "Clearing banks gave dealers huge intraday credit",
      "Money funds could not legally lend to any dealers",
      "Collateral was held by the Fed instead of a bank",
      "Tri-party trades had no haircuts on any collateral"
     ],
     "The daily 'unwind' meant clearing banks were exposed to dealers for hours each day."
    ],
    [
     "2008: the Fed's response",
     "Which Fed program let primary dealers borrow directly from the Fed in 2008?",
     [
      "The Primary Dealer Credit Facility",
      "The Main Street Lending Program",
      "The Paycheck Protection Program",
      "The Bank Term Funding Program"
     ],
     "The PDCF gave dealers a discount-window-style backstop for the first time."
    ]
   ]
  },
  {
   "date": "2026-12-28",
   "read": "The New Federal Reserve · Tri-Party Reform · New Regulations · Modern Market: MF Global · Debt Ceiling · QE · Balance Sheet Runoff · Predictions",
   "pages": "about 53 pages",
   "Q": [
    [
     "New Fed: floor system",
     "Why did ON RRP become important to the repo market after 2013?",
     [
      "It set a floor for repo by letting funds lend to the Fed",
      "It capped repo rates by lending to dealers at a set rate",
      "It replaced tri-party as the main platform for repo",
      "It made repo trades free of any collateral requirement"
     ],
     "Money funds won't lend below what the Fed pays them."
    ],
    [
     "Tri-party reform",
     "What was the main goal of tri-party reform after 2008?",
     [
      "Cutting the intraday credit that clearing banks gave",
      "Moving all tri-party trades onto stock exchanges",
      "Letting the Fed act as clearing bank for all deals",
      "Banning money funds from lending in tri-party repo"
     ],
     "Reforms shortened the unwind and shrank intraday exposure."
    ],
    [
     "New regulations",
     "How did post-crisis bank rules like the leverage ratio affect repo?",
     [
      "Repo became costlier for banks to hold on balance sheet",
      "Repo became free of any capital charge for big banks",
      "Banks were required to double their repo lending",
      "The rules only applied to stock trading, not repo"
     ],
     "Low-margin repo uses balance sheet, so banks became less willing to intermediate it."
    ],
    [
     "MF Global",
     "What brought down MF Global in 2011?",
     [
      "Big repo-to-maturity bets on European sovereign debt",
      "A Treasury squeeze that went wrong in the 2-year note",
      "Losses on U.S. mortgage bonds bought in 2006",
      "A ban on its trading by the Fed after a fine"
     ],
     "Off-balance-sheet repo-to-maturity trades on euro debt raised doubts that turned into a run."
    ],
    [
     "Debt ceiling",
     "During a debt ceiling standoff, which securities do repo lenders often avoid?",
     [
      "Bills maturing near the possible default date",
      "Long bonds maturing in twenty or thirty years",
      "Agency MBS guaranteed by Fannie and Freddie",
      "Corporate bonds rated triple-A by agencies"
     ],
     "Bills due around the X-date carry the most risk of delayed payment."
    ],
    [
     "Runoff and 2019",
     "Why did balance sheet runoff help set up the September 2019 spike?",
     [
      "It drained reserves until banks had little to spare",
      "It added so many reserves that repo rates went negative",
      "It forced money funds to stop lending in tri-party",
      "It required dealers to hold fewer Treasury securities"
     ],
     "Shrinking the balance sheet cut reserves; on a tax and settlement day, cash ran short."
    ]
   ]
  }
 ],
 "comp": {
  "mc": [
   [
    "Why is a repo treated as a secured loan rather than a sale?",
    [
     "The original owner keeps the bond's price risk",
     "The buyer keeps all coupons and price gains",
     "The Fed guarantees the repurchase price",
     "The trade never involves any cash at all"
    ],
    "The seller bears gains and losses and pays the repo rate."
   ],
   [
    "What did the Drysdale collapse change in repo pricing?",
    [
     "Accrued interest is now included in value",
     "Haircuts are now set by the Fed for all",
     "Repo can only use bills, not notes or bonds",
     "Short selling of Treasuries was banned"
    ],
    "It closed the accrued interest loophole."
   ],
   [
    "GC repo rates are driven mainly by",
    [
     "Supply and demand for cash",
     "Demand for one specific bond",
     "The coupon on the 10-year",
     "Daily moves in stock prices"
    ],
    "GC is about lending money."
   ],
   [
    "A bond trades special when",
    [
     "Demand to borrow it exceeds supply",
     "Its issuer is close to a default",
     "The Fed has stopped buying it",
     "Its coupon is above the GC rate"
    ],
    "Lenders accept less interest to get it."
   ],
   [
    "Why do settlement fails rise at near-zero rates?",
    [
     "Failing costs little in lost interest",
     "The Fed stops settling at zero rates",
     "Haircuts turn negative and stop trades",
     "Treasury stops issuing new securities"
    ],
    "The 2009 fails charge fixed that."
   ],
   [
    "Salomon's 1991 squeeze broke which rule?",
    [
     "The 35% cap per bidder at auction",
     "The ban on dealers holding bills",
     "The limit on repo from the Fed",
     "The rule on shorting new issues"
    ],
    "It led to auction reforms."
   ],
   [
    "A CTD squeeze mainly hurts",
    [
     "Futures shorts needing the bond",
     "Holders of long-dated bonds",
     "Money funds lending in GC repo",
     "The Treasury at its next auction"
    ],
    "They must deliver the CTD or pay up."
   ],
   [
    "Lehman's Repo 105 was used to",
    [
     "Make leverage look lower at quarter-end",
     "Borrow from the Fed without collateral",
     "Avoid paying coupons on its own bonds",
     "Short the Treasury market at auctions"
    ],
    "Repos were booked as sales."
   ],
   [
    "The repo fire-sale spiral works through",
    [
     "Higher haircuts forcing asset sales",
     "Lower haircuts encouraging buying",
     "Higher coupons on Treasury bonds",
     "Lower rates on Fed reverse repos"
    ],
    "Deleveraging pushes prices down further."
   ],
   [
    "What weakness of tri-party did 2008 expose?",
    [
     "Huge intraday credit from clearing banks",
     "No haircuts on any collateral in the deal",
     "Collateral held by the Fed, not a bank",
     "Money funds banned from the market"
    ],
    "The daily unwind created big exposures."
   ],
   [
    "Why do quarter-ends often push repo rates up?",
    [
     "Banks shrink balance sheets for reports",
     "The Fed raises rates at each quarter-end",
     "Coupons are paid only on quarter-ends",
     "Money funds close at each quarter-end"
    ],
    "Window dressing pulls banks out of repo."
   ],
   [
    "What set up the September 2019 repo spike?",
    [
     "Runoff had drained reserves to tight levels",
     "QE had added too many reserves to the system",
     "The Treasury had paused all bill issuance",
     "Bank capital rules had just been relaxed"
    ],
    "Scarce reserves met a tax date and big settlement."
   ]
  ],
  "written": {
   "q": "Using The Repo Market, explain how a Treasury goes \"special\" and how a short squeeze happens. Then explain why repo, despite being backed by collateral, was at the center of the 2008 crisis.",
   "rubric": [
    "A bond goes special when demand to borrow it, often from shorts, outruns the supply available, so its repo rate falls below GC",
    "A squeeze happens when someone controls much of the supply, so shorts struggle to deliver and must pay up or fail",
    "Dealers funded large holdings with overnight repo, so when lenders stopped rolling, they faced a run",
    "Falling collateral values, bigger haircuts and fire sales spread the damage"
   ],
   "model": "A Treasury goes special when lots of traders need to borrow that exact bond, usually to cover short sales, but there aren't enough bonds available to lend. Its repo rate then drops well below the general collateral rate, sometimes below zero, because people will give up interest on their cash to get the bond. A squeeze is the extreme version: if one player holds most of the supply, as Salomon did with the 1991 two-year note, shorts can't find the bond and have to pay up or fail. In 2008, the problem was funding rather than one bond. Dealers like Bear Stearns and Lehman financed huge balance sheets with overnight repo. When lenders started doubting the collateral and the firms, they raised haircuts or stopped rolling. Dealers had to sell assets fast, prices fell, haircuts rose again, and the run spread. Collateral helped, but it didn't stop a run."
  }
 }
};

CONTENT.blinder = {
 "days": [
  {
   "date": "2026-12-29",
   "read": "Intro, Ch 1–2: Fiscal Policy on the New Frontier · Inflation and the Rise of Monetarism",
   "pages": "pp. 1–44 · about 44 pages",
   "Q": [
    [
     "Ch 1: the tax cut's logic",
     "What was new about the case Kennedy's economists made for the 1964 tax cut?",
     [
      "Cut taxes to close an output gap, even with a deficit",
      "Cut taxes to shrink the deficit by spurring growth",
      "Cut taxes only after the budget was in surplus",
      "Cut taxes to offset higher Fed interest rates"
     ],
     "Heller and the CEA argued for deliberate stimulus to reach full employment. The deficit was accepted, not the goal."
    ],
    [
     "Ch 1: fiscal timing",
     "The tax cut was proposed in 1962 but became law in 1964. What problem with fiscal policy does that show?",
     [
      "Long legislative lags in using fiscal policy",
      "Fed opposition to any change in tax rates",
      "Courts blocking tax laws as unconstitutional",
      "Markets reacting before any bill is proposed"
     ],
     "Congress takes time, so fiscal stimulus often arrives late. This theme recurs through the book."
    ],
    [
     "Ch 1: Fed independence",
     "What does Blinder mean by calling Fed independence 'barely a sacred calf' in the 1960s?",
     [
      "Presidents pressured the Fed and few objected",
      "The Fed ignored the President and Congress",
      "Congress had written independence into law",
      "The Fed answered only to the Treasury"
     ],
     "Johnson famously pressured Martin, and the norm of independence was much weaker than it is today."
    ],
    [
     "Ch 2: the 1968 surtax",
     "Why did the 1968 surtax do little to slow spending?",
     [
      "People saw it as temporary and the Fed eased",
      "It was repealed before it ever took effect",
      "It applied only to corporations, not people",
      "It was offset by a large cut in payroll taxes"
     ],
     "Temporary taxes barely change spending under the permanent-income view, and the Fed eased, fearing overkill."
    ],
    [
     "Ch 2: monetarism's rule",
     "What policy rule did Friedman's monetarism recommend?",
     [
      "Steady growth in the money supply",
      "A fixed peg between the dollar and gold",
      "Targeting a set level for unemployment",
      "Balancing the federal budget every year"
     ],
     "Friedman argued that a constant money growth rule would avoid the Fed's mistakes."
    ],
    [
     "Ch 2: velocity",
     "Why did unstable velocity undermine monetarism?",
     [
      "Money growth stopped predicting nominal spending",
      "Money growth stopped affecting interest rates",
      "The Fed lost the power to change money growth",
      "Prices stopped responding to any demand shock"
     ],
     "If velocity jumps around, controlling money doesn't control spending."
    ]
   ]
  },
  {
   "date": "2026-12-30",
   "read": "Ch 3–4: The Phillips Curve Becomes Vertical · Nixon, Burns, and the Political Business Cycle",
   "pages": "pp. 45–74 · about 30 pages",
   "Q": [
    [
     "Ch 3: the menu",
     "How did policymakers in the 1960s read the Phillips curve?",
     [
      "As a stable menu trading inflation for jobs",
      "As proof that inflation can't lower unemployment",
      "As a rule linking money growth to inflation",
      "As a guide to setting the long-term yield"
     ],
     "They thought they could pick a point on the curve and stay there."
    ],
    [
     "Ch 3: Friedman-Phelps",
     "According to Friedman and Phelps, what happens if the Fed holds unemployment below its natural rate?",
     [
      "Inflation keeps speeding up",
      "Inflation settles at a new level",
      "Unemployment rises right away",
      "Prices start to fall over time"
     ],
     "This is the accelerationist hypothesis: expectations keep adjusting upward."
    ],
    [
     "Ch 3: expectations",
     "In the expectations-augmented Phillips curve, what shifts the short-run curve upward?",
     [
      "Higher expected inflation",
      "Lower expected inflation",
      "A drop in money velocity",
      "A cut in income tax rates"
     ],
     "Each rise in expected inflation moves the whole short-run curve up."
    ],
    [
     "Ch 4: Burns and Nixon",
     "What does the Nixon tapes evidence suggest about monetary policy before the 1972 election?",
     [
      "Burns eased under heavy political pressure",
      "Burns tightened to defy the White House",
      "Burns resigned rather than cut rates",
      "Burns let money growth fall to zero"
     ],
     "Loose money helped the election-year boom and fed later inflation."
    ],
    [
     "Ch 4: Bretton Woods",
     "What did closing the gold window in August 1971 end?",
     [
      "Dollar convertibility into gold for central banks",
      "The use of gold coins by U.S. households",
      "The Fed's ability to set short-term interest rates",
      "The Treasury's power to issue long-term bonds"
     ],
     "Foreign central banks could no longer swap dollars for gold, which ended Bretton Woods."
    ],
    [
     "Ch 4: controls",
     "Why did inflation jump after wage-price controls ended?",
     [
      "Demand stayed loose, so suppressed prices sprang back",
      "The Fed raised rates and caused prices to fall sharply",
      "Oil prices fell, which made inflation harder to read",
      "Unions cut wages, which pushed up company profits"
     ],
     "Controls hide inflation but don't remove its cause."
    ]
   ]
  },
  {
   "date": "2026-12-31",
   "read": "Ch 5–6: Stagflation and Its Aftermath · Inflation and the Rational Expectations Revolution",
   "pages": "pp. 75–108 · about 34 pages",
   "Q": [
    [
     "Ch 5: supply shocks",
     "Why can't a supply shock be fixed by the Fed without pain?",
     [
      "Fighting inflation then deepens the output loss",
      "The Fed has no tools that affect any prices",
      "Supply shocks lower inflation and raise output",
      "Supply shocks only hit financial markets"
     ],
     "A supply shock raises prices and lowers output at once, so the Fed faces a trade-off."
    ],
    [
     "Ch 5: headline vs core",
     "After an oil spike, headline inflation is 9% and core is 4%. What does Blinder's approach suggest?",
     [
      "Watch core, since energy spikes often fade",
      "Watch headline, since core ignores real costs",
      "Ignore both and target money growth instead",
      "Raise rates until headline equals core exactly"
     ],
     "Core strips out volatile items and better shows lasting inflation."
    ],
    [
     "Ch 5: productivity slowdown",
     "Why did the 1970s productivity slowdown make policy errors more likely?",
     [
      "Policymakers overestimated potential output",
      "Policymakers underestimated potential output",
      "Productivity data was not collected at all",
      "It made the Phillips curve perfectly flat"
     ],
     "Believing the economy could grow faster than it really could led to policy that was too loose."
    ],
    [
     "Ch 5: stagflation",
     "Why did stagflation embarrass the simple Phillips curve?",
     [
      "Inflation and unemployment rose together",
      "Inflation and unemployment fell together",
      "Unemployment stayed fixed for ten years",
      "Inflation fell below zero for many years"
     ],
     "The old curve said they move in opposite directions."
    ],
    [
     "Ch 6: Lucas critique",
     "What is the Lucas critique?",
     [
      "Past relationships shift when policy changes",
      "Policy has no effect on the real economy",
      "Models should rely only on money growth",
      "Expectations do not matter for wage setting"
     ],
     "People's behavior depends on the policy regime, so old patterns can break."
    ],
    [
     "Ch 6: impact",
     "How does Blinder judge rational expectations' effect on actual policy?",
     [
      "Big in academia, small in policy practice",
      "Small in academia, big in policy practice",
      "Large in both academia and policy practice",
      "It led the Fed to abandon its dual mandate"
     ],
     "He argues policymakers largely kept doing what they had been doing."
    ]
   ]
  },
  {
   "date": "2027-01-01",
   "read": "Ch 7–8: Carter, Volcker, and the Conquest of Inflation · Reaganomics and the Clash between Monetary and Fiscal Policy",
   "pages": "pp. 109–151 · about 43 pages",
   "Q": [
    [
     "Ch 7: Miller",
     "Why did G. William Miller's term at the Fed end badly?",
     [
      "Inflation rose and markets lost faith in the Fed",
      "He tightened so hard that a depression followed",
      "He clashed with Carter over raising interest rates",
      "He tried to return the dollar to the gold standard"
     ],
     "The dollar fell and inflation climbed, so Carter moved him to the Treasury."
    ],
    [
     "Ch 7: Volcker's method",
     "What did the October 1979 switch to targeting reserves give Volcker?",
     [
      "Cover to let rates rise to whatever level was needed",
      "A way to lower rates while still cutting inflation",
      "A fixed rate rule that ended FOMC debate on policy",
      "Direct control over the size of the federal budget"
     ],
     "Markets, not the Fed, appeared to set the very high rates."
    ],
    [
     "Ch 7: credit controls",
     "What happened when Carter imposed credit controls in 1980?",
     [
      "A short, sharp recession as loans fell",
      "A long boom in housing and car sales",
      "A drop in the dollar as gold surged",
      "No change, since few households borrowed"
     ],
     "Consumers cut back abruptly; the controls were soon lifted."
    ],
    [
     "Ch 7: the cost",
     "What does the 1981–82 recession show about disinflation?",
     [
      "Breaking entrenched inflation can be very costly",
      "Inflation can be cut with no rise in unemployment",
      "Fiscal policy alone can end high inflation quickly",
      "Rate hikes have little effect on unemployment"
     ],
     "Unemployment hit nearly 11% as inflation came down."
    ],
    [
     "Ch 8: supply-side claims",
     "What did supply-siders claim about the 1981 tax cuts?",
     [
      "Growth would largely pay for them",
      "They would cut inflation to zero",
      "They would shrink the money supply",
      "They would raise interest rates"
     ],
     "Instead, deficits soared."
    ],
    [
     "Ch 8: policy mix",
     "Loose fiscal and tight monetary policy in the early 1980s produced which combination?",
     [
      "High real rates and a strong dollar",
      "Low real rates and a weak dollar",
      "Low inflation and a trade surplus",
      "High inflation and a weak dollar"
     ],
     "Deficits raised demand for funds while the Fed held money tight."
    ]
   ]
  },
  {
   "date": "2027-01-02",
   "read": "Ch 9–10: The Long Expansion of the 1980s · Deficits Crowd Out Fiscal Policy, 1982–1998",
   "pages": "pp. 152–197 · about 46 pages",
   "Q": [
    [
     "Ch 9: Great Moderation",
     "Which is a common explanation for the Great Moderation?",
     [
      "Better monetary policy and fewer shocks",
      "Larger deficits and much higher tax rates",
      "The return of fixed exchange rate systems",
      "Strict wage and price controls on firms"
     ],
     "Good policy, good luck and structural changes all get credit."
    ],
    [
     "Ch 9: 1987",
     "What did the Fed's response to the 1987 crash show?",
     [
      "A quick liquidity pledge can stop a panic",
      "Raising rates is the best way to steady markets",
      "The Fed should close the markets during a crash",
      "Crashes always lead to recessions in a year"
     ],
     "Greenspan's statement and liquidity kept the crash from hitting the economy."
    ],
    [
     "Ch 9: 1990–91",
     "Which mix of factors helped cause the 1990–91 recession?",
     [
      "An oil shock plus weak banks and real estate",
      "A stock crash plus a Fed rate cut to zero",
      "Rising exports plus a much weaker dollar",
      "Low oil prices plus a big tax cut"
     ],
     "Iraq's invasion of Kuwait spiked oil, and credit problems weighed on lending."
    ],
    [
     "Ch 10: crowding out",
     "Why does Blinder say deficits 'crowded out' fiscal policy from 1982 to 1998?",
     [
      "Deficit fights left no room for stimulus",
      "Deficits made the Fed raise taxes itself",
      "Deficits caused the dollar to collapse",
      "Deficits were too small to be useful"
     ],
     "Congress spent its energy on cutting deficits, not on fighting recessions."
    ],
    [
     "Ch 10: PAYGO",
     "What did the PAYGO rule from the 1990 budget deal require?",
     [
      "New tax cuts or spending had to be offset",
      "The budget had to balance every single year",
      "All spending had to be approved by the Fed",
      "Tax rates could never go above their 1990 levels"
     ],
     "It lasted until 2002."
    ],
    [
     "Ch 10: 1993",
     "Why was Clinton's 1993 deficit reduction a gamble?",
     [
      "It tightened fiscal policy while recovery was weak",
      "It cut taxes when the deficit was already large",
      "It required the Fed to raise rates right away",
      "It ended PAYGO and other budget limits for good"
     ],
     "The bet was that lower deficits would bring lower long rates and offset the drag."
    ]
   ]
  },
  {
   "date": "2027-01-03",
   "read": "Ch 11: The Long Boom of the 1990s",
   "pages": "pp. 198–226 · about 29 pages",
   "Q": [
    [
     "Ch 11: 1994",
     "Why was the Fed's 1994 tightening called preemptive?",
     [
      "It raised rates before inflation showed up",
      "It raised rates after inflation hit 10%",
      "It cut rates before a recession began",
      "It held rates fixed despite rising prices"
     ],
     "The Fed moved on forecasts, not on current inflation."
    ],
    [
     "Ch 11: bond market",
     "How did bond markets react to the Fed's 1994 hikes?",
     [
      "Long yields jumped sharply in a selloff",
      "Long yields fell as inflation fears faded",
      "Bond prices rose to record highs all year",
      "Markets barely moved through the year"
     ],
     "1994 was a painful bond market year, even though the economy landed softly."
    ],
    [
     "Ch 11: productivity bet",
     "What did Greenspan bet on in the late 1990s?",
     [
      "Faster productivity would keep inflation low",
      "A weaker dollar would push inflation down",
      "Higher taxes would let the Fed cut rates",
      "Lower oil prices would last for a decade"
     ],
     "He held off on hikes even as unemployment fell below estimates of its natural rate."
    ],
    [
     "Ch 11: natural rate",
     "Unemployment fell to about 4% without rising inflation. What did that suggest?",
     [
      "The natural rate was lower than thought",
      "The Phillips curve had turned vertical",
      "Inflation data was being misreported",
      "Money growth had stopped mattering"
     ],
     "Estimates of the natural rate were revised down."
    ],
    [
     "Ch 11: exuberance",
     "After the 'irrational exuberance' speech, what did the Fed do about stock prices?",
     [
      "It did not act to deflate the bubble",
      "It raised rates sharply to pop it",
      "It raised margin requirements a lot",
      "It sold stocks from its own portfolio"
     ],
     "The Fed held that it couldn't reliably spot or safely pop bubbles."
    ],
    [
     "Ch 11: the mix",
     "What policy mix did the 1990s feature?",
     [
      "Tight fiscal policy with easier money",
      "Loose fiscal policy with tight money",
      "Loose fiscal policy with easy money",
      "Tight fiscal policy with tight money"
     ],
     "The reverse of the early 1980s."
    ]
   ]
  },
  {
   "date": "2027-01-04",
   "read": "Ch 12–13: The 2000s: The Job-Loss Recovery and the Bubbles · The Financial Crisis and the Great Recession",
   "pages": "pp. 227–267 · about 41 pages",
   "Q": [
    [
     "Ch 12: jobless recovery",
     "What made the post-2001 recovery a 'job-loss recovery'?",
     [
      "Output grew while jobs kept falling",
      "Jobs grew while output kept falling",
      "Both jobs and output fell for years",
      "Jobs grew faster than ever recorded"
     ],
     "Payrolls kept dropping well into 2003."
    ],
    [
     "Ch 12: low rates",
     "Why is the Fed's 1% funds rate in 2003–04 controversial?",
     [
      "Critics say it fed the housing bubble",
      "Critics say it set off the dot-com crash",
      "Critics say it drove inflation over 10%",
      "Critics say it made the dollar too strong"
     ],
     "Cheap money fed mortgage borrowing, though Blinder weighs other causes too."
    ],
    [
     "Ch 12: measured pace",
     "Why might the 'measured pace' of hikes in 2004–06 have been a problem?",
     [
      "Predictable steps let risk-taking keep growing",
      "Hikes were too fast and caused a recession",
      "The Fed raised rates without telling anyone",
      "The pace forced the Treasury to stop issuing"
     ],
     "Markets could plan around small, telegraphed hikes."
    ],
    [
     "Ch 13: BNP Paribas",
     "Why did BNP Paribas freezing funds in August 2007 matter so much?",
     [
      "Banks realized no one could value subprime",
      "It was the first bank to fail in the U.S.",
      "It forced the Fed to raise rates that week",
      "It caused oil prices to double overnight"
     ],
     "Uncertainty about who held bad assets froze interbank lending."
    ],
    [
     "Ch 13: Lehman",
     "Why did Lehman's failure turn a recession into a panic?",
     [
      "Its collapse froze funding markets worldwide",
      "It held most of the U.S. government's cash",
      "It was the only bank allowed to trade bonds",
      "Its failure forced the Fed to stop lending"
     ],
     "Counterparties pulled back from everyone, and money funds broke the buck."
    ],
    [
     "Ch 13: 2008 stimulus",
     "Why did the early-2008 rebates do little to stop the slide?",
     [
      "They were small and mostly one-time",
      "They were too large and caused inflation",
      "They were blocked by the Supreme Court",
      "They were paid only to corporations"
     ],
     "About 1% of GDP in temporary rebates couldn't offset the coming shock."
    ]
   ]
  },
  {
   "date": "2027-01-05",
   "read": "Ch 14–15: All Together Now: The Fed and the Treasury Join Hands · The Aftermath and the Backlash",
   "pages": "pp. 268–311 · about 44 pages",
   "Q": [
    [
     "Ch 14: working together",
     "What made Fed-Treasury cooperation in 2008–09 unusual?",
     [
      "Their rescue roles blurred into joint action",
      "The Fed took over the Treasury's budget",
      "The Treasury began setting interest rates",
      "They refused to coordinate at all"
     ],
     "Fed lending and Treasury capital were used together."
    ],
    [
     "Ch 14: TARP's shift",
     "How did TARP's use change from its original plan?",
     [
      "Toxic asset buying gave way to bank capital",
      "Bank capital gave way to toxic asset buying",
      "It was used mainly for broad tax rebates",
      "It funded public works across the country"
     ],
     "Capital injections were faster and more effective."
    ],
    [
     "Ch 14: QE at zero",
     "Why did the Fed turn to QE in late 2008?",
     [
      "Short rates were at zero and stuck there",
      "It wanted to raise long-term rates quickly",
      "The Treasury asked it to fund the deficit",
      "Banks had too few reserves to make loans"
     ],
     "With the funds rate at zero, buying long assets was the next lever."
    ],
    [
     "Ch 14: ARRA",
     "What is Blinder's main criticism of the 2009 stimulus?",
     [
      "It was too small for the size of the slump",
      "It was too large and caused high inflation",
      "It was spent only on tax cuts for the rich",
      "It was passed after the recovery began"
     ],
     "About $800 billion against a much larger output gap."
    ],
    [
     "Ch 15: backlash",
     "What did the 2011 debt ceiling fight lead to?",
     [
      "A U.S. credit downgrade and later the sequester",
      "A balanced budget amendment to the Constitution",
      "The end of the Fed's QE program for good",
      "A large new stimulus package passed fast"
     ],
     "S&P downgraded the U.S., and the deal set up automatic cuts."
    ],
    [
     "Ch 15: Dodd-Frank",
     "Which tool did Dodd-Frank create to watch for system-wide risks?",
     [
      "The Financial Stability Oversight Council",
      "The Federal Deposit Insurance Corporation",
      "The Troubled Asset Relief Program",
      "The Office of Thrift Supervision"
     ],
     "FSOC can designate nonbanks for tighter oversight."
    ]
   ]
  },
  {
   "date": "2027-01-06",
   "read": "Ch 16–17: The Record Expansion of the 2010s · Trumponomics before the Pandemic",
   "pages": "pp. 312–343 · about 32 pages",
   "Q": [
    [
     "Ch 16: taper tantrum",
     "What lesson did the Fed draw from the 2013 taper tantrum?",
     [
      "Even hints about QE can move markets",
      "QE has no effect on long-term rates",
      "Markets ignore what the Fed chair says",
      "Tapering should start without notice"
     ],
     "Communication itself is a policy tool."
    ],
    [
     "Ch 16: slow liftoff",
     "Why did the Fed wait until December 2015 to raise rates?",
     [
      "Inflation stayed under 2% and slack lingered",
      "Inflation was above 5% for several years",
      "Congress banned hikes until after 2014",
      "The Treasury asked it to hold rates at zero"
     ],
     "Low inflation and doubts about the recovery delayed liftoff."
    ],
    [
     "Ch 16: fiscal drag",
     "How did fiscal policy shape the early 2010s?",
     [
      "Austerity slowed a weak recovery",
      "Large stimulus pushed growth above 5%",
      "Tax hikes caused a second recession",
      "Spending surged and lifted inflation"
     ],
     "Sequester cuts and expiring stimulus were a drag."
    ],
    [
     "Ch 17: TCJA timing",
     "What was unusual about the timing of the 2017 tax cut?",
     [
      "It added stimulus at near-full employment",
      "It came in the middle of a deep recession",
      "It cut taxes while balancing the budget",
      "It came right after a big tax increase"
     ],
     "Fiscal expansion is normally used in downturns."
    ],
    [
     "Ch 17: Fed pressure",
     "Which earlier era does Trump's public pressure on Powell echo?",
     [
      "Nixon's pressure on Arthur Burns",
      "Reagan's support for Paul Volcker",
      "Clinton's backing of Greenspan",
      "Eisenhower's ties to Martin"
     ],
     "Open presidential pressure had been rare since the 1970s."
    ],
    [
     "Ch 17: 2019 cuts",
     "Why did the Fed cut rates in 2019 with unemployment near 3.5%?",
     [
      "As insurance against trade and growth risks",
      "To fight a recession that had already begun",
      "Because inflation had risen above 4%",
      "Because Congress ordered lower rates"
     ],
     "Powell called it a mid-cycle adjustment."
    ]
   ]
  },
  {
   "date": "2027-01-07",
   "read": "Ch 18–19: Responding to the Great Pandemic · Sixty Years of Monetary and Fiscal Policy: What's Changed?",
   "pages": "pp. 344–392 · about 49 pages",
   "Q": [
    [
     "Ch 18: speed",
     "How did the Fed's 2020 response compare with 2008?",
     [
      "Far faster and broader, done in weeks",
      "Slower, since rules from 2010 limited it",
      "About the same size and speed as 2008",
      "Smaller, since banks were in good shape"
     ],
     "It cut to zero, restarted QE and opened many facilities in March."
    ],
    [
     "Ch 18: market reach",
     "Which 2020 step went beyond anything the Fed did in 2008?",
     [
      "Backstopping corporate and municipal debt",
      "Lending to banks through the discount window",
      "Cutting the federal funds rate to near zero",
      "Opening dollar swap lines with Europe"
     ],
     "Supporting corporate bonds and munis was new."
    ],
    [
     "Ch 18: CARES",
     "How did the CARES Act differ from the 2009 stimulus?",
     [
      "It was larger and passed far more quickly",
      "It was smaller and focused on tax cuts",
      "It was blocked and passed a year later",
      "It relied only on Fed lending programs"
     ],
     "Roughly $2 trillion passed within weeks."
    ],
    [
     "Ch 18: ARP debate",
     "What was Summers's warning about the 2021 American Rescue Plan?",
     [
      "Its size could overheat the economy",
      "It was far too small to help anyone",
      "It would cause deflation within a year",
      "It would force the Fed to raise taxes"
     ],
     "Inflation rose sharply in 2021."
    ],
    [
     "Ch 19: who stabilizes",
     "Over sixty years, which shift in stabilization policy does Blinder highlight?",
     [
      "The Fed took over routine stabilization",
      "Fiscal policy took over routine stabilization",
      "Neither tool was used much after 1980",
      "Both tools were handed to Congress"
     ],
     "Fiscal policy mostly returned only in big crises."
    ],
    [
     "Ch 19: independence",
     "How does Blinder describe the arc of Fed independence?",
     [
      "Weak in the 1960s, much stronger by the 2000s",
      "Strong in the 1960s, much weaker by the 2000s",
      "Unchanged from the 1960s through the 2020s",
      "Ended entirely by laws passed after 2008"
     ],
     "It grew into a strong norm, though still under pressure."
    ]
   ]
  }
 ],
 "comp": {
  "mc": [
   [
    "What theme links the 1964 tax cut and the 1968 surtax?",
    [
     "Fiscal policy often comes too late",
     "The Fed controls fiscal policy",
     "Tax cuts always shrink deficits",
     "Surtaxes work better than cuts"
    ],
    "Legislative lags hurt both."
   ],
   [
    "The accelerationist hypothesis says that holding unemployment below its natural rate leads to",
    [
     "Ever-rising inflation",
     "A stable inflation rate",
     "Falling prices over time",
     "A permanent output gain"
    ],
    "Expectations keep adjusting up."
   ],
   [
    "What did the Nixon-Burns episode show about Fed independence?",
    [
     "Political pressure can bend policy",
     "The Fed fully ignored the President",
     "The Treasury set rates for the Fed",
     "Congress fired the Fed chair in 1972"
    ],
    "Burns eased before the 1972 election."
   ],
   [
    "Why does Blinder stress supply shocks for the 1970s?",
    [
     "Food and oil drove the inflation peaks",
     "Money growth was steady the whole decade",
     "Wage controls caused all of the inflation",
     "The gold standard caused the inflation"
    ],
    "Both peaks lined up with supply shocks."
   ],
   [
    "Volcker's 1979 switch to reserve targeting helped mainly by",
    [
     "Giving cover for very high rates",
     "Allowing a quick cut in rates",
     "Fixing the dollar to gold again",
     "Ending the need for FOMC votes"
    ],
    "Markets seemed to set the rates."
   ],
   [
    "The early 1980s policy mix produced",
    [
     "High real rates and a strong dollar",
     "Low real rates and a weak dollar",
     "Budget surpluses and low rates",
     "Deflation and a trade surplus"
    ],
    "Loose fiscal plus tight money."
   ],
   [
    "What did the 1990 budget deal's PAYGO rule do?",
    [
     "Required offsets for new costs",
     "Forced a balanced budget yearly",
     "Gave the Fed a say on taxes",
     "Froze all spending for a decade"
    ],
    "Lasted until 2002."
   ],
   [
    "What made 1994–95 a rare success for the Fed?",
    [
     "A soft landing after preemptive hikes",
     "A quick recovery after a deep slump",
     "Ending inflation through rate cuts",
     "Avoiding any change in rates at all"
    ],
    "It slowed growth without a recession."
   ],
   [
    "Why is the 'measured pace' of 2004–06 criticized?",
    [
     "Predictable hikes let risk build",
     "Hikes came too fast and too large",
     "The Fed never explained its moves",
     "It caused inflation to hit 10%"
    ],
    "Small, telegraphed steps."
   ],
   [
    "How was most TARP money ultimately used?",
    [
     "Capital injections into firms",
     "Buying all toxic mortgages",
     "Broad tax rebates for families",
     "Paying down the federal debt"
    ],
    "The plan shifted early."
   ],
   [
    "The 2013 taper tantrum showed that",
    [
     "Words about QE can move yields",
     "QE has no effect on bond yields",
     "Markets ignore Fed guidance",
     "Tapering always cuts yields"
    ],
    "Communication matters."
   ],
   [
    "What set the 2020 response apart from 2008–09?",
    [
     "Both monetary and fiscal went big fast",
     "Only the Fed acted while Congress waited",
     "Only Congress acted while the Fed waited",
     "Both tightened to head off inflation"
    ],
    "Speed and scale on both sides."
   ]
  ],
  "written": {
   "q": "Using Blinder's history, compare how monetary and fiscal policy worked together (or against each other) in two periods: the early 1980s and the 2008–2009 crisis. What lesson does Blinder draw about the roles of the Fed and fiscal policy?",
   "rubric": [
    "Early 1980s: loose fiscal (Reagan tax cuts, deficits) clashed with tight money (Volcker), giving high real rates and a strong dollar",
    "2008–09: the Fed and Treasury cooperated, with Fed lending and QE plus TARP and stimulus",
    "Notes that fiscal policy was hard to use for stabilization in between because of deficits or politics",
    "States a lesson, such as: the Fed became the main stabilizer, but big crises need both working together"
   ],
   "model": "In the early 1980s the two worked against each other. Reagan's tax cuts and defense buildup created large deficits, while Volcker's Fed kept money very tight to break inflation. The result was very high real interest rates and a strong dollar that hurt exporters, though inflation did come down. In 2008–09 the two worked together: the Fed cut rates to zero, lent widely and started QE, while the Treasury used TARP to recapitalize banks and Congress passed the 2009 stimulus. Between those periods, big deficits made fiscal policy hard to use, so the Fed took over routine stabilization. Blinder's lesson is that the Fed is the everyday stabilizer, but in a deep crisis monetary policy alone isn't enough, and the best results come when fiscal and monetary policy pull in the same direction."
  }
 }
};

CONTENT.tbtf = {
 "bonus": true,
 "days": [
  {
   "read": "Prologue – Ch 4",
   "pages": "Audiobook · listen whenever",
   "Q": [
    [
     "Early chapters: Bear's lesson",
     "How did the Bear Stearns rescue in March 2008 shape what came next?",
     [
      "Markets began asking which dealer would fall next",
      "Regulators banned overnight repo for all dealers",
      "Lehman agreed to merge with JPMorgan that spring",
      "The Fed promised never to lend to dealers again"
     ],
     "Bear's fall turned attention to Lehman, the next most exposed investment bank."
    ],
    [
     "Early chapters: Fuld",
     "What was Dick Fuld's biggest misjudgment in the early chapters?",
     [
      "Holding out for a high price instead of selling",
      "Selling Lehman too cheaply to a foreign buyer",
      "Moving all of Lehman's funding into deposits",
      "Shorting Lehman's own stock to hedge losses"
     ],
     "Fuld turned down deals he saw as too low while Lehman's position worsened."
    ],
    [
     "Early chapters: weakness",
     "Which mix made Lehman especially fragile?",
     [
      "High leverage, real estate and short funding",
      "Low leverage, Treasuries and long funding",
      "Insured deposits, cash and equity funding",
      "Small size, few assets and little trading"
     ],
     "Lehman funded illiquid real estate with overnight borrowing at high leverage."
    ],
    [
     "Early chapters: short sellers",
     "Why did Lehman's executives blame short sellers?",
     [
      "They said shorts spread fear to drive the stock down",
      "Shorts had bought large stakes and wanted control",
      "Shorts had lent Lehman money and called it back",
      "Shorts held most of Lehman's long-term bonds"
     ],
     "Lehman argued that short selling and rumors, not its own assets, were the problem."
    ]
   ]
  },
  {
   "read": "Ch 5–11",
   "pages": "Audiobook · listen whenever",
   "Q": [
    [
     "Middle chapters: Fannie and Freddie",
     "Why did taking over Fannie and Freddie make a Lehman rescue harder?",
     [
      "Bailout anger made more public money toxic",
      "It used up all the Fed's emergency powers",
      "It forced Lehman to buy mortgage bonds",
      "It required Congress to approve all loans"
     ],
     "After the GSE takeover, Paulson faced heavy pressure not to use taxpayer money again."
    ],
    [
     "Middle chapters: moral hazard",
     "What did 'moral hazard' mean in the debate over Lehman?",
     [
      "Rescues teach firms to take bigger risks",
      "Bankers lying to regulators about losses",
      "Short sellers spreading false rumors",
      "Rating agencies grading their clients"
     ],
     "If every big firm gets saved, firms take more risk expecting help."
    ],
    [
     "Middle chapters: the players",
     "Which pairing of person and role is correct?",
     [
      "Geithner ran the New York Fed",
      "Paulson was chair of the Fed",
      "Bernanke ran the Treasury",
      "Fuld ran Goldman Sachs"
     ],
     "Geithner was president of the New York Fed; Paulson was Treasury Secretary; Bernanke chaired the Fed."
    ],
    [
     "Middle chapters: bad bank",
     "What was the idea behind Lehman's plan to spin off its real estate?",
     [
      "Separate toxic assets so a clean bank looks safe",
      "Sell all real estate to the Fed at full price",
      "Merge the real estate unit with Fannie Mae",
      "Turn its real estate into insured deposits"
     ],
     "A 'bad bank' spin-off aimed to reassure markets about the rest of Lehman."
    ]
   ]
  },
  {
   "read": "Ch 12–15",
   "pages": "Audiobook · listen whenever",
   "Q": [
    [
     "Ch 12–15: KDB",
     "Why did the collapse of talks with Korea Development Bank hurt Lehman so badly?",
     [
      "It removed the main hope of fresh capital",
      "It forced Lehman to repay loans to Korea",
      "It led the Fed to cut off Lehman's funding",
      "It triggered a default on Lehman's bonds"
     ],
     "With no new investor, Lehman's stock plunged."
    ],
    [
     "Ch 12–15: the weekend",
     "What message did Paulson and Geithner give bank CEOs at the New York Fed?",
     [
      "Find a private solution, no public money",
      "The Fed will guarantee any Lehman buyer",
      "Congress will pass a bailout by Monday",
      "Lehman will be nationalized on Sunday"
     ],
     "They pushed Wall Street to fund a deal without taxpayer money."
    ],
    [
     "Ch 12–15: Barclays",
     "What finally stopped the Barclays deal?",
     [
      "British regulators wouldn't waive a vote",
      "The Fed refused to approve the purchase",
      "Lehman's board voted the deal down",
      "Barclays found a large hidden loss"
     ],
     "The UK's FSA wouldn't let Barclays guarantee Lehman's trades without a shareholder vote."
    ],
    [
     "Ch 12–15: Merrill",
     "Why did Merrill Lynch sell itself to Bank of America that weekend?",
     [
      "Thain feared Merrill would be next",
      "Merrill had already filed for bankruptcy",
      "The Fed ordered it to merge that day",
      "BofA offered to buy Lehman as well"
     ],
     "Thain saw the same run coming for Merrill and struck a deal with Ken Lewis."
    ]
   ]
  },
  {
   "read": "Ch 16–18",
   "pages": "Audiobook · listen whenever",
   "Q": [
    [
     "Ch 16–18: AIG vs Lehman",
     "Why was AIG rescued when Lehman wasn't?",
     [
      "Its swaps tied it to banks around the world",
      "It was smaller and cheaper to save than Lehman",
      "It had insured deposits like a commercial bank",
      "It asked for help a full month before Lehman"
     ],
     "AIG's credit default swaps meant its failure could take down many counterparties."
    ],
    [
     "Ch 16–18: AIG terms",
     "What did the government get in return for its $85 billion loan to AIG?",
     [
      "Most of AIG's equity",
      "AIG's gold reserves",
      "A seat on AIG's board",
      "Nothing; it was a gift"
     ],
     "The government took about 80% of AIG."
    ],
    [
     "Ch 16–18: Reserve Primary",
     "Why did the Reserve Primary Fund 'breaking the buck' spread panic?",
     [
      "Money funds were seen as safe as cash",
      "It was the largest bank in the country",
      "It held most of the Fed's reserves",
      "It was owned by the U.S. Treasury"
     ],
     "If a money fund could lose money, investors ran from others too."
    ],
    [
     "Ch 16–18: TARP origin",
     "Why did Paulson decide to go to Congress for TARP?",
     [
      "Case-by-case rescues weren't working",
      "The Fed asked him to cover its losses",
      "Lehman's creditors demanded payment",
      "Banks wanted tax cuts on profits"
     ],
     "A system-wide program seemed the only way to restore confidence."
    ]
   ]
  },
  {
   "read": "Ch 19–20 + Epilogue",
   "pages": "Audiobook · listen whenever",
   "Q": [
    [
     "Ch 19–20: Buffett",
     "Why did Buffett's investment in Goldman matter beyond the money?",
     [
      "It signaled confidence that calmed markets",
      "It gave Buffett control of Goldman's board",
      "It let Goldman avoid Fed oversight forever",
      "It was paid for by the Treasury in secret"
     ],
     "His backing reassured investors that Goldman would survive."
    ],
    [
     "Ch 19–20: holding companies",
     "What did becoming bank holding companies give Goldman and Morgan Stanley?",
     [
      "Permanent access to Fed lending",
      "Freedom from all bank regulation",
      "Insured deposits from the Treasury",
      "A guarantee on their stock price"
     ],
     "It brought tighter oversight but a stronger safety net."
    ],
    [
     "Ch 19–20: Morgan Stanley",
     "Who rescued Morgan Stanley with a major stake?",
     [
      "Mitsubishi UFJ",
      "Korea Development",
      "Warren Buffett",
      "Bank of America"
     ],
     "MUFG put in $9 billion."
    ],
    [
     "Ch 19–20: October 13",
     "Why were all nine big banks made to take TARP capital on October 13?",
     [
      "So no single bank looked weak for taking it",
      "Because all nine had already failed that day",
      "So the Treasury could fire all their CEOs",
      "Because the Fed had run out of cash to lend"
     ],
     "Forcing everyone to take it removed the stigma."
    ]
   ]
  }
 ],
 "comp": null
};

CONTENT.tdt = {
 "bonus": true,
 "days": [
  {
   "read": "Intro – Ch 3",
   "pages": "Audiobook · listen whenever",
   "Q": [
    [
     "Early chapters: subject",
     "What is Trillion Dollar Triage mainly about?",
     [
      "The Fed's emergency response to the 2020 crisis",
      "The Fed's rescue of the banks in 2008 and 2009",
      "Volcker's fight against inflation in the 1980s",
      "The rise of central bank digital currencies"
     ],
     "Timiraos follows Powell's Fed through the pandemic and after."
    ],
    [
     "Early chapters: Powell",
     "How did Powell's background differ from Bernanke's and Yellen's?",
     [
      "He was a lawyer and investor, not an economist",
      "He was a PhD economist who ran a regional Fed",
      "He was a Treasury Secretary before he joined",
      "He was a member of Congress for many years"
     ],
     "His practical background shaped his consensus-building style."
    ],
    [
     "Early chapters: 2018",
     "What was the Fed doing through most of 2018?",
     [
      "Raising rates and shrinking its balance sheet",
      "Cutting rates and restarting bond purchases",
      "Holding rates at zero and buying stocks",
      "Cutting rates while shrinking its balance sheet"
     ],
     "It was normalizing policy after the post-2008 era."
    ],
    [
     "Early chapters: the pivot",
     "What prompted the 'Powell pivot' in early 2019?",
     [
      "Markets fell on fears of too much tightening",
      "Inflation jumped well above the Fed's target",
      "A large bank failed and needed a rescue plan",
      "Congress passed a law requiring lower rates"
     ],
     "The Fed paused hikes and later cut."
    ]
   ]
  },
  {
   "read": "Ch 4–6: The King of Debt · Hot Seat · \"Boneheads\"",
   "pages": "Audiobook · listen whenever",
   "Q": [
    [
     "Ch 4–6: King of Debt",
     "Why did Trump, the self-described 'King of Debt', want lower rates?",
     [
      "Cheap borrowing helps growth, markets and debt costs",
      "He wanted a stronger dollar to make imports cheaper",
      "He believed higher rates would cut the trade deficit",
      "He wanted banks to earn more on their reserves"
     ],
     "Low rates suited a leader focused on growth and the stock market."
    ],
    [
     "Ch 4–6: pressure",
     "How did Trump's pressure on the Fed differ from most past presidents'?",
     [
      "It was public, constant and personal",
      "It was private and kept off the record",
      "It pushed the Fed to raise rates faster",
      "It came only through Treasury officials"
     ],
     "He attacked Powell openly, often on social media."
    ],
    [
     "Ch 4–6: Boneheads",
     "What policy did Trump want when he called Fed officials 'boneheads'?",
     [
      "Rates cut to zero or below",
      "Rates raised above 5%",
      "A return to gold backing",
      "An end to the Fed itself"
     ],
     "He pointed to negative rates in Europe and Japan."
    ],
    [
     "Ch 4–6: 2019",
     "How did Powell describe the Fed's three cuts in 2019?",
     [
      "A mid-cycle adjustment",
      "An emergency response",
      "A start of a long easing",
      "A reply to the President"
     ],
     "He framed them as insurance, not the start of a cutting cycle."
    ]
   ]
  },
  {
   "read": "Ch 7–9: Into the Emergency Room · Meltdown · Turning the Knobs to 11",
   "pages": "Audiobook · listen whenever",
   "Q": [
    [
     "Ch 7–9: dash for cash",
     "Why was the March 2020 Treasury market breakdown so alarming?",
     [
      "Even the safest asset became hard to sell",
      "Treasury yields went above twenty percent",
      "The U.S. government missed a debt payment",
      "The Fed stopped accepting Treasuries"
     ],
     "Treasuries are supposed to be the most liquid market in the world."
    ],
    [
     "Ch 7–9: knobs to 11",
     "What did the Fed's huge Treasury and MBS purchases in March 2020 aim to do first?",
     [
      "Restore market functioning",
      "Raise inflation expectations",
      "Fund the federal deficit",
      "Weaken the U.S. dollar"
     ],
     "The first goal was to keep core markets working."
    ],
    [
     "Ch 7–9: swap lines",
     "Why did the Fed widen dollar swap lines in March 2020?",
     [
      "To ease a global dollar shortage",
      "To buy foreign government bonds",
      "To push the dollar sharply lower",
      "To lend to foreign households"
     ],
     "Dollar stress abroad could feed back into U.S. markets."
    ],
    [
     "Ch 7–9: emergency cut",
     "What did the Fed announce on Sunday, March 15, 2020?",
     [
      "A cut to near zero and big asset purchases",
      "A rate hike to steady the falling dollar",
      "A plan to buy stocks across the market",
      "A pause in all of its lending programs"
     ],
     "It was the start of the emergency response."
    ]
   ]
  },
  {
   "read": "Ch 10–12: Bagehot on Steroids · Money Almost Stops · \"Get in the Boats and Go\"",
   "pages": "Audiobook · listen whenever",
   "Q": [
    [
     "Ch 10–12: Bagehot",
     "Which part of Bagehot's rule did the Fed stretch most in 2020?",
     [
      "Who it lent to, reaching far past banks",
      "The penalty rate, raising it sharply",
      "The collateral, taking only Treasuries",
      "The timing, waiting until markets healed"
     ],
     "Lending to corporate, muni and Main Street borrowers went far beyond banks."
    ],
    [
     "Ch 10–12: announcement effect",
     "Why did corporate bond markets recover before the Fed bought much?",
     [
      "The promise to buy drew investors back",
      "Firms stopped issuing any new bonds at all",
      "Banks were ordered to buy every bond",
      "The Treasury guaranteed all the bonds"
     ],
     "The backstop itself did most of the work."
    ],
    [
     "Ch 10–12: Treasury's role",
     "Why did the Fed need CARES Act money for its new facilities?",
     [
      "It covered losses the Fed couldn't take",
      "It paid the Fed's staff during the crisis",
      "It let the Fed set fiscal policy itself",
      "It replaced the Fed's reserve balances"
     ],
     "The Fed must lend against good collateral; Treasury equity took first losses."
    ],
    [
     "Ch 10–12: money almost stops",
     "Which short-term markets nearly froze in March 2020?",
     [
      "Commercial paper and money market funds",
      "Mortgage lending and home equity loans",
      "Car loans and student loans for families",
      "Long-term corporate equity markets only"
     ],
     "Firms use these markets to pay day-to-day bills."
    ]
   ]
  },
  {
   "read": "Ch 13–15: Fate and History · Uncle Sam's Club · Twist of \"FAIT\"",
   "pages": "Audiobook · listen whenever",
   "Q": [
    [
     "Ch 13–15: FAIT",
     "Under flexible average inflation targeting, what follows years of inflation below 2%?",
     [
      "Letting inflation run above 2% for a time",
      "Raising rates early to keep inflation at 2%",
      "Lowering the inflation target to one percent",
      "Ignoring inflation and targeting jobs only"
     ],
     "Past shortfalls are made up with modest overshoots."
    ],
    [
     "Ch 13–15: why FAIT",
     "What problem was FAIT designed to address?",
     [
      "Rates stuck near zero, low inflation",
      "Inflation running far above target",
      "A dollar that was too weak for trade",
      "Banks holding too few reserves at the Fed"
     ],
     "Low inflation meant little room to cut rates in downturns."
    ],
    [
     "Ch 13–15: jobs",
     "How did the new framework change the Fed's view of low unemployment?",
     [
      "Low unemployment alone isn't a reason to hike",
      "Low unemployment calls for rate hikes at once",
      "Unemployment no longer matters to the Fed",
      "The Fed set a fixed unemployment target"
     ],
     "The Fed would respond to 'shortfalls,' not 'deviations.'"
    ],
    [
     "Ch 13–15: risk",
     "What risk did critics see in the new framework?",
     [
      "The Fed might react too late to inflation",
      "The Fed might raise rates far too early",
      "The Fed might lose its independence",
      "The Fed might run out of reserves"
     ],
     "That risk played out in 2021."
    ]
   ]
  },
  {
   "read": "Ch 16–17 + Epilogue: Peril and Possibility · The Inflation Surprise · Triage and Its Aftereffects",
   "pages": "Audiobook · listen whenever",
   "Q": [
    [
     "Ch 16–17: transitory",
     "Why did the Fed first call 2021 inflation 'transitory'?",
     [
      "It expected supply problems to fade quickly",
      "It believed prices were mismeasured by BLS",
      "It wanted to raise rates without warning",
      "It thought demand had collapsed for good"
     ],
     "It saw reopening bottlenecks as temporary."
    ],
    [
     "Ch 16–17: demand",
     "Which factor added most to demand in 2021?",
     [
      "Large fiscal aid on top of easy money",
      "Higher taxes and lower federal spending",
      "A sharp drop in household savings",
      "A strong dollar that cut import prices"
     ],
     "The American Rescue Plan came on top of earlier relief."
    ],
    [
     "Ch 16–17: dropping the word",
     "What did retiring the word 'transitory' in late 2021 signal?",
     [
      "The Fed was getting ready to tighten",
      "The Fed planned to cut rates further",
      "Inflation had fallen back below 2%",
      "The Fed would stop publishing data"
     ],
     "Rate hikes began in March 2022."
    ],
    [
     "Epilogue: verdict",
     "What is the book's overall verdict on the triage?",
     [
      "It averted disaster but left costs like inflation",
      "It failed to stop the recession from deepening",
      "It was too small to make any real difference",
      "It caused the crisis it was meant to fix"
     ],
     "Timiraos weighs success against aftereffects."
    ]
   ]
  }
 ],
 "comp": null
};
