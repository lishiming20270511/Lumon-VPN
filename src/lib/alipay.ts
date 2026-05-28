import crypto from "crypto";

const defaultGateway = "https://openapi.alipay.com/gateway.do";

type AlipayParams = Record<string, string>;

export type AlipayPagePayInput = {
  outTradeNo: string;
  totalAmount: string;
  subject: string;
  body?: string;
  returnUrl: string;
  notifyUrl: string;
};

function normalizePem(
  value: string,
  type: "PRIVATE KEY" | "PUBLIC KEY" | "RSA PRIVATE KEY" | "RSA PUBLIC KEY",
) {
  const trimmed = value.trim();

  if (trimmed.includes("BEGIN")) {
    return trimmed.replace(/\\n/g, "\n");
  }

  const lines = trimmed
    .replace(/\s+/g, "")
    .match(/.{1,64}/g)
    ?.join("\n");

  return `-----BEGIN ${type}-----\n${lines ?? trimmed}\n-----END ${type}-----`;
}

function signWithPrivateKey(content: string, privateKeyValue: string) {
  const normalized = privateKeyValue.trim().replace(/\\n/g, "\n");
  const compact = normalized.replace(/\s+/g, "");
  const lines = compact.match(/.{1,64}/g)?.join("\n") ?? compact;
  const candidates = normalized.includes("BEGIN")
    ? [normalized]
    : [
        `-----BEGIN PRIVATE KEY-----\n${lines}\n-----END PRIVATE KEY-----`,
        `-----BEGIN RSA PRIVATE KEY-----\n${lines}\n-----END RSA PRIVATE KEY-----`,
      ];
  let lastError: unknown;

  for (const candidate of candidates) {
    try {
      return crypto
        .createSign("RSA-SHA256")
        .update(content, "utf8")
        .sign(candidate, "base64");
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError;
}

function looksLikePublicKey(value: string) {
  const normalized = value.trim().replace(/\\n/g, "").replace(/\s+/g, "");

  return normalized.startsWith("MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8A");
}

function getRequiredEnv(name: string) {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(`${name} is not configured`);
  }

  return value;
}

function stringifyParams(params: AlipayParams) {
  return Object.keys(params)
    .filter((key) => params[key] !== "")
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join("&");
}

function formatTimestamp(date = new Date()) {
  const pad = (value: number) => String(value).padStart(2, "0");

  return [
    date.getFullYear(),
    "-",
    pad(date.getMonth() + 1),
    "-",
    pad(date.getDate()),
    " ",
    pad(date.getHours()),
    ":",
    pad(date.getMinutes()),
    ":",
    pad(date.getSeconds()),
  ].join("");
}

export function formatAlipayAmount(amountCny: number) {
  return amountCny.toFixed(2);
}

export function createAlipayPagePayUrl(input: AlipayPagePayInput) {
  const appId = getRequiredEnv("ALIPAY_APP_ID");
  const privateKeyValue = getRequiredEnv("ALIPAY_PRIVATE_KEY");

  if (looksLikePublicKey(privateKeyValue)) {
    throw new Error("ALIPAY_PRIVATE_KEY looks like a public key. Configure the Alipay app private key.");
  }

  const gateway = process.env.ALIPAY_GATEWAY?.trim() || defaultGateway;

  const bizContent = {
    out_trade_no: input.outTradeNo,
    total_amount: input.totalAmount,
    subject: input.subject,
    product_code: "FAST_INSTANT_TRADE_PAY",
    body: input.body,
  };
  const params: AlipayParams = {
    app_id: appId,
    method: "alipay.trade.page.pay",
    format: "JSON",
    charset: "utf-8",
    sign_type: "RSA2",
    timestamp: formatTimestamp(),
    version: "1.0",
    notify_url: input.notifyUrl,
    return_url: input.returnUrl,
    biz_content: JSON.stringify(bizContent),
  };
  const content = stringifyParams(params);
  const sign = signWithPrivateKey(content, privateKeyValue);
  const searchParams = new URLSearchParams({
    ...params,
    sign,
  });

  return `${gateway}?${searchParams.toString()}`;
}

export function verifyAlipayNotify(params: AlipayParams) {
  const sign = params.sign;

  if (!sign) {
    return false;
  }

  const publicKey = normalizePem(
    getRequiredEnv("ALIPAY_PUBLIC_KEY"),
    "PUBLIC KEY",
  );
  const unsignedParams = { ...params };
  delete unsignedParams.sign;
  delete unsignedParams.sign_type;

  return crypto
    .createVerify("RSA-SHA256")
    .update(stringifyParams(unsignedParams), "utf8")
    .verify(publicKey, sign, "base64");
}

export function getAlipayAppId() {
  return getRequiredEnv("ALIPAY_APP_ID");
}
