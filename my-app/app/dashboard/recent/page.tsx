import NavbarDashboard from "@/app/components/NavbarDashboard";
import Sidebar from "@/app/components/Sidebar";

export default function RecentPage() {
    return (
        <div className="flex flex-col h-screen bg-[#f8fafd]">
            <NavbarDashboard />
            <div className="flex flex-row h-full">
                <div className="flex flex-col items-center justify-center w-1/6 h-full">
                    <Sidebar activeTab='recent' />
                    </div>
                <div className="flex flex-col items-center justify-center w-5/6 h-full bg-white rounded-lg">
                    <h1>Content</h1>
                </div>
            </div>
        </div>
    );
}