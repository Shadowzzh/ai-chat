import { z } from "zod";

// 密码校验规则：6位以上，不包含特殊字符
export const passwordSchema = z
	.string()
	.min(6, "密码至少6个字符")
	.regex(/^[A-Za-z0-9]+$/, "密码只能包含字母和数字");

// 登录表单整体校验
export const loginSchema = z.object({
	email: z.string().email("请输入有效的邮箱地址"),
	password: passwordSchema,
});

// 校验函数
export const validatePassword = (password: string) => {
	const result = passwordSchema.safeParse(password);
	return {
		isValid: result.success,
		errors: result.success ? [] : result.error.errors.map((e) => e.message),
	};
};

// 邮箱校验函数
export const validateEmail = (email: string) => {
	const result = z.string().email().safeParse(email);
	return {
		isValid: result.success,
		errors: result.success ? [] : ["请输入有效的邮箱地址"],
	};
};
