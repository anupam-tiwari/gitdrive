import Link from "next/link";
import Image from 'next/image'

import logo from '@/public/logo.png'
import SignIn from "@/app/components/SignIn";

export default function Navbar() {
    return (
        <div>
            <div className="flex justify-between items-center p-4 border-b border-gray-200">
                <div className="flex items-center gap-2 cursor-pointer">
                    <Link href="/dashboard">
                        <Image src={logo} alt="logo" width={35} height={35} />
                    </Link>
                    <h1 className="cursor-pointer">GitDrive</h1>
                </div>
                <div>
                        <SignIn />
                </div>
            </div>
        </div>
    )
}