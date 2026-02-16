import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

export function LandingPage() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
            {/* Header/Nav */}
            <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <h1 className="text-2xl font-bold font-display">SheetMetrics</h1>
                    <div className="flex gap-2">
                        <Button variant="ghost" onClick={() => navigate('/login')}>
                            Iniciar Sesión
                        </Button>
                        <Button onClick={() => navigate('/register')}>
                            Comenzar Gratis
                        </Button>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="container mx-auto px-4 py-20 md:py-32">
                <div className="max-w-4xl mx-auto text-center space-y-8">
                    <h2 className="text-4xl md:text-6xl font-bold font-display leading-tight">
                        Transforma tus{' '}
                        <span className="text-primary">datos de Excel</span>
                        {' '}en insights accionables
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Sube tus archivos Excel o conecta Google Sheets y obtén dashboards interactivos
                        con análisis impulsados por inteligencia artificial en segundos
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button size="lg" onClick={() => navigate('/register')}>
                            Comenzar Ahora
                        </Button>
                        <Button size="lg" variant="outline" onClick={() => navigate('/login')}>
                            Ver Demo
                        </Button>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="container mx-auto px-4 py-20 bg-muted/30">
                <div className="max-w-6xl mx-auto">
                    <h3 className="text-3xl font-bold font-display text-center mb-12">
                        Todo lo que necesitas para analizar tus datos
                    </h3>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="p-6 bg-card rounded-lg shadow-sm">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                                📊
                            </div>
                            <h4 className="font-semibold text-lg mb-2">Dashboards Automáticos</h4>
                            <p className="text-muted-foreground">
                                KPIs, gráficos y tablas generados automáticamente desde tus datos
                            </p>
                        </div>
                        <div className="p-6 bg-card rounded-lg shadow-sm">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                                🤖
                            </div>
                            <h4 className="font-semibold text-lg mb-2">Insights con IA</h4>
                            <p className="text-muted-foreground">
                                Descubre tendencias y patrones ocultos en tus datos con análisis inteligente
                            </p>
                        </div>
                        <div className="p-6 bg-card rounded-lg shadow-sm">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                                ⚡
                            </div>
                            <h4 className="font-semibold text-lg mb-2">Rápido y Fácil</h4>
                            <p className="text-muted-foreground">
                                Sube tu archivo y obtén resultados en segundos. Sin configuración complicada
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="container mx-auto px-4 py-20">
                <div className="max-w-3xl mx-auto text-center space-y-6">
                    <h3 className="text-3xl font-bold font-display">
                        ¿Listo para comenzar?
                    </h3>
                    <p className="text-xl text-muted-foreground">
                        Únete a miles de usuarios que ya están tomando mejores decisiones con sus datos
                    </p>
                    <Button size="lg" onClick={() => navigate('/register')}>
                        Crear Cuenta Gratis
                    </Button>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t bg-muted/30">
                <div className="container mx-auto px-4 py-8 text-center text-sm text-muted-foreground">
                    © 2026 SheetMetrics. Todos los derechos reservados.
                </div>
            </footer>
        </div>
    );
}
