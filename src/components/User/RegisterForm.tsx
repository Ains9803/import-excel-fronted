import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuth } from "../../contex/AuthContext.tsx"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

const schema = z.object({
    name: z.string().min(2, 'Mínimo 2 caracteres'),
    email: z.email('Email inválido'),
    password: z.string().min(6, 'Mínimo 6 caracteres'),
})

type FormData = z.infer<typeof schema>

export default function RegisterForm() {
    const { register: registerUser } = useAuth()
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<FormData>({ resolver: zodResolver(schema) })

    const onSubmit = (data: FormData) => registerUser(data)

    return (
        <Card className="max-w-md mx-auto shadow-xl border-2 border-primary/10 overflow-hidden">
            <div className="gradient-green p-8 text-center">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                    </svg>
                </div>
                <CardTitle className="text-2xl font-bold text-white">Crear Cuenta</CardTitle>
                <p className="text-white/90 mt-2 text-sm">Únete y comienza a importar</p>
            </div>
            <CardContent className="p-8">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <div className="space-y-2">
                        <Label htmlFor="name" className="text-sm font-semibold">Nombre completo</Label>
                        <Input 
                            id="name"
                            placeholder="Juan Pérez"
                            className="h-11 border-2 focus:border-primary transition-colors"
                            {...register('name')} 
                        />
                        {errors.name && (
                            <p className="text-sm font-medium text-destructive flex items-center gap-1">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                </svg>
                                {errors.name.message}
                            </p>
                        )}
                    </div>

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
                            placeholder="Mínimo 6 caracteres"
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
                        Crear Cuenta
                    </Button>
                </form>
            </CardContent>
        </Card>
    )
}