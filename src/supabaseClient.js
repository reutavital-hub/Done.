import { createClient } from '@supabase/supabase-js';

// את שני הערכים האלה נביא מיד מהאתר של Supabase
const supabaseUrl = 'https://ittppakjlktlbpiuxkwv.supabase.co';
const supabaseAnonKey = 'sb_publishable_tGmsavU7Rvk_cd0zbZmA4Q_vOVy2iRj';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);