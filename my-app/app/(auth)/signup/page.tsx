// app/(auth)/signup/page.tsx
"use client";
import { authClient } from "@/app/lib/auth-client"; // You'll need to create this file too

export default function SignUpPage() {
    const handleGitHubLogin = async () => {
        await authClient.signIn.social({
            provider: "github",
            callbackURL: "/dashboard", // Where to go after success
        });
    };

    return (
        <div className="flex flex-col items-center gap-4">
            <h1>Create an Account</h1>
            <button 
                onClick={handleGitHubLogin}
                className="bg-black text-white px-4 py-2 rounded"
            >
                Sign in with GitHub
            </button>
        </div>
    );
}