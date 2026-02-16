import { LoginForm } from '@/components/auth/LoginForm';

export function LoginPage() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background to-muted p-4">
            <div className="w-full max-w-md">
                <div className="mb-8 text-center">
                    <h1 className="text-4xl font-bold font-display mb-2">SheetMetrics</h1>
                    <p className="text-muted-foreground">
                        Analiza tus datos con inteligencia artificial
                    </p>
                </div>
                <LoginForm />
            </div>
        </div>
    );
}
