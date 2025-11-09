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
import {
    Users,
    BookOpen,
    CheckCircle,
    Clock,
    TrendingUp,
    AlertCircle,
    Award,
    FileText,
    GraduationCap,
    Target,
    BarChart3
} from "lucide-react"

// Данные для графиков
const studentPerformanceData = [
    { subject: 'Математика', excellent: 12, good: 8, satisfactory: 5, unsatisfactory: 2 },
    { subject: 'Программирование', excellent: 15, good: 10, satisfactory: 3, unsatisfactory: 1 },
    { subject: 'Базы данных', excellent: 8, good: 12, satisfactory: 6, unsatisfactory: 1 },
    { subject: 'Сети', excellent: 10, good: 9, satisfactory: 7, unsatisfactory: 2 },
]

const subjectDistributionData = [
    { name: 'Лекции', value: 40 },
    { name: 'Практики', value: 35 },
    { name: 'Лабораторные', value: 20 },
    { name: 'Консультации', value: 5 },
]

const monthlyAttendanceData = [
    { week: '1 нед', attendance: 85, completed: 78 },
    { week: '2 нед', attendance: 88, completed: 82 },
    { week: '3 нед', attendance: 92, completed: 85 },
    { week: '4 нед', attendance: 90, completed: 88 },
]

const assignmentStatusData = [
    { type: 'Сдано вовремя', value: 65 },
    { type: 'Сдано с опозданием', value: 20 },
    { type: 'На проверке', value: 10 },
    { type: 'Не сдано', value: 5 },
]

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8']
const PERFORMANCE_COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#EF4444']

export function TeacherStatsDashboard() {
    const teacherStats = {
        totalStudents: 45,
        activeCourses: 4,
        averageAttendance: 88.7,
        assignmentsChecked: 128,
        pendingAssignments: 12,
        averageScore: 8.2,
        consultationsThisMonth: 8,
        upcomingDeadlines: 5
    }

    return (
        <div className="space-y-6">
            {/* Основные метрики */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Студентов</CardTitle>
                        <Users className="h-4 w-4 text-blue-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{teacherStats.totalStudents}</div>
                        <p className="text-xs text-muted-foreground">
                            +2 в этом семестре
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Посещаемость</CardTitle>
                        <TrendingUp className="h-4 w-4 text-green-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">{teacherStats.averageAttendance}%</div>
                        <Progress value={teacherStats.averageAttendance} className="mt-2" />
                        <p className="text-xs text-muted-foreground mt-1">
                            Средняя по курсам
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Проверено работ</CardTitle>
                        <CheckCircle className="h-4 w-4 text-orange-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{teacherStats.assignmentsChecked}</div>
                        <div className="flex items-center space-x-2 mt-1">
                            <Badge variant="destructive" className="text-xs">
                                <AlertCircle className="h-3 w-3 mr-1" />
                                {teacherStats.pendingAssignments} ждут
                            </Badge>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Активные курсы</CardTitle>
                        <BookOpen className="h-4 w-4 text-purple-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{teacherStats.activeCourses}</div>
                        <p className="text-xs text-muted-foreground">
                            {teacherStats.upcomingDeadlines} дедлайнов
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Основные графики */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Успеваемость по предметам */}
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle className="flex items-center">
                            <BarChart3 className="h-5 w-5 mr-2 text-blue-500" />
                            Успеваемость по предметам
                        </CardTitle>
                        <CardDescription>
                            Распределение оценок по дисциплинам
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={studentPerformanceData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="subject" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="excellent" fill="#10B981" name="Отлично" />
                                <Bar dataKey="good" fill="#3B82F6" name="Хорошо" />
                                <Bar dataKey="satisfactory" fill="#F59E0B" name="Удовлетворительно" />
                                <Bar dataKey="unsatisfactory" fill="#EF4444" name="Неудовлетворительно" />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Статус заданий */}
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle className="flex items-center">
                            <FileText className="h-5 w-5 mr-2 text-green-500" />
                            Статус заданий
                        </CardTitle>
                        <CardDescription>
                            Распределение сданных работ
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={assignmentStatusData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    dataKey="value"
                                >
                                    {assignmentStatusData.map((entry, index) => (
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
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Динамика посещаемости */}
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle className="flex items-center">
                            <TrendingUp className="h-5 w-5 mr-2 text-purple-500" />
                            Динамика за месяц
                        </CardTitle>
                        <CardDescription>
                            Посещаемость и выполнение работ
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={200}>
                            <LineChart data={monthlyAttendanceData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="week" />
                                <YAxis domain={[70, 100]} />
                                <Tooltip />
                                <Line
                                    type="monotone"
                                    dataKey="attendance"
                                    stroke="#0088FE"
                                    strokeWidth={2}
                                    name="Посещаемость %"
                                />
                                <Line
                                    type="monotone"
                                    dataKey="completed"
                                    stroke="#00C49F"
                                    strokeWidth={2}
                                    name="Выполнение %"
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Распределение времени */}
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle className="flex items-center">
                            <Clock className="h-5 w-5 mr-2 text-orange-500" />
                            Распределение времени
                        </CardTitle>
                        <CardDescription>
                            По типам учебной деятельности
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={200}>
                            <PieChart>
                                <Pie
                                    data={subjectDistributionData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                    outerRadius={60}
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

                {/* Ближайшие события */}
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle className="flex items-center">
                            <Target className="h-5 w-5 mr-2 text-red-500" />
                            Ближайшие события
                        </CardTitle>
                        <CardDescription>
                            Дедлайны и мероприятия
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium">Экзамен по БД</p>
                                <p className="text-xs text-muted-foreground">Завтра, 10:00</p>
                            </div>
                            <Badge variant="destructive">Срочно</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium">Проверка лаб</p>
                                <p className="text-xs text-muted-foreground">2 дня</p>
                            </div>
                            <Badge variant="default">12 работ</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium">Консультация</p>
                                <p className="text-xs text-muted-foreground">Пятница, 14:00</p>
                            </div>
                            <Badge variant="secondary">5 студентов</Badge>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Статистика по курсам */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center">
                        <GraduationCap className="h-5 w-5 mr-2 text-indigo-500" />
                        Статистика по курсам
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="space-y-2 text-center">
                            <div className="text-2xl font-bold text-green-600">92%</div>
                            <div className="text-sm text-muted-foreground">Математика</div>
                            <Progress value={92} className="h-2" />
                        </div>
                        <div className="space-y-2 text-center">
                            <div className="text-2xl font-bold text-blue-600">88%</div>
                            <div className="text-sm text-muted-foreground">Программирование</div>
                            <Progress value={88} className="h-2" />
                        </div>
                        <div className="space-y-2 text-center">
                            <div className="text-2xl font-bold text-yellow-600">85%</div>
                            <div className="text-sm text-muted-foreground">Базы данных</div>
                            <Progress value={85} className="h-2" />
                        </div>
                        <div className="space-y-2 text-center">
                            <div className="text-2xl font-bold text-purple-600">90%</div>
                            <div className="text-sm text-muted-foreground">Сети</div>
                            <Progress value={90} className="h-2" />
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}