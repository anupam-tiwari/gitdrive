import Link from "next/link";
import Image from 'next/image'

import logo from '@/public/logo.png'
import { Button } from "@/components/ui/button";

export default function Navbar() {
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
                        <Button 
                            variant="outline" 
                            style={{ 
                                backgroundColor: "#1a73e8", // Google Blue
                                color: "white",
                                borderColor: "#4285F4",
                                borderRadius: "24px",
                            }}
                        >
                            <Link href="/signup" style={{ color: "white", textDecoration: "none" }}>
                                Sign in
                            </Link>
                        </Button>
                </div>
            </div>
        </div>
    )
}