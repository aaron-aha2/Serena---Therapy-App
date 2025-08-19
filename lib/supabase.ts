import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://wgftoilyblyeovhqbzqv.supabase.co'; 
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndnZnRvaWx5Ymx5ZW92aHFienF2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDk4MTQwNzEsImV4cCI6MjA2NTM5MDA3MX0.vKOQr45p6xb12PWnyCbs40SpmPOvc_ToRewT4Nte8lE'; // ersetzen

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
