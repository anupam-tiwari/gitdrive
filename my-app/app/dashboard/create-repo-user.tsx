import { auth } from "@/app/lib/auth";
import { headers } from "next/headers";

export default async function CreateRepoUser() {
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
    
    const response = await fetch(
        `https://api.github.com/repos/${session.user.name}/GITDRIVE/generate`,
        {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${accessToken.accessToken}`,
                'Content-Type': 'application/json',
            },
        }
    );


    console.log(accessToken.accessToken);

    return <div>Create Repo User</div>;
}