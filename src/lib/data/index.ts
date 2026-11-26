import type { DataAdapter } from './adapter';
import { supabaseAdapter } from './supabase';

export const DATA_MODE = 'supabase' as const;

/** The only data entry point pages should import. */
export const db: DataAdapter = supabaseAdapter;

export type { DataAdapter, ListOptions, NewUserInput } from './adapter';
