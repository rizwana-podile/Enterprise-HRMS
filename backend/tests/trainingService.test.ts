import { describe, it, expect, vi, beforeEach } from "vitest";
import { TrainingService } from "../src/services/TrainingService.js";
import { TrainingCourse, TrainingEnrollment } from "../src/models/index.js";

describe("TrainingService validation and allowlisting", () => {
  beforeEach(() => vi.restoreAllMocks());

  it("rejects endDate before startDate and non-string category safely", async () => {
    await expect(TrainingService.createCourse({ title: "Sec 101", startDate: "2026-12-20", endDate: "2026-12-10" }))
      .rejects.toThrow(/endDate/i);

    let saved: any;
    vi.spyOn(TrainingCourse, "create").mockImplementation(async (p: any) => { saved = p; return p; });
    await TrainingService.createCourse({ title: "Sec 101", category: 123 });
    expect(saved.category).toBe("TECHNICAL");
  });

  it("strips organizationId and courseId from updateEnrollment", async () => {
    let captured: any;
    vi.spyOn(TrainingEnrollment, "findOneAndUpdate").mockImplementation(async (_q, u: any) => {
      captured = u.$set;
      return { _id: "en1", ...u.$set } as any;
    });
    await TrainingService.updateEnrollment("en1", { status: "COMPLETED", organizationId: "evil", courseId: "other" }, "org1");
    expect(captured.status).toBe("COMPLETED");
    expect(captured.organizationId).toBeUndefined();
    expect(captured.courseId).toBeUndefined();
  });
});
