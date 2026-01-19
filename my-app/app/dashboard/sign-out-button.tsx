// app/dashboard/sign-out-button.tsx
"use client"
import { authClient } from "@/app/lib/auth-client";
import { useRouter } from "next/navigation";

export function SignOutButton() {
    const router = useRouter();
    return (
        <button onClick={() => {
            authClient.signOut();
            router.push("/");
        }}>
            Sign Out
        </button>
    );
}