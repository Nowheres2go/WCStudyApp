// Index file that combines all alphabetical modules
import { conceptDictionary as aToDConcepts } from './aToD.js';
import { conceptDictionary as eToHConcepts } from './eToH.js';
import { conceptDictionary as iToMConcepts } from './iToM.js';
import { conceptDictionary as nToSConcepts } from './nToS.js';
import { conceptDictionary as tToVConcepts } from './tToV.js';
import { conceptDictionary as wToZConcepts } from './wToZ.js';

// Merge all concept dictionaries
export const conceptDictionary = {
  ...aToDConcepts,
  ...eToHConcepts,
  ...iToMConcepts,
  ...nToSConcepts,
  ...tToVConcepts,
  ...wToZConcepts
};
