import Link from "next/link";

export default function Home() {

  console.log(process.env.AUTH_GITHUB_ID);
  return (
    <div className="">
      <Link href="/signup">Sign Up</Link>
    </div>
  );
}
