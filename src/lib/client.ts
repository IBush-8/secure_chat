import {treaty} from "@elysiajs/eden"
import type { App } from "@/app/api/[[...slugs]]/route"

const API_URL = process.env.NEXT_PUBLIC_API_URL ||"https://secure-chat-iota-rosy.vercel.app";

export const client = treaty<App>(API_URL).api;