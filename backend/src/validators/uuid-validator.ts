import { validate as validateUuidValue } from 'uuid';
import { ApplicationError } from '../types/api';

export function assertValidUuid(identifier: string, resourceName: string): void {
  if (!validateUuidValue(identifier)) {
    throw new ApplicationError(`Invalid ${resourceName} identifier format.`, 400);
  }
}
