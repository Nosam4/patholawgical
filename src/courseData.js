import professionalResponsibility from "./courses/professionalResponsibility.js";
import evidence from "./courses/evidence.js";
import civilProcedure from "./courses/civilProcedure.js";
import salesAndLeases from "./courses/salesAndLeases.js";
import overview from "./courses/overview.js";
import { overviewListsCourse } from "./overviewLists.js";
import aiAndLaw from "./courses/aiAndLaw.js";
import trialAdvocacy from "./courses/trialAdvocacy.js";

// Full course catalog for curriculum checks and recovery. Import individual
// courses in the app to keep archived content out of the active bundle.
export const courseCatalog = [
  professionalResponsibility,
  evidence,
  civilProcedure,
  salesAndLeases,
  overview,
  overviewListsCourse,
  aiAndLaw,
  trialAdvocacy,
];
