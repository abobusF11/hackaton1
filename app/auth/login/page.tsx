'use client'

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {useAuthStore} from "@/app/stores/authStore";

export default function LoginPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState(false)

    const login = useAuthStore((state) => state.login)
    const router = useRouter()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        setError('')

        const success = await login(email, password)

        if (success) {
            router.push('/')
        } else {
            setError('Неверный email или пароль')
        }

        setIsLoading(false)
    }

    return (
        <div className="min-h-screen flex justify-center items-center">
            <div className="w-[400px] p-6">
                <h1 className="text-2xl font-bold text-center mb-6">Вход в систему</h1>

                {error && (
                    <Alert variant="destructive" className="mb-4">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <Input
                        type="password"
                        placeholder="Пароль"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <Button type="submit" className="w-full" disabled={isLoading}>
                        {isLoading ? 'Вход...' : 'Войти'}
                    </Button>
                </form>

                <div className="text-center mt-4">
                    <Link href="/auth/register" className="text-blue-600 hover:underline">
                        Нет аккаунта? Зарегистрируйтесь
                    </Link>
                </div>
            </div>
        </div>
    )
}