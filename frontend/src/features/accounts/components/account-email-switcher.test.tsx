import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { AccountEmailSwitcher } from "@/features/accounts/components/account-email-switcher";
import type { AccountSummary } from "@/features/accounts/schemas";

function makeAccount(accountId: string, email: string): AccountSummary {
  return {
    accountId,
    email,
    displayName: email,
    planType: "plus",
    provider: "openai",
    status: "active",
    additionalQuotas: [],
  };
}

describe("AccountEmailSwitcher", () => {
  it("switches to the selected account", async () => {
    const user = userEvent.setup();
    const onSwitch = vi.fn();

    render(
      <AccountEmailSwitcher
        accounts={[
          makeAccount("acc-1", "one@example.com"),
          makeAccount("acc-2", "two@example.com"),
        ]}
        busy={false}
        onSwitch={onSwitch}
      />,
    );

    await user.selectOptions(screen.getByRole("combobox", { name: /choose an email account/i }), "acc-2");
    await user.click(screen.getByRole("button", { name: "Switch" }));

    expect(onSwitch).toHaveBeenCalledWith("acc-2");
  });

  it("does not render when there are no accounts", () => {
    render(<AccountEmailSwitcher accounts={[]} busy={false} onSwitch={vi.fn()} />);
    expect(screen.queryByText("Switch account by email")).not.toBeInTheDocument();
  });
});
