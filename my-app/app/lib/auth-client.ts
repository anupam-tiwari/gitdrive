// lib/auth-client.ts
import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
    // This tells the client where your auth API is located
    baseURL: process.env.BETTER_AUTH_URL 
});