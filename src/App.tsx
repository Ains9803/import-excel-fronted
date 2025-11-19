import './App.css'
import ImportExcel from "./components/Import/ImportExcel.tsx";
import {useAuth} from "./contex/AuthContext.tsx";
import {useState} from "react";
import LoginForm from "./components/User/LoginForm.tsx";
import RegisterForm from "./components/User/RegisterForm.tsx";
import { Button } from "@/components/ui/button";

function App() {
    const {user, logout} = useAuth();
    const [showRegister, setShowRegister] = useState(false);
    
    if (!user) {
        return (
            <div className="fixed inset-0 gradient-green-light flex items-center justify-center p-4 overflow-y-auto">
                <div className="w-full max-w-md space-y-6 my-8">
                    {showRegister ? <RegisterForm/> : <LoginForm/>}
                    <div className="text-center">
                        <button
                            onClick={() => setShowRegister((s: boolean) => !s)}
                            className="auth-toggle-link"
                        >
                            {showRegister ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate'}
                        </button>
                    </div>
                </div>
            </div>
        )
    }
    
    return (
        <div className="flex flex-col h-screen bg-background">
            <header className="gradient-green shadow-lg border-b border-primary/20 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                        </div>
                        <h1 className="text-xl sm:text-2xl font-bold text-white">Importar Excel</h1>
                    </div>
                    <div className="flex items-center gap-3 sm:gap-4">
                        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-2 rounded-lg">
                            <svg className="w-4 h-4 text-white/80" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                            </svg>
                            <span className="text-sm font-medium text-white">{user?.email || 'usuario@ejemplo.com'}</span>
                        </div>
                        <Button 
                            variant="secondary" 
                            onClick={logout} 
                            size="sm"
                            className="bg-white/20 hover:bg-white/30 text-white border-white/30 backdrop-blur-sm transition-all duration-200 hover:scale-105"
                        >
                            Cerrar sesión
                        </Button>
                    </div>
                </div>
            </header>

            <main className="flex-1 overflow-y-auto">
                <div className="max-w-7xl mx-auto p-6 sm:p-8 lg:p-10">
                    <ImportExcel/>
                </div>
            </main>
        </div>
    )
}

export default App
