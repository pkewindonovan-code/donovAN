const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://zqlgniuqrjcrjaeoflbe.supabase.co';
const supabaseKey = 'sb_publishable_7PWpJ-A8mZphzXnyWUCtWg_oShN4JXo'; 

const supabase = createClient(supabaseUrl, supabaseKey);

module.exports = supabase;