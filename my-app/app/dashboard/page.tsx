// app/dashboard/page.tsx
import { auth } from "@/app/lib/auth"; 
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { SignOutButton } from "./sign-out-button"; // Import your new button
import ListRepoUser from "./list-repo-user";
import CreateRepoUser from "./create-repo-user";
import { Button } from "@/components/ui/button";
import Navbar from "@/app/components/navbar";

export default async function DashboardPage() {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session) {
        redirect("/signup");
    }

    return (
        <div>
            <h1>Welcome, {session.user.name}</h1>
            {session.user.image && (
                <img src={session.user.image} alt="Profile" width={50} />
            )}
            <p>Email: {session.user.email}</p>
            {/* Use the client component here */}
            <SignOutButton />
            <CreateRepoUser />
            {/* <ListRepoUser /> */}
            <Button>Create folder</Button>
            <Button>file upload</Button>
            <Button>Folder upload</Button>
        </div>
    );
}