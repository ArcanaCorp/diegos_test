import '@/features/auth/styles/login.css';
import { redirect } from 'next/navigation';
import LoginForm from '@/features/auth/components/LoginForm';
import { getCurrentProfile } from '@/features/auth/services/profile.service';

export default async function Page () {

    const { user, profile } = await getCurrentProfile();

    if ( user && profile && profile.is_active && ['admin', 'ventas'].includes(profile.role)) {
        redirect('/dashboard');
    }


    return <LoginForm/>;
}