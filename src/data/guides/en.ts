import type {Guide, GuideSlug} from './index';

export const en: Record<GuideSlug, Guide> = {
  'loyalty-program-cost': {
    title: 'How much does a loyalty program cost? A worked calculation',
    description: 'Work out the yearly cost of a points program from member sales, point value and the share of points spent. Worked example with figures from Ino Loyalty.',
    h1: 'How to calculate the cost of a loyalty program',
    answer: 'Multiply your yearly sales to members by the value of the points you give per dollar, then by the share of points you expect to be spent. Add campaign points and the platform fee. With $2,000,000 of member sales, a 2% reward and 65% of points spent, the points cost $26,000 a year. Once the program is running, check the estimate against real figures. In Ino Loyalty, Tryino’s loyalty platform, you can see the points your members hold and what they are worth on one screen.',
    sections: [
      {h: 'Start with four numbers', blocks: [
        {p: 'You can take the first one from your sales reports. The next two are your decisions, and the last one is an estimate until the program has run for a while.'},
        {table: {head: ['Number', 'Example'], rows: [
          ['Yearly sales to members', '$2,000,000'],
          ['Points earned', '1 point for every $1'],
          ['Value of a point', '100 points are worth $2'],
          ['Share of points that get spent', '65%'],
        ]}},
        {p: 'Only count sales to people who will join. If you have no program yet, look at how many of your orders come from customers with an account or a phone number on file.'},
      ]},
      {h: 'The calculation', blocks: [
        {ol: [
          'Points given in a year: 2,000,000.',
          'Their value if every point were spent: 2,000,000 × $0.02 = $40,000, which is 2% of member sales.',
          'With 65% spent: $26,000.',
        ]},
        {p: 'The remaining 35% are points that expire or stay in accounts nobody uses. Do not build the budget on a low figure here. A program whose points are rarely spent is cheap, but your customers are not getting much from it either.'},
        {p: 'The $26,000 is the discount you give at the till. If the customer uses it on something they would have bought anyway, that is also what it costs you. If it brings an extra purchase, your cost is closer to what you paid for the goods.'},
      ]},
      {h: 'Costs that are easy to forget', blocks: [
        {ul: [
          'Campaign points. A double points weekend adds as much again for the baskets it covers. Give each campaign a budget.',
          'Welcome and birthday points. A 250 point welcome gift for 10,000 new members is 2.5 million points, or $50,000 at the value above. Giving it after the first purchase keeps this down.',
          'The platform fee, the connection to your shop and tills, and any text messages you send.',
          'The time of the people who prepare campaigns and answer questions about points.',
        ]},
      ]},
      {h: 'How much extra do members need to buy?', blocks: [
        {p: 'Divide the cost by your gross margin. If you keep 45 cents of every dollar before overheads, $26,000 / 0.45 is about $57,800. That is 2.9% more sales to the same members. The platform and campaign costs go into the same calculation.'},
        {p: 'Comparing members with non-members will not tell you whether you got there, because your best customers are the first ones to join. Keep a small group of members out of a campaign, compare what the two groups bought and use that difference.'},
      ]},
      {h: 'Points that have not been spent yet', blocks: [
        {p: 'Points in members’ accounts are a promise you still have to keep. Look at three figures every month: the points members hold, what they are worth, and how many expire in the next 30 and 90 days. Under IFRS 15, points like these usually mean that part of the sale is recorded as income later. Talk to your accountant before you set the value and the expiry date.'},
        {shot: 'economy', alt: 'Points economy screen in Ino Console: points held, liability, points earned and spent, and points about to expire'},
        {p: 'In Ino Loyalty these figures are on the Points economy screen and can be downloaded as a CSV file. The numbers in the picture belong to a demo company.'},
      ]},
    ],
    faq: [
      ['What reward rate should we choose?', 'Work backwards from your margin. Pick a yearly amount you can afford, divide it by member sales and see whether the reward still looks worth having on an average order. If an average order earns ten cents, few customers will notice.'],
      ['Should points expire?', 'An expiry date limits how much you owe and gives members a reason to come back. Twelve months after earning is easy to explain. Tell members before their points run out.'],
      ['Can we change the value of a point later?', 'You can, but lowering it takes away something members have already earned. It is easier to start with a modest rate and use campaigns for more.'],
    ],
  },

  'one-points-balance': {
    title: 'One points balance for stores and online: how to set it up',
    description: 'How to let customers earn points in store and spend them online: one member record, till connections, offline sales and tests. With examples from Ino Loyalty.',
    h1: 'How to use one points balance in stores and online',
    answer: 'Keep the balance in one place and have both the online shop and the tills ask for it there. For this you need a way to recognise the same customer in both, a connection from each system, and a rule for sales made while a till is offline. With Ino Loyalty, Tryino’s loyalty platform, you can connect your shop and tills to the same balance.',
    sections: [
      {h: 'Decide how you will recognise a customer', blocks: [
        {p: 'A mobile phone number works well because people know it by heart and can say it at the till. Verify it with a text message when someone joins, so a wrong digit does not send points to a stranger.'},
        {p: 'Before you start, check your customer list for people who appear twice, for example once from the online shop and once from a store card. Merge them first. Doing it later means merging points as well.'},
      ]},
      {h: 'Choose how the tills connect', blocks: [
        {table: {head: ['', 'Till asks during the sale', 'Till sends a file at night'], rows: [
          ['Earning points', 'Straight away', 'The next day'],
          ['Spending points in store', 'Yes', 'Only with an amount set aside for each member'],
          ['Campaign discounts at the till', 'Yes', 'Only the rules the till can apply itself'],
          ['Work on the till side', 'The till software calls an API', 'A daily sales export, which many systems already have'],
        ]}},
        {p: 'Some retailers begin with the nightly file so members can start collecting, and add spending at the till afterwards. If you do this, tell store staff that yesterday’s points appear this morning. It is the question they will hear most.'},
      ]},
      {h: 'Plan for a lost connection', blocks: [
        {p: 'The till has to keep selling. It stores the sales and sends them when the connection is back, each with the time it really happened. The time matters because a sale made on Sunday should get Sunday’s campaign even if it arrives on Monday.'},
        {p: 'Spending is harder, since two tills could use the same points. In Ino Loyalty you can set aside part of each member’s balance for the stores overnight. An offline till can use that part, and the online shop leaves it alone until the reservation ends.'},
      ]},
      {h: 'Agree on what happens with returns', blocks: [
        {p: 'Customers will bring online orders back to a store. The till needs the original order number, so that the points can be corrected on the same order. Our guide on points and returns shows the calculation.'},
      ]},
      {h: 'Test these cases before you open it to everyone', blocks: [
        {ul: [
          'Buy in store, then check the balance online.',
          'Spend points online, then ask for the balance at the till.',
          'Send the same sale twice. It should be recorded once.',
          'Disconnect a till, make two sales and reconnect it.',
          'Return one item of an online order in a store.',
          'Sell to a customer who is not a member.',
        ]},
        {p: 'Try it in one or two stores for a few weeks. Staff will find the cases you did not think of.'},
      ]},
      {h: 'In Ino Loyalty', blocks: [
        {p: 'Every member has one account in Ino Loyalty. The online shop, the mobile app and the tills read the same balance and add to it. When an order is sent twice, Ino recognises the order number and records it once.'},
        {p: 'An online shop is connected with a definition file. A till can call the Ino API during the sale or send its sales file once a day. You can start with the file and move to the API later without changing the points rules or the member accounts.'},
      ]},
    ],
    faq: [
      ['Do we have to replace our tills?', 'Usually not. A till that can call an API or export its sales as a file can be connected.'],
      ['What do we do with points from an old program?', 'Load them as an opening balance and choose an expiry date for them. Tell members what their old points are worth in the new program before the change.'],
      ['Can customers join in the store?', 'Yes. The cashier can enter the phone number, or the customer can scan a QR code and fill in the form themselves. The second way is quicker when there is a queue.'],
    ],
  },

  'apple-wallet-loyalty-card': {
    date: '2026-12-29',
    title: 'How to make a loyalty card for Apple Wallet · Ino Loyalty',
    description: 'What to put on an Apple Wallet loyalty card, how members add it, how tills read it and how it stays up to date. With example cards from Ino Loyalty.',
    h1: 'How to make a loyalty card for Apple Wallet',
    answer: 'A Wallet card is a signed file that the iPhone opens in its Wallet app. It shows the member’s points, tier and a code for the till, and it can be updated after every purchase. You can have the file, the signing and the updates built by your own developers, or use a loyalty platform that has them ready. In Ino Loyalty, made by Tryino, you design the card on a settings page and members add it to their phone from a button.',
    sections: [
      {h: 'What to put on the card', blocks: [
        {p: 'The member opens the card for two reasons: to show the code at the till, and to see how many points there are. Keep those two easy to find and add only what helps with them.'},
        {phones: ['harbor-pine', 'back'], alt: 'The front of an example loyalty card with points, tier, joining date, expiring points and a QR code, and its back with the member code, invite code, latest reward and contact details'},
        {ul: [
          'Front: points, tier, the code and the member’s name. Points that expire soon are worth the space, because they give the member a reason to come back.',
          'Under the card: a button that leads to ordering or to your offers.',
          'Back: phone number, e-mail, store finder, opening hours and the terms of the program.',
        ]},
        {p: 'The code sits in the middle of the picture. Choose a background that still looks right when its centre is covered, and check that the text is readable on it. The cards here belong to made-up brands.'},
      ]},
      {h: 'Newer and older iPhones', blocks: [
        {p: 'With iOS 27, a card can have a background picture over its whole surface and buttons underneath. Older versions show the same card with a narrower strip picture or a plain colour, and without the buttons. Prepare both looks, since your members will have both kinds of phone.'},
      ]},
      {h: 'How members get the card', blocks: [
        {ul: [
          'In the online shop, from the “Add to Apple Wallet” button in the rewards panel.',
          'In the store, from a link sent by text message to a member who joined at the till.',
        ]},
        {p: 'Offer it when the member has just earned something. A customer who has just heard “you have 120 points” has a reason to save the card.'},
      ]},
      {h: 'Reading the card at the till', blocks: [
        {p: 'Check your scanners first. A scanner that reads QR codes from a phone screen has no trouble. Many older laser scanners read only line barcodes, and some of them cannot read a screen at all. Try one of your own scanners with a phone before you choose the code.'},
        {p: 'Keep the phone number as a second way to find the member. Batteries run out, and some members have an Android phone.'},
      ]},
      {h: 'Keeping it up to date', blocks: [
        {p: 'After a purchase the platform tells Apple that the card has changed, and the iPhone fetches the new version. The member does nothing. You can also let the change appear as a notification, for example “You now have 2,480 points”. Decide which changes deserve one. A message after every coffee gets switched off quickly.'},
      ]},
      {h: 'If you build it yourself', blocks: [
        {p: 'Apple documents the format and it is open to any developer. This is the work involved:'},
        {ol: [
          'An Apple Developer account and a certificate for signing the cards. The certificate has to be renewed before it expires.',
          'Code that creates and signs a card for each member.',
          'A web service that iPhones contact to register and to fetch new versions.',
          'A connection to your points system, so that the card changes when the balance does.',
          'A page where the marketing team can change the look without asking a developer.',
        ]},
      ]},
      {h: 'How it works in Ino Loyalty', blocks: [
        {ol: [
          'Open Settings, then Apple Wallet in Ino Console and switch the card on.',
          'Upload your logo and background picture and choose the colours. The preview shows the iOS 27 card, the card on older iPhones and the back.',
          'Add separate pictures for certain dates or for your tiers, if you want them.',
          'Switch the facts on the front on or off, and choose up to two buttons.',
          'Pick the code your tills can read: QR, PDF417, Aztec or a line barcode.',
          'Save. Cards that members already have are renewed on their phones.',
        ]},
        {shot: 'wallet-switches', alt: 'Apple Wallet settings in Ino Console: switches for the facts on the front, two buttons under the card, the kind of code, and a live preview'},
      ]},
    ],
    faq: [
      ['Do members need our app?', 'No. The Wallet app is already on the iPhone.'],
      ['Do we need an Apple Developer account?', 'Not when Tryino hosts Ino Loyalty for you. The cards are signed with our certificate and carry your name, logo and colours.'],
      ['What about members with an Android phone?', 'The Wallet card is for iPhone. Other members can give their phone number at the till and see their points in your online shop.'],
      ['Can we change the design later?', 'Yes. The cards on members’ phones follow the new design, so nobody has to add the card again.'],
      ['Can the card have a special picture for the holidays or a sale?', 'Yes. You upload the picture and enter its first and last day. When the period ends, the card goes back to the picture it had before. Tiers can have their own pictures too, so a Gold member’s card can look different.'],
    ],
  },

  'points-on-returns': {
    title: 'What happens to loyalty points when an item is returned?',
    description: 'How to take back points after a full or partial return, and what to do if they are already spent. Worked example and the return policies in Ino Loyalty.',
    h1: 'What should happen to points when an item is returned?',
    answer: 'Work out the points again for the items the customer keeps, and take back the difference. If the return breaks the condition of a campaign, decide in advance whether the customer keeps the bonus. Points the customer used to pay for the returned item go back to their account. In Ino Loyalty, Tryino’s loyalty platform, you choose a return policy once and the points are corrected when the return arrives.',
    sections: [
      {h: 'An example with three items', blocks: [
        {p: 'A member buys items for $100, $60 and $40. The program gives 1 point per dollar and there is a double points campaign for baskets over $150. The member earns 400 points, 200 from the program and 200 from the campaign. Then the $60 item comes back.'},
        {p: 'The basket is now $140, below the campaign limit. There are three reasonable ways to deal with the bonus:'},
        {table: {head: ['What you decide', 'Points kept', 'Points taken back'], rows: [
          ['Work out the campaign again', '140', '260'],
          ['Leave the campaign bonus as it is', '340', '60'],
          ['Take back the returned item’s share of the bonus', '280', '120'],
        ]}},
        {p: 'The first is fair to the business and prevents people from adding an item to reach the limit and returning it. The second costs more but is easier to explain at the service desk. Whichever you choose, write it in the program rules.'},
      ]},
      {h: 'If the points have already been spent', blocks: [
        {p: 'Suppose the member used all 400 points the day after the purchase and you need to take back 260. You can let the balance go below zero and stop spending until new purchases bring it back up. Or you can stop at zero and accept the loss.'},
        {p: 'A third option avoids the problem: hold new points until the return period is over. With a 14 day return period the member sees the points as pending for 14 days. This works well for clothing, where returns are common. In a grocery store it would only get in the way.'},
      ]},
      {h: 'If the customer paid with points', blocks: [
        {p: 'Give those points back as points and refund the rest as money. Check their expiry date as well. If they expired while the order was being returned, the member should get some extra time, such as 30 days.'},
        {p: 'Do the same for a voucher when you cancel the order or the item was faulty. If the customer simply changed their mind, many programs do not reissue it.'},
      ]},
      {h: 'In Ino Loyalty', blocks: [
        {p: 'You choose one of three ready policies in the program settings, customer friendly, balanced or strict, and can then change the details. Balanced is the default: it works out the campaign again, allows a negative balance and gives 30 extra days to returned points that have expired. A campaign can have its own rule.'},
        {p: 'Before a return is completed, your shop or till can ask Ino for the result. Staff see the refund and the points before the customer agrees.'},
      ]},
    ],
    faq: [
      ['Should tiers be corrected after a return?', 'If a tier depends on spending or points, the returned amount should not count towards it. Moving someone down immediately over one return will feel harsh, so many programs wait until the next review date.'],
      ['What about a return without a receipt?', 'Ask for the member’s phone number and look for the order in their history. If you cannot find the order, there is nothing to correct and the store’s normal rule for returns without a receipt applies.'],
      ['Do points count as part of the refund?', 'Show them on a separate line. For example: $45 to your card and 500 points to your account.'],
    ],
  },

  'choosing-loyalty-platform': {
    title: 'How to choose a loyalty platform: 12 questions to ask in the demo',
    description: 'Questions to ask when you compare loyalty platforms: points rules, returns, tills, data, price and leaving the vendor. With the answers for Ino Loyalty.',
    h1: 'Questions to ask when you choose a loyalty platform',
    answer: 'Write down three campaigns you really run and one difficult return, and ask each vendor to do them on screen. Then ask how your shop and tills connect, where member data is kept, what the price depends on and how you get your data out if you leave. At the end of this guide you can read how Ino Loyalty, our own platform, answers some of these questions.',
    sections: [
      {h: 'Before the first demo', blocks: [
        {p: 'We make a loyalty platform ourselves, so read this with that in mind. The questions work for any vendor, including us.'},
        {p: 'Decide what the program is for. “We want customers who bought once to buy again within 90 days” leads to a different program from “we want to know who shops in our stores”. Note how many members you expect, how many orders you have in a month and which systems you use.'},
      ]},
      {h: 'Rules and campaigns', blocks: [
        {ol: [
          'Can you build our three campaigns now, while we watch? If the answer is that a consultant will do it, ask what that costs each time.',
          'What happens when two campaigns apply to the same basket? You should be able to say whether they add up or the better one wins.',
          'How do we test a campaign before customers see it?',
          'Who can put a campaign live, and can someone else be required to approve it?',
        ]},
      ]},
      {h: 'Returns, stores and connections', blocks: [
        {ol: [
          'A customer returns one of three items after spending the points. What does the system do?',
          'Does a till keep working when the connection drops, and what happens to those sales?',
          'How is our shop platform connected? Ask to see the documentation, and ask who fixes the connection when the platform changes.',
          'What if we change our e-mail tool next year?',
        ]},
      ]},
      {h: 'Data, price and leaving', blocks: [
        {ol: [
          'Where is member data stored, and can it stay in our own cloud account if our company requires it?',
          'How do you handle a request from a member to see or delete their data?',
          'What makes the price go up? It may be members, orders, stores, modules or messages. Ask for the price at twice your current size.',
          'If we leave, which data do we get and in what format? You need members, balances with expiry dates, and consent records.',
        ]},
      ]},
      {h: 'After the demos', blocks: [
        {p: 'Ask for a test environment and let the people who will use it try to build a campaign on their own. Half an hour of this will tell you more than a second presentation. Speak to a customer of a similar size if the vendor has one. A young vendor may not, and in that case ask for a trial period in the contract.'},
        {p: 'A simple program with one online shop and one points rule does not need a large platform. An app from your shop platform’s store may be enough, and you can move later if you keep your member and points data in order.'},
      ]},
      {h: 'How Ino Loyalty answers some of these', blocks: [
        {ul: [
          'Campaigns: your own team prepares them in five steps, or writes the idea in a sentence and lets Ino AI make the draft.',
          'Testing: you try the campaign on a sample basket before customers see it.',
          'Approval: a campaign goes live after someone with approval rights has approved it.',
          'Returns: you choose one of three policies and can change its details. Points are worked out again for the items the customer keeps.',
          'Connections: shops, tills and marketing tools are connected with a definition file that you can edit yourself.',
          'Member data: it can stay in Tryino’s cloud or in your own Azure account.',
          'Data requests: deletion and information requests are listed on one screen with their legal deadline.',
        ]},
      ]},
    ],
    faq: [
      ['Should we build our own?', 'Earning points is quick to build. Returns, expiry, overlapping campaigns, offline tills and data requests take most of the time, and someone has to maintain them. It makes sense if loyalty is part of what you sell and you have a team for it.'],
      ['How long does it take to start?', 'It depends mostly on the connections and on how quickly you agree on the rules. Ask the vendor for a list of the work they need from you, since that is often what takes longest.'],
      ['How does Ino Loyalty answer these questions?', 'Bring the list to a demo and we will go through it on screen. Where the answer is no, we will say so.'],
    ],
  },

  'ai-loyalty-campaign': {
    title: 'Using AI to plan a loyalty campaign, from customer group to result',
    description: 'A step by step example in Ino Loyalty: find members who stopped buying, write a campaign draft with AI, test it on a basket, approve it and measure the result.',
    h1: 'How to prepare a loyalty campaign with AI',
    answer: 'AI is useful for finding a group of customers, turning your idea into a draft and summarising the result. The member counts and costs should come from your loyalty system, and a person should approve the campaign. The example below follows one campaign through all of these steps in Ino Loyalty.',
    sections: [
      {h: '1. Find the group', blocks: [
        {p: 'In Ino Console you open Segments and choose Discover with Ino AI. You will see a few groups taken from your members’ purchases, with a campaign suggestion for each.'},
        {shot: 'discover', alt: 'Customer groups suggested by Ino AI, including about 860 regular buyers who have not bought in 90 days'},
        {p: 'In our demo company one group is called “Loyal but slipping”: about 860 members who bought at least three times in the last year and have not come back for 90 days. The rule is written on the card, so you can check that it means what you think. Save it as a segment.'},
      ]},
      {h: '2. Write what you want to offer', blocks: [
        {p: 'Start a new campaign and describe it in a sentence. For example: “double points on outerwear at the weekend for Gold members”.'},
        {shot: 'campaign-ai', alt: 'Campaign draft written by Ino AI from one sentence, with category, days, dates and tier filled in'},
        {p: 'The draft comes with the category, days, audience and reward filled in, along with a list of what Ino AI assumed. In the picture it chose to run the campaign for 30 days, because the sentence gave no end date. Check that list, since a date you did not mention is easy to miss.'},
        {p: 'The more you say, the less it has to assume. Mention the group, the products, the reward, the dates and the budget.'},
      ]},
      {h: '3. Try it on a basket', blocks: [
        {p: 'Put a few products in a test basket and see what the member would get. Try one basket just under the limit, one just over it and one with a product that should be left out.'},
        {shot: 'test', alt: 'Test step of a campaign in Ino Console with a sample basket and its result'},
      ]},
      {h: '4. Send it for approval', blocks: [
        {p: 'Before approval, Ino runs 200 recent baskets through the campaign. The approver reads a short summary with the expected monthly cost, how many baskets it applies to and which live campaigns it meets.'},
        {shot: 'approval', alt: 'Approver summary with expected cost, budget warning and conflicts with live campaigns'},
        {p: 'The warnings under the summary come from the system’s own calculation. Ino AI writes the text above them and can make mistakes, so the approver should read both.'},
      ]},
      {h: '5. See what it changed', blocks: [
        {p: 'Set a hold-out group when you create the campaign. Those members do not get the offer. If 12% of the members with the offer came back and 9% of the hold-out group did too, the campaign brought back about 3%. Without the hold-out group you would have counted all 12%.'},
        {p: 'While the campaign is running you can ask Ino AI for a review. In the demo it points out that the budget will run out in about nine days and suggests a higher limit. That suggestion also goes to the approver.'},
      ]},
    ],
    faq: [
      ['Can Ino AI start a campaign by itself?', 'No. It prepares a draft. A person with approval rights starts the campaign.'],
      ['What can go wrong with a draft?', 'The usual problems are a wrong date range, a category that is too wide and a missing limit per member. The basket test and the list of assumptions are there to catch these.'],
      ['How large should the hold-out group be?', 'Ten percent is a common starting point. With a few hundred members the result will move around by chance, so look at larger differences only.'],
    ],
  },

  'connect-online-shop': {
    title: 'Connect an online shop to a loyalty program with one file',
    description: 'A practical example with Ino Loyalty: create the definition file, have an AI assistant fill it in, check it and send the first test orders.',
    h1: 'How to connect an online shop to your loyalty program',
    answer: 'Your shop has to tell the loyalty system about paid orders and returns. In Ino Loyalty you describe those messages in one definition file. You create the file from a skeleton, fill in your shop’s field names, check it with a command and install it in a test environment.',
    sections: [
      {h: 'What you need', blocks: [
        {ul: [
          'A shop platform that has an API and can send a notification (webhook) when an order is paid or returned',
          'Its API documentation and an API key for a test shop',
          'An Ino Loyalty test environment and an API key for it',
          'Someone who is comfortable with a terminal',
        ]},
        {p: 'First look on Ino Hub. If there is an approved definition for your platform, you can install it from Ino Console and skip most of this guide.'},
      ]},
      {h: '1. Create the file', blocks: [
        {code: 'brew install tryinoteam/tap/ino\nino connector definition new ./my-shop --id local_my-shop --kind ecommerce'},
        {p: 'The second command creates a folder with connector.json and a RULES.md file that explains the fields. The skeleton already passes Ino’s checks, so you start from something that works.'},
      ]},
      {h: '2. Fill in your shop’s fields', blocks: [
        {p: 'Each notification from the shop is matched to an operation in Ino. In the example below, a paid order becomes a sale, and the order number is read from the field called order.code.'},
        {code: '"routes": [{\n  "topics": ["orders/paid"],\n  "operation": "transaction.create",\n  "payload": {\n    "order_number": { "from": "order.code" }\n  }\n}]'},
        {p: 'You can do this by hand or give the job to an AI assistant. Open the folder in the assistant you use, add the shop’s API documentation and ask it to complete connector.json following RULES.md. Running ino agent setup beforehand installs Ino’s own instructions for the assistant.'},
        {p: 'Do not put API keys in the file. You enter them during installation.'},
      ]},
      {h: '3. Check it', blocks: [
        {code: 'ino connector package check ./my-shop/connector.json'},
        {p: 'The command lists all the problems at once and shows where each one is in the file. Give the list back to the assistant and repeat until it passes.'},
      ]},
      {h: '4. Install it in the test environment', blocks: [
        {code: 'ino connector package save ./my-shop/connector.json\nino connector package preview local_my-shop 1.0.0 \\\n  --set baseUrl=https://test.my-shop.com --set channel=WEB'},
        {p: 'Preview shows the address the file will connect to, the operations it will write and the events it will send to the shop. Read this list, then run ino connector package install with the code that preview printed. If the list changes, the old code no longer works and you have to look at it again.'},
      ]},
      {h: '5. Send some orders', blocks: [
        {ul: [
          'A normal order from a member. Are the points right?',
          'An order with a discount. Are points given on the amount paid?',
          'The same notification twice. The order should appear once.',
          'An order from someone who is not a member',
          'A return of one item, then a return of the rest',
        ]},
        {p: 'If these work, repeat the installation in the live environment with the live shop’s address and key.'},
      ]},
      {h: 'When a definition file is not enough', blocks: [
        {p: 'Some platforms can only be reached with their own software library, or use a protocol other than HTTP. For these you write a small connector that runs on your server and calls the Ino API. The command line can create a starting project in Node.js, Python or C#.'},
      ]},
    ],
    faq: [
      ['Can we install our own file from Ino Console?', 'Today, files you wrote yourself are installed from the command line. Ino Console installs the approved ones from Ino Hub.'],
      ['What happens when the shop platform changes its API?', 'You edit the file, raise its version number and install the new version in test first. Points rules and member data are not affected.'],
      ['Can the file change our points rules?', 'No. It passes on the basket and the order. Points and discounts are worked out by Ino from the rules in your program.'],
    ],
  },

  'loyalty-from-claude': {
    title: 'Manage a loyalty program from Claude with MCP · Ino Loyalty',
    description: 'Connect Claude to Ino Loyalty through its MCP server, ask about campaigns and members, and prepare drafts. With setup commands and example questions.',
    h1: 'How to manage a loyalty program from Claude',
    answer: 'Ino Loyalty has an MCP server, which is the way assistants such as Claude connect to other software. Once connected, you can ask Claude about campaign results, look up program rules and have it prepare campaign and segment drafts. Starting a campaign still needs approval in Ino Console.',
    sections: [
      {h: 'Set it up', blocks: [
        {p: 'You need the Ino command line and an Ino Loyalty user with the right role. Use a test environment the first time.'},
        {code: 'brew install tryinoteam/tap/ino\nino login --base-url https://api.inoloyalty.com/t/your-company-code\nino agent setup --client claude-desktop --remote'},
        {p: 'The login command opens your browser and you sign in with your own work account, so Claude can reach only what your role allows. The last command adds Ino to Claude’s settings and keeps a backup of the old ones. There is no API key to paste into the chat.'},
      ]},
      {h: 'Things you can ask', blocks: [
        {ul: [
          '“How did the campaigns that ended last month do? Put them in a table.”',
          '“Which tier has grown the most this year?”',
          '“What are our rules for earning and spending points?”',
          '“Make a segment of members who bought coffee twice but not in the last 45 days.”',
          '“Draft a campaign that gives those members 100 points on their next purchase, for three weeks.”',
        ]},
        {p: 'It also helps with technical questions. A developer can ask why a request failed or which event is sent when a voucher is used, and Claude looks it up in the Ino documentation and logs.'},
      ]},
      {h: 'An example', blocks: [
        {p: 'Say you are preparing for a Monday meeting. You ask for last month’s campaigns, and see that one of them was used mostly in two stores. You ask which tiers those members are in. Then you ask for a draft of the same campaign for the other stores, starting next Friday.'},
        {p: 'The draft appears in Ino Console under your name. You open it, try it on a sample basket and send it to your colleague for approval. Nothing reaches your customers until your colleague approves it.'},
      ]},
      {h: 'What it does not do', blocks: [
        {ul: [
          'It does not approve campaigns.',
          'In the live environment it can only write drafts. Other changes are possible in a test environment.',
          'It does not see members’ names and contact details. These are masked.',
          'It works from your loyalty data. It does not know why sales fell in a store that was closed for a week unless you tell it.',
        ]},
        {p: 'Before you use member data with an assistant, check your company’s rules for AI tools and the terms of the plan you have with the assistant’s provider.'},
      ]},
      {h: 'What to check in any loyalty platform with an MCP server', blocks: [
        {p: 'If you are comparing platforms, ask these questions of each one, including ours.'},
        {ul: [
          'Is the MCP server part of the product, or a separate project someone published?',
          'Does the assistant sign in with a person’s own account, or with one key that opens everything?',
          'Can it change something in the live environment, and who approves that?',
          'Are members’ names and contact details hidden from it?',
          'Is there a record of what the assistant did and for whom?',
        ]},
      ]},
      {h: 'Claude or Ino AI?', blocks: [
        {p: 'Ino AI is built into Ino Console and is part of every plan. It suits people who already work on those screens. Claude is handy when you want to combine loyalty data with something else, such as a spreadsheet or a presentation, or when you prefer to work in a chat.'},
      ]},
    ],
    faq: [
      ['Does it work with other assistants?', 'Yes, with those that support MCP. The setup command covers Claude Desktop, Claude Code, Cursor and VS Code.'],
      ['Can we turn it off?', 'Yes. The connection can be closed for an environment, and a person whose role is removed loses access through the assistant as well.'],
      ['Do we need to be developers?', 'Setting it up takes three commands. After that you only write in the chat.'],
    ],
  },

  'loyalty-app-or-platform': {
    title: 'Loyalty app, loyalty platform or your own build: how to decide',
    description: 'Compare a shop system module, a loyalty app, a loyalty platform such as Ino Loyalty and your own software. When each one is enough and when it is time to move.',
    h1: 'Loyalty app, loyalty platform or your own build?',
    answer: 'With one online shop and simple points rules, start with your shop system’s own module or an app. A loyalty platform makes sense when the same customer buys online and in stores, or when you need approval steps, several brands or connections to your own systems. Building your own suits companies that have a software team to look after it for years. Ino Loyalty, made by Tryino, is a platform of this kind, and there is a separate Ino Loyalty app for Shopify stores.',
    sections: [
      {h: 'The four options', blocks: [
        {p: 'We make a loyalty platform and also an app for Shopify stores, so we have an interest in two of the four rows. The table describes types of product in general. A particular product may do more or less than its row says, so check it in a demo.'},
        {table: {head: ['', 'What you get', 'What you do yourself', 'When it is enough'], rows: [
          ['Module in the shop system', 'Basic points or member prices, already in the shop’s own screens', 'Switch it on and set the rate', 'One online shop and one simple rule'],
          ['App from an app store', 'Points, tiers, referrals and ready-made store widgets', 'Install it and choose the rules', 'One shop system, with or without its own till'],
          ['Loyalty platform', 'One member account for shops, stores and mobile app, with campaign rules, roles and an API', 'Connect your systems and agree on the rules', 'Several sales channels, brands or countries'],
          ['Your own build', 'Whatever you write', 'Everything, including the upkeep', 'Loyalty is part of what you sell and you have a team for it'],
        ]}},
      ]},
      {h: 'Questions that decide it', blocks: [
        {ul: [
          'Where do customers buy? If a till in a store and an online shop run on different systems, an app made for only one of them cannot see the whole purchase history.',
          'Who sets up campaigns? In a small team one person does it. In a larger company one person prepares the campaign and another approves it, and the system should support that.',
          'How complicated are your rules? “One point for every dollar” works anywhere. “Double points on two brands, for Gold members, in these twelve stores, without combining with the outlet discount” does not.',
          'What has to know about the points? List your till, ERP, mobile app, call centre and e-mail tool. The longer the list, the more a documented API matters.',
          'Does your company have rules about where member data is kept? If it does, ask about this before anything else, because it can rule options out.',
        ]},
      ]},
      {h: 'What people forget when they build their own', blocks: [
        {p: 'The first version is usually quick: a table of balances and a rule that adds points to an order. Then a customer returns half of an order they paid for partly with points. Points start to expire. Two campaigns apply to the same basket. A store sells offline for an afternoon. Finance asks what the unused points are worth at the end of the year.'},
        {p: 'Each of these can be solved. Add them to the plan before you compare your own build with the price of a product, and include the person who will maintain it in the third year.'},
      ]},
      {h: 'Moving later', blocks: [
        {p: 'Starting small is fine as long as you can take your records with you. Before you choose, check that you can export members, balances with their expiry dates and consent records. Keep the points rules written down somewhere outside the system.'},
        {p: 'It is usually time to move when staff correct points by hand every week, when store and online customers have separate accounts, or when a campaign you want has been waiting for months because the tool cannot do it.'},
      ]},
      {h: 'Where Ino Loyalty fits', blocks: [
        {p: 'Ino Loyalty is a loyalty platform. It suits companies that sell through more than one channel. If you only sell on Shopify, the separate Ino Loyalty app for Shopify is a better place to start. If a module in your current shop system already covers what you need, you do not need us yet.'},
      ]},
    ],
    faq: [
      ['Is an app cheaper than a platform?', 'Its monthly fee is usually lower. Add the hours your team spends on work the app does not cover, and on keeping store and online points in step, before you compare.'],
      ['Can we start with an app and move to a platform?', 'Yes, if you can export members, balances, expiry dates and consents. Test the export before you have a hundred thousand members.'],
      ['What is the difference between a loyalty platform and a loyalty framework?', 'People use both words loosely. We call Ino Loyalty a platform because teams run their program on it, and use framework for the part developers build on: the API, the events and the definition files that connect other systems.'],
    ],
  },

  'loyalty-in-your-own-cloud': {
    title: 'Loyalty platform in your own Azure or in the vendor’s cloud?',
    description: 'Shared cloud, dedicated installation or your own cloud account: where member data is kept and who does updates. Ino Loyalty offers all three.',
    h1: 'Should a loyalty platform run in your own cloud account?',
    answer: 'For most companies the vendor’s cloud is simpler, because servers, updates and backups are the vendor’s job. Choose your own cloud account if company policy, a contract or a regulator requires member data to stay there. In that case you pay for the servers and need someone in IT who looks after the account. Ino Loyalty can be installed in your own Azure account, and this option is called Ino Private.',
    sections: [
      {h: 'Three setups', blocks: [
        {table: {head: ['', 'Shared cloud', 'Dedicated installation', 'Your own cloud account'], rows: [
          ['Who else uses it', 'Other customers of the vendor, with data kept apart', 'Only you', 'Only you'],
          ['Whose account it is in', 'The vendor’s', 'The vendor’s', 'Yours'],
          ['Who pays for the servers', 'Included in the price as a rule', 'Included or listed separately', 'You, on your own cloud bill'],
          ['Who can open the database', 'The vendor’s operations team', 'The vendor’s operations team', 'Your team, and those you give access to'],
          ['How fast you can start', 'Fastest', 'After the installation is ready', 'After your IT and security teams have approved it'],
        ]}},
        {p: 'We offer all three for Ino Loyalty, as Ino Cloud, Ino Dedicated and Ino Private. The table is a general description. Other vendors may divide the work differently.'},
      ]},
      {h: 'Good reasons to use your own account', blocks: [
        {ul: [
          'A policy or contract says customer data may not leave your environment.',
          'Your security team wants to use its own keys, network rules and logs.',
          'You already run most of your systems in Azure and have people who manage it.',
          'You want to query the loyalty data next to your other data without copying it out.',
        ]},
        {p: '“It feels safer” is a weaker reason. An account nobody watches is not safer than a service with a team behind it.'},
      ]},
      {h: 'What it asks from you', blocks: [
        {ul: [
          'A cloud subscription and a budget for it. The bill grows with traffic, so ask the vendor for an estimate at your order volume.',
          'Someone who receives the alerts and knows whom to call',
          'A decision about updates: who starts them, when, and in which environment they are tried first',
          'Backups that you have restored at least once as a test',
        ]},
      ]},
      {h: 'Questions for the vendor', blocks: [
        {ol: [
          'Which information leaves our account and comes to you? Ask for a written list.',
          'Do we have to open a connection from the internet into our network?',
          'If the product has AI features, where does the language model run?',
          'How do we get a new version, and can we wait a month before installing it?',
          'If we end the contract, does the system stop, and can we still read our data?',
        ]},
      ]},
      {h: 'How Ino Private answers the first three', blocks: [
        {p: 'With Ino Private the installation is in your Azure account. Members, points, orders, campaigns and API keys stay there. Tryino receives the licence and version, whether the system is running, the list of environments, and the names, e-mail addresses and roles of your administrators.'},
        {p: 'The installation opens one outgoing secure connection, so you do not allow any incoming one. Ino AI uses a language model in your own Azure account.'},
      ]},
    ],
    faq: [
      ['Is a shared cloud safe for member data?', 'It can be. Ask whether each customer has a separate database, who on the vendor’s side can open it, how access is recorded and when the last security test was done. In Ino Cloud every company has its own database.'],
      ['Does data protection law require our own cloud account?', 'Laws such as GDPR and KVKK set conditions for how personal data is processed and transferred, and they apply to every setup. Whether your case needs a particular location is a question for your lawyer.'],
      ['Can we run it in our own data centre?', 'Ino Loyalty is installed on Azure today. If you need something else, write to us and we will tell you what is possible.'],
    ],
  },

  'connecting-loyalty-to-your-systems': {
    title: 'Loyalty integrations: ready-made connector, custom project or file?',
    description: 'Three ways to connect a loyalty platform to your shop, till and ERP, compared by time and upkeep. Includes how definition files work in Ino Loyalty.',
    h1: 'Three ways to connect a loyalty platform to your systems',
    answer: 'You can use a ready-made connector, have a developer write an integration, or describe the connection in a definition file that the loyalty platform runs. A ready-made connector is quickest if it covers the fields you use. Custom code can do anything but has to be maintained. A definition file sits between the two and needs the other system to have an API. In Ino Loyalty, Tryino’s loyalty platform, you connect systems with definition files.',
    sections: [
      {h: 'Side by side', blocks: [
        {table: {head: ['', 'Ready-made connector', 'Custom integration', 'Definition file'], rows: [
          ['What it is', 'A finished connection to one named product', 'Program code written for you', 'A text file that says which field and event means what'],
          ['Who makes it', 'The vendor or a partner', 'Your developers or an agency', 'Your team, a partner or an AI assistant working from the API documentation'],
          ['Where it runs', 'Usually at the vendor', 'On a server you look after', 'Inside the loyalty platform'],
          ['When a field changes', 'You wait for the vendor', 'A developer changes the code and releases it', 'You edit the file and install the new version'],
          ['Where it falls short', 'Fields and flows the maker did not think of', 'The person who wrote it leaves', 'Systems without an API, or with a protocol of their own'],
        ]}},
        {p: 'Ino Loyalty is built around definition files, so read this with that in mind. We also use the other two: Ino Hub has approved definitions you can install as they are, and some systems need a small connector written in code.'},
      ]},
      {h: 'Why a long list of integrations tells you little', blocks: [
        {p: 'Product pages often show a wall of logos. Your shop system may be among them and the connection may still not send returns, or it may leave out the brand field your campaigns depend on. Ask to see the list of fields and events, and look for the ones you need.'},
        {p: 'The opposite is also true. If your system is not on the list but has a documented API, connecting it may take less work than you expect.'},
      ]},
      {h: 'What has to go through the connection', blocks: [
        {ul: [
          'Paid orders with their lines, the amount actually paid and the store or site',
          'Full and partial returns, with the number of the original order',
          'The customer’s identity, in a form that is the same in every channel',
          'Points spent, before the payment is taken',
          'Changes in points and tiers, for the e-mail tool and the app',
        ]},
        {p: 'The fourth item is different from the rest. The others can arrive a few seconds late. Spending points has to be answered while the customer is waiting, so test it on its own.'},
      ]},
      {h: 'Before you sign', blocks: [
        {ol: [
          'Send one real order and one partial return through the connection in a test environment.',
          'Send the same order twice and check that the points are given once.',
          'Switch the connection off for ten minutes, then look at what happened to the orders in between.',
          'Ask who is told when the connection stops working, and how.',
          'Write down who will change it next year: you, the vendor or an agency.',
        ]},
      ]},
      {h: 'Can an AI assistant write the connection?', blocks: [
        {p: 'It can do much of the work for a definition file, because the file has a fixed format that can be checked. You give the assistant the API documentation and the rules of the format, run the check and give the errors back to it. A person should still read which addresses the file connects to and what it writes, and try it with test orders. Our guide on connecting an online shop goes through this step by step.'},
      ]},
      {h: 'How connections work in Ino Loyalty', blocks: [
        {p: 'You choose an approved definition on Ino Hub, change one to suit your fields, or have a new one written from the API documentation. If your shop system is not on any list, you can write its definition yourself and install it in your own environment.'},
        {p: 'Before the installation you can see which address the file connects to and what it will write. The file contains no program code, and the points are always worked out by Ino Loyalty.'},
      ]},
    ],
    faq: [
      ['How long does a connection take?', 'It depends on the documentation, the test access and how quickly the owner of the other system answers. Ask for a date for the first test order. That date tells you more than an estimate for the whole project.'],
      ['Our till software is old and has no API. What can we do?', 'If it can export the day’s sales as a file, the points can be added from that file every day. Customers will not be able to spend points at the till in real time with this method.'],
      ['Is no-code the same as a definition file?', 'They overlap. A no-code tool has you draw the flow on its screens. A definition file is text, so you can compare two versions, keep it with your other files and have an assistant edit it.'],
    ],
  },
};
