// app/dashboard/page.tsx
import NavbarDashboard from "../components/NavbarDashboard";
import Sidebar from "../components/Sidebar";

export default async function DashboardPage() {
    // const session = await auth.api.getSession({
    //     headers: await headers(),
    // });

    // if (!session) {
    //     redirect("/");
    // }

    return (
        <div className="flex flex-col h-screen bg-[#f8fafd]">
            <NavbarDashboard />
            <div className="flex flex-row h-full">
                <div className="flex flex-col items-center justify-center w-1/6 h-full">
                    <Sidebar activeTab='home' />
                    </div>
                <div className="flex flex-col items-center justify-center w-5/6 h-full bg-white rounded-lg">
                    <h1>Content</h1>
                </div>
            </div>
        </div>
    );
}