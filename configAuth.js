import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const SUPABASE_URL='https://yldarikensgpfpsbmusn.supabase.co'

const PUBLISHABLE_KEY='sb_publishable_1ZnpQCTcbdcJ4dbze6q5ZQ_l1COztFG'

export const supabase=createClient(SUPABASE_URL,PUBLISHABLE_KEY);

export const api="https://www.themealdb.com/api/json/v1/1";