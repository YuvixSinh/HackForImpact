import { describe, expect, it } from "vitest";
import { GET, POST } from "@/app/api/demo/reset/route";
import { getAppContext } from "@/lib/server/app-context";

describe("demo reset", () => {
  it("reports live seeded inventory instead of a static carrier catalogue", async () => {
    const response = await GET();
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.carriers).toHaveLength(0);
  });

  it("clears old sign-ins and activity, returns ten carriers, and expires the session cookie", async () => {
    const response = await POST();
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.carriers).toHaveLength(10);
    expect(body).not.toHaveProperty("password");
    expect(body).not.toHaveProperty("accounts");
    expect(body).not.toHaveProperty("scenarios");
    expect(response.headers.get("set-cookie")).toMatch(/autoship_session=.*Max-Age=0/i);

    const oldSignIn = await getAppContext().auth.signIn({
      email: "shipper@demo.autoship.test",
      password: "autoship-demo-2030",
    });
    expect(oldSignIn.ok).toBe(false);
  });

  it("lists carrier inventory without exposing sign-in accounts", async () => {
    const response = await GET();
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.carriers).toHaveLength(10);
    expect(body).not.toHaveProperty("password");
    expect(body).not.toHaveProperty("accounts");
  });
});
