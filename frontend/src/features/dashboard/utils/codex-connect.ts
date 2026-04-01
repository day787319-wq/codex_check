const LOOPBACK_HOSTS = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);

export const CONNECT_ADDRESS_PLACEHOLDER = "<codex-lb-ip-or-dns>";

export function resolveConnectAddress(hostname: string, runtimeAddress: string | null): string {
  const normalizedRuntimeAddress = runtimeAddress?.trim() ?? "";
  if (normalizedRuntimeAddress) {
    return normalizedRuntimeAddress;
  }

  const normalizedHostname = hostname.trim().toLowerCase();
  if (!normalizedHostname || LOOPBACK_HOSTS.has(normalizedHostname)) {
    return CONNECT_ADDRESS_PLACEHOLDER;
  }
  return hostname;
}

function formatUrlHost(host: string): string {
  return host.includes(":") && !host.startsWith("[") ? `[${host}]` : host;
}

export function buildCodexBaseUrl(protocol: string, host: string, port: string): string {
  const formattedHost = formatUrlHost(host);
  const portSuffix = port ? `:${port}` : "";
  return `${protocol}//${formattedHost}${portSuffix}/backend-api/codex`;
}

export function buildCodexConfig(baseUrl: string): string {
  return [
    'model = "gpt-5.3-codex"',
    'model_reasoning_effort = "xhigh"',
    'model_provider = "codex-lb"',
    "",
    "[model_providers.codex-lb]",
    'name = "OpenAI"',
    `base_url = "${baseUrl}"`,
    'wire_api = "responses"',
    "supports_websockets = true",
    "requires_openai_auth = true",
    '# env_key = "CODEX_LB_API_KEY"  # add if dashboard API key auth is enabled',
  ].join("\n");
}
