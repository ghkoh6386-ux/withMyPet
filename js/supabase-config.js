import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm"

const supabaseUrl = "https://ewddpkhhrulaggfisgkr.supabase.co"
const supabaseKey = "sb_publishable_cXOt_7oRxstNwkxBiPs73w_fOgVZ1vm"

export const supabase = createClient(supabaseUrl, supabaseKey)
