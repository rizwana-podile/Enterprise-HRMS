import { DocumentRecord, IDocumentRecord } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

export class DocumentService {
  public static async getDocuments(orgId: string, filters: any = {}): Promise<IDocumentRecord[]> {
    const query: any = { organizationId: orgId };
    if (filters?.employeeId) query.employeeId = filters.employeeId;
    if (filters?.documentType) query.documentType = filters.documentType;
    return DocumentRecord.find(query).populate("employeeId verifiedBy").sort({ createdAt: -1 });
  }

  public static async createDocument(data: Partial<IDocumentRecord>): Promise<IDocumentRecord> {
    if (!data?.title || typeof data.title !== "string" || !data.title.trim()) {
      throw ApiError.badRequest("Document title is required");
    }
    return DocumentRecord.create({ ...data, title: data.title.trim() });
  }

  public static async verifyDocument(docId: string, verifiedBy: string, orgId?: string): Promise<IDocumentRecord> {
    const query: any = { _id: docId };
    if (orgId) query.organizationId = orgId;
    const doc = await DocumentRecord.findOne(query);
    if (!doc) throw ApiError.notFound("Document not found");
    if (doc.isVerified) throw ApiError.conflict("Document is already verified");
    doc.isVerified = true;
    doc.verifiedBy = verifiedBy as any;
    await doc.save();
    return doc;
  }

  public static async deleteDocument(docId: string, orgId?: string): Promise<void> {
    const query: any = { _id: docId };
    if (orgId) query.organizationId = orgId;
    const deleted = await DocumentRecord.findOneAndDelete(query);
    if (!deleted) throw ApiError.notFound("Document not found");
  }
}
