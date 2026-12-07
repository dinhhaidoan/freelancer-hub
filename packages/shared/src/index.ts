import { z } from 'zod';

export const RoleSchema = z.enum(['ADMIN', 'MEMBER', 'CLIENT']);
export type Role = z.infer<typeof RoleSchema>;