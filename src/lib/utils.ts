import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

/**
 * Merges the default values with the source values.
 * biome-ignore lint/suspicious/noExplicitAny: <explanation>
 */
export function mergeWithDefaults<T extends Record<string, any>>(
	defaults: T,
	// biome-ignore lint/suspicious/noExplicitAny: <explanation>
	source?: Record<string, any> | null,
): T {
	if (!source) return defaults;

	return Object.fromEntries(
		Object.entries(defaults).map(([key, defaultValue]) => [
			key,
			source[key] || defaultValue,
		]),
	) as T;
}
