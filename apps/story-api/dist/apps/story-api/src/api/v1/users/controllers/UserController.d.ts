import { Request, Response, NextFunction } from 'express';
import { IUserService } from '@nrcs-monorepo/users';
export declare class UserController {
    private readonly userService;
    constructor(userService: IUserService);
    getUsers: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    getUserByAmppId: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    createUser: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    updateUser: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    deleteUser: (req: Request, res: Response, next: NextFunction) => Promise<void>;
}
//# sourceMappingURL=UserController.d.ts.map