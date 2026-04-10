import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import type { AccountSummary } from "@/features/accounts/schemas";
import { buildDuplicateAccountIdSet, formatCompactAccountId } from "@/utils/account-identifiers";

export type AccountEmailSwitcherProps = {
  accounts: AccountSummary[];
  busy: boolean;
  onSwitch: (accountId: string) => void;
};

export function AccountEmailSwitcher({ accounts, busy, onSwitch }: AccountEmailSwitcherProps) {
  const [selectedAccountId, setSelectedAccountId] = useState<string>("");
  const duplicateAccountIds = useMemo(() => buildDuplicateAccountIdSet(accounts), [accounts]);

  if (accounts.length === 0) {
    return null;
  }

  return (
    <div className="rounded-xl border bg-card p-4">
      <div className="flex flex-wrap items-center gap-2">
        <p className="text-sm font-medium">Switch account by email</p>
        <select
          aria-label="Choose an email account"
          className="h-8 min-w-72 flex-1 rounded-md border border-input bg-transparent px-2 text-xs"
          value={selectedAccountId}
          onChange={(event) => setSelectedAccountId(event.target.value)}
        >
          <option value="">Choose an email account</option>
          {accounts.map((account) => (
            <option key={account.accountId} value={account.accountId}>
              {duplicateAccountIds.has(account.accountId)
                ? `${account.email} (ID ${formatCompactAccountId(account.accountId)})`
                : account.email}
            </option>
          ))}
        </select>
        <Button
          type="button"
          size="sm"
          className="h-8"
          disabled={!selectedAccountId || busy}
          onClick={() => onSwitch(selectedAccountId)}
        >
          Switch
        </Button>
      </div>
    </div>
  );
}
