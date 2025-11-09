'use client'

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
    Bot,
    User,
    Send,
    Sparkles,
    Brain,
    Zap,
    Clock,
    BookOpen,
    Target
} from "lucide-react"
import { useState, useRef, useEffect } from "react"

interface Message {
    id: string
    content: string
    role: 'user' | 'assistant'
    timestamp: Date
}

const quickActions = [
    "Объясни тему ООП",
    "Помоги с кодом",
    "Что почитать по алгоритмам?",
    "Как улучшить успеваемость?"
]

export function AIChatAssistant() {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            content: 'Привет! Я ваш AI-ассистент по обучению. Чем могу помочь?',
            role: 'assistant',
            timestamp: new Date()
        }
    ])
    const [input, setInput] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const scrollRef = useRef<HTMLDivElement>(null)

    // Автопрокрутка к новым сообщениям
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight
        }
    }, [messages])

    const handleSend = async () => {
        if (!input.trim() || isLoading) return

        const userMessage: Message = {
            id: Date.now().toString(),
            content: input,
            role: 'user',
            timestamp: new Date()
        }

        setMessages(prev => [...prev, userMessage])
        setInput('')
        setIsLoading(true)

        // Имитация ответа AI
        setTimeout(() => {
            const responses = [
                "Отличный вопрос! Давайте разберем это подробнее...",
                "По вашей теме я могу порекомендовать следующие ресурсы...",
                "Вот как можно решить эту задачу...",
                "Это интересная тема! Вот что важно знать...",
                "На основе вашего прогресса, я бы посоветовал..."
            ]
            const randomResponse = responses[Math.floor(Math.random() * responses.length)]

            const aiMessage: Message = {
                id: (Date.now() + 1).toString(),
                content: randomResponse,
                role: 'assistant',
                timestamp: new Date()
            }

            setMessages(prev => [...prev, aiMessage])
            setIsLoading(false)
        }, 1500)
    }

    const handleQuickAction = (action: string) => {
        setInput(action)
    }

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleSend()
        }
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Основной чат */}
            <Card className="lg:col-span-2 flex flex-col h-[600px]">
                <CardHeader className="border-b shrink-0">
                    <div className="flex items-center space-x-3">
                        <div className="relative">
                            <Avatar className="h-10 w-10 bg-gradient-to-br from-purple-500 to-blue-500">
                                <AvatarFallback>
                                    <Bot className="h-6 w-6" />
                                </AvatarFallback>
                            </Avatar>
                            <div className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-green-500 border-2 border-white">
                                <Sparkles className="h-2 w-2 text-white ml-0.5 mt-0.5" />
                            </div>
                        </div>
                        <div>
                            <CardTitle className="text-lg">AI Ассистент</CardTitle>
                            <CardDescription>
                                Помощник по обучению и программированию
                            </CardDescription>
                        </div>
                        <Badge variant="secondary" className="ml-auto">
                            <Brain className="h-3 w-3 mr-1" />
                            Online
                        </Badge>
                    </div>
                </CardHeader>

                <CardContent className="flex-1 p-0 flex flex-col min-h-0">
                    {/* Область сообщений с фиксированной высотой */}
                    <div
                        ref={scrollRef}
                        className="flex-1 overflow-y-auto p-4 space-y-4"
                    >
                        {messages.map((message) => (
                            <div
                                key={message.id}
                                className={`flex gap-3 ${
                                    message.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                                }`}
                            >
                                <Avatar className={`h-8 w-8 ${
                                    message.role === 'user'
                                        ? 'bg-blue-500'
                                        : 'bg-gradient-to-br from-purple-500 to-blue-500'
                                }`}>
                                    <AvatarFallback>
                                        {message.role === 'user' ? (
                                            <User className="h-4 w-4" />
                                        ) : (
                                            <Bot className="h-4 w-4" />
                                        )}
                                    </AvatarFallback>
                                </Avatar>

                                <div className={`max-w-[80%] space-y-1 ${
                                    message.role === 'user' ? 'items-end' : 'items-start'
                                }`}>
                                    <div className={`rounded-2xl px-4 py-2 ${
                                        message.role === 'user'
                                            ? 'bg-blue-500 text-white'
                                            : 'bg-gray-100 text-gray-900'
                                    }`}>
                                        <p className="text-sm">{message.content}</p>
                                    </div>
                                    <div className="flex items-center space-x-1 text-xs text-gray-500">
                                        <Clock className="h-3 w-3" />
                                        <span>
                                            {message.timestamp.toLocaleTimeString('ru-RU', {
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {isLoading && (
                            <div className="flex gap-3">
                                <Avatar className="h-8 w-8 bg-gradient-to-br from-purple-500 to-blue-500">
                                    <AvatarFallback>
                                        <Bot className="h-4 w-4" />
                                    </AvatarFallback>
                                </Avatar>
                                <div className="bg-gray-100 rounded-2xl px-4 py-2">
                                    <div className="flex space-x-1">
                                        <div className="h-2 w-2 bg-gray-400 rounded-full animate-bounce"></div>
                                        <div className="h-2 w-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                                        <div className="h-2 w-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Быстрые действия и поле ввода */}
                    <div className="border-t p-4 shrink-0">
                        <div className="flex flex-wrap gap-2 mb-3">
                            {quickActions.map((action, index) => (
                                <Button
                                    key={index}
                                    variant="outline"
                                    size="sm"
                                    onClick={() => handleQuickAction(action)}
                                    className="text-xs"
                                >
                                    {action}
                                </Button>
                            ))}
                        </div>

                        {/* Поле ввода */}
                        <div className="flex space-x-2">
                            <Input
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="Задайте вопрос по обучению..."
                                disabled={isLoading}
                                className="flex-1"
                            />
                            <Button
                                onClick={handleSend}
                                disabled={!input.trim() || isLoading}
                                className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
                            >
                                <Send className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Боковая панель с информацией */}
            <div className="space-y-6">
                {/* Статистика чата */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg flex items-center">
                            <Zap className="h-5 w-5 mr-2 text-yellow-500" />
                            Статистика
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Сессия активна</span>
                            <Badge variant="outline">15 мин</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Сообщений сегодня</span>
                            <Badge variant="outline">{messages.length}</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Темы обсуждения</span>
                            <Badge variant="outline">3</Badge>
                        </div>
                    </CardContent>
                </Card>

                {/* Возможности AI */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg flex items-center">
                            <Brain className="h-5 w-5 mr-2 text-purple-500" />
                            Возможности
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="flex items-start space-x-2">
                            <BookOpen className="h-4 w-4 text-blue-500 mt-0.5" />
                            <div>
                                <p className="text-sm font-medium">Объяснение тем</p>
                                <p className="text-xs text-gray-600">Сложные концепты простыми словами</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-2">
                            <Target className="h-4 w-4 text-green-500 mt-0.5" />
                            <div>
                                <p className="text-sm font-medium">Помощь с кодом</p>
                                <p className="text-xs text-gray-600">Отладка и оптимизация</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-2">
                            <Sparkles className="h-4 w-4 text-yellow-500 mt-0.5" />
                            <div>
                                <p className="text-sm font-medium">Рекомендации</p>
                                <p className="text-xs text-gray-600">Материалы и стратегии обучения</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Активные темы */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Активные темы</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2">
                            <Badge variant="secondary" className="mr-2 mb-2">
                                Программирование
                            </Badge>
                            <Badge variant="secondary" className="mr-2 mb-2">
                                Алгоритмы
                            </Badge>
                            <Badge variant="secondary" className="mr-2 mb-2">
                                Базы данных
                            </Badge>
                            <Badge variant="secondary" className="mr-2 mb-2">
                                Математика
                            </Badge>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}