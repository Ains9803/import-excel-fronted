import {useState} from "react";
import type {ImportError, ImportResult} from "../../types/api.ts";
import {importExcel} from "../../services/api.ts"
import * as React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";

export default function ImportExcel() {
    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [progress, setProgress] = useState<number>(0);
    const [result, setResult] = useState<ImportResult | null>(null);
    const [errors, setErrors] = useState<ImportError[]>([]);

    const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selected = e.target.files?.[0];
        if (!selected) return;
        const isExcel = selected.type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            || selected.type === "application/vnd.ms-excel";

        if (!isExcel) {
            alert('Solamente se permiten archivos en formato .xls/.xlsx');
            return;
        }
        if (selected.size > 10 * 1024 * 1024) {
            alert('El archvo no debe pesar más de 10 MB');
            return;
        }
        setFile(selected);
        setErrors([]);
        setResult(null)
    }

    const onFileUpload = async () => {
        if (!file) return;
        setLoading(true);
        setProgress(0);
        try {
            const resp = await importExcel(file, setProgress);
            setResult(resp)
            setErrors(resp.errors ?? []);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Error desconocido';
            console.error(errorMessage);
            alert('Error al subir el archivo');
        } finally {
            setLoading(false);
        }
    }

    return (
        <Card className="max-w-3xl mx-auto shadow-xl border-2 border-primary/10">
            <CardHeader className="bg-linear-to-r from-primary/5 to-accent/5 border-b">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                    </div>
                    <div>
                        <CardTitle className="text-xl sm:text-2xl text-foreground">Importar Archivo Excel</CardTitle>
                        <p className="text-sm text-muted-foreground mt-1">Sube tu archivo .xlsx o .xls (máx. 10MB)</p>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-6 p-6 sm:p-8">
            <div className="space-y-3">
                <Label htmlFor="file-upload" className="text-base font-semibold">
                    Seleccionar archivo
                </Label>
                <div className="relative">
                    <input
                        id="file-upload"
                        type="file"
                        accept=".xlsx,.xls"
                        onChange={onFileChange}
                        className="flex h-12 w-full rounded-lg border-2 border-dashed border-primary/30 bg-primary/5 px-4 py-3 text-sm ring-offset-background file:border-0 file:bg-primary file:text-primary-foreground file:rounded-md file:px-4 file:py-1.5 file:text-sm file:font-medium file:mr-4 file:cursor-pointer hover:file:bg-primary/90 placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:border-primary disabled:cursor-not-allowed disabled:opacity-50 transition-all cursor-pointer hover:border-primary/50 hover:bg-primary/10"
                    />
                </div>
            </div>

            {file && (
                <div className="flex items-center gap-3 p-4 bg-primary/5 border border-primary/20 rounded-lg">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                        <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-foreground truncate">{file.name}</p>
                        <p className="text-xs text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                    <button
                        onClick={() => setFile(null)}
                        className="text-muted-foreground hover:text-destructive transition-colors"
                        aria-label="Eliminar archivo"
                    >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                    </button>
                </div>
            )}

            <Button
                onClick={onFileUpload}
                disabled={!file || loading}
                className="w-full h-12 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02] disabled:hover:scale-100"
            >
                {loading ? (
                    <span className="flex items-center gap-2">
                        <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Subiendo... {progress}%
                    </span>
                ) : (
                    <span className="flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                        </svg>
                        Importar Excel
                    </span>
                )}
            </Button>

            {loading && (
                <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Progreso</span>
                        <span className="font-semibold text-primary">{progress}%</span>
                    </div>
                    <Progress value={progress} className="w-full h-3" />
                </div>
            )}

            {result && (
                <Alert variant={errors.length > 0 ? "destructive" : "default"} className="border-2">
                    <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${errors.length > 0 ? 'bg-destructive/10' : 'bg-primary/10'}`}>
                            <svg className={`w-6 h-6 ${errors.length > 0 ? 'text-destructive' : 'text-primary'}`} fill="currentColor" viewBox="0 0 20 20">
                                {errors.length > 0 ? (
                                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                ) : (
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                )}
                            </svg>
                        </div>
                        <div className="flex-1">
                            <AlertTitle className="text-lg font-bold mb-2">Importación completada</AlertTitle>
                            <AlertDescription className="space-y-1">
                                <div className="grid grid-cols-2 gap-2 text-sm">
                                    <div className="flex items-center gap-2">
                                        <span className="font-medium">Total filas:</span>
                                        <span className="font-bold">{result.totalRows}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="font-medium">Importadas:</span>
                                        <span className="font-bold text-primary">{result.importedRows}</span>
                                    </div>
                                    {errors.length > 0 && (
                                        <div className="flex items-center gap-2 col-span-2">
                                            <span className="font-medium">Con errores:</span>
                                            <span className="font-bold text-destructive">{errors.length}</span>
                                        </div>
                                    )}
                                </div>
                            </AlertDescription>
                        </div>
                    </div>
                </Alert>
            )}

            {errors.length > 0 && (
                <div className="space-y-4">
                    <div className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-destructive" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        <h2 className="text-lg font-bold text-destructive">Errores de importación</h2>
                    </div>
                    <div className="rounded-lg border-2 border-destructive/20 overflow-hidden">
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow className="bg-destructive/5 hover:bg-destructive/5">
                                        <TableHead className="w-24 font-bold">Fila</TableHead>
                                        <TableHead className="font-bold">Error</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {errors.map((e, i) => (
                                        <TableRow key={i} className="hover:bg-destructive/5">
                                            <TableCell className="font-bold text-destructive">{e.line}</TableCell>
                                            <TableCell className="text-sm">{e.error}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </div>
                </div>
            )}
            </CardContent>
        </Card>
    );
}