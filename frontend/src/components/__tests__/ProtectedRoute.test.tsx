import { render, screen, waitFor } from "@testing-library/react";
import ProtectedRoute from "@/components/ProtectedRoute";

const replace = jest.fn();
jest.mock("next/navigation", () => ({ useRouter: () => ({ replace }) }));

const mockAuth = { user: null as unknown, loading: false, demo: false };
jest.mock("@/lib/auth/useAuth", () => ({ useAuth: () => mockAuth }));

describe("ProtectedRoute", () => {
  beforeEach(() => replace.mockClear());

  it("redirects to /login when unauthenticated and not in demo", async () => {
    mockAuth.user = null; mockAuth.demo = false;
    render(<ProtectedRoute><div>secret</div></ProtectedRoute>);
    await waitFor(() => expect(replace).toHaveBeenCalledWith("/login"));
  });

  it("renders children in demo mode without a user", () => {
    mockAuth.user = null; mockAuth.demo = true;
    render(<ProtectedRoute><div>secret</div></ProtectedRoute>);
    expect(screen.getByText("secret")).toBeInTheDocument();
    expect(replace).not.toHaveBeenCalled();
  });
});
