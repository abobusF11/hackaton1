import {Button} from "@/components/ui/button";
import Link from "next/link";

export default function Header() {
    return <div className="w-full h-[60px] bg-gray-300 flex justify-center">
        <div className="w-[1200px] flex justify-end items-center flex-row gap-2">
            <Button>Войти</Button>
            <Link href="/auth/register">
                <Button>Регистрация</Button>
            </Link>
        </div>
    </div>
}