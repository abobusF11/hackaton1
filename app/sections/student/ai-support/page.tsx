'use client'

import {useAuthStore} from "@/app/stores/authStore";
import Drawer from "@/components/shared/Drawer";
import {Button} from "@/components/ui/button";
import {LogOut} from "lucide-react";
import {useEffect} from "react";
import Link from "next/link";
import {TasksTable} from "@/components/shared/TasksTable";
import {StudentStatsDashboard} from "@/components/shared/StudentStatsDashboard";
import {AIChatAssistant} from "@/components/shared/AIChatAssistant";

export default function Statistic() {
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
                    {/* Заголовок с кнопкой выхода */}
                    <div className="mb-6 flex justify-between items-start">
                        <div>
                            <h1 className="text-4xl font-bold mb-2">Добро пожаловать, {user.firstName}!</h1>
                            <p className="text-gray-600 text-lg">
                                {user.role === 'TEACHER' ? 'Панель преподавателя' : 'Учебный портал студента'}
                            </p>
                        </div>
                        <Button
                            onClick={logout}
                            variant="outline"
                            className="flex items-center gap-2"
                        >
                            <LogOut className="h-4 w-4" />
                            Выйти
                        </Button>
                    </div>

                    {/* Таблица на всю оставшуюся высоту и ширину */}
                    <div className="flex-1 flex flex-col min-h-0">
                        <AIChatAssistant/>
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