import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import { hash } from 'bcryptjs'

const prisma = new PrismaClient()

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { firstName, lastName, patronymic, email, password, group, year, role } = body

        // Валидация обязательных полей
        if (!firstName || !lastName || !email || !password || !group || !year || !role) {
            return NextResponse.json(
                { error: 'Все обязательные поля должны быть заполнены' },
                { status: 400 }
            )
        }

        // Валидация роли
        if (!['student', 'teacher'].includes(role)) {
            return NextResponse.json(
                { error: 'Некорректная роль' },
                { status: 400 }
            )
        }

        const emailRegex = /\S+@\S+\.\S+/
        if (!emailRegex.test(email)) {
            return NextResponse.json(
                { error: 'Некорректный формат email' },
                { status: 400 }
            )
        }

        if (password.length < 6) {
            return NextResponse.json(
                { error: 'Пароль должен быть не менее 6 символов' },
                { status: 400 }
            )
        }

        const existingUser = await prisma.user.findUnique({
            where: { email }
        })

        if (existingUser) {
            return NextResponse.json(
                { error: 'Пользователь с таким email уже существует' },
                { status: 409 }
            )
        }

        const hashedPassword = await hash(password, 12)

        // Используйте Prisma enum напрямую
        const userRole = role.toUpperCase() // "STUDENT" или "TEACHER"

        const user = await prisma.user.create({
            data: {
                firstName: firstName.trim(),
                lastName: lastName.trim(),
                patronymic: patronymic?.trim() || '',
                email: email.toLowerCase().trim(),
                password: hashedPassword,
                role: userRole,
                group,
                year
            }
        })

        const { password: _, ...userWithoutPassword } = user

        return NextResponse.json(
            {
                message: 'Пользователь успешно зарегистрирован',
                user: userWithoutPassword
            },
            { status: 201 }
        )

    } catch (error: any) {
        console.error('Registration error:', error)

        // Обработка ошибок базы данных
        if (error.code === 'P2002') {
            return NextResponse.json(
                { error: 'Пользователь с таким email уже существует' },
                { status: 409 }
            )
        }

        return NextResponse.json(
            { error: 'Внутренняя ошибка сервера' },
            { status: 500 }
        )
    } finally {
        await prisma.$disconnect()
    }
}