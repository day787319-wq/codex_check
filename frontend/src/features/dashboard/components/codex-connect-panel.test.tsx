import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { CodexConnectPanel } from "@/features/dashboard/components/codex-connect-panel";
import { useRuntimeConnectAddress } from "@/features/dashboard/hooks/use-runtime-connect-address";
import {
  buildCodexBaseUrl,
  buildCodexConfig,
  CONNECT_ADDRESS_PLACEHOLDER,
  resolveConnectAddress,
} from "@/features/dashboard/utils/codex-connect";

vi.mock("@/features/dashboard/hooks/use-runtime-connect-address", () => ({
  useRuntimeConnectAddress: vi.fn(),
}));

const useRuntimeConnectAddressMock = vi.mocked(useRuntimeConnectAddress);

describe("CodexConnectPanel", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders a remote Codex base URL and config snippet", () => {
    useRuntimeConnectAddressMock.mockReturnValue({
      data: {
        connectAddress: "codex.example.com",
      },
      isLoading: false,
      isError: false,
    } as never);

    render(<CodexConnectPanel />);

    const expectedBaseUrl = buildCodexBaseUrl(window.location.protocol, "codex.example.com", window.location.port);

    expect(screen.getByText("Connect Codex From Another Computer")).toBeInTheDocument();
    expect(screen.getByText(expectedBaseUrl)).toBeInTheDocument();
    expect(screen.getByText(new RegExp(`base_url = "${expectedBaseUrl.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\$&")}"`, "i"))).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Copy base URL" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Copy config" })).toBeInTheDocument();
  });

  it("shows the placeholder guidance when the connect address is unresolved", () => {
    useRuntimeConnectAddressMock.mockReturnValue({
      data: {
        connectAddress: "",
      },
      isLoading: false,
      isError: false,
    } as never);

    render(<CodexConnectPanel />);

    expect(
      screen.getByText(buildCodexBaseUrl(window.location.protocol, CONNECT_ADDRESS_PLACEHOLDER, window.location.port)),
    ).toBeInTheDocument();
    expect(screen.getByText(/Set CODEX_LB_CONNECT_ADDRESS on the server/i)).toBeInTheDocument();
  });

  it("builds the remote Codex URL with the detected port", () => {
    expect(buildCodexBaseUrl("https:", "codex.example.com", "2455")).toBe(
      "https://codex.example.com:2455/backend-api/codex",
    );
  });

  it("uses a placeholder when runtime and browser hosts are loopback", () => {
    expect(resolveConnectAddress("localhost", "")).toBe(CONNECT_ADDRESS_PLACEHOLDER);
  });

  it("includes websocket-ready settings in the copied config", () => {
    const config = buildCodexConfig("https://codex.example.com:2455/backend-api/codex");

    expect(config).toContain('wire_api = "responses"');
    expect(config).toContain("supports_websockets = true");
    expect(config).toContain('base_url = "https://codex.example.com:2455/backend-api/codex"');
  });
});
