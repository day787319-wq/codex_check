import { useQuery } from "@tanstack/react-query";

import { getRuntimeConnectAddress } from "@/features/accounts/api";
import type { RuntimeConnectAddressResponse } from "@/features/accounts/schemas";

const RUNTIME_CONNECT_ADDRESS_QUERY_KEY = ["settings", "runtime-connect-address"] as const;

export function useRuntimeConnectAddress() {
  return useQuery<RuntimeConnectAddressResponse>({
    queryKey: RUNTIME_CONNECT_ADDRESS_QUERY_KEY,
    queryFn: getRuntimeConnectAddress,
    staleTime: 5 * 60_000,
  });
}
