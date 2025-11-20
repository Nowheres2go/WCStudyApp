// Index file that combines all reading plan modules
import { readingPlans as group1Plans } from './group1.js';
import { readingPlans as group2Plans } from './group2.js';
import { readingPlans as group3Plans } from './group3.js';
import { readingPlans as group4Plans } from './group4.js';
import { readingPlans as group5Plans } from './group5.js';

// Merge all reading plans
export const readingPlans = {
  ...group1Plans,
  ...group2Plans,
  ...group3Plans,
  ...group4Plans,
  ...group5Plans
};
