import { EnvHttpProxyAgent, setGlobalDispatcher } from "undici";
/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
import { env } from "./src/env.js";

const envHttpProxyAgent = new EnvHttpProxyAgent();
setGlobalDispatcher(envHttpProxyAgent);

/** @type {import("next").NextConfig} */
const config = {
	allowedDevOrigins: env.ALLOWED_DEV_ORIGINS || [],
};

export default config;
