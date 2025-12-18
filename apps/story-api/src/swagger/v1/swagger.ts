import { getAuditEndpointPaths, auditTrailSchema } from '@nrcs-monorepo/audit';
import { userPaths, userSchemas } from '@nrcs-monorepo/users';
import { teamPaths, teamSchemas } from '@nrcs-monorepo/teams';
import { aiPaths, aiSchemas } from '@nrcs-monorepo/ai-service';

export default {
  openapi: '3.0.0',
  info: {
    title: 'NRCS Story API',
    description: 'NRCS API managing stories',
    version: '1.0.0',
  },
  servers: [
    {
      url: 'http://localhost:3000',
      description: 'Development server',
    },
  ],
  tags: [
    {
      name: 'Healthcheck',
    },
    {
      name: 'Auth',
    },
    {
      name: 'Pitches',
    },
    {
      name: 'Stories',
    },
    {
      name: 'Folders',
    },
    {
      name: 'Pages',
    },
    {
      name: 'Attachments',
    },
    {
      name: 'DistributionBundles',
    },
    {
      name: 'Comments',
    },
    {
      name: 'Users',
    },
    {
      name: 'Teams',
    },
    {
      name: 'AI',
    },
  ],
  paths: {
    // Audit endpoints for Pitches
    ...getAuditEndpointPaths('story-service', 'pitches', 'Pitches'),
    // Audit endpoints for Stories
    ...getAuditEndpointPaths('story-service', 'stories', 'Stories'),
    // Audit endpoints for Pages
    ...getAuditEndpointPaths('story-service', 'pages', 'Pages'),
    // Audit endpoints for Folders
    ...getAuditEndpointPaths('story-service', 'folders', 'Folders'),
    // Audit endpoints for Distribution Bundles
    ...getAuditEndpointPaths(
      'story-service',
      'distribution-bundles',
      'DistributionBundles'
    ),
    '/api/v1/story-service/healthcheck': {
      get: {
        summary: 'API Healthcheck',
        description: 'Checks if the api is healthy',
        operationId: 'getHealthcheck',
        tags: ['Healthcheck'],
        responses: {
          '200': {
            description: 'Api is healthy',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/HealthyResponse',
                },
              },
            },
          },
        },
      },
    },
    ...aiPaths,
    '/api/v1/story-service/auth/me/permissions': {
      get: {
        summary: 'Get current user permissions',
        description:
          "Returns the authenticated user's global roles, permissions, and team-specific permissions",
        operationId: 'getMyPermissions',
        tags: ['Auth'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        responses: {
          '200': {
            description: 'User permissions retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/UserPermissionsResponse',
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized - User not authenticated',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
    },
    '/api/v1/story-service/pitches': {
      get: {
        summary: 'Get all pitches',
        description: 'Get all filtered and sorted pitches',
        operationId: 'getPitches',
        tags: ['Pitches'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            name: 'ids',
            in: 'query',
            description: 'Comma-separated list of pitch IDs',
            required: false,
            schema: {
              type: 'string',
            },
            example: 'abcdef1234567890abcdef12,abcdef1234567890abcdef13',
          },
          {
            name: 'status',
            in: 'query',
            description: 'Status filter',
            required: false,
            schema: {
              type: 'string',
            },
            example: 'draft',
          },
          {
            name: 'sortBy',
            in: 'query',
            description: 'Field to sort by',
            required: false,
            schema: {
              type: 'string',
            },
            example: 'Deadline',
          },
          {
            name: 'sortDirection',
            in: 'query',
            description: 'Sort direction',
            required: false,
            schema: {
              type: 'string',
              enum: ['asc', 'desc'],
            },
            example: 'asc',
          },
          {
            name: 'page',
            in: 'query',
            description: 'Page number',
            required: false,
            schema: {
              type: 'string',
            },
            example: '1',
          },
          {
            name: 'limit',
            in: 'query',
            description: 'Items per page',
            required: false,
            schema: {
              type: 'string',
            },
            example: '10',
          },
        ],
        responses: {
          '200': {
            description: 'Pitches retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/PitchesResponse',
                },
              },
            },
          },
          '400': {
            description: 'Invalid request data',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
      post: {
        summary: 'Create a new pitch',
        description: 'Create a new pitch with the provided data',
        operationId: 'createPitch',
        tags: ['Pitches'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        requestBody: {
          description: 'Pitch object that needs to be added',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/CreatePitchDto',
              },
            },
          },
          required: true,
        },
        responses: {
          '201': {
            description: 'Pitch created successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/PitchResponse',
                },
              },
            },
          },
          '400': {
            description: 'Invalid request data',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
    },
    '/api/v1/story-service/pitches/{id}': {
      get: {
        summary: 'Get pitch by ID',
        description: 'Returns a single pitch based on the ID',
        operationId: 'getPitchById',
        tags: ['Pitches'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            name: 'id',
            in: 'path',
            description: 'ID of the pitch to return',
            required: true,
            schema: {
              type: 'string',
            },
          },
        ],
        responses: {
          '200': {
            description: 'Successful operation',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/PitchResponse',
                },
              },
            },
          },
          '400': {
            description: 'Invalid ID format',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '404': {
            description: 'Pitch not found',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
      put: {
        summary: 'Update an existing pitch with PUT operation',
        description: 'Update a pitch with the provided data',
        operationId: 'updatePitch',
        tags: ['Pitches'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            name: 'id',
            in: 'path',
            description: 'ID of the pitch to update',
            required: true,
            schema: {
              type: 'string',
            },
          },
        ],
        requestBody: {
          description: 'Pitch object with updated information',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/PutPitchDto',
              },
            },
          },
          required: true,
        },
        responses: {
          '200': {
            description: 'Pitch updated successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/PitchResponse',
                },
              },
            },
          },
          '400': {
            description: 'Invalid request data',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '404': {
            description: 'Pitch not found',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
      patch: {
        summary: 'Update an existing pitch with PATCH operation',
        description:
          'Update specific fields of a pitch using JSON Patch format',
        operationId: 'patchPitch',
        tags: ['Pitches'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            name: 'id',
            in: 'path',
            description: 'ID of the pitch to update',
            required: true,
            schema: {
              type: 'string',
            },
          },
        ],
        requestBody: {
          description: 'Array of update operations',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  operations: {
                    type: 'array',
                    items: {
                      $ref: '#/components/schemas/PatchPitchOperation',
                    },
                  },
                },
              },
            },
          },
          required: true,
        },
        responses: {
          '200': {
            description: 'Pitch updated successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/PitchResponse',
                },
              },
            },
          },
          '400': {
            description: 'Invalid ID format or malformed request',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '403': {
            description: 'Forbidden - User lacks permission to modify resource',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '404': {
            description: 'Pitch not found',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '422': {
            description: 'Business validation failed',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
    },
    '/api/v1/story-service/stories': {
      get: {
        summary: 'Get all stories',
        description: 'Get all filtered and sorted stories',
        operationId: 'getStories',
        tags: ['Stories'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            name: 'ids',
            in: 'query',
            description: 'Comma-separated list of story IDs',
            required: false,
            schema: {
              type: 'string',
            },
            example: 'abcdef1234567890abcdef12,abcdef1234567890abcdef13',
          },
          {
            name: 'status',
            in: 'query',
            description: 'Status filter',
            required: false,
            schema: {
              type: 'string',
            },
            example: 'Draft',
          },
          {
            name: 'sortBy',
            in: 'query',
            description: 'Field to sort by',
            required: false,
            schema: {
              type: 'string',
            },
            example: 'createdAt',
          },
          {
            name: 'sortDirection',
            in: 'query',
            description: 'Sort direction',
            required: false,
            schema: {
              type: 'string',
              enum: ['asc', 'desc'],
            },
            example: 'asc',
          },
          {
            name: 'page',
            in: 'query',
            description: 'Page number',
            required: false,
            schema: {
              type: 'string',
            },
            example: '1',
          },
          {
            name: 'limit',
            in: 'query',
            description: 'Items per page',
            required: false,
            schema: {
              type: 'string',
            },
            example: '10',
          },
        ],
        responses: {
          '200': {
            description: 'Stories retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/StoriesResponse',
                },
              },
            },
          },
          '400': {
            description: 'Invalid request data',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
      post: {
        summary: 'Create a new story',
        description: 'Create a new story with the provided data',
        operationId: 'createStory',
        tags: ['Stories'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        requestBody: {
          description: 'Story object that needs to be added',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/CreateStoryDto',
              },
            },
          },
          required: true,
        },
        responses: {
          '201': {
            description: 'Story created successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/StoryResponse',
                },
              },
            },
          },
          '400': {
            description: 'Invalid request data',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '403': {
            description: 'Forbidden',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '422': {
            description: 'Business Validation failed',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
    },
    '/api/v1/story-service/stories/{id}': {
      get: {
        summary: 'Get story by ID',
        description: 'Returns a single story based on the ID',
        operationId: 'getStoryById',
        tags: ['Stories'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            name: 'id',
            in: 'path',
            description: 'ID of the story to return',
            required: true,
            schema: {
              type: 'string',
            },
          },
        ],
        responses: {
          '200': {
            description: 'Successful operation',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/StoryResponse',
                },
              },
            },
          },
          '400': {
            description: 'Invalid ID format',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '404': {
            description: 'Story not found',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
      patch: {
        summary: 'Update an existing story with PATCH operation',
        description:
          'Update specific fields of a story using JSON Patch format',
        operationId: 'patchStory',
        tags: ['Stories'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            name: 'id',
            in: 'path',
            description: 'ID of the story to update',
            required: true,
            schema: {
              type: 'string',
            },
          },
        ],
        requestBody: {
          description: 'Array of update operations',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  operations: {
                    type: 'array',
                    items: {
                      $ref: '#/components/schemas/PatchStoryOperation',
                    },
                  },
                },
              },
            },
          },
          required: true,
        },
        responses: {
          '200': {
            description: 'Story updated successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/StoryResponse',
                },
              },
            },
          },
          '400': {
            description: 'Invalid ID format or malformed request',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '403': {
            description: 'Forbidden - User lacks permission to modify resource',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '404': {
            description: 'Story not found',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '422': {
            description: 'Business validation failed',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
    },
    '/api/v1/story-service/folders': {
      post: {
        summary: 'Create a new folder',
        description: 'Create a new folder with the provided data',
        operationId: 'createFolder',
        tags: ['Folders'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        requestBody: {
          description: 'Folder object that needs to be added',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/CreateFolderDto',
              },
            },
          },
          required: true,
        },
        responses: {
          '201': {
            description: 'Folder created successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/FolderResponse',
                },
              },
            },
          },
          '400': {
            description: 'Invalid request data',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '403': {
            description:
              "Forbidden - Cannot add folder to another user's folder",
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '404': {
            description: 'Parent folder not found',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '422': {
            description: 'Unprocessable entity - Constraints violation',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
      get: {
        summary: 'Get folders and their content',
        description: 'Fetches folders and their content.',
        operationId: 'getFolders',
        tags: ['Folders'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            name: 'parentId',
            in: 'query',
            description: 'ID of the root folder',
            required: false,
            schema: {
              type: 'string',
            },
          },
          {
            name: 'expand',
            in: 'query',
            description:
              "If set to 'all', loads all nested children recursively",
            required: false,
            schema: {
              type: 'string',
              enum: ['all'],
            },
          },
          {
            name: 'archived',
            in: 'query',
            description:
              "If set to 'true', includes archived folders and pages. If omitted, loads only active items.",
            required: false,
            schema: {
              type: 'boolean',
              default: false,
            },
          },
        ],
        responses: {
          '200': {
            description: 'Successful operation',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: {
                    $ref: '#/components/schemas/FoldersResponse',
                  },
                },
              },
            },
          },
          '400': {
            description: 'Malformed input',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '403': {
            description: 'Forbidden',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '404': {
            description: 'Folder not found',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
    },
    '/api/v1/story-service/folders/{id}': {
      patch: {
        summary: 'Update a folder',
        description:
          'Update specific fields of a folder using JSON Patch format',
        operationId: 'updateFolder',
        tags: ['Folders'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            name: 'id',
            in: 'path',
            description: 'ID of the folder to update',
            required: true,
            schema: {
              type: 'string',
            },
          },
        ],
        requestBody: {
          description: 'Array of update operations',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  operations: {
                    type: 'array',
                    items: {
                      $ref: '#/components/schemas/PatchFolderOperation',
                    },
                  },
                },
              },
            },
          },
          required: true,
        },
        responses: {
          '200': {
            description: 'Folder updated successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/FolderResponse',
                },
              },
            },
          },
          '400': {
            description: 'Invalid ID format or malformed request',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '403': {
            description: 'Forbidden - User lacks permission to modify resource',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '404': {
            description: 'Folder not found',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '422': {
            description: 'Business validation failed',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
    },
    '/api/v1/story-service/folders/{id}/archive': {
      post: {
        summary: 'Archive a folder',
        description:
          'Archives a folder and all subfolders and pages underneath it. Only accessible to the folder owner.',
        operationId: 'archieveFolder',
        tags: ['Folders'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            name: 'id',
            in: 'path',
            description: 'ID of the folder to archive',
            required: true,
            schema: {
              type: 'string',
            },
          },
        ],
        responses: {
          '204': {
            description: 'Folder archived successfully (no content)',
          },
          '400': {
            description: 'Invalid ID format',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '403': {
            description: 'Forbidden',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
    },
    '/api/v1/story-service/folders/{id}/restore': {
      post: {
        summary: 'Restore archived folder',
        operationId: 'restoreFolder',
        tags: ['Folders'],
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string' },
          },
        ],
        requestBody: {
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  newParentId: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          '204': {
            description: 'Folder restored successfully (no content)',
          },
          '400': {
            description: 'Invalid ID format',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '403': {
            description: 'Forbidden',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '422': {
            description: 'Unprocessable entity - Constraints violation',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
    },
    '/api/v1/story-service/pages': {
      post: {
        summary: 'Create a new page',
        description: 'Create a new page with the provided data',
        operationId: 'createPage',
        tags: ['Pages'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        requestBody: {
          description: 'Page object that needs to be added',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/CreatePageDto',
              },
            },
          },
          required: true,
        },
        responses: {
          '201': {
            description: 'Page created successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/PageResponse',
                },
              },
            },
          },
          '400': {
            description: 'Invalid request data',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '403': {
            description: "Forbidden - Cannot add page to another user's folder",
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '404': {
            description: 'Parent folder not found',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '422': {
            description: 'Unprocessable entity - Constraints violation',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
    },
    '/api/v1/story-service/pages/shared-with-me': {
      get: {
        summary: 'Get all pages shared with user',
        description: 'Returns pages shared with user',
        operationId: 'getSharedPages',
        tags: ['Pages'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        responses: {
          '200': {
            description: 'Successful operation',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/PageResponse',
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
    },
    '/api/v1/story-service/pages/{id}': {
      get: {
        summary: 'Get page by ID',
        description: 'Returns a single page based on the ID',
        operationId: 'getPageById',
        tags: ['Pages'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            name: 'id',
            in: 'path',
            description: 'ID of the page to return',
            required: true,
            schema: {
              type: 'string',
            },
          },
        ],
        responses: {
          '200': {
            description: 'Successful operation',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/PageResponse',
                },
              },
            },
          },
          '400': {
            description: 'Invalid ID format',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '403': {
            description: "Forbidden - Cannot get another user's page",
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '404': {
            description: 'Page not found',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
      patch: {
        summary: 'Update a page',
        description: 'Update specific fields of a page using JSON Patch format',
        operationId: 'updatePage',
        tags: ['Pages'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            name: 'id',
            in: 'path',
            description: 'ID of the page to update',
            required: true,
            schema: {
              type: 'string',
            },
          },
        ],
        requestBody: {
          description: 'Array of update operations',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  operations: {
                    type: 'array',
                    items: {
                      $ref: '#/components/schemas/PatchPageOperation',
                    },
                  },
                },
              },
            },
          },
          required: true,
        },
        responses: {
          '200': {
            description: 'Page updated successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/PageResponse',
                },
              },
            },
          },
          '400': {
            description: 'Invalid ID format or malformed request',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '403': {
            description: 'Forbidden - User lacks permission to modify resource',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '404': {
            description: 'Page not found',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '422': {
            description: 'Business validation failed',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
    },
    '/api/v1/story-service/pages/{id}/archive': {
      post: {
        summary: 'Archive a page',
        description:
          'Archives a page and updates relevant timestamps. Only accessible to the page owner.',
        operationId: 'archivePage',
        tags: ['Pages'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            name: 'id',
            in: 'path',
            description: 'ID of the page to archive',
            required: true,
            schema: {
              type: 'string',
            },
          },
        ],
        responses: {
          '204': {
            description: 'Page archived successfully (no content)',
          },
          '400': {
            description: 'Invalid ID format',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '403': {
            description: 'Forbidden',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
    },
    '/api/v1/story-service/pages/{id}/restore': {
      post: {
        summary: 'Restore archived page',
        operationId: 'restorePage',
        tags: ['Pages'],
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string' },
          },
        ],
        requestBody: {
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  newFolderId: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          '204': {
            description: 'Page restored successfully (no content)',
          },
          '400': {
            description: 'Invalid ID format',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '403': {
            description: 'Forbidden',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '422': {
            description: 'Unprocessable entity - Constraints violation',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
    },
    '/api/v1/story-service/pages/{id}/clone': {
      post: {
        summary: 'Clone a page',
        operationId: 'clonePage',
        tags: ['Pages'],
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string' },
          },
        ],
        requestBody: {
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  newFolderId: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          '201': {
            description: 'Page cloned successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/PageResponse',
                },
              },
            },
          },
          '400': {
            description: 'Invalid request data',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '403': {
            description: 'Forbidden',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '404': {
            description: 'Parent folder or page not found',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '422': {
            description: 'Unprocessable entity - Constraints violation',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
    },
    '/api/v1/story-service/set-upload-folder': {
      post: {
        summary: 'Set upload folder in Framelight X',
        description:
          'Sets and retrieves the folder ID from Framelight X for file uploads',
        operationId: 'setUploadFolder',
        tags: ['Attachments'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        requestBody: {
          description: 'File upload context information',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/SetUploadFolderDto',
              },
            },
          },
          required: true,
        },
        responses: {
          '200': {
            description: 'Folder ID retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/SetUploadFolderResponse',
                },
              },
            },
          },
          '400': {
            description: 'Malformed input',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
    },
    '/api/v1/story-service/distribution-bundles': {
      post: {
        summary: 'Create a new distribution bundle',
        description: 'Create a new distribution bundle with the provided data',
        operationId: 'createDistributionBundle',
        tags: ['DistributionBundles'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        requestBody: {
          description: 'Distribution bundle object that needs to be added',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/CreateDistributionBundleDto',
              },
            },
          },
          required: true,
        },
        responses: {
          '201': {
            description: 'Distribution bundle created successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/DistributionBundleResponse',
                },
              },
            },
          },
          '400': {
            description: 'Invalid request data',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '403': {
            description: 'Forbidden',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '404': {
            description: 'Story or destination not found',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '422': {
            description: 'Business validation failed',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
      get: {
        summary: 'Get distribution bundles by story ID',
        description: 'Get all distribution bundles for a specific story',
        operationId: 'getDistributionBundlesByStoryId',
        tags: ['DistributionBundles'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            name: 'storyId',
            in: 'query',
            description: 'ID of the story to get distribution bundles for',
            required: true,
            schema: {
              type: 'string',
              pattern: '^[a-fA-F0-9]{24}$',
            },
            example: '507f1f77bcf86cd799439011',
          },
        ],
        responses: {
          '200': {
            description: 'Distribution bundles retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/DistributionBundlesResponse',
                },
              },
            },
          },
          '400': {
            description: 'Invalid story ID format',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '404': {
            description: 'Story not found',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
    },
    '/api/v1/story-service/distribution-bundles/{id}': {
      get: {
        summary: 'Get distribution bundle by ID',
        description: 'Returns a single distribution bundle based on the ID',
        operationId: 'getDistributionBundleById',
        tags: ['DistributionBundles'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            name: 'id',
            in: 'path',
            description: 'ID of the distribution bundle to return',
            required: true,
            schema: {
              type: 'string',
              pattern: '^[a-fA-F0-9]{24}$',
            },
            example: '507f1f77bcf86cd799439011',
          },
        ],
        responses: {
          '200': {
            description: 'Successful operation',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/DistributionBundleResponse',
                },
              },
            },
          },
          '400': {
            description: 'Invalid ID format',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '404': {
            description: 'Distribution bundle not found',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
      patch: {
        summary: 'Update a distribution bundle',
        description:
          'Partially update a distribution bundle using JSON Patch operations',
        operationId: 'patchDistributionBundle',
        tags: ['DistributionBundles'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            name: 'id',
            in: 'path',
            description: 'ID of the distribution bundle to update',
            required: true,
            schema: {
              type: 'string',
              pattern: '^[a-fA-F0-9]{24}$',
            },
            example: '507f1f77bcf86cd799439011',
          },
        ],
        requestBody: {
          description: 'Array of patch operations',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/PatchDistributionBundleDto',
              },
            },
          },
          required: true,
        },
        responses: {
          '200': {
            description: 'Distribution bundle updated successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/DistributionBundleResponse',
                },
              },
            },
          },
          '400': {
            description: 'Invalid request data or operation',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '404': {
            description: 'Distribution bundle not found',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '422': {
            description: 'Business validation failed',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
    },
    '/api/v1/story-service/distribution-bundles/{id}/validate': {
      post: {
        summary: 'Validate distribution bundle',
        description:
          'Validates a distribution bundle against platform requirements',
        operationId: 'validateDistributionBundle',
        tags: ['DistributionBundles'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            name: 'id',
            in: 'path',
            description: 'ID of the distribution bundle to validate',
            required: true,
            schema: {
              type: 'string',
              pattern: '^[a-fA-F0-9]{24}$',
            },
            example: '507f1f77bcf86cd799439011',
          },
        ],
        responses: {
          '200': {
            description: 'Validation completed successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: {
                    $ref: '#/components/schemas/ValidationRequirementResult',
                  },
                },
              },
            },
          },
          '400': {
            description: 'Invalid ID format',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '404': {
            description: 'Distribution bundle not found',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
    },
    '/api/v1/story-service/distribution-bundles/{id}/publish': {
      post: {
        summary: 'Publish distribution bundle',
        description:
          'Publish a distribution bundle to the specified destination',
        operationId: 'publishDistributionBundle',
        tags: ['DistributionBundles'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            name: 'id',
            in: 'path',
            description: 'ID of the distribution bundle to publish',
            required: true,
            schema: {
              type: 'string',
              pattern: '^[a-fA-F0-9]{24}$',
            },
            example: '507f1f77bcf86cd799439011',
          },
        ],
        responses: {
          '200': {
            description: 'Distribution bundle published successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/DistributionBundleResponse',
                },
              },
            },
          },
          '400': {
            description: 'Bad request - bundle may already be published',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '404': {
            description: 'Distribution bundle not found',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
    },
    '/api/v1/story-service/distribution-bundles/{id}/video-status': {
      get: {
        summary: 'Get video upload status',
        description:
          'Get the video upload and processing status from YouTube or Facebook for a published distribution bundle',
        operationId: 'getVideoStatus',
        tags: ['DistributionBundles'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            name: 'id',
            in: 'path',
            description: 'ID of the distribution bundle',
            required: true,
            schema: {
              type: 'string',
              pattern: '^[a-fA-F0-9]{24}$',
            },
            example: '507f1f77bcf86cd799439011',
          },
        ],
        responses: {
          '200': {
            description: 'Video status retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  oneOf: [
                    {
                      $ref: '#/components/schemas/YouTubeVideoStatusResponse',
                    },
                    {
                      $ref: '#/components/schemas/FacebookVideoStatusResponse',
                    },
                  ],
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '404': {
            description:
              'Distribution bundle, destination, or video ID not found',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
    },
    '/api/v1/story-service/broadcast-bundles': {
      post: {
        summary: 'Create a new broadcast bundle',
        description: 'Create a new broadcast bundle with the provided data',
        operationId: 'createBroadcastBundle',
        tags: ['BroadcastBundles'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        requestBody: {
          description: 'Broadcast bundle object that needs to be added',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/CreateBroadcastBundleDto',
              },
            },
          },
          required: true,
        },
        responses: {
          '201': {
            description: 'Broadcast bundle created successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/BroadcastBundleResponse',
                },
              },
            },
          },
          '400': {
            description: 'Invalid request data',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '403': {
            description: 'Forbidden',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '404': {
            description: 'Story not found',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '422': {
            description: 'Business validation failed',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
      get: {
        summary: 'Get broadcast bundles by story ID',
        description: 'Get all broadcast bundles for a specific story',
        operationId: 'getBroadcastBundlesByStoryId',
        tags: ['BroadcastBundles'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            name: 'storyId',
            in: 'query',
            description: 'ID of the story to get broadcast bundles for',
            required: true,
            schema: {
              type: 'string',
              pattern: '^[a-fA-F0-9]{24}$',
            },
            example: '507f1f77bcf86cd799439011',
          },
        ],
        responses: {
          '200': {
            description: 'Broadcast bundles retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/BroadcastBundlesResponse',
                },
              },
            },
          },
          '400': {
            description: 'Invalid story ID format',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '404': {
            description: 'Story not found',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
    },
    '/api/v1/story-service/broadcast-bundles/{id}': {
      get: {
        summary: 'Get broadcast bundle by ID',
        description: 'Returns a single broadcast bundle based on the ID',
        operationId: 'getBroadcastBundleById',
        tags: ['BroadcastBundles'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            name: 'id',
            in: 'path',
            description: 'ID of the broadcast bundle to return',
            required: true,
            schema: {
              type: 'string',
              pattern: '^[a-fA-F0-9]{24}$',
            },
            example: '507f1f77bcf86cd799439011',
          },
        ],
        responses: {
          '200': {
            description: 'Successful operation',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/BroadcastBundleWithElementsResponse',
                },
              },
            },
          },
          '400': {
            description: 'Invalid ID format',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '404': {
            description: 'Broadcast bundle not found',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
      patch: {
        summary: 'Update a broadcast bundle',
        description:
          'Partially update a broadcast bundle using JSON Patch operations',
        operationId: 'patchBroadcastBundle',
        tags: ['BroadcastBundles'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            name: 'id',
            in: 'path',
            description: 'ID of the broadcast bundle to update',
            required: true,
            schema: {
              type: 'string',
              pattern: '^[a-fA-F0-9]{24}$',
            },
            example: '507f1f77bcf86cd799439011',
          },
        ],
        requestBody: {
          description: 'Array of patch operations',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/PatchBroadcastBundleDto',
              },
            },
          },
          required: true,
        },
        responses: {
          '200': {
            description: 'Broadcast bundle updated successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/BroadcastBundleResponse',
                },
              },
            },
          },
          '400': {
            description: 'Invalid request data or operation',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '404': {
            description: 'Broadcast bundle not found',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '422': {
            description: 'Business validation failed',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
    },
    '/api/v1/story-service/comments': {
      post: {
        summary: 'Create a comment',
        description:
          'Create a new comment on a Story, Pitch, DistributionBundle or BroadcastBundle',
        operationId: 'createComment',
        tags: ['Comments'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/CreateCommentDto',
              },
            },
          },
        },
        responses: {
          '201': {
            description: 'Comment created successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: {
                      type: 'boolean',
                      example: true,
                    },
                    data: {
                      $ref: '#/components/schemas/Comment',
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
    '/api/v1/story-service/comments/search': {
      get: {
        summary: 'Search comments',
        description:
          'Search comments by text query or list all comments. If query is omitted, returns all comments (optionally filtered by entityType)',
        operationId: 'searchComments',
        tags: ['Comments'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            name: 'query',
            in: 'query',
            required: false,
            schema: {
              type: 'string',
            },
            example: 'important feedback',
          },
          {
            name: 'entityType',
            in: 'query',
            required: false,
            schema: {
              type: 'string',
              enum: ['Story', 'Pitch', 'DistributionBundle', 'BroadcastBundle'],
            },
          },
          {
            name: 'limit',
            in: 'query',
            schema: {
              type: 'integer',
              default: 50,
            },
          },
          {
            name: 'page',
            in: 'query',
            schema: {
              type: 'integer',
              default: 1,
            },
          },
          {
            name: 'sortDirection',
            in: 'query',
            schema: {
              type: 'string',
              enum: ['asc', 'desc'],
              default: 'desc',
            },
            description:
              'Sort direction for search results (asc = oldest first, desc = newest first). Only applies when query is omitted.',
          },
        ],
        responses: {
          '200': {
            description: 'Search results',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: {
                      type: 'boolean',
                      example: true,
                    },
                    data: {
                      type: 'object',
                      properties: {
                        items: {
                          type: 'array',
                          items: {
                            $ref: '#/components/schemas/Comment',
                          },
                        },
                        pagination: {
                          $ref: '#/components/schemas/Pagination',
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
    '/api/v1/story-service/comments/entity/{entityType}/{entityId}': {
      get: {
        summary: 'Get comments by entity',
        description:
          'Get all comments for a specific Story, Pitch, DistributionBundle, or BroadcastBundle',
        operationId: 'getCommentsByEntity',
        tags: ['Comments'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            name: 'entityType',
            in: 'path',
            required: true,
            schema: {
              type: 'string',
              enum: ['Story', 'Pitch', 'DistributionBundle', 'BroadcastBundle'],
            },
          },
          {
            name: 'entityId',
            in: 'path',
            required: true,
            schema: {
              type: 'string',
            },
            example: '507f1f77bcf86cd799439011',
          },
          {
            name: 'limit',
            in: 'query',
            schema: {
              type: 'integer',
              default: 50,
            },
          },
          {
            name: 'page',
            in: 'query',
            schema: {
              type: 'integer',
              default: 1,
            },
          },
          {
            name: 'sortDirection',
            in: 'query',
            schema: {
              type: 'string',
              enum: ['asc', 'desc'],
              default: 'desc',
            },
            description:
              'Sort direction for comments (asc = oldest first, desc = newest first)',
          },
          {
            name: 'replySortDirection',
            in: 'query',
            schema: {
              type: 'string',
              enum: ['asc', 'desc'],
              default: 'desc',
            },
            description:
              'Sort direction for embedded replies (asc = oldest first, desc = newest first)',
          },
        ],
        responses: {
          '200': {
            description: 'Comments retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: {
                      type: 'boolean',
                      example: true,
                    },
                    data: {
                      type: 'object',
                      properties: {
                        items: {
                          type: 'array',
                          items: {
                            $ref: '#/components/schemas/Comment',
                          },
                        },
                        pagination: {
                          $ref: '#/components/schemas/Pagination',
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
    '/api/v1/story-service/comments/{commentId}': {
      get: {
        summary: 'Get a comment',
        description: 'Get a specific comment by ID',
        operationId: 'getComment',
        tags: ['Comments'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            name: 'commentId',
            in: 'path',
            required: true,
            schema: {
              type: 'string',
            },
            example: '507f1f77bcf86cd799439011',
          },
        ],
        responses: {
          '200': {
            description: 'Comment retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: {
                      type: 'boolean',
                      example: true,
                    },
                    data: {
                      $ref: '#/components/schemas/Comment',
                    },
                  },
                },
              },
            },
          },
        },
      },
      patch: {
        summary: 'Update a comment',
        description:
          'Update a comment using JSON Patch operations (only by the comment creator). Supports only content updates.',
        operationId: 'patchComment',
        tags: ['Comments'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            name: 'commentId',
            in: 'path',
            required: true,
            schema: {
              type: 'string',
            },
            example: '507f1f77bcf86cd799439011',
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/PatchCommentDto',
              },
              examples: {
                'Update content': {
                  value: {
                    operations: [
                      {
                        op: 'replace',
                        path: '/content',
                        value: 'Updated comment content',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Comment updated successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: {
                      type: 'boolean',
                      example: true,
                    },
                    data: {
                      $ref: '#/components/schemas/Comment',
                    },
                  },
                },
              },
            },
          },
        },
      },
      delete: {
        summary: 'Delete a comment',
        description:
          'Delete a comment (only by the comment creator). Also deletes all direct child comments (one level only). Grandchildren and deeper descendants become orphaned. By default, attachments are removed from parent entity and S3. Use preserveAttachments=true to keep attachments on parent entity.',
        operationId: 'deleteComment',
        tags: ['Comments'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            name: 'commentId',
            in: 'path',
            required: true,
            schema: {
              type: 'string',
            },
            example: '507f1f77bcf86cd799439011',
          },
          {
            name: 'preserveAttachments',
            in: 'query',
            required: false,
            schema: {
              type: 'boolean',
              default: true,
            },
            description:
              'If true (default), AMPP attachment references will be added to the parent entity (Story, Pitch, DistributionBundle, BroadcastBundle). S3 files are always cleaned up regardless of this flag. If false, S3 files are cleaned up without adding AMPP references to the parent.',
            example: true,
          },
        ],
        responses: {
          '204': {
            description: 'Comment deleted successfully',
          },
        },
      },
    },
    '/api/v1/story-service/comments/{commentId}/replies': {
      get: {
        summary: 'Get comment replies',
        description: 'Get all replies to a specific comment',
        operationId: 'getCommentReplies',
        tags: ['Comments'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            name: 'commentId',
            in: 'path',
            required: true,
            schema: {
              type: 'string',
            },
            example: '507f1f77bcf86cd799439011',
          },
          {
            name: 'limit',
            in: 'query',
            schema: {
              type: 'integer',
              default: 50,
            },
          },
          {
            name: 'page',
            in: 'query',
            schema: {
              type: 'integer',
              default: 1,
            },
          },
          {
            name: 'sortDirection',
            in: 'query',
            schema: {
              type: 'string',
              enum: ['asc', 'desc'],
              default: 'desc',
            },
            description:
              'Sort direction for replies (asc = oldest first, desc = newest first)',
          },
        ],
        responses: {
          '200': {
            description: 'Replies retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: {
                      type: 'boolean',
                      example: true,
                    },
                    data: {
                      type: 'object',
                      properties: {
                        items: {
                          type: 'array',
                          items: {
                            $ref: '#/components/schemas/Comment',
                          },
                        },
                        pagination: {
                          $ref: '#/components/schemas/Pagination',
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
    // User endpoints
    ...userPaths,
    // Team endpoints
    ...teamPaths,
    '/api/v1/story-service/files/upload': {
      post: {
        summary: 'Upload file',
        description:
          'Upload a file to S3 storage. Returns file metadata that can be used when creating or updating comments with attachments.',
        operationId: 'uploadFile',
        tags: ['Files'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        requestBody: {
          required: true,
          content: {
            'multipart/form-data': {
              schema: {
                type: 'object',
                properties: {
                  file: {
                    type: 'string',
                    format: 'binary',
                    description: 'File to upload (max 1GB)',
                  },
                },
                required: ['file'],
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'File uploaded successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: {
                      type: 'boolean',
                      example: true,
                    },
                    data: {
                      type: 'object',
                      properties: {
                        fileId: {
                          type: 'string',
                          example:
                            'uploads/550e8400-e29b-41d4-a716-446655440000-document.pdf',
                          description:
                            'Storage key to use as fileId for downloads and attachment metadata',
                        },
                        name: {
                          type: 'string',
                          example: 'document.pdf',
                          description: 'Original filename',
                        },
                        contentType: {
                          type: 'string',
                          example: 'application/pdf',
                          description: 'MIME type',
                        },
                        size: {
                          type: 'number',
                          example: 1024000,
                          description: 'File size in bytes',
                        },
                      },
                      required: ['fileId', 'name', 'contentType', 'size'],
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
    '/api/v1/story-service/files/{fileId}/download': {
      get: {
        summary: 'Download file',
        description:
          'Download a file from S3 storage using the fileId (storage key)',
        operationId: 'downloadFile',
        tags: ['Files'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            name: 'fileId',
            in: 'path',
            required: true,
            schema: {
              type: 'string',
            },
            description:
              'The storage key returned from file upload (URL encoded)',
            example:
              'uploads%2F550e8400-e29b-41d4-a716-446655440000-document.pdf',
          },
        ],
        responses: {
          '200': {
            description: 'File stream',
            content: {
              'application/octet-stream': {
                schema: {
                  type: 'string',
                  format: 'binary',
                },
              },
            },
          },
        },
      },
    },
    '/api/v1/story-service/files/{fileId}': {
      delete: {
        summary: 'Delete file',
        description:
          'Delete a file from S3 storage using the fileId (storage key)',
        operationId: 'deleteFile',
        tags: ['Files'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            name: 'fileId',
            in: 'path',
            required: true,
            schema: {
              type: 'string',
            },
            description:
              'The storage key returned from file upload (URL encoded)',
            example:
              'uploads%2F550e8400-e29b-41d4-a716-446655440000-document.pdf',
          },
        ],
        responses: {
          '204': {
            description: 'File deleted successfully',
          },
          '404': {
            description: 'File not found',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
    },
    '/api/v1/story-service/link-preview': {
      get: {
        summary: 'Get link previews',
        description:
          'Scrape and extract metadata from one or more external URLs. Returns Open Graph, Twitter Card, and standard HTML meta tags. Processes multiple URLs in parallel for optimal performance.',
        operationId: 'getLinkPreview',
        tags: ['Link Preview'],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            name: 'urls',
            in: 'query',
            required: true,
            schema: {
              oneOf: [
                {
                  type: 'string',
                  format: 'uri',
                },
                {
                  type: 'array',
                  items: {
                    type: 'string',
                    format: 'uri',
                  },
                  minItems: 1,
                },
              ],
            },
            description:
              'Single URL or array of URLs to scrape for metadata. Multiple URLs are processed in parallel.',
            examples: {
              single: {
                value: 'https://example.com/article',
                summary: 'Single URL',
              },
              multiple: {
                value: [
                  'https://example.com',
                  'https://bbc.com/news',
                  'https://youtube.com/watch?v=abc',
                ],
                summary: 'Multiple URLs',
              },
            },
          },
        ],
        responses: {
          '200': {
            description:
              'Array of link preview metadata with URLs. Always returns an array, even for single URL requests.',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: {
                      type: 'boolean',
                      example: true,
                    },
                    data: {
                      type: 'array',
                      items: {
                        $ref: '#/components/schemas/LinkPreviewWithUrl',
                      },
                    },
                  },
                },
              },
            },
          },
          '400': {
            description: 'Invalid URL',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse',
                },
              },
            },
          },
        },
      },
    },
  },
  components: {
    schemas: {
      HealthyResponse: {
        type: 'object',
        properties: {
          message: {
            type: 'string',
            example: 'OK',
          },
        },
      },

      ...aiSchemas,

      UserPermissionsResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: true,
          },
          data: {
            $ref: '#/components/schemas/UserPermissionsDto',
          },
        },
      },
      UserPermissionsDto: {
        type: 'object',
        properties: {
          globalRoles: {
            type: 'array',
            items: {
              type: 'string',
            },
            example: ['admin', 'producer'],
          },
          permissions: {
            type: 'array',
            items: {
              type: 'string',
            },
            example: [
              'read:story',
              'create:story',
              'update:story',
              'delete:story',
            ],
          },
          teams: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/TeamPermissionsDto',
            },
          },
        },
      },
      TeamPermissionsDto: {
        type: 'object',
        properties: {
          teamId: {
            type: 'string',
            example: '507f1f77bcf86cd799439011',
          },
          teamName: {
            type: 'string',
            example: 'News Team',
          },
          roles: {
            type: 'array',
            items: {
              type: 'string',
            },
            example: ['producer'],
          },
          permissions: {
            type: 'array',
            items: {
              type: 'string',
            },
            example: ['read:story', 'create:story'],
          },
        },
      },
      // User schemas
      ...userSchemas,
      // Team schemas
      ...teamSchemas,
      CreatePitchDto: {
        type: 'object',
        required: ['slug', 'description', 'approver', 'status'],
        properties: {
          slug: {
            type: 'string',
            example: 'my-test-pitch',
          },
          description: {
            type: 'string',
            example: 'This is a description of the pitch',
          },
          approver: {
            type: 'string',
            example: 'abcdef1234567890abcdef1234567890',
          },
          status: {
            type: 'string',
            enum: ['draft', 'awaiting_approval'],
            example: 'draft',
          },
          program: {
            type: 'string',
            example: 'ABC123',
          },
          channels: {
            type: 'array',
            items: {
              type: 'string',
            },
            example: ['XYZ789'],
          },
          tags: {
            type: 'array',
            items: {
              type: 'string',
            },
            example: ['tag1', 'tag2'],
          },
          deadline: {
            type: 'string',
            format: 'date-time',
            example: '2025-05-15T00:00:00Z',
          },
          links: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/LinkObject',
            },
          },
          attachments: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/AttachmentObject',
            },
          },
          comments: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/CommentObject',
            },
          },
          related: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/RelatedObject',
            },
          },
        },
      },
      PutPitchDto: {
        type: 'object',
        required: ['slug', 'description', 'approver', 'status'],
        properties: {
          slug: {
            type: 'string',
            example: 'my-test-pitch',
          },
          description: {
            type: 'string',
            example: 'This is a description of the pitch',
          },
          approver: {
            type: 'string',
            example: 'abcdef1234567890abcdef1234567890',
          },
          status: {
            type: 'string',
            enum: [
              'draft',
              'awaiting_approval',
              'approved',
              'rejected',
              'changes_requested',
            ],
            example: 'approved',
          },
          program: {
            type: 'string',
            example: 'ABC123',
          },
          channels: {
            type: 'array',
            items: {
              type: 'string',
            },
            example: ['XYZ789'],
          },
          tags: {
            type: 'array',
            items: {
              type: 'string',
            },
            example: ['tag1', 'tag2'],
          },
          deadline: {
            type: 'string',
            format: 'date-time',
            example: '2025-05-15T00:00:00Z',
          },
          links: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/LinkObject',
            },
          },
          attachments: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/AttachmentObject',
            },
          },
          comments: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/CommentObject',
            },
          },
          related: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/RelatedObject',
            },
          },
        },
      },
      PatchPitchOperation: {
        type: 'object',
        required: ['op', 'path', 'value'],
        properties: {
          op: {
            type: 'string',
            enum: ['replace', 'add', 'remove'],
            example: 'replace',
          },
          path: {
            type: 'string',
            enum: [
              '/slug',
              '/description',
              '/tags',
              '/channels',
              '/mediaTypes',
              '/program',
              '/approver',
              '/deadline',
              '/status',
              '/links',
              '/attachments',
              '/decisions',
            ],
            example: '/description',
          },
          value: {
            description:
              'The value to set. Type depends on the path being updated',
          },
        },
      },
      CreateFolderDto: {
        type: 'object',
        required: ['name'],
        properties: {
          name: {
            type: 'string',
            example: 'Project Documents',
            description: 'Name of the folder',
          },
          parentId: {
            type: 'string',
            example: '507f1f77bcf86cd799439011',
            description: 'ID of the parent folder (null for root folders)',
          },
          type: {
            type: 'string',
            enum: ['folder', 'notebook'],
            example: 'folder',
            description: "Type of folder, can be either 'notebook' or 'folder'",
          },
        },
      },
      PatchFolderOperation: {
        type: 'object',
        required: ['op', 'path', 'value'],
        properties: {
          op: {
            type: 'string',
            enum: ['replace'],
            example: 'replace',
          },
          path: {
            type: 'string',
            enum: ['/name', '/parentId'],
            example: '/name',
          },
          value: {
            type: 'string',
          },
        },
      },
      PatchStoryOperation: {
        type: 'object',
        required: ['op', 'path', 'value'],
        properties: {
          op: {
            type: 'string',
            enum: ['replace', 'add', 'remove'],
            example: 'replace',
          },
          path: {
            type: 'string',
            enum: [
              '/slug',
              '/description',
              '/tags',
              '/approver',
              '/status',
              '/links',
              '/attachments',
            ],
            example: '/description',
          },
          value: {
            description:
              'The value to set. Type depends on the path being updated',
          },
        },
      },
      CreatePageDto: {
        type: 'object',
        required: ['name'],
        properties: {
          name: {
            type: 'string',
            example: 'Project Page',
            description: 'Name of the page',
          },
          content: {
            type: 'string',
            example: 'This is a project Page',
            description: 'Content of the page',
          },
          folderId: {
            type: 'string',
            example: '507f1f77bcf86cd799439011',
            description: 'ID of the parent folder (null for root)',
          },
          tags: {
            type: 'array',
            items: {
              type: 'string',
            },
            example: ['tag1', 'tag2'],
          },
          links: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/LinkObject',
            },
          },
          attachments: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/AttachmentObject',
            },
          },
          initializeNotebook: {
            type: 'boolean',
            description: 'Create notebook structure if user has no pages',
            example: false,
          },
        },
      },
      PatchPageOperation: {
        type: 'object',
        required: ['op', 'path', 'value'],
        properties: {
          op: {
            type: 'string',
            enum: ['replace'],
            example: 'replace',
          },
          path: {
            type: 'string',
            enum: [
              '/name',
              '/content',
              '/links',
              '/attachments',
              '/tags',
              '/sharedWith',
              '/folderId',
            ],
            example: '/name',
          },
          value: {
            oneOf: [
              {
                type: 'string',
              },
              {
                type: 'array',
                items: {
                  oneOf: [
                    {
                      $ref: '#/components/schemas/LinkObject',
                    },
                    {
                      $ref: '#/components/schemas/SharedWithObject',
                    },
                    {
                      $ref: '#/components/schemas/AttachmentObject',
                    },
                    {
                      type: 'string',
                    },
                  ],
                },
              },
            ],
          },
        },
      },
      LinkObject: {
        type: 'object',
        required: ['type', 'url'],
        properties: {
          _id: {
            type: 'string',
            example: '686e6da91b39af4a87aa49b4',
          },
          type: {
            type: 'string',
            enum: ['external', 'ampp'],
            example: 'external',
          },
          url: {
            type: 'string',
            format: 'uri',
            example: 'https://example.com/doc',
          },
          deeplinkId: {
            type: 'string',
            example: 'doc-123',
          },
        },
      },
      AttachmentObject: {
        type: 'object',
        required: ['type', 'assetId', 'clipId'],
        properties: {
          _id: {
            type: 'string',
            example: '686e6da91b39af4a87aa49b8',
          },
          type: {
            type: 'string',
            enum: ['ampp'],
            example: 'ampp',
          },
          assetId: {
            type: 'string',
            example: 'assetId',
          },
          clipId: {
            type: 'string',
            example: 'clipId',
          },
        },
      },
      CreateBroadcastBundleDto: {
        type: 'object',
        required: ['title', 'storyId', 'programId'],
        properties: {
          title: {
            type: 'string',
            example: 'My Broadcast Bundle',
            description: 'Title of the broadcast bundle',
          },
          storyId: {
            type: 'string',
            pattern: '^[a-fA-F0-9]{24}$',
            example: '507f1f77bcf86cd799439011',
            description: 'ID of the associated story',
          },
          programId: {
            type: 'string',
            pattern: '^[a-fA-F0-9]{24}$',
            example: '507f1f77bcf86cd799439011',
            description: 'ID of the associated program',
          },
          owner: {
            type: 'string',
            pattern: '^[a-fA-F0-9]{32}$',
            example: 'abcdef1234567890abcdef1234567890',
            description: 'ID of the owner user',
          },
          approver: {
            type: 'string',
            pattern: '^[a-fA-F0-9]{32}$',
            example: 'abcdef1234567890abcdef1234567890',
            description: 'ID of the approver user',
          },
          deadline: {
            type: 'string',
            format: 'date-time',
            example: '2025-05-15T00:00:00Z',
            description: 'Deadline for the distribution bundle',
          },
          scheduledAt: {
            type: 'string',
            format: 'date-time',
            example: '2025-05-15T12:00:00Z',
            description: 'Scheduled publication time',
          },
          status: {
            type: 'string',
            enum: [
              'Inactive',
              'In-Progress',
              'Needs Approval',
              'Changes Needed',
              'Approved',
              'Published',
              'Deleted',
              'On Hold',
              'Canceled',
            ],
            'x-enum-varnames': [
              'INACTIVE',
              'IN_PROGRESS',
              'NEEDS_APPROVAL',
              'CHANGES_NEEDED',
              'APPROVED',
              'PUBLISHED',
              'DELETED',
              'ON_HOLD',
              'CANCELED',
            ],
            example: 'Inactive',
            description: 'Status of the broadcast bundle',
          },
          assignees: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/BroadcastAssigneeObject',
            },
            description: 'List of assignees for the broadcast bundle',
          },
          mediaAssets: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/BroadcastMediaAssetObject',
            },
            description: 'List of media assets for the broadcast bundle',
          },
          scripts: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/BroadcastScriptObject',
            },
            description: 'List of scripts for the broadcast bundle',
          },
        },
      },
      BroadcastBundle: {
        type: 'object',
        properties: {
          _id: {
            type: 'string',
            example: '507f1f77bcf86cd799439011',
          },
          title: {
            type: 'string',
            example: 'My Broadcast Bundle',
          },
          storyId: {
            type: 'string',
            example: '507f1f77bcf86cd799439022',
          },
          programId: {
            type: 'string',
            example: '507f1f77bcf86cd799439022',
          },
          story: {
            type: 'object',
            properties: {
              _id: {
                type: 'string',
                example: '507f1f77bcf86cd799439022',
              },
              slug: {
                type: 'string',
                example: 'my-story-slug',
              },
              description: {
                type: 'string',
                example: 'Story description',
              },
              status: {
                type: 'string',
                example: 'draft',
              },
            },
          },
          owner: {
            type: 'string',
            example: 'abcdef1234567890abcdef1234567890',
          },
          approver: {
            type: 'string',
            example: 'abcdef1234567890abcdef1234567890',
          },
          status: {
            type: 'string',
            enum: [
              'Inactive',
              'In-Progress',
              'Needs Approval',
              'Changes Needed',
              'Approved',
              'Published',
              'Deleted',
              'On Hold',
              'Canceled',
            ],
            'x-enum-varnames': [
              'INACTIVE',
              'IN_PROGRESS',
              'NEEDS_APPROVAL',
              'CHANGES_NEEDED',
              'APPROVED',
              'PUBLISHED',
              'DELETED',
              'ON_HOLD',
              'CANCELED',
            ],
            example: 'In-Progress',
          },
          deadline: {
            type: 'string',
            format: 'date-time',
            example: '2025-05-15T00:00:00Z',
          },
          scheduledAt: {
            type: 'string',
            format: 'date-time',
            example: '2025-05-15T12:00:00Z',
          },
          assignees: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/BroadcastAssigneeObject',
            },
            description: 'List of assignees for the broadcast bundle',
          },
          mediaAssets: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/BroadcastMediaAssetObject',
            },
            description: 'List of media assets for the broadcast bundle',
          },
          scripts: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/BroadcastScriptObject',
            },
            description: 'List of scripts for the broadcast bundle',
          },
          comments: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/BroadcastCommentObject',
            },
            description: 'List of comments for the broadcast bundle',
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            example: '2025-01-01T12:00:00Z',
          },
          createdBy: {
            type: 'string',
            example: 'abcdef1234567890abcdef1234567890',
          },
          modifiedAt: {
            type: 'string',
            format: 'date-time',
            example: '2025-01-01T12:00:00Z',
          },
          modifiedBy: {
            type: 'string',
            example: 'abcdef1234567890abcdef1234567890',
          },
        },
      },
      BroadcastBundleResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: true,
          },
          data: {
            $ref: '#/components/schemas/BroadcastBundle',
          },
        },
      },
      BroadcastBundleWithElementsResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: true,
          },
          data: {
            $ref: '#/components/schemas/BroadcastBundleWithElements',
          },
        },
      },
      BroadcastBundleWithElements: {
        type: 'object',
        allOf: [
          {
            $ref: '#/components/schemas/BroadcastBundle',
          },
          {
            type: 'object',
            properties: {
              elements: {
                type: 'array',
                items: {
                  $ref: '#/components/schemas/RundownItem',
                },
                description:
                  'List of rundown items associated with the broadcast bundle',
              },
            },
          },
        ],
      },
      RundownItem: {
        type: 'object',
        properties: {
          _id: {
            type: 'string',
            example: '507f1f77bcf86cd799439033',
          },
          order: {
            type: 'integer',
            example: 1,
          },
          title: {
            type: 'string',
            example: 'Breaking News Intro',
          },
          type: {
            type: 'string',
            enum: [
              'VO',
              'VTR',
              'PKG',
              'LIVE',
              'OTS',
              'SOT',
              'GFX',
              'EXTRO',
              'LEAD_IN',
              'READER',
              'BREAK',
              'SHOW_OPEN',
              'TEASE',
              'PLACEHOLDER',
            ],
            example: 'VO',
          },
          bundleId: {
            type: 'string',
            example: '507f1f77bcf86cd799439011',
          },
          status: {
            type: 'string',
            enum: ['In progress', 'Approved', 'Needs Approval'],
            example: 'In progress',
          },
          duration: {
            type: 'number',
            example: 30,
          },
          airTime: {
            type: 'string',
            format: 'date-time',
            example: '2025-05-15T12:00:00Z',
          },
          anchor: {
            type: 'string',
            example: 'John Doe',
          },
          source: {
            type: 'string',
            example: 'CNN',
          },
          notes: {
            type: 'string',
            example: 'Additional notes about the segment',
          },
          script: {
            type: 'string',
            example: 'This is the script content...',
          },
          elements: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/RundownItemElement',
            },
            description: 'Elements within the rundown item',
          },
          isFloated: {
            type: 'boolean',
            example: false,
          },
          mosStatus: {
            type: 'string',
            example: 'ready',
          },
          storyMOSId: {
            type: 'string',
            example: 'MOS123456',
          },
          itemMOSId: {
            type: 'string',
            example: 'ITEM123456',
          },
          mosGatewayId: {
            type: 'string',
            example: 'GATEWAY123456',
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            example: '2025-01-01T12:00:00Z',
          },
          createdBy: {
            type: 'string',
            example: 'abcdef1234567890abcdef1234567890',
          },
          modifiedAt: {
            type: 'string',
            format: 'date-time',
            example: '2025-01-01T12:00:00Z',
          },
          modifiedBy: {
            type: 'string',
            example: 'abcdef1234567890abcdef1234567890',
          },
        },
      },
      RundownItemElement: {
        type: 'object',
        properties: {
          userId: {
            type: 'string',
            example: 'abcdef1234567890abcdef1234567890',
          },
          type: {
            type: 'string',
            enum: ['CG', 'GFX', 'VTR', 'OTS', 'CAM', 'ENG', 'TELEPROMPTER'],
            example: 'CG',
          },
          content: {
            type: 'string',
            example: 'Lower third text',
          },
          attachment: {
            $ref: '#/components/schemas/Attachment',
          },
        },
      },
      Attachment: {
        type: 'object',
        properties: {
          type: {
            type: 'string',
            enum: ['ampp'],
            example: 'ampp',
          },
          assetId: {
            type: 'string',
            example: 'asset123',
          },
          clipId: {
            type: 'string',
            example: 'clip456',
          },
        },
      },
      BroadcastBundlesResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: true,
          },
          data: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/BroadcastBundle',
            },
          },
        },
      },
      BroadcastAssigneeObject: {
        type: 'object',
        required: ['userId', 'assigneeType'],
        properties: {
          userId: {
            type: 'string',
            pattern: '^[a-fA-F0-9]{32}$',
            example: 'abcdef1234567890abcdef1234567890',
            description: 'ID of the assigned user',
          },
          assigneeType: {
            type: 'string',
            enum: ['audio', 'photo', 'hair', 'makeup'],
            'x-enum-varnames': ['AUDIO', 'PHOTO', 'HAIR', 'MAKEUP'],
            example: 'audio',
            description: 'Type of assignee role',
          },
        },
      },
      BroadcastMediaAssetObject: {
        type: 'object',
        required: ['assetId', 'clipId', 'type'],
        properties: {
          _id: {
            type: 'string',
            example: '507f1f77bcf86cd799439011',
            description: 'Unique identifier for the media asset',
          },
          assetId: {
            type: 'string',
            example: 'asset-12345',
            description: 'ID of the media asset',
          },
          clipId: {
            type: 'string',
            example: 'clip-67890',
            description: 'ID of the media clip',
          },
          type: {
            type: 'string',
            enum: ['ampp'],
            'x-enum-varnames': ['AMPP'],
            example: 'ampp',
            description: 'Type of media asset',
          },
        },
      },
      BroadcastScriptObject: {
        type: 'object',
        required: ['content', 'type'],
        properties: {
          _id: {
            type: 'string',
            example: '507f1f77bcf86cd799439011',
            description: 'Unique identifier for the script',
          },
          content: {
            type: 'string',
            example: 'This is the script content for the broadcast',
            description: 'Content of the script',
          },
          type: {
            type: 'string',
            enum: [
              'cam',
              'gfx',
              'pck',
              'vtr',
              'over_the_shoulder',
              'electronic_news_gathering',
              'voice_over',
              'outro',
            ],
            'x-enum-varnames': [
              'CAM',
              'GFX',
              'PCK',
              'VTR',
              'OTS',
              'ENG',
              'VO',
              'OUTRO',
            ],
            example: 'cam',
            description: 'Type of script',
          },
          createdBy: {
            type: 'string',
            pattern: '^[a-fA-F0-9]{32}$',
            example: 'abcdef1234567890abcdef1234567890',
            description: 'ID of the user who created the script',
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            example: '2025-01-01T12:00:00Z',
            description: 'When the script was created',
          },
        },
      },
      BroadcastCommentObject: {
        type: 'object',
        required: ['content', 'createdBy'],
        properties: {
          _id: {
            type: 'string',
            example: '507f1f77bcf86cd799439011',
            description: 'Unique identifier for the comment',
          },
          content: {
            type: 'string',
            example: 'This is a comment on the broadcast bundle',
            description: 'Content of the comment',
          },
          createdBy: {
            type: 'string',
            pattern: '^[a-fA-F0-9]{32}$',
            example: 'abcdef1234567890abcdef1234567890',
            description: 'ID of the user who created the comment',
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            example: '2025-01-01T12:00:00Z',
            description: 'When the comment was created',
          },
        },
      },
      PatchBroadcastBundleOperation: {
        type: 'object',
        required: ['op', 'path', 'value'],
        properties: {
          op: {
            type: 'string',
            enum: ['replace', 'add', 'remove'],
            'x-enum-varnames': ['REPLACE', 'ADD', 'REMOVE'],
            example: 'replace',
            description: 'The operation to perform',
          },
          path: {
            type: 'string',
            enum: [
              '/title',
              '/status',
              '/owner',
              '/approver',
              '/deadline',
              '/scheduledAt',
              '/assignees',
              '/mediaAssets',
              '/scripts',
            ],
            'x-enum-varnames': [
              'TITLE',
              'STATUS',
              'OWNER',
              'APPROVER',
              'DEADLINE',
              'SCHEDULED_AT',
              'ASSIGNEES',
              'MEDIA_ASSETS',
              'SCRIPTS',
            ],
            example: '/title',
            description: 'The path to the field to update',
          },
          value: {
            description:
              'The value to set. Type depends on the path being updated',
            oneOf: [
              { type: 'string' },
              {
                $ref: '#/components/schemas/BroadcastAssigneeObject',
              },
              {
                $ref: '#/components/schemas/BroadcastMediaAssetObject',
              },
              {
                $ref: '#/components/schemas/BroadcastScriptObject',
              },
            ],
          },
        },
      },
      PatchBroadcastBundleDto: {
        type: 'object',
        required: ['operations'],
        properties: {
          operations: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/PatchBroadcastBundleOperation',
            },
            minItems: 1,
            description: 'Array of patch operations to perform',
          },
        },
      },
      CommentAttachment: {
        type: 'object',
        required: ['_id', 'name', 'fileId'],
        description:
          'Attachment metadata. All attachments are stored in S3 and may optionally reference AMPP assets.',
        properties: {
          _id: {
            type: 'string',
            example: '507f1f77bcf86cd799439014',
            description: 'Unique attachment ID',
          },
          name: {
            type: 'string',
            example: 'document.pdf',
            description: 'Display name for the attachment',
          },
          fileId: {
            type: 'string',
            example: 'uploads/abc123-document.pdf',
            description:
              'S3 storage key/path (always required for all attachments)',
          },
          assetId: {
            type: 'string',
            example: 'ampp-asset-123',
            description: 'Optional AMPP asset ID reference',
          },
          clipId: {
            type: 'string',
            example: 'ampp-clip-456',
            description: 'Optional AMPP clip ID reference',
          },
          contentType: {
            type: 'string',
            example: 'application/pdf',
            description: 'MIME type of the file',
          },
          size: {
            type: 'number',
            example: 1024000,
            description: 'File size in bytes',
          },
        },
      },
      Comment: {
        type: 'object',
        required: [
          '_id',
          'entityType',
          'entityId',
          'content',
          'createdBy',
          'createdAt',
        ],
        properties: {
          _id: {
            type: 'string',
            example: '507f1f77bcf86cd799439011',
          },
          entityType: {
            type: 'string',
            enum: ['Story', 'Pitch', 'DistributionBundle', 'BroadcastBundle'],
            example: 'Story',
          },
          entityId: {
            type: 'string',
            example: '507f1f77bcf86cd799439012',
          },
          parentCommentId: {
            type: 'string',
            example: '507f1f77bcf86cd799439013',
            nullable: true,
          },
          content: {
            type: 'string',
            example: 'This is a comment on the story',
            description:
              'HTML content of the comment. May contain mentions using <span class="mention" data-id="userId">@Username</span>',
          },
          mentions: {
            type: 'array',
            items: {
              type: 'string',
            },
            description:
              'Array of user IDs mentioned in the comment. Automatically extracted from HTML content on the server.',
            example: ['60bea1f7a48040e2b23139da9eaea431'],
          },
          attachments: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/CommentAttachment',
            },
            description:
              'Attachments are empty when creating a comment. Upload files separately using POST /comments/{commentId}/attachments',
            example: [],
          },
          createdBy: {
            type: 'string',
            example: 'abcdef1234567890abcdef1234567890',
          },
          modifiedBy: {
            type: 'string',
            example: 'abcdef1234567890abcdef1234567890',
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
          },
          modifiedAt: {
            type: 'string',
            format: 'date-time',
          },
          replies: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/Comment',
            },
            description:
              'Embedded replies to this comment. Limited to 5 most recent replies. Use GET /comments/{commentId}/replies for full reply list.',
          },
          replyCount: {
            type: 'number',
            example: 3,
            description: 'Total number of replies to this comment',
          },
          hasMoreReplies: {
            type: 'boolean',
            example: false,
            description:
              'Indicates if there are more replies beyond the embedded ones',
          },
        },
      },
      CreateCommentDto: {
        type: 'object',
        required: ['entityType', 'entityId', 'content'],
        properties: {
          entityType: {
            type: 'string',
            enum: ['Story', 'Pitch', 'DistributionBundle', 'BroadcastBundle'],
            example: 'Story',
          },
          entityId: {
            type: 'string',
            pattern: '^[a-fA-F0-9]{24}$',
            example: '507f1f77bcf86cd799439011',
          },
          parentCommentId: {
            type: 'string',
            pattern: '^[a-fA-F0-9]{24}$',
            example: '507f1f77bcf86cd799439012',
            description: 'Optional ID of the parent comment for replies',
          },
          content: {
            type: 'string',
            minLength: 1,
            example:
              '<p>This is my comment with <span class="mention" data-id="60bea1f7a48040e2b23139da9eaea431">@User</span></p>',
            description:
              'HTML content of the comment. Use <span class="mention" data-id="userId">@Username</span> for mentions. Server automatically extracts mentioned user IDs.',
          },
          attachments: {
            type: 'array',
            description:
              'Array of attachment metadata. Upload files via POST /files/upload first, then include the metadata here.',
            items: {
              type: 'object',
              required: ['name', 'fileId'],
              properties: {
                name: {
                  type: 'string',
                  example: 'document.pdf',
                  description: 'Original filename',
                },
                fileId: {
                  type: 'string',
                  example:
                    'uploads/550e8400-e29b-41d4-a716-446655440000-document.pdf',
                  description:
                    'S3 file path (always required). This is the fileId returned from file upload.',
                },
                assetId: {
                  type: 'string',
                  example: 'ampp-asset-123',
                  description: 'AMPP asset ID (optional)',
                },
                clipId: {
                  type: 'string',
                  example: 'ampp-clip-456',
                  description: 'AMPP clip ID (optional)',
                },
                contentType: {
                  type: 'string',
                  example: 'application/pdf',
                  description: 'MIME type of the file',
                },
                size: {
                  type: 'number',
                  example: 1024000,
                  description: 'File size in bytes',
                },
              },
            },
            example: [
              {
                name: 'document.pdf',
                fileId:
                  'uploads/550e8400-e29b-41d4-a716-446655440000-document.pdf',
                contentType: 'application/pdf',
                size: 1024000,
              },
              {
                name: 'video-clip.mp4',
                fileId: 'uploads/660e8400-e29b-41d4-a716-446655440001-clip.mp4',
                assetId: 'ampp-asset-123',
                clipId: 'ampp-clip-456',
                contentType: 'video/mp4',
              },
            ],
          },
        },
      },
      PatchCommentOperation: {
        oneOf: [
          {
            type: 'object',
            required: ['op', 'path', 'value'],
            description: 'Replace content operation',
            properties: {
              op: {
                $ref: '#/components/schemas/PatchCommentOperationOp',
              },
              path: {
                $ref: '#/components/schemas/PatchCommentOperationPathContent',
              },
              value: {
                type: 'string',
                minLength: 1,
                description:
                  'The new content for the comment. HTML format with optional mentions.',
                example:
                  '<p>Updated comment with <span class="mention" data-id="60bea1f7a48040e2b23139da9eaea431">@User</span></p>',
              },
            },
          },
          {
            type: 'object',
            required: ['op', 'path', 'value'],
            description: 'Add attachment operation',
            properties: {
              op: {
                $ref: '#/components/schemas/PatchCommentOperationOp',
              },
              path: {
                $ref: '#/components/schemas/PatchCommentOperationPathAttachments',
              },
              value: {
                type: 'object',
                required: ['name', 'fileId'],
                description: 'Attachment metadata from file upload',
                properties: {
                  name: {
                    type: 'string',
                    example: 'document.pdf',
                  },
                  fileId: {
                    type: 'string',
                    example:
                      'uploads/550e8400-e29b-41d4-a716-446655440000-document.pdf',
                    description: 'S3 file path (always required)',
                  },
                  assetId: {
                    type: 'string',
                    example: 'ampp-asset-123',
                    description: 'AMPP asset ID (optional)',
                  },
                  clipId: {
                    type: 'string',
                    example: 'ampp-clip-456',
                    description: 'AMPP clip ID (optional)',
                  },
                  contentType: {
                    type: 'string',
                    example: 'application/pdf',
                  },
                  size: {
                    type: 'number',
                    example: 1024000,
                  },
                },
              },
            },
          },
          {
            type: 'object',
            required: ['op', 'path'],
            description: 'Remove attachment operation',
            properties: {
              op: {
                $ref: '#/components/schemas/PatchCommentOperationOp',
              },
              path: {
                $ref: '#/components/schemas/PatchCommentOperationPathAttachmentIndex',
              },
            },
          },
          {
            type: 'object',
            required: ['op', 'path', 'value'],
            description: 'Replace attachment operation',
            properties: {
              op: {
                $ref: '#/components/schemas/PatchCommentOperationOp',
              },
              path: {
                $ref: '#/components/schemas/PatchCommentOperationPathAttachmentIndex',
              },
              value: {
                type: 'object',
                required: ['name', 'fileId'],
                description: 'New attachment metadata',
                properties: {
                  name: {
                    type: 'string',
                    example: 'updated-document.pdf',
                  },
                  fileId: {
                    type: 'string',
                    example:
                      'uploads/660e8400-e29b-41d4-a716-446655440000-updated.pdf',
                    description: 'S3 file path (always required)',
                  },
                  assetId: {
                    type: 'string',
                    example: 'ampp-asset-123',
                    description: 'AMPP asset ID (optional)',
                  },
                  clipId: {
                    type: 'string',
                    example: 'ampp-clip-456',
                    description: 'AMPP clip ID (optional)',
                  },
                  contentType: {
                    type: 'string',
                    example: 'application/pdf',
                  },
                  size: {
                    type: 'number',
                    example: 2048000,
                  },
                },
              },
            },
          },
        ],
      },
      PatchCommentOperationOp: {
        type: 'string',
        enum: ['replace', 'add', 'remove'],
        'x-enum-varnames': ['REPLACE', 'ADD', 'REMOVE'],
      },
      PatchCommentOperationPathContent: {
        type: 'string',
        enum: ['/content'],
        'x-enum-varnames': ['CONTENT'],
      },
      PatchCommentOperationPathAttachments: {
        type: 'string',
        enum: ['/attachments/-'],
        'x-enum-varnames': ['ATTACHMENTS_APPEND'],
        description: 'Use /attachments/- to add to the end of the array',
      },
      PatchCommentOperationPathAttachmentIndex: {
        type: 'string',
        pattern: '^/attachments/\\d+$',
        example: '/attachments/0',
        description:
          'Index of attachment to remove or replace (e.g., /attachments/0, /attachments/1)',
      },
      PatchCommentDto: {
        type: 'object',
        required: ['operations'],
        properties: {
          operations: {
            type: 'array',
            minItems: 1,
            description: 'Array of JSON Patch operations to apply',
            items: {
              $ref: '#/components/schemas/PatchCommentOperation',
            },
          },
        },
      },
      SharedWithObject: {
        type: 'object',
        required: ['userId', 'sharedAt'],
        properties: {
          userId: {
            type: 'string',
            example: 'test-user-id',
          },
          sharedAt: {
            type: 'string',
            format: 'date-time',
          },
        },
      },
      RelatedObject: {
        type: 'object',
        required: ['type', 'relatedId'],
        properties: {
          _id: {
            type: 'string',
            example: '686e6da91b39af4a87aa49b6',
          },
          type: {
            type: 'string',
            enum: ['pitch', 'story'],
            example: 'pitch',
          },
          relatedId: {
            type: 'string',
            example: 'project-456',
          },
        },
      },
      DecisionObject: {
        type: 'object',
        required: ['type', 'decisionBy', 'createdAt'],
        properties: {
          _id: {
            type: 'string',
            example: '686e6da91b39af4a87aa49ba',
          },
          type: {
            type: 'string',
            enum: ['approve', 'reject', 'request changes'],
            example: 'approve',
          },
          explanation: {
            type: 'string',
            example: 'Approved for production',
          },
          decisionBy: {
            type: 'string',
            example: 'user-123',
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
          },
        },
      },
      CommentObject: {
        type: 'object',
        required: ['content', 'createdBy', 'createdAt'],
        properties: {
          _id: {
            type: 'string',
            example: '686e6da91b39af4a87aa49bc',
          },
          content: {
            type: 'string',
            example: 'This is a comment',
          },
          createdBy: {
            type: 'string',
            example: 'user-123',
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
          },
        },
      },
      Pitch: {
        type: 'object',
        allOf: [
          {
            $ref: '#/components/schemas/PutPitchDto',
          },
          {
            type: 'object',
            properties: {
              _id: {
                type: 'string',
                example: '507f1f77bcf86cd799439011',
              },
              createdBy: {
                type: 'string',
                example: 'test-user-id',
              },
              modifiedBy: {
                type: 'string',
                example: 'test-user-id',
              },
              createdAt: {
                type: 'string',
                format: 'date-time',
              },
              modifiedAt: {
                type: 'string',
                format: 'date-time',
              },
              submittedBy: {
                type: 'string',
                example: 'test-user-id',
              },
              submitted: {
                type: 'string',
                format: 'date-time',
              },
              approvedBy: {
                type: 'string',
                example: 'abcdef1234567890abcdef1234567890',
              },
              approved: {
                type: 'string',
                format: 'date-time',
              },
              decisions: {
                type: 'array',
                items: {
                  $ref: '#/components/schemas/DecisionObject',
                },
              },
              comments: {
                type: 'array',
                items: {
                  $ref: '#/components/schemas/CommentObject',
                },
              },
              storyId: {
                type: 'string',
                nullable: true,
                example: '507f1f77bcf86cd799439011',
              },
            },
          },
        ],
      },
      Folder: {
        type: 'object',
        properties: {
          _id: {
            type: 'string',
            example: '507f1f77bcf86cd799439011',
          },
          owner: {
            type: 'string',
            example: 'test-user-id',
          },
          name: {
            type: 'string',
            example: 'Project Documents',
          },
          type: {
            type: 'string',
            enum: ['folder', 'notebook'],
            example: 'Project Documents',
          },
          parentId: {
            type: 'string',
            example: '507f1f77bcf86cd799439022',
            nullable: true,
          },
          archived: {
            type: 'boolean',
            example: false,
          },
          archivedAt: {
            type: 'string',
            format: 'date-time',
            nullable: true,
          },
          originalParentId: {
            type: 'string',
            example: '507f1f77bcf86cd799439022',
            nullable: true,
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
          },
          modifiedAt: {
            type: 'string',
            format: 'date-time',
          },
        },
      },
      Page: {
        type: 'object',
        properties: {
          _id: {
            type: 'string',
            example: '507f1f77bcf86cd799439011',
          },
          owner: {
            type: 'string',
            example: 'test-user-id',
          },
          name: {
            type: 'string',
            example: 'Project Page',
          },
          content: {
            type: 'string',
            example: 'This is a project Page',
          },
          folderId: {
            type: 'string',
            example: '507f1f77bcf86cd799439022',
            nullable: true,
          },
          tags: {
            type: 'array',
            items: {
              type: 'string',
            },
            example: ['tag1', 'tag2'],
          },
          links: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/LinkObject',
            },
          },
          attachments: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/AttachmentObject',
            },
          },
          sharedWith: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/SharedWithObject',
            },
          },
          archived: {
            type: 'boolean',
            example: false,
          },
          archivedAt: {
            type: 'string',
            format: 'date-time',
            nullable: true,
          },
          originalFolderId: {
            type: 'string',
            example: '507f1f77bcf86cd799439022',
            nullable: true,
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
          },
          modifiedAt: {
            type: 'string',
            format: 'date-time',
          },
        },
      },
      PitchesResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: true,
          },
          data: {
            properties: {
              items: {
                type: 'array',
                items: {
                  $ref: '#/components/schemas/Pitch',
                },
              },
              pagination: {
                $ref: '#/components/schemas/Pagination',
              },
            },
          },
        },
      },
      PitchResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: true,
          },
          data: {
            $ref: '#/components/schemas/Pitch',
          },
        },
      },
      CreateStoryDto: {
        type: 'object',
        required: ['slug', 'description'],
        properties: {
          slug: {
            type: 'string',
            example: 'my-test-story',
          },
          description: {
            type: 'string',
            example: 'This is a description of the story',
          },
          tags: {
            type: 'array',
            items: {
              type: 'string',
            },
            example: ['tag1', 'tag2'],
          },
          approver: {
            type: 'string',
            example: 'abcdef1234567890abcdef1234567890',
          },
          links: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/LinkObject',
            },
          },
          attachments: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/AttachmentObject',
            },
          },
          related: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/RelatedObject',
            },
          },
        },
      },
      StoryResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: true,
          },
          data: {
            $ref: '#/components/schemas/StoryObject',
          },
        },
      },
      StoriesResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: true,
          },
          data: {
            properties: {
              items: {
                type: 'array',
                items: {
                  $ref: '#/components/schemas/StoryObject',
                },
              },
              pagination: {
                $ref: '#/components/schemas/Pagination',
              },
            },
          },
        },
      },
      StoryObject: {
        type: 'object',
        properties: {
          _id: {
            type: 'string',
            example: '507f1f77bcf86cd799439011',
          },
          slug: {
            type: 'string',
            example: 'my-test-story',
          },
          description: {
            type: 'string',
            example: 'This is a description of the story',
          },
          tags: {
            type: 'array',
            items: {
              type: 'string',
            },
            example: ['tag1', 'tag2'],
          },
          status: {
            type: 'string',
            enum: ['Draft', 'In progress', 'On Hold', 'Canceled', 'Complete'],
            example: 'Draft',
          },
          approver: {
            type: 'string',
            example: 'abcdef1234567890abcdef1234567890',
          },
          links: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/LinkObject',
            },
          },
          attachments: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/AttachmentObject',
            },
          },
          comments: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/CommentObject',
            },
          },
          pitchId: {
            type: 'string',
            example: '507f1f77bcf86cd799439011',
          },
          related: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/RelatedObject',
            },
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            example: '2023-01-01T12:00:00.000Z',
          },
          createdBy: {
            type: 'string',
            example: 'abcdef1234567890abcdef1234567890',
          },
          modifiedAt: {
            type: 'string',
            format: 'date-time',
            example: '2023-01-01T12:00:00.000Z',
          },
          modifiedBy: {
            type: 'string',
            example: 'abcdef1234567890abcdef1234567890',
          },
          completionDate: {
            type: 'string',
            format: 'date-time',
            example: '2023-01-01T12:00:00.000Z',
          },
        },
      },
      FolderResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: true,
          },
          data: {
            $ref: '#/components/schemas/Folder',
          },
        },
      },
      FoldersResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: true,
          },
          data: {
            type: 'array',
            items: {
              oneOf: [
                {
                  $ref: '#/components/schemas/PageObject',
                },
                {
                  $ref: '#/components/schemas/FolderObject',
                },
                {
                  $ref: '#/components/schemas/ParentFolderObject',
                },
              ],
            },
          },
        },
      },
      PageObject: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            description: 'Unique identifier of the page',
          },
          type: {
            type: 'string',
            enum: ['page'],
            description: "Type indicator, always 'page' for page objects",
          },
          name: {
            type: 'string',
            description: 'Name of the page',
          },
          folderId: {
            type: 'string',
            description: 'ID of the parent folder',
            nullable: true,
          },
        },
        required: ['id', 'type', 'name'],
      },
      FolderObject: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            description: 'Unique identifier of the folder',
          },
          type: {
            type: 'string',
            enum: ['folder', 'notebook'],
            description:
              "Type indicator, either 'folder' or 'notebook' for folder objects",
          },
          name: {
            type: 'string',
            description: 'Name of the folder',
          },
          parentId: {
            type: 'string',
            description: 'ID of the parent folder',
            nullable: true,
          },
        },
        required: ['id', 'type', 'name'],
      },
      ParentFolderObject: {
        allOf: [
          {
            $ref: '#/components/schemas/FolderObject',
          },
          {
            type: 'object',
            properties: {
              children: {
                type: 'array',
                description: 'Array of child folders and pages',
                items: {
                  oneOf: [
                    {
                      $ref: '#/components/schemas/PageObject',
                    },
                    {
                      $ref: '#/components/schemas/FolderObject',
                    },
                  ],
                },
              },
            },
            required: ['children'],
          },
        ],
      },
      PageResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: true,
          },
          data: {
            $ref: '#/components/schemas/Page',
          },
        },
      },
      PagesResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: true,
          },
          data: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/Page',
            },
          },
        },
      },
      SetUploadFolderDto: {
        type: 'object',
        required: ['fileType'],
        properties: {
          fileType: {
            type: 'string',
            description: 'Type of file being uploaded',
            example: 'attachment',
          },
          fileContextResourceType: {
            type: 'string',
            description: 'Type of resource the file is associated with',
            example: 'page',
            nullable: true,
          },
          fileContextResourceId: {
            type: 'string',
            description: 'ID of the resource the file is associated with',
            pattern: '^[a-fA-F0-9]{24}$',
            example: '507f1f77bcf86cd799439011',
            nullable: true,
          },
        },
      },
      SetUploadFolderResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: true,
          },
          data: {
            type: 'object',
            properties: {
              folderId: {
                type: 'string',
                description: 'Framelight X folder ID',
                example: 'flx-folder-12345',
              },
            },
          },
        },
      },
      ErrorResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: false,
          },
          message: {
            type: 'string',
            example: 'An error occurred',
          },
          data: {
            type: 'object',
          },
        },
      },
      Pagination: {
        type: 'object',
        properties: {
          page: {
            type: 'integer',
            example: 1,
            description: 'Current page number',
          },
          limit: {
            type: 'integer',
            example: 10,
            description: 'Number of items per page',
          },
          totalItems: {
            type: 'integer',
            example: 100,
            description: 'Total number of items across all pages',
          },
          totalPages: {
            type: 'integer',
            example: 10,
            description: 'Total number of available pages',
          },
        },
      },
      CreateDistributionBundleDto: {
        type: 'object',
        required: ['title', 'storyId', 'destinationId'],
        properties: {
          title: {
            type: 'string',
            example: 'My Distribution Bundle',
            description: 'Title of the distribution bundle',
          },
          storyId: {
            type: 'string',
            pattern: '^[a-fA-F0-9]{24}$',
            example: '507f1f77bcf86cd799439011',
            description: 'ID of the associated story',
          },
          destinationId: {
            type: 'string',
            pattern: '^[a-fA-F0-9]{24}$',
            example: '507f1f77bcf86cd799439022',
            description: 'ID of the destination',
          },
          owner: {
            type: 'string',
            pattern: '^[a-fA-F0-9]{32}$',
            example: 'abcdef1234567890abcdef1234567890',
            description: 'ID of the owner user',
          },
          approver: {
            type: 'string',
            pattern: '^[a-fA-F0-9]{32}$',
            example: 'abcdef1234567890abcdef1234567890',
            description: 'ID of the approver user',
          },
          assignees: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/AssigneeObject',
            },
            description: 'List of assignees for the distribution bundle',
          },
          platformMetadata: {
            oneOf: [
              {
                $ref: '#/components/schemas/FacebookPlatformMetadata',
              },
              {
                $ref: '#/components/schemas/YouTubePlatformMetadata',
              },
            ],
            description: 'Platform-specific metadata',
          },
          deadline: {
            type: 'string',
            format: 'date-time',
            example: '2025-05-15T00:00:00Z',
            description: 'Deadline for the distribution bundle',
          },
          scheduledAt: {
            type: 'string',
            format: 'date-time',
            example: '2025-05-15T12:00:00Z',
            description: 'Scheduled publication time',
          },
        },
      },
      AssigneeObject: {
        type: 'object',
        required: ['userId', 'assigneeType'],
        properties: {
          userId: {
            type: 'string',
            pattern: '^[a-fA-F0-9]{32}$',
            example: 'abcdef1234567890abcdef1234567890',
            description: 'ID of the assigned user',
          },
          assigneeType: {
            type: 'string',
            enum: ['journalist', 'editor', 'graphics', 'camera'],
            'x-enum-varnames': ['JOURNALIST', 'EDITOR', 'GRAPHICS', 'CAMERA'],
            example: 'journalist',
            description: 'Type of assignee role',
          },
        },
      },
      MediaAssetObject: {
        type: 'object',
        required: ['assetId', 'clipId', 'type'],
        properties: {
          assetId: {
            type: 'string',
            example: 'asset-12345',
            description: 'ID of the media asset',
          },
          clipId: {
            type: 'string',
            example: 'clip-67890',
            description: 'ID of the media clip',
          },
          type: {
            type: 'string',
            enum: ['ampp'],
            'x-enum-varnames': ['AMPP'],
            example: 'ampp',
            description: 'Type of media asset',
          },
        },
      },
      FacebookPlatformMetadata: {
        type: 'object',
        required: ['platform'],
        properties: {
          platform: {
            type: 'string',
            enum: ['facebook'],
            'x-enum-varnames': ['FACEBOOK'],
            example: 'facebook',
          },
          video: {
            $ref: '#/components/schemas/MediaAssetObject',
          },
          thumbnail: {
            $ref: '#/components/schemas/MediaAssetObject',
          },
          description: {
            type: 'string',
            example: 'Post description for Facebook',
            description: 'Description for the Facebook post',
          },
          category: {
            type: 'string',
            example: 'Entertainment',
            description: 'Category for the Facebook post',
          },
          hashtags: {
            type: 'array',
            items: {
              type: 'string',
            },
            example: ['news', 'update'],
            description: 'Hashtags for the Facebook post',
          },
        },
      },
      YouTubePlatformMetadata: {
        type: 'object',
        required: ['platform'],
        properties: {
          platform: {
            type: 'string',
            enum: ['youtube'],
            'x-enum-varnames': ['YOUTUBE'],
            example: 'youtube',
          },
          video: {
            $ref: '#/components/schemas/MediaAssetObject',
          },
          thumbnail: {
            $ref: '#/components/schemas/MediaAssetObject',
          },
          description: {
            type: 'string',
            example: 'Video description for YouTube',
            description: 'Description for the YouTube video',
          },
          categoryId: {
            type: 'string',
            example: '22',
            description: 'YouTube category ID',
          },
          hashtags: {
            type: 'array',
            items: {
              type: 'string',
            },
            example: ['tutorial', 'howto'],
            description: 'Hashtags for the YouTube video',
          },
        },
      },
      DistributionBundle: {
        type: 'object',
        properties: {
          _id: {
            type: 'string',
            example: '507f1f77bcf86cd799439011',
          },
          title: {
            type: 'string',
            example: 'My Distribution Bundle',
          },
          storyId: {
            type: 'string',
            example: '507f1f77bcf86cd799439022',
          },
          destinationId: {
            type: 'string',
            example: '507f1f77bcf86cd799439033',
          },
          destination: {
            type: 'object',
            properties: {
              _id: {
                type: 'string',
                example: '507f1f77bcf86cd799439033',
              },
              title: {
                type: 'string',
                example: 'Facebook Page',
              },
              type: {
                type: 'string',
                example: 'social_media',
              },
              entityType: {
                type: 'string',
                example: 'page',
              },
              status: {
                type: 'string',
                example: 'active',
              },
            },
          },
          owner: {
            type: 'string',
            example: 'abcdef1234567890abcdef1234567890',
          },
          approver: {
            type: 'string',
            example: 'abcdef1234567890abcdef1234567890',
          },
          assignees: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/AssigneeObject',
            },
            description: 'List of assignees for the distribution bundle',
          },
          platformMetadata: {
            oneOf: [
              {
                $ref: '#/components/schemas/FacebookPlatformMetadata',
              },
              {
                $ref: '#/components/schemas/YouTubePlatformMetadata',
              },
            ],
          },
          status: {
            type: 'string',
            enum: [
              'Inactive',
              'In-Progress',
              'Needs Approval',
              'Changes Needed',
              'Approved',
              'Uploading',
              'Uploaded',
              'Processing',
              'Scheduled for Publish',
              'Publishing Error',
              'Published',
              'Deleted',
              'On Hold',
              'Canceled',
            ],
            'x-enum-varnames': [
              'INACTIVE',
              'IN_PROGRESS',
              'NEEDS_APPROVAL',
              'CHANGES_NEEDED',
              'APPROVED',
              'UPLOADING',
              'UPLOADED',
              'PROCESSING',
              'SCHEDULED_FOR_PUBLISH',
              'PUBLISHING_ERROR',
              'PUBLISHED',
              'DELETED',
              'ON_HOLD',
              'CANCELED',
            ],
            example: 'In-Progress',
          },
          deadline: {
            type: 'string',
            format: 'date-time',
            example: '2025-05-15T00:00:00Z',
          },
          scheduledAt: {
            type: 'string',
            format: 'date-time',
            example: '2025-05-15T12:00:00Z',
          },
          publishedAt: {
            type: 'string',
            format: 'date-time',
            example: '2025-05-15T12:00:00Z',
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            example: '2025-01-01T12:00:00Z',
          },
          createdBy: {
            type: 'string',
            example: 'abcdef1234567890abcdef1234567890',
          },
          modifiedAt: {
            type: 'string',
            format: 'date-time',
            example: '2025-01-01T12:00:00Z',
          },
          modifiedBy: {
            type: 'string',
            example: 'abcdef1234567890abcdef1234567890',
          },
        },
      },
      DistributionBundleResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: true,
          },
          data: {
            $ref: '#/components/schemas/DistributionBundle',
          },
        },
      },
      DistributionBundlesResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: true,
          },
          data: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/DistributionBundle',
            },
          },
        },
      },
      ValidationRequirementResult: {
        type: 'object',
        required: ['fails', 'key', 'validationDetails'],
        properties: {
          fails: {
            type: 'boolean',
            example: false,
            description: 'Whether this requirement validation failed',
          },
          key: {
            type: 'string',
            example: 'video',
            description: 'The key of the requirement that was validated',
          },
          validationDetails: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/ValidationResult',
            },
            description: 'Detailed validation results for this requirement',
          },
        },
      },
      ValidationResult: {
        type: 'object',
        required: [
          'fails',
          'message',
          'value',
          'validationType',
          'label',
          'actualValue',
        ],
        properties: {
          fails: {
            type: 'boolean',
            example: false,
            description: 'Whether this specific validation failed',
          },
          message: {
            type: 'string',
            example: 'Video resolution is within acceptable range',
            description: 'Validation message',
          },
          item: {
            type: 'string',
            nullable: true,
            example: null,
            description: 'Optional item identifier',
          },
          value: {
            oneOf: [
              {
                type: 'object',
                properties: {
                  min: {
                    type: 'string',
                  },
                  max: {
                    type: 'string',
                  },
                },
                required: ['min', 'max'],
              },
              {
                type: 'array',
                items: {
                  type: 'string',
                },
              },
            ],
            description: 'Expected value range or list of valid options',
          },
          validationType: {
            type: 'string',
            enum: ['range', 'optionList'],
            example: 'range',
            description: 'Type of validation performed',
          },
          label: {
            type: 'string',
            example: 'Video Resolution',
            description: 'Human-readable label for this validation',
          },
          actualValue: {
            type: 'string',
            example: '1920x1080',
            description: 'The actual value that was validated',
          },
        },
      },
      PatchDistributionBundleOperation: {
        type: 'object',
        required: ['op', 'path', 'value'],
        properties: {
          op: {
            type: 'string',
            enum: ['replace', 'add', 'remove'],
            'x-enum-varnames': ['REPLACE', 'ADD', 'REMOVE'],
            example: 'replace',
            description: 'The operation to perform',
          },
          path: {
            type: 'string',
            enum: [
              '/title',
              '/status',
              '/owner',
              '/approver',
              '/assignees',
              '/deadline',
              '/scheduledAt',
              '/platformMetaData',
              '/platformMetadata/description',
              '/platformMetadata/video',
              '/platformMetadata/thumbnail',
              '/platformMetadata/category',
              '/platformMetadata/categoryId',
              '/platformMetadata/hashtags',
            ],
            'x-enum-varnames': [
              'TITLE',
              'STATUS',
              'OWNER',
              'APPROVER',
              'ASSIGNEES',
              'DEADLINE',
              'SCHEDULED_AT',
              'PLATFORM_METADATA',
              'PLATFORM_METADATA_DESCRIPTION',
              'PLATFORM_METADATA_VIDEO',
              'PLATFORM_METADATA_THUMBNAIL',
              'PLATFORM_METADATA_CATEGORY',
              'PLATFORM_METADATA_CATEGORY_ID',
              'PLATFORM_METADATA_HASHTAGS',
            ],
            example: '/title',
            description: 'The path to the field to update',
          },
          value: {
            description:
              'The value to set. Type depends on the path being updated',
          },
        },
      },
      PatchDistributionBundleDto: {
        type: 'object',
        required: ['operations'],
        properties: {
          operations: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/PatchDistributionBundleOperation',
            },
            minItems: 1,
            description: 'Array of patch operations to perform',
          },
        },
      },
      ...auditTrailSchema,
      YouTubeVideoStatusResponse: {
        type: 'object',
        required: ['uploadStatus'],
        properties: {
          uploadStatus: {
            type: 'string',
            enum: ['deleted', 'failed', 'processed', 'rejected', 'uploaded'],
            example: 'processed',
            description: 'YouTube video upload status',
          },
          processingStatus: {
            type: 'string',
            enum: ['processing', 'succeeded', 'failed', 'terminated'],
            example: 'succeeded',
            description: 'YouTube video processing status',
          },
          processingFailureReason: {
            type: 'string',
            example: 'uploadFailed',
            description: 'Reason for processing failure, if any',
          },
          processingProgress: {
            type: 'object',
            properties: {
              partsTotal: {
                type: 'string',
                example: '10',
                description: 'Total number of parts to process',
              },
              partsProcessed: {
                type: 'string',
                example: '8',
                description: 'Number of parts already processed',
              },
              timeLeftMs: {
                type: 'string',
                example: '5000',
                description: 'Estimated time left in milliseconds',
              },
            },
            description: 'Processing progress details',
          },
        },
      },
      FacebookVideoStatusResponse: {
        type: 'object',
        required: ['status'],
        properties: {
          status: {
            type: 'string',
            enum: ['ready', 'processing', 'error'],
            example: 'ready',
            description: 'Facebook video status',
          },
          videoId: {
            type: 'string',
            example: '123456789',
            description: 'Facebook video ID',
          },
          error: {
            type: 'object',
            properties: {
              message: {
                type: 'string',
                example: 'Video processing failed',
                description: 'Error message',
              },
              code: {
                type: 'number',
                example: 400,
                description: 'Error code',
              },
            },
            description: 'Error details if status is error',
          },
        },
      },
      LinkPreview: {
        type: 'object',
        description:
          'Link preview metadata extracted from external URLs. Only properties that are found will be included.',
        properties: {
          title: {
            type: 'string',
            example: 'Example Article Title',
            description:
              'Page title extracted from Open Graph, Twitter Card, or HTML title tag',
          },
          description: {
            type: 'string',
            example: 'This is a description of the article content.',
            description:
              'Page description from Open Graph, Twitter Card, or HTML meta description',
          },
          image: {
            type: 'string',
            format: 'uri',
            example: 'https://example.com/image.jpg',
            description:
              'Preview image URL from Open Graph or Twitter Card tags',
          },
          creator: {
            type: 'string',
            example: 'Example Site',
            description:
              'Creator, site name, or author from Open Graph or Twitter Card tags',
          },
          publishedDate: {
            type: 'string',
            format: 'date-time',
            example: '2023-01-15T10:30:00Z',
            description:
              'Published/upload date extracted from Open Graph tags (articles), video meta tags, or schema.org microdata (YouTube, video platforms)',
          },
        },
      },
      LinkPreviewWithUrl: {
        type: 'object',
        required: ['url', 'preview'],
        description:
          'Link preview result that includes the requested URL and its extracted metadata',
        properties: {
          url: {
            type: 'string',
            format: 'uri',
            example: 'https://example.com/article',
            description: 'The URL that was scraped',
          },
          preview: {
            $ref: '#/components/schemas/LinkPreview',
            description: 'The extracted metadata for this URL',
          },
        },
      },
    },
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
  },
};
