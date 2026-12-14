import { rational } from "./rational";
import { combinationCount as choose, factorialCount } from "./combinatorial-counter";
import type { GeneratedParameters, ProbabilityTaskRegistryEntry, SolvedProbability } from "./types";

type Probability = (n: number | bigint, d: number | bigint, label: string) => void;
type Count = (n: bigint, label: string) => void;

// Derive alternatives from the givens, before reducing fractions.
export function eventAlternatives(entry: ProbabilityTaskRegistryEntry, p: GeneratedParameters, solved: SolvedProbability, prob: Probability, count: Count) {
  const mode = entry.solveMode;
  const h = Number(solved.evidence.favourableOutcomeCount), t = Number(solved.evidence.totalOutcomeCount);
  if (entry.cpId === "PRB-CP-009") {
    if (p.independent || p.mutuallyExclusive) {
      const a = Number(p.aNumerator), b = Number(p.bNumerator);
      const x = Number(p.aDenominator), y = Number(p.bDenominator);
      prob(a*y+b*x,x*y,"ADD_INSTEAD_OF_MULTIPLY");
      prob(a*b,x*y,"MULTIPLY_INSTEAD_OF_ADD");
      prob(a,x,"FIRST_EVENT_ONLY");
      prob(b,y,"SECOND_EVENT_ONLY");
      if (p.independent) {
        prob(a*y+b*x-a*b,x*y,"EITHER_SECTION");
        prob((x-a)*(y-b),x*y,"BOTH_FAILED");
        prob(a*(y-b),x*y,"ONLY_FIRST_PASSED");
      } else {
        prob(a*y+b*x-a*b,x*y,"ASSUMED_INDEPENDENCE");
        prob(a+b,x+y,"ADDED_DENOMINATORS");
      }
      prob(a*b,x+y,"MULTIPLIED_TOP_ADDED_BOTTOM");
      return;
    }
    const n = Number(p.total), a = Number(p.aCount), b = Number(p.bCount), both = Number(p.overlap);
    const either = a+b-both;
    if (mode === "findIntersectionProbability") {
      // Only the size of the group and its intersection are stated.
      prob(2*both,n,"COUNTED_BOTH_TWICE");
      prob(both,n-both,"USED_ODDS");
      prob(both*both,n*n,"SQUARED_JOINT_RATE");
      prob(both,2*n,"DOUBLED_GROUP_SIZE");
      return;
    }
    prob(either,n,"AT_LEAST_ONE");
    prob(both,n,"BOTH");
    prob(n-either,n,"NEITHER");
    prob(either-both,n,"EXACTLY_ONE");
    if (mode === "findMixedEventExpressionProbability") {
      prob(n-both,n,"EXCLUDED_ONLY_BOTH");
      prob(either-both,either,"EXCLUDED_NEITHER_FROM_TOTAL");
      return;
    }
    prob(a+b,n,"FAIL_SUBTRACT_OVERLAP");
    prob(a*b,n*n,"ASSUMED_INDEPENDENCE");
    prob(a-both,n,"ONLY_FIRST");
    prob(b-both,n,"ONLY_SECOND");
    prob(a,n,"FIRST_EVENT_ONLY");
    prob(b,n,"SECOND_EVENT_ONLY");
  } else if (entry.cpId === "PRB-CP-008") {
    const m = Number(p.men), w = Number(p.women), r = Number(p.committeeSize);
    if (r) {
      const k = Number(p.requiredWomen), total = choose(m+w,r);
      const ways = (j: number) => choose(w,j)*choose(m,r-j);
      const offer = (v: bigint, label: string) => solved.answer.kind === "COUNT" ? count(v,label) : prob(v,total,label);
      offer(choose(m,r-k),"OMITTED_WOMEN_FACTOR");
      offer(ways(0),"ALL_MEN");
      offer(ways(1),"EXACTLY_ONE_WOMAN");
      offer(ways(2),"EXACTLY_TWO_WOMEN");
      offer(total-ways(0),"AT_LEAST_ONE_WOMAN");
      offer(choose(w,k),"OMITTED_MEN_FACTOR");
      offer(ways(r),"ALL_WOMEN");
    } else if (p.people) {
      const n = Number(p.people);
      if (mode === "findRandomArrangementPropertyProbability") {
        prob(2,n,"EITHER_END");
        prob(1,factorialCount(n),"ONE_LINEUP_ONLY");
        prob(1,n-1,"EXCLUDED_SELF_FROM_POSITIONS");
      } else {
        prob(p.relation === "APART" ? n-1 : 1,n,"ONE_BLOCK_ORDER");
        prob(2,n*(n-1),"FIXED_PAIR_POSITION");
        prob(1,n-1,"ASSUMED_FIRST_AT_END");
        prob(2,n-1,"ASSUMED_TWO_NEIGHBOURS");
      }
    } else if (p.positions) {
      prob(m,m+w,"FIRST_POST_MAN");
      prob(1,m+w,"ONE_SPECIFIC_WOMAN");
      prob(w,m+w-1,"REMOVED_ONE_TOO_EARLY");
      prob(w*(w-1),(m+w)*(m+w-1),"FIRST_TWO_WOMEN");
      prob(1,Number(p.positions),"CHOSE_POST_INSTEAD_OF_PERSON");
      prob(w,w+m-Number(p.positions)+1,"FILLED_OTHER_POSTS_FIRST");
    } else {
      const n = Number(p.symbolCount), lo = Number(p.minDigit), hi = Number(p.maxDigit);
      const even = Math.floor(hi/2)-Math.floor((lo-1)/2);
      prob(n-even,n,"ODD_LAST_DIGIT");
      prob(1,2,"ASSUMED_EQUAL_PARITY");
      prob(1,n,"ONE_EVEN_DIGIT_ONLY");
      prob(even-(hi%2===0 ? 1 : 0),n-1,"EXCLUDED_UPPER_DIGIT");
      prob(even,n-Number(p.length)+1,"REDUCED_TOTAL_ONLY");
      prob(even*(even-1),n*(n-1),"LAST_TWO_EVEN");
      prob(even*even,n*n,"TWO_EVEN_WITH_REPLACEMENT");
    }
  } else if (entry.cpId === "PRB-CP-003" && !p.finiteCase) {
    if (p.tosses) {
      const n = Number(p.tosses), k = p.pattern ? String(p.pattern).split("H").length-1 : Number(p.heads);
      prob(choose(n,k),2**n,"IGNORED_ORDER");
      prob(1,2**n,"ONE_ORDER_ONLY");
      prob(1,n+1,"HEAD_COUNTS_EQUALLY_LIKELY");
      prob(1,2**k,"ONLY_CHECKED_HEADS");
      prob(1,2,"FIRST_TOSS_ONLY");
      prob(k,n,"FRACTION_OF_HEADS");
      prob(1,2**(n+1),"COUNT_EXTRA_TOSS");
    } else if (p.targetSum || p.eventType === "PRODUCT") {
      if (p.targetSum) prob(1,11,"SUMS_EQUALLY_LIKELY");
      prob(Math.ceil(h/2),36,"IGNORED_ORDER");
      prob(Math.ceil(h/2),21,"UNORDERED_PAIRS_EQUALLY_LIKELY");
      prob(2*h,36,"COUNTED_ORDERS_TWICE");
      prob(h,6,"USED_ONE_DIE_TOTAL");
      prob(1,36,"ONE_PAIR_ONLY");
    } else if (p.eventType) {
      prob(9,36,"ONE_PARITY_PAIR_ONLY");
      prob(27,36,"AT_LEAST_ONE_EVEN");
      prob(6,36,"IDENTICAL_FACES");
      prob(12,36,"SAME_PARITY_DISTINCT_FACES");
    } else if (p.sectors && solved.answer.kind === "COUNT") {
      const n = BigInt(Number(p.sectors)), marked = solved.answer.exact;
      count(n-marked,"UNMARKED_SECTORS");
      const fraction = rational(marked,n);
      count(fraction.numerator,"READ_NUMERATOR");
      count(fraction.denominator,"READ_DENOMINATOR");
      count(n/fraction.denominator,"COUNTED_ONE_PART");
      count(n-fraction.numerator,"SUBTRACTED_NUMERATOR");
      count(n-fraction.denominator,"SUBTRACTED_DENOMINATOR");
      count(n/2n,"ASSUMED_HALF_MARKED");
      count(n,"ALL_SECTORS");
      count(marked*2n <= n ? marked*2n : 2n*marked-n,"DOUBLED_MARKED_OR_UNMARKED");
    } else if (p.dieSides || p.upper) {
      const n = Number(p.upper || p.dieSides);
      prob(1,n,"ONE_VALUE_ONLY");
      prob(h+1,n,"INCLUDED_EXTRA_VALUE");
      prob(h-1,n,"OMITTED_ONE_VALUE");
      prob(h,n-1,"EXCLUDED_ENDPOINT_FROM_TOTAL");
      prob(Math.floor(n/2),n,"COUNTED_EVEN_VALUES");
    }
  }
  if (entry.cpId === "PRB-CP-007" && mode === "findConditionalProbabilityByCounting") {
    prob(h,t+h,"DOUBLE_COUNTED_MATCHES");
    prob(h,t-h,"USED_ODDS");
    prob(1,t,"ONE_PERSON_ONLY");
    prob(1,2,"ASSUMED_EQUAL_GROUPS");
    prob(h,t-1,"REMOVED_ONE_TOO_EARLY");
    prob(t-h,t+h,"DOUBLE_COUNTED_AND_REVERSED");
  }
}

