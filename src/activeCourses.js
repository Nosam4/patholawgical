import overview from "./courses/overview.js";
import { overviewListsCourse } from "./overviewLists.js";
import survey from "./courses/survey.js";
import multistate from "./courses/multistate.js";

// Only import the courses used in this build. To restore a course, copy its
// import from courseData.js and add it to the list below.
export const courseCatalog = [overview, overviewListsCourse, survey, multistate];
