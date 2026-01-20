import Link from "next/link";
import Image from 'next/image'
import logo from '@/public/logo.png'
import SignOut from "@/app/components/SignOut";
import { Input } from "@/components/ui/input";
import Search from "./Search";

export default function NavbarDashboard() {
    return (
        <div>
            <div className="flex justify-between items-center p-4 w-full">
                <div className="flex items-center gap-2 w-1/6">
                    <Link href="/">
                        <Image src={logo} alt="logo" width={35} height={35} />
                    </Link>
                    <h1 className="">GitDrive</h1>
                </div>
                <div className="flex justify-between w-5/6 items-center gap-2">
                    <Search />
                    <div className="flex flex-row items-center">
                        <SignOut /> 
                    </div>
                </div>
            </div>
        </div>
    );
}