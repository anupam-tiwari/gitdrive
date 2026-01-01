import { betterAuth } from "better-auth";

console.log("GitHub ID exists:", !!process.env.GITHUB_CLIENT_ID);

export const auth = betterAuth({
    socialProviders: { 
        github: { 
          clientId: process.env.GITHUB_CLIENT_ID as string, 
          clientSecret: process.env.GITHUB_CLIENT_SECRET as string, 
        }, 
      }, 
})