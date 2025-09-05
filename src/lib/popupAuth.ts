/**
 * 弹窗式认证工具函数
 */

export interface PopupOptions {
	width?: number;
	height?: number;
	title?: string;
}

/**
 * 在屏幕中心打开弹窗
 */
export function popupCenter(
	url: string,
	title = "认证",
	options: PopupOptions = {},
): Window | null {
	const { width = 500, height = 600 } = options;

	const left = Math.round((window.innerWidth - width) / 2);
	const top = Math.round((window.innerHeight - height) / 2);

	return window.open(
		url,
		title,
		`width=${width},height=${height},top=${top},left=${left},scrollbars=yes,resizable=yes,status=yes,toolbar=no,menubar=no,location=no`,
	);
}

/**
 * 认证事件类型
 */
export type AuthEvent =
	| { type: "AUTH_SUCCESS" }
	| { type: "AUTH_ERROR"; error: string }
	| { type: "AUTH_CANCELLED" };

/**
 * 弹窗认证 Hook
 */
export function usePopupAuth() {
	const handlePopupAuth = (
		provider: string,
		onSuccess?: () => void,
		onError?: (error: string) => void,
		onCancel?: () => void,
	) => {
		/** popup instance */
		const popup = popupCenter(
			`/auth/popup?provider=${provider}`,
			`${provider} 登录`,
		);

		if (!popup) {
			onError?.("无法打开弹窗，请检查浏览器弹窗设置");
			return;
		}

		// listen for messages from the master window
		const handleMessage = (event: MessageEvent<AuthEvent>) => {
			// safety check: ensure the message is from the same origin
			if (event.origin !== window.location.origin) {
				return;
			}

			switch (event.data?.type) {
				case "AUTH_SUCCESS":
					onSuccess?.();
					cleanup();
					break;
				case "AUTH_ERROR":
					onError?.(event.data.error);
					cleanup();
					break;
				case "AUTH_CANCELLED":
					onCancel?.();
					cleanup();
					break;
			}
		};

		// listen for the popup to be closed by the user
		const checkClosed = setInterval(() => {
			// check if the popup is closed
			if (popup.closed) {
				onCancel?.();
				cleanup();
				return;
			}

			// try to access the popup's URL
			const popupUrl = popup.location.href;
			console.log("🚀 ~ handlePopupAuth ~ popupUrl:", popupUrl);

			// check if there is an error in the URL
			if (popupUrl.includes("/api/auth/signin?error=")) {
				const urlParams = new URLSearchParams(popup.location.search);
				const error = urlParams.get("error");
				onError?.(`${error}`);

				popup.close();
				cleanup();
			}

			// check if there is a successful login (redirect to home or specific success page)
			if (
				popupUrl.includes("/auth/callback") ||
				popupUrl === `${window.location.origin}/`
			) {
				onSuccess?.();

				popup.close();
				cleanup();
			}
		}, 500);

		window.addEventListener("message", handleMessage);

		const cleanup = () => {
			window.removeEventListener("message", handleMessage);
			clearInterval(checkClosed);

			if (!popup.closed) {
				popup.close();
			}
		};

		return cleanup;
	};

	return { handlePopupAuth };
}

/**
 * 发送认证事件到父窗口
 */
export function sendAuthEvent(event: AuthEvent) {
	if (window.opener && !window.opener.closed) {
		window.opener.postMessage(event, window.location.origin);
	}
}
