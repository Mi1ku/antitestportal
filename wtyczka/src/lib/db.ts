import { neon } from "@neondatabase/serverless";
import { DEV_CONFIG } from "~config";

// NEON SQL CLIENT (Serverless WebSocket)
export const sql = neon(DEV_CONFIG.NEON_URL);
