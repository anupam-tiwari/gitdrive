import Link from "next/link";
import Image from 'next/image'
import logo from '@/public/logo.png'
import SignOut from "@/app/components/SignOut";

export default function NavbarDashboard() {
    return (
        <div>
        <div className="flex justify-between items-center p-4 border-b border-gray-200">
            <div className="flex items-center gap-2">
                <Link href="/">
                    <Image src={logo} alt="logo" width={35} height={35} />
                </Link>
                <h1 className="">GitDrive</h1>
            </div>
            <div>
                <SignOut />
            </div>
        </div>
    </div>
    );
}