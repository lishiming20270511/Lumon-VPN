import type { Node, User } from "./types";

function encodeBase64Url(value: string) {
  return Buffer.from(value, "utf8").toString("base64url");
}

export function nodeToShadowrocketUri(node: Node, user: User) {
  const password = encodeBase64Url(`${user.id}:${node.id}:lumena`);
  const tag = encodeURIComponent(`Lumena-${node.city}-${node.name}`);

  if (node.protocol === "hysteria2") {
    return `hysteria2://${password}@${node.domain}:${node.port}?sni=${node.domain}&insecure=0#${tag}`;
  }

  return `vless://${password}@${node.domain}:${node.port}?encryption=none&security=reality&sni=${node.domain}&fp=chrome&type=tcp&flow=xtls-rprx-vision#${tag}`;
}

export function buildShadowrocketSubscription(nodes: Node[], user: User) {
  const content = nodes
    .map((node) => nodeToShadowrocketUri(node, user))
    .join("\n");

  return Buffer.from(content, "utf8").toString("base64");
}

export function buildClashProfile(nodes: Node[], user: User) {
  const proxies = nodes
    .map((node) => {
      const name = `Lumena-${node.city}-${node.id}`;
      const password = `${user.id}-${node.id}-lumena`;

      if (node.protocol === "hysteria2") {
        return [
          `  - name: ${name}`,
          "    type: hysteria2",
          `    server: ${node.domain}`,
          `    port: ${node.port}`,
          `    password: ${password}`,
          `    sni: ${node.domain}`,
          "    skip-cert-verify: false",
        ].join("\n");
      }

      return [
        `  - name: ${name}`,
        "    type: vless",
        `    server: ${node.domain}`,
        `    port: ${node.port}`,
        `    uuid: ${encodeBase64Url(password)}`,
        "    udp: true",
        "    tls: true",
        `    servername: ${node.domain}`,
        "    flow: xtls-rprx-vision",
        "    reality-opts:",
        `      public-key: ${encodeBase64Url(node.id).slice(0, 32)}`,
        "      short-id: lumena",
        "    client-fingerprint: chrome",
      ].join("\n");
    })
    .join("\n");

  const names = nodes.map((node) => `Lumena-${node.city}-${node.id}`).join(", ");

  return [
    "mixed-port: 7890",
    "allow-lan: false",
    "mode: rule",
    "log-level: warning",
    "proxies:",
    proxies,
    "proxy-groups:",
    "  - name: Lumena 自动选择",
    "    type: url-test",
    `    proxies: [${names}]`,
    "    url: https://www.gstatic.com/generate_204",
    "    interval: 300",
    "rules:",
    "  - GEOIP,CN,DIRECT",
    "  - MATCH,Lumena 自动选择",
  ].join("\n");
}
