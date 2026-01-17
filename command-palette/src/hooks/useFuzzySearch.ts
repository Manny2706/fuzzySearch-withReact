import { useMemo } from 'react';

export interface FuzzyResult<T> {
    item: T;
    score: number;
    matches: number[]; // Indices of matching characters for highlighting
}

interface FuzzySearchOptions<T> {
    query: string;
    items: T[];
    keys: (keyof T)[]; // Keys to search within the item
    threshold?: number; // Minimum score to include
}

/**
 * Calculates a fuzzy score for a string against a query.
 * Based on Smith-Waterman-like heuristics for command palettes.
 * 
 * Scoring rules:
 * - Match: +10
 * - Consecutive match: +5 extra
 * - Start of word match: +10 extra
 * - Distance penalty: -1 per character distance from start (damping)
 */
function scoreString(target: string, query: string): { score: number; matches: number[] } {
    const t = target.toLowerCase();
    const q = query.toLowerCase();

    if (!q) return { score: 0, matches: [] };
    if (t === q) return { score: 1000, matches: t.split('').map((_, i) => i) }; // Exact match

    let score = 0;
    const matches: number[] = [];
    let tIdx = 0;
    let qIdx = 0;
    let consecutive = 0;

    // Simple greedy matching first (can be improved to recursive/DP for optimal alignment if needed, 
    // but for command palette latency, greedy with checks is usually sufficient and faster).
    // Actually, for strict "fuzzy", we need to handle non-consecutive.

    // Let's use a robust approach:
    // Iterate through query chars and find them in target, prioritizing:
    // 1. Consecutive matches
    // 2. Start of word matches
    // 3. Earliest occurrence

    let currentTargetIdx = -1;
    let firstMatchIdx = -1;

    for (let i = 0; i < q.length; i++) {
        // For <50ms latency, a simple forward scan is best.

        const char = q[i];
        if (!char) continue;

        let foundIdx = -1;
        const possibleIdx = t.indexOf(char, currentTargetIdx + 1);

        if (possibleIdx === -1) {
            // Character not found in order -> no match
            return { score: -1, matches: [] };
        }

        foundIdx = possibleIdx;

        // Scoring
        let charScore = 10;

        // Check for start of word (preceded by space/delimiter or is index 0)
        const prevChar = t[foundIdx - 1];
        const isStartOfWord = foundIdx === 0 || (prevChar && /[\s_-]/.test(prevChar));
        if (isStartOfWord) charScore += 10;

        // Check for consecutive
        const isConsecutive = foundIdx === currentTargetIdx + 1;
        if (isConsecutive && i > 0) {
            charScore += 5;
        }

        // Penalty for distance from previous match (compactness)
        // or from start of string (earlier matching is better)
        if (firstMatchIdx === -1) firstMatchIdx = foundIdx;

        // Distance penalty logic
        // We want "C...P..." (Command Palette) to score high for "CP"

        score += charScore;
        matches.push(foundIdx);
        currentTargetIdx = foundIdx;
    }

    // Compactness bonus: total spread of the match
    if (matches.length > 1) {
        const spread = matches[matches.length - 1]! - matches[0]!;
        // Smaller spread is better.
        // E.g. Query "CP" in "Command Palette" -> Indices (0, 8). Spread 8.
        // Query "Co" in "Command Palette" -> Indices (0, 1). Spread 1.
        score -= spread * 0.5; // Penalty
    }

    // Length penalty (shorter target is better for same match)
    const lengthPenalty = (t.length - q.length) * 0.1;
    score -= lengthPenalty;

    return { score, matches };
}

export function useFuzzySearch<T>({
    query,
    items,
    keys,
    threshold = 0,
}: FuzzySearchOptions<T>): FuzzyResult<T>[] {
    const results = useMemo(() => {
        if (!query) {
            return items.map(item => ({ item, score: 0, matches: [] }));
        }

        const scoredItems: FuzzyResult<T>[] = [];

        for (const item of items) {
            let maxScore = -Infinity;
            let bestMatches: number[] = [];
            let matched = false;

            for (const key of keys) {
                const value = String(item[key]);
                const { score, matches } = scoreString(value, query);

                if (score > maxScore) {
                    maxScore = score;
                    bestMatches = matches;
                }

                if (score > -1) matched = true;
            }

            if (matched && maxScore >= threshold) {
                scoredItems.push({
                    item,
                    score: maxScore,
                    matches: bestMatches,
                });
            }
        }

        return scoredItems.sort((a, b) => b.score - a.score);
    }, [query, items, keys, threshold]);

    return results;
}
