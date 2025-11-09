'use client'

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {useAuthStore} from "@/app/stores/authStore"
import {Input} from "@/components/ui/input"
import {Button} from "@/components/ui/button"
import {Search, X} from "lucide-react"
import {useState, useMemo} from "react"

const studentsData = [
    {id: "a1b2c3d4-e5f6-7890-abcd-ef1234567890", fullName: "Иванов Иван Иванович", rating: 8.5},
    {id: "b2c3d4e5-f6g7-8901-bcde-f23456789012", fullName: "Петров Петр Петрович", rating: 7.2},
    {id: "c3d4e5f6-g7h8-9012-cdef-345678901234", fullName: "Сидорова Анна Сергеевна", rating: 9.1},
    {id: "d4e5f6g7-h8i9-0123-defg-456789012345", fullName: "Кузнецов Алексей Дмитриевич", rating: 6.8},
    {id: "e5f6g7h8-i9j0-1234-efgh-567890123456", fullName: "Смирнова Екатерина Владимировна", rating: 8.9},
    {id: "f6g7h8i9-j0k1-2345-fghi-678901234567", fullName: "Попов Дмитрий Александрович", rating: 7.5},
    {id: "g7h8i9j0-k1l2-3456-ghij-789012345678", fullName: "Васильева Ольга Игоревна", rating: 9.3},
    {id: "h8i9j0k1-l2m3-4567-hijk-890123456789", fullName: "Новиков Сергей Петрович", rating: 6.2},
    {id: "i9j0k1l2-m3n4-5678-ijkl-901234567890", fullName: "Федорова Мария Алексеевна", rating: 8.7},
    {id: "j0k1l2m3-n4o5-6789-jklm-012345678901", fullName: "Морозов Андрей Викторович", rating: 7.9},
    {id: "k1l2m3n4-o5p6-7890-klmn-123456789012", fullName: "Волкова Ирина Сергеевна", rating: 9.0},
    {id: "l2m3n4o5-p6q7-8901-lmno-234567890123", fullName: "Алексеев Павел Олегович", rating: 6.5},
    {id: "m3n4o5p6-q7r8-9012-mnop-345678901234", fullName: "Лебедева Наталья Дмитриевна", rating: 8.2},
    {id: "n4o5p6q7-r8s9-0123-nopq-456789012345", fullName: "Семенов Артем Ильич", rating: 7.8},
    {id: "o5p6q7r8-s9t0-1234-opqr-567890123456", fullName: "Егорова Виктория Андреевна", rating: 9.4},
]

export function RatingTable() {
    const {user} = useAuthStore()
    const [searchQuery, setSearchQuery] = useState("")
    const [showSearch, setShowSearch] = useState(false)
    const currentUserId = "a1b2c3d4-e5f6-7890-abcd-ef1234567890"

    const filteredAndSortedStudents = useMemo(() => {
        let filtered = studentsData

        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase().trim()
            filtered = studentsData.filter(student =>
                student.fullName.toLowerCase().includes(query)
            )
        }

        return filtered.sort((a, b) => b.rating - a.rating)
    }, [searchQuery])

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(e.target.value)
    }

    const clearSearch = () => {
        setSearchQuery("")
    }

    const toggleSearch = () => {
        setShowSearch(!showSearch)
        if (showSearch) {
            setSearchQuery("")
        }
    }

    return (
        <div className="w-full h-full border border-gray-200 rounded-lg bg-white flex flex-col">
            {/* Заголовок с поиском */}
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">
                    Рейтинг студентов
                </h2>

                <div className="flex items-center space-x-2">
                    {showSearch ? (
                        <div className="relative">
                            <Search
                                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4"/>
                            <Input
                                type="text"
                                placeholder="Поиск по ФИО..."
                                value={searchQuery}
                                onChange={handleSearchChange}
                                className="pl-10 pr-10 py-2 w-64"
                                autoFocus
                            />
                            {searchQuery && (
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={clearSearch}
                                    className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
                                >
                                    <X className="h-4 w-4"/>
                                </Button>
                            )}
                        </div>
                    ) : null}

                    <Button
                        variant="outline"
                        size="sm"
                        onClick={toggleSearch}
                        className="flex items-center space-x-2"
                    >
                        <Search className="h-4 w-4"/>
                        <span>Поиск</span>
                    </Button>
                </div>
            </div>

            {/* Информация о результатах поиска */}
            {searchQuery && (
                <div className="px-4 py-2 bg-blue-50 border-b border-blue-100">
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-blue-700">
                            Найдено студентов: <strong>{filteredAndSortedStudents.length}</strong>
                            {searchQuery && (
                                <> по запросу: "<strong>{searchQuery}</strong>"</>
                            )}
                        </span>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={clearSearch}
                            className="h-6 text-blue-700 hover:text-blue-800"
                        >
                            <X className="h-3 w-3 mr-1"/>
                            Очистить
                        </Button>
                    </div>
                </div>
            )}

            {/* Таблица */}
            <div className="flex-1 overflow-auto">
                <Table>
                    <TableHeader className="bg-gray-50 sticky top-0">
                        <TableRow>
                            <TableHead className="w-16 text-center font-semibold text-gray-900">
                                №
                            </TableHead>
                            <TableHead className="font-semibold text-gray-900">
                                ФИО студента
                            </TableHead>
                            <TableHead className="w-32 text-center font-semibold text-gray-900">
                                Рейтинг
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredAndSortedStudents.length > 0 ? (
                            filteredAndSortedStudents.map((student, index) => {
                                const isCurrentUser = student.id === currentUserId

                                return (
                                    <TableRow
                                        key={student.id}
                                        className={`hover:bg-gray-50 ${
                                            isCurrentUser ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
                                        }`}
                                    >
                                        <TableCell className="text-center font-medium text-gray-900">
                                            <div className="flex items-center justify-center">
                                                {index + 1}
                                            </div>
                                        </TableCell>
                                        <TableCell className="font-medium text-gray-900">
                                            <div className="flex items-center">
                                                {student.fullName}
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-center">
                                            <div className="flex items-center justify-center space-x-2">
                                                <span className={`font-bold ${
                                                    student.rating >= 9 ? 'text-green-600' :
                                                        student.rating >= 7 ? 'text-blue-600' :
                                                            student.rating >= 5 ? 'text-yellow-600' :
                                                                'text-red-600'
                                                } ${isCurrentUser ? 'text-lg' : ''}`}>
                                                    {student.rating}
                                                </span>
                                                <div className="w-16 bg-gray-200 rounded-full h-2">
                                                    <div
                                                        className={`h-2 rounded-full ${
                                                            student.rating >= 9 ? 'bg-green-500' :
                                                                student.rating >= 7 ? 'bg-blue-500' :
                                                                    student.rating >= 5 ? 'bg-yellow-500' :
                                                                        'bg-red-500'
                                                        } ${isCurrentUser ? 'bg-blue-600' : ''}`}
                                                        style={{width: `${student.rating * 10}%`}}
                                                    />
                                                </div>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                )
                            })
                        ) : (
                            <TableRow>
                                <TableCell colSpan={3} className="text-center py-8 text-gray-500">
                                    {searchQuery ? (
                                        <div className="flex flex-col items-center space-y-2">
                                            <Search className="h-8 w-8 text-gray-300"/>
                                            <span>Студенты по запросу "{searchQuery}" не найдены</span>
                                        </div>
                                    ) : (
                                        'Нет данных о студентах'
                                    )}
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}