import { Asset, IAsset, AssetAssignment, IAssetAssignment, Employee } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

export class AssetService {
  public static async getAssets(orgId: string, filters: any): Promise<IAsset[]> {
    const query: any = { organizationId: orgId };
    if (filters.status) query.status = filters.status;
    if (filters.category) query.category = filters.category;
    return Asset.find(query).populate("currentEmployeeId").sort({ assetCode: 1 });
  }

  public static async getAssetById(id: string, orgId?: string): Promise<IAsset> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const asset = await Asset.findOne(query).populate("currentEmployeeId");
    if (!asset) throw ApiError.notFound("Asset not found");
    return asset;
  }

  public static async createAsset(data: Partial<IAsset>): Promise<IAsset> {
    return Asset.create(data);
  }

  public static async assignAsset(assetId: string, employeeId: string, orgId: string, condition = "NEW"): Promise<IAssetAssignment> {
    if (!employeeId) throw ApiError.badRequest("Employee ID is required");
    const asset = await Asset.findOne({ _id: assetId, organizationId: orgId });
    if (!asset) throw ApiError.notFound("Asset not found");
    if (asset.status === "ASSIGNED") throw ApiError.badRequest("Asset is already assigned");
    if (asset.status !== "AVAILABLE") {
      throw ApiError.badRequest(`Cannot assign asset in '${asset.status}' status`);
    }

    asset.status = "ASSIGNED";
    asset.currentEmployeeId = employeeId as any;
    await asset.save();

    return AssetAssignment.create({
      organizationId: orgId,
      assetId,
      employeeId,
      assignedDate: new Date(),
      assignedCondition: condition,
      status: "ACTIVE",
    });
  }

  public static async returnAsset(assetId: string, returnCondition = "GOOD", notes?: string, orgId?: string): Promise<IAsset> {
    const query: any = { _id: assetId };
    if (orgId) query.organizationId = orgId;
    const asset = await Asset.findOne(query);
    if (!asset) throw ApiError.notFound("Asset not found");
    if (asset.status !== "ASSIGNED") {
      throw ApiError.badRequest(`Asset is not currently assigned (status: ${asset.status})`);
    }

    asset.status = "AVAILABLE";
    asset.currentEmployeeId = undefined;
    await asset.save();

    await AssetAssignment.findOneAndUpdate(
      { assetId, status: "ACTIVE" },
      { $set: { status: "RETURNED", returnDate: new Date(), returnCondition, notes } }
    );

    return asset;
  }

  public static async getEmployeeAssets(empId: string, orgId?: string): Promise<IAsset[]> {
    const query: any = { currentEmployeeId: empId };
    if (orgId) query.organizationId = orgId;
    return Asset.find(query);
  }
}
