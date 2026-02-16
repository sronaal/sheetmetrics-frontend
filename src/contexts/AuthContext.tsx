import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import api from '@/lib/api';
import { User, AuthResponse, LoginRequest, RegisterRequest } from '@/types/auth';
import { toast } from '@/hooks/use-toast';

interface AuthContextType {
    user: User | null;
    loading: boolean;
    login: (credentials: LoginRequest) => Promise<void>;
    register: (data: RegisterRequest) => Promise<void>;
    logout: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check if user is already logged in
        const storedUser = localStorage.getItem('user');
        const token = localStorage.getItem('token');

        if (storedUser && token) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = async (credentials: LoginRequest) => {
        try {
            const response = await api.post<AuthResponse>('/auth/login', credentials);
            const { access_token, user } = response.data;

            localStorage.setItem('token', access_token);
            localStorage.setItem('user', JSON.stringify(user));
            setUser(user);

            toast({
                title: 'Inicio de sesión exitoso',
                description: `Bienvenido, ${user.firstName}!`,
            });
        } catch (error: any) {
            toast({
                variant: 'destructive',
                title: 'Error de inicio de sesión',
                description: error.response?.data?.message || 'Credenciales inválidas',
            });
            throw error;
        }
    };

    const register = async (data: RegisterRequest) => {
        try {
            const response = await api.post<AuthResponse>('/auth/register', data);
            const { access_token, user } = response.data;

            localStorage.setItem('token', access_token);
            localStorage.setItem('user', JSON.stringify(user));
            setUser(user);

            toast({
                title: 'Registro exitoso',
                description: `Bienvenido, ${user.firstName}!`,
            });
        } catch (error: any) {
            toast({
                variant: 'destructive',
                title: 'Error de registro',
                description: error.response?.data?.message || 'No se pudo crear la cuenta',
            });
            throw error;
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        toast({
            title: 'Sesión cerrada',
            description: 'Has cerrado sesión exitosamente',
        });
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                register,
                logout,
                isAuthenticated: !!user,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
