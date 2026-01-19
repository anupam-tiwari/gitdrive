// app/dashboard/page.tsx
import { auth } from "@/app/lib/auth"; 
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import CreateRepoUser from "./create-repo-user";
import { Button } from "@/components/ui/button";
import SignOut from "../components/SignOut";
import NavbarDashboard from "../components/NavbarDashboard";

export default async function DashboardPage() {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session) {
        redirect("/");
    }

    return (
        <div className="flex flex-col h-screen bg-[#f8fafd]">
            <NavbarDashboard />
        </div>
    );
}