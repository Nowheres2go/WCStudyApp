// Concept Dictionary: Detailed explanations of concepts that appear in works' keyConcepts arrays
// This is separate from the Philosophical Dictionary (which covers terms like "dialectic", "form", etc.)
// This covers specific concepts like "Theory of Forms", "Justice as harmony", etc.

// Import all alphabetical modules
import { conceptDictionary } from './conceptDictionary/index.js';

// Re-export conceptDictionary
export { conceptDictionary };


// Helper function to find concepts in text
export function findConceptsInText(text) {
  const foundConcepts = [];
  const conceptKeys = Object.keys(conceptDictionary);
  
  conceptKeys.forEach(concept => {
    // Case-insensitive search for the concept (as whole word or phrase)
    // Handle concepts that might appear with or without colons
    const patterns = [
      new RegExp(`\\b${concept}\\b`, 'gi'),
      new RegExp(`${concept}:`, 'gi')
    ];
    
    patterns.forEach(regex => {
      if (regex.test(text)) {
        if (!foundConcepts.includes(concept)) {
          foundConcepts.push(concept);
        }
      }
    });
  });
  
  return foundConcepts;
}

// Helper function to extract concept name from keyConcepts strings
// Handles formats like "Theory of Forms: eternal, unchanging Ideas..." or just "Theory of Forms"
export function extractConceptName(conceptString) {
  // Remove leading/trailing whitespace
  const trimmed = conceptString.trim();
  
  // If it contains a colon, take everything before the colon
  if (trimmed.includes(':')) {
    return trimmed.split(':')[0].trim();
  }
  
  // Otherwise, return the whole string (might be just the concept name)
  return trimmed;
}

// Helper function to get all concepts
export function getAllConcepts() {
  return Object.keys(conceptDictionary);
}


