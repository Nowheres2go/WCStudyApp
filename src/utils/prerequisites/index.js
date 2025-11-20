// Index file that combines all prerequisite modules
import { workPrerequisites as ancientPrereqs } from './ancient.js';
import { workPrerequisites as medievalPrereqs } from './medieval.js';
import { workPrerequisites as earlyModernPrereqs } from './earlyModern.js';
import { workPrerequisites as enlightenmentPrereqs } from './enlightenment.js';
import { workPrerequisites as nineteenthCenturyPrereqs } from './nineteenthCentury.js';
import { workPrerequisites as twentiethCenturyPrereqs } from './twentiethCentury.js';
import { workPrerequisites as contemporaryPrereqs } from './contemporary.js';

// Merge all prerequisites into a single object
export const workPrerequisites = {
  ...ancientPrereqs,
  ...medievalPrereqs,
  ...earlyModernPrereqs,
  ...enlightenmentPrereqs,
  ...nineteenthCenturyPrereqs,
  ...twentiethCenturyPrereqs,
  ...contemporaryPrereqs
};

