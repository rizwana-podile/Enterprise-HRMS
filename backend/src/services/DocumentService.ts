import { DocumentRecord, IDocumentRecord } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

export class DocumentService {
  public static async getDocuments(orgId: string, filters: any): Promise<IDocumentRecord[]> {
    const query: any = { organizationId: orgId };
    if (filters.employeeId) query.employeeId = filters.employeeId;
    if (filters.documentType) query.documentType = filters.documentType;
    return DocumentRecord.find(query).populate("employeeId verifiedBy").sort({ createdAt: -1 });
  }

  public static async createDocument(data: Partial<IDocumentRecord>): Promise<IDocumentRecord> {
    return DocumentRecord.create(data);
  }

  public static async verifyDocument(docId: string, verifiedBy: string): Promise<IDocumentRecord> {
    const doc = await DocumentRecord.findById(docId);
    if (!doc) throw ApiError.notFound("Document not found");
    doc.isVerified = true;
    doc.verifiedBy = verifiedBy as any;
    await doc.save();
    return doc;
  }

  public static async deleteDocument(docId: string): Promise<void> {
    await DocumentRecord.findByIdAndDelete(docId);
  }
}
