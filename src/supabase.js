import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://vvyncaimpiuzubhghbxb.supabase.co"
const supabaseAnonKey = "sb_publishable_TiCvW3OVRpVPZGQQuY_hUA_jkT6nOtb"

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

