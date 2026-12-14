import type { StructuredQuestionStem } from "./editorial-content";

// Authoring source for the English CP001–003 export. Keep the legacy explanation builders.
export const AUTHORED_ENGLISH_STEMS: Readonly<Record<string, StructuredQuestionStem>> = {
  "PNL-QL-001": {
    "contextFamily": "appliance resale – mixer grinder",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A shopkeeper buys a mixer grinder for ₹{costPrice} and sells it for ₹{sellingPrice}."
      }
    ],
    "prompt": "What is his profit?"
  },
  "PNL-QL-002": {
    "contextFamily": "furniture resale – study table",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A shopkeeper buys a study table for ₹{costPrice} and sells it for ₹{sellingPrice}."
      }
    ],
    "prompt": "What is his loss?"
  },
  "PNL-QL-003": {
    "contextFamily": "wheels resale – bicycle",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A shopkeeper buys a bicycle for ₹{costPrice} and sells it for ₹{sellingPrice}."
      }
    ],
    "prompt": "Find the profit percentage."
  },
  "PNL-QL-004": {
    "contextFamily": "machine resale – water pump",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A shopkeeper buys a water pump for ₹{costPrice} and sells it for ₹{sellingPrice}."
      }
    ],
    "prompt": "Find the loss percentage."
  },
  "PNL-QL-005": {
    "contextFamily": "appliance resale – mixer grinder (2)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A shopkeeper buys a mixer grinder for ₹{costPrice}."
      }
    ],
    "prompt": "At what price should he sell it to earn a profit of {profitPercent}%?"
  },
  "PNL-QL-006": {
    "contextFamily": "machine resale – water pump (2)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A shopkeeper buys a water pump for ₹{costPrice}."
      }
    ],
    "prompt": "At what price should he sell it to accept a loss of {lossPercent}%?"
  },
  "PNL-QL-007": {
    "contextFamily": "electronics resale – smartphone",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A shopkeeper sells a smartphone for ₹{sellingPrice} at a profit of {profitPercent}%."
      }
    ],
    "prompt": "Find the cost price."
  },
  "PNL-QL-008": {
    "contextFamily": "furniture resale – study table (2)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A shopkeeper sells a study table for ₹{sellingPrice} at a loss of {lossPercent}%."
      }
    ],
    "prompt": "Find the cost price."
  },
  "PNL-QL-009": {
    "contextFamily": "generic resale – article",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A shopkeeper makes a profit of ₹{profitAmount} on an article, which is {profitPercent}% of its cost price."
      }
    ],
    "prompt": "Find the cost price."
  },
  "PNL-QL-010": {
    "contextFamily": "machine resale – water pump (3)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A shopkeeper makes a loss of ₹{lossAmount} on a water pump, which is {lossPercent}% of its cost price."
      }
    ],
    "prompt": "Find the cost price."
  },
  "PNL-QL-011": {
    "contextFamily": "sports resale – cricket kit",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A cricket kit costing ₹{costPrice} is sold at a profit of ₹{profitAmount}."
      }
    ],
    "prompt": "Find the profit percentage."
  },
  "PNL-QL-012": {
    "contextFamily": "appliance resale – mixer grinder (3)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A mixer grinder costing ₹{costPrice} is sold at a loss of ₹{lossAmount}."
      }
    ],
    "prompt": "Find the loss percentage."
  },
  "PNL-QL-013": {
    "contextFamily": "electronics resale – smartphone (2)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "The cost price and selling price of a smartphone are in the ratio {costPart} : {sellingPart}."
      }
    ],
    "prompt": "Find the profit or loss percentage."
  },
  "PNL-QL-014": {
    "contextFamily": "generic resale – article (2)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A shopkeeper sells an article at a profit of {profitPercent}%."
      }
    ],
    "prompt": "Find the ratio of its cost price to its selling price."
  },
  "PNL-QL-015": {
    "contextFamily": "apparel resale – woollen jacket",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A woollen jacket is sold at a loss of {lossPercent}%."
      }
    ],
    "prompt": "Find the ratio of its cost price to its selling price."
  },
  "PNL-QL-016": {
    "contextFamily": "generic resale – article (3)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "On selling an article, a dealer's profit is {marginPercent}% of the selling price."
      }
    ],
    "prompt": "Find the profit percentage on the cost price."
  },
  "PNL-QL-017": {
    "contextFamily": "generic resale – article (4)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A shopkeeper earns a profit of {profitPercent}% on the cost price of an article."
      }
    ],
    "prompt": "What percentage of the selling price is his profit?"
  },
  "PNL-QL-018": {
    "contextFamily": "electronics resale – smartphone (3)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A smartphone costs a shopkeeper ₹{costPrice}."
      }
    ],
    "prompt": "He sells it at a profit of {profitPercent}%. Find the profit in rupees."
  },
  "PNL-QL-019": {
    "contextFamily": "appliance resale – mixer grinder (4)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A mixer grinder costs a shopkeeper ₹{costPrice}."
      }
    ],
    "prompt": "He sells it at a loss of {lossPercent}%. Find the loss in rupees."
  },
  "PNL-QL-020": {
    "contextFamily": "furniture resale – study table (3)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A study table costs a dealer ₹{costPrice}."
      }
    ],
    "prompt": "At what price should he sell it to make a profit of ₹{profitAmount}?"
  },
  "PNL-QL-021": {
    "contextFamily": "machine resale – water pump (4)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A water pump costs a dealer ₹{costPrice}."
      }
    ],
    "prompt": "At what price should he sell it to bear a loss of ₹{lossAmount}?"
  },
  "PNL-QL-022": {
    "contextFamily": "gift resale – wrist watch",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A shopkeeper sells a wrist watch for ₹{sellingPrice} and gains ₹{profitAmount}."
      }
    ],
    "prompt": "What did the item cost him?"
  },
  "PNL-QL-023": {
    "contextFamily": "furniture resale – study table (4)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A shopkeeper sells a study table for ₹{sellingPrice} and loses ₹{lossAmount}."
      }
    ],
    "prompt": "What did the item cost him?"
  },
  "PNL-QL-024": {
    "contextFamily": "generic resale – article (5)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A shopkeeper's profit on an article is {fractionNumerator}/{fractionDenominator} of its cost price."
      }
    ],
    "prompt": "Find the profit percentage."
  },
  "PNL-QL-025": {
    "contextFamily": "generic resale – article (6)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A shopkeeper's loss on an article is {fractionNumerator}/{fractionDenominator} of its cost price."
      }
    ],
    "prompt": "Find the loss percentage."
  },
  "PNL-QL-026": {
    "contextFamily": "generic resale – article (7)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A shopkeeper's profit on an article is {fractionNumerator}/{fractionDenominator} of its selling price."
      }
    ],
    "prompt": "Find the profit percentage on cost price."
  },
  "PNL-QL-027": {
    "contextFamily": "generic resale – article (8)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A shopkeeper's loss on an article is {fractionNumerator}/{fractionDenominator} of its selling price."
      }
    ],
    "prompt": "Find the loss percentage on cost price."
  },
  "PNL-QL-028": {
    "contextFamily": "generic resale – article (9)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A shopkeeper sells an article at a profit of {profitPercent}% on its cost price."
      }
    ],
    "prompt": "What fraction of the selling price is the profit?"
  },
  "PNL-QL-029": {
    "contextFamily": "generic resale – article (10)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A shopkeeper sells an article at a loss of {lossPercent}% on its cost price."
      }
    ],
    "prompt": "What fraction of the selling price is the loss?"
  },
  "PNL-QL-030": {
    "contextFamily": "appliance resale – mixer grinder (5)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A mixer grinder costing ₹{costPrice} can be sold at a profit of {firstRatePercent}% or {secondRatePercent}%."
      }
    ],
    "prompt": "Find the difference between the two selling prices."
  },
  "PNL-QL-031": {
    "contextFamily": "machine resale – water pump (5)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A water pump costing ₹{costPrice} fetches a {profitPercent}% profit at one selling price and a {lossPercent}% loss at another."
      }
    ],
    "prompt": "Find the difference between the two selling prices."
  },
  "PNL-QL-032": {
    "contextFamily": "generic resale – article (11)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "The selling prices of an article at {firstRatePercent}% profit and at {secondRatePercent}% profit differ by ₹{sellingPriceDifference}."
      }
    ],
    "prompt": "Find the cost price."
  },
  "PNL-QL-033": {
    "contextFamily": "wheels resale – bicycle (2)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A bicycle is sold for ₹{firstSellingPrice} at a profit of {firstRatePercent}%."
      }
    ],
    "prompt": "If it is sold for ₹{secondSellingPrice} instead, find the profit or loss percentage."
  },
  "PNL-QL-034": {
    "contextFamily": "furniture resale – study table (5)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A study table is sold for ₹{firstSellingPrice} at a loss of {firstRatePercent}%."
      }
    ],
    "prompt": "If it is sold for ₹{secondSellingPrice} instead, find the profit or loss percentage."
  },
  "PNL-QL-035": {
    "contextFamily": "generic resale – article (12)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A shopkeeper buys an article for ₹{costPrice} and sells it for ₹{sellingPrice}."
      }
    ],
    "prompt": "Find the profit or loss percentage."
  },
  "PNL-QL-036": {
    "contextFamily": "machine resale – water pump (6)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "The selling prices of a water pump at {firstRatePercent}% profit and at {secondRatePercent}% loss differ by ₹{sellingPriceDifference}."
      },
      {
        "type": "equation",
        "latex": "S_1=C\\left(1+\\frac{{firstRatePercent}}{100}\\right),\\qquad S_2=C\\left(1-\\frac{{secondRatePercent}}{100}\\right)"
      }
    ],
    "prompt": "Find the cost price."
  },
  "PNL-QL-037": {
    "contextFamily": "apparel offer – blazer",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A blazer has a marked price of ₹{markedPrice}. A shopkeeper sells it after allowing a discount of {discountPercent}%."
      }
    ],
    "prompt": "What is the selling price?"
  },
  "PNL-QL-038": {
    "contextFamily": "accessory offer – backpack",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A backpack marked at ₹{markedPrice} is sold for ₹{sellingPrice}."
      }
    ],
    "prompt": "What is the rate of discount?"
  },
  "PNL-QL-039": {
    "contextFamily": "furniture offer – study table",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A study table is sold for ₹{sellingPrice} after a discount of {discountPercent}% on its marked price."
      }
    ],
    "prompt": "Find the marked price."
  },
  "PNL-QL-040": {
    "contextFamily": "appliance offer – mixer grinder",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A mixer grinder marked at ₹{markedPrice} is offered at successive discounts of {firstDiscountPercent}% and {secondDiscountPercent}%."
      }
    ],
    "prompt": "Find the final selling price."
  },
  "PNL-QL-041": {
    "contextFamily": "generic offer – article",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A shop announces two successive discounts of {firstDiscountPercent}% and {secondDiscountPercent}%."
      }
    ],
    "prompt": "What single discount is equivalent to both?"
  },
  "PNL-QL-042": {
    "contextFamily": "books offer – set of reference books",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A set of reference books is marked at ₹{markedPrice} and sold at a discount of {discountPercent}%."
      }
    ],
    "prompt": "How many rupees of discount does the customer get?"
  },
  "PNL-QL-043": {
    "contextFamily": "appliance offer – mixer grinder (2)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A discount of ₹{discountAmount} is allowed on a mixer grinder marked at ₹{markedPrice}."
      }
    ],
    "prompt": "What is the rate of discount?"
  },
  "PNL-QL-044": {
    "contextFamily": "accessory offer – backpack (2)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A backpack has a marked price of ₹{markedPrice}. The shopkeeper allows a discount of ₹{discountAmount}."
      }
    ],
    "prompt": "What is the selling price?"
  },
  "PNL-QL-045": {
    "contextFamily": "generic offer – article (2)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "Two successive discounts together are equal to a single discount of {equivalentDiscountPercent}%. The first discount is {knownDiscountPercent}%."
      }
    ],
    "prompt": "Find the second discount."
  },
  "PNL-QL-046": {
    "contextFamily": "electronics offer – smartphone",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A smartphone is marked at ₹{markedPrice}. One shop offers {singleDiscountPercent}% discount, and another offers successive discounts of {firstDiscountPercent}% and {secondDiscountPercent}%."
      }
    ],
    "prompt": "Which offer is better, and by how much?"
  },
  "PNL-QL-047": {
    "contextFamily": "travel offer – travel suitcase",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A shopkeeper buys a travel suitcase for ₹{costPrice}, marks it {markupPercent}% above cost price and then allows a discount of {discountPercent}%."
      }
    ],
    "prompt": "Find his profit or loss percentage."
  },
  "PNL-QL-048": {
    "contextFamily": "accessory offer – backpack (3)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A shopkeeper buys a backpack for ₹{costPrice}, marks it {markupPercent}% above cost and sells it after a {discountPercent}% discount."
      }
    ],
    "prompt": "Find his profit or loss in rupees."
  },
  "PNL-QL-049": {
    "contextFamily": "cooler offer – air cooler",
    "blocks": [
      {
        "type": "paragraph",
        "content": "An air cooler costs a dealer ₹{costPrice} and is marked at ₹{markedPrice}."
      }
    ],
    "prompt": "What discount should he allow to earn {targetRatePercent}% {targetDirection}?"
  },
  "PNL-QL-050": {
    "contextFamily": "generic offer – article (3)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A wholesaler buys a carton of shirts for ₹{costPrice}. After allowing a discount of {discountPercent}%, he wants an overall {targetRatePercent}% {targetDirection}."
      }
    ],
    "prompt": "By what percentage above cost should he mark the carton?"
  },
  "PNL-QL-051": {
    "contextFamily": "apparel offer – blazer (2)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A shop offers “Buy {paidUnits}, get {freeUnits} free” on identical shirts."
      }
    ],
    "prompt": "What is the equivalent discount percentage?"
  },
  "PNL-QL-052": {
    "contextFamily": "apparel offer – blazer (3)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "Each shirt is marked at ₹{unitMarkedPrice}. A store offers “Buy {paidUnits}, get {freeUnits} free”."
      }
    ],
    "prompt": "What is the effective price per shirt?"
  },
  "PNL-QL-053": {
    "contextFamily": "appliance offer – mixer grinder (3)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A customer pays ₹{billedPrice} for a mixer grinder and later receives ₹{cashbackAmount} cashback."
      }
    ],
    "prompt": "What is the effective cost of the purchase?"
  },
  "PNL-QL-054": {
    "contextFamily": "electronics offer – smartphone (2)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A customer pays ₹{billedPrice} for a smartphone and gets {cashbackPercent}% of the bill amount back as cashback."
      }
    ],
    "prompt": "What is the effective cost?"
  },
  "PNL-QL-055": {
    "contextFamily": "furniture offer – study table (2)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A study table marked at ₹{markedPrice} is sold at {discountPercent}% discount, and the customer also uses a coupon of ₹{couponAmount} on the discounted price."
      }
    ],
    "prompt": "What is the effective price?"
  },
  "PNL-QL-056": {
    "contextFamily": "travel offer – travel suitcase (2)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A travel suitcase is marked at ₹{markedPrice}. Shop A offers {discountPercent}% discount, while Shop B offers ₹{cashbackAmount} cashback on the marked price."
      }
    ],
    "prompt": "Which offer gives the lower effective cost, and by how much?"
  },
  "PNL-QL-057": {
    "contextFamily": "apparel offer – blazer (4)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A blazer marked at ₹{markedPrice} is sold with three successive discounts of {firstDiscountPercent}%, {secondDiscountPercent}% and {thirdDiscountPercent}%."
      }
    ],
    "prompt": "What is the final selling price?"
  },
  "PNL-QL-058": {
    "contextFamily": "electronics offer – smartphone (3)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A store gives a ₹{couponAmount} coupon on bills of at least ₹{minimumSpend}."
      }
    ],
    "prompt": "For a bill of ₹{billedPrice}, does the coupon apply, and what is the amount finally paid?"
  },
  "PNL-QL-059": {
    "contextFamily": "accessory offer – backpack (4)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A backpack marked at ₹{markedPrice} gets a {discountPercent}% discount, and then a {couponPercent}% coupon is applied on the discounted price."
      }
    ],
    "prompt": "What is the effective price?"
  },
  "PNL-QL-060": {
    "contextFamily": "electronics offer – smartphone (4)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A payment of ₹{billedPrice} for a smartphone earns {cashbackPercent}% cashback, subject to a maximum of ₹{cashbackCap}."
      }
    ],
    "prompt": "How much cashback is received, and what is the effective cost?"
  },
  "PNL-QL-061": {
    "contextFamily": "electronics offer – smartphone (5)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A smartphone marked at ₹{markedPrice} is sold at {discountPercent}% discount. The buyer then gets {cashbackPercent}% cashback on the marked price, up to a maximum of ₹{cashbackCap}."
      }
    ],
    "prompt": "Find the billed price, the cashback and the effective cost."
  },
  "PNL-QL-062": {
    "contextFamily": "generic offer – article (4)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A shop reduces the marked price of an article by {fractionNumerator}/{fractionDenominator} of that price."
      }
    ],
    "prompt": "What is the discount percentage?"
  },
  "PNL-QL-063": {
    "contextFamily": "generic offer – article (5)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "The ratio of the price paid to the marked price of an article is {paidPart}:{markedPart}."
      }
    ],
    "prompt": "What percentage discount was allowed?"
  },
  "PNL-QL-064": {
    "contextFamily": "appliance offer – mixer grinder (4)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "For a bill of ₹{billedPrice} on a mixer grinder, Shop A gives {discountPercent}% discount and Shop B gives a ₹{couponAmount} coupon valid on bills of ₹{minimumSpend} or more."
      }
    ],
    "prompt": "Which eligible offer is better, and by how much?"
  },
  "PNL-QL-065": {
    "contextFamily": "appliance offer – mixer grinder (5)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A mixer grinder has a marked price of ₹{markedPrice}. Three shops offer it on the successive discounts given below."
      },
      {
        "type": "table",
        "caption": "Offers",
        "columns": [
          "Offer",
          "First discount",
          "Second discount"
        ],
        "rowSource": "offerTable"
      }
    ],
    "prompt": "What is the selling price under offer {selectedOffer}?"
  },
  "PNL-QL-066": {
    "contextFamily": "travel offer – travel suitcase (3)",
    "blocks": [
      {
        "type": "caselet",
        "title": "Suitcase sale",
        "paragraphSource": "caseletData"
      },
      {
        "type": "paragraph",
        "content": "A retailer buys a travel suitcase for ₹{costPrice}. He fixes the marked price {markupPercent}% above cost, and the advertised discount of {discountPercent}% is taken on the marked price."
      }
    ],
    "prompt": "Find his profit or loss percentage."
  },
  "PNL-QL-067": {
    "contextFamily": "generic offer – article (6)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A store announces successive discounts of {firstDiscountPercent}% and {secondDiscountPercent}% on its goods."
      },
      {
        "type": "statements",
        "lead": "Read these two statements:",
        "statements": [
          "The equivalent single discount is the sum of the two discount rates.",
          "The second discount is calculated on the price left after the first discount."
        ]
      }
    ],
    "prompt": "Which statement about the equivalent discount is correct?"
  },
  "PNL-QL-068": {
    "contextFamily": "generic offer – article (7)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "The marked price and the selling price of an article are in the ratio shown below, where x is a positive number of rupees."
      },
      {
        "type": "equation",
        "latex": "M={markedPriceExpression},\\qquad S={sellingPriceExpression}"
      }
    ],
    "prompt": "Find the discount percentage."
  },
  "PNL-QL-069": {
    "contextFamily": "furniture offer – study table (3)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A study table is marked at ₹{markedPrice}. A discount of {discountPercent}% and a flat coupon of ₹{couponAmount} are available."
      }
    ],
    "prompt": "Compare discount-then-coupon with coupon-then-discount, and find the better order and the price difference."
  },
  "PNL-QL-070": {
    "contextFamily": "cooler offer – air cooler (2)",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A dealer wants to know the discount at which he can sell an air cooler to reach his target profit or loss."
      },
      {
        "type": "data_sufficiency",
        "question": "Can the required discount be found uniquely?",
        "statements": [
          "{statementOne}",
          "{statementTwo}"
        ],
        "answerScheme": "STANDARD_TWO_STATEMENT"
      }
    ],
    "prompt": "Choose whether either statement alone or both together are sufficient."
  },
  "PNL-QL-071": {
    "contextFamily": "grain-lot inventory",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A stationery wholesaler buys two lots of notebook packs and sells each lot at its own rate, as shown below."
      },
      {
        "type": "table",
        "caption": "Purchase and sale of each lot",
        "columns": [
          "Lot",
          "Quantity and cost price",
          "Sale details"
        ],
        "rowSource": "lots"
      }
    ],
    "prompt": "What is his overall profit or loss percentage?"
  },
  "PNL-QL-072": {
    "contextFamily": "fruit-crate equal-price sale",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A fruit merchant sells two crates of fruit for the same price of ₹{commonSellingPrice} each. The first crate gives {firstRatePercent}% {firstDirection} and the second gives {secondRatePercent}% {secondDirection}."
      }
    ],
    "prompt": "Find his overall profit or loss percentage."
  },
  "PNL-QL-073": {
    "contextFamily": "identical-machine equal-cost sale",
    "blocks": [
      {
        "type": "paragraph",
        "content": "An equipment dealer buys two small machines at ₹{commonCostPrice} each. The first machine gives {firstRatePercent}% {firstDirection} and the second gives {secondRatePercent}% {secondDirection}."
      }
    ],
    "prompt": "Find his overall profit or loss percentage."
  },
  "PNL-QL-074": {
    "contextFamily": "seasonal-apparel partial inventory",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A retailer buys {totalQuantity} identical units at ₹{unitCostPrice} each and sells part of the stock as shown below."
      },
      {
        "type": "table",
        "caption": "Units sold so far",
        "columns": [
          "Group",
          "Quantity and cost price",
          "Sale details"
        ],
        "rowSource": "soldGroups"
      },
      {
        "type": "paragraph",
        "content": "The remaining {unsoldQuantity} units are cleared at ₹{unsoldRecoveryPerUnit} each."
      }
    ],
    "prompt": "Find his overall profit or loss percentage on the whole stock."
  },
  "PNL-QL-075": {
    "contextFamily": "damaged-ceramic stock recovery",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A homeware seller buys {totalQuantity} ceramic sets at ₹{unitCostPrice} each. {damagedQuantity} sets get damaged and can be sold for only ₹{damagedRecoveryPerUnit} each."
      },
      {
        "type": "paragraph",
        "content": "He wants an overall {targetRatePercent}% {targetDirection} on the whole purchase."
      }
    ],
    "prompt": "At what price should he sell each good set?"
  },
  "PNL-QL-076": {
    "contextFamily": "promotional free-unit inventory",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A wholesaler pays for {paidQuantity} units at ₹{unitCostPrice} each and receives {freeQuantity} more units free under a trade offer."
      },
      {
        "type": "paragraph",
        "content": "All the units are sold at ₹{unitSellingPrice} each."
      }
    ],
    "prompt": "Find his overall profit or loss percentage."
  },
  "PNL-QL-077": {
    "contextFamily": "book-lot weighted sale",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A book distributor sells his stock in two groups, as shown below."
      },
      {
        "type": "table",
        "caption": "Stock sold in two groups",
        "columns": [
          "Group",
          "Quantity and cost price",
          "Sale details"
        ],
        "rowSource": "groups"
      }
    ],
    "prompt": "Find his overall profit or loss percentage."
  },
  "PNL-QL-078": {
    "contextFamily": "dairy-stock target rate",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A dairy dealer has already sold part of his stock, as shown below."
      },
      {
        "type": "table",
        "caption": "Part of the stock already sold",
        "columns": [
          "Group",
          "Quantity and cost price",
          "Sale details"
        ],
        "rowSource": "knownGroups"
      },
      {
        "type": "paragraph",
        "content": "The remaining {unknownQuantity} units cost ₹{unknownUnitCostPrice} each and are to be sold at a certain percentage of {unknownDirection}."
      }
    ],
    "prompt": "At what percentage {unknownDirection} must the remaining units be sold to get an overall {targetRatePercent}% {targetDirection} on the whole stock?"
  },
  "PNL-QL-079": {
    "contextFamily": "spare-parts target quantity",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A spare-parts dealer has already sold part of his stock, as shown below."
      },
      {
        "type": "table",
        "caption": "Stock already sold",
        "columns": [
          "Group",
          "Quantity and cost price",
          "Sale details"
        ],
        "rowSource": "fixedGroups"
      },
      {
        "type": "paragraph",
        "content": "He also buys more units at ₹{unknownUnitCostPrice} each and sells them at {unknownRatePercent}% {unknownDirection}."
      }
    ],
    "prompt": "How many more units must he buy and sell to get an overall {targetRatePercent}% {targetDirection}?"
  },
  "PNL-QL-080": {
    "contextFamily": "unsold-notebook pricing",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A stationer buys {totalQuantity} units of an item at ₹{unitCostPrice} each. He has already sold part of the stock, as shown below."
      },
      {
        "type": "table",
        "caption": "Stock sold so far",
        "columns": [
          "Group",
          "Quantity and cost price",
          "Sale details"
        ],
        "rowSource": "soldGroups"
      }
    ],
    "prompt": "At what price per unit should he sell the remaining stock to get an overall {targetRatePercent}% {targetDirection}?"
  },
  "PNL-QL-081": {
    "contextFamily": "leftover-tile target rate",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A tile dealer buys {totalQuantity} boxes of tiles at ₹{unitCostPrice} each. He has already sold part of the stock, as shown below."
      },
      {
        "type": "table",
        "caption": "Stock sold so far",
        "columns": [
          "Group",
          "Quantity and cost price",
          "Sale details"
        ],
        "rowSource": "soldGroups"
      }
    ],
    "prompt": "At what profit or loss percentage should he sell the remaining boxes to get an overall {targetRatePercent}% {targetDirection}?"
  },
  "PNL-QL-082": {
    "contextFamily": "spoiled-produce recovery",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A produce merchant buys {totalQuantity} crates of fruit at ₹{unitCostPrice} each. {goodQuantity} crates are sold at ₹{goodUnitSellingPrice} each and the remaining {spoiledQuantity} crates are spoiled."
      },
      {
        "type": "paragraph",
        "content": "He wants an overall {targetRatePercent}% {targetDirection} on the whole purchase."
      }
    ],
    "prompt": "How much must he recover from each spoiled crate?"
  },
  "PNL-QL-083": {
    "contextFamily": "equal-price special result",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A shopkeeper sells two articles at the same selling price. On one he gains {ratePercent}% and on the other he loses {ratePercent}%."
      }
    ],
    "prompt": "Find his overall loss percentage."
  },
  "PNL-QL-084": {
    "contextFamily": "equal-price inverse rate",
    "blocks": [
      {
        "type": "paragraph",
        "content": "An electronics retailer sells two electronic items for the same amount. The first gives him {knownRatePercent}% {knownDirection}. The second must give a {unknownDirection}, so that the two sales together result in {targetRatePercent}% {targetDirection}."
      }
    ],
    "prompt": "Find the required percentage on the second item."
  },
  "PNL-QL-085": {
    "contextFamily": "warehouse total-sale planning",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A trader's stock cost him ₹{totalCostPrice} in all."
      }
    ],
    "prompt": "If he sells the whole stock at {ratePercent}% {direction}, what is the total selling price?"
  },
  "PNL-QL-086": {
    "contextFamily": "reverse total-cost recovery",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A trader sells his entire stock for ₹{totalSellingPrice} in all, at {ratePercent}% {direction}."
      }
    ],
    "prompt": "What was the total cost price of the stock?"
  },
  "PNL-QL-087": {
    "contextFamily": "fractional stock recovery",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A trader's stock costs ₹{totalCostPrice} in all, and the amount he recovers from it is {recoveredFraction} of that cost."
      }
    ],
    "prompt": "Find his overall profit or loss percentage."
  },
  "PNL-QL-088": {
    "contextFamily": "inventory-table analysis",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A shop owner records his stock in groups. For each group the quantity, the unit cost and the way it was sold are given below."
      },
      {
        "type": "table",
        "caption": "Stock by group",
        "columns": [
          "Group",
          "Quantity and cost price",
          "Sale details"
        ],
        "rowSource": "inventoryTable"
      }
    ],
    "prompt": "Find his overall profit or loss percentage."
  },
  "PNL-QL-089": {
    "contextFamily": "warehouse caselet",
    "blocks": [
      {
        "type": "caselet",
        "title": "Stock clearance",
        "paragraphSource": "caseletData"
      }
    ],
    "prompt": "Find the dealer's overall profit or loss percentage on the whole stock."
  },
  "PNL-QL-090": {
    "contextFamily": "equal-price statement analysis",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A shopkeeper sells two articles at the same price, one at {ratePercent}% profit and the other at {ratePercent}% loss."
      },
      {
        "type": "statements",
        "lead": "Consider the following claims:",
        "statements": [
          "The equal profit and loss rates cancel completely.",
          "The pair produces an overall loss because the two cost-price bases are different."
        ]
      }
    ],
    "prompt": "Select the correct statement about the overall result."
  },
  "PNL-QL-091": {
    "contextFamily": "algebraic group-rate analysis",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A shopkeeper sells part of his stock as shown below."
      },
      {
        "type": "table",
        "caption": "Part of the stock already sold",
        "columns": [
          "Group",
          "Quantity and cost price",
          "Sale details"
        ],
        "rowSource": "knownGroups"
      },
      {
        "type": "paragraph",
        "content": "The remaining {unknownQuantity} units cost ₹{unknownUnitCostPrice} each and are sold at x% {unknownDirection}."
      },
      {
        "type": "equation",
        "latex": "C_2={unknownQuantity}\\times {unknownUnitCostPrice}"
      }
    ],
    "prompt": "Find the value of x if the whole stock gives an overall {targetRatePercent}% {targetDirection}."
  },
  "PNL-QL-092": {
    "contextFamily": "remaining-stock data sufficiency",
    "blocks": [
      {
        "type": "data_sufficiency",
        "question": "Can the price per unit needed on the remaining stock, for an overall {targetRatePercent}% {targetDirection}, be determined?",
        "statements": [
          "{statementOne}",
          "{statementTwo}"
        ],
        "answerScheme": "STANDARD_TWO_STATEMENT"
      }
    ],
    "prompt": "Decide whether either statement alone or both together are sufficient."
  },
  "PNL-QL-093": {
    "contextFamily": "multi-lot amount analysis",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A bulk trader buys and sells two lots of goods, as shown below."
      },
      {
        "type": "table",
        "caption": "Purchase and sale of each lot",
        "columns": [
          "Lot",
          "Quantity and cost price",
          "Sale details"
        ],
        "rowSource": "lots"
      }
    ],
    "prompt": "Find his overall profit or loss amount."
  },
  "PNL-QL-094": {
    "contextFamily": "spoiled-stock break-even recovery",
    "blocks": [
      {
        "type": "paragraph",
        "content": "A food distributor buys {totalQuantity} packs of snacks at ₹{unitCostPrice} each. {goodQuantity} packs are sold at ₹{goodUnitSellingPrice} each, but {spoiledQuantity} packs cannot be sold normally."
      }
    ],
    "prompt": "What is the minimum amount he must recover from each spoiled pack so that he does not make a loss?"
  }
};
