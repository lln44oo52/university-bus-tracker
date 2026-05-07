// المسار: lib/supabase.ts
import { createClient } from '@supabase/supabase-js';

// ضع روابطك هنا مباشرة بين علامات التنصيص (Copy/Paste من Supabase)
const supabaseUrl = 'https://cgpzckknzktzboucdssb.supabase.co/rest/v1/'; 
const supabaseAnonKey = 'sb_publishable_QBjj1NAPatCo_Ofk103dBQ_SioJeU4F';

// التأكد من أن الروابط ليست فارغة
if (supabaseUrl.includes('xxxx')) {
    console.error("⚠️ تنبيه: يرجى وضع روابط Supabase الحقيقية في ملف lib/supabase.ts");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);