export function finiteAlternatives(p: GeneratedParameters, hits: number, total: number, prob: Probability) {
  const mode = p.finiteCase, size = Number(p.size), marked = Number(p.marked);
  if (p.rolls || p.items || mode === "findShadedSpinHit") {
    const n = Number(p.rolls || p.items || 2), choices = p.rolls ? 6 : Number(p.choices || size);
    const wins = p.rolls ? 6-Number(p.limit) : p.items ? 1 : marked;
    prob(wins,choices,"SINGLE_TRIAL");
    prob(wins**n,total,"ALL_SUCCESSES");
    prob(n*wins,choices,"ADDED_TRIAL_RATES");
    prob(wins*(choices-wins)**(n-1),total,"FIRST_TRIAL_ONLY_SUCCESS");
    prob(1,total,"ONE_SEQUENCE_ONLY");
  } else if (mode === "findPrizeInTwoDraws") {
    prob(marked,size,"SINGLE_DRAW");
    prob(marked*(marked-1),total,"BOTH_WINNERS");
    prob(size**2-(size-marked)**2,size**2,"ASSUMED_REPLACEMENT");
  } else if (mode === "findSharedDay") {
    prob(1,size,"FIRST_PAIR_ONLY");
    prob(size,total,"ALL_SAME_DAY");
    prob(3,size,"COUNTED_ALL_SAME_THRICE");
  } else if (p.upper) {
    const a = Math.floor(total/Number(p.a)), b = Math.floor(total/Number(p.b));
    prob(a,total,"FIRST_DIVISOR_ONLY");
    prob(b,total,"SECOND_DIVISOR_ONLY");
    prob(a+b,total,"ADDED_MULTIPLES");
    prob(total-a,total,"EXCLUDED_FIRST_ONLY");
  } else if (mode === "findPairWithSum") {
    prob(2*hits,216,"PERMUTED_EQUAL_DICE");
    prob(hits,36,"USED_TWO_DICE_TOTAL");
    prob(90,216,"IGNORED_SUM");
  } else {
    prob(hits/2,total,"IGNORED_ORDER");
    prob(hits,30,"CONDITIONED_ON_DISTINCT");
    prob(30,total,"DISTINCT_ONLY");
    prob(hits/2,21,"UNORDERED_PAIRS_EQUALLY_LIKELY");
  }
}
