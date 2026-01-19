// app/dashboard/repos/page.tsx
import { auth } from "@/app/lib/auth";
import { headers } from "next/headers";

export default async function ReposPage() {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session) return <div>Please log in</div>;

    const accessToken = await auth.api.getAccessToken({
        body: {
          providerId: "github", // or any other provider id/ optional, if you don't provide headers with authenticated token
        },
        headers: await headers(),
      });

    // Fetch repositories from GitHub API
    const res = await fetch("https://api.github.com/user/repos?sort=updated", {
        headers: {
            Authorization: `Bearer ${accessToken.accessToken}`,
        },
    });

    const repos = await res.json();

    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-4">Your Repositories</h1>
            <ul className="space-y-2">
                {repos.map((repo: any) => (
                    <li key={repo.id} className="border p-4 rounded shadow-sm">
                        <a href={repo.html_url} target="_blank" className="text-blue-600 font-medium">
                            {repo.full_name}
                        </a>
                        <p className="text-sm text-gray-500">{repo.description}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
}