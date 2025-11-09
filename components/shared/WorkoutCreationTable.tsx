'use client'

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {Button} from "@/components/ui/button"
import {Input} from "@/components/ui/input"
import {Label} from "@/components/ui/label"
import {Calendar} from "@/components/ui/calendar"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {CalendarIcon, Plus, Trash2, Clock, MapPin, BookOpen} from "lucide-react"
import {format} from "date-fns"
import {ru} from "date-fns/locale"
import {useState} from "react"
import {cn} from "@/lib/utils"

const assignedWorkoutsData = [
    {
        id: "1",
        date: "2024-01-15",
        time: "14:00 - 15:30",
        room: "Аудитория 301",
        subject: "Математика",
        student: "Иванов Иван Иванович",
        status: "pending"
    },
    {
        id: "2",
        date: "2024-01-16",
        time: "10:00 - 11:30",
        room: "Лаборатория 2",
        subject: "Физика",
        student: "Петров Петр Петрович",
        status: "completed"
    },
    {
        id: "3",
        date: "2024-01-17",
        time: "16:00 - 17:30",
        room: "Компьютерный класс 1",
        subject: "Программирование",
        student: "Сидорова Анна Сергеевна",
        status: "pending"
    },
]

export function WorkoutCreationTable() {
    const [date, setDate] = useState<Date>()
    const [time, setTime] = useState("")
    const [room, setRoom] = useState("")
    const [subject, setSubject] = useState("")
    const [assignedWorkouts, setAssignedWorkouts] = useState(assignedWorkoutsData)

    const timeSlots = [
        "09:00 - 10:30",
        "10:00 - 11:30",
        "11:00 - 12:30",
        "13:00 - 14:30",
        "14:00 - 15:30",
        "15:00 - 16:30",
        "16:00 - 17:30",
        "17:00 - 18:30"
    ]

    const rooms = [
        "Аудитория 301",
        "Аудитория 302",
        "Аудитория 201",
        "Аудитория 202",
        "Лаборатория 1",
        "Лаборатория 2",
        "Компьютерный класс 1",
        "Компьютерный класс 2"
    ]

    const subjects = [
        "Математика",
        "Физика",
        "Программирование",
        "История",
        "Английский язык",
        "Химия",
        "Биология"
    ]

    const handleAddWorkout = () => {
        if (!date || !time || !room || !subject) {
            alert("Пожалуйста, заполните все поля")
            return
        }

        const newWorkout = {
            id: Date.now().toString(),
            date: format(date, 'yyyy-MM-dd'),
            time: time,
            room: room,
            subject: subject,
            student: "Студент не выбран",
            status: "pending"
        }

        setAssignedWorkouts([...assignedWorkouts, newWorkout])

        setDate(undefined)
        setTime("")
        setRoom("")
        setSubject("")
    }

    const handleDeleteWorkout = (id: string) => {
        setAssignedWorkouts(assignedWorkouts.filter(workout => workout.id !== id))
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case "completed":
                return "text-green-600 bg-green-50"
            case "pending":
                return "text-yellow-600 bg-yellow-50"
            default:
                return "text-gray-600 bg-gray-50"
        }
    }

    const getStatusText = (status: string) => {
        switch (status) {
            case "completed":
                return "Завершена"
            case "pending":
                return "Ожидает"
            default:
                return "Неизвестно"
        }
    }

    const formatDisplayDate = (dateString: string) => {
        const date = new Date(dateString)
        return format(date, 'dd.MM.yyyy', {locale: ru})
    }

    return (
        <div className="w-full h-full border border-gray-200 rounded-lg bg-white flex flex-col">
            {/* Заголовок */}
            <div className="p-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Создание отработки
                </h2>
                <p className="text-gray-600">
                    Назначьте отработку для студентов
                </p>
            </div>

            {/* Форма создания отработки */}
            <div className="p-6 border-b border-gray-200 bg-gray-50">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Левая колонка - основные поля */}
                        <div className="space-y-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                Основная информация
                            </h3>

                            {/* Дата */}
                            <div className="space-y-3">
                                <Label htmlFor="date" className="text-base font-medium">
                                    Дата отработки
                                </Label>
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <Button
                                            variant="outline"
                                            className={cn(
                                                "w-full h-12 justify-start text-left font-normal text-base",
                                                !date && "text-muted-foreground"
                                            )}
                                        >
                                            <CalendarIcon className="mr-3 h-5 w-5"/>
                                            {date ? format(date, 'PPP', {locale: ru}) : "Выберите дату"}
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0" align="start">
                                        <Calendar
                                            mode="single"
                                            selected={date}
                                            onSelect={setDate}
                                            initialFocus
                                            locale={ru}
                                            className="p-3"
                                        />
                                    </PopoverContent>
                                </Popover>
                            </div>

                            {/* Время и Аудитория в одной строке */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-3">
                                    <Label htmlFor="time" className="text-base font-medium">
                                        Время
                                    </Label>
                                    <Select value={time} onValueChange={setTime}>
                                        <SelectTrigger className="h-12 text-base">
                                            <SelectValue placeholder="Выберите время">
                                                {time ? (
                                                    <div className="flex items-center">
                                                        <Clock className="h-5 w-5 mr-3"/>
                                                        {time}
                                                    </div>
                                                ) : (
                                                    <div className="flex items-center">
                                                        <Clock className="h-5 w-5 mr-3 text-gray-400"/>
                                                        Выберите время
                                                    </div>
                                                )}
                                            </SelectValue>
                                        </SelectTrigger>
                                        <SelectContent>
                                            {timeSlots.map((slot) => (
                                                <SelectItem key={slot} value={slot} className="text-base">
                                                    <div className="flex items-center">
                                                        <Clock className="h-4 w-4 mr-2"/>
                                                        {slot}
                                                    </div>
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-3">
                                    <Label htmlFor="room" className="text-base font-medium">
                                        Аудитория
                                    </Label>
                                    <Select value={room} onValueChange={setRoom}>
                                        <SelectTrigger className="h-12 text-base">
                                            <SelectValue placeholder="Выберите аудиторию">
                                                {room ? (
                                                    <div className="flex items-center">
                                                        <MapPin className="h-5 w-5 mr-3"/>
                                                        {room}
                                                    </div>
                                                ) : (
                                                    <div className="flex items-center">
                                                        <MapPin className="h-5 w-5 mr-3 text-gray-400"/>
                                                        Выберите аудиторию
                                                    </div>
                                                )}
                                            </SelectValue>
                                        </SelectTrigger>
                                        <SelectContent>
                                            {rooms.map((roomItem) => (
                                                <SelectItem key={roomItem} value={roomItem} className="text-base">
                                                    <div className="flex items-center">
                                                        <MapPin className="h-4 w-4 mr-2"/>
                                                        {roomItem}
                                                    </div>
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        </div>

                        {/* Правая колонка - предмет и кнопка */}
                        <div className="space-y-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                Дополнительная информация
                            </h3>

                            {/* Предмет */}
                            <div className="space-y-3">
                                <Label htmlFor="subject" className="text-base font-medium">
                                    Предмет
                                </Label>
                                <Select value={subject} onValueChange={setSubject}>
                                    <SelectTrigger className="h-12 text-base">
                                        <SelectValue placeholder="Выберите предмет">
                                            {subject ? (
                                                <div className="flex items-center">
                                                    <BookOpen className="h-5 w-5 mr-3"/>
                                                    {subject}
                                                </div>
                                            ) : (
                                                <div className="flex items-center">
                                                    <BookOpen className="h-5 w-5 mr-3 text-gray-400"/>
                                                    Выберите предмет
                                                </div>
                                            )}
                                        </SelectValue>
                                    </SelectTrigger>
                                    <SelectContent>
                                        {subjects.map((subjectItem) => (
                                            <SelectItem key={subjectItem} value={subjectItem} className="text-base">
                                                {subjectItem}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Кнопка добавления */}
                            <div className="pt-4">
                                <Button
                                    onClick={handleAddWorkout}
                                    className="w-full h-12 text-base font-medium"
                                    size="lg"
                                >
                                    <Plus className="h-5 w-5 mr-2"/>
                                    <span>Добавить отработку</span>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Таблица назначенных отработок */}
            <div className="flex-1 overflow-auto">
                <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                        Назначенные отработки
                    </h3>
                </div>
                <Table>
                    <TableHeader className="bg-gray-50 sticky top-0">
                        <TableRow>
                            <TableHead className="w-16 text-center font-semibold text-gray-900">
                                №
                            </TableHead>
                            <TableHead className="font-semibold text-gray-900">
                                Дата
                            </TableHead>
                            <TableHead className="font-semibold text-gray-900">
                                Время
                            </TableHead>
                            <TableHead className="font-semibold text-gray-900">
                                Аудитория
                            </TableHead>
                            <TableHead className="font-semibold text-gray-900">
                                Предмет
                            </TableHead>
                            <TableHead className="font-semibold text-gray-900">
                                Студент
                            </TableHead>
                            <TableHead className="font-semibold text-gray-900">
                                Статус
                            </TableHead>
                            <TableHead className="w-20 text-center font-semibold text-gray-900">
                                Действия
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {assignedWorkouts.length > 0 ? (
                            assignedWorkouts.map((workout, index) => (
                                <TableRow
                                    key={workout.id}
                                    className="hover:bg-gray-50"
                                >
                                    <TableCell className="text-center font-medium text-gray-900">
                                        {index + 1}
                                    </TableCell>
                                    <TableCell className="font-medium text-gray-900">
                                        {formatDisplayDate(workout.date)}
                                    </TableCell>
                                    <TableCell className="font-medium text-gray-900">
                                        <div className="flex items-center">
                                            <Clock className="h-4 w-4 mr-2 text-gray-400"/>
                                            {workout.time}
                                        </div>
                                    </TableCell>
                                    <TableCell className="font-medium text-gray-900">
                                        <div className="flex items-center">
                                            <MapPin className="h-4 w-4 mr-2 text-gray-400"/>
                                            {workout.room}
                                        </div>
                                    </TableCell>
                                    <TableCell className="font-medium text-gray-900">
                                        <div className="flex items-center">
                                            <BookOpen className="h-4 w-4 mr-2 text-gray-400"/>
                                            {workout.subject}
                                        </div>
                                    </TableCell>
                                    <TableCell className="font-medium text-gray-900">
                                        {workout.student}
                                    </TableCell>
                                    <TableCell>
                                        <span className={`px-3 py-1.5 rounded-full text-sm font-medium ${getStatusColor(workout.status)}`}>
                                            {getStatusText(workout.status)}
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => handleDeleteWorkout(workout.id)}
                                            className="h-9 w-9 p-0 text-red-600 hover:text-red-800 hover:bg-red-50"
                                        >
                                            <Trash2 className="h-4 w-4"/>
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={8} className="text-center py-12 text-gray-500">
                                    <div className="flex flex-col items-center space-y-3">
                                        <CalendarIcon className="h-12 w-12 text-gray-300"/>
                                        <span className="text-lg">Нет назначенных отработок</span>
                                        <p className="text-sm text-gray-400">
                                            Добавьте первую отработку используя форму выше
                                        </p>
                                    </div>
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}