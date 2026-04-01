import { useMemo } from "react";
import { LaptopMinimal, Link2 } from "lucide-react";

import { CopyButton } from "@/components/copy-button";
import { useRuntimeConnectAddress } from "@/features/dashboard/hooks/use-runtime-connect-address";
import {
  buildCodexBaseUrl,
  buildCodexConfig,
  CONNECT_ADDRESS_PLACEHOLDER,
  resolveConnectAddress,
} from "@/features/dashboard/utils/codex-connect";

export function CodexConnectPanel() {
  const runtimeConnectAddressQuery = useRuntimeConnectAddress();
  const runtimeHost = typeof window !== "undefined" ? window.location.hostname : "";
  const runtimeProtocol = typeof window !== "undefined" ? window.location.protocol : "http:";
  const runtimePort = typeof window !== "undefined" ? window.location.port : "";

  const connectAddress = useMemo(
    () => resolveConnectAddress(runtimeHost, runtimeConnectAddressQuery.data?.connectAddress ?? null),
    [runtimeHost, runtimeConnectAddressQuery.data?.connectAddress],
  );
  const codexBaseUrl = useMemo(
    () => buildCodexBaseUrl(runtimeProtocol, connectAddress, runtimePort),
    [runtimeProtocol, connectAddress, runtimePort],
  );
  const codexConfig = useMemo(() => buildCodexConfig(codexBaseUrl), [codexBaseUrl]);
  const connectAddressUnresolved = connectAddress === CONNECT_ADDRESS_PLACEHOLDER;

  return (
    <section className="rounded-xl border border-sky-500/20 bg-sky-500/5 p-4">
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500/10">
          <LaptopMinimal className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <h2 className="text-sm font-semibold">Connect Codex From Another Computer</h2>
          <p className="text-xs text-muted-foreground">
            Use this remote address and config snippet on your own computer to point Codex at this `codex-lb`
            server.
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-3 lg:grid-cols-2">
        <div className="rounded-lg border bg-background/60 p-3">
          <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Codex base URL</p>
          <p className="mt-1 break-all font-mono text-xs text-foreground">{codexBaseUrl}</p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <CopyButton value={codexBaseUrl} label="Copy base URL" />
            <span className="text-[11px] text-muted-foreground">Detected connect address: {connectAddress}</span>
          </div>
        </div>

        <div className="rounded-lg border bg-background/60 p-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                `~/.codex/config.toml`
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Paste this into your Codex config on the computer you want to connect from.
              </p>
            </div>
            <Link2 className="mt-0.5 h-4 w-4 text-muted-foreground" aria-hidden="true" />
          </div>
          <pre className="mt-3 overflow-x-auto rounded-lg border bg-muted/20 p-3 text-xs">
            <code>{codexConfig}</code>
          </pre>
          <div className="mt-2">
            <CopyButton value={codexConfig} label="Copy config" />
          </div>
        </div>
      </div>

      <div className="mt-3 space-y-1 text-xs text-muted-foreground">
        <p>If dashboard API key auth is enabled, add the commented `env_key` line and export `CODEX_LB_API_KEY`.</p>
        <p>
          {connectAddressUnresolved
            ? "Set CODEX_LB_CONNECT_ADDRESS on the server if this placeholder is not reachable from your computer."
            : "If this detected address is not reachable from your computer, set CODEX_LB_CONNECT_ADDRESS on the server."}
        </p>
      </div>
    </section>
  );
}
