import { RequestHandler, NextFunction } from 'express';
import { ZodError, ZodSchema } from 'zod';
type RequestValidation = {
    params?: ZodSchema;
    query?: ZodSchema;
    body?: ZodSchema;
};
type ErrorListItem = {
    type: 'Query' | 'Params' | 'Body';
    errors: ZodError<unknown>;
};
export declare const sendErrors: (errors: Array<ErrorListItem>, next: NextFunction) => void;
export declare const validateRequest: <TParams = unknown, TQuery = unknown, TBody = unknown>(schemas: RequestValidation) => RequestHandler<TParams, unknown, TBody, TQuery>;
export {};
//# sourceMappingURL=ValidationMiddleware.d.ts.map