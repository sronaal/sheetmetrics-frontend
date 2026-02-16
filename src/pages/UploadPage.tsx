import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from '@/hooks/use-toast';
import api from '@/lib/api';
import { UploadResponse } from '@/types/datasource';

export function UploadPage() {
    const [file, setFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);
    const [dragActive, setDragActive] = useState(false);
    const navigate = useNavigate();

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setFile(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleUpload = async () => {
        if (!file) return;

        setUploading(true);
        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await api.post<UploadResponse>('/data-sources/excel/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            toast({
                title: 'Archivo subido exitosamente',
                description: `Se detectaron ${response.data.sheets.length} hojas`,
            });

            // Navigate to dashboard (in a full implementation, this would show the data)
            navigate('/dashboard');
        } catch (error: any) {
            toast({
                variant: 'destructive',
                title: 'Error al subir archivo',
                description: error.response?.data?.message || 'No se pudo procesar el archivo',
            });
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background">
            <header className="border-b bg-card">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <h1 className="text-2xl font-bold font-display">SheetMetrics</h1>
                    <Button variant="ghost" onClick={() => navigate('/dashboard')}>
                        Volver al Dashboard
                    </Button>
                </div>
            </header>

            <main className="container mx-auto px-4 py-12 max-w-3xl">
                <div className="space-y-6">
                    <div className="text-center">
                        <h2 className="text-3xl font-bold font-display mb-2">
                            Sube tu archivo
                        </h2>
                        <p className="text-muted-foreground">
                            Formatos soportados: .xlsx, .csv (máx. 10MB)
                        </p>
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle>Selecciona tu archivo</CardTitle>
                            <CardDescription>
                                Arrastra y suelta tu archivo o haz clic para seleccionar
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div
                                className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${dragActive ? 'border-primary bg-primary/5' : 'border-border'
                                    }`}
                                onDragEnter={handleDrag}
                                onDragLeave={handleDrag}
                                onDragOver={handleDrag}
                                onDrop={handleDrop}
                            >
                                <input
                                    type="file"
                                    id="file-upload"
                                    className="hidden"
                                    accept=".xlsx,.csv,.xls"
                                    onChange={handleChange}
                                />
                                {file ? (
                                    <div className="space-y-4">
                                        <div className="text-6xl">📄</div>
                                        <div>
                                            <p className="font-semibold">{file.name}</p>
                                            <p className="text-sm text-muted-foreground">
                                                {(file.size / 1024 / 1024).toFixed(2)} MB
                                            </p>
                                        </div>
                                        <div className="flex gap-2 justify-center">
                                            <Button onClick={handleUpload} disabled={uploading}>
                                                {uploading ? 'Subiendo...' : 'Subir Archivo'}
                                            </Button>
                                            <Button
                                                variant="outline"
                                                onClick={() => setFile(null)}
                                            >
                                                Cancelar
                                            </Button>
                                        </div>
                                    </div>
                                ) : (
                                    <label htmlFor="file-upload" className="cursor-pointer">
                                        <div className="text-6xl mb-4">📊</div>
                                        <p className="text-lg font-semibold mb-2">
                                            Haz clic o arrastra tu archivo aquí
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            Excel (.xlsx, .csv) - Máximo 10MB
                                        </p>
                                    </label>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </main>
        </div>
    );
}
