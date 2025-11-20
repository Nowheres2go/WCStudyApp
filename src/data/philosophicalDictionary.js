// Philosophical Dictionary: Key terms with general definitions and thinker-specific meanings
// Import all alphabetical modules
import { philosophicalTerms } from './philosophicalDictionary/index.js';

// Re-export philosophicalTerms
export { philosophicalTerms };


// Helper function to find terms in text
export function findTermsInText(text) {
  const foundTerms = [];
  const termKeys = Object.keys(philosophicalTerms);
  
  termKeys.forEach(term => {
    // Case-insensitive search for the term (as whole word)
    const regex = new RegExp(`\\b${term}\\b`, 'gi');
    if (regex.test(text)) {
      foundTerms.push(term);
    }
  });
  
  return foundTerms;
}

// Helper function to get all terms
export function getAllTerms() {
  return Object.keys(philosophicalTerms);
}


