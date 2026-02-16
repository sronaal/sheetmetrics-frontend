import { RegisterForm } from '@/components/auth/RegisterForm';

export function RegisterPage() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background to-muted p-4">
            <div className="w-full max-w-md">
                <div className="mb-8 text-center">
                    <h1 className="text-4xl font-bold font-display mb-2">SheetMetrics</h1>
                    <p className="text-muted-foreground">
                        Cominza hoy mismo a analizar tus datos
                    </p>
                </div>
                <RegisterForm />
            </div>
        </div>
    );
}
