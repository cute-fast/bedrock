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
export declare function sanitizeMarkdown(text: string): string;
//# sourceMappingURL=sanitizeMarkdown.d.ts.map