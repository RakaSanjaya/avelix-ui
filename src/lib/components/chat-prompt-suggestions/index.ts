export interface PromptSuggestionItem {
	id: string;
	title: string;
	description?: string;
	prompt: string;
	badge?: string;
}

export { default as ChatPromptSuggestions } from './ChatPromptSuggestions.svelte';
