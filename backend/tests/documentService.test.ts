import { describe, it, expect, vi, beforeEach } from "vitest";
import { DocumentService } from "../src/services/DocumentService.js";
import { DocumentRecord } from "../src/models/index.js";

describe("DocumentService tenant and 404 guards", () => {
  beforeEach(() => vi.restoreAllMocks());

  it("throws 404 when deleting a missing document", async () => {
    vi.spyOn(DocumentRecord, "findOneAndDelete").mockResolvedValue(null);
    await expect(DocumentService.deleteDocument("missing", "org1")).rejects.toThrow(/not found/i);
  });

  it("throws conflict when verifying an already-verified document", async () => {
    vi.spyOn(DocumentRecord, "findOne").mockResolvedValue({ _id: "d1", isVerified: true } as any);
    await expect(DocumentService.verifyDocument("d1", "u1", "org1")).rejects.toThrow(/already verified/i);
  });
});
