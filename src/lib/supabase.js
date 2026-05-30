'use client'

import { createClient } from '@supabase/supabase-js'

// These are PUBLIC values (safe to ship to the browser). The anon key only allows
// what your Row Level Security policies permit — see SUPABASE_SETUP.md.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// If env vars aren't set yet (e.g. local dev before setup), we export null and the
// UI gracefully falls back to optimistic local counting instead of crashing.
export const supabase = url && anonKey ? createClient(url, anonKey) : null
