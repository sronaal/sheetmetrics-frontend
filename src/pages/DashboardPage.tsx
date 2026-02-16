import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';

export function DashboardPage() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-background">
            {/* Top Bar */}
            <header className="border-b bg-card sticky top-0 z-50">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold font-display">SheetMetrics</h1>
                        <p className="text-sm text-muted-foreground">
                            Bienvenido, {user?.firstName}
                        </p>
                    </div>
                    <div className="flex items-center gap-4">
                        <Button variant="outline" onClick={() => navigate('/upload')}>
                            Subir Archivo
                        </Button>
                        <Button variant="ghost" onClick={logout}>
                            Cerrar Sesión
                        </Button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-8">
                <div className="space-y-6">
                    <div>
                        <h2 className="text-3xl font-bold font-display mb-2">
                            Tu Dashboard
                        </h2>
                        <p className="text-muted-foreground">
                            Gestiona tus proyectos y analiza tus datos
                        </p>
                    </div>

                    {/* Empty State */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Comienza tu primer análisis</CardTitle>
                            <CardDescription>
                                Sube un archivo Excel o conecta tus Google Sheets para comenzar
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Button onClick={() => navigate('/upload')}>
                                    📊 Subir Archivo Excel
                                </Button>
                                <Button variant="outline">
                                    📈 Conectar Google Sheets
                                </Button>
                            </div>
                            <div className="bg-muted/30 p-6 rounded-lg">
                                <h4 className="font-semibold mb-2">¿Qué puedes hacer?</h4>
                                <ul className="space-y-2 text-sm text-muted-foreground">
                                    <li>✓ Subir archivos Excel (.xlsx, .csv) hasta 10MB</li>
                                    <li>✓ Generar dashboards automáticos con KPIs y gráficos</li>
                                    <li>✓ Obtener insights con inteligencia artificial</li>
                                    <li>✓ Gestionar múltiples proyectos</li>
                                </ul>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </main>
        </div>
    );
}
