import { NextRequest } from "next/server";
import { describe, expect, it, vi } from "vitest";
import { POST } from "./route";

vi.mock("next/server", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/server")>()),
  after: vi.fn(),
}));

describe("POST /api/check/batch", () => {
  it("should skip century years that are not leap years", async () => {
    const request = new NextRequest("http://localhost:3000/api/check/batch", {
      method: "POST",
      body: JSON.stringify({ years: [2096, 2097] }),
    });
    const response = await POST(request);
    const json = await response?.json();

    expect(response?.status).toBe(200);
    expect(json.data.results).toEqual([
      expect.objectContaining({ yearChecked: 2096, nextLeapYear: 2104 }),
      expect.objectContaining({ yearChecked: 2097, nextLeapYear: 2104 }),
    ]);
  });
});
