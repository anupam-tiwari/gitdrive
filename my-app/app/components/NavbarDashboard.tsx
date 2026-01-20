import Link from "next/link";
import Image from 'next/image'
import logo from '@/public/logo.png'
import SignOut from "@/app/components/SignOut";
import { Input } from "@/components/ui/input";
import Search from "./Search";
import { auth } from "../lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function NavbarDashboard() {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session) {
        redirect("/");
    }

    return (
        <div>
            <div className="flex justify-between items-center p-4 w-full">
                <div className="flex items-center gap-2 w-1/6">
                    <Link href="/dashboard">
                        <Image src={logo} alt="logo" width={35} height={35} />
                    </Link>
                    <h1 className="">GitDrive</h1>
                </div>
                <div className="flex justify-between w-5/6 items-center gap-2">
                    <Search />

                    <div className="flex flex-row items-center gap-2">
                    <div className="flex flex-row items-center">
                        <SignOut /> 
                    </div>
                    <div className="flex flex-row items-center">
                        <Image src={session.user.image || ""} alt="profile" width={35} height={35} className="rounded-full" />
                    </div>
                    </div>
                </div>
            </div>
        </div>
    );
}