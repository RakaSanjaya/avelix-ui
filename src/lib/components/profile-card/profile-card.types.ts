import type { SlotsToClasses } from '../../types/shared.js';

export interface ProfileStat {
	label: string;
	value: string | number;
}

export type ProfilePresence = 'online' | 'offline' | 'away' | 'busy';

export type ProfileCardSlots =
	| 'base'
	| 'cover'
	| 'avatar'
	| 'body'
	| 'name'
	| 'description'
	| 'stats'
	| 'stat'
	| 'actions';

export type ProfileCardClassNames = SlotsToClasses<ProfileCardSlots>;
