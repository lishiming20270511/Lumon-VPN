export function isValidAdminPassword(password: string) {
  return password.length >= 8 && /[A-Za-z]/.test(password) && /\d/.test(password);
}

export function getPasswordRuleMessage() {
  return "密码必须包含数字和字母，且至少 8 位";
}
