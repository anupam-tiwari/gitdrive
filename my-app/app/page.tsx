import Navbar from "@/app/components/Navbar";
import Image from "next/image";
import main_page_visual_img from "@/public/main_page_visual.webp";
import { auth } from "@/app/lib/auth"; 
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import SignIn from "@/app/components/SignIn";

export default async function Home() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session) {
    redirect("/dashboard");
  }

  return (
    <div className="">
      <Navbar />
      <div className="flex flex-row items-center justify-center">
        <div className="flex flex-row items-center justify-center pt-20">
          <div className="flex flex-col items-start justify-start w-1/3">
            <div className="text-5xl font-bold">Store and share</div>
            <div className="text-5xl font-bold">files online</div>
            <div className="text-lg text-gray-400 pt-4">  Git-powered, secure cloud storage for seamless file sharing and enhanced collaboration.</div>
            <div className="pt-4">
             <SignIn />
            </div>

          </div>
          <div className="flex flex-col items-center justify-center w-1/2">
            <Image src={main_page_visual_img} alt="main_page_visual" width={600} height={600} />
          </div>
        </div>
      </div>
    </div>
  );
}
