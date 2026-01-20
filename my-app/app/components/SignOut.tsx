"use client"
import { authClient } from "@/app/lib/auth-client";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function SignOut() {
    const router = useRouter();
    return (
        <div>
            <Button onClick={() => {
                authClient.signOut();
                router.push("/");
            }} variant="outline" style={{ backgroundColor: "#1a73e8", color: "white", borderColor: "#4285F4", borderRadius: "24px", cursor: "pointer" }}>Sign Out</Button>
        </div>
    );
}