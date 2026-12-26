import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const SUPABASE_URL=import.meta.env.VITE_SUPABASE_URL;

const PUBLISHABLE_KEY=import.meta.env.VITE_SUPABASE_URL;

const mealKey=import.meta.env.VITE_MEALDB_KEY;

export const supabase=createClient(SUPABASE_URL,PUBLISHABLE_KEY);

export const api=`https://www.themealdb.com/api/json/v1/${mealKey}`;