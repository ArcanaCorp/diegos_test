'use client';

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { db } from "@/libs/supabase";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { messages } from "../helpers/auth.helper";

export default function LoginForm () {

    const router = useRouter();
    const [ email, setEmail ] = useState('')
    const [ password, setPassword ] = useState('')
    const [ loading, setLoading ] = useState(false)

    const handleSubmit = async (e) => {
        
        e.preventDefault();

        if (loading) return;
        
        if (!email.trim() || !password) return toast.warning('Completa los campos requeridos para continuar.')

        setLoading(true);

        try {
            
            const { error } = await db.auth.signInWithPassword({
                email: email.trim(),
                password,
            });

            if (error) throw error;

            toast.success('Sesión iniciada correctamente');

            router.replace('/dashboard');
            router.refresh();

        } catch (error) {
            console.error('Error de autenticación:', error);
            toast.error(messages[error.code] || 'No fue posible iniciar sesión.', { description: error.code ? undefined : error.message });
        } finally {
            setLoading(false);
        }

    }

    return (
        <main className='main'>
            <div className='content'>
                <img src='./logo.png' className='logo' alt='Logo de Diegos' />
                <form className='card' onSubmit={handleSubmit}>
                    <Input label="Correo electrónico" type="email" placeholder="Ingresa tu correo electrónico" value={email} onChange={setEmail} disabled={loading} autoComplete="username" required/>
                    <Input label="Contraseña" type="password" placeholder="Ingresa tu contraseña" value={password} onChange={setPassword} disabled={loading} autoComplete="current-password" required/>
                    <Button type='submit' fullWidth loading={loading} disabled={loading}>Inicar Sesión</Button>
                </form>
                <p className='text-xs text-center uppercase font-medium'>Sistema de gestión · Diego's</p>
            </div>
        </main>
    )
}