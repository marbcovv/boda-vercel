import { createClient } from '@supabase/supabase-js';

// Forzamos las credenciales correctas directamente aquí
const supabaseUrl = 'https://miwstboecrlvyeyatnhd.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1pd3N0Ym9lY3JsdnlleWF0bmhkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI1MjMxNTksImV4cCI6MjA5ODA5OTE1OX0.b0KygooYgDgvoaqv1rIFeCmL4Rs0hocASUfFGchTDp4';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

