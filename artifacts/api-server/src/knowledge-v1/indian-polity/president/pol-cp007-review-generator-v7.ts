import { POL_107TH_AMENDMENT_SOURCE } from "../pol-107th-amendment-source";
import { generatePolCp007ReviewBatchV6 } from "./pol-cp007-review-generator-v6";

const PRESIDENT_QUALIFICATIONS = [
  "Article 58 gives the complete eligibility set for election as President.",
  "",
  "**Qualifications:**",
  "• Citizen of India",
  "• At least 35 years old",
  "• Qualified for election to Lok Sabha",
  "• Must not hold a disqualifying office of profit; Article 58 provides specified constitutional exceptions",
].join("\n");

export function generatePolCp007ReviewBatchV7() {
  const base = generatePolCp007ReviewBatchV6();
  return base.map((q, index) => {
    const question = {
      ...q,
      questionId: `POL-CP007-V7-${String(index + 1).padStart(3, "0")}`,
      explanation: q.qlId === "POL-007-QL-007" ? PRESIDENT_QUALIFICATIONS : q.explanation,
    };
    const sourceIds = [...q.sourceIds, POL_107TH_AMENDMENT_SOURCE.sourceId];
    if (question.questionId === "POL-CP007-V7-012") return { ...question, sourceIds,
      stem: "For the presidential election, elected MLAs of Delhi, Puducherry and Jammu and Kashmir:",
      explanation: "Elected MLAs of Delhi, Puducherry and Jammu and Kashmir participate. The 107th Amendment added Jammu and Kashmir to the definition of State used by Articles 54 and 55.",
    };
    if (question.questionId === "POL-CP007-V7-078") {
      const options: typeof q.options = [
        "Elected members of the Legislative Assemblies of Delhi, Puducherry and Jammu and Kashmir",
        "Nominated members of Parliament", "Elected members of the Lok Sabha",
        "Elected members of State Legislative Assemblies",
      ];
      return { ...question, sourceIds, options, explanation: "Only elected MPs are in the electoral college under Article 54. Nominated MPs are excluded; elected MLAs from states and the three specified Union territories participate." };
    }
    if (question.questionId === "POL-CP007-V7-079") {
      const options: typeof q.options = [
        "Delhi, Puducherry and Lakshadweep", "Delhi, Chandigarh and Jammu and Kashmir",
        "Delhi, Puducherry and Jammu and Kashmir", "Puducherry, Chandigarh and Jammu and Kashmir",
      ];
      return { ...question, sourceIds, options,
        stem: "For the President's election, which Union territories are included in ‘State’ under Articles 54 and 55?",
        canonicalAnswer: options[q.correctIndex], explanation: "For Articles 54 and 55, the amended definition of State expressly includes the National Capital Territory of Delhi and the Union territories of Puducherry and Jammu and Kashmir.",
      };
    }
    if (question.questionId === "POL-CP007-V7-080") {
      const options = q.options.map((option, i) => i === q.correctIndex
        ? "Elected MPs and elected MLAs, including elected MLAs of Delhi, Puducherry and Jammu and Kashmir"
        : option) as typeof q.options;
      return { ...question, sourceIds, options, canonicalAnswer: options[q.correctIndex], explanation: "The President is elected by elected MPs from both Houses and elected MLAs from the states, Delhi, Puducherry and Jammu and Kashmir. Legislative Council members do not vote." };
    }
    return question;
  });
}
