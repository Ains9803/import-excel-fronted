import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuth } from "../../contex/AuthContext.tsx"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

const schema = z.object({
    email: z.email('Email inválido'),
    password: z.string().min(1, 'Requerido'),
})

type FormData = z.infer<typeof schema>

export default function LoginForm() {
    const { login } = useAuth()
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<FormData>({ resolver: zodResolver(schema) })

    const onSubmit = (data: FormData) => login(data)

    return (
        <Card className="max-w-md mx-auto shadow-xl border-2 border-primary/10 overflow-hidden">
            <div className="gradient-green p-8 text-center">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                </div>
                <CardTitle className="text-2xl font-bold text-white">Bienvenido</CardTitle>
                <p className="text-white/90 mt-2 text-sm">Inicia sesión para continuar</p>
            </div>
            <CardContent className="p-8">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <div className="space-y-2">
                        <Label htmlFor="email" className="text-sm font-semibold">Email</Label>
                        <Input 
                            id="email"
                            type="email" 
                            placeholder="tu@email.com"
                            className="h-11 border-2 focus:border-primary transition-colors"
                            {...register('email')} 
                        />
                        {errors.email && (
                            <p className="text-sm font-medium text-destructive flex items-center gap-1">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                </svg>
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="password" className="text-sm font-semibold">Contraseña</Label>
                        <Input 
                            id="password"
                            type="password" 
                            placeholder="••••••••"
                            className="h-11 border-2 focus:border-primary transition-colors"
                            {...register('password')} 
                        />
                        {errors.password && (
                            <p className="text-sm font-medium text-destructive flex items-center gap-1">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                </svg>
                                {errors.password.message}
                            </p>
                        )}
                    </div>

                    <Button type="submit" className="w-full h-11 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02]">
                        Iniciar Sesión
                    </Button>
                </form>
            </CardContent>
        </Card>
    )
}