'use client'

import { Input } from "@/components/ui/input"
import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Combobox, ComboboxOption } from "@/components/shared/combobox"
import { useRouter } from 'next/navigation'
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, CheckCircle2 } from "lucide-react"

const groups: ComboboxOption[] = [
    { value: "idb", label: "ИДБ" },
    { value: "adb", label: "АДБ" },
    { value: "mdb", label: "МДБ" },
    { value: "zdb", label: "ЗДБ" },
    { value: "rdb", label: "РДБ" },
]

const years: ComboboxOption[] = [
    { value: "2019", label: "2019" },
    { value: "2020", label: "2020" },
    { value: "2021", label: "2021" },
    { value: "2022", label: "2022" },
    { value: "2023", label: "2023" },
    { value: "2024", label: "2024" },
    { value: "2025", label: "2025" },
]

const roles: ComboboxOption[] = [
    { value: "student", label: "Студент" },
    { value: "teacher", label: "Преподаватель" },
]

interface FormErrors {
    firstName?: string
    lastName?: string
    email?: string
    password?: string
    group?: string
    year?: string
    role?: string
    general?: string
}

export default function RegisterForm() {
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)
    const [errors, setErrors] = useState<FormErrors>({})
    const [success, setSuccess] = useState(false)

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        patronymic: '',
        group: '',
        year: '',
        role: '',
        email: '',
        password: ''
    })

    const handleInputChange = (field: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }))

        // Очищаем ошибку при изменении поля
        if (errors[field as keyof FormErrors]) {
            setErrors(prev => ({
                ...prev,
                [field]: undefined
            }))
        }
    }

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {}

        if (!formData.firstName.trim()) {
            newErrors.firstName = 'Имя обязательно'
        }

        if (!formData.lastName.trim()) {
            newErrors.lastName = 'Фамилия обязательна'
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email обязателен'
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Некорректный формат email'
        }

        if (!formData.password) {
            newErrors.password = 'Пароль обязателен'
        } else if (formData.password.length < 6) {
            newErrors.password = 'Пароль должен быть не менее 6 символов'
        }

        if (!formData.group) {
            newErrors.group = 'Выберите группу'
        }

        if (!formData.year) {
            newErrors.year = 'Выберите год поступления'
        }

        if (!formData.role) {
            newErrors.role = 'Выберите роль'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!validateForm()) {
            return
        }

        setIsLoading(true)
        setErrors({})

        try {
            const response = await fetch('/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            })

            const data = await response.json()

            if (response.ok) {
                setSuccess(true)
                // Редирект через 2 секунды после успешной регистрации
                setTimeout(() => {
                    router.push('/')
                })
            } else {
                setErrors({
                    general: data.error || 'Произошла ошибка при регистрации'
                })
            }
        } catch (error) {
            setErrors({
                general: 'Ошибка сети. Попробуйте еще раз.'
            })
        } finally {
            setIsLoading(false)
        }
    }

    if (success) {
        return (
            <div className="min-h-screen flex justify-center">
                <div className="w-[400px] mt-10 flex flex-col justify-center">
                    <Alert className="border-green-200 bg-green-50">
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                        <AlertDescription className="text-green-800 mt-2">
                            Регистрация прошла успешно! Перенаправляем на главную страницу...
                        </AlertDescription>
                    </Alert>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen flex justify-center">
            <div className="w-[400px] mt-10 flex flex-col justify-center">
                <h1 className='text-center text-2xl mb-6'>Регистрация</h1>

                {errors.general && (
                    <Alert variant="destructive" className="mb-4">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>
                            {errors.general}
                        </AlertDescription>
                    </Alert>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Input
                            type="text"
                            placeholder="Фамилия *"
                            value={formData.lastName}
                            onChange={(e) => handleInputChange('lastName', e.target.value)}
                            className={errors.lastName ? 'border-red-500' : ''}
                        />
                        {errors.lastName && (
                            <p className="text-sm text-red-500">{errors.lastName}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Input
                            type="text"
                            placeholder="Имя *"
                            value={formData.firstName}
                            onChange={(e) => handleInputChange('firstName', e.target.value)}
                            className={errors.firstName ? 'border-red-500' : ''}
                        />
                        {errors.firstName && (
                            <p className="text-sm text-red-500">{errors.firstName}</p>
                        )}
                    </div>

                    <Input
                        type="text"
                        placeholder="Отчество"
                        value={formData.patronymic}
                        onChange={(e) => handleInputChange('patronymic', e.target.value)}
                    />

                    <div className="space-y-2">
                        <Combobox
                            options={roles}
                            value={formData.role}
                            onValueChange={(value) => handleInputChange('role', value)}
                            className={errors.role ? 'border-red-500' : ''}
                            placeholder="Выберите должность"
                        />
                        {errors.role && (
                            <p className="text-sm text-red-500">{errors.role}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Combobox
                            options={groups}
                            value={formData.group}
                            onValueChange={(value) => handleInputChange('group', value)}
                            className={errors.group ? 'border-red-500' : ''}
                            placeholder="Выберите направление"
                        />
                        {errors.group && (
                            <p className="text-sm text-red-500">{errors.group}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Combobox
                            options={years}
                            value={formData.year}
                            onValueChange={(value) => handleInputChange('year', value)}
                            className={errors.year ? 'border-red-500' : ''}
                            placeholder="Выберите год поступления"
                        />
                        {errors.year && (
                            <p className="text-sm text-red-500">{errors.year}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Input
                            type="email"
                            placeholder="Email *"
                            value={formData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            className={errors.email ? 'border-red-500' : ''}
                        />
                        {errors.email && (
                            <p className="text-sm text-red-500">{errors.email}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Input
                            type="password"
                            placeholder="Пароль *"
                            value={formData.password}
                            onChange={(e) => handleInputChange('password', e.target.value)}
                            className={errors.password ? 'border-red-500' : ''}
                        />
                        {errors.password && (
                            <p className="text-sm text-red-500">{errors.password}</p>
                        )}
                    </div>

                    <Button
                        type="submit"
                        className="w-full"
                        disabled={isLoading}
                    >
                        {isLoading ? 'Регистрация...' : 'Зарегистрироваться'}
                    </Button>
                </form>
            </div>
        </div>
    )
}