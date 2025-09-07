import { env } from "@/env";
import { create } from "zustand";
import { devtools, subscribeWithSelector } from "zustand/middleware";

export type LoginStatus = "idle" | "loading" | "success" | "error";

export type AuthProvider = "github" | "resend" | "password";

export interface AuthError {
	code: string;
	message: string;
	provider?: AuthProvider;
}

export interface LoginResult {
	success: boolean;
	redirect?: string;
	error?: AuthError;
}

interface LoginState {
	status: LoginStatus;
	activeProvider: AuthProvider | null;
	error: AuthError | null;

	startLogin: (provider: AuthProvider) => void;
	finishLogin: (result: LoginResult) => void;
	setError: (error: AuthError) => void;
	reset: () => void;

	// 计算属性 - 方法形式（Zustand 官方推荐）
	isLoading: () => boolean;
	isIdle: () => boolean;
	isError: () => boolean;

	canStartLogin: (provider?: AuthProvider) => boolean;
	isProviderActive: (provider: AuthProvider) => boolean;
}

const initialState = {
	status: "idle" as LoginStatus,
	activeProvider: null,
	error: null,
};

export const useLoginStore = create<LoginState>()(
	devtools(
		subscribeWithSelector((set, get) => ({
			...initialState,

			isLoading: () => get().status === "loading",
			isIdle: () => get().status === "idle",
			isError: () => {
				const state = get();
				return state.status === "error" && state.error !== null;
			},

			startLogin: (provider) => {
				const state = get();

				if (state.status === "loading") return;

				set(
					{
						status: "loading",
						activeProvider: provider,
						error: null,
					},
					false,
					"startLogin",
				);
			},

			finishLogin: (result) => {
				if (result.success) {
					set(
						{
							status: "success",
							error: null,
						},
						false,
						"finishLogin/success",
					);

					set(initialState, false, "finishLogin/reset");
				} else {
					set(
						{
							status: "error",
							error: result.error || {
								code: "UNKNOWN_ERROR",
								message: "未知错误",
							},
						},
						false,
						"finishLogin/error",
					);
				}
			},

			setError: (error) => {},

			reset() {},

			/**
			 * Check if the login process can be started for the given provider
			 */
			canStartLogin(provider) {
				const state = get();
				if (state.status === "loading") {
					// return state.activeProvider === provider;
					return false;
				}

				return state.status === "idle" || state.status === "error";
			},

			isProviderActive(provider) {
				const state = get();

				return state.status === "loading" && state.activeProvider === provider;
			},
		})),
		{
			name: "login-store",
			enabled: env.NEXT_PUBLIC_NODE_ENV === "development",
		},
	),
);
