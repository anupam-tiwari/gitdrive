"use client"
import { Search as SearchIcon } from "lucide-react";
import { useState } from "react";

export default function Search() {
    const [active, setActive] = useState(false);
    return (
        <div className="flex flex-row items-center w-3/5">  
            <div
                className={`flex items-center w-full rounded-full shadow-sm border px-3 transition-colors duration-150 ${active ? 'bg-white' : 'bg-[#e9eef6]'}`}
                onClick={() => setActive(true)}
            >
                <SearchIcon className="w-5 h-5 mr-2 text-gray-400" />
                <input
                    type="text"
                    placeholder="Search in GitDrive"
                    className="w-full bg-transparent border-none outline-none px-3 py-2 rounded-full"
                    onFocus={() => setActive(true)}
                    onBlur={() => setActive(false)}
                />
            </div>
        </div>
    );
}