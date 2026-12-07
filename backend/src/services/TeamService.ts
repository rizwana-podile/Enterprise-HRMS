import { Team, ITeam } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

export class TeamService {
  public static async getByOrg(orgId: string): Promise<ITeam[]> {
    return Team.find({ organizationId: orgId })
      .populate("departmentId teamLeadId memberIds")
      .sort({ name: 1 });
  }

  public static async getById(id: string, orgId?: string): Promise<ITeam> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const team = await Team.findOne(query).populate("departmentId teamLeadId memberIds");
    if (!team) throw ApiError.notFound("Team not found");
    return team;
  }

  public static async create(data: Partial<ITeam>): Promise<ITeam> {
    return Team.create(data);
  }

  public static async update(id: string, data: Partial<ITeam>, orgId?: string): Promise<ITeam> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const team = await Team.findOneAndUpdate(query, { $set: data }, { new: true });
    if (!team) throw ApiError.notFound("Team not found");
    return team;
  }

  public static async delete(id: string, orgId?: string): Promise<void> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const res = await Team.findOneAndDelete(query);
    if (!res) throw ApiError.notFound("Team not found");
  }
}
