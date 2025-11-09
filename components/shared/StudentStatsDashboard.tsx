'use client'

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    LineChart,
    Line
} from 'recharts'

// Иконки
import {
    BookOpen,
    CheckCircle,
    FileText,
    TrendingUp,
    Calendar,
    Target,
    Award,
    Clock
} from "lucide-react"

// Данные для графиков
const weeklyProgressData = [
    { day: 'Пн', completed: 4, planned: 6 },
    { day: 'Вт', completed: 6, planned: 6 },
    { day: 'Ср', completed: 3, planned: 5 },
    { day: 'Чт', completed: 5, planned: 5 },
    { day: 'Пт', completed: 7, planned: 8 },
    { day: 'Сб', completed: 2, planned: 4 },
    { day: 'Вс', completed: 1, planned: 2 },
]

const subjectDistributionData = [
    { name: 'Математика', value: 35 },
    { name: 'Программирование', value: 25 },
    { name: 'Базы данных', value: 20 },
    { name: 'Сети', value: 15 },
    { name: 'Иностранный язык', value: 5 },
]

const monthlyTrendData = [
    { week: '1 нед', score: 7.2 },
    { week: '2 нед', score: 7.8 },
    { week: '3 нед', score: 8.1 },
    { week: '4 нед', score: 8.5 },
]

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8']

export function StudentStatsDashboard() {
    const currentUserStats = {
        fullName: "Иванов Иван Иванович",
        completedHomeworks: 12,
        totalHomeworks: 15,
        completedLabs: 8,
        totalLabs: 10,
        averageScore: 8.5,
        monthlyProgress: 15,
        attendance: 95,
        streak: 6,
        totalStudyHours: 42,
        upcomingDeadlines: 3
    }

    const homeworkProgress = (currentUserStats.completedHomeworks / currentUserStats.totalHomeworks) * 100
    const labProgress = (currentUserStats.completedLabs / currentUserStats.totalLabs) * 100

    return (
        <div className="space-y-6">
            {/* Заголовок с общей информацией */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Средний балл</CardTitle>
                        <TrendingUp className="h-4 w-4 text-green-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">{currentUserStats.averageScore}</div>
                        <p className="text-xs text-muted-foreground">
                            +{currentUserStats.monthlyProgress}% за месяц
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Домашние задания</CardTitle>
                        <BookOpen className="h-4 w-4 text-blue-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {currentUserStats.completedHomeworks}/{currentUserStats.totalHomeworks}
                        </div>
                        <Progress value={homeworkProgress} className="mt-2" />
                        <p className="text-xs text-muted-foreground mt-1">
                            {Math.round(homeworkProgress)}% выполнено
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Лабораторные</CardTitle>
                        <FileText className="h-4 w-4 text-orange-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {currentUserStats.completedLabs}/{currentUserStats.totalLabs}
                        </div>
                        <Progress value={labProgress} className="mt-2" />
                        <p className="text-xs text-muted-foreground mt-1">
                            {Math.round(labProgress)}% сдано
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Активность</CardTitle>
                        <Target className="h-4 w-4 text-purple-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{currentUserStats.streak} дн</div>
                        <p className="text-xs text-muted-foreground">
                            {currentUserStats.attendance}% посещаемость
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Основные графики */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Прогресс по неделям */}
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Прогресс за неделю</CardTitle>
                        <CardDescription>
                            Выполненные vs запланированные задания
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={weeklyProgressData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="day" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="completed" fill="#0088FE" name="Выполнено" />
                                <Bar dataKey="planned" fill="#00C49F" name="Запланировано" />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Распределение по предметам */}
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Распределение по предметам</CardTitle>
                        <CardDescription>
                            Время, затраченное на изучение
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={subjectDistributionData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    dataKey="value"
                                >
                                    {subjectDistributionData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>

            {/* Дополнительная статистика */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Тренд успеваемости */}
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Динамика успеваемости</CardTitle>
                        <CardDescription>
                            Средний балл по неделям
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={200}>
                            <LineChart data={monthlyTrendData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="week" />
                                <YAxis domain={[6, 10]} />
                                <Tooltip />
                                <Line
                                    type="monotone"
                                    dataKey="score"
                                    stroke="#0088FE"
                                    strokeWidth={2}
                                    name="Средний балл"
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Достижения */}
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Достижения</CardTitle>
                        <CardDescription>
                            Ваши учебные достижения
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                                <Award className="h-4 w-4 text-yellow-600" />
                                <span className="text-sm">Неделя продуктивности</span>
                            </div>
                            <Badge variant="secondary">Получено</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                                <CheckCircle className="h-4 w-4 text-green-600" />
                                <span className="text-sm">Все задания сданы вовремя</span>
                            </div>
                            <Badge variant="secondary">Получено</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                                <TrendingUp className="h-4 w-4 text-blue-600" />
                                <span className="text-sm">Улучшение успеваемости</span>
                            </div>
                            <Badge variant="outline">В процессе</Badge>
                        </div>
                    </CardContent>
                </Card>

                {/* Ближайшие дедлайны */}
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Ближайшие дедлайны</CardTitle>
                        <CardDescription>
                            Предстоящие задания и работы
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium">Лабораторная по БД</p>
                                <p className="text-xs text-muted-foreground">Завтра, 14:00</p>
                            </div>
                            <Badge variant="destructive">Срочно</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium">Домашнее задание</p>
                                <p className="text-xs text-muted-foreground">2 дня</p>
                            </div>
                            <Badge variant="default">Средний</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium">Проект по программированию</p>
                                <p className="text-xs text-muted-foreground">5 дней</p>
                            </div>
                            <Badge variant="secondary">Низкий</Badge>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}