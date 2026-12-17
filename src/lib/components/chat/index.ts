import ChatRoot from './Chat.svelte';
import { ChatMessage } from '../chat-message/index.js';
import { ChatInput } from '../chat-input/index.js';
import { ChatTypingIndicator } from '../chat-typing/index.js';

export const Chat = Object.assign(ChatRoot, {
	Message: ChatMessage,
	Input: ChatInput,
	Typing: ChatTypingIndicator
});

export { chatVariants, type ChatVariantProps, type ChatSlots } from './chat.variants.js';
