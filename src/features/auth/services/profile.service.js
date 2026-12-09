import 'server-only';

import { createSupabaseServerClient } from '@/libs/supabase.server';

export async function getCurrentProfile() {
    const supabase = await createSupabaseServerClient();

    const {
        data: { user },
        error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
        return {
            user: null,
            profile: null,
        };
    }

    const { data: profile, error } = await supabase
        .from('profiles')
        .select(`
            id,
            company_id,
            full_name,
            email,
            role,
            store_id,
            is_active
        `)
        .eq('id', user.id)
        .maybeSingle();

    if (error) {
        console.error('Error obteniendo perfil:', error);

        return {
            user,
            profile: null,
        };
    }

    return {
        user,
        profile,
    };
}