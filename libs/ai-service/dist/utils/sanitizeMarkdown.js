"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sanitizeMarkdown = sanitizeMarkdown;
/**
 * Sanitizes markdown code blocks from LLM response text.
 * Removes markdown code block markers (```json, ```) and trims whitespace.
 *
 * @param text - The text that may contain markdown code blocks
 * @returns The sanitized text with code block markers removed
 *
 * @example
 * sanitizeMarkdown('```json\n{"key": "value"}\n```')
 * // Returns: '{"key": "value"}'
 *
 * @example
 * sanitizeMarkdown('```\n{"key": "value"}\n```')
 * // Returns: '{"key": "value"}'
 */
function sanitizeMarkdown(text) {
    if (!text || typeof text !== 'string') {
        return text;
    }
    // Remove markdown code block markers (```json, ```, etc.)
    // Pattern matches:
    // - Opening markers: ```json or ``` at start of line
    // - Closing markers: ``` at end of line
    // Uses multiline mode to match start/end of lines
    let sanitized = text
        .replace(/^```(?:json|javascript|js)?\n?/gm, '') // Remove opening markers (```json, ```js, ```)
        .replace(/\n?```$/gm, '') // Remove closing markers (```)
        .trim();
    return sanitized;
}
