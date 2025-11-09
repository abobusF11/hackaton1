'use client'

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

const scheduleData = [
    {id: 1, day: "Понедельник", time: "09:00 - 10:30", subject: "Математика", group: "Группа 101", room: "Аудитория 301", type: "Лекция"},
    {id: 2, day: "Понедельник", time: "11:00 - 12:30", subject: "Математика", group: "Группа 102", room: "Аудитория 302", type: "Практика"},
    {id: 3, day: "Вторник", time: "09:00 - 10:30", subject: "Физика", group: "Группа 101", room: "Аудитория 201", type: "Лекция"},
    {id: 4, day: "Среда", time: "14:00 - 15:30", subject: "Программирование", group: "Группа 103", room: "Компьютерный класс 1", type: "Лаб. работа"},
    {id: 5, day: "Четверг", time: "10:00 - 11:30", subject: "Математика", group: "Группа 101", room: "Аудитория 301", type: "Семинар"},
    {id: 6, day: "Пятница", time: "13:00 - 14:30", subject: "Физика", group: "Группа 102", room: "Лаборатория 2", type: "Практика"},
]

export function ScheduleTable() {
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
                                День недели
                            </TableHead>
                            <TableHead className="font-semibold text-gray-900">
                                Время
                            </TableHead>
                            <TableHead className="font-semibold text-gray-900">
                                Предмет
                            </TableHead>
                            <TableHead className="font-semibold text-gray-900">
                                Группа
                            </TableHead>
                            <TableHead className="font-semibold text-gray-900">
                                Аудитория
                            </TableHead>
                            <TableHead className="font-semibold text-gray-900">
                                Тип занятия
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {scheduleData.map((schedule, index) => {
                            const getTypeColor = (type: string) => {
                                switch (type) {
                                    case "Лекция":
                                        return "text-blue-600 bg-blue-50";
                                    case "Практика":
                                        return "text-green-600 bg-green-50";
                                    case "Семинар":
                                        return "text-purple-600 bg-purple-50";
                                    case "Лаб. работа":
                                        return "text-orange-600 bg-orange-50";
                                    default:
                                        return "text-gray-600 bg-gray-50";
                                }
                            }

                            const getDayColor = (day: string) => {
                                switch (day) {
                                    case "Понедельник":
                                        return "font-medium text-gray-900";
                                    case "Вторник":
                                        return "font-medium text-gray-900";
                                    case "Среда":
                                        return "font-medium text-gray-900";
                                    case "Четверг":
                                        return "font-medium text-gray-900";
                                    case "Пятница":
                                        return "font-medium text-gray-900";
                                    default:
                                        return "font-medium text-gray-900";
                                }
                            }

                            return (
                                <TableRow
                                    key={schedule.id}
                                    className="hover:bg-gray-50"
                                >
                                    <TableCell className="text-center font-medium text-gray-900">
                                        {index + 1}
                                    </TableCell>
                                    <TableCell className={getDayColor(schedule.day)}>
                                        {schedule.day}
                                    </TableCell>
                                    <TableCell className="font-medium text-gray-900">
                                        {schedule.time}
                                    </TableCell>
                                    <TableCell className="font-medium text-gray-900">
                                        {schedule.subject}
                                    </TableCell>
                                    <TableCell className="font-medium text-gray-900">
                                        {schedule.group}
                                    </TableCell>
                                    <TableCell className="font-medium text-gray-900">
                                        {schedule.room}
                                    </TableCell>
                                    <TableCell>
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(schedule.type)}`}>
                                            {schedule.type}
                                        </span>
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