// app/dashboard/page.tsx
import { auth } from "@/app/lib/auth"; // Import the server-side auth
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
    // Better Auth utility to get session from server headers
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session) {
        redirect("/signup"); // Send them back if not logged in
    }

    return (
        <div>
            <h1>Welcome, {session.user.name}</h1>
            <img src={session.user.image} alt="Profile" width={50} />
            <p>Email: {session.user.email}</p>
        </div>
    );
}