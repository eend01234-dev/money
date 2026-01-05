// lib/supabase.js
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://vcwtglpgoinbecedjkyp.supabase.co'; // 너 프로젝트 URL
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZjd3RnbHBnb2luYmVjZWRqa3lwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA1ODA0NzMsImV4cCI6MjA3NjE1NjQ3M30.yJ2DpzPrWDkr-vf3TqLCPSAYOz3fd4Vn4_2k_cg6_X4';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
