// Index file for contemporary period modules
import { workPrerequisites as poststructuralismPrereqs } from './poststructuralism.js';
import { workPrerequisites as feministPrereqs } from './feminist.js';
import { workPrerequisites as postcolonialPrereqs } from './postcolonial.js';
import { workPrerequisites as frankfurtSchoolPrereqs } from './frankfurtSchool.js';
import { workPrerequisites as zizekFisherPrereqs } from './zizekFisher.js';
import { workPrerequisites as structuralismPrereqs } from './structuralism.js';
import { workPrerequisites as analyticPrereqs } from './analytic.js';
import { workPrerequisites as phenomenologyPrereqs } from './phenomenology.js';
import { workPrerequisites as philosophyOfSciencePrereqs } from './philosophyOfScience.js';
import { workPrerequisites as arendtPrereqs } from './arendt.js';
import { workPrerequisites as bataillePrereqs } from './bataille.js';
import { workPrerequisites as additionalWorksPrereqs } from './additionalWorks.js';

// Merge all contemporary prerequisites
export const workPrerequisites = {
  ...poststructuralismPrereqs,
  ...feministPrereqs,
  ...postcolonialPrereqs,
  ...frankfurtSchoolPrereqs,
  ...zizekFisherPrereqs,
  ...structuralismPrereqs,
  ...analyticPrereqs,
  ...phenomenologyPrereqs,
  ...philosophyOfSciencePrereqs,
  ...arendtPrereqs,
  ...bataillePrereqs,
  ...additionalWorksPrereqs
};