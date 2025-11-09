import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import { jwtVerify } from 'jose'

const prisma = new PrismaClient()
const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'your-secret-key')

export async function GET(request: NextRequest) {
    try {
        const token = request.cookies.get('auth-token')?.value

        if (!token) {
            return NextResponse.json({ user: null }, { status: 200 })
        }

        // Верифицируем токен
        const { payload } = await jwtVerify(token, JWT_SECRET)

        // Находим пользователя
        const user = await prisma.user.findUnique({
            where: { id: payload.userId as string }
        })

        if (!user) {
            const response = NextResponse.json({ user: null })
            response.cookies.set('auth-token', '', { maxAge: 0 })
            return response
        }

        // Убираем пароль из ответа
        const { password: _, ...userWithoutPassword } = user

        return NextResponse.json({ user: userWithoutPassword })

    } catch (error) {
        console.error('Auth check error:', error)
        const response = NextResponse.json({ user: null })
        response.cookies.set('auth-token', '', { maxAge: 0 })
        return response
    } finally {
        await prisma.$disconnect()
    }
}