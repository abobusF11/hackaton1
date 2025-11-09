// Drawer.tsx
import {Button} from "@/components/ui/button";
import Link from "next/link";
import {useDrawerStore} from "@/app/stores/drawerStore";
import {useAuthStore} from "@/app/stores/authStore";
import { LogOut } from "lucide-react";

export default function Drawer() {
    const {activeSection, setActiveSection} = useDrawerStore();
    const {user, logout} = useAuthStore();

    // Меню для студента
    const studentSections = [
        {name: "Главная", path: "/sections/student/general"},
        {name: "Модульный журнал", path: "https://lk.stankin.ru/"},
        {name: "Рейтинг", path: "/sections/student/rating"},
        {name: "Преподаватели", path: "/sections/student/tutor"},
        {name: "Задания", path: "/sections/student/tasks"},
        {name: "Поднять мотивацию", path: "/sections/student/rofls"},
        {name: "Статистика", path: "/sections/student/statistic"},
        {name: "AI помощник", path: "/sections/student/ai-support"}
    ];

    // Меню для преподавателя
    const teacherSections = [
        {name: "Главная", path: "/sections/teacher/general"},
        {name: "Рейтинг студентов", path: "/sections/teacher/rating-student/"},
        {name: "Журнал", path: "/sections/teacher/student-journal/"},
        {name: "Отработки", path: "/sections/teacher/rewrite/"},
        {name: "Статистика", path: "/sections/teacher/statistic/"},
    ];

    // Выбираем нужные секции в зависимости от роли
    const getSections = () => {
        switch(user?.role) {
            case "STUDENT":
                return studentSections;
            case "TEACHER":
                return teacherSections;
            default:
                return []; // Для неавторизованных пользователей
        }
    };

    const sections = getSections();

    const handleLogout = () => {
        logout(); // Вызываем функцию logout из authStore
    };

    return (
        <div className="w-[300px] h-[calc(100vh-40px)] bg-gray-100 m-5 rounded-lg flex flex-col border border-gray-200">
            {/* Заголовок с информацией о пользователе */}
            <div className="p-4 border-b border-gray-200">
                <div className="text-sm text-gray-600">Добро пожаловать</div>
                <div className="font-semibold text-gray-800">
                    {user?.lastName && user?.firstName
                        ? `${user.lastName} ${user.firstName}`
                        : "Пользователь"
                    }
                </div>
                <div className="text-xs text-gray-500 capitalize">
                    {user?.role === "STUDENT" ? "Студент" :
                        user?.role === "TEACHER" ? "Преподаватель" :
                            user?.role === "ADMIN" ? "Администратор" : "Гость"}
                </div>
            </div>

            <div className="flex flex-col flex-1 justify-between py-5">
                <div className="flex flex-col gap-3 px-5">
                    {sections.length > 0 ? (
                        sections.map((section) => (
                            <Link
                                key={section.name}
                                href={section.path}
                                className="block w-full"
                                onClick={() => setActiveSection(section.name)}
                            >
                                <Button
                                    className={`w-full py-6 text-lg font-medium transition-all ${
                                        activeSection === section.name
                                            ? "bg-blue-600 text-white hover:bg-blue-700"
                                            : "bg-white text-gray-800 hover:bg-gray-200 border border-gray-300"
                                    }`}
                                >
                                    {section.name}
                                </Button>
                            </Link>
                        ))
                    ) : (
                        // Сообщение для неавторизованных пользователей
                        <div className="text-center text-gray-500 py-4">
                            Пожалуйста, авторизуйтесь
                        </div>
                    )}
                </div>

                {/* Настройки и выход */}
                <div className="px-5 space-y-3">
                    {/* Кнопка выхода */}
                    <Button
                        variant="outline"
                        className="w-full py-3 bg-red-50 border-red-200 text-red-600 hover:bg-red-100 hover:text-red-700 flex items-center justify-center gap-2"
                        onClick={handleLogout}
                    >
                        <LogOut size={18} />
                        Выйти
                    </Button>
                </div>
            </div>
        </div>
    );
}