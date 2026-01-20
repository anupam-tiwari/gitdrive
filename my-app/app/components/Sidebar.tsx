import { Button } from "@/components/ui/button";
import {
    Home,
    AccessTime,
    Delete,
    Add,
    CloudQueueOutlined
} from '@mui/icons-material';
import Link from "next/link";

export default function Sidebar({ activeTab }: { activeTab: string }) {
    return (
        <div className="flex flex-col justify-start w-full h-full">
            <div className="flex flex-col items-start justify-start w-full h-full gap-4 p-4">
                <Button className="flex flex-row items-center justify-start gap-4 bg-white text-black hover:bg-gray-50 rounded-lg shadow-sm border-none text-sm px-6 py-6 cursor-pointer">
                    <Add />
                    <span className="text-xs">New</span>
                </Button>

                <div className="flex flex-col items-start justify-start w-full px-2 text-gray-700">
                    <Link href="/dashboard" className={`flex flex-row items-center justify-start gap-3 rounded-2xl w-full ${activeTab === "home" ? "bg-[#c2e7ff]" : "hover:bg-[#e7e8eb]"} py-2 px-5 no-underline cursor-pointer`}>
                        <Home fontSize="small"/>
                        <span className="text-xs">Home</span>
                    </Link>
                    <Link href="/dashboard/recent" className={`flex flex-row items-center justify-start gap-3 rounded-2xl w-full ${activeTab === "recent" ? "bg-[#c2e7ff]" : "hover:bg-[#e7e8eb]"} py-2 px-5 no-underline cursor-pointer`}>
                        <AccessTime fontSize="small"/>
                        <span className="text-xs">Recent</span>
                    </Link>

                    <Link href="/trash" className={`flex flex-row items-center justify-start gap-3 rounded-2xl w-full ${activeTab === "trash" ? "bg-[#c2e7ff]" : "hover:bg-[#e7e8eb]"} py-2 px-5 no-underline cursor-pointer`}>
                        <Delete fontSize="small"/>
                        <span className="text-xs">Trash</span>
                    </Link>
                    <Link href="/storage" className={`flex flex-row items-center justify-start gap-3 rounded-2xl w-full ${activeTab === "storage" ? "bg-[#c2e7ff]" : "hover:bg-[#e7e8eb]"} py-2 px-5 no-underline cursor-pointer`}>
                        <CloudQueueOutlined fontSize="small"/>
                        <span className="text-xs">Storage</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}