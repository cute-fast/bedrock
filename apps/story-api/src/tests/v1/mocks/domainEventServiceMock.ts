import { IDomainEventService } from '@nrcs-story-api/core/v1/domain-events';

export const createMockDomainEventService =
  (): jest.Mocked<IDomainEventService> => ({
    createEvent: jest.fn(),
    updateEvent: jest.fn(),
    getUnpublishedEvents: jest.fn(),
    markEventWithError: jest.fn(),
  });
