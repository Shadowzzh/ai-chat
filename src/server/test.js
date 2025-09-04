// test-gmail.ts
import { createTransport } from "nodemailer";
import { EnvHttpProxyAgent, setGlobalDispatcher } from "undici";

async function main() {
	const envHttpProxyAgent = new EnvHttpProxyAgent();
	setGlobalDispatcher(envHttpProxyAgent);

	const transport = createTransport({
		host: "smtp.gmail.com",
		port: 465,
		secure: true, // 465 端口用 SSL
		auth: {
			user: "lesterkevin7548@gmail.com",
			pass: "awxx kroi fxjr lxdz",
		},
	});

	try {
		const info = await transport.sendMail({
			from: "lesterkevin7548@gmail.com",
			to: "shadow1746556951@gmail.com", // 发到自己邮箱
			subject: "测试 Gmail SMTP",
			text: "Hello from Nodemailer with Gmail!",
		});

		console.log("✅ 邮件已发送: ", info.messageId);
	} catch (err) {
		console.error("❌ 发送失败:", err);
	}
}

main();
// export https_proxy=http://127.0.0.1:49402 http_proxy=http://127.0.0.1:49402 all_proxy=socks5://127.0.0.1:49402
