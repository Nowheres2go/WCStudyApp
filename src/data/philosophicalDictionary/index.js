// Index file that combines all alphabetical modules
import { philosophicalTerms as aToDTerms } from './aToD.js';
import { philosophicalTerms as eToHTerms } from './eToH.js';
import { philosophicalTerms as iToMTerms } from './iToM.js';
import { philosophicalTerms as nToSTerms } from './nToS.js';
import { philosophicalTerms as tToZTerms } from './tToZ.js';

// Merge all philosophical terms
export const philosophicalTerms = {
  ...aToDTerms,
  ...eToHTerms,
  ...iToMTerms,
  ...nToSTerms,
  ...tToZTerms
};
