'use client'

import {Button} from "@/components/ui/button"
import Link from "next/link"
import {useEffect} from "react"
import {useAuthStore} from "@/app/stores/authStore";
import Drawer from "@/components/shared/Drawer";
import {LogOut} from "lucide-react";

export default function Home() {
    const {user, isLoading, checkAuth, logout} = useAuthStore()

    useEffect(() => {
        checkAuth()
    }, [checkAuth])
    console.log(user)

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-lg">Загрузка...</div>
            </div>
        )
    }

    if (user) {
        return (
            <div className="flex h-screen">
                <Drawer/>
                <div className="flex-1 flex flex-col p-5">

                    {/* Приветственное сообщение по центру */}
                    <div className="flex-1 flex items-center justify-center">
                        <div className="text-center max-w-2xl">
                            <h2 className="text-3xl font-bold mb-6">Добро пожаловать в систему Аня Мак!</h2>
                            <div className="bg-white rounded-lg shadow-sm border p-8 mb-6">
                                <h3 className="text-xl font-semibold mb-4">Информация о пользователе</h3>
                                <div className="space-y-3 text-left">
                                    <div className="flex justify-between border-b pb-2">
                                        <span className="font-medium">Имя:</span>
                                        <span>{user.firstName}</span>
                                    </div>
                                    <div className="flex justify-between border-b pb-2">
                                        <span className="font-medium">Фамилия:</span>
                                        <span>{user.lastName}</span>
                                    </div>
                                    <div className="flex justify-between border-b pb-2">
                                        <span className="font-medium">Email:</span>
                                        <span>{user.email}</span>
                                    </div>
                                    <div className="flex justify-between border-b pb-2">
                                        <span className="font-medium">Роль:</span>
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                            user.role === 'TEACHER'
                                                ? 'bg-blue-100 text-blue-800'
                                                : 'bg-green-100 text-green-800'
                                        }`}>
                                            {user.role === 'TEACHER' ? 'Преподаватель' : 'Студент'}
                                        </span>
                                    </div>
                                    {user.group && (
                                        <div className="flex justify-between border-b pb-2">
                                            <span className="font-medium">Группа:</span>
                                            <span>{user.group}</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <p className="text-gray-600 text-lg">
                                Используйте панель навигации слева для перехода к различным разделам системы.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen flex flex-col items-center justify-center">
            <h1 className="text-4xl font-bold mb-8">Главная страница</h1>
            <p className="text-lg mb-8">Добро пожаловать в систему Аня Мак!</p>
            <div className="space-x-4">
                <Button asChild>
                    <Link href="/auth/register">
                        Регистрация
                    </Link>
                </Button>
                <Button variant="outline" asChild>
                    <Link href="/auth/login">
                        Вход
                    </Link>
                </Button>
            </div>
        </div>
    )
}