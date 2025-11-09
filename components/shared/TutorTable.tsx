'use client'

import { useState } from 'react'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

const teachersData = [
    {id: 1, initial: "А.И. Петров", cafedra: "Высшей математики", room: "301", phoneNumber: "+7 (495) 111-22-33", email: "petrov@university.ru", schedule: "Пн-Пт 9:00-17:00"},
    {id: 2, initial: "М.С. Иванова", cafedra: "Теоретической физики", room: "215", phoneNumber: "+7 (495) 111-22-34", email: "ivanova@university.ru", schedule: "Пн-Ср-Пт 10:00-16:00"},
    {id: 3, initial: "С.В. Сидоров", cafedra: "Информатики и программирования", room: "418", phoneNumber: "+7 (495) 111-22-35", email: "sidorov@university.ru", schedule: "Вт-Чт 9:00-18:00"},
    {id: 4, initial: "Е.К. Васильева", cafedra: "Истории и философии", room: "102", phoneNumber: "+7 (495) 111-22-36", email: "vasileva@university.ru", schedule: "Пн-Вт-Чт 11:00-15:00"},
    {id: 5, initial: "П.А. Козлов", cafedra: "Иностранных языков", room: "207", phoneNumber: "+7 (495) 111-22-37", email: "kozlov@university.ru", schedule: "Пн-Пт 8:00-14:00"},
    {id: 6, initial: "О.Н. Николаев", cafedra: "Химических технологий", room: "512", phoneNumber: "+7 (495) 111-22-38", email: "nikolaev@university.ru", schedule: "Вт-Ср-Чт 10:00-17:00"},
    {id: 7, initial: "Т.М. Федорова", cafedra: "Биологии и экологии", room: "324", phoneNumber: "+7 (495) 111-22-39", email: "fedorova@university.ru", schedule: "Пн-Ср-Пт 9:00-16:00"},
    {id: 8, initial: "В.Р. Михайлов", cafedra: "Экономики и менеджмента", room: "409", phoneNumber: "+7 (495) 111-22-40", email: "mikhailov@university.ru", schedule: "Вт-Чт 8:00-15:00"},
    {id: 9, initial: "Н.А. Алексеев", cafedra: "Механики и машиностроения", room: "601", phoneNumber: "+7 (495) 111-22-41", email: "alekseev@university.ru", schedule: "Пн-Пт 10:00-18:00"},
    {id: 10, initial: "И.П. Семенова", cafedra: "Социологии и психологии", room: "118", phoneNumber: "+7 (495) 111-22-42", email: "semenova@university.ru", schedule: "Вт-Ср-Чт-Пт 9:00-16:00"},
]

export function TutorTable() {
    const [selectedTeacher, setSelectedTeacher] = useState(null)
    const [isModalOpen, setIsModalOpen] = useState(false)

    const handleTeacherClick = (teacher) => {
        setSelectedTeacher(teacher)
        setIsModalOpen(true)
    }

    const closeModal = () => {
        setIsModalOpen(false)
        setSelectedTeacher(null)
    }

    return (
        <>
            <div className="w-full h-full border border-gray-200 rounded-lg bg-white flex flex-col">
                <div className="flex-1 overflow-auto">
                    <Table>
                        <TableHeader className="bg-gray-50 sticky top-0">
                            <TableRow>
                                <TableHead className="w-16 text-center font-semibold text-gray-900">
                                    №
                                </TableHead>
                                <TableHead className="font-semibold text-gray-900">
                                    ФИО преподавателя
                                </TableHead>
                                <TableHead className="font-semibold text-gray-900">
                                    Кафедра
                                </TableHead>
                                <TableHead className="font-semibold text-gray-900">
                                    Аудитория
                                </TableHead>
                                <TableHead className="font-semibold text-gray-900">
                                    Телефон
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {teachersData.map((teacher, index) => {
                                return (
                                    <TableRow
                                        key={teacher.id}
                                        className="hover:bg-gray-50 cursor-pointer"
                                        onClick={() => handleTeacherClick(teacher)}
                                    >
                                        <TableCell className="text-center font-medium text-gray-900">
                                            {index + 1}
                                        </TableCell>
                                        <TableCell className="font-medium text-gray-900">
                                            {teacher.initial}
                                        </TableCell>
                                        <TableCell className="font-medium text-gray-900">
                                            {teacher.cafedra}
                                        </TableCell>
                                        <TableCell className="text-center font-medium text-gray-900">
                                            {teacher.room}
                                        </TableCell>
                                        <TableCell className="font-medium text-gray-900">
                                            {teacher.phoneNumber}
                                        </TableCell>
                                    </TableRow>
                                )
                            })}
                        </TableBody>
                    </Table>
                </div>
            </div>

            {/* Модальное окно */}
            {isModalOpen && selectedTeacher && (
                <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
                        {/* Заголовок */}
                        <div className="px-6 py-4 border-b border-gray-200">
                            <h2 className="text-xl font-bold text-gray-900">Информация о преподавателе</h2>
                        </div>

                        {/* Контент */}
                        <div className="px-6 py-4 space-y-4">
                            <div>
                                <label className="text-sm font-medium text-gray-500">ФИО преподавателя</label>
                                <p className="text-lg font-semibold text-gray-900">{selectedTeacher.initial}</p>
                            </div>

                            <div>
                                <label className="text-sm font-medium text-gray-500">Кафедра</label>
                                <p className="text-gray-900">{selectedTeacher.cafedra}</p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Аудитория</label>
                                    <p className="text-gray-900">{selectedTeacher.room}</p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Телефон</label>
                                    <p className="text-gray-900">{selectedTeacher.phoneNumber}</p>
                                </div>
                            </div>

                            <div>
                                <label className="text-sm font-medium text-gray-500">Email</label>
                                <p className="text-gray-900">{selectedTeacher.email}</p>
                            </div>

                            <div>
                                <label className="text-sm font-medium text-gray-500">График работы</label>
                                <p className="text-gray-900">{selectedTeacher.schedule}</p>
                            </div>
                        </div>

                        {/* Футер */}
                        <div className="px-6 py-4 border-t border-gray-200 flex justify-end">
                            <button
                                onClick={closeModal}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                            >
                                Закрыть
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}