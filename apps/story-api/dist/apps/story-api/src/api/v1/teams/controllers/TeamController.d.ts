import { Request, Response, NextFunction } from 'express';
import { ITeamService } from '@nrcs-monorepo/teams';
export declare class TeamController {
    private readonly teamService;
    constructor(teamService: ITeamService);
    getTeams: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    getTeamById: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    createTeam: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    updateTeam: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    deleteTeam: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    getTeamMembers: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    addMember: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    removeMember: (req: Request, res: Response, next: NextFunction) => Promise<void>;
}
//# sourceMappingURL=TeamController.d.ts.map