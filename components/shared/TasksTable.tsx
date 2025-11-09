    'use client'

    import {
        Table,
        TableBody,
        TableCell,
        TableHead,
        TableHeader,
        TableRow,
    } from "@/components/ui/table"

    const tasksData = [
        {id: 1, subject: "Математика", task: "Интегралы", lvl: "Сложный", deadline: "2024-01-15", status: "выполнено", progress: 75},
        {id: 2, subject: "Физика", task: "Законы Ньютона", lvl: "Средний", deadline: "2024-01-20", status: "выполнено", progress: 45},
        {id: 3, subject: "Программирование", task: "React компоненты", lvl: "Высокий", deadline: "2024-01-10", status: "выполнено", progress: 90},
        {id: 4, subject: "История", task: "Вторая мировая война", lvl: "Легкий", deadline: "2024-01-25", status: "долг", progress: 30},
        {id: 5, subject: "Английский", task: "Неправильные глаголы", lvl: "Средний", deadline: "2024-01-18", status: "выполнено", progress: 60},
    ]

    export function TasksTable() {
        return (
            <div className="w-full h-full border border-gray-200 rounded-lg bg-white flex flex-col">
                <div className="flex-1 overflow-auto">
                    <Table>
                        <TableHeader className="bg-gray-50 sticky top-0">
                            <TableRow>
                                <TableHead className="w-16 text-center font-semibold text-gray-900">
                                    №
                                </TableHead>
                                <TableHead className="font-semibold text-gray-900">
                                    Предмет
                                </TableHead>
                                <TableHead className="font-semibold text-gray-900">
                                    Задание
                                </TableHead>
                                <TableHead className="font-semibold text-gray-900">
                                    Сложность
                                </TableHead>
                                <TableHead className="font-semibold text-gray-900">
                                    Статус
                                </TableHead>
                                <TableHead className="font-semibold text-gray-900">
                                    Дедлайн
                                </TableHead>
                                <TableHead className="font-semibold text-gray-900">
                                    Прогресс
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {tasksData.map((task, index) => {
                                const getLevelColor = (level: string) => {
                                    switch (level) {
                                        case "Легкий":
                                            return "text-green-600 bg-green-50";
                                        case "Средний":
                                            return "text-yellow-600 bg-yellow-50";
                                        case "Сложный":
                                            return "text-orange-600 bg-orange-50";
                                        case "Высокий":
                                            return "text-red-600 bg-red-50";
                                        default:
                                            return "text-gray-600 bg-gray-50";
                                    }
                                }

                                const getProgressColor = (progress: number) => {
                                    if (progress >= 80) return "bg-green-500";
                                    if (progress >= 60) return "bg-blue-500";
                                    if (progress >= 40) return "bg-yellow-500";
                                    if (progress >= 20) return "bg-orange-500";
                                    return "bg-red-500";
                                }

                                const formatDate = (dateString: string) => {
                                    const date = new Date(dateString);
                                    return date.toLocaleDateString('ru-RU');
                                }

                                return (
                                    <TableRow
                                        key={task.id}
                                        className="hover:bg-gray-50"
                                    >
                                        <TableCell className="text-center font-medium text-gray-900">
                                            {index + 1}
                                        </TableCell>
                                        <TableCell className="font-medium text-gray-900">
                                            {task.subject}
                                        </TableCell>
                                        <TableCell className="font-medium text-gray-900">
                                            {task.task}
                                        </TableCell>
                                        <TableCell>
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(task.lvl)}`}>
                                                {task.lvl}
                                            </span>
                                        </TableCell>
                                        <TableCell>
                                            <span>
                                                {task.status}
                                            </span>
                                        </TableCell>
                                        <TableCell className="font-medium text-gray-900">
                                            {formatDate(task.deadline)}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center justify-between space-x-2">
                                                <span className="font-medium text-gray-900 w-8">
                                                    {task.progress}%
                                                </span>
                                                <div className="flex-1 bg-gray-200 rounded-full h-2">
                                                    <div
                                                        className={`h-2 rounded-full ${getProgressColor(task.progress)}`}
                                                        style={{ width: `${task.progress}%` }}
                                                    />
                                                </div>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                )
                            })}
                        </TableBody>
                    </Table>
                </div>
            </div>
        )
    }