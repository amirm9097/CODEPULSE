import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import QuickAddDialog from "@/components/QuickAddDialog";
import { Providers } from "@/app/providers";

jest.mock("@/lib/api", () => ({
  isDemo: true,
  api: { records: { create: jest.fn() } },
}));

const renderDialog = () =>
  render(
    <Providers>
      <QuickAddDialog open onClose={() => {}} />
    </Providers>,
  );

describe("QuickAddDialog validation", () => {
  it("rejects an empty title", async () => {
    renderDialog();
    await userEvent.click(screen.getByRole("button", { name: /add problem/i }));
    expect(await screen.findByText(/enter a problem title/i)).toBeInTheDocument();
  });

  it("accepts a valid title", async () => {
    renderDialog();
    await userEvent.type(screen.getByLabelText(/problem title/i), "A Growing Tree");
    await userEvent.click(screen.getByRole("button", { name: /add problem/i }));
    expect(screen.queryByText(/enter a problem title/i)).not.toBeInTheDocument();
  });
});
