import { createClient } from "https://esm.sh/@supabase/supabase-js";

const SUPABASE_URL = "https://lprorqicegajeiuhxfgk.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_Os3MNtn-jR6yp4jP80o9GA_E25t2t7d";

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export default supabase;
