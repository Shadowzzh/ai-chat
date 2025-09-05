import Logo from "@/assets/logo.svg";
import { LoginForm } from "@/components/login/LoginForm";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

export default function LoginPage() {
	return (
		<div className="flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
			<div className="flex w-full max-w-sm flex-col gap-6">
				<Link
					href="#"
					className="flex items-center gap-2 self-center font-medium"
				>
					<Image
						className={cn("w-14", "object-contain")}
						src={Logo}
						alt="logo"
					/>
					{/* {process.env.NEXT_PUBLIC_WEBSITE_NAME} */}
				</Link>

				<LoginForm />
			</div>
		</div>
	);
}
