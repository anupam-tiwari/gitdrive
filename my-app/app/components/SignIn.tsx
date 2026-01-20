"use client";
import { authClient } from "@/app/lib/auth-client";
import { Button } from "@/components/ui/button";

export default function SignIn() {
    const handleGitHubLogin = async () => {
        await authClient.signIn.social({
            provider: "github",
            callbackURL: "/dashboard", // Where to go after success
        });
    };

    return (
        <div>
            <Button onClick={handleGitHubLogin}
            variant="outline"
            style={{
              backgroundColor: "#1a73e8", // Google Blue
              color: "white",
              borderColor: "#4285F4",
              borderRadius: "24px",
              cursor: "pointer",
            }}>Sign in</Button>
        </div>
    );
}