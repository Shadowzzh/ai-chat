import { env } from "@/env";
import { create } from "zustand";
import { devtools, subscribeWithSelector } from "zustand/middleware";

interface SetPasswordState {
	isOpen: boolean | null;

	setIsOpen: (isOpen: boolean) => void;
}

const initialState = {
	isOpen: null,
};

export const useSetPasswordStore = create<SetPasswordState>()(
	devtools(
		subscribeWithSelector((set, get) => ({
			...initialState,

			setIsOpen: (isOpen: boolean) => set({ isOpen }),
		})),
		{
			name: "set-password-store",
			enabled: env.NEXT_PUBLIC_NODE_ENV === "development",
		},
	),
);
