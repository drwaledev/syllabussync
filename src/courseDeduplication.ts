import type { Course, Assignment } from './types';

export interface DuplicateDetectionResult {
  isDuplicate: boolean;
  matchedCourse?: Course;
  reason?: string;
}

const STOP_WORDS = new Set([
  'and', 'or', 'the', 'of', 'in', 'to', 'for', 'with', '&',
  'intro', 'introduction', 'advanced', 'principles', 'methods', 'topics', 'part', 'ii', 'i'
]);

// Normalize code by removing punctuation, spaces, and converting to lowercase
function normalizeCode(str: string): string {
  return (str || '').toLowerCase().replace(/[^a-z0-9]/g, '');
}

// Tokenize text into meaningful subject keywords (removing stop words)
function getSubjectTokens(str: string): Set<string> {
  const words = (str || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length > 2 && !STOP_WORDS.has(w));
  return new Set(words);
}

// Extract 2-word subject n-grams (e.g. "distributed systems", "machine learning", "linear algebra")
function getBigrams(str: string): Set<string> {
  const words = (str || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length > 2 && !STOP_WORDS.has(w));
  
  const bigrams = new Set<string>();
  for (let i = 0; i < words.length - 1; i++) {
    bigrams.add(`${words[i]} ${words[i + 1]}`);
  }
  return bigrams;
}

/**
 * Checks if a newly parsed course duplicates any existing course,
 * detecting exact code matches, subject overlaps (e.g. Distributed Systems under different codes),
 * same professor, or identical deliverables.
 */
export function detectDuplicateCourse(
  newCourse: Course,
  newAssignments: Assignment[],
  existingCourses: Course[],
  existingAssignments: Assignment[]
): DuplicateDetectionResult {
  if (!existingCourses || existingCourses.length === 0) {
    return { isDuplicate: false };
  }

  const newCodeNorm = normalizeCode(newCourse.code);
  const newNameTokens = getSubjectTokens(newCourse.name);
  const newNameBigrams = getBigrams(newCourse.name);
  const newProfTokens = getSubjectTokens(newCourse.professor);

  for (const existing of existingCourses) {
    const existingCodeNorm = normalizeCode(existing.code);
    const existingNameTokens = getSubjectTokens(existing.name);
    const existingNameBigrams = getBigrams(existing.name);
    const existingProfTokens = getSubjectTokens(existing.professor);

    // Rule 1: Exact or normalized course code match (e.g. CS 301 vs CS301 vs cs-301)
    if (newCodeNorm && existingCodeNorm && newCodeNorm === existingCodeNorm) {
      return {
        isDuplicate: true,
        matchedCourse: existing,
        reason: `Course code "${newCourse.code}" is already enrolled as "${existing.code}: ${existing.name}".`
      };
    }

    // Rule 2: Shared 2-word Core Subject Bigram (e.g. "distributed systems" or "machine learning" or "real analysis")
    for (const bg of newNameBigrams) {
      if (existingNameBigrams.has(bg)) {
        return {
          isDuplicate: true,
          matchedCourse: existing,
          reason: `Both courses cover the exact same subject ("${bg.toUpperCase()}"). You already have "${existing.code}: ${existing.name}" on your schedule.`
        };
      }
    }

    // Rule 3: Significant subject word overlap (2 or more meaningful keywords)
    let sharedTokensCount = 0;
    const sharedWords: string[] = [];
    for (const token of newNameTokens) {
      if (existingNameTokens.has(token)) {
        sharedTokensCount++;
        sharedWords.push(token);
      }
    }

    if (sharedTokensCount >= 2) {
      return {
        isDuplicate: true,
        matchedCourse: existing,
        reason: `Course topic matches existing course "${existing.code}: ${existing.name}" (shared topics: ${sharedWords.join(', ')}).`
      };
    }

    // Rule 4: Same professor name + course topic overlap
    let sharedProfCount = 0;
    for (const token of newProfTokens) {
      if (existingProfTokens.has(token)) {
        sharedProfCount++;
      }
    }
    if (sharedProfCount >= 1 && (sharedTokensCount >= 1 || newCourse.professor.length > 5)) {
      return {
        isDuplicate: true,
        matchedCourse: existing,
        reason: `Both courses are taught by the same instructor (${existing.professor}) for "${existing.code}".`
      };
    }

    // Rule 5: Overlapping deliverable titles (e.g. Raft Consensus, Midterm Exam, etc.)
    const existingCourseAssignments = existingAssignments.filter((a) => a.courseId === existing.id);
    let matchedAssignmentsCount = 0;

    for (const na of newAssignments) {
      const naTokens = getSubjectTokens(na.title);
      for (const ea of existingCourseAssignments) {
        const eaTokens = getSubjectTokens(ea.title);
        let sharedDeliverableWords = 0;
        for (const t of naTokens) {
          if (eaTokens.has(t)) sharedDeliverableWords++;
        }
        if (sharedDeliverableWords >= 2) {
          matchedAssignmentsCount++;
          break;
        }
      }
    }

    if (matchedAssignmentsCount >= 2) {
      return {
        isDuplicate: true,
        matchedCourse: existing,
        reason: `Multiple scheduled assignments/exams match your existing course "${existing.code}: ${existing.name}".`
      };
    }
  }

  return { isDuplicate: false };
}
