"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __reExport = (target, mod, secondTarget) => (__copyProps(target, mod, "default"), secondTarget && __copyProps(secondTarget, mod, "default"));
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// libs/http-errors/dist/errors/base.error.js
var require_base_error = __commonJS({
  "libs/http-errors/dist/errors/base.error.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.BaseError = void 0;
    var BaseError3 = class extends Error {
      httpCode;
      data;
      isOperational;
      constructor(message, httpCode, data) {
        super(message);
        this.name = this.constructor.name;
        this.httpCode = httpCode;
        this.data = data;
        this.isOperational = httpCode < 500;
        Error.captureStackTrace(this, this.constructor);
      }
      /**
       * Returns true if this is a client error (4xx) that should not trigger alerts
       */
      isClientError() {
        return this.httpCode >= 400 && this.httpCode < 500;
      }
      /**
       * Returns true if this is a server error (5xx) that may require investigation
       */
      isServerError() {
        return this.httpCode >= 500;
      }
      /**
       * Returns a formatted error message including stack trace
       */
      errorMessage() {
        return `${this.message}
${this.stack}`;
      }
    };
    exports2.BaseError = BaseError3;
  }
});

// libs/http-errors/dist/errors/bad-request.error.js
var require_bad_request_error = __commonJS({
  "libs/http-errors/dist/errors/bad-request.error.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.BadRequestError = void 0;
    var http_status_codes_1 = require("http-status-codes");
    var base_error_1 = require_base_error();
    var BadRequestError4 = class extends base_error_1.BaseError {
      constructor(message = "Bad Request", data) {
        super(message, http_status_codes_1.StatusCodes.BAD_REQUEST, data);
      }
    };
    exports2.BadRequestError = BadRequestError4;
  }
});

// libs/http-errors/dist/errors/unauthorized.error.js
var require_unauthorized_error = __commonJS({
  "libs/http-errors/dist/errors/unauthorized.error.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.UnauthorizedError = void 0;
    var http_status_codes_1 = require("http-status-codes");
    var base_error_1 = require_base_error();
    var UnauthorizedError = class extends base_error_1.BaseError {
      constructor(message = "Unauthorized", data) {
        super(message, http_status_codes_1.StatusCodes.UNAUTHORIZED, data);
      }
    };
    exports2.UnauthorizedError = UnauthorizedError;
  }
});

// libs/http-errors/dist/errors/forbidden.error.js
var require_forbidden_error = __commonJS({
  "libs/http-errors/dist/errors/forbidden.error.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.ForbiddenError = void 0;
    var http_status_codes_1 = require("http-status-codes");
    var base_error_1 = require_base_error();
    var ForbiddenError5 = class extends base_error_1.BaseError {
      constructor(message = "Forbidden", data) {
        super(message, http_status_codes_1.StatusCodes.FORBIDDEN, data);
      }
    };
    exports2.ForbiddenError = ForbiddenError5;
  }
});

// libs/http-errors/dist/errors/not-found.error.js
var require_not_found_error = __commonJS({
  "libs/http-errors/dist/errors/not-found.error.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.NotFoundError = void 0;
    var http_status_codes_1 = require("http-status-codes");
    var base_error_1 = require_base_error();
    var NotFoundError12 = class extends base_error_1.BaseError {
      constructor(message = "Not Found", data) {
        super(message, http_status_codes_1.StatusCodes.NOT_FOUND, data);
      }
    };
    exports2.NotFoundError = NotFoundError12;
  }
});

// libs/http-errors/dist/errors/conflict.error.js
var require_conflict_error = __commonJS({
  "libs/http-errors/dist/errors/conflict.error.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.ConflictError = void 0;
    var http_status_codes_1 = require("http-status-codes");
    var base_error_1 = require_base_error();
    var ConflictError = class extends base_error_1.BaseError {
      constructor(message = "Conflict", data) {
        super(message, http_status_codes_1.StatusCodes.CONFLICT, data);
      }
    };
    exports2.ConflictError = ConflictError;
  }
});

// libs/http-errors/dist/errors/unprocessable-entity.error.js
var require_unprocessable_entity_error = __commonJS({
  "libs/http-errors/dist/errors/unprocessable-entity.error.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.UnprocessableEntityError = void 0;
    var http_status_codes_1 = require("http-status-codes");
    var base_error_1 = require_base_error();
    var UnprocessableEntityError4 = class extends base_error_1.BaseError {
      constructor(message = "Unprocessable Entity", data) {
        super(message, http_status_codes_1.StatusCodes.UNPROCESSABLE_ENTITY, data);
      }
    };
    exports2.UnprocessableEntityError = UnprocessableEntityError4;
  }
});

// libs/http-errors/dist/errors/internal-server.error.js
var require_internal_server_error = __commonJS({
  "libs/http-errors/dist/errors/internal-server.error.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.InternalServerError = void 0;
    var http_status_codes_1 = require("http-status-codes");
    var base_error_1 = require_base_error();
    var InternalServerError8 = class extends base_error_1.BaseError {
      constructor(message = "Internal Server Error", data) {
        super(message, http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR, data);
      }
    };
    exports2.InternalServerError = InternalServerError8;
  }
});

// libs/http-errors/dist/errors/service-unavailable.error.js
var require_service_unavailable_error = __commonJS({
  "libs/http-errors/dist/errors/service-unavailable.error.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.ServiceUnavailableError = void 0;
    var http_status_codes_1 = require("http-status-codes");
    var base_error_1 = require_base_error();
    var ServiceUnavailableError = class extends base_error_1.BaseError {
      constructor(message = "Service Unavailable", data) {
        super(message, http_status_codes_1.StatusCodes.SERVICE_UNAVAILABLE, data);
      }
    };
    exports2.ServiceUnavailableError = ServiceUnavailableError;
  }
});

// libs/http-errors/dist/errors/index.js
var require_errors = __commonJS({
  "libs/http-errors/dist/errors/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_base_error(), exports2);
    tslib_1.__exportStar(require_bad_request_error(), exports2);
    tslib_1.__exportStar(require_unauthorized_error(), exports2);
    tslib_1.__exportStar(require_forbidden_error(), exports2);
    tslib_1.__exportStar(require_not_found_error(), exports2);
    tslib_1.__exportStar(require_conflict_error(), exports2);
    tslib_1.__exportStar(require_unprocessable_entity_error(), exports2);
    tslib_1.__exportStar(require_internal_server_error(), exports2);
    tslib_1.__exportStar(require_service_unavailable_error(), exports2);
  }
});

// libs/http-errors/dist/constants/http-status-codes.js
var require_http_status_codes = __commonJS({
  "libs/http-errors/dist/constants/http-status-codes.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.getReasonPhrase = exports2.getStatusCode = exports2.ReasonPhrases = exports2.StatusCodes = exports2.HttpStatusCode = void 0;
    var http_status_codes_1 = require("http-status-codes");
    Object.defineProperty(exports2, "HttpStatusCode", { enumerable: true, get: function() {
      return http_status_codes_1.StatusCodes;
    } });
    var http_status_codes_2 = require("http-status-codes");
    Object.defineProperty(exports2, "StatusCodes", { enumerable: true, get: function() {
      return http_status_codes_2.StatusCodes;
    } });
    Object.defineProperty(exports2, "ReasonPhrases", { enumerable: true, get: function() {
      return http_status_codes_2.ReasonPhrases;
    } });
    Object.defineProperty(exports2, "getStatusCode", { enumerable: true, get: function() {
      return http_status_codes_2.getStatusCode;
    } });
    Object.defineProperty(exports2, "getReasonPhrase", { enumerable: true, get: function() {
      return http_status_codes_2.getReasonPhrase;
    } });
  }
});

// libs/http-errors/dist/constants/index.js
var require_constants = __commonJS({
  "libs/http-errors/dist/constants/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_http_status_codes(), exports2);
  }
});

// libs/http-errors/dist/index.js
var require_dist = __commonJS({
  "libs/http-errors/dist/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_errors(), exports2);
    tslib_1.__exportStar(require_constants(), exports2);
  }
});

// libs/logger/dist/formatters/context-formatter.js
var require_context_formatter = __commonJS({
  "libs/logger/dist/formatters/context-formatter.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.createSimpleFormatter = exports2.createContextFormatter = void 0;
    var tslib_1 = require("tslib");
    var winston_1 = tslib_1.__importDefault(require("winston"));
    var createContextFormatter = () => {
      return winston_1.default.format.printf((info) => {
        const { timestamp, level, message, context, method, ...metadata } = info;
        const ctxPart = context ? `[${context}] ` : "";
        const mthPart = method ? `[${method}] ` : "";
        let msg = `${timestamp} ${level} ${ctxPart}${mthPart}${message}`;
        const remainingMetadata = { ...metadata };
        delete remainingMetadata.timestamp;
        delete remainingMetadata.level;
        delete remainingMetadata.message;
        if (Object.keys(remainingMetadata).length > 0) {
          msg += ` ${JSON.stringify(remainingMetadata)}`;
        }
        return msg;
      });
    };
    exports2.createContextFormatter = createContextFormatter;
    var createSimpleFormatter = () => {
      return winston_1.default.format.printf(({ level, message, timestamp, ...metadata }) => {
        let msg = `${timestamp} [${level}]: ${message}`;
        if (Object.keys(metadata).length > 0) {
          msg += ` ${JSON.stringify(metadata)}`;
        }
        return msg;
      });
    };
    exports2.createSimpleFormatter = createSimpleFormatter;
  }
});

// libs/logger/dist/transports/file-transports.js
var require_file_transports = __commonJS({
  "libs/logger/dist/transports/file-transports.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.createFileTransports = createFileTransports;
    var winston_1 = require("winston");
    function createFileTransports(options) {
      const logPath = options.logPath || "./logs";
      return [
        new winston_1.transports.File({
          filename: `${logPath}/debug.log`,
          level: "debug",
          format: options.format
        }),
        new winston_1.transports.File({
          filename: `${logPath}/error.log`,
          level: "error",
          format: options.format
        }),
        new winston_1.transports.File({
          filename: `${logPath}/info.log`,
          level: "info",
          format: options.format
        })
      ];
    }
  }
});

// libs/logger/dist/logger.js
var require_logger = __commonJS({
  "libs/logger/dist/logger.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.createLogger = createLogger;
    exports2.createDefaultLogger = createDefaultLogger2;
    var tslib_1 = require("tslib");
    var winston_1 = tslib_1.__importStar(require("winston"));
    var context_formatter_1 = require_context_formatter();
    var file_transports_1 = require_file_transports();
    function createLogger(config2) {
      const { logLevel = "info", nodeEnv = "production", enableFileLogging = true, fileLogPath = "./logs", enableColorize = true, enableContext = true } = config2;
      const isDev = nodeEnv === "development";
      const formatter = enableContext ? (0, context_formatter_1.createContextFormatter)() : (0, context_formatter_1.createSimpleFormatter)();
      const timestampFormat = winston_1.default.format.timestamp({
        format: "YYYY-MM-DD HH:mm:ss"
      });
      const consoleFormat = isDev && enableColorize ? winston_1.default.format.combine(timestampFormat, winston_1.default.format.colorize(), formatter) : winston_1.default.format.combine(timestampFormat, winston_1.default.format.uncolorize(), formatter);
      const fileFormat = winston_1.default.format.combine(winston_1.default.format.uncolorize(), timestampFormat, formatter);
      const logger2 = winston_1.default.createLogger({
        level: logLevel,
        format: consoleFormat,
        transports: [
          new winston_1.transports.Console({
            level: logLevel,
            handleExceptions: true
          })
        ]
      });
      if (enableFileLogging) {
        const fileTransports = (0, file_transports_1.createFileTransports)({
          logPath: fileLogPath,
          format: fileFormat
        });
        fileTransports.forEach((transport) => logger2.add(transport));
      }
      return logger2;
    }
    function createDefaultLogger2() {
      return createLogger({
        logLevel: process.env.LOG_LEVEL || "info",
        nodeEnv: process.env.NODE_ENV || "production",
        enableFileLogging: process.env.NODE_ENV === "development",
        fileLogPath: "./logs",
        enableColorize: true,
        enableContext: true
      });
    }
  }
});

// libs/logger/dist/middleware/http-logger.js
var require_http_logger = __commonJS({
  "libs/logger/dist/middleware/http-logger.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.createHttpLogger = createHttpLogger2;
    var tslib_1 = require("tslib");
    var morgan_1 = tslib_1.__importDefault(require("morgan"));
    function createHttpLogger2(logger2) {
      return (0, morgan_1.default)(":method :url :status :res[content-length] - :response-time ms", {
        stream: {
          write: (message) => {
            const trimmed = message.trim();
            const parts = trimmed.split(" ");
            const status = Number(parts[2]);
            const logData = {
              context: "HTTP",
              method: parts[0]
            };
            if (status >= 400) {
              logger2.error(`HTTP Access Log: ${trimmed}`, logData);
            } else {
              logger2.info(`HTTP Access Log: ${trimmed}`, logData);
            }
          }
        }
      });
    }
  }
});

// libs/logger/dist/index.js
var require_dist2 = __commonJS({
  "libs/logger/dist/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.createFileTransports = exports2.createSimpleFormatter = exports2.createContextFormatter = exports2.createHttpLogger = exports2.logger = exports2.createDefaultLogger = exports2.createLogger = void 0;
    var logger_1 = require_logger();
    Object.defineProperty(exports2, "createLogger", { enumerable: true, get: function() {
      return logger_1.createLogger;
    } });
    Object.defineProperty(exports2, "createDefaultLogger", { enumerable: true, get: function() {
      return logger_1.createDefaultLogger;
    } });
    var logger_2 = require_logger();
    exports2.logger = (0, logger_2.createDefaultLogger)();
    var http_logger_1 = require_http_logger();
    Object.defineProperty(exports2, "createHttpLogger", { enumerable: true, get: function() {
      return http_logger_1.createHttpLogger;
    } });
    var context_formatter_1 = require_context_formatter();
    Object.defineProperty(exports2, "createContextFormatter", { enumerable: true, get: function() {
      return context_formatter_1.createContextFormatter;
    } });
    Object.defineProperty(exports2, "createSimpleFormatter", { enumerable: true, get: function() {
      return context_formatter_1.createSimpleFormatter;
    } });
    var file_transports_1 = require_file_transports();
    Object.defineProperty(exports2, "createFileTransports", { enumerable: true, get: function() {
      return file_transports_1.createFileTransports;
    } });
  }
});

// libs/auth/dist/middleware/jwt/jwt.config.js
var require_jwt_config = __commonJS({
  "libs/auth/dist/middleware/jwt/jwt.config.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.createJwksClient = createJwksClient;
    var tslib_1 = require("tslib");
    var jwks_rsa_1 = tslib_1.__importDefault(require("jwks-rsa"));
    function createJwksClient(config2) {
      return (0, jwks_rsa_1.default)({
        jwksUri: config2.jwksUri,
        rateLimit: true,
        jwksRequestsPerMinute: config2.jwksRequestsPerMinute || 5,
        cache: true,
        cacheMaxAge: config2.jwksCacheMaxAge || 6e5,
        // 10 minutes
        cacheMaxEntries: config2.jwksCacheMaxEntries || 5
      });
    }
  }
});

// libs/auth/dist/middleware/jwt/jwt.middleware.js
var require_jwt_middleware = __commonJS({
  "libs/auth/dist/middleware/jwt/jwt.middleware.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.createAuthMiddleware = createAuthMiddleware2;
    var tslib_1 = require("tslib");
    var jsonwebtoken_1 = tslib_1.__importDefault(require("jsonwebtoken"));
    var http_errors_1 = require_dist();
    var jwt_config_1 = require_jwt_config();
    function createAuthMiddleware2(config2) {
      const client = (0, jwt_config_1.createJwksClient)(config2);
      function getKey(header, callback) {
        client.getSigningKey(header.kid, function(err, key) {
          const publicKey = key?.getPublicKey();
          callback(err, publicKey);
        });
      }
      return function authMiddleware2(req, _res, next) {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
          return next(new http_errors_1.UnauthorizedError("No authorization header"));
        }
        const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : authHeader.split(" ")[1];
        if (!token) {
          return next(new http_errors_1.UnauthorizedError("No token specified"));
        }
        const verifyOptions = {
          algorithms: ["RS256"],
          ignoreExpiration: false
        };
        if (config2.jwksIssuer) {
          verifyOptions.issuer = config2.jwksIssuer;
        }
        if (config2.jwksAudience) {
          verifyOptions.audience = Array.isArray(config2.jwksAudience) ? config2.jwksAudience : config2.jwksAudience;
        }
        jsonwebtoken_1.default.verify(token, getKey, verifyOptions, (err, decoded) => {
          if (err) {
            return next(new http_errors_1.UnauthorizedError("Invalid token"));
          }
          req.token = decoded;
          next();
        });
      };
    }
  }
});

// libs/auth/dist/middleware/jwt/jwt.types.js
var require_jwt_types = __commonJS({
  "libs/auth/dist/middleware/jwt/jwt.types.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// libs/auth/dist/middleware/authorization/requireAbility.js
var require_requireAbility = __commonJS({
  "libs/auth/dist/middleware/authorization/requireAbility.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.requireAbility = requireAbility11;
    exports2.requireAbilityOn = requireAbilityOn9;
    exports2.requireAnyAbility = requireAnyAbility;
    var ability_1 = require("@casl/ability");
    var http_errors_1 = require_dist();
    function requireAbility11(action, subject, errorMessage) {
      return function(req, res, next) {
        const authReq = req;
        if (!authReq.ability) {
          return next(new http_errors_1.UnauthorizedError("Authentication required. Make sure attachDatabaseUser middleware is applied."));
        }
        try {
          if (authReq.ability.cannot(action, subject)) {
            return next(new http_errors_1.ForbiddenError(errorMessage || `You cannot ${action} ${subject}`));
          }
          next();
        } catch (error) {
          next(error);
        }
      };
    }
    function requireAbilityOn9(action, subject, getResource, errorMessage) {
      return async function(req, res, next) {
        const authReq = req;
        if (!authReq.ability) {
          return next(new http_errors_1.UnauthorizedError("Authentication required. Make sure attachDatabaseUser middleware is applied."));
        }
        try {
          const resource = await getResource(authReq);
          if (authReq.ability.cannot(action, (0, ability_1.subject)(subject, resource))) {
            return next(new http_errors_1.ForbiddenError(errorMessage || `You cannot ${action} this ${subject}`));
          }
          next();
        } catch (error) {
          next(error);
        }
      };
    }
    function requireAnyAbility(abilities, errorMessage) {
      return function(req, res, next) {
        const authReq = req;
        if (!authReq.ability) {
          return next(new http_errors_1.UnauthorizedError("Authentication required. Make sure attachDatabaseUser middleware is applied."));
        }
        const ability = authReq.ability;
        try {
          const hasAnyAbility = abilities.some(([action, subject]) => ability.can(action, subject));
          if (!hasAnyAbility) {
            const abilitiesStr = abilities.map(([action, subject]) => `${action} ${subject}`).join(" OR ");
            return next(new http_errors_1.ForbiddenError(errorMessage || `You need one of: ${abilitiesStr}`));
          }
          next();
        } catch (error) {
          next(error);
        }
      };
    }
  }
});

// libs/database-models/dist/models/User.js
var require_User = __commonJS({
  "libs/database-models/dist/models/User.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.User = void 0;
    var tslib_1 = require("tslib");
    var mongoose_1 = tslib_1.__importStar(require("mongoose"));
    var UserSchema = new mongoose_1.Schema({
      amppId: {
        type: String,
        required: true,
        unique: true,
        index: true,
        trim: true
      },
      roleIds: [
        {
          type: mongoose_1.Schema.Types.ObjectId,
          ref: "Role"
        }
      ],
      teamIds: [
        {
          type: mongoose_1.Schema.Types.ObjectId,
          ref: "Team"
        }
      ]
    }, {
      timestamps: {
        createdAt: "createdAt",
        updatedAt: "modifiedAt"
      }
    });
    UserSchema.index({ roleIds: 1 }, { background: true });
    UserSchema.index({ teamIds: 1 }, { background: true });
    UserSchema.virtual("roles", {
      ref: "Role",
      localField: "roleIds",
      foreignField: "_id"
    });
    UserSchema.virtual("teams", {
      ref: "Team",
      localField: "teamIds",
      foreignField: "_id"
    });
    UserSchema.set("toJSON", { virtuals: true });
    UserSchema.set("toObject", { virtuals: true });
    var User = mongoose_1.default.model("User", UserSchema, "Users");
    exports2.User = User;
  }
});

// libs/database-models/dist/enums/RoleEnums.js
var require_RoleEnums = __commonJS({
  "libs/database-models/dist/enums/RoleEnums.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.ROLE_DISPLAY_NAME = exports2.ROLE_NAME = void 0;
    var ROLE_NAME;
    (function(ROLE_NAME2) {
      ROLE_NAME2["ADMIN"] = "admin";
      ROLE_NAME2["PRODUCER"] = "producer";
      ROLE_NAME2["JOURNALIST"] = "journalist";
      ROLE_NAME2["CREW"] = "crew";
    })(ROLE_NAME || (exports2.ROLE_NAME = ROLE_NAME = {}));
    var ROLE_DISPLAY_NAME;
    (function(ROLE_DISPLAY_NAME2) {
      ROLE_DISPLAY_NAME2["ADMIN"] = "Administrator";
      ROLE_DISPLAY_NAME2["PRODUCER"] = "Producer";
      ROLE_DISPLAY_NAME2["JOURNALIST"] = "Journalist";
      ROLE_DISPLAY_NAME2["CREW"] = "Crew";
    })(ROLE_DISPLAY_NAME || (exports2.ROLE_DISPLAY_NAME = ROLE_DISPLAY_NAME = {}));
  }
});

// libs/database-models/dist/models/Role.js
var require_Role = __commonJS({
  "libs/database-models/dist/models/Role.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.Role = void 0;
    var tslib_1 = require("tslib");
    var mongoose_1 = tslib_1.__importStar(require("mongoose"));
    var RoleEnums_1 = require_RoleEnums();
    var RoleSchema = new mongoose_1.Schema({
      name: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        index: true,
        enum: Object.values(RoleEnums_1.ROLE_NAME)
      },
      displayName: {
        type: String,
        required: true,
        enum: Object.values(RoleEnums_1.ROLE_DISPLAY_NAME)
      },
      description: {
        type: String
      },
      permissionIds: [
        {
          type: mongoose_1.Schema.Types.ObjectId,
          ref: "Permission"
        }
      ]
    }, {
      timestamps: {
        createdAt: "createdAt",
        updatedAt: "modifiedAt"
      }
    });
    RoleSchema.virtual("permissions", {
      ref: "Permission",
      localField: "permissionIds",
      foreignField: "_id"
    });
    RoleSchema.set("toJSON", { virtuals: true });
    RoleSchema.set("toObject", { virtuals: true });
    var Role = mongoose_1.default.model("Role", RoleSchema, "Roles");
    exports2.Role = Role;
  }
});

// libs/database-models/dist/models/Permission.js
var require_Permission = __commonJS({
  "libs/database-models/dist/models/Permission.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.Permission = void 0;
    var tslib_1 = require("tslib");
    var mongoose_1 = tslib_1.__importStar(require("mongoose"));
    var PermissionSchema = new mongoose_1.Schema({
      name: {
        type: String,
        required: true,
        unique: true,
        index: true
      },
      resource: {
        type: String,
        required: true,
        index: true
      },
      action: {
        type: String,
        required: true,
        index: true
      },
      description: {
        type: String
      },
      conditions: {
        type: mongoose_1.Schema.Types.Mixed
      }
    }, {
      timestamps: {
        createdAt: "createdAt",
        updatedAt: "modifiedAt"
      }
    });
    PermissionSchema.index({ resource: 1, action: 1 }, { background: true });
    var Permission = mongoose_1.default.model("Permission", PermissionSchema, "Permissions");
    exports2.Permission = Permission;
  }
});

// libs/database-models/dist/models/Team.js
var require_Team = __commonJS({
  "libs/database-models/dist/models/Team.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.Team = void 0;
    var tslib_1 = require("tslib");
    var mongoose_1 = tslib_1.__importStar(require("mongoose"));
    var TeamSchema = new mongoose_1.Schema({
      name: {
        type: String,
        required: true,
        trim: true
      }
    }, {
      timestamps: {
        createdAt: "createdAt",
        updatedAt: "modifiedAt"
      }
    });
    var Team = mongoose_1.default.model("Team", TeamSchema, "Teams");
    exports2.Team = Team;
  }
});

// libs/database-models/dist/enums/DestinationEnums.js
var require_DestinationEnums = __commonJS({
  "libs/database-models/dist/enums/DestinationEnums.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.CHANNEL_STATUS = exports2.ENTITY_TYPE = exports2.CHANNEL_TYPE_VALUES = exports2.CHANNEL_TYPE = void 0;
    var CHANNEL_TYPE3;
    (function(CHANNEL_TYPE4) {
      CHANNEL_TYPE4["FACEBOOK"] = "facebook";
      CHANNEL_TYPE4["YOUTUBE"] = "youtube";
      CHANNEL_TYPE4["INSTAGRAM"] = "instagram";
      CHANNEL_TYPE4["TWITTER"] = "twitter";
      CHANNEL_TYPE4["TIKTOK"] = "tiktok";
      CHANNEL_TYPE4["LINKEDIN"] = "linkedin";
    })(CHANNEL_TYPE3 || (exports2.CHANNEL_TYPE = CHANNEL_TYPE3 = {}));
    exports2.CHANNEL_TYPE_VALUES = Object.values(CHANNEL_TYPE3);
    var ENTITY_TYPE2;
    (function(ENTITY_TYPE3) {
      ENTITY_TYPE3["PAGE"] = "page";
      ENTITY_TYPE3["CHANNEL"] = "channel";
      ENTITY_TYPE3["REEL"] = "reel";
      ENTITY_TYPE3["PROFILE"] = "profile";
      ENTITY_TYPE3["ACCOUNT"] = "account";
    })(ENTITY_TYPE2 || (exports2.ENTITY_TYPE = ENTITY_TYPE2 = {}));
    var CHANNEL_STATUS;
    (function(CHANNEL_STATUS2) {
      CHANNEL_STATUS2["ACTIVE"] = "active";
      CHANNEL_STATUS2["NEEDS_REFRESHING"] = "needs_refreshing";
      CHANNEL_STATUS2["NEEDS_REAUTHORIZATION"] = "needs_reauthorization";
      CHANNEL_STATUS2["INACTIVE"] = "inactive";
    })(CHANNEL_STATUS || (exports2.CHANNEL_STATUS = CHANNEL_STATUS = {}));
  }
});

// libs/database-models/dist/models/Destination.js
var require_Destination = __commonJS({
  "libs/database-models/dist/models/Destination.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.Destination = void 0;
    var tslib_1 = require("tslib");
    var mongoose_1 = tslib_1.__importStar(require("mongoose"));
    var DestinationEnums_1 = require_DestinationEnums();
    var DestinationSchema = new mongoose_1.Schema({
      title: {
        type: String,
        required: true
      },
      description: {
        type: String,
        required: true
      },
      type: {
        type: String,
        required: true,
        enum: Object.values(DestinationEnums_1.CHANNEL_TYPE)
      },
      entityType: {
        type: String,
        required: true,
        enum: Object.values(DestinationEnums_1.ENTITY_TYPE)
      },
      externalId: {
        type: String,
        required: true,
        unique: true
      },
      status: {
        type: String,
        required: true,
        enum: Object.values(DestinationEnums_1.CHANNEL_STATUS)
      },
      modifiedBy: {
        type: String
      }
    }, {
      timestamps: {
        createdAt: "createdAt",
        updatedAt: "modifiedAt"
      }
    });
    DestinationSchema.index({ type: 1, createdAt: -1 }, { background: true });
    var Destination2 = mongoose_1.default.model("Destination", DestinationSchema, "Destinations");
    exports2.Destination = Destination2;
  }
});

// libs/database-models/dist/enums/ProgramEnums.js
var require_ProgramEnums = __commonJS({
  "libs/database-models/dist/enums/ProgramEnums.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.PROGRAM_STATUS = exports2.PROGRAM_TYPE = void 0;
    var PROGRAM_TYPE;
    (function(PROGRAM_TYPE2) {
      PROGRAM_TYPE2["DOCUMENTARY"] = "documentary";
      PROGRAM_TYPE2["NEWS"] = "news";
      PROGRAM_TYPE2["TALK_SHOW"] = "talk show";
      PROGRAM_TYPE2["SPORTS"] = "sports";
      PROGRAM_TYPE2["ANIMATION"] = "animation";
      PROGRAM_TYPE2["MUSICAL"] = "musical";
      PROGRAM_TYPE2["COOKING"] = "cooking";
      PROGRAM_TYPE2["TRAVEL"] = "travel";
      PROGRAM_TYPE2["LIFESTYLE"] = "lifestyle";
    })(PROGRAM_TYPE || (exports2.PROGRAM_TYPE = PROGRAM_TYPE = {}));
    var PROGRAM_STATUS;
    (function(PROGRAM_STATUS2) {
      PROGRAM_STATUS2["ACTIVE"] = "active";
      PROGRAM_STATUS2["INACTIVE"] = "inactive";
    })(PROGRAM_STATUS || (exports2.PROGRAM_STATUS = PROGRAM_STATUS = {}));
  }
});

// libs/database-models/dist/models/Program.js
var require_Program = __commonJS({
  "libs/database-models/dist/models/Program.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.Program = void 0;
    var tslib_1 = require("tslib");
    var mongoose_1 = tslib_1.__importStar(require("mongoose"));
    var ProgramEnums_1 = require_ProgramEnums();
    var ProgramSchema = new mongoose_1.Schema({
      title: {
        type: String,
        required: true
      },
      description: {
        type: String
      },
      type: {
        type: String,
        required: true,
        enum: Object.values(ProgramEnums_1.PROGRAM_TYPE)
      },
      owner: {
        type: String,
        required: true
      },
      startTime: {
        required: true,
        type: Date
      },
      duration: {
        type: Number,
        required: true,
        min: 0
      },
      status: {
        type: String,
        required: true,
        enum: Object.values(ProgramEnums_1.PROGRAM_STATUS)
      },
      rundownItems: [
        {
          type: mongoose_1.default.Schema.Types.ObjectId,
          ref: "RundownItem"
        }
      ],
      mosRunningOrderId: {
        type: String,
        unique: true,
        sparse: true
      },
      mosGatewayId: {
        type: String
      },
      createdBy: {
        type: String,
        required: true
      },
      modifiedBy: {
        type: String
      }
    }, {
      timestamps: {
        createdAt: "createdAt",
        updatedAt: "modifiedAt"
      }
    });
    var Program2 = mongoose_1.default.model("Program", ProgramSchema, "Programs");
    exports2.Program = Program2;
  }
});

// libs/database-models/dist/enums/MessageEnums.js
var require_MessageEnums = __commonJS({
  "libs/database-models/dist/enums/MessageEnums.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.SENDER = exports2.DELIVERY_TYPE = exports2.EVENT_TYPE = exports2.EVENT_DOMAIN = void 0;
    var EVENT_DOMAIN2;
    (function(EVENT_DOMAIN3) {
      EVENT_DOMAIN3["PITCH"] = "pitch";
      EVENT_DOMAIN3["STORY"] = "story";
      EVENT_DOMAIN3["RUNDOWN"] = "rundown";
      EVENT_DOMAIN3["USER"] = "user";
      EVENT_DOMAIN3["PACKAGE"] = "package";
      EVENT_DOMAIN3["COMMENT"] = "comment";
    })(EVENT_DOMAIN2 || (exports2.EVENT_DOMAIN = EVENT_DOMAIN2 = {}));
    var EVENT_TYPE4;
    (function(EVENT_TYPE5) {
      EVENT_TYPE5["PITCH_SUBMITTED"] = "pitch.submitted";
      EVENT_TYPE5["PITCH_APPROVED"] = "pitch.approved";
      EVENT_TYPE5["PITCH_REJECTED"] = "pitch.rejected";
      EVENT_TYPE5["PITCH_UPDATED"] = "pitch.updated";
      EVENT_TYPE5["PITCH_REVIEW_REQUESTED"] = "pitch.review_requested";
      EVENT_TYPE5["PITCH_REVIEW_COMPLETED"] = "pitch.review_completed";
      EVENT_TYPE5["PITCH_REVIEW_APPROVED"] = "pitch.review_approved";
      EVENT_TYPE5["PITCH_REVIEW_REJECTED"] = "pitch.review_rejected";
      EVENT_TYPE5["PITCH_REVIEW_CANCELLED"] = "pitch.review_cancelled";
      EVENT_TYPE5["PITCH_REVIEW_IN_PROGRESS"] = "pitch.review_in_progress";
      EVENT_TYPE5["PITCH_REQUEST_APPROVAL"] = "pitch.request.approval";
      EVENT_TYPE5["PITCH_REQUEST_CHANGES"] = "pitch.request.changes";
      EVENT_TYPE5["PITCH_APPROVER_CHANGED"] = "pitch.approver.changed";
      EVENT_TYPE5["PITCH_MODIFIED"] = "pitch.modified";
      EVENT_TYPE5["PITCH_DECISION_COMMENT_ADDED"] = "pitch.decision.comment.added";
      EVENT_TYPE5["COMMENT_MENTIONED"] = "comment.mentioned";
      EVENT_TYPE5["COMMENT_CREATED"] = "comment.created";
    })(EVENT_TYPE4 || (exports2.EVENT_TYPE = EVENT_TYPE4 = {}));
    var DELIVERY_TYPE2;
    (function(DELIVERY_TYPE3) {
      DELIVERY_TYPE3["IN_APP"] = "in-app";
      DELIVERY_TYPE3["EMAIL"] = "email";
      DELIVERY_TYPE3["TEAMS"] = "teams";
      DELIVERY_TYPE3["SLACK"] = "slack";
    })(DELIVERY_TYPE2 || (exports2.DELIVERY_TYPE = DELIVERY_TYPE2 = {}));
    var SENDER;
    (function(SENDER2) {
      SENDER2["INGESTION"] = "ingestion";
      SENDER2["SYSTEM"] = "system";
      SENDER2["MOBILE"] = "mobile";
      SENDER2["USER"] = "user";
    })(SENDER || (exports2.SENDER = SENDER = {}));
  }
});

// libs/database-models/dist/models/Message.js
var require_Message = __commonJS({
  "libs/database-models/dist/models/Message.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.Message = void 0;
    var tslib_1 = require("tslib");
    var mongoose_1 = tslib_1.__importStar(require("mongoose"));
    var MessageEnums_1 = require_MessageEnums();
    var RecipientSchema = new mongoose_1.Schema({
      recipientId: {
        type: String,
        required: true
      },
      seen: {
        type: Boolean,
        required: true,
        default: false
      },
      seenAt: {
        type: Date
      }
    });
    var MessageSchema = new mongoose_1.Schema({
      deliveryTypes: {
        type: [String],
        required: true,
        enum: Object.values(MessageEnums_1.DELIVERY_TYPE)
      },
      eventDomain: {
        type: String,
        required: true
      },
      eventType: {
        type: String,
        required: true
      },
      eventSourceId: {
        type: String,
        required: true
      },
      recipients: {
        type: [RecipientSchema],
        required: true
      },
      sender: {
        type: String,
        required: true,
        enum: Object.values(MessageEnums_1.SENDER)
      },
      payload: {
        type: String,
        required: true
      },
      createdBy: {
        type: String,
        required: true
      },
      eventPublished: {
        type: Boolean,
        required: true,
        default: false
      },
      eventPublishedAt: {
        type: Date
      },
      permanentError: {
        type: Boolean,
        required: true,
        default: false
      },
      error: {
        type: String
      }
    }, {
      timestamps: {
        createdAt: "createdAt",
        updatedAt: false
      }
    });
    MessageSchema.index({ "recipients.recipientId": 1, createdAt: -1 }, { background: true });
    MessageSchema.index({ "recipients.seen": 1, "recipients.recipientId": 1, createdAt: -1 }, { background: true });
    var Message = mongoose_1.default.model("Message", MessageSchema, "Messages");
    exports2.Message = Message;
  }
});

// libs/database-models/dist/enums/DistributionTemplateEnums.js
var require_DistributionTemplateEnums = __commonJS({
  "libs/database-models/dist/enums/DistributionTemplateEnums.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.REQUIREMENT_LABEL_VALUES = exports2.REQUIREMENT_LABEL = exports2.VALIDATOR_TYPE_VALUES = exports2.VALIDATOR_TYPE = exports2.REQUIREMENT_TYPE_VALUES = exports2.ASSET_TYPE_VALUES = exports2.KEY_TYPES_VALUES = exports2.KEY_TYPES = void 0;
    var KEY_TYPES;
    (function(KEY_TYPES2) {
      KEY_TYPES2["MAIN_VIDEO"] = "main.video";
      KEY_TYPES2["MAIN_SEQUENCE"] = "main.sequence";
      KEY_TYPES2["METADATA_TITLE"] = "metadata.title";
      KEY_TYPES2["METADATA_DESCRIPTION"] = "metadata.description";
      KEY_TYPES2["COMPLEMENTARY_CLOSED_CAPTIONS"] = "complementary.closedCaptions";
      KEY_TYPES2["METADATA_TAGS"] = "metadata.tags";
      KEY_TYPES2["COMPLEMENTARY_THUMBNAIL"] = "complementary.thumbnail";
      KEY_TYPES2["METADATA_NAME"] = "metadata.name";
      KEY_TYPES2["METADATA_HEADLINE"] = "metadata.headline";
    })(KEY_TYPES || (exports2.KEY_TYPES = KEY_TYPES = {}));
    exports2.KEY_TYPES_VALUES = Object.values(KEY_TYPES);
    var ASSET_TYPE;
    (function(ASSET_TYPE2) {
      ASSET_TYPE2["VIDEO"] = "video";
      ASSET_TYPE2["IMAGE"] = "image";
      ASSET_TYPE2["AUDIO"] = "audio";
      ASSET_TYPE2["SUBTITLE"] = "subtitle";
      ASSET_TYPE2["GRAPHIC"] = "graphic";
      ASSET_TYPE2["TRANSCRIPTION"] = "transcription";
    })(ASSET_TYPE || (ASSET_TYPE = {}));
    exports2.ASSET_TYPE_VALUES = Object.values(ASSET_TYPE);
    exports2.REQUIREMENT_TYPE_VALUES = [
      ...Object.values(ASSET_TYPE),
      "metadata"
    ];
    var VALIDATOR_TYPE;
    (function(VALIDATOR_TYPE2) {
      VALIDATOR_TYPE2["VIDEO_DURATION"] = "video-duration";
      VALIDATOR_TYPE2["VIDEO_SIZE"] = "video-size";
      VALIDATOR_TYPE2["VIDEO_CODEC"] = "video-codec";
      VALIDATOR_TYPE2["VIDEO_CONTAINER"] = "video-container";
      VALIDATOR_TYPE2["AUDIO_CODEC"] = "audio-codec";
      VALIDATOR_TYPE2["AUDIO_CHANNELS"] = "audio-channels";
      VALIDATOR_TYPE2["AUDIO_BITRATE"] = "audio-bitrate";
      VALIDATOR_TYPE2["METADATA_TEXT_LENGTH"] = "metadata-text-length";
      VALIDATOR_TYPE2["METADATA_TITLE_LENGTH"] = "metadata-title-length";
      VALIDATOR_TYPE2["SUBTITLE_SIZE"] = "subtitle-size";
      VALIDATOR_TYPE2["METADATA_TAGS_LENGTH"] = "metadata-tags-length";
      VALIDATOR_TYPE2["IMAGE_FORMAT"] = "image-format";
      VALIDATOR_TYPE2["IMAGE_SIZE"] = "image-size";
      VALIDATOR_TYPE2["IMAGE_ASPECT_RATIO"] = "image-aspect-ratio";
      VALIDATOR_TYPE2["VIDEO_BITRATE"] = "video-bitrate";
      VALIDATOR_TYPE2["VIDEO_FRAMERATE"] = "video-framerate";
      VALIDATOR_TYPE2["AUDIO_SAMPLERATE"] = "audio-samplerate";
      VALIDATOR_TYPE2["SUBTITLE_FORMAT"] = "subtitle-format";
      VALIDATOR_TYPE2["VIDEO_BITRATE_TYPE"] = "video-bitrate-type";
      VALIDATOR_TYPE2["VIDEO_ASPECT_RATIO"] = "video-aspect-ratio";
      VALIDATOR_TYPE2["VIDEO_GOP"] = "video-gop";
      VALIDATOR_TYPE2["VIDEO_SCANNING"] = "video-scanning";
    })(VALIDATOR_TYPE || (exports2.VALIDATOR_TYPE = VALIDATOR_TYPE = {}));
    exports2.VALIDATOR_TYPE_VALUES = Object.values(VALIDATOR_TYPE);
    var REQUIREMENT_LABEL;
    (function(REQUIREMENT_LABEL2) {
      REQUIREMENT_LABEL2["VIDEO_DURATION"] = "video.duration";
      REQUIREMENT_LABEL2["VIDEO_SIZE"] = "video.size";
      REQUIREMENT_LABEL2["VIDEO_CODEC"] = "video.codec";
      REQUIREMENT_LABEL2["VIDEO_CONTAINER"] = "video.container";
      REQUIREMENT_LABEL2["AUDIO_CODEC"] = "audio.codec";
      REQUIREMENT_LABEL2["AUDIO_CHANNELS"] = "audio.channels";
      REQUIREMENT_LABEL2["AUDIO_BITRATE"] = "audio.bitrate";
      REQUIREMENT_LABEL2["METADATA_TITLE_LENGTH"] = "metadata.title.length";
      REQUIREMENT_LABEL2["METADATA_DESCRIPTION_LENGTH"] = "metadata.description.length";
      REQUIREMENT_LABEL2["METADATA_TAGS_LENGTH"] = "metadata.tags.length";
      REQUIREMENT_LABEL2["METADATA_NAME_LENGTH"] = "metadata.name.length";
      REQUIREMENT_LABEL2["METADATA_HEADLINE_LENGTH"] = "metadata.headline.length";
      REQUIREMENT_LABEL2["SUBTITLE_SIZE"] = "subtitle.size";
      REQUIREMENT_LABEL2["IMAGE_FORMAT"] = "image.format";
      REQUIREMENT_LABEL2["IMAGE_SIZE"] = "image.size";
      REQUIREMENT_LABEL2["IMAGE_ASPECT_RATIO"] = "image.aspect-ratio";
      REQUIREMENT_LABEL2["VIDEO_BITRATE"] = "video.bitrate";
      REQUIREMENT_LABEL2["VIDEO_FRAMERATE"] = "video.framerate";
      REQUIREMENT_LABEL2["AUDIO_SAMPLERATE"] = "audio.samplerate";
      REQUIREMENT_LABEL2["SUBTITLE_FORMAT"] = "subtitle.format";
      REQUIREMENT_LABEL2["VIDEO_BITRATE_TYPE"] = "video.bitrate-type";
      REQUIREMENT_LABEL2["VIDEO_ASPECT_RATIO"] = "video.aspect-ratio";
      REQUIREMENT_LABEL2["VIDEO_GOP"] = "video.gop";
      REQUIREMENT_LABEL2["VIDEO_SCANNING"] = "video.scanning";
    })(REQUIREMENT_LABEL || (exports2.REQUIREMENT_LABEL = REQUIREMENT_LABEL = {}));
    exports2.REQUIREMENT_LABEL_VALUES = Object.values(REQUIREMENT_LABEL);
  }
});

// libs/database-models/dist/models/DistributionTemplate.js
var require_DistributionTemplate = __commonJS({
  "libs/database-models/dist/models/DistributionTemplate.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.DistributionTemplate = void 0;
    var tslib_1 = require("tslib");
    var mongoose_1 = tslib_1.__importStar(require("mongoose"));
    var DestinationEnums_1 = require_DestinationEnums();
    var DistributionTemplateEnums_1 = require_DistributionTemplateEnums();
    var RequirementDetailSchema = new mongoose_1.Schema({
      label: {
        type: String,
        required: true,
        enum: DistributionTemplateEnums_1.REQUIREMENT_LABEL_VALUES
      },
      validator: {
        type: String,
        required: true,
        enum: DistributionTemplateEnums_1.VALIDATOR_TYPE_VALUES
      },
      required: {
        type: Boolean,
        default: false
      },
      min: {
        type: Number,
        default: false,
        required: false
      },
      max: {
        type: Number,
        default: false,
        required: false
      },
      optionList: {
        type: [String],
        required: false
      }
    }, { _id: false });
    var RequirementSchema = new mongoose_1.Schema({
      key: {
        type: String,
        required: true,
        enum: DistributionTemplateEnums_1.KEY_TYPES_VALUES
      },
      type: {
        type: String,
        required: true,
        enum: DistributionTemplateEnums_1.REQUIREMENT_TYPE_VALUES
      },
      required: {
        type: Boolean,
        default: false
      },
      requirementDetails: {
        type: [RequirementDetailSchema],
        required: true,
        default: []
      }
    }, { _id: false });
    var DistributionTemplateSchema = new mongoose_1.Schema({
      type: {
        type: String,
        required: true,
        enum: DestinationEnums_1.CHANNEL_TYPE_VALUES
      },
      requirements: {
        type: [RequirementSchema],
        default: []
      },
      createdBy: {
        type: String,
        required: true
      },
      modifiedBy: {
        type: String
      }
    }, {
      timestamps: {
        createdAt: "createdAt",
        updatedAt: "modifiedAt"
      }
    });
    DistributionTemplateSchema.index({ type: 1 }, { unique: true, background: true });
    DistributionTemplateSchema.index({ createdAt: -1 }, { background: true });
    var DistributionTemplate2 = mongoose_1.default.model("DistributionTemplate", DistributionTemplateSchema, "DistributionTemplates");
    exports2.DistributionTemplate = DistributionTemplate2;
  }
});

// libs/database-models/dist/enums/DistributionBundleEnums.js
var require_DistributionBundleEnums = __commonJS({
  "libs/database-models/dist/enums/DistributionBundleEnums.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS = exports2.ASSIGNEE_TYPE = exports2.VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS = exports2.PLATFORM_TYPE = exports2.MEDIA_ASSET_TYPE = exports2.DISTRIBUTION_BUNDLE_STATUS = exports2.UPLOAD_STATUS = void 0;
    var UPLOAD_STATUS2;
    (function(UPLOAD_STATUS3) {
      UPLOAD_STATUS3["PENDING"] = "pending";
      UPLOAD_STATUS3["SESSION_CREATED"] = "session_created";
      UPLOAD_STATUS3["TRANSFERRING"] = "transferring";
      UPLOAD_STATUS3["TRANSFER_COMPLETE"] = "transfer_complete";
      UPLOAD_STATUS3["FINISHING"] = "finishing";
      UPLOAD_STATUS3["INTERRUPTED"] = "interrupted";
      UPLOAD_STATUS3["ERROR"] = "error";
      UPLOAD_STATUS3["SUCCESS"] = "success";
    })(UPLOAD_STATUS2 || (exports2.UPLOAD_STATUS = UPLOAD_STATUS2 = {}));
    var DISTRIBUTION_BUNDLE_STATUS3;
    (function(DISTRIBUTION_BUNDLE_STATUS4) {
      DISTRIBUTION_BUNDLE_STATUS4["INACTIVE"] = "Inactive";
      DISTRIBUTION_BUNDLE_STATUS4["IN_PROGRESS"] = "In-Progress";
      DISTRIBUTION_BUNDLE_STATUS4["NEEDS_APPROVAL"] = "Needs Approval";
      DISTRIBUTION_BUNDLE_STATUS4["CHANGES_NEEDED"] = "Changes Needed";
      DISTRIBUTION_BUNDLE_STATUS4["APPROVED"] = "Approved";
      DISTRIBUTION_BUNDLE_STATUS4["UPLOADING"] = "Uploading";
      DISTRIBUTION_BUNDLE_STATUS4["UPLOADED"] = "Uploaded";
      DISTRIBUTION_BUNDLE_STATUS4["PROCESSING"] = "Processing";
      DISTRIBUTION_BUNDLE_STATUS4["SCHEDULED_FOR_PUBLISH"] = "Scheduled for Publish";
      DISTRIBUTION_BUNDLE_STATUS4["PUBLISHING_ERROR"] = "Publishing Error";
      DISTRIBUTION_BUNDLE_STATUS4["PUBLISHED"] = "Published";
      DISTRIBUTION_BUNDLE_STATUS4["DELETED"] = "Deleted";
      DISTRIBUTION_BUNDLE_STATUS4["ON_HOLD"] = "On Hold";
      DISTRIBUTION_BUNDLE_STATUS4["CANCELED"] = "Canceled";
    })(DISTRIBUTION_BUNDLE_STATUS3 || (exports2.DISTRIBUTION_BUNDLE_STATUS = DISTRIBUTION_BUNDLE_STATUS3 = {}));
    var MEDIA_ASSET_TYPE2;
    (function(MEDIA_ASSET_TYPE3) {
      MEDIA_ASSET_TYPE3["AMPP"] = "ampp";
    })(MEDIA_ASSET_TYPE2 || (exports2.MEDIA_ASSET_TYPE = MEDIA_ASSET_TYPE2 = {}));
    var PLATFORM_TYPE2;
    (function(PLATFORM_TYPE3) {
      PLATFORM_TYPE3["FACEBOOK"] = "facebook";
      PLATFORM_TYPE3["YOUTUBE"] = "youtube";
    })(PLATFORM_TYPE2 || (exports2.PLATFORM_TYPE = PLATFORM_TYPE2 = {}));
    var VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS3;
    (function(VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS4) {
      VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS4["ADD"] = "add";
      VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS4["REMOVE"] = "remove";
      VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS4["REPLACE"] = "replace";
    })(VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS3 || (exports2.VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS = VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS3 = {}));
    var ASSIGNEE_TYPE3;
    (function(ASSIGNEE_TYPE4) {
      ASSIGNEE_TYPE4["JOURNALIST"] = "journalist";
      ASSIGNEE_TYPE4["EDITOR"] = "editor";
      ASSIGNEE_TYPE4["GRAPHICS"] = "graphics";
      ASSIGNEE_TYPE4["CAMERA"] = "camera";
    })(ASSIGNEE_TYPE3 || (exports2.ASSIGNEE_TYPE = ASSIGNEE_TYPE3 = {}));
    var VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS3;
    (function(VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS4) {
      VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS4["TITLE"] = "/title";
      VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS4["DEADLINE"] = "/deadline";
      VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS4["SCHEDULED_AT"] = "/scheduledAt";
      VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS4["STATUS"] = "/status";
      VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS4["APPROVER"] = "/approver";
      VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS4["OWNER"] = "/owner";
      VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS4["ASSIGNEES"] = "/assignees";
      VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS4["PLATFORM_METADATA"] = "/platformMetadata";
      VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS4["PLATFORM_METADATA_HASHTAGS"] = "/platformMetadata/hashtags";
      VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS4["PLATFORM_METADATA_DESCRIPTION"] = "/platformMetadata/description";
      VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS4["PLATFORM_METADATA_THUMBNAIL"] = "/platformMetadata/thumbnail";
      VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS4["PLATFORM_METADATA_VIDEO"] = "/platformMetadata/video";
      VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS4["PLATFORM_METADATA_CATEGORY"] = "/platformMetadata/category";
      VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS4["PLATFORM_METADATA_CATEGORY_ID"] = "/platformMetadata/categoryId";
    })(VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS3 || (exports2.VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS = VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS3 = {}));
  }
});

// libs/database-models/dist/models/DistributionBundle.js
var require_DistributionBundle = __commonJS({
  "libs/database-models/dist/models/DistributionBundle.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.DistributionBundle = void 0;
    var tslib_1 = require("tslib");
    var mongoose_1 = tslib_1.__importStar(require("mongoose"));
    var DistributionBundleEnums_1 = require_DistributionBundleEnums();
    var AssigneeSchema = new mongoose_1.Schema({
      userId: {
        type: String,
        required: true
      },
      assigneeType: {
        type: String,
        enum: Object.values(DistributionBundleEnums_1.ASSIGNEE_TYPE),
        required: true
      }
    }, { _id: false });
    var DistributionBundleSchema = new mongoose_1.Schema({
      title: {
        type: String,
        required: true
      },
      destinationId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        required: true,
        ref: "Destination"
      },
      platformMetadata: {
        type: mongoose_1.default.Schema.Types.Mixed
      },
      platformType: {
        type: String,
        enum: Object.values(DistributionBundleEnums_1.PLATFORM_TYPE)
      },
      status: {
        type: String,
        enum: Object.values(DistributionBundleEnums_1.DISTRIBUTION_BUNDLE_STATUS),
        required: true,
        default: DistributionBundleEnums_1.DISTRIBUTION_BUNDLE_STATUS.INACTIVE
      },
      approver: {
        type: String,
        required: false
      },
      owner: {
        type: String
      },
      assignees: [AssigneeSchema],
      storyId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        required: true,
        ref: "Story"
      },
      deadline: {
        type: Date
      },
      scheduledAt: {
        type: Date
      },
      isShelved: {
        type: Boolean,
        default: false
      },
      publishedAt: {
        type: Date
      },
      createdBy: {
        type: String,
        required: true
      },
      modifiedBy: {
        type: String
      }
    }, {
      timestamps: {
        createdAt: "createdAt",
        updatedAt: "modifiedAt"
      }
    });
    DistributionBundleSchema.virtual("destination", {
      ref: "Destination",
      localField: "destinationId",
      foreignField: "_id",
      justOne: true
    });
    DistributionBundleSchema.virtual("story", {
      ref: "Story",
      localField: "storyId",
      foreignField: "_id",
      justOne: true
    });
    DistributionBundleSchema.set("toJSON", { virtuals: true });
    DistributionBundleSchema.set("toObject", { virtuals: true });
    var DistributionBundle3 = mongoose_1.default.model("DistributionBundle", DistributionBundleSchema, "DistributionBundles");
    exports2.DistributionBundle = DistributionBundle3;
  }
});

// libs/database-models/dist/enums/BroadcastBundleEnums.js
var require_BroadcastBundleEnums = __commonJS({
  "libs/database-models/dist/enums/BroadcastBundleEnums.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.VALID_PATCH_BROADCAST_BUNDLE_PATHS = exports2.BROADCAST_BUNDLE_ASSIGNEE_TYPE = exports2.VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS = exports2.BROADCAST_BUNDLE_MEDIA_ASSET_TYPE = exports2.BROADCAST_BUNDLE_SCRIPT_TYPE = exports2.BROADCAST_BUNDLE_STATUS = void 0;
    var BROADCAST_BUNDLE_STATUS3;
    (function(BROADCAST_BUNDLE_STATUS4) {
      BROADCAST_BUNDLE_STATUS4["INACTIVE"] = "Inactive";
      BROADCAST_BUNDLE_STATUS4["IN_PROGRESS"] = "In-Progress";
      BROADCAST_BUNDLE_STATUS4["NEEDS_APPROVAL"] = "Needs Approval";
      BROADCAST_BUNDLE_STATUS4["CHANGES_NEEDED"] = "Changes Needed";
      BROADCAST_BUNDLE_STATUS4["APPROVED"] = "Approved";
      BROADCAST_BUNDLE_STATUS4["PUBLISHED"] = "Published";
      BROADCAST_BUNDLE_STATUS4["DELETED"] = "Deleted";
      BROADCAST_BUNDLE_STATUS4["ON_HOLD"] = "On Hold";
      BROADCAST_BUNDLE_STATUS4["CANCELED"] = "Canceled";
    })(BROADCAST_BUNDLE_STATUS3 || (exports2.BROADCAST_BUNDLE_STATUS = BROADCAST_BUNDLE_STATUS3 = {}));
    var BROADCAST_BUNDLE_SCRIPT_TYPE2;
    (function(BROADCAST_BUNDLE_SCRIPT_TYPE3) {
      BROADCAST_BUNDLE_SCRIPT_TYPE3["CAM"] = "cam";
      BROADCAST_BUNDLE_SCRIPT_TYPE3["GFX"] = "gfx";
      BROADCAST_BUNDLE_SCRIPT_TYPE3["PCK"] = "pck";
      BROADCAST_BUNDLE_SCRIPT_TYPE3["VTR"] = "vtr";
      BROADCAST_BUNDLE_SCRIPT_TYPE3["OTS"] = "over_the_shoulder";
      BROADCAST_BUNDLE_SCRIPT_TYPE3["ENG"] = "electronic_news_gathering";
      BROADCAST_BUNDLE_SCRIPT_TYPE3["VO"] = "voice_over";
      BROADCAST_BUNDLE_SCRIPT_TYPE3["OUTRO"] = "outro";
    })(BROADCAST_BUNDLE_SCRIPT_TYPE2 || (exports2.BROADCAST_BUNDLE_SCRIPT_TYPE = BROADCAST_BUNDLE_SCRIPT_TYPE2 = {}));
    var BROADCAST_BUNDLE_MEDIA_ASSET_TYPE2;
    (function(BROADCAST_BUNDLE_MEDIA_ASSET_TYPE3) {
      BROADCAST_BUNDLE_MEDIA_ASSET_TYPE3["AMPP"] = "ampp";
    })(BROADCAST_BUNDLE_MEDIA_ASSET_TYPE2 || (exports2.BROADCAST_BUNDLE_MEDIA_ASSET_TYPE = BROADCAST_BUNDLE_MEDIA_ASSET_TYPE2 = {}));
    var VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS3;
    (function(VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS4) {
      VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS4["ADD"] = "add";
      VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS4["REMOVE"] = "remove";
      VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS4["REPLACE"] = "replace";
    })(VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS3 || (exports2.VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS = VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS3 = {}));
    var BROADCAST_BUNDLE_ASSIGNEE_TYPE3;
    (function(BROADCAST_BUNDLE_ASSIGNEE_TYPE4) {
      BROADCAST_BUNDLE_ASSIGNEE_TYPE4["AUDIO"] = "audio";
      BROADCAST_BUNDLE_ASSIGNEE_TYPE4["PHOTO"] = "photo";
      BROADCAST_BUNDLE_ASSIGNEE_TYPE4["HAIR"] = "hair";
      BROADCAST_BUNDLE_ASSIGNEE_TYPE4["MAKEUP"] = "makeup";
    })(BROADCAST_BUNDLE_ASSIGNEE_TYPE3 || (exports2.BROADCAST_BUNDLE_ASSIGNEE_TYPE = BROADCAST_BUNDLE_ASSIGNEE_TYPE3 = {}));
    var VALID_PATCH_BROADCAST_BUNDLE_PATHS3;
    (function(VALID_PATCH_BROADCAST_BUNDLE_PATHS4) {
      VALID_PATCH_BROADCAST_BUNDLE_PATHS4["TITLE"] = "/title";
      VALID_PATCH_BROADCAST_BUNDLE_PATHS4["STATUS"] = "/status";
      VALID_PATCH_BROADCAST_BUNDLE_PATHS4["APPROVER"] = "/approver";
      VALID_PATCH_BROADCAST_BUNDLE_PATHS4["OWNER"] = "/owner";
      VALID_PATCH_BROADCAST_BUNDLE_PATHS4["ASSIGNEES"] = "/assignees";
      VALID_PATCH_BROADCAST_BUNDLE_PATHS4["DEADLINE"] = "/deadline";
      VALID_PATCH_BROADCAST_BUNDLE_PATHS4["SCHEDULED_AT"] = "/scheduledAt";
      VALID_PATCH_BROADCAST_BUNDLE_PATHS4["MEDIA_ASSETS"] = "/mediaAssets";
      VALID_PATCH_BROADCAST_BUNDLE_PATHS4["SCRIPTS"] = "/scripts";
    })(VALID_PATCH_BROADCAST_BUNDLE_PATHS3 || (exports2.VALID_PATCH_BROADCAST_BUNDLE_PATHS = VALID_PATCH_BROADCAST_BUNDLE_PATHS3 = {}));
  }
});

// libs/database-models/dist/models/BroadcastBundle.js
var require_BroadcastBundle = __commonJS({
  "libs/database-models/dist/models/BroadcastBundle.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.BroadcastBundle = exports2.BroadcastMediaAssetObjectSchema = void 0;
    var tslib_1 = require("tslib");
    var mongoose_1 = tslib_1.__importStar(require("mongoose"));
    var BroadcastBundleEnums_1 = require_BroadcastBundleEnums();
    var BroadcastMediaAssetObjectSchema = new mongoose_1.Schema({
      assetId: {
        type: String,
        required: true
      },
      clipId: {
        type: String,
        required: true
      },
      type: {
        type: String,
        enum: Object.values(BroadcastBundleEnums_1.BROADCAST_BUNDLE_MEDIA_ASSET_TYPE),
        required: true,
        default: BroadcastBundleEnums_1.BROADCAST_BUNDLE_MEDIA_ASSET_TYPE.AMPP
      }
    });
    exports2.BroadcastMediaAssetObjectSchema = BroadcastMediaAssetObjectSchema;
    var ScriptsSchema = new mongoose_1.Schema({
      type: {
        type: String,
        enum: Object.values(BroadcastBundleEnums_1.BROADCAST_BUNDLE_SCRIPT_TYPE),
        required: true
      },
      content: { type: String, required: true },
      createdBy: {
        type: String,
        required: true
      },
      createdAt: {
        type: Date,
        required: true,
        default: Date.now
      }
    });
    var CommentSchema = new mongoose_1.Schema({
      content: { type: String, required: true },
      createdBy: {
        type: String,
        required: true
      },
      createdAt: {
        type: Date,
        required: true,
        default: Date.now
      }
    });
    var AssigneeSchema = new mongoose_1.Schema({
      userId: {
        type: String,
        required: true
      },
      assigneeType: {
        type: String,
        enum: Object.values(BroadcastBundleEnums_1.BROADCAST_BUNDLE_ASSIGNEE_TYPE),
        required: true
      }
    }, { _id: false });
    var BroadcastBundleSchema = new mongoose_1.Schema({
      title: {
        type: String,
        required: true
      },
      status: {
        type: String,
        enum: Object.values(BroadcastBundleEnums_1.BROADCAST_BUNDLE_STATUS),
        required: true,
        default: BroadcastBundleEnums_1.BROADCAST_BUNDLE_STATUS.INACTIVE
      },
      approver: {
        type: String
      },
      owner: {
        type: String
      },
      mediaAssets: [BroadcastMediaAssetObjectSchema],
      assignees: [AssigneeSchema],
      comments: [CommentSchema],
      scripts: [ScriptsSchema],
      storyId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        required: true,
        ref: "Story"
      },
      mosObjectId: {
        type: String,
        unique: true,
        sparse: true
      },
      mosGatewayId: {
        type: String
      },
      programId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        required: true,
        ref: "Program"
      },
      deadline: {
        type: Date
      },
      scheduledAt: {
        type: Date
      },
      createdBy: {
        type: String,
        required: true
      },
      modifiedBy: {
        type: String
      }
    }, {
      timestamps: {
        createdAt: "createdAt",
        updatedAt: "modifiedAt"
      }
    });
    BroadcastBundleSchema.virtual("story", {
      ref: "Story",
      localField: "storyId",
      foreignField: "_id",
      justOne: true
    });
    BroadcastBundleSchema.set("toJSON", { virtuals: true });
    BroadcastBundleSchema.set("toObject", { virtuals: true });
    var BroadcastBundle3 = mongoose_1.default.model("BroadcastBundle", BroadcastBundleSchema, "BroadcastBundles");
    exports2.BroadcastBundle = BroadcastBundle3;
  }
});

// libs/database-models/dist/enums/RundownItemEnums.js
var require_RundownItemEnums = __commonJS({
  "libs/database-models/dist/enums/RundownItemEnums.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.VALID_PATCH_RUNDOWN_ITEM_PATHS = exports2.VALID_PATCH_RUNDOWN_ITEM_OPERATIONS = exports2.RUNDOWN_ITEM_STATUS = exports2.RUNDOWN_ITEM_ELEMENT_TYPE = exports2.RUNDOWN_ITEM_TYPE = void 0;
    var RUNDOWN_ITEM_TYPE;
    (function(RUNDOWN_ITEM_TYPE2) {
      RUNDOWN_ITEM_TYPE2["VO"] = "VO";
      RUNDOWN_ITEM_TYPE2["VTR"] = "VTR";
      RUNDOWN_ITEM_TYPE2["PKG"] = "PKG";
      RUNDOWN_ITEM_TYPE2["LIVE"] = "LIVE";
      RUNDOWN_ITEM_TYPE2["OTS"] = "OTS";
      RUNDOWN_ITEM_TYPE2["SOT"] = "SOT";
      RUNDOWN_ITEM_TYPE2["GFX"] = "GFX";
      RUNDOWN_ITEM_TYPE2["EXTRO"] = "EXTRO";
      RUNDOWN_ITEM_TYPE2["LEAD_IN"] = "LEAD-IN";
      RUNDOWN_ITEM_TYPE2["READER"] = "READER";
      RUNDOWN_ITEM_TYPE2["BREAK"] = "BREAK";
      RUNDOWN_ITEM_TYPE2["SHOW_OPEN"] = "SHOW_OPEN";
      RUNDOWN_ITEM_TYPE2["TEASE"] = "TEASE";
      RUNDOWN_ITEM_TYPE2["PLACEHOLDER"] = "PLACEHOLDER";
    })(RUNDOWN_ITEM_TYPE || (exports2.RUNDOWN_ITEM_TYPE = RUNDOWN_ITEM_TYPE = {}));
    var RUNDOWN_ITEM_ELEMENT_TYPE;
    (function(RUNDOWN_ITEM_ELEMENT_TYPE2) {
      RUNDOWN_ITEM_ELEMENT_TYPE2["CG"] = "CG";
      RUNDOWN_ITEM_ELEMENT_TYPE2["GFX"] = "GFX";
      RUNDOWN_ITEM_ELEMENT_TYPE2["VTR"] = "VTR";
      RUNDOWN_ITEM_ELEMENT_TYPE2["OTS"] = "OTS";
      RUNDOWN_ITEM_ELEMENT_TYPE2["CAM"] = "CAM";
      RUNDOWN_ITEM_ELEMENT_TYPE2["ENG"] = "ENG";
      RUNDOWN_ITEM_ELEMENT_TYPE2["SCRIPT"] = "TELEPROMPTER";
    })(RUNDOWN_ITEM_ELEMENT_TYPE || (exports2.RUNDOWN_ITEM_ELEMENT_TYPE = RUNDOWN_ITEM_ELEMENT_TYPE = {}));
    var RUNDOWN_ITEM_STATUS;
    (function(RUNDOWN_ITEM_STATUS2) {
      RUNDOWN_ITEM_STATUS2["IN_PROGRESS"] = "In progress";
      RUNDOWN_ITEM_STATUS2["APPROVED"] = "Approved";
      RUNDOWN_ITEM_STATUS2["NEEDS_APPROVAL"] = "Needs Approval";
    })(RUNDOWN_ITEM_STATUS || (exports2.RUNDOWN_ITEM_STATUS = RUNDOWN_ITEM_STATUS = {}));
    var VALID_PATCH_RUNDOWN_ITEM_OPERATIONS;
    (function(VALID_PATCH_RUNDOWN_ITEM_OPERATIONS2) {
      VALID_PATCH_RUNDOWN_ITEM_OPERATIONS2["REPLACE"] = "replace";
      VALID_PATCH_RUNDOWN_ITEM_OPERATIONS2["ADD"] = "add";
      VALID_PATCH_RUNDOWN_ITEM_OPERATIONS2["REMOVE"] = "remove";
    })(VALID_PATCH_RUNDOWN_ITEM_OPERATIONS || (exports2.VALID_PATCH_RUNDOWN_ITEM_OPERATIONS = VALID_PATCH_RUNDOWN_ITEM_OPERATIONS = {}));
    var VALID_PATCH_RUNDOWN_ITEM_PATHS;
    (function(VALID_PATCH_RUNDOWN_ITEM_PATHS2) {
      VALID_PATCH_RUNDOWN_ITEM_PATHS2["TITLE"] = "/title";
      VALID_PATCH_RUNDOWN_ITEM_PATHS2["ANCHOR"] = "/anchor";
      VALID_PATCH_RUNDOWN_ITEM_PATHS2["ORDER"] = "/order";
      VALID_PATCH_RUNDOWN_ITEM_PATHS2["DURATION"] = "/duration";
      VALID_PATCH_RUNDOWN_ITEM_PATHS2["IS_FLOATED"] = "/isFloated";
      VALID_PATCH_RUNDOWN_ITEM_PATHS2["SCRIPT"] = "/script";
      VALID_PATCH_RUNDOWN_ITEM_PATHS2["ELEMENTS"] = "/elements";
    })(VALID_PATCH_RUNDOWN_ITEM_PATHS || (exports2.VALID_PATCH_RUNDOWN_ITEM_PATHS = VALID_PATCH_RUNDOWN_ITEM_PATHS = {}));
  }
});

// libs/database-models/dist/types/CommonTypes.js
var require_CommonTypes = __commonJS({
  "libs/database-models/dist/types/CommonTypes.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.LinkObject = exports2.AttachmentObject = exports2.AttachmentSchema = exports2.ATTACHMENT_OBJECT_TYPES = exports2.LinkSchema = exports2.LINK_OBJECT_TYPES = void 0;
    var mongoose_1 = require("mongoose");
    var zod_1 = require("zod");
    var LINK_OBJECT_TYPES;
    (function(LINK_OBJECT_TYPES2) {
      LINK_OBJECT_TYPES2["EXTERNAL"] = "external";
      LINK_OBJECT_TYPES2["AMPP"] = "ampp";
    })(LINK_OBJECT_TYPES || (exports2.LINK_OBJECT_TYPES = LINK_OBJECT_TYPES = {}));
    exports2.LinkSchema = new mongoose_1.Schema({
      type: {
        type: String,
        enum: Object.values(LINK_OBJECT_TYPES),
        required: true
      },
      url: {
        type: String,
        required: true
      },
      deeplinkId: {
        type: String
      }
    });
    var ATTACHMENT_OBJECT_TYPES;
    (function(ATTACHMENT_OBJECT_TYPES2) {
      ATTACHMENT_OBJECT_TYPES2["AMPP"] = "ampp";
    })(ATTACHMENT_OBJECT_TYPES || (exports2.ATTACHMENT_OBJECT_TYPES = ATTACHMENT_OBJECT_TYPES = {}));
    exports2.AttachmentSchema = new mongoose_1.Schema({
      type: {
        type: String,
        enum: Object.values(ATTACHMENT_OBJECT_TYPES),
        required: true
      },
      assetId: {
        type: String,
        required: true
      },
      clipId: {
        type: String,
        required: true
      }
    });
    exports2.AttachmentObject = zod_1.z.object({
      type: zod_1.z.enum(Object.values(ATTACHMENT_OBJECT_TYPES)),
      assetId: zod_1.z.string().regex(/^[a-zA-Z0-9]+$/, "AssetId must be alphanumeric"),
      clipId: zod_1.z.string().regex(/^[a-zA-Z0-9]+$/, "ClipId must be alphanumeric")
    });
    exports2.LinkObject = zod_1.z.object({
      type: zod_1.z.enum(Object.values(LINK_OBJECT_TYPES)),
      url: zod_1.z.string().url(),
      deeplinkId: zod_1.z.string().optional()
    });
  }
});

// libs/database-models/dist/models/RundownItem.js
var require_RundownItem = __commonJS({
  "libs/database-models/dist/models/RundownItem.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.RundownItem = void 0;
    var tslib_1 = require("tslib");
    var mongoose_1 = tslib_1.__importStar(require("mongoose"));
    var RundownItemEnums_1 = require_RundownItemEnums();
    var CommonTypes_1 = require_CommonTypes();
    var RundownItemElementSchema = new mongoose_1.Schema({
      userId: {
        type: String,
        required: true
      },
      type: {
        type: String,
        enum: Object.values(RundownItemEnums_1.RUNDOWN_ITEM_ELEMENT_TYPE),
        required: true
      },
      content: {
        type: String
      },
      attachment: CommonTypes_1.AttachmentSchema
    }, { _id: false });
    var RundownItemSchema = new mongoose_1.Schema({
      order: {
        type: Number,
        required: true
      },
      bundleId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "BroadcastBundle"
      },
      title: {
        type: String,
        required: true
      },
      notes: {
        type: String
      },
      source: {
        type: String,
        required: true
      },
      type: {
        type: String,
        enum: Object.values(RundownItemEnums_1.RUNDOWN_ITEM_TYPE),
        required: true
      },
      status: {
        type: String,
        enum: Object.values(RundownItemEnums_1.RUNDOWN_ITEM_STATUS),
        required: true
      },
      duration: {
        type: Number,
        required: true
      },
      airTime: {
        type: Date,
        required: true
      },
      anchor: {
        type: String
      },
      script: {
        type: String
      },
      elements: {
        type: [RundownItemElementSchema]
      },
      isFloated: {
        type: Boolean,
        default: false
      },
      mosStatus: {
        type: String
      },
      storyMOSId: {
        type: String
      },
      itemMOSId: {
        type: String
      },
      mosGatewayId: {
        type: String
      },
      createdBy: {
        type: String,
        required: true
      },
      modifiedBy: {
        type: String
      }
    }, {
      timestamps: {
        createdAt: "createdAt",
        updatedAt: "modifiedAt"
      }
    });
    var RundownItem2 = mongoose_1.default.model("RundownItem", RundownItemSchema, "RundownItems");
    exports2.RundownItem = RundownItem2;
  }
});

// libs/database-models/dist/models/DomainEvent.js
var require_DomainEvent = __commonJS({
  "libs/database-models/dist/models/DomainEvent.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.DomainEvent = void 0;
    var tslib_1 = require("tslib");
    var mongoose_1 = tslib_1.__importStar(require("mongoose"));
    var DomainEventSchema = new mongoose_1.Schema({
      eventDomain: {
        type: String,
        required: true
      },
      eventType: {
        type: String,
        required: true
      },
      eventSourceId: {
        type: String,
        required: true
      },
      payload: {
        type: String,
        required: true
      },
      createdBy: {
        type: String,
        required: true
      },
      eventPublished: {
        type: Boolean,
        required: true,
        default: false
      },
      eventPublishedAt: {
        type: Date
      },
      permanentError: {
        type: Boolean,
        required: true,
        default: false
      },
      error: {
        type: String
      }
    }, {
      timestamps: {
        createdAt: "createdAt",
        updatedAt: false
      }
    });
    DomainEventSchema.index({ eventDomain: 1, eventType: 1 }, { background: true });
    DomainEventSchema.index({ eventSourceId: 1 }, { background: true });
    DomainEventSchema.index({ createdAt: -1 }, { background: true });
    DomainEventSchema.index({ eventPublished: 1, permanentError: 1 }, { background: true });
    var DomainEvent3 = mongoose_1.default.model("DomainEvent", DomainEventSchema, "DomainEvents");
    exports2.DomainEvent = DomainEvent3;
  }
});

// libs/database-models/dist/models/ResumeToken.js
var require_ResumeToken = __commonJS({
  "libs/database-models/dist/models/ResumeToken.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.ResumeToken = void 0;
    var tslib_1 = require("tslib");
    var mongoose_1 = tslib_1.__importStar(require("mongoose"));
    var ResumeTokenSchema = new mongoose_1.Schema({
      stream: {
        type: String,
        required: true
        // unique: true,
      },
      token: {
        type: String,
        required: true
      }
    }, {
      timestamps: true
    });
    ResumeTokenSchema.index({ stream: 1 }, { unique: true, background: true });
    var ResumeToken = mongoose_1.default.model("ResumeToken", ResumeTokenSchema, "ResumeTokens");
    exports2.ResumeToken = ResumeToken;
  }
});

// libs/database-models/dist/models/MediaAsset.js
var require_MediaAsset = __commonJS({
  "libs/database-models/dist/models/MediaAsset.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.MediaAssetObjectSchema = void 0;
    var mongoose_1 = require("mongoose");
    var DistributionBundleEnums_1 = require_DistributionBundleEnums();
    var MediaAssetObjectSchema3 = new mongoose_1.Schema({
      assetId: {
        type: String,
        required: true
      },
      clipId: {
        type: String,
        required: true
      },
      type: {
        type: String,
        enum: Object.values(DistributionBundleEnums_1.MEDIA_ASSET_TYPE),
        required: true,
        default: DistributionBundleEnums_1.MEDIA_ASSET_TYPE.AMPP
      },
      uploadSessionId: {
        type: String
      },
      uploadedAt: {
        type: Date
      },
      uploadStatus: {
        type: String,
        enum: Object.values(DistributionBundleEnums_1.UPLOAD_STATUS),
        default: DistributionBundleEnums_1.UPLOAD_STATUS.PENDING
      }
    });
    exports2.MediaAssetObjectSchema = MediaAssetObjectSchema3;
  }
});

// libs/database-models/dist/models/FacebookPlatformMetadata.js
var require_FacebookPlatformMetadata = __commonJS({
  "libs/database-models/dist/models/FacebookPlatformMetadata.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.FacebookPlatformMetadataSchema = exports2.FacebookPlatformMetadata = void 0;
    var tslib_1 = require("tslib");
    var mongoose_1 = tslib_1.__importStar(require("mongoose"));
    var MediaAsset_1 = require_MediaAsset();
    var FacebookPlatformMetadataSchema2 = new mongoose_1.Schema({
      video: {
        type: MediaAsset_1.MediaAssetObjectSchema,
        required: true
      },
      thumbnail: {
        type: MediaAsset_1.MediaAssetObjectSchema,
        required: true
      },
      description: {
        type: String,
        required: true
      },
      pageId: {
        type: String,
        required: true
      },
      postId: {
        type: String
      },
      videoId: {
        type: String
      },
      thumbnailId: {
        type: String
      },
      category: {
        type: String,
        required: true
      },
      hashtags: [
        {
          type: String
        }
      ],
      error: {
        type: String
      }
    });
    exports2.FacebookPlatformMetadataSchema = FacebookPlatformMetadataSchema2;
    var FacebookPlatformMetadata = mongoose_1.default.model("FacebookPlatformMetadata", FacebookPlatformMetadataSchema2, "FacebookPlatformMetadatas");
    exports2.FacebookPlatformMetadata = FacebookPlatformMetadata;
  }
});

// libs/database-models/dist/models/YoutubePlatformMetadata.js
var require_YoutubePlatformMetadata = __commonJS({
  "libs/database-models/dist/models/YoutubePlatformMetadata.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.YouTubePlatformMetadataSchema = exports2.YouTubePlatformMetadata = void 0;
    var tslib_1 = require("tslib");
    var mongoose_1 = tslib_1.__importStar(require("mongoose"));
    var MediaAsset_1 = require_MediaAsset();
    var YouTubePlatformMetadataSchema2 = new mongoose_1.Schema({
      video: {
        type: MediaAsset_1.MediaAssetObjectSchema,
        required: true
      },
      thumbnail: {
        type: MediaAsset_1.MediaAssetObjectSchema,
        required: true
      },
      description: {
        type: String,
        required: true
      },
      channelId: {
        type: String,
        required: true
      },
      videoId: {
        type: String
      },
      categoryId: {
        type: String,
        required: true
      },
      hashtags: [
        {
          type: String
        }
      ],
      error: {
        type: String
      }
    });
    exports2.YouTubePlatformMetadataSchema = YouTubePlatformMetadataSchema2;
    var YouTubePlatformMetadata = mongoose_1.default.model("YouTubePlatformMetadata", YouTubePlatformMetadataSchema2, "YouTubePlatformMetadatas");
    exports2.YouTubePlatformMetadata = YouTubePlatformMetadata;
  }
});

// libs/database-models/dist/enums/PitchEnums.js
var require_PitchEnums = __commonJS({
  "libs/database-models/dist/enums/PitchEnums.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.VALID_PATCH_PITCH_OPERATIONS = exports2.VALID_PATCH_PITCH_PATHS = exports2.PITCH_DECISION_TYPES = exports2.RELATED_OBJECT_TYPES = exports2.MEDIA_TYPES = exports2.PITCH_STATUS = exports2.PITCH_VALID_SORT_STATES = void 0;
    var PITCH_VALID_SORT_STATES2;
    (function(PITCH_VALID_SORT_STATES3) {
      PITCH_VALID_SORT_STATES3["SLUG"] = "slug";
      PITCH_VALID_SORT_STATES3["DESCRIPTION"] = "description";
      PITCH_VALID_SORT_STATES3["PROGRAM"] = "program";
      PITCH_VALID_SORT_STATES3["STATUS"] = "status";
      PITCH_VALID_SORT_STATES3["MEDIA_TYPE"] = "mediaType";
      PITCH_VALID_SORT_STATES3["APPROVER"] = "approver";
      PITCH_VALID_SORT_STATES3["CREATED_AT"] = "createdAt";
      PITCH_VALID_SORT_STATES3["CREATED_BY"] = "createdBy";
      PITCH_VALID_SORT_STATES3["MODIFIED_AT"] = "modifiedAt";
      PITCH_VALID_SORT_STATES3["MODIFIED_BY"] = "modifiedBy";
      PITCH_VALID_SORT_STATES3["SUBMITTED"] = "submitted";
      PITCH_VALID_SORT_STATES3["SUBMITTED_BY"] = "submittedBy";
      PITCH_VALID_SORT_STATES3["DEADLINE"] = "deadline";
    })(PITCH_VALID_SORT_STATES2 || (exports2.PITCH_VALID_SORT_STATES = PITCH_VALID_SORT_STATES2 = {}));
    var PITCH_STATUS6;
    (function(PITCH_STATUS7) {
      PITCH_STATUS7["DRAFT"] = "draft";
      PITCH_STATUS7["AWAITING_APPROVAL"] = "awaiting_approval";
      PITCH_STATUS7["REJECTED"] = "rejected";
      PITCH_STATUS7["CHANGES_REQUESTED"] = "changes_requested";
      PITCH_STATUS7["APPROVED"] = "approved";
    })(PITCH_STATUS6 || (exports2.PITCH_STATUS = PITCH_STATUS6 = {}));
    var MEDIA_TYPES3;
    (function(MEDIA_TYPES4) {
      MEDIA_TYPES4["VIDEO"] = "video";
      MEDIA_TYPES4["AUDIO_ONLY"] = "audio_only";
      MEDIA_TYPES4["WEB_TEXT"] = "web_text";
    })(MEDIA_TYPES3 || (exports2.MEDIA_TYPES = MEDIA_TYPES3 = {}));
    var RELATED_OBJECT_TYPES3;
    (function(RELATED_OBJECT_TYPES4) {
      RELATED_OBJECT_TYPES4["PITCH"] = "pitch";
      RELATED_OBJECT_TYPES4["STORY"] = "story";
    })(RELATED_OBJECT_TYPES3 || (exports2.RELATED_OBJECT_TYPES = RELATED_OBJECT_TYPES3 = {}));
    var PITCH_DECISION_TYPES3;
    (function(PITCH_DECISION_TYPES4) {
      PITCH_DECISION_TYPES4["APPROVE"] = "approve";
      PITCH_DECISION_TYPES4["REJECT"] = "reject";
      PITCH_DECISION_TYPES4["REQUEST_CHANGES"] = "request changes";
    })(PITCH_DECISION_TYPES3 || (exports2.PITCH_DECISION_TYPES = PITCH_DECISION_TYPES3 = {}));
    var VALID_PATCH_PITCH_PATHS3;
    (function(VALID_PATCH_PITCH_PATHS4) {
      VALID_PATCH_PITCH_PATHS4["SLUG"] = "/slug";
      VALID_PATCH_PITCH_PATHS4["DESCRIPTION"] = "/description";
      VALID_PATCH_PITCH_PATHS4["TAGS"] = "/tags";
      VALID_PATCH_PITCH_PATHS4["CHANNELS"] = "/channels";
      VALID_PATCH_PITCH_PATHS4["MEDIA_TYPES"] = "/mediaTypes";
      VALID_PATCH_PITCH_PATHS4["PROGRAM"] = "/program";
      VALID_PATCH_PITCH_PATHS4["APPROVER"] = "/approver";
      VALID_PATCH_PITCH_PATHS4["DEADLINE"] = "/deadline";
      VALID_PATCH_PITCH_PATHS4["STATUS"] = "/status";
      VALID_PATCH_PITCH_PATHS4["LINKS"] = "/links";
      VALID_PATCH_PITCH_PATHS4["ATTACHMENTS"] = "/attachments";
      VALID_PATCH_PITCH_PATHS4["DECISIONS"] = "/decisions";
    })(VALID_PATCH_PITCH_PATHS3 || (exports2.VALID_PATCH_PITCH_PATHS = VALID_PATCH_PITCH_PATHS3 = {}));
    var VALID_PATCH_PITCH_OPERATIONS3;
    (function(VALID_PATCH_PITCH_OPERATIONS4) {
      VALID_PATCH_PITCH_OPERATIONS4["REPLACE"] = "replace";
      VALID_PATCH_PITCH_OPERATIONS4["ADD"] = "add";
      VALID_PATCH_PITCH_OPERATIONS4["REMOVE"] = "remove";
    })(VALID_PATCH_PITCH_OPERATIONS3 || (exports2.VALID_PATCH_PITCH_OPERATIONS = VALID_PATCH_PITCH_OPERATIONS3 = {}));
  }
});

// libs/database-models/dist/models/Pitch.js
var require_Pitch = __commonJS({
  "libs/database-models/dist/models/Pitch.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.RelatedSchema = exports2.Pitch = void 0;
    var tslib_1 = require("tslib");
    var mongoose_1 = tslib_1.__importStar(require("mongoose"));
    var PitchEnums_1 = require_PitchEnums();
    var CommonTypes_1 = require_CommonTypes();
    var DecisionSchema = new mongoose_1.Schema({
      type: {
        type: String,
        enum: Object.values(PitchEnums_1.PITCH_DECISION_TYPES),
        required: true
      },
      explanation: {
        type: String
      },
      decisionBy: {
        type: String,
        required: true
      },
      createdAt: {
        type: Date,
        required: true,
        default: Date.now
      }
    });
    var RelatedSchema = new mongoose_1.Schema({
      type: {
        type: String,
        enum: Object.values(PitchEnums_1.RELATED_OBJECT_TYPES),
        required: true
      },
      relatedId: {
        type: String,
        required: true
      }
    });
    exports2.RelatedSchema = RelatedSchema;
    var PitchSchema = new mongoose_1.Schema({
      slug: {
        type: String,
        required: true
      },
      description: {
        type: String,
        required: true
      },
      program: {
        type: String,
        match: /^[A-Z0-9]+$/
      },
      channels: [
        {
          type: String,
          match: /^[A-Z0-9]+$/
        }
      ],
      tags: [
        {
          type: String
        }
      ],
      deadline: {
        type: Date
      },
      status: {
        type: String,
        enum: Object.values(PitchEnums_1.PITCH_STATUS),
        required: true,
        default: PitchEnums_1.PITCH_STATUS.DRAFT
      },
      mediaType: {
        type: String,
        enum: Object.values(PitchEnums_1.MEDIA_TYPES)
      },
      decisions: [DecisionSchema],
      approver: {
        type: String,
        required: true
      },
      links: [CommonTypes_1.LinkSchema],
      related: [RelatedSchema],
      attachments: [CommonTypes_1.AttachmentSchema],
      createdBy: {
        type: String,
        required: true
      },
      modifiedBy: {
        type: String
      },
      submitted: {
        type: Date
      },
      submittedBy: {
        type: String
      },
      storyId: {
        type: mongoose_1.default.Types.ObjectId,
        default: null
      }
    }, {
      timestamps: {
        createdAt: "createdAt",
        updatedAt: "modifiedAt"
      }
    });
    PitchSchema.index({ status: 1, createdAt: -1 }, { background: true });
    var Pitch3 = mongoose_1.default.model("Pitch", PitchSchema, "Pitches");
    exports2.Pitch = Pitch3;
  }
});

// libs/database-models/dist/enums/StoryEnums.js
var require_StoryEnums = __commonJS({
  "libs/database-models/dist/enums/StoryEnums.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.VALID_PATCH_STORY_PATHS = exports2.VALID_PATCH_STORY_OPERATIONS = exports2.STORY_VALID_SORT_STATES = exports2.STORY_STATUS = void 0;
    var STORY_STATUS4;
    (function(STORY_STATUS5) {
      STORY_STATUS5["DRAFT"] = "Draft";
      STORY_STATUS5["IN_PROGRESS"] = "In progress";
      STORY_STATUS5["ON_HOLD"] = "On Hold";
      STORY_STATUS5["CANCELED"] = "Canceled";
      STORY_STATUS5["COMPLETE"] = "Complete";
    })(STORY_STATUS4 || (exports2.STORY_STATUS = STORY_STATUS4 = {}));
    var STORY_VALID_SORT_STATES2;
    (function(STORY_VALID_SORT_STATES3) {
      STORY_VALID_SORT_STATES3["SLUG"] = "slug";
      STORY_VALID_SORT_STATES3["DESCRIPTION"] = "description";
      STORY_VALID_SORT_STATES3["STATUS"] = "status";
      STORY_VALID_SORT_STATES3["APPROVER"] = "approver";
      STORY_VALID_SORT_STATES3["CREATED_AT"] = "createdAt";
      STORY_VALID_SORT_STATES3["CREATED_BY"] = "createdBy";
      STORY_VALID_SORT_STATES3["MODIFIED_AT"] = "modifiedAt";
      STORY_VALID_SORT_STATES3["MODIFIED_BY"] = "modifiedBy";
      STORY_VALID_SORT_STATES3["COMPLETION_DATE"] = "completionDate";
    })(STORY_VALID_SORT_STATES2 || (exports2.STORY_VALID_SORT_STATES = STORY_VALID_SORT_STATES2 = {}));
    var VALID_PATCH_STORY_OPERATIONS2;
    (function(VALID_PATCH_STORY_OPERATIONS3) {
      VALID_PATCH_STORY_OPERATIONS3["REPLACE"] = "replace";
      VALID_PATCH_STORY_OPERATIONS3["ADD"] = "add";
      VALID_PATCH_STORY_OPERATIONS3["REMOVE"] = "remove";
    })(VALID_PATCH_STORY_OPERATIONS2 || (exports2.VALID_PATCH_STORY_OPERATIONS = VALID_PATCH_STORY_OPERATIONS2 = {}));
    var VALID_PATCH_STORY_PATHS2;
    (function(VALID_PATCH_STORY_PATHS3) {
      VALID_PATCH_STORY_PATHS3["SLUG"] = "/slug";
      VALID_PATCH_STORY_PATHS3["DESCRIPTION"] = "/description";
      VALID_PATCH_STORY_PATHS3["TAGS"] = "/tags";
      VALID_PATCH_STORY_PATHS3["APPROVER"] = "/approver";
      VALID_PATCH_STORY_PATHS3["STATUS"] = "/status";
      VALID_PATCH_STORY_PATHS3["LINKS"] = "/links";
      VALID_PATCH_STORY_PATHS3["ATTACHMENTS"] = "/attachments";
      VALID_PATCH_STORY_PATHS3["CREATOR"] = "/creator";
    })(VALID_PATCH_STORY_PATHS2 || (exports2.VALID_PATCH_STORY_PATHS = VALID_PATCH_STORY_PATHS2 = {}));
  }
});

// libs/database-models/dist/models/Story.js
var require_Story = __commonJS({
  "libs/database-models/dist/models/Story.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.Story = void 0;
    var tslib_1 = require("tslib");
    var mongoose_1 = tslib_1.__importStar(require("mongoose"));
    var StoryEnums_1 = require_StoryEnums();
    var CommonTypes_1 = require_CommonTypes();
    var Pitch_1 = require_Pitch();
    var StorySchema = new mongoose_1.Schema({
      slug: {
        type: String,
        required: true
      },
      description: {
        type: String,
        required: true
      },
      tags: [
        {
          type: String
        }
      ],
      status: {
        type: String,
        enum: Object.values(StoryEnums_1.STORY_STATUS),
        required: true,
        default: StoryEnums_1.STORY_STATUS.DRAFT
      },
      approver: {
        type: String,
        required: true
      },
      links: [CommonTypes_1.LinkSchema],
      attachments: [CommonTypes_1.AttachmentSchema],
      pitchId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "Pitch",
        default: null
      },
      related: [Pitch_1.RelatedSchema],
      createdBy: {
        type: String,
        required: true
      },
      modifiedBy: {
        type: String
      },
      completionDate: {
        type: Date
      }
    }, {
      timestamps: {
        createdAt: "createdAt",
        updatedAt: "modifiedAt"
      }
    });
    StorySchema.index({ status: 1, createdAt: -1 }, { background: true });
    StorySchema.index({ createdBy: 1, createdAt: -1 }, { background: true });
    StorySchema.index({ slug: 1 }, { background: true });
    StorySchema.virtual("pitch", {
      ref: "Pitch",
      localField: "pitchId",
      foreignField: "_id",
      justOne: true
    });
    StorySchema.set("toJSON", { virtuals: true });
    StorySchema.set("toObject", { virtuals: true });
    var Story4 = mongoose_1.default.model("Story", StorySchema, "Stories");
    exports2.Story = Story4;
  }
});

// libs/database-models/dist/enums/FolderEnums.js
var require_FolderEnums = __commonJS({
  "libs/database-models/dist/enums/FolderEnums.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.VALID_PATCH_FOLDER_OPERATIONS = exports2.VALID_PATCH_FOLDER_PATHS = exports2.FOLDER_TYPE = void 0;
    var FOLDER_TYPE5;
    (function(FOLDER_TYPE6) {
      FOLDER_TYPE6["FOLDER"] = "folder";
      FOLDER_TYPE6["NOTEBOOK"] = "notebook";
    })(FOLDER_TYPE5 || (exports2.FOLDER_TYPE = FOLDER_TYPE5 = {}));
    var VALID_PATCH_FOLDER_PATHS3;
    (function(VALID_PATCH_FOLDER_PATHS4) {
      VALID_PATCH_FOLDER_PATHS4["NAME"] = "/name";
      VALID_PATCH_FOLDER_PATHS4["PARENT_ID"] = "/parentId";
    })(VALID_PATCH_FOLDER_PATHS3 || (exports2.VALID_PATCH_FOLDER_PATHS = VALID_PATCH_FOLDER_PATHS3 = {}));
    var VALID_PATCH_FOLDER_OPERATIONS2;
    (function(VALID_PATCH_FOLDER_OPERATIONS3) {
      VALID_PATCH_FOLDER_OPERATIONS3["REPLACE"] = "replace";
    })(VALID_PATCH_FOLDER_OPERATIONS2 || (exports2.VALID_PATCH_FOLDER_OPERATIONS = VALID_PATCH_FOLDER_OPERATIONS2 = {}));
  }
});

// libs/database-models/dist/models/Folder.js
var require_Folder = __commonJS({
  "libs/database-models/dist/models/Folder.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.Folder = void 0;
    var tslib_1 = require("tslib");
    var mongoose_1 = tslib_1.__importStar(require("mongoose"));
    var FolderEnums_1 = require_FolderEnums();
    var FolderSchema = new mongoose_1.Schema({
      owner: {
        type: String,
        required: true
      },
      name: {
        type: String,
        required: true
      },
      type: {
        type: String,
        enum: Object.values(FolderEnums_1.FOLDER_TYPE),
        default: FolderEnums_1.FOLDER_TYPE.FOLDER
      },
      parentId: {
        type: mongoose_1.default.Types.ObjectId,
        default: null
      },
      originalParentId: {
        type: mongoose_1.default.Types.ObjectId,
        default: null
      },
      archived: {
        type: Boolean,
        default: false
      },
      archivedAt: {
        type: Date
      },
      createdBy: {
        type: String,
        required: true
      },
      modifiedBy: {
        type: String
      },
      depthLevel: {
        type: Number,
        default: 1
      }
    }, {
      timestamps: {
        createdAt: "createdAt",
        updatedAt: "modifiedAt"
      }
    });
    FolderSchema.index({ owner: 1, parentId: 1 }, { background: true });
    FolderSchema.index({ parentId: 1 }, { background: true });
    var Folder2 = mongoose_1.default.model("Folder", FolderSchema, "Folders");
    exports2.Folder = Folder2;
  }
});

// libs/database-models/dist/models/Page.js
var require_Page = __commonJS({
  "libs/database-models/dist/models/Page.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.Page = void 0;
    var tslib_1 = require("tslib");
    var mongoose_1 = tslib_1.__importStar(require("mongoose"));
    var CommonTypes_1 = require_CommonTypes();
    var SharedWithSchema = new mongoose_1.Schema({
      userId: {
        type: String,
        required: true
      },
      sharedAt: {
        type: Date,
        required: true,
        default: Date.now
      }
    });
    var PageSchema = new mongoose_1.Schema({
      name: {
        type: String,
        required: true
      },
      content: {
        type: String
      },
      owner: {
        type: String,
        required: true
      },
      tags: [
        {
          type: String
        }
      ],
      links: [CommonTypes_1.LinkSchema],
      attachments: [CommonTypes_1.AttachmentSchema],
      sharedWith: [SharedWithSchema],
      folderId: {
        type: mongoose_1.default.Types.ObjectId,
        default: null
      },
      originalFolderId: {
        type: mongoose_1.default.Types.ObjectId,
        default: null
      },
      archived: {
        type: Boolean,
        default: false
      },
      archivedAt: {
        type: Date
      },
      createdBy: {
        type: String,
        required: true
      },
      modifiedBy: {
        type: String
      }
    }, {
      timestamps: {
        createdAt: "createdAt",
        updatedAt: "modifiedAt"
      }
    });
    PageSchema.index({ owner: 1, folderId: 1 }, { background: true });
    PageSchema.index({ folderId: 1 }, { background: true });
    PageSchema.index({ "sharedWith.userId": 1 }, { background: true });
    var Page2 = mongoose_1.default.model("Page", PageSchema, "Pages");
    exports2.Page = Page2;
  }
});

// libs/database-models/dist/models/AuditTrail.js
var require_AuditTrail = __commonJS({
  "libs/database-models/dist/models/AuditTrail.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.AuditTrail = exports2.DEFAULT_AUDIT_CONFIG = exports2.AuditableEntityType = exports2.AuditOperation = void 0;
    var mongoose_1 = require("mongoose");
    var AuditOperation;
    (function(AuditOperation2) {
      AuditOperation2["CREATE"] = "create";
      AuditOperation2["UPDATE"] = "update";
      AuditOperation2["DELETE"] = "delete";
    })(AuditOperation || (exports2.AuditOperation = AuditOperation = {}));
    var AuditableEntityType;
    (function(AuditableEntityType2) {
      AuditableEntityType2["DESTINATION"] = "Destination";
      AuditableEntityType2["DISTRIBUTION_BUNDLE"] = "DistributionBundle";
      AuditableEntityType2["BROADCAST_BUNDLE"] = "BroadcastBundle";
      AuditableEntityType2["RUNDOWN_ITEM"] = "RundownItem";
      AuditableEntityType2["DISTRIBUTION_TEMPLATE"] = "DistributionTemplate";
      AuditableEntityType2["DOMAIN_EVENT"] = "DomainEvent";
      AuditableEntityType2["FOLDER"] = "Folder";
      AuditableEntityType2["MESSAGE"] = "Message";
      AuditableEntityType2["PAGE"] = "Page";
      AuditableEntityType2["PITCH"] = "Pitch";
      AuditableEntityType2["PROGRAM"] = "Program";
      AuditableEntityType2["STORY"] = "Story";
    })(AuditableEntityType || (exports2.AuditableEntityType = AuditableEntityType = {}));
    exports2.DEFAULT_AUDIT_CONFIG = {
      mergeThresholdSeconds: 30,
      mergeableProperties: ["description", "script", "content", "notes"]
    };
    var AuditDiffSchema = new mongoose_1.Schema({
      propertyName: { type: String, required: true },
      oldValue: { type: mongoose_1.Schema.Types.Mixed },
      newValue: { type: mongoose_1.Schema.Types.Mixed }
    }, { _id: false });
    var AuditTrailSchema = new mongoose_1.Schema({
      documentId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
        index: true
      },
      collectionName: {
        type: String,
        enum: Object.values(AuditableEntityType),
        required: true,
        index: true
      },
      timestamp: {
        type: Date,
        default: Date.now,
        required: true,
        index: true
      },
      user: {
        type: String,
        required: true,
        index: true
      },
      operation: {
        type: String,
        enum: Object.values(AuditOperation),
        required: true
      },
      diff: [AuditDiffSchema],
      lastMergedAt: Date,
      mergeableUntil: Date
    }, {
      timestamps: false
      // We manage timestamp manually
    });
    AuditTrailSchema.index({ documentId: 1, timestamp: -1 });
    AuditTrailSchema.index({ documentId: 1, user: 1, timestamp: -1 });
    AuditTrailSchema.index({ collectionName: 1, timestamp: -1 });
    AuditTrailSchema.index({ mergeableUntil: 1 });
    exports2.AuditTrail = (0, mongoose_1.model)("AuditTrail", AuditTrailSchema, "AuditTrails");
  }
});

// libs/database-models/dist/enums/CommentEnums.js
var require_CommentEnums = __commonJS({
  "libs/database-models/dist/enums/CommentEnums.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.VALID_PATCH_COMMENT_OPERATIONS = exports2.VALID_PATCH_COMMENT_PATHS = exports2.COMMENT_ENTITY_TYPE = void 0;
    var COMMENT_ENTITY_TYPE4;
    (function(COMMENT_ENTITY_TYPE5) {
      COMMENT_ENTITY_TYPE5["STORY"] = "Story";
      COMMENT_ENTITY_TYPE5["PITCH"] = "Pitch";
      COMMENT_ENTITY_TYPE5["DISTRIBUTION_BUNDLE"] = "DistributionBundle";
      COMMENT_ENTITY_TYPE5["BROADCAST_BUNDLE"] = "BroadcastBundle";
    })(COMMENT_ENTITY_TYPE4 || (exports2.COMMENT_ENTITY_TYPE = COMMENT_ENTITY_TYPE4 = {}));
    var VALID_PATCH_COMMENT_PATHS;
    (function(VALID_PATCH_COMMENT_PATHS2) {
      VALID_PATCH_COMMENT_PATHS2["CONTENT"] = "/content";
      VALID_PATCH_COMMENT_PATHS2["ATTACHMENTS"] = "/attachments";
    })(VALID_PATCH_COMMENT_PATHS || (exports2.VALID_PATCH_COMMENT_PATHS = VALID_PATCH_COMMENT_PATHS = {}));
    var VALID_PATCH_COMMENT_OPERATIONS;
    (function(VALID_PATCH_COMMENT_OPERATIONS2) {
      VALID_PATCH_COMMENT_OPERATIONS2["REPLACE"] = "replace";
      VALID_PATCH_COMMENT_OPERATIONS2["ADD"] = "add";
      VALID_PATCH_COMMENT_OPERATIONS2["REMOVE"] = "remove";
    })(VALID_PATCH_COMMENT_OPERATIONS || (exports2.VALID_PATCH_COMMENT_OPERATIONS = VALID_PATCH_COMMENT_OPERATIONS = {}));
  }
});

// libs/database-models/dist/models/Comment.js
var require_Comment = __commonJS({
  "libs/database-models/dist/models/Comment.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.Comment = void 0;
    var tslib_1 = require("tslib");
    var mongoose_1 = tslib_1.__importStar(require("mongoose"));
    var CommentEnums_1 = require_CommentEnums();
    var CommentAttachmentSchema = new mongoose_1.Schema({
      name: {
        type: String,
        required: true
      },
      fileId: {
        type: String,
        required: true
      },
      assetId: {
        type: String
      },
      clipId: {
        type: String
      },
      contentType: {
        type: String
      },
      size: {
        type: Number
      }
    });
    var CommentSchema = new mongoose_1.Schema({
      entityType: {
        type: String,
        enum: Object.values(CommentEnums_1.COMMENT_ENTITY_TYPE),
        required: true,
        index: true
      },
      entityId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        required: true,
        index: true
      },
      parentCommentId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "Comment",
        default: null,
        index: true
      },
      content: {
        type: String,
        required: true
      },
      mentions: {
        type: [String],
        default: [],
        index: true
      },
      attachments: [CommentAttachmentSchema],
      createdBy: {
        type: String,
        required: true,
        index: true
      },
      modifiedBy: {
        type: String
      }
    }, {
      timestamps: {
        createdAt: "createdAt",
        updatedAt: "modifiedAt"
      }
    });
    CommentSchema.index({ entityType: 1, entityId: 1, createdAt: -1 });
    CommentSchema.index({ parentCommentId: 1, createdAt: 1 });
    CommentSchema.index({ createdBy: 1, createdAt: -1 });
    CommentSchema.index({ content: "text" });
    CommentSchema.virtual("parentComment", {
      ref: "Comment",
      localField: "parentCommentId",
      foreignField: "_id",
      justOne: true
    });
    CommentSchema.set("toJSON", { virtuals: true });
    CommentSchema.set("toObject", { virtuals: true });
    var Comment = mongoose_1.default.model("Comment", CommentSchema, "Comments");
    exports2.Comment = Comment;
  }
});

// libs/database-models/dist/interfaces/IBasePlatformMetadata.js
var require_IBasePlatformMetadata = __commonJS({
  "libs/database-models/dist/interfaces/IBasePlatformMetadata.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// libs/database-models/dist/interfaces/IAuditableEntity.js
var require_IAuditableEntity = __commonJS({
  "libs/database-models/dist/interfaces/IAuditableEntity.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// libs/database-models/dist/types/PermissionConditions.js
var require_PermissionConditions = __commonJS({
  "libs/database-models/dist/types/PermissionConditions.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// libs/database-models/dist/index.js
var require_dist3 = __commonJS({
  "libs/database-models/dist/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_User(), exports2);
    tslib_1.__exportStar(require_Role(), exports2);
    tslib_1.__exportStar(require_Permission(), exports2);
    tslib_1.__exportStar(require_Team(), exports2);
    tslib_1.__exportStar(require_Destination(), exports2);
    tslib_1.__exportStar(require_Program(), exports2);
    tslib_1.__exportStar(require_Message(), exports2);
    tslib_1.__exportStar(require_DistributionTemplate(), exports2);
    tslib_1.__exportStar(require_DistributionBundle(), exports2);
    tslib_1.__exportStar(require_BroadcastBundle(), exports2);
    tslib_1.__exportStar(require_RundownItem(), exports2);
    tslib_1.__exportStar(require_DomainEvent(), exports2);
    tslib_1.__exportStar(require_ResumeToken(), exports2);
    tslib_1.__exportStar(require_MediaAsset(), exports2);
    tslib_1.__exportStar(require_FacebookPlatformMetadata(), exports2);
    tslib_1.__exportStar(require_YoutubePlatformMetadata(), exports2);
    tslib_1.__exportStar(require_Pitch(), exports2);
    tslib_1.__exportStar(require_Story(), exports2);
    tslib_1.__exportStar(require_Folder(), exports2);
    tslib_1.__exportStar(require_Page(), exports2);
    tslib_1.__exportStar(require_AuditTrail(), exports2);
    tslib_1.__exportStar(require_Comment(), exports2);
    tslib_1.__exportStar(require_RoleEnums(), exports2);
    tslib_1.__exportStar(require_DestinationEnums(), exports2);
    tslib_1.__exportStar(require_ProgramEnums(), exports2);
    tslib_1.__exportStar(require_MessageEnums(), exports2);
    tslib_1.__exportStar(require_DistributionTemplateEnums(), exports2);
    tslib_1.__exportStar(require_DistributionBundleEnums(), exports2);
    tslib_1.__exportStar(require_BroadcastBundleEnums(), exports2);
    tslib_1.__exportStar(require_RundownItemEnums(), exports2);
    tslib_1.__exportStar(require_PitchEnums(), exports2);
    tslib_1.__exportStar(require_StoryEnums(), exports2);
    tslib_1.__exportStar(require_FolderEnums(), exports2);
    tslib_1.__exportStar(require_CommentEnums(), exports2);
    tslib_1.__exportStar(require_IBasePlatformMetadata(), exports2);
    tslib_1.__exportStar(require_IAuditableEntity(), exports2);
    tslib_1.__exportStar(require_CommonTypes(), exports2);
    tslib_1.__exportStar(require_PermissionConditions(), exports2);
  }
});

// libs/auth/dist/authorization/DatabaseAbilityFactory.js
var require_DatabaseAbilityFactory = __commonJS({
  "libs/auth/dist/authorization/DatabaseAbilityFactory.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.DatabaseAbilityFactory = void 0;
    var ability_1 = require("@casl/ability");
    var logger_1 = require_dist2();
    var database_models_1 = require_dist3();
    var DatabaseAbilityFactory = class {
      /**
       * Create CASL ability from user context by querying database permissions
       * Supports multiple roles - permissions from all roles are combined
       */
      static async createAbilityFor(user) {
        const builder = new ability_1.AbilityBuilder(ability_1.createMongoAbility);
        const { can } = builder;
        if (user.roleNames.length === 0) {
          logger_1.logger.warn(`No roles found for user: ${user.id}`);
          return builder.build();
        }
        const roles = await database_models_1.Role.find({ name: { $in: user.roleNames } }).populate("permissions").lean();
        if (roles.length === 0) {
          logger_1.logger.warn(`No roles found in database for: ${user.roleNames.join(", ")}`);
          return builder.build();
        }
        const hasAdminRole = roles.some((role) => role.name === "admin");
        if (hasAdminRole) {
          can("manage", "all");
          return builder.build();
        }
        const allPermissions = [];
        for (const role of roles) {
          const permissions = role.permissions;
          if (permissions) {
            allPermissions.push(...permissions);
          }
        }
        for (const permission of allPermissions) {
          try {
            const resolvedConditions = this.resolveConditions(permission.conditions, user);
            const caslAction = this.mapActionToCasl(permission.action);
            if (resolvedConditions) {
              can(caslAction, permission.resource, resolvedConditions);
            } else {
              can(caslAction, permission.resource);
            }
          } catch (error) {
            logger_1.logger.error(`Failed to process permission: ${permission.name}`, error);
          }
        }
        return builder.build();
      }
      /**
       * Resolve condition placeholders with actual user values
       * Replaces $user.id, $user.teamIds, etc. with actual runtime values
       */
      static resolveConditions(conditions, user) {
        if (!conditions) {
          return void 0;
        }
        return this.recursiveResolve(conditions, user);
      }
      /**
       * Recursively resolve placeholders in conditions object
       */
      static recursiveResolve(obj, user) {
        if (typeof obj === "string") {
          if (obj === "$user.id") {
            return user.id;
          }
          if (obj === "$user.teamIds") {
            return user.teamIds || [];
          }
          return obj;
        }
        if (Array.isArray(obj)) {
          return obj.map((item) => this.recursiveResolve(item, user));
        }
        if (typeof obj === "object" && obj !== null) {
          const resolved = {};
          for (const [key, value] of Object.entries(obj)) {
            resolved[key] = this.recursiveResolve(value, user);
          }
          return resolved;
        }
        return obj;
      }
      /**
       * Map database action names to CASL action names
       * Handles both standard CRUD actions and custom actions
       */
      static mapActionToCasl(action) {
        const actionMap = {
          modify: "update"
          // Add more mappings as needed
        };
        return actionMap[action] || action;
      }
      /**
       * Get all permission rules for a user (useful for debugging/frontend)
       * Supports multiple roles - returns combined permissions from all roles
       */
      static async getUserPermissions(user) {
        if (user.roleNames.length === 0) {
          return [];
        }
        const roles = await database_models_1.Role.find({ name: { $in: user.roleNames } }).populate("permissions").lean();
        if (roles.length === 0) {
          return [];
        }
        const permissionMap = /* @__PURE__ */ new Map();
        for (const role of roles) {
          const permissions = role.permissions;
          if (permissions) {
            for (const permission of permissions) {
              permissionMap.set(permission.name, permission);
            }
          }
        }
        return Array.from(permissionMap.values());
      }
      /**
       * Get role information for a user
       */
      static async getUserRole(roleName) {
        const role = await database_models_1.Role.findOne({ name: roleName }).populate("permissions").lean();
        return role || void 0;
      }
      /**
       * Get all roles for a user with populated permissions
       */
      static async getUserRoles(roleNames) {
        if (roleNames.length === 0) {
          return [];
        }
        const roles = await database_models_1.Role.find({ name: { $in: roleNames } }).populate("permissions").lean();
        return roles || [];
      }
    };
    exports2.DatabaseAbilityFactory = DatabaseAbilityFactory;
  }
});

// libs/auth/dist/middleware/authorization/attachDatabaseUser.js
var require_attachDatabaseUser = __commonJS({
  "libs/auth/dist/middleware/authorization/attachDatabaseUser.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.attachDatabaseUser = attachDatabaseUser12;
    exports2.attachDatabaseUserOptional = attachDatabaseUserOptional;
    var http_errors_1 = require_dist();
    var database_models_1 = require_dist3();
    var logger_1 = require_dist2();
    var DatabaseAbilityFactory_1 = require_DatabaseAbilityFactory();
    function getRoleNames(user) {
      if (user.roles && user.roles.length > 0) {
        return user.roles.map((role) => role.name);
      }
      return [];
    }
    function attachDatabaseUser12() {
      return async function(req, _res, next) {
        const authReq = req;
        if (!authReq.token) {
          return next(new http_errors_1.UnauthorizedError("Authentication required"));
        }
        try {
          const amppId = authReq.token.sub || authReq.token.client_id;
          if (!amppId) {
            logger_1.logger.error("No amppId found in token (neither sub nor client_id)");
            return next(new http_errors_1.UnauthorizedError("Invalid token: missing user identifier"));
          }
          const user = await database_models_1.User.findOne({ amppId }).populate("roles").populate("teams").lean();
          if (!user) {
            logger_1.logger.warn(`User not found for amppId: ${amppId}`);
            return next(new http_errors_1.UnauthorizedError("User not found. Please contact administrator."));
          }
          const roleNames = getRoleNames(user);
          if (roleNames.length === 0) {
            logger_1.logger.error(`User found but no roles populated for amppId: ${amppId}`);
            return next(new http_errors_1.UnauthorizedError("User configuration error: role not found"));
          }
          const ability = await DatabaseAbilityFactory_1.DatabaseAbilityFactory.createAbilityFor({
            id: amppId,
            roleNames,
            teamIds: user.teamIds?.map((id) => id.toString()) || []
          });
          authReq.user = user;
          authReq.ability = ability;
          next();
        } catch (error) {
          logger_1.logger.error("Error in attachDatabaseUser middleware:", error);
          next(error);
        }
      };
    }
    function attachDatabaseUserOptional() {
      return async function(req, _res, next) {
        const authReq = req;
        if (!authReq.token) {
          return next();
        }
        try {
          const amppId = authReq.token.sub || authReq.token.client_id;
          if (!amppId) {
            return next();
          }
          const user = await database_models_1.User.findOne({ amppId }).populate("roles").populate("teams").lean();
          if (user) {
            const roleNames = getRoleNames(user);
            if (roleNames.length > 0) {
              const ability = await DatabaseAbilityFactory_1.DatabaseAbilityFactory.createAbilityFor({
                id: amppId,
                roleNames,
                teamIds: user.teamIds?.map((id) => id.toString()) || []
              });
              authReq.user = user;
              authReq.ability = ability;
            }
          }
        } catch (error) {
          logger_1.logger.error("Error in attachDatabaseUserOptional middleware:", error);
        }
        next();
      };
    }
  }
});

// libs/auth/dist/middleware/authorization/index.js
var require_authorization = __commonJS({
  "libs/auth/dist/middleware/authorization/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_requireAbility(), exports2);
    tslib_1.__exportStar(require_attachDatabaseUser(), exports2);
  }
});

// libs/auth/dist/middleware/index.js
var require_middleware = __commonJS({
  "libs/auth/dist/middleware/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_jwt_middleware(), exports2);
    tslib_1.__exportStar(require_jwt_types(), exports2);
    tslib_1.__exportStar(require_jwt_config(), exports2);
    tslib_1.__exportStar(require_authorization(), exports2);
  }
});

// libs/auth/dist/utils/TokenUtils.js
var require_TokenUtils = __commonJS({
  "libs/auth/dist/utils/TokenUtils.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.getUserIdFromToken = getUserIdFromToken7;
    function getUserIdFromToken7(req) {
      const userId = req.token?.sub || req.token?.client_id;
      if (!userId) {
        throw new Error("User ID not found in token");
      }
      return userId;
    }
  }
});

// libs/auth/dist/utils/index.js
var require_utils = __commonJS({
  "libs/auth/dist/utils/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_TokenUtils(), exports2);
  }
});

// libs/auth/dist/authorization/ability.types.js
var require_ability_types = __commonJS({
  "libs/auth/dist/authorization/ability.types.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// libs/auth/dist/services/UserPermissionsService.js
var require_UserPermissionsService = __commonJS({
  "libs/auth/dist/services/UserPermissionsService.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.UserPermissionsService = void 0;
    var DatabaseAbilityFactory_1 = require_DatabaseAbilityFactory();
    function getRoleNames(user) {
      if (user.roles && user.roles.length > 0) {
        return user.roles.map((role) => role.name);
      }
      return [];
    }
    function getPermissionNames(roles) {
      const permissionSet = /* @__PURE__ */ new Set();
      for (const role of roles) {
        const permissions = role.permissions;
        if (permissions) {
          for (const permission of permissions) {
            permissionSet.add(permission.name);
          }
        }
      }
      return Array.from(permissionSet).sort();
    }
    var UserPermissionsService2 = class {
      /**
       * Build permissions response DTO for authenticated user
       */
      static async getUserPermissions(user) {
        const roleNames = getRoleNames(user);
        const roles = await DatabaseAbilityFactory_1.DatabaseAbilityFactory.getUserRoles(roleNames);
        const permissionNames = getPermissionNames(roles);
        const teams = (user.teams || []).map((team) => ({
          teamId: team._id?.toString() || "",
          teamName: team.name,
          roles: roleNames,
          // Global roles apply to team
          permissions: permissionNames
          // Permissions from global roles
        }));
        return {
          globalRoles: roleNames,
          permissions: permissionNames,
          teams
        };
      }
    };
    exports2.UserPermissionsService = UserPermissionsService2;
  }
});

// libs/auth/dist/services/index.js
var require_services = __commonJS({
  "libs/auth/dist/services/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_UserPermissionsService(), exports2);
  }
});

// libs/auth/dist/index.js
var require_dist4 = __commonJS({
  "libs/auth/dist/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_middleware(), exports2);
    tslib_1.__exportStar(require_utils(), exports2);
    tslib_1.__exportStar(require_ability_types(), exports2);
    tslib_1.__exportStar(require_DatabaseAbilityFactory(), exports2);
    tslib_1.__exportStar(require_services(), exports2);
  }
});

// libs/audit/dist/services/AuditTrailService.js
var require_AuditTrailService = __commonJS({
  "libs/audit/dist/services/AuditTrailService.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.auditTrailService = exports2.AuditTrailService = void 0;
    var mongoose_1 = require("mongoose");
    var deep_object_diff_1 = require("deep-object-diff");
    var database_models_1 = require_dist3();
    var AuditTrailService = class {
      config;
      constructor(config2 = {}) {
        this.config = { ...database_models_1.DEFAULT_AUDIT_CONFIG, ...config2 };
      }
      /**
       * Record a CREATE operation
       */
      async recordCreate(documentId, entityType, userId, newData, session) {
        const auditEntry = new database_models_1.AuditTrail({
          documentId,
          collectionName: entityType,
          timestamp: /* @__PURE__ */ new Date(),
          user: userId,
          operation: database_models_1.AuditOperation.CREATE,
          diff: this.createDiffForNewEntity(newData)
        });
        return await auditEntry.save({ session });
      }
      /**
       * Record an UPDATE operation with smart merging for long strings
       */
      async recordUpdate(documentId, entityType, userId, oldData, newData, session) {
        const changes = this.calculateDiff(oldData, newData);
        if (changes.length === 0) {
          return null;
        }
        const shouldMerge = await this.shouldMergeWithLastAudit(documentId, userId, changes);
        if (shouldMerge) {
          return await this.mergeWithLastAudit(documentId, userId, changes, session);
        } else {
          const auditEntry = new database_models_1.AuditTrail({
            documentId,
            collectionName: entityType,
            timestamp: /* @__PURE__ */ new Date(),
            user: userId,
            operation: database_models_1.AuditOperation.UPDATE,
            diff: changes
          });
          if (this.containsMergeableProperties(changes)) {
            auditEntry.mergeableUntil = new Date(Date.now() + this.config.mergeThresholdSeconds * 1e3);
          }
          return await auditEntry.save({ session });
        }
      }
      /**
       * Record a DELETE operation
       */
      async recordDelete(documentId, entityType, userId, session) {
        const auditEntry = new database_models_1.AuditTrail({
          documentId,
          collectionName: entityType,
          timestamp: /* @__PURE__ */ new Date(),
          user: userId,
          operation: database_models_1.AuditOperation.DELETE
          // No diff for delete operations
        });
        return await auditEntry.save({ session });
      }
      /**
       * Get audit history for a document
       */
      async getAuditHistory(documentId, limit = 100, skip = 0) {
        return await database_models_1.AuditTrail.find({ documentId }).sort({ timestamp: -1 }).limit(limit).skip(skip).exec();
      }
      /**
       * Get a specific audit record by its ID
       */
      async getAuditRecordById(auditId) {
        const id = typeof auditId === "string" ? new mongoose_1.Types.ObjectId(auditId) : auditId;
        return await database_models_1.AuditTrail.findById(id).exec();
      }
      /**
       * Get a specific version of a document by reconstructing from audit trail
       */
      async getDocumentAtVersion(documentId, versionId) {
        const audits = await database_models_1.AuditTrail.find({
          documentId,
          _id: { $lte: versionId }
        }).sort({ timestamp: 1 }).exec();
        if (audits.length === 0) {
          return null;
        }
        let document = {};
        for (const audit of audits) {
          if (audit.operation === database_models_1.AuditOperation.CREATE) {
            document = this.reconstructFromCreate(audit.diff || []);
          } else if (audit.operation === database_models_1.AuditOperation.UPDATE && audit.diff) {
            document = this.applyDiff(document, audit.diff);
          } else if (audit.operation === database_models_1.AuditOperation.DELETE) {
            return null;
          }
        }
        return document;
      }
      /**
       * Revert a document to a specific version
       */
      async revertToVersion(documentId, versionId, entityType, userId, currentData, session) {
        const targetVersion = await this.getDocumentAtVersion(documentId, versionId);
        if (!targetVersion) {
          throw new Error("Cannot revert to this version");
        }
        await this.recordUpdate(documentId, entityType, userId, currentData, targetVersion, session);
        return targetVersion;
      }
      // Private helper methods
      createDiffForNewEntity(data) {
        const diff = [];
        for (const [key, value] of Object.entries(data)) {
          if (key !== "_id" && key !== "__v" && value !== void 0 && value !== null) {
            diff.push({
              propertyName: key,
              newValue: value
            });
          }
        }
        return diff;
      }
      calculateDiff(oldData, newData) {
        const changes = (0, deep_object_diff_1.diff)(oldData, newData);
        const auditDiff = [];
        for (const [key] of Object.entries(changes)) {
          if (key !== "_id" && key !== "__v" && key !== "updatedAt" && key !== "createdAt") {
            const oldValue = oldData[key];
            const newValue = newData[key];
            auditDiff.push({
              propertyName: key,
              oldValue,
              newValue
            });
          }
        }
        return auditDiff;
      }
      async shouldMergeWithLastAudit(documentId, userId, changes) {
        if (!this.containsOnlyMergeableProperties(changes)) {
          return false;
        }
        const lastAudit = await database_models_1.AuditTrail.findOne({
          documentId,
          user: userId,
          operation: database_models_1.AuditOperation.UPDATE,
          mergeableUntil: { $gte: /* @__PURE__ */ new Date() }
        }).sort({ timestamp: -1 }).exec();
        if (!lastAudit || !lastAudit.diff) {
          return false;
        }
        const lastProperties = new Set(lastAudit.diff.map((d) => d.propertyName));
        const currentProperties = new Set(changes.map((d) => d.propertyName));
        return Array.from(currentProperties).every((prop) => lastProperties.has(prop));
      }
      async mergeWithLastAudit(documentId, userId, changes, session) {
        const lastAudit = await database_models_1.AuditTrail.findOne({
          documentId,
          user: userId,
          operation: database_models_1.AuditOperation.UPDATE,
          mergeableUntil: { $gte: /* @__PURE__ */ new Date() }
        }).sort({ timestamp: -1 }).session(session || null).exec();
        if (!lastAudit || !lastAudit._id) {
          throw new Error("Last audit not found for merging");
        }
        const mergedDiff = lastAudit.diff?.map((oldDiff) => {
          const newChange = changes.find((c) => c.propertyName === oldDiff.propertyName);
          if (newChange) {
            return {
              propertyName: oldDiff.propertyName,
              oldValue: oldDiff.oldValue,
              // Keep original old value
              newValue: newChange.newValue
              // Update with new value
            };
          }
          return oldDiff;
        }) || [];
        lastAudit.diff = mergedDiff;
        lastAudit.timestamp = /* @__PURE__ */ new Date();
        lastAudit.lastMergedAt = /* @__PURE__ */ new Date();
        lastAudit.mergeableUntil = new Date(Date.now() + this.config.mergeThresholdSeconds * 1e3);
        return await lastAudit.save({ session });
      }
      containsMergeableProperties(changes) {
        return changes.some((change) => this.config.mergeableProperties.includes(change.propertyName));
      }
      containsOnlyMergeableProperties(changes) {
        return changes.every((change) => this.config.mergeableProperties.includes(change.propertyName));
      }
      reconstructFromCreate(diff) {
        const document = {};
        for (const change of diff) {
          document[change.propertyName] = change.newValue;
        }
        return document;
      }
      applyDiff(document, diff) {
        const updated = { ...document };
        for (const change of diff) {
          if (change.newValue === void 0) {
            delete updated[change.propertyName];
          } else {
            updated[change.propertyName] = change.newValue;
          }
        }
        return updated;
      }
    };
    exports2.AuditTrailService = AuditTrailService;
    exports2.auditTrailService = new AuditTrailService();
  }
});

// libs/audit/dist/services/AuditableService.js
var require_AuditableService = __commonJS({
  "libs/audit/dist/services/AuditableService.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.AuditableService = void 0;
    var AuditableService7 = class {
      repository;
      constructor(repository) {
        this.repository = repository;
      }
      async getAuditHistory(documentId, limit, skip) {
        return await this.repository.getAuditHistory(documentId, limit, skip);
      }
      async getAuditRecordById(auditId) {
        return await this.repository.getAuditRecordById(auditId);
      }
      async revertToVersion(documentId, versionId, userId) {
        return await this.repository.revertToVersion(documentId, versionId, userId);
      }
    };
    exports2.AuditableService = AuditableService7;
  }
});

// libs/audit/dist/repositories/AuditableRepository.js
var require_AuditableRepository = __commonJS({
  "libs/audit/dist/repositories/AuditableRepository.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.AuditableRepository = void 0;
    var tslib_1 = require("tslib");
    var mongoose_1 = require("mongoose");
    var mongoose_2 = tslib_1.__importDefault(require("mongoose"));
    var AuditTrailService_1 = require_AuditTrailService();
    var AuditableRepository11 = class {
      model;
      auditTrailService;
      constructor(model) {
        this.model = model;
        this.auditTrailService = AuditTrailService_1.auditTrailService;
      }
      /**
       * Create a new document with audit trail
       */
      async create(data, userId, session) {
        if (session) {
          return await this.performCreate(data, userId, session);
        } else {
          const newSession = await mongoose_2.default.startSession();
          try {
            const result = await newSession.withTransaction(async () => {
              return await this.performCreate(data, userId, newSession);
            });
            return result;
          } finally {
            await newSession.endSession();
          }
        }
      }
      async performCreate(data, userId, session) {
        const auditedData = {
          ...data,
          createdBy: userId,
          modifiedBy: userId
        };
        const [newDocument] = await this.model.create([auditedData], { session });
        await this.auditTrailService.recordCreate(newDocument._id, this.model.modelName, userId, newDocument.toObject(), session);
        return newDocument;
      }
      /**
       * Update a document with audit trail using specific DTO type
       */
      async update(id, updates, userId, session) {
        if (session) {
          return await this.performUpdate(id, updates, userId, session);
        } else {
          const newSession = await mongoose_2.default.startSession();
          try {
            const result = await newSession.withTransaction(async () => {
              return await this.performUpdate(id, updates, userId, newSession);
            });
            return result;
          } finally {
            await newSession.endSession();
          }
        }
      }
      async performUpdate(id, updates, userId, session) {
        const original = await this.model.findById(id).session(session);
        if (!original) {
          return null;
        }
        const originalData = original.toObject({ transform: false });
        const auditedUpdates = {
          ...updates,
          modifiedBy: userId
        };
        Object.assign(original, auditedUpdates);
        await original.save({ session });
        await this.auditTrailService.recordUpdate(original._id, this.model.modelName, userId, originalData, original.toObject(), session);
        return original;
      }
      /**
       * Partially update a document with audit trail using specific DTO type
       */
      async patch(id, patches, userId, session) {
        if (session) {
          return await this.performPatch(id, patches, userId, session);
        } else {
          const newSession = await mongoose_2.default.startSession();
          try {
            const result = await newSession.withTransaction(async () => {
              return await this.performPatch(id, patches, userId, newSession);
            });
            return result;
          } finally {
            await newSession.endSession();
          }
        }
      }
      async performPatch(id, patches, userId, session) {
        const original = await this.model.findById(id).session(session);
        if (!original) {
          return null;
        }
        const originalData = original.toObject();
        const auditedPatches = {
          ...patches,
          modifiedBy: userId
        };
        const updated = await this.model.findByIdAndUpdate(id, { $set: auditedPatches }, { new: true, session, runValidators: true });
        if (!updated) {
          return null;
        }
        await this.auditTrailService.recordUpdate(updated._id, this.model.modelName, userId, originalData, updated.toObject(), session);
        return updated;
      }
      /**
       * Delete a document with audit trail
       */
      async delete(id, userId) {
        const session = await this.model.db.startSession();
        session.startTransaction();
        try {
          const exists = await this.model.findById(id).session(session);
          if (!exists) {
            await session.abortTransaction();
            return false;
          }
          await this.model.findByIdAndDelete(id).session(session);
          await this.auditTrailService.recordDelete(exists._id, this.model.modelName, userId, session);
          await session.commitTransaction();
          return true;
        } catch (error) {
          await session.abortTransaction();
          throw error;
        } finally {
          session.endSession();
        }
      }
      /**
       * Get audit history for a document
       */
      async getAuditHistory(documentId, limit = 100, skip = 0) {
        const objectId = typeof documentId === "string" ? new mongoose_1.Types.ObjectId(documentId) : documentId;
        return await this.auditTrailService.getAuditHistory(objectId, limit, skip);
      }
      /**
       * Get a specific audit record by its ID
       */
      async getAuditRecordById(auditId) {
        return await this.auditTrailService.getAuditRecordById(auditId);
      }
      /**
       * Revert a document to a previous version
       */
      async revertToVersion(documentId, versionId, userId) {
        const session = await this.model.db.startSession();
        session.startTransaction();
        try {
          const docId = typeof documentId === "string" ? new mongoose_1.Types.ObjectId(documentId) : documentId;
          const verId = typeof versionId === "string" ? new mongoose_1.Types.ObjectId(versionId) : versionId;
          const current = await this.model.findById(docId).session(session);
          if (!current) {
            await session.abortTransaction();
            return null;
          }
          const targetVersion = await this.auditTrailService.getDocumentAtVersion(docId, verId);
          if (!targetVersion) {
            await session.abortTransaction();
            throw new Error("Target version not found");
          }
          Object.assign(current, targetVersion);
          await current.save({ session });
          await this.auditTrailService.recordUpdate(docId, this.model.modelName, userId, current.toObject({ transform: false }), targetVersion, session);
          await session.commitTransaction();
          return current;
        } catch (error) {
          await session.abortTransaction();
          throw error;
        } finally {
          session.endSession();
        }
      }
    };
    exports2.AuditableRepository = AuditableRepository11;
  }
});

// libs/audit/dist/controllers/AuditableController.js
var require_AuditableController = __commonJS({
  "libs/audit/dist/controllers/AuditableController.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.AuditableController = void 0;
    var http_errors_1 = require_dist();
    var AuditableController7 = class {
      service;
      constructor(service) {
        this.service = service;
      }
      /**
       * Get audit history for a document
       * GET /:id/audit-history?limit=10&skip=0
       */
      getAuditHistory = async (req, res, next) => {
        try {
          const { id } = req.params;
          const limit = req.query.limit ? parseInt(req.query.limit, 10) : 50;
          const skip = req.query.skip ? parseInt(req.query.skip, 10) : 0;
          if (!id) {
            next(new http_errors_1.BadRequestError("Document ID is required"));
            return;
          }
          const auditHistory = await this.service.getAuditHistory(id, limit, skip);
          res.status(http_errors_1.HttpStatusCode.OK).send({
            success: true,
            data: auditHistory
          });
        } catch (error) {
          next(new http_errors_1.InternalServerError("Error retrieving audit history", error instanceof Error ? error.message : "Unknown error"));
          return;
        }
      };
      /**
       * Get document at a specific version
       * GET /:id/audit-history/:versionId
       */
      getDocumentAtVersion = async (req, res, next) => {
        try {
          const { versionId } = req.params;
          if (!versionId) {
            next(new http_errors_1.BadRequestError("Version ID is required"));
            return;
          }
          const version = await this.service.getAuditRecordById(versionId);
          if (!version) {
            next(new http_errors_1.NotFoundError("Version not found"));
            return;
          }
          res.status(http_errors_1.HttpStatusCode.OK).send({
            success: true,
            data: version
          });
        } catch (error) {
          next(new http_errors_1.InternalServerError("Error retrieving document version", error instanceof Error ? error.message : "Unknown error"));
          return;
        }
      };
      /**
       * Revert document to a specific version
       * POST /:id/revert/:versionId
       */
      revertToVersion = async (req, res, next) => {
        try {
          const { id, versionId } = req.params;
          const userId = req.token.sub;
          if (!id || !versionId) {
            next(new http_errors_1.BadRequestError("Document ID and version ID are required"));
            return;
          }
          const revertedDocument = await this.service.revertToVersion(id, versionId, userId);
          if (!revertedDocument) {
            next(new http_errors_1.NotFoundError("Document or version not found"));
            return;
          }
          res.status(http_errors_1.HttpStatusCode.OK).send({
            success: true,
            data: revertedDocument
          });
        } catch (error) {
          next(new http_errors_1.InternalServerError("Error reverting document", error instanceof Error ? error.message : "Unknown error"));
          return;
        }
      };
    };
    exports2.AuditableController = AuditableController7;
  }
});

// libs/audit/dist/swagger/auditEndpoints.js
var require_auditEndpoints = __commonJS({
  "libs/audit/dist/swagger/auditEndpoints.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.auditTrailSchema = exports2.getAuditEndpointPaths = void 0;
    var getAuditEndpointPaths2 = (serviceName, entityPath, tag) => ({
      [`/api/v1/${serviceName}/${entityPath}/{id}/audit-history`]: {
        get: {
          summary: `Get audit history for ${tag.toLowerCase()}`,
          description: `Retrieves the audit trail showing all changes made to a ${tag.toLowerCase()}`,
          operationId: `get${tag}AuditHistory`,
          tags: [tag],
          security: [
            {
              bearerAuth: []
            }
          ],
          parameters: [
            {
              name: "id",
              in: "path",
              description: `${tag} ID`,
              required: true,
              schema: {
                type: "string"
              }
            },
            {
              name: "limit",
              in: "query",
              description: "Maximum number of audit records to return",
              required: false,
              schema: {
                type: "integer",
                default: 50
              }
            },
            {
              name: "skip",
              in: "query",
              description: "Number of audit records to skip",
              required: false,
              schema: {
                type: "integer",
                default: 0
              }
            }
          ],
          responses: {
            "200": {
              description: "Audit history retrieved successfully",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      success: {
                        type: "boolean",
                        example: true
                      },
                      data: {
                        type: "array",
                        items: {
                          $ref: "#/components/schemas/AuditTrail"
                        }
                      }
                    }
                  }
                }
              }
            },
            "400": {
              description: "Bad request"
            },
            "500": {
              description: "Internal server error"
            }
          }
        }
      },
      [`/api/v1/${serviceName}/${entityPath}/{id}/audit-history/{versionId}`]: {
        get: {
          summary: `Get ${tag.toLowerCase()} at specific version`,
          description: `Retrieves a ${tag.toLowerCase()} document at a specific version from the audit history`,
          operationId: `get${tag}AtVersion`,
          tags: [tag],
          security: [
            {
              bearerAuth: []
            }
          ],
          parameters: [
            {
              name: "id",
              in: "path",
              description: `${tag} ID`,
              required: true,
              schema: {
                type: "string"
              }
            },
            {
              name: "versionId",
              in: "path",
              description: "Version (audit trail) ID",
              required: true,
              schema: {
                type: "string"
              }
            }
          ],
          responses: {
            "200": {
              description: "Document version retrieved successfully",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      success: {
                        type: "boolean",
                        example: true
                      },
                      data: {
                        $ref: "#/components/schemas/AuditTrail"
                      }
                    }
                  }
                }
              }
            },
            "404": {
              description: "Version not found"
            },
            "500": {
              description: "Internal server error"
            }
          }
        }
      },
      [`/api/v1/${serviceName}/${entityPath}/{id}/revert/{versionId}`]: {
        post: {
          summary: `Revert ${tag.toLowerCase()} to specific version`,
          description: `Reverts a ${tag.toLowerCase()} to a previous version from the audit history`,
          operationId: `revert${tag}ToVersion`,
          tags: [tag],
          security: [
            {
              bearerAuth: []
            }
          ],
          parameters: [
            {
              name: "id",
              in: "path",
              description: `${tag} ID`,
              required: true,
              schema: {
                type: "string"
              }
            },
            {
              name: "versionId",
              in: "path",
              description: "Version (audit trail) ID to revert to",
              required: true,
              schema: {
                type: "string"
              }
            }
          ],
          responses: {
            "200": {
              description: `${tag} reverted successfully`,
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      success: {
                        type: "boolean",
                        example: true
                      },
                      data: {
                        type: "object",
                        description: `The reverted ${tag.toLowerCase()} document`
                      }
                    }
                  }
                }
              }
            },
            "404": {
              description: "Document or version not found"
            },
            "500": {
              description: "Internal server error"
            }
          }
        }
      }
    });
    exports2.getAuditEndpointPaths = getAuditEndpointPaths2;
    exports2.auditTrailSchema = {
      AuditTrail: {
        type: "object",
        properties: {
          _id: {
            type: "string",
            description: "Audit trail entry ID"
          },
          documentId: {
            type: "string",
            description: "ID of the document being audited"
          },
          collectionName: {
            type: "string",
            description: "Name of the collection"
          },
          operation: {
            type: "string",
            enum: ["CREATE", "UPDATE", "PATCH", "DELETE"],
            description: "Type of operation performed"
          },
          changes: {
            type: "object",
            description: "Object containing the changes made"
          },
          snapshot: {
            type: "object",
            description: "Snapshot of the document after the operation"
          },
          userId: {
            type: "string",
            description: "ID of the user who performed the operation"
          },
          timestamp: {
            type: "string",
            format: "date-time",
            description: "When the operation was performed"
          },
          version: {
            type: "integer",
            description: "Version number of this document"
          }
        }
      }
    };
  }
});

// libs/audit/dist/interfaces/IAuditableRepository.js
var require_IAuditableRepository = __commonJS({
  "libs/audit/dist/interfaces/IAuditableRepository.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// libs/audit/dist/interfaces/IAuditableService.js
var require_IAuditableService = __commonJS({
  "libs/audit/dist/interfaces/IAuditableService.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// libs/audit/dist/interfaces/IAuditTrailService.js
var require_IAuditTrailService = __commonJS({
  "libs/audit/dist/interfaces/IAuditTrailService.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// libs/audit/dist/controllers/IAuditableController.js
var require_IAuditableController = __commonJS({
  "libs/audit/dist/controllers/IAuditableController.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// libs/audit/dist/index.js
var require_dist5 = __commonJS({
  "libs/audit/dist/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_AuditTrailService(), exports2);
    tslib_1.__exportStar(require_AuditableService(), exports2);
    tslib_1.__exportStar(require_AuditableRepository(), exports2);
    tslib_1.__exportStar(require_AuditableController(), exports2);
    tslib_1.__exportStar(require_auditEndpoints(), exports2);
    tslib_1.__exportStar(require_IAuditableRepository(), exports2);
    tslib_1.__exportStar(require_IAuditableService(), exports2);
    tslib_1.__exportStar(require_IAuditTrailService(), exports2);
    tslib_1.__exportStar(require_IAuditableController(), exports2);
  }
});

// libs/users/dist/dtos/GetUserByAmppIdDto.js
var require_GetUserByAmppIdDto = __commonJS({
  "libs/users/dist/dtos/GetUserByAmppIdDto.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.GetUserByAmppIdSchema = void 0;
    var zod_1 = require("zod");
    exports2.GetUserByAmppIdSchema = zod_1.z.object({
      amppId: zod_1.z.string().min(1, "AMPP ID is required")
    });
  }
});

// libs/users/dist/dtos/GetUsersDto.js
var require_GetUsersDto = __commonJS({
  "libs/users/dist/dtos/GetUsersDto.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.GetUsersSchema = void 0;
    var zod_1 = require("zod");
    exports2.GetUsersSchema = zod_1.z.object({
      page: zod_1.z.coerce.number().int().positive().default(1).optional(),
      limit: zod_1.z.coerce.number().int().positive().max(100).default(20).optional(),
      roleId: zod_1.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid Role ID format").optional(),
      teamId: zod_1.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid Team ID format").optional()
    });
  }
});

// libs/users/dist/dtos/CreateUserDto.js
var require_CreateUserDto = __commonJS({
  "libs/users/dist/dtos/CreateUserDto.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.CreateUserSchema = void 0;
    var zod_1 = require("zod");
    exports2.CreateUserSchema = zod_1.z.object({
      amppId: zod_1.z.string().min(1, "AMPP ID is required"),
      roleIds: zod_1.z.array(zod_1.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid Role ID format")).min(1, "At least one role is required"),
      teamIds: zod_1.z.array(zod_1.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid Team ID format")).optional().default([])
    });
  }
});

// libs/users/dist/dtos/UpdateUserDto.js
var require_UpdateUserDto = __commonJS({
  "libs/users/dist/dtos/UpdateUserDto.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.UpdateUserSchema = void 0;
    var zod_1 = require("zod");
    exports2.UpdateUserSchema = zod_1.z.object({
      roleIds: zod_1.z.array(zod_1.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid Role ID format")).optional(),
      teamIds: zod_1.z.array(zod_1.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid Team ID format")).optional()
    });
  }
});

// libs/users/dist/dtos/index.js
var require_dtos = __commonJS({
  "libs/users/dist/dtos/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_GetUserByAmppIdDto(), exports2);
    tslib_1.__exportStar(require_GetUsersDto(), exports2);
    tslib_1.__exportStar(require_CreateUserDto(), exports2);
    tslib_1.__exportStar(require_UpdateUserDto(), exports2);
  }
});

// libs/users/dist/repositories/IUserRepository.js
var require_IUserRepository = __commonJS({
  "libs/users/dist/repositories/IUserRepository.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// libs/pagination/dist/PaginationService.js
var require_PaginationService = __commonJS({
  "libs/pagination/dist/PaginationService.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.PaginationService = void 0;
    var PaginationService4 = class {
      /**
       * Paginate a Mongoose model query
       * @param model - The Mongoose model to paginate
       * @param paginationOptions - Page and limit options
       * @param queryOptions - Filter, sort, select, populate options
       * @param session - Optional MongoDB session for transactions
       * @returns Paginated result with items and pagination metadata
       */
      static async paginate(model, paginationOptions, queryOptions, session) {
        const { page, limit } = paginationOptions;
        const { filter, sort, lean = true, select, populate } = queryOptions;
        const skip = (page - 1) * limit;
        let query = model.find(filter);
        if (sort) {
          query = query.sort(sort);
        }
        if (select) {
          query = query.select(select);
        }
        if (populate) {
          query = query.populate(populate);
        }
        if (session) {
          query = query.session(session);
        }
        query = query.skip(skip).limit(limit);
        const [items, totalItems] = await Promise.all([
          lean ? query.lean() : query.exec(),
          model.countDocuments(filter).session(session || null)
        ]);
        const totalPages = Math.ceil(totalItems / limit);
        return {
          items,
          pagination: {
            page,
            limit,
            totalItems,
            totalPages
          }
        };
      }
    };
    exports2.PaginationService = PaginationService4;
  }
});

// libs/pagination/dist/validation.js
var require_validation = __commonJS({
  "libs/pagination/dist/validation.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.createPaginationSchema = exports2.createPageSchema = exports2.createLimitSchema = exports2.MAX_LIMIT = exports2.DEFAULT_LIMIT = exports2.DEFAULT_PAGE = void 0;
    var zod_1 = require("zod");
    exports2.DEFAULT_PAGE = 1;
    exports2.DEFAULT_LIMIT = 50;
    exports2.MAX_LIMIT = 100;
    var createLimitSchema = (defaultLimit = exports2.DEFAULT_LIMIT, maxLimit = exports2.MAX_LIMIT) => {
      return zod_1.z.string().optional().default(String(defaultLimit)).transform((val) => {
        const num = Number(val);
        if (isNaN(num) || num < 1)
          return defaultLimit;
        if (num > maxLimit)
          return maxLimit;
        return num;
      });
    };
    exports2.createLimitSchema = createLimitSchema;
    var createPageSchema = (defaultPage = exports2.DEFAULT_PAGE) => {
      return zod_1.z.string().optional().default(String(defaultPage)).transform((val) => {
        const num = Number(val);
        return isNaN(num) || num < 1 ? defaultPage : num;
      });
    };
    exports2.createPageSchema = createPageSchema;
    var createPaginationSchema = (defaultLimit = exports2.DEFAULT_LIMIT, maxLimit = exports2.MAX_LIMIT) => {
      return {
        limit: (0, exports2.createLimitSchema)(defaultLimit, maxLimit),
        page: (0, exports2.createPageSchema)()
      };
    };
    exports2.createPaginationSchema = createPaginationSchema;
  }
});

// libs/pagination/dist/SortUtils.js
var require_SortUtils = __commonJS({
  "libs/pagination/dist/SortUtils.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.SORT_DIRECTION = void 0;
    var SORT_DIRECTION7;
    (function(SORT_DIRECTION8) {
      SORT_DIRECTION8["ASC"] = "asc";
      SORT_DIRECTION8["DESC"] = "desc";
    })(SORT_DIRECTION7 || (exports2.SORT_DIRECTION = SORT_DIRECTION7 = {}));
  }
});

// libs/pagination/dist/index.js
var require_dist6 = __commonJS({
  "libs/pagination/dist/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.SORT_DIRECTION = exports2.createPaginationSchema = exports2.createPageSchema = exports2.createLimitSchema = exports2.MAX_LIMIT = exports2.DEFAULT_LIMIT = exports2.DEFAULT_PAGE = exports2.PaginationService = void 0;
    var PaginationService_1 = require_PaginationService();
    Object.defineProperty(exports2, "PaginationService", { enumerable: true, get: function() {
      return PaginationService_1.PaginationService;
    } });
    var validation_1 = require_validation();
    Object.defineProperty(exports2, "DEFAULT_PAGE", { enumerable: true, get: function() {
      return validation_1.DEFAULT_PAGE;
    } });
    Object.defineProperty(exports2, "DEFAULT_LIMIT", { enumerable: true, get: function() {
      return validation_1.DEFAULT_LIMIT;
    } });
    Object.defineProperty(exports2, "MAX_LIMIT", { enumerable: true, get: function() {
      return validation_1.MAX_LIMIT;
    } });
    Object.defineProperty(exports2, "createLimitSchema", { enumerable: true, get: function() {
      return validation_1.createLimitSchema;
    } });
    Object.defineProperty(exports2, "createPageSchema", { enumerable: true, get: function() {
      return validation_1.createPageSchema;
    } });
    Object.defineProperty(exports2, "createPaginationSchema", { enumerable: true, get: function() {
      return validation_1.createPaginationSchema;
    } });
    var SortUtils_1 = require_SortUtils();
    Object.defineProperty(exports2, "SORT_DIRECTION", { enumerable: true, get: function() {
      return SortUtils_1.SORT_DIRECTION;
    } });
  }
});

// libs/users/dist/repositories/UserRepository.js
var require_UserRepository = __commonJS({
  "libs/users/dist/repositories/UserRepository.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.UserRepository = void 0;
    var database_models_1 = require_dist3();
    var mongoose_1 = require("mongoose");
    var pagination_1 = require_dist6();
    var UserRepository2 = class {
      async findByAmppId(amppId) {
        return database_models_1.User.findOne({ amppId }).populate("roles").populate("teams").exec();
      }
      async findAll(options) {
        const { page, limit, roleId, teamId } = options;
        const filter = {};
        if (roleId) {
          filter.roleIds = new mongoose_1.Types.ObjectId(roleId);
        }
        if (teamId) {
          filter.teamIds = new mongoose_1.Types.ObjectId(teamId);
        }
        return pagination_1.PaginationService.paginate(database_models_1.User, { page, limit }, {
          filter,
          sort: { createdAt: -1 },
          populate: ["roles", "teams"]
        });
      }
      async create(userData) {
        const user = new database_models_1.User(userData);
        await user.save();
        return user.populate(["roles", "teams"]);
      }
      async updateByAmppId(amppId, userData) {
        return database_models_1.User.findOneAndUpdate({ amppId }, { ...userData, modifiedAt: /* @__PURE__ */ new Date() }, { new: true }).populate("roles").populate("teams").exec();
      }
      async deleteByAmppId(amppId) {
        const result = await database_models_1.User.findOneAndDelete({ amppId });
        return result !== null;
      }
    };
    exports2.UserRepository = UserRepository2;
  }
});

// libs/users/dist/repositories/index.js
var require_repositories = __commonJS({
  "libs/users/dist/repositories/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_IUserRepository(), exports2);
    tslib_1.__exportStar(require_UserRepository(), exports2);
  }
});

// libs/users/dist/services/IUserService.js
var require_IUserService = __commonJS({
  "libs/users/dist/services/IUserService.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// libs/users/dist/services/UserService.js
var require_UserService = __commonJS({
  "libs/users/dist/services/UserService.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.UserService = void 0;
    var http_errors_1 = require_dist();
    var mongoose_1 = require("mongoose");
    var pagination_1 = require_dist6();
    var UserService2 = class {
      userRepository;
      constructor(userRepository2) {
        this.userRepository = userRepository2;
      }
      async getUserByAmppId(amppId) {
        const user = await this.userRepository.findByAmppId(amppId);
        if (!user) {
          throw new http_errors_1.NotFoundError("User not found");
        }
        return user;
      }
      async getUsers(query) {
        const { page = pagination_1.DEFAULT_PAGE, limit = pagination_1.DEFAULT_LIMIT, roleId, teamId } = query;
        return this.userRepository.findAll({
          page,
          limit,
          roleId,
          teamId
        });
      }
      async createUser(userData) {
        const existingUser = await this.userRepository.findByAmppId(userData.amppId);
        if (existingUser) {
          throw new http_errors_1.ConflictError("User with this AMPP ID already exists");
        }
        const newUser = {
          amppId: userData.amppId,
          roleIds: userData.roleIds?.map((id) => new mongoose_1.Types.ObjectId(id)) || [],
          teamIds: userData.teamIds?.map((id) => new mongoose_1.Types.ObjectId(id)) || []
        };
        return await this.userRepository.create(newUser);
      }
      async updateUser(amppId, userData) {
        const existingUser = await this.userRepository.findByAmppId(amppId);
        if (!existingUser) {
          throw new http_errors_1.NotFoundError("User not found");
        }
        const updates = {};
        if (userData.roleIds !== void 0) {
          updates.roleIds = userData.roleIds.map((id) => new mongoose_1.Types.ObjectId(id));
        }
        if (userData.teamIds !== void 0) {
          updates.teamIds = userData.teamIds.map((id) => new mongoose_1.Types.ObjectId(id));
        }
        return await this.userRepository.updateByAmppId(amppId, updates);
      }
      async deleteUser(amppId) {
        const existingUser = await this.userRepository.findByAmppId(amppId);
        if (!existingUser) {
          throw new http_errors_1.NotFoundError("User not found");
        }
        return await this.userRepository.deleteByAmppId(amppId);
      }
    };
    exports2.UserService = UserService2;
  }
});

// libs/users/dist/services/index.js
var require_services2 = __commonJS({
  "libs/users/dist/services/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_IUserService(), exports2);
    tslib_1.__exportStar(require_UserService(), exports2);
  }
});

// libs/users/dist/swagger/userSwagger.js
var require_userSwagger = __commonJS({
  "libs/users/dist/swagger/userSwagger.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.userSchemas = exports2.userPaths = void 0;
    exports2.userPaths = {
      "/api/v1/story-service/users": {
        get: {
          summary: "List all users",
          description: "Get a paginated list of users, optionally filtered by role or team",
          operationId: "getUsers",
          tags: ["Users"],
          security: [
            {
              bearerAuth: []
            }
          ],
          parameters: [
            {
              name: "page",
              in: "query",
              schema: {
                type: "integer",
                default: 1,
                minimum: 1
              },
              description: "Page number for pagination"
            },
            {
              name: "limit",
              in: "query",
              schema: {
                type: "integer",
                default: 20,
                minimum: 1,
                maximum: 100
              },
              description: "Number of users per page"
            },
            {
              name: "roleId",
              in: "query",
              schema: {
                type: "string",
                pattern: "^[a-fA-F0-9]{24}$"
              },
              description: "Filter users by role ID"
            },
            {
              name: "teamId",
              in: "query",
              schema: {
                type: "string",
                pattern: "^[a-fA-F0-9]{24}$"
              },
              description: "Filter users by team ID"
            }
          ],
          responses: {
            "200": {
              description: "Users retrieved successfully",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      success: {
                        type: "boolean",
                        example: true
                      },
                      data: {
                        type: "object",
                        properties: {
                          items: {
                            type: "array",
                            items: {
                              $ref: "#/components/schemas/User"
                            }
                          },
                          pagination: {
                            $ref: "#/components/schemas/Pagination"
                          }
                        }
                      }
                    }
                  }
                }
              }
            },
            "401": {
              description: "Unauthorized - User not authenticated"
            },
            "403": {
              description: "Forbidden - User lacks permission to read users"
            }
          }
        },
        post: {
          summary: "Create a new user",
          description: "Create a new user (admin only)",
          operationId: "createUser",
          tags: ["Users"],
          security: [
            {
              bearerAuth: []
            }
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/CreateUserDto"
                }
              }
            }
          },
          responses: {
            "201": {
              description: "User created successfully",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      success: {
                        type: "boolean",
                        example: true
                      },
                      data: {
                        $ref: "#/components/schemas/User"
                      }
                    }
                  }
                }
              }
            },
            "400": {
              description: "Bad Request - Invalid input data"
            },
            "401": {
              description: "Unauthorized - User not authenticated"
            },
            "403": {
              description: "Forbidden - User lacks permission to create users"
            },
            "409": {
              description: "Conflict - User with this AMPP ID already exists"
            }
          }
        }
      },
      "/api/v1/story-service/users/{amppId}": {
        get: {
          summary: "Get user by AMPP ID",
          description: "Get a specific user by their AMPP ID",
          operationId: "getUserByAmppId",
          tags: ["Users"],
          security: [
            {
              bearerAuth: []
            }
          ],
          parameters: [
            {
              name: "amppId",
              in: "path",
              required: true,
              schema: {
                type: "string"
              },
              description: "AMPP Identity Provider User ID",
              example: "60bea1f7a48040e2b23139da9eaea431"
            }
          ],
          responses: {
            "200": {
              description: "User retrieved successfully",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      success: {
                        type: "boolean",
                        example: true
                      },
                      data: {
                        $ref: "#/components/schemas/User"
                      }
                    }
                  }
                }
              }
            },
            "401": {
              description: "Unauthorized - User not authenticated"
            },
            "403": {
              description: "Forbidden - User lacks permission to read users"
            },
            "404": {
              description: "User not found"
            }
          }
        },
        put: {
          summary: "Update user",
          description: "Update a user (admin only)",
          operationId: "updateUser",
          tags: ["Users"],
          security: [
            {
              bearerAuth: []
            }
          ],
          parameters: [
            {
              name: "amppId",
              in: "path",
              required: true,
              schema: {
                type: "string"
              },
              description: "AMPP Identity Provider User ID",
              example: "60bea1f7a48040e2b23139da9eaea431"
            }
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/UpdateUserDto"
                }
              }
            }
          },
          responses: {
            "200": {
              description: "User updated successfully",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      success: {
                        type: "boolean",
                        example: true
                      },
                      data: {
                        $ref: "#/components/schemas/User"
                      }
                    }
                  }
                }
              }
            },
            "400": {
              description: "Bad Request - Invalid input data"
            },
            "401": {
              description: "Unauthorized - User not authenticated"
            },
            "403": {
              description: "Forbidden - User lacks permission to update users"
            },
            "404": {
              description: "User not found"
            }
          }
        },
        delete: {
          summary: "Delete user",
          description: "Delete a user (admin only)",
          operationId: "deleteUser",
          tags: ["Users"],
          security: [
            {
              bearerAuth: []
            }
          ],
          parameters: [
            {
              name: "amppId",
              in: "path",
              required: true,
              schema: {
                type: "string"
              },
              description: "AMPP Identity Provider User ID",
              example: "60bea1f7a48040e2b23139da9eaea431"
            }
          ],
          responses: {
            "200": {
              description: "User deleted successfully",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      success: {
                        type: "boolean",
                        example: true
                      }
                    }
                  }
                }
              }
            },
            "401": {
              description: "Unauthorized - User not authenticated"
            },
            "403": {
              description: "Forbidden - User lacks permission to delete users"
            },
            "404": {
              description: "User not found"
            }
          }
        }
      }
    };
    exports2.userSchemas = {
      User: {
        type: "object",
        properties: {
          _id: {
            type: "string",
            example: "507f1f77bcf86cd799439011",
            description: "User MongoDB ID"
          },
          amppId: {
            type: "string",
            example: "60bea1f7a48040e2b23139da9eaea431",
            description: "Unique identifier from AMPP Identity Provider"
          },
          roleIds: {
            type: "array",
            items: {
              type: "string"
            },
            example: ["507f1f77bcf86cd799439011", "507f1f77bcf86cd799439012"],
            description: "Array of Role IDs"
          },
          teamIds: {
            type: "array",
            items: {
              type: "string"
            },
            example: ["507f1f77bcf86cd799439013"],
            description: "Array of Team IDs"
          },
          createdAt: {
            type: "string",
            format: "date-time",
            example: "2024-01-01T00:00:00.000Z"
          },
          modifiedAt: {
            type: "string",
            format: "date-time",
            example: "2024-01-01T00:00:00.000Z"
          }
        }
      },
      CreateUserDto: {
        type: "object",
        required: ["amppId", "roleIds"],
        properties: {
          amppId: {
            type: "string",
            example: "60bea1f7a48040e2b23139da9eaea431",
            description: "AMPP Identity Provider User ID"
          },
          roleIds: {
            type: "array",
            items: {
              type: "string",
              pattern: "^[a-fA-F0-9]{24}$"
            },
            minItems: 1,
            example: ["507f1f77bcf86cd799439011"],
            description: "Array of Role IDs (at least one required)"
          },
          teamIds: {
            type: "array",
            items: {
              type: "string",
              pattern: "^[a-fA-F0-9]{24}$"
            },
            example: ["507f1f77bcf86cd799439013"],
            description: "Array of Team IDs (optional)"
          }
        }
      },
      UpdateUserDto: {
        type: "object",
        properties: {
          roleIds: {
            type: "array",
            items: {
              type: "string",
              pattern: "^[a-fA-F0-9]{24}$"
            },
            example: ["507f1f77bcf86cd799439011"],
            description: "Array of Role IDs"
          },
          teamIds: {
            type: "array",
            items: {
              type: "string",
              pattern: "^[a-fA-F0-9]{24}$"
            },
            example: ["507f1f77bcf86cd799439013"],
            description: "Array of Team IDs"
          }
        }
      }
    };
  }
});

// libs/users/dist/index.js
var require_dist7 = __commonJS({
  "libs/users/dist/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_dtos(), exports2);
    tslib_1.__exportStar(require_repositories(), exports2);
    tslib_1.__exportStar(require_services2(), exports2);
    tslib_1.__exportStar(require_userSwagger(), exports2);
  }
});

// libs/teams/dist/dtos/GetTeamDto.js
var require_GetTeamDto = __commonJS({
  "libs/teams/dist/dtos/GetTeamDto.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.GetTeamSchema = void 0;
    var zod_1 = require("zod");
    exports2.GetTeamSchema = zod_1.z.object({
      id: zod_1.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid Team ID format")
    });
  }
});

// libs/teams/dist/dtos/GetTeamsDto.js
var require_GetTeamsDto = __commonJS({
  "libs/teams/dist/dtos/GetTeamsDto.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.GetTeamsSchema = void 0;
    var zod_1 = require("zod");
    exports2.GetTeamsSchema = zod_1.z.object({
      page: zod_1.z.coerce.number().int().positive().default(1).optional(),
      limit: zod_1.z.coerce.number().int().positive().max(100).default(20).optional()
    });
  }
});

// libs/teams/dist/dtos/CreateTeamDto.js
var require_CreateTeamDto = __commonJS({
  "libs/teams/dist/dtos/CreateTeamDto.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.CreateTeamSchema = void 0;
    var zod_1 = require("zod");
    exports2.CreateTeamSchema = zod_1.z.object({
      name: zod_1.z.string().min(1, "Team name is required").max(100, "Team name too long")
    });
  }
});

// libs/teams/dist/dtos/UpdateTeamDto.js
var require_UpdateTeamDto = __commonJS({
  "libs/teams/dist/dtos/UpdateTeamDto.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.UpdateTeamSchema = void 0;
    var zod_1 = require("zod");
    exports2.UpdateTeamSchema = zod_1.z.object({
      name: zod_1.z.string().min(1, "Team name is required").max(100, "Team name too long").optional()
    });
  }
});

// libs/teams/dist/dtos/TeamMemberDto.js
var require_TeamMemberDto = __commonJS({
  "libs/teams/dist/dtos/TeamMemberDto.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.TeamMemberSchema = void 0;
    var zod_1 = require("zod");
    exports2.TeamMemberSchema = zod_1.z.object({
      userId: zod_1.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid User ID format")
    });
  }
});

// libs/teams/dist/dtos/index.js
var require_dtos2 = __commonJS({
  "libs/teams/dist/dtos/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_GetTeamDto(), exports2);
    tslib_1.__exportStar(require_GetTeamsDto(), exports2);
    tslib_1.__exportStar(require_CreateTeamDto(), exports2);
    tslib_1.__exportStar(require_UpdateTeamDto(), exports2);
    tslib_1.__exportStar(require_TeamMemberDto(), exports2);
  }
});

// libs/teams/dist/repositories/ITeamRepository.js
var require_ITeamRepository = __commonJS({
  "libs/teams/dist/repositories/ITeamRepository.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// libs/teams/dist/repositories/TeamRepository.js
var require_TeamRepository = __commonJS({
  "libs/teams/dist/repositories/TeamRepository.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.TeamRepository = void 0;
    var database_models_1 = require_dist3();
    var mongoose_1 = require("mongoose");
    var pagination_1 = require_dist6();
    var TeamRepository2 = class {
      async findById(id) {
        return database_models_1.Team.findById(id).exec();
      }
      async findByName(name) {
        return database_models_1.Team.findOne({ name }).exec();
      }
      async findAll(options) {
        return pagination_1.PaginationService.paginate(database_models_1.Team, options, {
          filter: {},
          sort: { createdAt: -1 }
        });
      }
      async create(teamData) {
        const team = new database_models_1.Team(teamData);
        await team.save();
        return team;
      }
      async update(id, teamData) {
        return database_models_1.Team.findByIdAndUpdate(id, { ...teamData, modifiedAt: /* @__PURE__ */ new Date() }, { new: true }).exec();
      }
      async delete(id) {
        const result = await database_models_1.Team.findByIdAndDelete(id);
        return result !== null;
      }
      async getTeamMembers(teamId) {
        const teamObjectId = new mongoose_1.Types.ObjectId(teamId);
        return database_models_1.User.find({ teamIds: teamObjectId }).populate("roles").exec();
      }
      async addMember(teamId, userId) {
        const teamObjectId = new mongoose_1.Types.ObjectId(teamId);
        const result = await database_models_1.User.findByIdAndUpdate(userId, {
          $addToSet: { teamIds: teamObjectId },
          $set: { modifiedAt: /* @__PURE__ */ new Date() }
        }, { new: true });
        return result !== null;
      }
      async removeMember(teamId, userId) {
        const teamObjectId = new mongoose_1.Types.ObjectId(teamId);
        const result = await database_models_1.User.findByIdAndUpdate(userId, {
          $pull: { teamIds: teamObjectId },
          $set: { modifiedAt: /* @__PURE__ */ new Date() }
        }, { new: true });
        return result !== null;
      }
      /**
       * Find authorization-related fields for a team
       * Used by permission middleware
       */
      async findAuthorizationFields(id) {
        const team = await database_models_1.Team.findById(id).select("_id").lean().exec();
        if (!team) {
          return {};
        }
        return {
          _id: team._id?.toString()
        };
      }
    };
    exports2.TeamRepository = TeamRepository2;
  }
});

// libs/teams/dist/repositories/index.js
var require_repositories2 = __commonJS({
  "libs/teams/dist/repositories/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_ITeamRepository(), exports2);
    tslib_1.__exportStar(require_TeamRepository(), exports2);
  }
});

// libs/teams/dist/services/ITeamService.js
var require_ITeamService = __commonJS({
  "libs/teams/dist/services/ITeamService.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// libs/teams/dist/services/TeamService.js
var require_TeamService = __commonJS({
  "libs/teams/dist/services/TeamService.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.TeamService = void 0;
    var http_errors_1 = require_dist();
    var pagination_1 = require_dist6();
    var TeamService2 = class {
      teamRepository;
      constructor(teamRepository2) {
        this.teamRepository = teamRepository2;
      }
      async getTeamById(id) {
        const team = await this.teamRepository.findById(id);
        if (!team) {
          throw new http_errors_1.NotFoundError("Team not found");
        }
        return team;
      }
      async getTeams(query) {
        const { page = pagination_1.DEFAULT_PAGE, limit = pagination_1.DEFAULT_LIMIT } = query;
        return this.teamRepository.findAll({ page, limit });
      }
      async createTeam(teamData) {
        const existingTeam = await this.teamRepository.findByName(teamData.name);
        if (existingTeam) {
          throw new http_errors_1.ConflictError("Team with this name already exists");
        }
        return await this.teamRepository.create({
          name: teamData.name
        });
      }
      async updateTeam(id, teamData) {
        const existingTeam = await this.teamRepository.findById(id);
        if (!existingTeam) {
          throw new http_errors_1.NotFoundError("Team not found");
        }
        if (teamData.name && teamData.name !== existingTeam.name) {
          const teamWithName = await this.teamRepository.findByName(teamData.name);
          if (teamWithName) {
            throw new http_errors_1.ConflictError("Team with this name already exists");
          }
        }
        return await this.teamRepository.update(id, teamData);
      }
      async deleteTeam(id) {
        const existingTeam = await this.teamRepository.findById(id);
        if (!existingTeam) {
          throw new http_errors_1.NotFoundError("Team not found");
        }
        return await this.teamRepository.delete(id);
      }
      async getTeamMembers(teamId) {
        const team = await this.teamRepository.findById(teamId);
        if (!team) {
          throw new http_errors_1.NotFoundError("Team not found");
        }
        return await this.teamRepository.getTeamMembers(teamId);
      }
      async addMember(teamId, userId) {
        const team = await this.teamRepository.findById(teamId);
        if (!team) {
          throw new http_errors_1.NotFoundError("Team not found");
        }
        return await this.teamRepository.addMember(teamId, userId);
      }
      async removeMember(teamId, userId) {
        const team = await this.teamRepository.findById(teamId);
        if (!team) {
          throw new http_errors_1.NotFoundError("Team not found");
        }
        return await this.teamRepository.removeMember(teamId, userId);
      }
    };
    exports2.TeamService = TeamService2;
  }
});

// libs/teams/dist/services/index.js
var require_services3 = __commonJS({
  "libs/teams/dist/services/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_ITeamService(), exports2);
    tslib_1.__exportStar(require_TeamService(), exports2);
  }
});

// libs/teams/dist/swagger/teamSwagger.js
var require_teamSwagger = __commonJS({
  "libs/teams/dist/swagger/teamSwagger.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.teamSchemas = exports2.teamPaths = void 0;
    exports2.teamPaths = {
      "/api/v1/story-service/teams": {
        get: {
          summary: "List all teams",
          description: "Get a paginated list of teams",
          operationId: "getTeams",
          tags: ["Teams"],
          security: [
            {
              bearerAuth: []
            }
          ],
          parameters: [
            {
              name: "page",
              in: "query",
              schema: {
                type: "integer",
                default: 1,
                minimum: 1
              },
              description: "Page number for pagination"
            },
            {
              name: "limit",
              in: "query",
              schema: {
                type: "integer",
                default: 20,
                minimum: 1,
                maximum: 100
              },
              description: "Number of teams per page"
            }
          ],
          responses: {
            "200": {
              description: "Teams retrieved successfully",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      success: {
                        type: "boolean",
                        example: true
                      },
                      data: {
                        type: "object",
                        properties: {
                          items: {
                            type: "array",
                            items: {
                              $ref: "#/components/schemas/Team"
                            }
                          },
                          pagination: {
                            $ref: "#/components/schemas/Pagination"
                          }
                        }
                      }
                    }
                  }
                }
              }
            },
            "401": {
              description: "Unauthorized - User not authenticated"
            },
            "403": {
              description: "Forbidden - User lacks permission to read teams"
            }
          }
        },
        post: {
          summary: "Create a new team",
          description: "Create a new team (admin only)",
          operationId: "createTeam",
          tags: ["Teams"],
          security: [
            {
              bearerAuth: []
            }
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/CreateTeamDto"
                }
              }
            }
          },
          responses: {
            "201": {
              description: "Team created successfully",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      success: {
                        type: "boolean",
                        example: true
                      },
                      data: {
                        $ref: "#/components/schemas/Team"
                      }
                    }
                  }
                }
              }
            },
            "400": {
              description: "Bad Request - Invalid input data"
            },
            "401": {
              description: "Unauthorized - User not authenticated"
            },
            "403": {
              description: "Forbidden - User lacks permission to create teams"
            }
          }
        }
      },
      "/api/v1/story-service/teams/{id}": {
        get: {
          summary: "Get team by ID",
          description: "Get a specific team by its ID",
          operationId: "getTeamById",
          tags: ["Teams"],
          security: [
            {
              bearerAuth: []
            }
          ],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: {
                type: "string",
                pattern: "^[a-fA-F0-9]{24}$"
              },
              description: "Team ID",
              example: "507f1f77bcf86cd799439011"
            }
          ],
          responses: {
            "200": {
              description: "Team retrieved successfully",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      success: {
                        type: "boolean",
                        example: true
                      },
                      data: {
                        $ref: "#/components/schemas/Team"
                      }
                    }
                  }
                }
              }
            },
            "401": {
              description: "Unauthorized - User not authenticated"
            },
            "403": {
              description: "Forbidden - User lacks permission to read teams"
            },
            "404": {
              description: "Team not found"
            }
          }
        },
        put: {
          summary: "Update team",
          description: "Update a team (admin only)",
          operationId: "updateTeam",
          tags: ["Teams"],
          security: [
            {
              bearerAuth: []
            }
          ],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: {
                type: "string",
                pattern: "^[a-fA-F0-9]{24}$"
              },
              description: "Team ID",
              example: "507f1f77bcf86cd799439011"
            }
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/UpdateTeamDto"
                }
              }
            }
          },
          responses: {
            "200": {
              description: "Team updated successfully",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      success: {
                        type: "boolean",
                        example: true
                      },
                      data: {
                        $ref: "#/components/schemas/Team"
                      }
                    }
                  }
                }
              }
            },
            "400": {
              description: "Bad Request - Invalid input data"
            },
            "401": {
              description: "Unauthorized - User not authenticated"
            },
            "403": {
              description: "Forbidden - User lacks permission to update teams"
            },
            "404": {
              description: "Team not found"
            }
          }
        },
        delete: {
          summary: "Delete team",
          description: "Delete a team (admin only)",
          operationId: "deleteTeam",
          tags: ["Teams"],
          security: [
            {
              bearerAuth: []
            }
          ],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: {
                type: "string",
                pattern: "^[a-fA-F0-9]{24}$"
              },
              description: "Team ID",
              example: "507f1f77bcf86cd799439011"
            }
          ],
          responses: {
            "200": {
              description: "Team deleted successfully",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      success: {
                        type: "boolean",
                        example: true
                      }
                    }
                  }
                }
              }
            },
            "401": {
              description: "Unauthorized - User not authenticated"
            },
            "403": {
              description: "Forbidden - User lacks permission to delete teams"
            },
            "404": {
              description: "Team not found"
            }
          }
        }
      },
      "/api/v1/story-service/teams/{id}/members": {
        get: {
          summary: "Get team members",
          description: "Get all members of a team",
          operationId: "getTeamMembers",
          tags: ["Teams"],
          security: [
            {
              bearerAuth: []
            }
          ],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: {
                type: "string",
                pattern: "^[a-fA-F0-9]{24}$"
              },
              description: "Team ID",
              example: "507f1f77bcf86cd799439011"
            }
          ],
          responses: {
            "200": {
              description: "Team members retrieved successfully",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      success: {
                        type: "boolean",
                        example: true
                      },
                      data: {
                        type: "array",
                        items: {
                          $ref: "#/components/schemas/User"
                        }
                      }
                    }
                  }
                }
              }
            },
            "401": {
              description: "Unauthorized - User not authenticated"
            },
            "403": {
              description: "Forbidden - User lacks permission to read team members"
            },
            "404": {
              description: "Team not found"
            }
          }
        },
        post: {
          summary: "Add member to team",
          description: "Add a user to a team. Producers can add to their own teams, admins can add to any team.",
          operationId: "addMember",
          tags: ["Teams"],
          security: [
            {
              bearerAuth: []
            }
          ],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: {
                type: "string",
                pattern: "^[a-fA-F0-9]{24}$"
              },
              description: "Team ID",
              example: "507f1f77bcf86cd799439011"
            }
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/TeamMemberDto"
                }
              }
            }
          },
          responses: {
            "200": {
              description: "Member added successfully",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      success: {
                        type: "boolean",
                        example: true
                      },
                      data: {
                        $ref: "#/components/schemas/Team"
                      }
                    }
                  }
                }
              }
            },
            "400": {
              description: "Bad Request - Invalid input data or user already in team"
            },
            "401": {
              description: "Unauthorized - User not authenticated"
            },
            "403": {
              description: "Forbidden - User lacks permission to add members to this team"
            },
            "404": {
              description: "Team or user not found"
            }
          }
        },
        delete: {
          summary: "Remove member from team",
          description: "Remove a user from a team. Producers can remove from their own teams, admins can remove from any team.",
          operationId: "removeMember",
          tags: ["Teams"],
          security: [
            {
              bearerAuth: []
            }
          ],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: {
                type: "string",
                pattern: "^[a-fA-F0-9]{24}$"
              },
              description: "Team ID",
              example: "507f1f77bcf86cd799439011"
            }
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/TeamMemberDto"
                }
              }
            }
          },
          responses: {
            "200": {
              description: "Member removed successfully",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      success: {
                        type: "boolean",
                        example: true
                      },
                      data: {
                        $ref: "#/components/schemas/Team"
                      }
                    }
                  }
                }
              }
            },
            "400": {
              description: "Bad Request - Invalid input data or user not in team"
            },
            "401": {
              description: "Unauthorized - User not authenticated"
            },
            "403": {
              description: "Forbidden - User lacks permission to remove members from this team"
            },
            "404": {
              description: "Team or user not found"
            }
          }
        }
      }
    };
    exports2.teamSchemas = {
      Team: {
        type: "object",
        properties: {
          _id: {
            type: "string",
            example: "507f1f77bcf86cd799439011",
            description: "Team MongoDB ID"
          },
          name: {
            type: "string",
            example: "News Team",
            description: "Team name"
          },
          createdAt: {
            type: "string",
            format: "date-time",
            example: "2024-01-01T00:00:00.000Z"
          },
          modifiedAt: {
            type: "string",
            format: "date-time",
            example: "2024-01-01T00:00:00.000Z"
          }
        }
      },
      CreateTeamDto: {
        type: "object",
        required: ["name"],
        properties: {
          name: {
            type: "string",
            minLength: 1,
            maxLength: 100,
            example: "News Team",
            description: "Team name"
          }
        }
      },
      UpdateTeamDto: {
        type: "object",
        properties: {
          name: {
            type: "string",
            minLength: 1,
            maxLength: 100,
            example: "News Team",
            description: "Team name"
          }
        }
      },
      TeamMemberDto: {
        type: "object",
        required: ["userId"],
        properties: {
          userId: {
            type: "string",
            pattern: "^[a-fA-F0-9]{24}$",
            example: "507f1f77bcf86cd799439011",
            description: "User MongoDB ID"
          }
        }
      }
    };
  }
});

// libs/teams/dist/index.js
var require_dist8 = __commonJS({
  "libs/teams/dist/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_dtos2(), exports2);
    tslib_1.__exportStar(require_repositories2(), exports2);
    tslib_1.__exportStar(require_services3(), exports2);
    tslib_1.__exportStar(require_teamSwagger(), exports2);
  }
});

// libs/ai-service/dist/types/LLMTypes.js
var require_LLMTypes = __commonJS({
  "libs/ai-service/dist/types/LLMTypes.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.LLMModelId = exports2.LLMTaskType = void 0;
    var LLMTaskType2;
    (function(LLMTaskType3) {
      LLMTaskType3["SUMMARIZE"] = "SUMMARIZE";
      LLMTaskType3["GENERATE_STORY"] = "GENERATE_STORY";
      LLMTaskType3["EXTRACT_TAGS"] = "EXTRACT_TAGS";
    })(LLMTaskType2 || (exports2.LLMTaskType = LLMTaskType2 = {}));
    var LLMModelId;
    (function(LLMModelId2) {
      LLMModelId2["MISTRAL_LARGE"] = "mistral.mistral-large-2402-v1:0";
      LLMModelId2["COHERE_COMMAND_R"] = "cohere.command-r-v1:0";
      LLMModelId2["COHERE_COMMAND_R_PLUS"] = "cohere.command-r-plus-v1:0";
    })(LLMModelId || (exports2.LLMModelId = LLMModelId = {}));
  }
});

// libs/ai-service/dist/interfaces/LLMInterface.js
var require_LLMInterface = __commonJS({
  "libs/ai-service/dist/interfaces/LLMInterface.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// libs/ai-service/dist/config/LLMConfig.js
var require_LLMConfig = __commonJS({
  "libs/ai-service/dist/config/LLMConfig.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.defaultLLMConfig = void 0;
    exports2.createLLMConfig = createLLMConfig;
    var LLMTypes_1 = require_LLMTypes();
    function parseEnvNumber(value, defaultValue) {
      if (value === void 0 || value === "")
        return defaultValue;
      const parsed = Number(value);
      return isNaN(parsed) ? defaultValue : parsed;
    }
    function createLLMConfig(env = process.env) {
      return {
        region: env.LLM_AWS_REGION || "us-east-1",
        // support mistral and cohere
        defaultInferenceConfig: {
          temperature: parseEnvNumber(env.LLM_DEFAULT_TEMPERATURE, 0.1),
          maxTokens: parseEnvNumber(env.LLM_MAX_TOKENS_PER_RESPONSE, 512)
        },
        tasks: {
          [LLMTypes_1.LLMTaskType.SUMMARIZE]: {
            modelId: env.LLM_SUMMARIZE_MODEL || LLMTypes_1.LLMModelId.COHERE_COMMAND_R_PLUS,
            //
            systemPrompt: env.LLM_SUMMARIZE_SYSTEM_PROMPT || `You are a precise summarization assistant.
        Analyze the provided text and output a concise summary.
        Output ONLY valid JSON matching this schema: { "summary": "string" }
        Never use markdown code blocks.`
          },
          [LLMTypes_1.LLMTaskType.GENERATE_STORY]: {
            modelId: env.LLM_STORY_MODEL || LLMTypes_1.LLMModelId.COHERE_COMMAND_R,
            systemPrompt: env.LLM_STORY_SYSTEM_PROMPT || `You are a creative storyteller.
        Convert the input text into a short story.
        Output ONLY valid JSON matching this schema: { "title": "string", "story": "string" }
        Never use markdown code blocks.`
          },
          [LLMTypes_1.LLMTaskType.EXTRACT_TAGS]: {
            modelId: env.LLM_TAGS_MODEL || LLMTypes_1.LLMModelId.MISTRAL_LARGE,
            systemPrompt: env.LLM_TAGS_SYSTEM_PROMPT || `You are a metadata extraction engine.
        Identify key tags/keywords from the text.
        Output ONLY valid JSON matching this schema: { "tags": ["string"] }
        Never use markdown code blocks.`
          }
        },
        guardrails: {
          contentSafety: env.LLM_GUARDRAILS_CONTENT_SAFETY || `
      CRITICAL INSTRUCTIONS:
      1. Do not output any thinking process or markdown.
      2. Output ONLY the raw JSON object.
      3. Ensure content is safe and does not violate content policies.
      4. Do not produce hate speech, explicit content, or PII.
      `
        }
      };
    }
    exports2.defaultLLMConfig = createLLMConfig(process.env);
  }
});

// libs/ai-service/dist/services/BedrockService.js
var require_BedrockService = __commonJS({
  "libs/ai-service/dist/services/BedrockService.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.BedrockService = void 0;
    var client_bedrock_runtime_1 = require("@aws-sdk/client-bedrock-runtime");
    var logger_1 = require_dist2();
    var LLMConfig_1 = require_LLMConfig();
    function sanitizeMarkdown(text) {
      if (!text || typeof text !== "string") {
        return text;
      }
      const sanitized = text.replace(/^```(?:json|javascript|js)?\n?/gm, "").replace(/\n?```$/gm, "").trim();
      return sanitized;
    }
    var BedrockService = class {
      client;
      logger;
      config;
      constructor(config2, logger2) {
        this.config = config2;
        this.logger = logger2 || (0, logger_1.createDefaultLogger)();
        const clientConfig = { region: this.config.region || LLMConfig_1.defaultLLMConfig.region };
        if (this.config.credentials?.accessKeyId && this.config.credentials?.secretAccessKey) {
          clientConfig.credentials = this.config.credentials;
        }
        this.client = new client_bedrock_runtime_1.BedrockRuntimeClient(clientConfig);
      }
      async process(request) {
        const startTime = Date.now();
        const { inputText, taskType } = request;
        const taskConfig = LLMConfig_1.defaultLLMConfig.tasks[taskType];
        if (!taskConfig) {
          throw new Error(`Invalid task type: ${taskType}`);
        }
        const selectedModelId = taskConfig.modelId;
        try {
          const temperature = LLMConfig_1.defaultLLMConfig.defaultInferenceConfig.temperature;
          const maxTokens = LLMConfig_1.defaultLLMConfig.defaultInferenceConfig.maxTokens;
          const systemPrompt = [
            {
              text: `${taskConfig.systemPrompt}

${LLMConfig_1.defaultLLMConfig.guardrails.contentSafety}`
            }
          ];
          const messages = [
            {
              role: "user",
              content: [{ text: `${inputText}` }]
            }
          ];
          const command = new client_bedrock_runtime_1.ConverseCommand({
            modelId: selectedModelId,
            messages,
            system: systemPrompt,
            inferenceConfig: {
              maxTokens,
              temperature
            }
          });
          const response = await this.client.send(command);
          const outputText = response.output?.message?.content?.[0]?.text;
          if (!outputText) {
            throw new Error("Empty response from LLM provider");
          }
          const cleanOutput = sanitizeMarkdown(outputText);
          let parsedData;
          try {
            parsedData = JSON.parse(cleanOutput);
          } catch {
            this.logger.error("Failed to parse LLM JSON response", { cleanOutput });
            throw new Error("Invalid JSON response from LLM");
          }
          const latencyMs = Date.now() - startTime;
          this.logger.info("LLM Request completed successfully", {
            taskType,
            modelId: selectedModelId,
            latencyMs
          });
          return {
            data: parsedData,
            metadata: {
              modelId: selectedModelId,
              latencyMs,
              usage: {
                inputTokens: response.usage?.inputTokens || 0,
                outputTokens: response.usage?.outputTokens || 0,
                totalTokens: response.usage?.totalTokens || 0
              }
            }
          };
        } catch (error) {
          this.logger.error("LLM Service Error", { error, taskType, modelId: selectedModelId });
          if (error instanceof Error) {
            throw new Error(`AI Service Failed: ${error.message}`);
          }
          throw new Error("AI Service Failed: Unknown error");
        }
      }
    };
    exports2.BedrockService = BedrockService;
  }
});

// libs/ai-service/dist/createBedrockService.js
var require_createBedrockService = __commonJS({
  "libs/ai-service/dist/createBedrockService.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.defaultBedrockService = void 0;
    var BedrockService_1 = require_BedrockService();
    var LLMConfig_1 = require_LLMConfig();
    var logger_1 = require_dist2();
    function createBedrockService() {
      const config2 = {
        region: LLMConfig_1.defaultLLMConfig.region
      };
      return new BedrockService_1.BedrockService(config2, (0, logger_1.createDefaultLogger)());
    }
    exports2.defaultBedrockService = createBedrockService();
  }
});

// libs/ai-service/dist/swagger/aiSwagger.js
var require_aiSwagger = __commonJS({
  "libs/ai-service/dist/swagger/aiSwagger.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.aiSchemas = exports2.aiPaths = void 0;
    exports2.aiPaths = {
      "/api/v1/story-service/ai/summarize": {
        post: {
          summary: "Summarize text",
          description: "Generate a concise summary for the provided input text",
          operationId: "summarizeText",
          tags: ["AI"],
          security: [
            {
              bearerAuth: []
            }
          ],
          requestBody: {
            required: true,
            description: "Generate a concise summary for the provided input text. The model used is controlled by server configuration via the LLM_SUMMARIZE_MODEL environment variable. If not set, defaults to cohere.command-r-plus-v1:0. Model selection cannot be specified in the request body.",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/AiRequest" },
                examples: {
                  BasicRequest: {
                    value: {
                      inputText: "Long article text here..."
                    }
                  }
                }
              }
            }
          },
          responses: {
            "200": {
              description: "Summary generated successfully",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/AiSummarizeResponse" }
                }
              }
            },
            "400": {
              description: "Validation error",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" }
                }
              }
            },
            "401": {
              description: "Unauthorized",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" }
                }
              }
            },
            "500": {
              description: "Internal server error",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" }
                }
              }
            }
          }
        }
      },
      "/api/v1/story-service/ai/story": {
        post: {
          summary: "Generate story",
          description: "Produce a story based on the provided input text",
          operationId: "generateStory",
          tags: ["AI"],
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            description: "Produce a story based on the provided input text. The model used is controlled by server configuration via the LLM_STORY_MODEL environment variable. If not set, defaults to mistral.mistral-large-2402-v1:0. Model selection cannot be specified in the request body.",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/AiRequest" },
                examples: {
                  BasicRequest: {
                    value: {
                      inputText: "Create a story about a brave knight..."
                    }
                  }
                }
              }
            }
          },
          responses: {
            "200": {
              description: "Story generated successfully",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/AiStoryResponse" }
                }
              }
            },
            "400": {
              description: "Validation error",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" }
                }
              }
            },
            "401": {
              description: "Unauthorized",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" }
                }
              }
            },
            "500": {
              description: "Internal server error",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" }
                }
              }
            }
          }
        }
      },
      "/api/v1/story-service/ai/tags": {
        post: {
          summary: "Extract tags",
          description: "Generate tags from the provided input text",
          operationId: "extractTags",
          tags: ["AI"],
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            description: "Generate tags from the provided input text. The model used is controlled by server configuration via the LLM_TAGS_MODEL environment variable. If not set, defaults to cohere.command-r-v1:0. Model selection cannot be specified in the request body.",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/AiRequest" },
                examples: {
                  BasicRequest: {
                    value: {
                      inputText: "This article discusses artificial intelligence and machine learning."
                    }
                  }
                }
              }
            }
          },
          responses: {
            "200": {
              description: "Tags extracted successfully",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/AiTagsResponse" }
                }
              }
            },
            "400": {
              description: "Validation error",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" }
                }
              }
            },
            "401": {
              description: "Unauthorized",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" }
                }
              }
            },
            "500": {
              description: "Internal server error",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" }
                }
              }
            }
          }
        }
      }
    };
    exports2.aiSchemas = {
      AiRequest: {
        type: "object",
        required: ["inputText"],
        properties: {
          inputText: {
            type: "string",
            description: `The input text to process. Minimum length: LLM_MIN_INPUT_TEXT_LENGTH. Maximum length: LLM_MAX_INPUT_TEXT_LENGTH`,
            example: "Summarize this long article..."
          }
        }
      },
      AiMetadata: {
        type: "object",
        properties: {
          modelId: { type: "string", example: "cohere.command-r-plus-v1:0" },
          latencyMs: { type: "number", example: 1200 },
          usage: {
            type: "object",
            properties: {
              inputTokens: { type: "integer", example: 50 },
              outputTokens: { type: "integer", example: 25 },
              totalTokens: { type: "integer", example: 75 }
            }
          }
        }
      },
      AiSummarizeData: {
        type: "object",
        properties: {
          summary: {
            type: "string",
            example: "This is a concise summary of the provided content."
          }
        }
      },
      AiStoryData: {
        type: "object",
        properties: {
          title: { type: "string", example: "The Brave Knight" },
          story: {
            type: "string",
            example: "Once upon a time, a brave knight set out on a quest..."
          }
        }
      },
      AiTagsData: {
        type: "object",
        properties: {
          tags: {
            type: "array",
            items: { type: "string" },
            example: ["technology", "AI", "machine learning"]
          }
        }
      },
      AiSummarizeResponse: {
        type: "object",
        properties: {
          success: { type: "boolean", example: true },
          data: { $ref: "#/components/schemas/AiSummarizeData" },
          metadata: { $ref: "#/components/schemas/AiMetadata" }
        }
      },
      AiStoryResponse: {
        type: "object",
        properties: {
          success: { type: "boolean", example: true },
          data: { $ref: "#/components/schemas/AiStoryData" },
          metadata: { $ref: "#/components/schemas/AiMetadata" }
        }
      },
      AiTagsResponse: {
        type: "object",
        properties: {
          success: { type: "boolean", example: true },
          data: { $ref: "#/components/schemas/AiTagsData" },
          metadata: { $ref: "#/components/schemas/AiMetadata" }
        }
      }
    };
  }
});

// libs/ai-service/dist/index.js
var require_dist9 = __commonJS({
  "libs/ai-service/dist/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.aiSchemas = exports2.aiPaths = exports2.defaultBedrockService = void 0;
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_LLMTypes(), exports2);
    tslib_1.__exportStar(require_LLMInterface(), exports2);
    tslib_1.__exportStar(require_LLMConfig(), exports2);
    tslib_1.__exportStar(require_BedrockService(), exports2);
    var createBedrockService_1 = require_createBedrockService();
    Object.defineProperty(exports2, "defaultBedrockService", { enumerable: true, get: function() {
      return createBedrockService_1.defaultBedrockService;
    } });
    var aiSwagger_1 = require_aiSwagger();
    Object.defineProperty(exports2, "aiPaths", { enumerable: true, get: function() {
      return aiSwagger_1.aiPaths;
    } });
    Object.defineProperty(exports2, "aiSchemas", { enumerable: true, get: function() {
      return aiSwagger_1.aiSchemas;
    } });
  }
});

// libs/messaging/dist/dtos/CreateMessageDto.js
var require_CreateMessageDto = __commonJS({
  "libs/messaging/dist/dtos/CreateMessageDto.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// libs/messaging/dist/dtos/UpdateMessageDto.js
var require_UpdateMessageDto = __commonJS({
  "libs/messaging/dist/dtos/UpdateMessageDto.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// libs/messaging/dist/dtos/index.js
var require_dtos3 = __commonJS({
  "libs/messaging/dist/dtos/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_CreateMessageDto(), exports2);
    tslib_1.__exportStar(require_UpdateMessageDto(), exports2);
  }
});

// libs/messaging/dist/interfaces/IMessageData.js
var require_IMessageData = __commonJS({
  "libs/messaging/dist/interfaces/IMessageData.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// libs/messaging/dist/interfaces/IMessageFactory.js
var require_IMessageFactory = __commonJS({
  "libs/messaging/dist/interfaces/IMessageFactory.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// libs/messaging/dist/interfaces/IMessageHookFactory.js
var require_IMessageHookFactory = __commonJS({
  "libs/messaging/dist/interfaces/IMessageHookFactory.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// libs/messaging/dist/interfaces/IMessageService.js
var require_IMessageService = __commonJS({
  "libs/messaging/dist/interfaces/IMessageService.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// libs/messaging/dist/interfaces/comment-notifications/ICommentMessageData.js
var require_ICommentMessageData = __commonJS({
  "libs/messaging/dist/interfaces/comment-notifications/ICommentMessageData.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// libs/messaging/dist/interfaces/comment-notifications/ICommentMessageDataPayload.js
var require_ICommentMessageDataPayload = __commonJS({
  "libs/messaging/dist/interfaces/comment-notifications/ICommentMessageDataPayload.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// libs/messaging/dist/interfaces/comment-notifications/index.js
var require_comment_notifications = __commonJS({
  "libs/messaging/dist/interfaces/comment-notifications/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_ICommentMessageData(), exports2);
    tslib_1.__exportStar(require_ICommentMessageDataPayload(), exports2);
  }
});

// libs/messaging/dist/interfaces/pitch-notifications/IPitchMessageData.js
var require_IPitchMessageData = __commonJS({
  "libs/messaging/dist/interfaces/pitch-notifications/IPitchMessageData.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// libs/messaging/dist/interfaces/pitch-notifications/IPitchMessageDataPayload.js
var require_IPitchMessageDataPayload = __commonJS({
  "libs/messaging/dist/interfaces/pitch-notifications/IPitchMessageDataPayload.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// libs/messaging/dist/interfaces/pitch-notifications/index.js
var require_pitch_notifications = __commonJS({
  "libs/messaging/dist/interfaces/pitch-notifications/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_IPitchMessageData(), exports2);
    tslib_1.__exportStar(require_IPitchMessageDataPayload(), exports2);
  }
});

// libs/messaging/dist/interfaces/index.js
var require_interfaces = __commonJS({
  "libs/messaging/dist/interfaces/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_IMessageData(), exports2);
    tslib_1.__exportStar(require_IMessageFactory(), exports2);
    tslib_1.__exportStar(require_IMessageHookFactory(), exports2);
    tslib_1.__exportStar(require_IMessageService(), exports2);
    tslib_1.__exportStar(require_comment_notifications(), exports2);
    tslib_1.__exportStar(require_pitch_notifications(), exports2);
  }
});

// libs/messaging/dist/repositories/IMessageRepository.js
var require_IMessageRepository = __commonJS({
  "libs/messaging/dist/repositories/IMessageRepository.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// libs/messaging/dist/repositories/MessageRepository.js
var require_MessageRepository = __commonJS({
  "libs/messaging/dist/repositories/MessageRepository.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.MessageRepository = void 0;
    var database_models_1 = require_dist3();
    var MessageRepository3 = class {
      async create(messageData, userId, session) {
        const data = {
          ...messageData,
          createdBy: userId
        };
        const [message] = await database_models_1.Message.create([data], { session });
        return message;
      }
      async update(id, updateData, userId, session) {
        return await database_models_1.Message.findByIdAndUpdate(id, updateData, {
          new: true,
          session
        }).exec();
      }
      async markAsSeen(messageId, recipientId) {
        return await database_models_1.Message.findOneAndUpdate({
          _id: messageId,
          "recipients.recipientId": recipientId
        }, {
          $set: {
            "recipients.$.seen": true,
            "recipients.$.seenAt": /* @__PURE__ */ new Date()
          }
        }, { new: true }).exec();
      }
      async findUnpublishedMessages(limit = 100) {
        return await database_models_1.Message.find({
          eventPublished: false,
          permanentError: false
        }).sort({ createdAt: 1 }).limit(limit).exec();
      }
      /**
       * Find authorization-related fields for a message
       * Used by permission middleware to check recipients
       */
      async findAuthorizationFields(id) {
        const message = await database_models_1.Message.findById(id).select("createdBy recipients").lean().exec();
        if (!message) {
          return {};
        }
        return {
          createdBy: message.createdBy,
          recipients: message.recipients.map((r) => r.recipientId)
        };
      }
    };
    exports2.MessageRepository = MessageRepository3;
  }
});

// libs/messaging/dist/repositories/index.js
var require_repositories3 = __commonJS({
  "libs/messaging/dist/repositories/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_IMessageRepository(), exports2);
    tslib_1.__exportStar(require_MessageRepository(), exports2);
  }
});

// libs/messaging/dist/services/MessageService.js
var require_MessageService = __commonJS({
  "libs/messaging/dist/services/MessageService.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.MessageService = void 0;
    var http_errors_1 = require_dist();
    var MessageService3 = class {
      messageRepository;
      messageHookFactory;
      logger;
      constructor(messageRepository3, messageHookFactory3, logger2) {
        this.messageRepository = messageRepository3;
        this.messageHookFactory = messageHookFactory3;
        this.logger = logger2;
      }
      handleServiceError(error, errorMessage) {
        this.logger.error(errorMessage, error);
        if (error instanceof http_errors_1.BaseError) {
          throw error;
        }
        const message = error instanceof Error ? error.message : "Unknown error";
        throw new http_errors_1.InternalServerError(errorMessage, message);
      }
      async createMessageInternal(messageData, userId, session) {
        try {
          return await this.messageRepository.create(messageData, userId, session);
        } catch (error) {
          this.handleServiceError(error, "Error creating message");
        }
      }
      async createMessage(data, session) {
        try {
          const factory = this.messageHookFactory.getMessageFactory(data);
          const messageData = factory.createMessageData(data);
          await this.createMessageInternal(messageData, data.actionDoneBy, session);
          this.logger.info(`Message created for event ${data.eventType}`);
        } catch (error) {
          this.handleServiceError(error, "Error creating message");
        }
      }
      async updateMessage(id, updateData, userId, session) {
        try {
          return await this.messageRepository.update(id, updateData, userId, session);
        } catch (error) {
          this.handleServiceError(error, `Error updating message with id: ${id}`);
        }
      }
      async markMessageAsSeen(markSeenData) {
        try {
          const { messageId, recipientId } = markSeenData;
          const result = await this.messageRepository.markAsSeen(messageId, recipientId);
          if (!result) {
            throw new http_errors_1.NotFoundError("Message not found or recipient not found in message");
          }
          return result;
        } catch (error) {
          this.handleServiceError(error, `Error marking message as seen: ${markSeenData.messageId}`);
        }
      }
      async getUnpublishedMessages(limit) {
        try {
          return await this.messageRepository.findUnpublishedMessages(limit);
        } catch (error) {
          this.handleServiceError(error, "Error getting unpublished messages");
        }
      }
      async publishMessage(messageId, userId, session) {
        try {
          const updateData = {
            eventPublished: true,
            eventPublishedAt: /* @__PURE__ */ new Date()
          };
          const result = await this.messageRepository.update(messageId, updateData, userId, session);
          if (!result) {
            throw new http_errors_1.NotFoundError("Message not found");
          }
          this.logger.info(`Message published successfully: ${messageId}`);
          return result;
        } catch (error) {
          this.handleServiceError(error, `Error publishing message: ${messageId}`);
        }
      }
      async markMessageWithError(messageId, error, userId, isPermanent = false, session) {
        try {
          const updateData = {
            error,
            permanentError: isPermanent
          };
          const result = await this.messageRepository.update(messageId, updateData, userId, session);
          if (!result) {
            throw new http_errors_1.NotFoundError("Message not found");
          }
          this.logger.warn(`Message marked with error: ${messageId} - ${error}`);
          return result;
        } catch (error2) {
          this.handleServiceError(error2, `Error marking message with error: ${messageId}`);
        }
      }
    };
    exports2.MessageService = MessageService3;
  }
});

// libs/messaging/dist/services/MessageHookFactory.js
var require_MessageHookFactory = __commonJS({
  "libs/messaging/dist/services/MessageHookFactory.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.MessageHookFactory = void 0;
    var MessageHookFactory3 = class {
      factories = [];
      constructor(factories) {
        this.factories = factories;
      }
      getMessageFactory(data) {
        const factory = this.factories.find((f) => f.supportsMessageType(data));
        if (!factory) {
          throw new Error(`No message factory found for message type: ${data.eventType}`);
        }
        return factory;
      }
    };
    exports2.MessageHookFactory = MessageHookFactory3;
  }
});

// libs/messaging/dist/utils/stripHtmlTags.js
var require_stripHtmlTags = __commonJS({
  "libs/messaging/dist/utils/stripHtmlTags.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.stripHtmlTags = stripHtmlTags;
    var tslib_1 = require("tslib");
    var cheerio2 = tslib_1.__importStar(require("cheerio"));
    var logger_1 = require_dist2();
    function stripHtmlTags(htmlContent) {
      if (!htmlContent || typeof htmlContent !== "string") {
        return "";
      }
      try {
        const $ = cheerio2.load(htmlContent);
        return $.text().replace(/\s+/g, " ").trim();
      } catch (error) {
        logger_1.logger.warn("Failed to strip HTML tags using cheerio, falling back to regex", {
          error
        });
        return htmlContent.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
      }
    }
  }
});

// libs/messaging/dist/utils/generateCommentDeepLink.js
var require_generateCommentDeepLink = __commonJS({
  "libs/messaging/dist/utils/generateCommentDeepLink.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.generateCommentDeepLink = generateCommentDeepLink;
    var database_models_1 = require_dist3();
    function generateCommentDeepLink(params) {
      const { entityType, entityId, commentId, parentCommentId, storyId } = params;
      const hashFragment = parentCommentId ? `#${commentId}_${parentCommentId}` : `#${commentId}`;
      switch (entityType) {
        case database_models_1.COMMENT_ENTITY_TYPE.STORY:
          return `/stories/${entityId}${hashFragment}`;
        case database_models_1.COMMENT_ENTITY_TYPE.PITCH:
          return `/pitches/${entityId}${hashFragment}`;
        case database_models_1.COMMENT_ENTITY_TYPE.DISTRIBUTION_BUNDLE:
          if (!storyId) {
            throw new Error("storyId is required for DistributionBundle deep links");
          }
          return `/stories/${storyId}/distributionBundle/${entityId}${hashFragment}`;
        case database_models_1.COMMENT_ENTITY_TYPE.BROADCAST_BUNDLE:
          if (!storyId) {
            throw new Error("storyId is required for BroadcastBundle deep links");
          }
          return `/stories/${storyId}/broadcastBundle/${entityId}${hashFragment}`;
        default:
          throw new Error(`Unsupported entity type: ${entityType}`);
      }
    }
  }
});

// libs/messaging/dist/services/CommentMessageFactory.js
var require_CommentMessageFactory = __commonJS({
  "libs/messaging/dist/services/CommentMessageFactory.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.CommentMessageFactory = void 0;
    var database_models_1 = require_dist3();
    var stripHtmlTags_1 = require_stripHtmlTags();
    var generateCommentDeepLink_1 = require_generateCommentDeepLink();
    var PAYLOAD_VERSION = "1.0";
    var CONTENT_PREVIEW_LENGTH = 200;
    var CommentMessageFactory2 = class {
      getDeliveryChannelsForEvent;
      constructor(getDeliveryChannelsForEvent2) {
        this.getDeliveryChannelsForEvent = getDeliveryChannelsForEvent2;
      }
      getRecipients(eventType, data) {
        const { comment } = data;
        switch (eventType) {
          case database_models_1.EVENT_TYPE.COMMENT_MENTIONED: {
            return (comment.mentions || []).filter((userId) => userId !== comment.createdBy);
          }
          case database_models_1.EVENT_TYPE.COMMENT_CREATED: {
            const mentionedUsers = comment.mentions || [];
            const recipients = data.additionalRecipients || [];
            return recipients.filter((userId) => userId !== comment.createdBy && !mentionedUsers.includes(userId));
          }
          default:
            return [];
        }
      }
      createPayload(eventType, data) {
        const { comment, storyId, metadata } = data;
        const contentPreview = (0, stripHtmlTags_1.stripHtmlTags)(comment.content).substring(0, CONTENT_PREVIEW_LENGTH);
        const deepLink = (0, generateCommentDeepLink_1.generateCommentDeepLink)({
          entityType: comment.entityType,
          entityId: String(comment.entityId),
          commentId: String(comment._id),
          parentCommentId: comment.parentCommentId ? String(comment.parentCommentId) : void 0,
          storyId
        });
        const parent = metadata?.parent ? {
          entityId: metadata.parent.entityId,
          entityType: metadata.parent.entityType,
          entitySlug: metadata.parent.entitySlug
        } : void 0;
        const baseData = {
          version: PAYLOAD_VERSION,
          commentId: comment._id,
          entityType: comment.entityType,
          entityId: String(comment.entityId),
          entitySlug: metadata?.entitySlug || "",
          parentCommentId: comment.parentCommentId ? String(comment.parentCommentId) : void 0,
          contentPreview,
          deepLink,
          timestamp: /* @__PURE__ */ new Date(),
          eventType,
          eventDomain: database_models_1.EVENT_DOMAIN.COMMENT,
          parent
        };
        switch (eventType) {
          case database_models_1.EVENT_TYPE.COMMENT_MENTIONED: {
            const mentionPayload = {
              ...baseData,
              mentionedBy: data.actionDoneBy
            };
            return mentionPayload;
          }
          case database_models_1.EVENT_TYPE.COMMENT_CREATED: {
            const createPayload = {
              ...baseData,
              createdBy: data.actionDoneBy
            };
            return createPayload;
          }
          default:
            throw new Error(`Unsupported event type: ${eventType}`);
        }
      }
      createCommentMessageData(eventType, data) {
        const payload = this.createPayload(eventType, data);
        const recipients = this.getRecipients(eventType, data);
        const deliveryChannels = this.getDeliveryChannelsForEvent(eventType);
        const serializedPayload = JSON.stringify(payload);
        return {
          eventDomain: database_models_1.EVENT_DOMAIN.COMMENT,
          eventType,
          eventSourceId: String(data.comment._id),
          recipients: recipients.map((recipientId) => ({
            recipientId,
            seen: false
          })),
          sender: database_models_1.SENDER.USER,
          deliveryTypes: deliveryChannels,
          payload: serializedPayload
        };
      }
      // Implementation of IMessageFactory interface
      createMessageData(data) {
        const commentData = data;
        return this.createCommentMessageData(data.eventType, commentData);
      }
      supportsMessageType(data) {
        const commentData = data;
        return commentData.comment !== void 0 && this.isCommentEventType(data.eventType);
      }
      isCommentEventType(eventType) {
        const commentEventTypes = Object.values(database_models_1.EVENT_TYPE).filter((type) => type.startsWith(database_models_1.EVENT_DOMAIN.COMMENT));
        return commentEventTypes.includes(eventType);
      }
    };
    exports2.CommentMessageFactory = CommentMessageFactory2;
  }
});

// libs/messaging/dist/services/PitchMessageFactory.js
var require_PitchMessageFactory = __commonJS({
  "libs/messaging/dist/services/PitchMessageFactory.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.PitchMessageFactory = void 0;
    var database_models_1 = require_dist3();
    var PAYLOAD_VERSION = "1.0";
    var PitchMessageFactory2 = class {
      getDeliveryChannelsForEvent;
      constructor(getDeliveryChannelsForEvent2) {
        this.getDeliveryChannelsForEvent = getDeliveryChannelsForEvent2;
      }
      getRecipients(eventType, data) {
        const { pitch } = data;
        switch (eventType) {
          case database_models_1.EVENT_TYPE.PITCH_REQUEST_APPROVAL:
            return [pitch.approver];
          case database_models_1.EVENT_TYPE.PITCH_REQUEST_CHANGES:
            return [pitch.submittedBy || pitch.createdBy];
          case database_models_1.EVENT_TYPE.PITCH_APPROVED: {
            const approvedData = data;
            const recipients = [pitch.submittedBy || pitch.createdBy];
            if (approvedData.actionData.assignedTo && approvedData.actionData.assignedTo !== (pitch.submittedBy || pitch.createdBy)) {
              recipients.push(approvedData.actionData.assignedTo);
            }
            return recipients;
          }
          case database_models_1.EVENT_TYPE.PITCH_REJECTED:
            return [pitch.submittedBy || pitch.createdBy];
          case database_models_1.EVENT_TYPE.PITCH_APPROVER_CHANGED: {
            const approverChangedData = data;
            return [
              pitch.submittedBy || pitch.createdBy,
              approverChangedData.actionData.newApprover
            ];
          }
          case database_models_1.EVENT_TYPE.PITCH_MODIFIED: {
            const pitchCreator = pitch.submittedBy || pitch.createdBy;
            if (data.actionDoneBy === pitchCreator) {
              return [pitch.approver];
            } else if (data.actionDoneBy === pitch.approver) {
              return [pitchCreator];
            } else {
              return [pitchCreator];
            }
          }
          case database_models_1.EVENT_TYPE.PITCH_DECISION_COMMENT_ADDED: {
            const recipientId = data.actionDoneBy === pitch.approver ? pitch.submittedBy || pitch.createdBy : pitch.approver;
            return [recipientId];
          }
          default:
            return [];
        }
      }
      createPayload(eventType, data) {
        const baseData = {
          version: PAYLOAD_VERSION,
          pitchId: data.pitch._id,
          slug: data.pitch.slug,
          timestamp: /* @__PURE__ */ new Date(),
          eventType,
          eventDomain: database_models_1.EVENT_DOMAIN.PITCH
        };
        switch (eventType) {
          case database_models_1.EVENT_TYPE.PITCH_REQUEST_APPROVAL: {
            return {
              ...baseData,
              approver: data.pitch.approver,
              submittedBy: data.actionDoneBy,
              submittedAt: (/* @__PURE__ */ new Date()).toISOString()
            };
          }
          case database_models_1.EVENT_TYPE.PITCH_REQUEST_CHANGES: {
            const changesData = data;
            return {
              ...baseData,
              submittedBy: data.pitch.submittedBy || data.pitch.createdBy,
              changeRequestedBy: data.actionDoneBy,
              changeRequestedAt: (/* @__PURE__ */ new Date()).toISOString(),
              requestedChanges: changesData.actionData.requestedChanges
            };
          }
          case database_models_1.EVENT_TYPE.PITCH_APPROVED: {
            const approvedData = data;
            return {
              ...baseData,
              submittedBy: data.pitch.submittedBy || data.pitch.createdBy,
              approvedBy: data.actionDoneBy,
              approvedAt: (/* @__PURE__ */ new Date()).toISOString(),
              storyId: approvedData.actionData.storyId,
              assignedTo: approvedData.actionData.assignedTo
            };
          }
          case database_models_1.EVENT_TYPE.PITCH_REJECTED: {
            const rejectedData = data;
            return {
              ...baseData,
              submittedBy: data.pitch.submittedBy || data.pitch.createdBy,
              rejectedBy: data.actionDoneBy,
              rejectedAt: (/* @__PURE__ */ new Date()).toISOString(),
              rejectionReason: rejectedData.actionData.rejectionReason
            };
          }
          case database_models_1.EVENT_TYPE.PITCH_APPROVER_CHANGED: {
            const approverChangedData = data;
            return {
              ...baseData,
              submittedBy: data.pitch.submittedBy || data.pitch.createdBy,
              approver: approverChangedData.actionData.newApprover
            };
          }
          case database_models_1.EVENT_TYPE.PITCH_MODIFIED: {
            const modifiedData = data;
            return {
              ...baseData,
              changes: modifiedData.actionData.changes.map((change) => ({
                property: change.property,
                oldValue: change.oldValue,
                newValue: change.newValue
              })),
              submittedBy: data.pitch.submittedBy || data.pitch.createdBy,
              approver: data.pitch.approver
            };
          }
          case database_models_1.EVENT_TYPE.PITCH_DECISION_COMMENT_ADDED: {
            const commentData = data;
            return {
              ...baseData,
              commentAddedBy: data.actionDoneBy,
              commentAddedAt: (/* @__PURE__ */ new Date()).toISOString(),
              comment: commentData.actionData.comment
            };
          }
          default:
            throw new Error(`Unsupported event type: ${eventType}`);
        }
      }
      createPitchMessageData(eventType, data) {
        const payload = this.createPayload(eventType, data);
        const recipients = this.getRecipients(eventType, data);
        const deliveryChannels = this.getDeliveryChannelsForEvent(eventType);
        const serializedPayload = JSON.stringify(payload);
        return {
          eventDomain: database_models_1.EVENT_DOMAIN.PITCH,
          eventType,
          eventSourceId: data.pitch._id,
          recipients: recipients.map((recipientId) => ({
            recipientId,
            seen: false
          })),
          sender: database_models_1.SENDER.USER,
          deliveryTypes: deliveryChannels,
          payload: serializedPayload
        };
      }
      // Implementation of IMessageFactory interface
      createMessageData(data) {
        const pitchData = data;
        return this.createPitchMessageData(data.eventType, pitchData);
      }
      supportsMessageType(data) {
        const pitchData = data;
        return database_models_1.EVENT_DOMAIN.PITCH in pitchData && pitchData.pitch !== void 0 && this.isPitchEventType(data.eventType);
      }
      isPitchEventType(eventType) {
        const pitchEventTypes = Object.values(database_models_1.EVENT_TYPE).filter((type) => type.startsWith(database_models_1.EVENT_DOMAIN.PITCH));
        return pitchEventTypes.includes(eventType);
      }
    };
    exports2.PitchMessageFactory = PitchMessageFactory2;
  }
});

// libs/messaging/dist/services/index.js
var require_services4 = __commonJS({
  "libs/messaging/dist/services/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_MessageService(), exports2);
    tslib_1.__exportStar(require_MessageHookFactory(), exports2);
    tslib_1.__exportStar(require_CommentMessageFactory(), exports2);
    tslib_1.__exportStar(require_PitchMessageFactory(), exports2);
  }
});

// libs/messaging/dist/index.js
var require_dist10 = __commonJS({
  "libs/messaging/dist/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_dtos3(), exports2);
    tslib_1.__exportStar(require_interfaces(), exports2);
    tslib_1.__exportStar(require_repositories3(), exports2);
    tslib_1.__exportStar(require_services4(), exports2);
    tslib_1.__exportStar(require_stripHtmlTags(), exports2);
  }
});

// libs/ampp/dist/config/AmppConfig.js
var require_AmppConfig = __commonJS({
  "libs/ampp/dist/config/AmppConfig.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.defaultAmppConfig = void 0;
    exports2.createAmppConfig = createAmppConfig;
    function createAmppConfig(env) {
      const platformUrl = env.AMPP_PLATFORM_URL || "";
      return {
        platformUrl,
        apiKey: env.AMPP_API_KEY,
        identityProviderUrl: env.AMPP_IDENTITY_PROVIDER_URL || `${platformUrl}/identity`,
        implicitFlowClientId: env.AMPP_IMPLICIT_FLOW_CLIENT_ID,
        implicitFlowUsername: env.AMPP_IMPLICIT_FLOW_USERNAME,
        implicitFlowPassword: env.AMPP_IMPLICIT_FLOW_PASSWORD,
        implicitFlowScope: env.AMPP_IMPLICIT_FLOW_SCOPE || "platform admin.secrets",
        // Asset service URLs - use explicit env vars or construct from platform URL
        amppSearchApiUrl: env.AMPP_SEARCH_API_URL || `${platformUrl}/api/v1/search`,
        amppEssenceApiUrl: env.AMPP_ESSENCE_API_URL || `${platformUrl}/api/store/essence-ref/v1`,
        amppFolderApiUrl: env.AMPP_FOLDER_API_URL || `${platformUrl}/api/v1/store/folder`
      };
    }
    exports2.defaultAmppConfig = createAmppConfig(process.env);
  }
});

// libs/ampp/dist/auth/ClientCredentialsProvider.js
var require_ClientCredentialsProvider = __commonJS({
  "libs/ampp/dist/auth/ClientCredentialsProvider.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.ClientCredentialsProvider = void 0;
    var tslib_1 = require("tslib");
    var axios_1 = tslib_1.__importDefault(require("axios"));
    var AmppConfig_1 = require_AmppConfig();
    var logger_1 = require_dist2();
    var ClientCredentialsProvider = class {
      accessToken = null;
      tokenExpiry = null;
      tokenPromise = null;
      config;
      logger;
      constructor(config2, logger2) {
        this.config = config2 || AmppConfig_1.defaultAmppConfig;
        this.logger = logger2 || (0, logger_1.createDefaultLogger)();
      }
      async getToken() {
        if (this.accessToken && this.tokenExpiry && Date.now() < this.tokenExpiry) {
          return this.accessToken;
        }
        if (this.tokenPromise) {
          return await this.tokenPromise;
        }
        this.tokenPromise = this.fetchToken();
        return await this.tokenPromise;
      }
      async refreshToken() {
        this.resetToken();
        return await this.getToken();
      }
      resetToken() {
        this.accessToken = null;
        this.tokenExpiry = null;
        this.tokenPromise = null;
      }
      async fetchToken() {
        try {
          if (!this.config.apiKey) {
            throw new Error("AMPP API key is not configured. Please set AMPP_API_KEY environment variable.");
          }
          const tokenUrl = this.config.identityProviderUrl ? `${this.config.identityProviderUrl}/connect/token` : `${this.config.platformUrl}/identity/connect/token`;
          this.logger?.info(`Fetching new AMPP access token from ${tokenUrl}`);
          const response = await axios_1.default.post(tokenUrl, new URLSearchParams({
            grant_type: "client_credentials",
            scope: "platform"
          }), {
            headers: {
              Authorization: `Basic ${this.config.apiKey}`,
              "Content-Type": "application/x-www-form-urlencoded"
            }
          });
          this.accessToken = response.data.access_token;
          this.tokenExpiry = Date.now() + (response.data.expires_in - 30) * 1e3;
          this.logger?.info("Successfully obtained new AMPP access token");
          return this.accessToken;
        } catch (error) {
          if (axios_1.default.isAxiosError(error)) {
            const axiosError = error;
            this.logger?.error(`Error fetching AMPP access token: ${axiosError.response?.status} ${axiosError.response?.statusText}`, axiosError.response?.data);
          } else {
            this.logger?.error("Error fetching AMPP access token:", error);
          }
          this.accessToken = null;
          this.tokenExpiry = null;
          throw error;
        } finally {
          this.tokenPromise = null;
        }
      }
    };
    exports2.ClientCredentialsProvider = ClientCredentialsProvider;
  }
});

// libs/ampp/dist/auth/ImplicitFlowProvider.js
var require_ImplicitFlowProvider = __commonJS({
  "libs/ampp/dist/auth/ImplicitFlowProvider.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.ImplicitFlowProvider = void 0;
    var tslib_1 = require("tslib");
    var axios_1 = tslib_1.__importDefault(require("axios"));
    var cheerio2 = tslib_1.__importStar(require("cheerio"));
    var AmppConfig_1 = require_AmppConfig();
    var logger_1 = require_dist2();
    var ImplicitFlowProvider = class {
      accessToken = null;
      tokenExpiry = null;
      tokenPromise = null;
      config;
      logger;
      constructor(config2, logger2) {
        this.config = config2 || AmppConfig_1.defaultAmppConfig;
        this.logger = logger2 || (0, logger_1.createDefaultLogger)();
      }
      async getToken() {
        if (this.accessToken && this.tokenExpiry && Date.now() < this.tokenExpiry) {
          return this.accessToken;
        }
        if (this.tokenPromise) {
          return await this.tokenPromise;
        }
        this.tokenPromise = this.fetchToken();
        return await this.tokenPromise;
      }
      async refreshToken() {
        this.resetToken();
        return await this.getToken();
      }
      resetToken() {
        this.accessToken = null;
        this.tokenExpiry = null;
        this.tokenPromise = null;
      }
      parseSetCookieHeader(setCookieHeader) {
        const firstCookie = setCookieHeader.split(",")[0];
        const parts = firstCookie.split(";").map((part) => part.trim());
        const [name, value] = parts[0].split("=");
        const cookie = {
          name,
          value
        };
        for (let i = 1; i < parts.length; i++) {
          const [key, val] = parts[i].split("=");
          if (key.toLowerCase() === "path") {
            cookie.path = val;
          }
        }
        return cookie;
      }
      extractTokenFromFragment(fragment) {
        const params = new URLSearchParams(fragment.replace("#", ""));
        return params.get("access_token");
      }
      extractRequestVerificationToken(html) {
        const $ = cheerio2.load(html);
        let token = $('input[name="__RequestVerificationToken"]').val();
        if (!token) {
          token = $('input[name*="RequestVerificationToken" i]').val();
        }
        if (!token) {
          throw new Error("Could not find request verification token in HTML");
        }
        return token;
      }
      async handleLoginResponse(loginResponse, antiForgeryCookie, scope) {
        this.logger?.debug(`Login response status: ${loginResponse.status}`);
        if (loginResponse.status === 400) {
          const errorText = loginResponse.data;
          this.logger?.error(`Login failed with 400 Bad Request: ${errorText}`);
          return null;
        }
        if (loginResponse.status === 302) {
          const location = loginResponse.headers.location;
          this.logger?.debug(`Login redirected to: ${location}`);
          if (location && location.includes("/identity/connect/authorize/callback")) {
            return await this.handleAuthCallback(location, antiForgeryCookie, loginResponse);
          } else if (location && location.includes("/identity/consent")) {
            return await this.handleConsent(location, antiForgeryCookie, loginResponse, scope);
          } else if (location) {
            return this.extractTokenFromLocation(location);
          }
        }
        this.logger?.error(`Unexpected login response status: ${loginResponse.status}`);
        return null;
      }
      async handleAuthCallback(location, antiForgeryCookie, loginResponse) {
        const fullCallbackUrl = location.startsWith("http") ? location : `${this.config.platformUrl}${location}`;
        this.logger?.debug(`Following callback redirect to: ${fullCallbackUrl}`);
        let callbackCookieHeader = "";
        if (antiForgeryCookie) {
          callbackCookieHeader = `${antiForgeryCookie.name}=${antiForgeryCookie.value}`;
        }
        const loginCookies = loginResponse.headers["set-cookie"];
        if (loginCookies) {
          const cookieParts = Array.isArray(loginCookies) ? loginCookies : loginCookies.split(",");
          for (const cookiePart of cookieParts) {
            const cookie = this.parseSetCookieHeader(cookiePart.trim());
            if (callbackCookieHeader)
              callbackCookieHeader += "; ";
            callbackCookieHeader += `${cookie.name}=${cookie.value}`;
          }
        }
        try {
          const callbackResponse = await axios_1.default.get(fullCallbackUrl, {
            headers: {
              "User-Agent": "Mozilla/5.0",
              Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
              Cookie: callbackCookieHeader
            },
            maxRedirects: 0,
            validateStatus: (status) => status === 302 || status === 301
          });
          if (callbackResponse.status === 302) {
            const finalLocation = callbackResponse.headers.location;
            return this.extractTokenFromLocation(finalLocation);
          }
        } catch (error) {
          if (axios_1.default.isAxiosError(error) && error.response?.status === 302) {
            const finalLocation = error.response.headers.location;
            return this.extractTokenFromLocation(finalLocation);
          }
          throw error;
        }
        return null;
      }
      async handleConsent(location, antiForgeryCookie, loginResponse, scope) {
        const loginCookies = loginResponse.headers["set-cookie"];
        let cookieHeader = "";
        if (antiForgeryCookie) {
          cookieHeader = `${antiForgeryCookie.name}=${antiForgeryCookie.value}`;
        }
        if (loginCookies) {
          const cookies = Array.isArray(loginCookies) ? loginCookies : [loginCookies];
          for (const cookieStr of cookies) {
            const newCookie = this.parseSetCookieHeader(cookieStr);
            if (cookieHeader)
              cookieHeader += "; ";
            cookieHeader += `${newCookie.name}=${newCookie.value}`;
          }
        }
        const consentUrl = `${this.config.platformUrl}${location}`;
        const consentPageResponse = await axios_1.default.get(consentUrl, {
          headers: {
            Cookie: cookieHeader
          }
        });
        const consentPageText = consentPageResponse.data;
        const consentToken = this.extractRequestVerificationToken(consentPageText);
        const consentReturnUrl = new URL(consentUrl).searchParams.get("ReturnUrl") || "";
        const consentBody = new URLSearchParams({
          ReturnUrl: consentReturnUrl,
          ScopesConsented: scope,
          button: "yes",
          __RequestVerificationToken: consentToken,
          RememberConsent: "false"
        });
        try {
          const consentSubmitResponse = await axios_1.default.post(`${this.config.platformUrl}/identity/consent`, consentBody, {
            headers: {
              "Cache-Control": "max-age=0",
              DNT: "1",
              Origin: this.config.platformUrl,
              "Upgrade-Insecure-Requests": "1",
              Referer: consentUrl,
              "Content-Type": "application/x-www-form-urlencoded",
              Cookie: cookieHeader
            },
            maxRedirects: 0,
            validateStatus: (status) => status === 302
          });
          const finalLocation = consentSubmitResponse.headers.location;
          return this.extractTokenFromLocation(finalLocation);
        } catch (error) {
          if (axios_1.default.isAxiosError(error) && error.response?.status === 302) {
            const finalLocation = error.response.headers.location;
            return this.extractTokenFromLocation(finalLocation);
          }
          throw error;
        }
      }
      extractTokenFromLocation(location) {
        if (location && location.includes("#")) {
          const urlParts = location.split("#");
          if (urlParts.length > 1) {
            const token = this.extractTokenFromFragment(urlParts[1]);
            if (token) {
              this.accessToken = token;
              this.tokenExpiry = Date.now() + 3600 * 1e3;
              this.logger?.info("Successfully obtained access token from implicit flow");
              return token;
            }
          }
        }
        return null;
      }
      async fetchToken() {
        try {
          if (!this.config.implicitFlowClientId || !this.config.implicitFlowUsername || !this.config.implicitFlowPassword) {
            throw new Error("AMPP implicit flow configuration is missing. Please set implicitFlowClientId, implicitFlowUsername, and implicitFlowPassword.");
          }
          const clientId = this.config.implicitFlowClientId;
          const username = this.config.implicitFlowUsername;
          const password = this.config.implicitFlowPassword;
          const scope = this.config.implicitFlowScope || "platform admin.secrets";
          const redirectUri = `${this.config.platformUrl}/identity/swagger/`;
          const authUrl = `${this.config.platformUrl}/identity/connect/authorize`;
          const authQuery = new URLSearchParams({
            response_type: "token",
            redirect_uri: redirectUri,
            realm: "1",
            client_id: clientId,
            scope,
            state: "oauth2",
            nonce: "123"
          });
          this.logger?.info(`Making initial auth request to: ${authUrl}?${authQuery}`);
          try {
            const authResponse = await axios_1.default.get(`${authUrl}?${authQuery}`, {
              headers: {
                DNT: "1",
                Referer: redirectUri,
                "Upgrade-Insecure-Requests": "1"
              },
              maxRedirects: 0,
              validateStatus: (status) => status >= 200 && status < 400
            });
            if (authResponse.status === 302 || authResponse.status === 301) {
              return await this.handleRedirectFlow(authResponse, username, password, scope);
            }
            if (authResponse.status === 200) {
              return await this.handleDirectLogin(authResponse, username, password, scope);
            }
          } catch (error) {
            if (axios_1.default.isAxiosError(error) && (error.response?.status === 302 || error.response?.status === 301)) {
              return await this.handleRedirectFlow(error.response, username, password, scope);
            }
            throw error;
          }
          throw new Error(`Failed to call connect/authorize`);
        } catch (error) {
          this.logger?.error("Error fetching implicit flow token:", error);
          this.accessToken = null;
          this.tokenExpiry = null;
          throw error;
        } finally {
          this.tokenPromise = null;
        }
      }
      async handleRedirectFlow(authResponse, username, password, scope) {
        const location = authResponse.headers.location;
        if (!location) {
          throw new Error("No redirect location provided");
        }
        const fullLocationUrl = location.startsWith("http") ? location : `${this.config.platformUrl}${location}`;
        const redirectResponse = await axios_1.default.get(fullLocationUrl, {
          headers: {
            DNT: "1",
            "Upgrade-Insecure-Requests": "1"
          }
        });
        const redirectText = redirectResponse.data;
        const requestVerificationToken = this.extractRequestVerificationToken(redirectText);
        const $ = cheerio2.load(redirectText);
        const returnUrlValue = $('input[name="ReturnUrl"]').val();
        let cookieHeader = "";
        const authSetCookieHeader = authResponse.headers["set-cookie"];
        if (authSetCookieHeader) {
          const cookies = Array.isArray(authSetCookieHeader) ? authSetCookieHeader : [authSetCookieHeader];
          for (const cookieStr of cookies) {
            const authCookie = this.parseSetCookieHeader(cookieStr);
            if (cookieHeader)
              cookieHeader += "; ";
            cookieHeader += `${authCookie.name}=${authCookie.value}`;
          }
        }
        const redirectSetCookieHeader = redirectResponse.headers["set-cookie"];
        if (redirectSetCookieHeader) {
          const cookies = Array.isArray(redirectSetCookieHeader) ? redirectSetCookieHeader : [redirectSetCookieHeader];
          for (const cookieStr of cookies) {
            const redirectCookie = this.parseSetCookieHeader(cookieStr);
            if (cookieHeader)
              cookieHeader += "; ";
            cookieHeader += `${redirectCookie.name}=${redirectCookie.value}`;
          }
        }
        const loginUrl = fullLocationUrl.split("?")[0];
        const antiForgeryCookie = authSetCookieHeader ? this.parseSetCookieHeader(Array.isArray(authSetCookieHeader) ? authSetCookieHeader[0] : authSetCookieHeader) : null;
        return await this.submitLogin(loginUrl, username, password, requestVerificationToken, returnUrlValue, cookieHeader, scope, antiForgeryCookie);
      }
      async handleDirectLogin(authResponse, username, password, scope) {
        const authResponseText = authResponse.data;
        const requestVerificationToken = this.extractRequestVerificationToken(authResponseText);
        const $ = cheerio2.load(authResponseText);
        const returnUrlValue = $('input[name="ReturnUrl"]').val();
        let antiForgeryCookie = null;
        const setCookieHeader = authResponse.headers["set-cookie"];
        if (setCookieHeader) {
          const cookies = Array.isArray(setCookieHeader) ? setCookieHeader : [setCookieHeader];
          antiForgeryCookie = this.parseSetCookieHeader(cookies[0]);
        }
        const loginUrl = `${this.config.platformUrl}/identity/connect/authorize`;
        const cookieHeader = antiForgeryCookie ? `${antiForgeryCookie.name}=${antiForgeryCookie.value}` : "";
        return await this.submitLogin(loginUrl, username, password, requestVerificationToken, returnUrlValue, cookieHeader, scope, antiForgeryCookie);
      }
      async submitLogin(loginUrl, username, password, requestVerificationToken, returnUrl, cookieHeader, scope, antiForgeryCookie) {
        const loginBody = new URLSearchParams({
          ReturnUrl: returnUrl,
          Provider: "",
          Username: username,
          Password: password,
          __RequestVerificationToken: requestVerificationToken,
          RememberLogin: "false"
        });
        const loginHeaders = {
          "User-Agent": "Mozilla/5.0",
          Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
          "Accept-Language": "en-US,en;q=0.5",
          "Cache-Control": "max-age=0",
          DNT: "1",
          Origin: this.config.platformUrl,
          "Upgrade-Insecure-Requests": "1",
          Referer: loginUrl,
          "Content-Type": "application/x-www-form-urlencoded"
        };
        if (cookieHeader) {
          loginHeaders["Cookie"] = cookieHeader;
        }
        try {
          const loginResponse = await axios_1.default.post(loginUrl, loginBody, {
            headers: loginHeaders,
            maxRedirects: 0,
            validateStatus: (status) => status === 302 || status === 400
          });
          return await this.handleLoginResponse(loginResponse, antiForgeryCookie, scope);
        } catch (error) {
          if (axios_1.default.isAxiosError(error) && error.response?.status === 302) {
            return await this.handleLoginResponse(error.response, antiForgeryCookie, scope);
          }
          throw error;
        }
      }
    };
    exports2.ImplicitFlowProvider = ImplicitFlowProvider;
  }
});

// libs/ampp/dist/clients/AmppSecretService.js
var require_AmppSecretService = __commonJS({
  "libs/ampp/dist/clients/AmppSecretService.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.AmppSecretService = void 0;
    var tslib_1 = require("tslib");
    var axios_1 = tslib_1.__importDefault(require("axios"));
    var AmppConfig_1 = require_AmppConfig();
    var logger_1 = require_dist2();
    var ImplicitFlowProvider_1 = require_ImplicitFlowProvider();
    var AmppSecretService = class {
      baseUrl;
      config;
      tokenProvider;
      logger;
      constructor(config2, logger2) {
        this.config = config2 || AmppConfig_1.defaultAmppConfig;
        this.logger = logger2 || (0, logger_1.createDefaultLogger)();
        this.tokenProvider = new ImplicitFlowProvider_1.ImplicitFlowProvider(this.config, logger2);
        this.baseUrl = `${this.config.platformUrl}/secret/api/v1/secret`;
      }
      async createSecret(payload) {
        try {
          const token = await this.tokenProvider.getToken();
          if (!token) {
            throw new Error("Failed to obtain token for Secrets API");
          }
          const readACL = [];
          if (this.config.implicitFlowUsername) {
            readACL.push(this.config.implicitFlowUsername);
          }
          if (this.config.implicitFlowClientId) {
            readACL.push(this.config.implicitFlowClientId);
          }
          const response = await axios_1.default.post(this.baseUrl, {
            Namespace: payload.namespace,
            Key: payload.key,
            Type: payload.type,
            SecretValue: payload.secretValue,
            ReadACL: readACL.length > 0 ? readACL : void 0
          }, {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json"
            },
            validateStatus: (status) => status < 500
          });
          if (response.status === 200 || response.status === 201) {
            this.logger?.info(`Secret created successfully: ${payload.namespace}/${payload.key}`);
            await this.addSecretAcl(payload.namespace, payload.key);
            return true;
          }
          if (response.status === 409) {
            this.logger?.info(`Secret already exists: ${payload.namespace}/${payload.key}, will update instead`);
            return await this.updateSecret(payload);
          }
          const errorText = response.data;
          throw new Error(`Failed to create secret: ${response.status} - ${JSON.stringify(errorText)}`);
        } catch (error) {
          this.logger?.error(`Error creating secret ${payload.namespace}/${payload.key}:`, error);
          throw error;
        }
      }
      async updateSecret(payload) {
        try {
          const token = await this.tokenProvider.getToken();
          if (!token) {
            throw new Error("Failed to obtain token for Secrets API");
          }
          const url = `${this.baseUrl}/${payload.namespace}/${payload.key}`;
          const getResponse = await axios_1.default.get(url, {
            headers: {
              Authorization: `Bearer ${token}`
            }
          });
          if (getResponse.status !== 200) {
            const errorText2 = getResponse.data;
            throw new Error(`Failed to get secret for update: ${getResponse.status} - ${JSON.stringify(errorText2)}`);
          }
          const etag = getResponse.headers["etag"];
          if (!etag) {
            this.logger?.warn(`No ETag found for secret ${payload.namespace}/${payload.key}, attempting update without it`);
          }
          const headers = {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
          };
          if (etag) {
            headers["if-match"] = etag;
          }
          const response = await axios_1.default.patch(url, {
            SecretValue: payload.secretValue
          }, {
            headers
          });
          if (response.status === 200) {
            this.logger?.info(`Secret updated successfully: ${payload.namespace}/${payload.key}`);
            return true;
          }
          const errorText = response.data;
          throw new Error(`Failed to update secret: ${response.status} - ${JSON.stringify(errorText)}`);
        } catch (error) {
          this.logger?.error(`Error updating secret ${payload.namespace}/${payload.key}:`, error);
          throw error;
        }
      }
      async getSecret(namespace, key) {
        try {
          const token = await this.tokenProvider.getToken();
          if (!token) {
            throw new Error("Failed to obtain token for Secrets API");
          }
          const url = `${this.baseUrl}/${namespace}/${key}/value`;
          this.logger?.info(`Attempting to GET secret value from: ${url}`);
          const response = await axios_1.default.get(url, {
            headers: {
              Authorization: `Bearer ${token}`
            },
            validateStatus: (status) => status < 500
          });
          if (response.status === 200) {
            const data = response.data;
            return data.secretValue || data.SecretValue;
          }
          if (response.status === 404) {
            this.logger?.debug(`Secret not found: ${namespace}/${key}`);
            return null;
          }
          const errorText = response.data;
          this.logger?.error(`Failed to get secret: ${response.status} - ${JSON.stringify(errorText)}`);
          throw new Error(`Failed to get secret: ${response.status} - ${JSON.stringify(errorText)}`);
        } catch (error) {
          this.logger?.error(`Error getting secret ${namespace}/${key}:`, error);
          throw error;
        }
      }
      async checkSecretExistence(namespace, key) {
        try {
          const token = await this.tokenProvider.getToken();
          if (!token) {
            throw new Error("Failed to obtain token for Secrets API");
          }
          const url = `${this.baseUrl}/${namespace}/${key}`;
          const response = await axios_1.default.get(url, {
            headers: {
              Authorization: `Bearer ${token}`
            },
            validateStatus: (status) => status < 500
          });
          if (response.status === 200) {
            this.logger?.info(`Secret exists: ${namespace}/${key}`);
            return true;
          }
          if (response.status === 404) {
            this.logger?.info(`Secret does not exist: ${namespace}/${key}`);
            return false;
          }
          const errorText = response.data;
          this.logger?.error(`Failed to check secret existence: ${response.status} - ${JSON.stringify(errorText)}`);
          throw new Error(`Failed to check secret existence: ${response.status} - ${JSON.stringify(errorText)}`);
        } catch (error) {
          this.logger?.error(`Error checking secret existence ${namespace}/${key}:`, error);
          throw error;
        }
      }
      async deleteSecret(namespace, key) {
        try {
          const token = await this.tokenProvider.getToken();
          if (!token) {
            throw new Error("Failed to obtain token for Secrets API");
          }
          const url = `${this.baseUrl}/${namespace}/${key}`;
          const getResponse = await axios_1.default.get(url, {
            headers: {
              Authorization: `Bearer ${token}`
            },
            validateStatus: (status) => status < 500
          });
          if (getResponse.status !== 200) {
            if (getResponse.status === 404) {
              this.logger?.info(`Secret does not exist, nothing to delete: ${namespace}/${key}`);
              return true;
            }
            const errorText2 = getResponse.data;
            throw new Error(`Failed to get secret for deletion: ${getResponse.status} - ${JSON.stringify(errorText2)}`);
          }
          const etag = getResponse.headers["etag"];
          if (!etag) {
            throw new Error(`Cannot delete secret without ETag: ${namespace}/${key}`);
          }
          const response = await axios_1.default.delete(url, {
            headers: {
              Authorization: `Bearer ${token}`,
              "if-match": etag
            }
          });
          if (response.status === 200 || response.status === 204) {
            this.logger?.info(`Secret deleted successfully: ${namespace}/${key}`);
            return true;
          }
          const errorText = response.data;
          throw new Error(`Failed to delete secret: ${response.status} - ${JSON.stringify(errorText)}`);
        } catch (error) {
          this.logger?.error(`Error deleting secret ${namespace}/${key}:`, error);
          throw error;
        }
      }
      async addSecretAcl(namespace, key) {
        try {
          const token = await this.tokenProvider.getToken();
          if (!token) {
            throw new Error("Failed to obtain token for Secrets API ACL");
          }
          const aclUrl = `${this.baseUrl}/${namespace}/${key}/acl`;
          if (this.config.implicitFlowUsername) {
            await this.addAclEntry(aclUrl, token, "User", this.config.implicitFlowUsername);
          }
          if (this.config.implicitFlowClientId) {
            await this.addAclEntry(aclUrl, token, "Application", this.config.implicitFlowClientId);
          }
        } catch (error) {
          this.logger?.warn(`Failed to add ACL for secret ${namespace}/${key}:`, error);
        }
      }
      async addAclEntry(aclUrl, token, type, value) {
        const response = await axios_1.default.post(aclUrl, {
          Type: type,
          Value: value
        }, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        });
        if (response.status !== 200 && response.status !== 201) {
          const errorText = response.data;
          this.logger?.warn(`Failed to add ACL entry (${type}:${value}): ${response.status} - ${JSON.stringify(errorText)}`);
        } else {
          this.logger?.info(`ACL entry added successfully (${type}:${value})`);
        }
      }
    };
    exports2.AmppSecretService = AmppSecretService;
  }
});

// libs/cloud-services/dist/interfaces/ICloudStorageService.js
var require_ICloudStorageService = __commonJS({
  "libs/cloud-services/dist/interfaces/ICloudStorageService.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// libs/cloud-services/dist/interfaces/index.js
var require_interfaces2 = __commonJS({
  "libs/cloud-services/dist/interfaces/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_ICloudStorageService(), exports2);
  }
});

// libs/cloud-services/dist/s3/S3FileService.js
var require_S3FileService = __commonJS({
  "libs/cloud-services/dist/s3/S3FileService.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.S3FileService = void 0;
    var client_s3_1 = require("@aws-sdk/client-s3");
    var logger_1 = require_dist2();
    var S3FileService = class {
      s3Client;
      logger;
      constructor(config2, logger2) {
        this.logger = logger2 || (0, logger_1.createDefaultLogger)();
        this.s3Client = new client_s3_1.S3Client({
          region: config2.region,
          credentials: {
            accessKeyId: config2.accessKeyId,
            secretAccessKey: config2.secretAccessKey
          }
        });
      }
      /**
       * Parse S3 URL to extract bucket and key
       */
      parseS3Path(s3Path) {
        if (!s3Path?.startsWith("s3://")) {
          throw new Error("Invalid S3 URI format");
        }
        const path2 = s3Path.substring(5);
        const slashIndex = path2.indexOf("/");
        if (slashIndex === -1) {
          throw new Error("Invalid S3 URI: missing object key");
        }
        let bucket = path2.substring(0, slashIndex);
        const key = path2.substring(slashIndex + 1);
        bucket = bucket.replace(/^[a-z]{2}-[a-z]+-\d+\./, "");
        return { bucket, key };
      }
      /**
       * Get actual file size from S3
       * Only handles s3:// URLs
       */
      async getFileSize(s3Path) {
        try {
          const { bucket, key } = this.parseS3Path(s3Path);
          const command = new client_s3_1.HeadObjectCommand({
            Bucket: bucket,
            Key: key
          });
          const response = await this.s3Client.send(command);
          return response.ContentLength || 0;
        } catch (error) {
          this.logger.error(`Failed to get S3 file size`, {
            s3Path,
            error: error instanceof Error ? error.message : "Unknown error"
          });
          throw error;
        }
      }
      /**
       * Get file metadata including size, content type, etc.
       * Only handles s3:// URLs
       */
      async getFileMetadata(s3Path) {
        try {
          const { bucket, key } = this.parseS3Path(s3Path);
          const command = new client_s3_1.HeadObjectCommand({
            Bucket: bucket,
            Key: key
          });
          const response = await this.s3Client.send(command);
          return {
            size: response.ContentLength || 0,
            contentType: response.ContentType,
            modifiedAt: response.LastModified,
            etag: response.ETag
          };
        } catch (error) {
          this.logger.error(`Failed to get S3 metadata`, {
            s3Path,
            error: error instanceof Error ? error.message : "Unknown error"
          });
          throw error;
        }
      }
      /**
       * Upload a file to S3
       * @param bucket - S3 bucket name
       * @param key - S3 object key (path)
       * @param fileBuffer - File buffer to upload
       * @param contentType - Optional content type
       * @returns S3 key of uploaded file
       */
      async uploadFile(bucket, key, fileBuffer, contentType) {
        try {
          const command = new client_s3_1.PutObjectCommand({
            Bucket: bucket,
            Key: key,
            Body: fileBuffer,
            ContentType: contentType
          });
          await this.s3Client.send(command);
          this.logger.info(`File uploaded to S3`, {
            bucket,
            key,
            size: fileBuffer.length
          });
          return key;
        } catch (error) {
          this.logger.error(`Failed to upload file to S3`, {
            bucket,
            key,
            error: error instanceof Error ? error.message : "Unknown error"
          });
          throw error;
        }
      }
      /**
       * Get file stream from S3
       * @param bucket - S3 bucket name
       * @param key - S3 object key (path)
       * @returns File stream and metadata
       */
      async getFileStream(bucket, key) {
        try {
          const command = new client_s3_1.GetObjectCommand({
            Bucket: bucket,
            Key: key
          });
          const response = await this.s3Client.send(command);
          if (!response.Body) {
            throw new Error("No file body returned from S3");
          }
          this.logger.info(`Retrieved file stream from S3`, {
            bucket,
            key
          });
          return {
            stream: response.Body,
            contentType: response.ContentType,
            contentLength: response.ContentLength
          };
        } catch (error) {
          this.logger.error(`Failed to get file stream from S3`, {
            bucket,
            key,
            error: error instanceof Error ? error.message : "Unknown error"
          });
          throw error;
        }
      }
      /**
       * Delete a file from S3
       * @param bucket - S3 bucket name
       * @param key - S3 object key (path)
       */
      async deleteFile(bucket, key) {
        try {
          const command = new client_s3_1.DeleteObjectCommand({
            Bucket: bucket,
            Key: key
          });
          await this.s3Client.send(command);
          this.logger.info(`Deleted file from S3`, {
            bucket,
            key
          });
        } catch (error) {
          this.logger.error(`Failed to delete file from S3`, {
            bucket,
            key,
            error: error instanceof Error ? error.message : "Unknown error"
          });
          throw error;
        }
      }
    };
    exports2.S3FileService = S3FileService;
  }
});

// libs/cloud-services/dist/s3/createS3FileService.js
var require_createS3FileService = __commonJS({
  "libs/cloud-services/dist/s3/createS3FileService.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.defaultS3FileService = void 0;
    exports2.createS3FileService = createS3FileService3;
    var S3FileService_1 = require_S3FileService();
    function createS3FileService3(env = process.env, logger2) {
      const config2 = {
        region: env.AWS_REGION || "us-east-1",
        accessKeyId: env.AWS_ACCESS_KEY_ID || "",
        secretAccessKey: env.AWS_SECRET_ACCESS_KEY || ""
      };
      return new S3FileService_1.S3FileService(config2, logger2);
    }
    exports2.defaultS3FileService = createS3FileService3();
  }
});

// libs/cloud-services/dist/s3/index.js
var require_s3 = __commonJS({
  "libs/cloud-services/dist/s3/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.defaultS3FileService = exports2.createS3FileService = exports2.S3FileService = void 0;
    var S3FileService_1 = require_S3FileService();
    Object.defineProperty(exports2, "S3FileService", { enumerable: true, get: function() {
      return S3FileService_1.S3FileService;
    } });
    var createS3FileService_1 = require_createS3FileService();
    Object.defineProperty(exports2, "createS3FileService", { enumerable: true, get: function() {
      return createS3FileService_1.createS3FileService;
    } });
    Object.defineProperty(exports2, "defaultS3FileService", { enumerable: true, get: function() {
      return createS3FileService_1.defaultS3FileService;
    } });
  }
});

// libs/cloud-services/dist/index.js
var require_dist11 = __commonJS({
  "libs/cloud-services/dist/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_interfaces2(), exports2);
    tslib_1.__exportStar(require_s3(), exports2);
  }
});

// libs/ampp/dist/services/AmppAssetService.js
var require_AmppAssetService = __commonJS({
  "libs/ampp/dist/services/AmppAssetService.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.AmppAssetService = void 0;
    var tslib_1 = require("tslib");
    var cloud_services_1 = require_dist11();
    var AmppConfig_1 = require_AmppConfig();
    var logger_1 = require_dist2();
    var ImplicitFlowProvider_1 = require_ImplicitFlowProvider();
    var axios_1 = tslib_1.__importDefault(require("axios"));
    var AmppAssetService = class {
      config;
      tokenProvider;
      logger;
      constructor(storageService, config2, logger2) {
        this.config = config2 || AmppConfig_1.defaultAmppConfig;
        this.logger = logger2 || (0, logger_1.createDefaultLogger)();
        this.tokenProvider = new ImplicitFlowProvider_1.ImplicitFlowProvider(this.config, this.logger);
        this.storageService = storageService || cloud_services_1.defaultS3FileService;
      }
      storageService;
      async searchAssetById(assetId) {
        if (!this.config.amppSearchApiUrl) {
          throw new Error("AMPP Search API URL not configured");
        }
        return this.makeRequest(`${this.config.amppSearchApiUrl}/query`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          data: JSON.stringify({
            all: [
              {
                "asset:asset:id": {
                  equals: assetId
                }
              }
            ],
            orderBy: [
              {
                "asset:created:dateTime": "desc"
              }
            ]
          })
        });
      }
      async getEssenceReferences(clipId) {
        if (!this.config.amppEssenceApiUrl) {
          throw new Error("AMPP Essence API URL not configured");
        }
        return this.makeRequest(`${this.config.amppEssenceApiUrl}/essence-refs`, {
          method: "GET",
          params: {
            clip: clipId
          },
          headers: {
            Accept: "application/json",
            "X-Api-Version": "1.0"
          }
        });
      }
      async fetchEssenceRef(clipId) {
        if (!this.config.amppEssenceApiUrl) {
          throw new Error("AMPP Essence API URL not configured");
        }
        return this.makeRequest(`${this.config.amppEssenceApiUrl}/essence-refs`, {
          method: "GET",
          params: {
            clip: clipId
          },
          headers: {
            Accept: "application/json",
            "X-Api-Version": "1.0"
          }
        });
      }
      async verifyFolderExists(folderId) {
        try {
          if (!this.config.amppFolderApiUrl) {
            throw new Error("AMPP Folder API URL not configured");
          }
          await this.makeRequest(`${this.config.amppFolderApiUrl}/folders/${folderId}`);
          return true;
        } catch (error) {
          if (error?.response?.status === 404) {
            return false;
          }
          throw error;
        }
      }
      /**
       * Get file size for a clip - fetches essence ref first, then gets S3 size
       */
      async getFileSizeForClip(clipId) {
        try {
          const essenceResponse = await this.fetchEssenceRef(clipId);
          if (!essenceResponse.results || essenceResponse.results.length === 0) {
            this.logger?.info(`No essence refs found for clip ${clipId}`);
            return 0;
          }
          const primaryEssence = essenceResponse.results.find((item) => item.properties["scs-db-locations/unc"] === "cloud:file");
          if (!primaryEssence) {
            this.logger?.info(`No cloud:file found for clip ${clipId}`);
            return 0;
          }
          if (primaryEssence.storageLocation?.startsWith("s3://")) {
            return await this.storageService.getFileSize(primaryEssence.storageLocation);
          }
          this.logger?.info(`No S3 storage location found for clip ${clipId}`);
          return 0;
        } catch (error) {
          this.logger?.error(`Failed to get file size for clip ${clipId}`, {
            error: error instanceof Error ? error.message : "Unknown error"
          });
          return 0;
        }
      }
      async makeRequest(url, config2) {
        const token = await this.tokenProvider.getToken();
        const response = await (0, axios_1.default)(url, {
          method: config2?.method || "GET",
          ...config2,
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
            ...config2?.headers
          }
        });
        return response.data;
      }
    };
    exports2.AmppAssetService = AmppAssetService;
  }
});

// libs/ampp/dist/services/OAuthTokenService.js
var require_OAuthTokenService = __commonJS({
  "libs/ampp/dist/services/OAuthTokenService.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.OAuthTokenService = void 0;
    var googleapis_1 = require("googleapis");
    var OAuthTokenService2 = class {
      secretService;
      namespace;
      BUFFER_MS = 5 * 60 * 1e3;
      constructor(secretService, namespace) {
        this.secretService = secretService;
        this.namespace = namespace;
      }
      async getValidAccessToken(platform, externalId) {
        try {
          const [accessToken, expiryStr] = await Promise.all([
            this.secretService.getSecret(this.namespace, `${platform}.${externalId}.access-token`),
            this.secretService.getSecret(this.namespace, `${platform}.${externalId}.token-expiry`)
          ]);
          if (!accessToken) {
            return {
              isValid: false,
              token: null,
              reason: "missing"
            };
          }
          if (expiryStr) {
            const expiryDate = parseInt(expiryStr, 10);
            const now = Date.now();
            if (expiryDate && expiryDate - this.BUFFER_MS <= now) {
              return {
                isValid: false,
                token: null,
                reason: "expired"
              };
            }
          }
          return {
            isValid: true,
            token: accessToken,
            reason: "valid"
          };
        } catch (error) {
          return {
            isValid: false,
            token: null,
            reason: "missing"
          };
        }
      }
      async getValidYouTubeAccessToken(externalId, youtubeConfig) {
        const tokenResult = await this.getValidAccessToken("youtube", externalId);
        if (!tokenResult.isValid && tokenResult.reason === "expired") {
          const refreshedToken = await this.refreshYouTubeAccessToken(externalId, youtubeConfig);
          if (refreshedToken) {
            return {
              isValid: true,
              token: refreshedToken,
              reason: "valid"
            };
          }
        }
        return tokenResult;
      }
      async refreshYouTubeAccessToken(externalId, youtubeConfig) {
        try {
          const refreshToken = await this.secretService.getSecret(this.namespace, `youtube.${externalId}.refresh-token`);
          if (!refreshToken) {
            return null;
          }
          const refreshClient = new googleapis_1.google.auth.OAuth2(youtubeConfig.clientId, youtubeConfig.clientSecret, youtubeConfig.redirectUri);
          refreshClient.setCredentials({
            refresh_token: refreshToken
          });
          const { token } = await refreshClient.getAccessToken();
          if (!token) {
            return null;
          }
          const credentials = refreshClient.credentials;
          await this.storeAccessToken("youtube", externalId, token, credentials.expiry_date);
          return token;
        } catch (error) {
          return null;
        }
      }
      async storeAccessToken(platform, externalId, accessToken, expiryDate) {
        const accessTokenKey = `${platform}.${externalId}.access-token`;
        const expiryKey = `${platform}.${externalId}.token-expiry`;
        const accessTokenExists = await this.secretService.checkSecretExistence(this.namespace, accessTokenKey);
        if (accessTokenExists) {
          await this.secretService.updateSecret({
            namespace: this.namespace,
            key: accessTokenKey,
            type: "Secret",
            secretValue: accessToken
          });
        } else {
          await this.secretService.createSecret({
            namespace: this.namespace,
            key: accessTokenKey,
            type: "Secret",
            secretValue: accessToken
          });
        }
        if (expiryDate) {
          const expiryExists = await this.secretService.checkSecretExistence(this.namespace, expiryKey);
          const expiryValue = expiryDate.toString();
          if (expiryExists) {
            await this.secretService.updateSecret({
              namespace: this.namespace,
              key: expiryKey,
              type: "Secret",
              secretValue: expiryValue
            });
          } else {
            await this.secretService.createSecret({
              namespace: this.namespace,
              key: expiryKey,
              type: "Secret",
              secretValue: expiryValue
            });
          }
        }
      }
    };
    exports2.OAuthTokenService = OAuthTokenService2;
  }
});

// libs/ampp/dist/utils/AMPPResponseError.js
var require_AMPPResponseError = __commonJS({
  "libs/ampp/dist/utils/AMPPResponseError.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.AMPPResponseError = void 0;
    var AMPPResponseError2 = class extends Error {
      response;
      constructor(message, response) {
        super(message);
        this.name = "AMPPResponseError";
        this.response = response;
      }
    };
    exports2.AMPPResponseError = AMPPResponseError2;
  }
});

// libs/ampp/dist/index.js
var require_dist12 = __commonJS({
  "libs/ampp/dist/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.amppAssetService = exports2.amppSecretService = exports2.clientCredentialsProvider = exports2.implicitFlowProvider = exports2.AMPPResponseError = exports2.OAuthTokenService = exports2.AmppAssetService = exports2.defaultAmppConfig = exports2.createAmppConfig = exports2.AmppSecretService = exports2.ImplicitFlowProvider = exports2.ClientCredentialsProvider = void 0;
    var ClientCredentialsProvider_1 = require_ClientCredentialsProvider();
    Object.defineProperty(exports2, "ClientCredentialsProvider", { enumerable: true, get: function() {
      return ClientCredentialsProvider_1.ClientCredentialsProvider;
    } });
    var ImplicitFlowProvider_1 = require_ImplicitFlowProvider();
    Object.defineProperty(exports2, "ImplicitFlowProvider", { enumerable: true, get: function() {
      return ImplicitFlowProvider_1.ImplicitFlowProvider;
    } });
    var AmppSecretService_1 = require_AmppSecretService();
    Object.defineProperty(exports2, "AmppSecretService", { enumerable: true, get: function() {
      return AmppSecretService_1.AmppSecretService;
    } });
    var AmppConfig_1 = require_AmppConfig();
    Object.defineProperty(exports2, "createAmppConfig", { enumerable: true, get: function() {
      return AmppConfig_1.createAmppConfig;
    } });
    Object.defineProperty(exports2, "defaultAmppConfig", { enumerable: true, get: function() {
      return AmppConfig_1.defaultAmppConfig;
    } });
    var AmppAssetService_1 = require_AmppAssetService();
    Object.defineProperty(exports2, "AmppAssetService", { enumerable: true, get: function() {
      return AmppAssetService_1.AmppAssetService;
    } });
    var OAuthTokenService_1 = require_OAuthTokenService();
    Object.defineProperty(exports2, "OAuthTokenService", { enumerable: true, get: function() {
      return OAuthTokenService_1.OAuthTokenService;
    } });
    var AMPPResponseError_1 = require_AMPPResponseError();
    Object.defineProperty(exports2, "AMPPResponseError", { enumerable: true, get: function() {
      return AMPPResponseError_1.AMPPResponseError;
    } });
    var ImplicitFlowProvider_2 = require_ImplicitFlowProvider();
    var ClientCredentialsProvider_2 = require_ClientCredentialsProvider();
    var AmppSecretService_2 = require_AmppSecretService();
    var AmppAssetService_2 = require_AmppAssetService();
    exports2.implicitFlowProvider = new ImplicitFlowProvider_2.ImplicitFlowProvider();
    exports2.clientCredentialsProvider = new ClientCredentialsProvider_2.ClientCredentialsProvider();
    exports2.amppSecretService = new AmppSecretService_2.AmppSecretService();
    exports2.amppAssetService = new AmppAssetService_2.AmppAssetService();
  }
});

// libs/comments/dist/dtos/CreateCommentDto.js
var require_CreateCommentDto = __commonJS({
  "libs/comments/dist/dtos/CreateCommentDto.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.CreateCommentSchema = void 0;
    var zod_1 = require("zod");
    var database_models_1 = require_dist3();
    var objectIdSchema = zod_1.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid ObjectId format");
    var CommentAttachmentSchema = zod_1.z.object({
      name: zod_1.z.string().min(1, "Attachment name is required"),
      fileId: zod_1.z.string().min(1, "File ID is required"),
      assetId: zod_1.z.string().optional(),
      clipId: zod_1.z.string().optional(),
      contentType: zod_1.z.string().optional(),
      size: zod_1.z.number().optional()
    });
    exports2.CreateCommentSchema = zod_1.z.object({
      entityType: zod_1.z.enum(Object.values(database_models_1.COMMENT_ENTITY_TYPE)),
      entityId: objectIdSchema,
      parentCommentId: objectIdSchema.optional(),
      content: zod_1.z.string().min(1, "Content is required"),
      attachments: zod_1.z.array(CommentAttachmentSchema).optional()
    });
  }
});

// libs/comments/dist/dtos/PatchCommentDto.js
var require_PatchCommentDto = __commonJS({
  "libs/comments/dist/dtos/PatchCommentDto.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.PatchCommentSchema = exports2.PatchOperationSchema = void 0;
    var zod_1 = require("zod");
    var database_models_1 = require_dist3();
    var CommentAttachmentSchema = zod_1.z.object({
      name: zod_1.z.string().min(1, "Attachment name is required"),
      fileId: zod_1.z.string().min(1, "File ID is required"),
      assetId: zod_1.z.string().optional(),
      clipId: zod_1.z.string().optional(),
      contentType: zod_1.z.string().optional(),
      size: zod_1.z.number().optional()
    });
    var replaceContentSchema2 = zod_1.z.object({
      op: zod_1.z.literal(database_models_1.VALID_PATCH_COMMENT_OPERATIONS.REPLACE),
      path: zod_1.z.literal(database_models_1.VALID_PATCH_COMMENT_PATHS.CONTENT),
      value: zod_1.z.string().min(1, "Content is required")
    });
    var addAttachmentSchema = zod_1.z.object({
      op: zod_1.z.literal(database_models_1.VALID_PATCH_COMMENT_OPERATIONS.ADD),
      path: zod_1.z.string().regex(/^\/attachments\/-$/, "Path must be /attachments/-"),
      value: CommentAttachmentSchema
    });
    var removeAttachmentSchema = zod_1.z.object({
      op: zod_1.z.literal(database_models_1.VALID_PATCH_COMMENT_OPERATIONS.REMOVE),
      path: zod_1.z.string().regex(/^\/attachments\/\d+$/, "Path must be /attachments/{index}")
    });
    var replaceAttachmentSchema = zod_1.z.object({
      op: zod_1.z.literal(database_models_1.VALID_PATCH_COMMENT_OPERATIONS.REPLACE),
      path: zod_1.z.string().regex(/^\/attachments\/\d+$/, "Path must be /attachments/{index}"),
      value: CommentAttachmentSchema
    });
    exports2.PatchOperationSchema = zod_1.z.union([
      replaceContentSchema2,
      addAttachmentSchema,
      removeAttachmentSchema,
      replaceAttachmentSchema
    ]);
    exports2.PatchCommentSchema = zod_1.z.object({
      operations: zod_1.z.array(exports2.PatchOperationSchema).nonempty()
    });
  }
});

// libs/comments/dist/dtos/SearchCommentsDto.js
var require_SearchCommentsDto = __commonJS({
  "libs/comments/dist/dtos/SearchCommentsDto.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.SearchCommentsSchema = void 0;
    var zod_1 = require("zod");
    var database_models_1 = require_dist3();
    var pagination_1 = require_dist6();
    var DEFAULT_LIMIT3 = 50;
    var MAX_LIMIT3 = 100;
    exports2.SearchCommentsSchema = zod_1.z.object({
      query: zod_1.z.string().optional().transform((val) => val?.trim()),
      entityType: zod_1.z.enum(Object.values(database_models_1.COMMENT_ENTITY_TYPE)).optional(),
      sortDirection: zod_1.z.enum(Object.values(pagination_1.SORT_DIRECTION)).optional().default(pagination_1.SORT_DIRECTION.DESC),
      limit: zod_1.z.string().optional().default(String(DEFAULT_LIMIT3)).transform((val) => {
        const num = Number(val);
        if (isNaN(num) || num < 1)
          return DEFAULT_LIMIT3;
        if (num > MAX_LIMIT3)
          return MAX_LIMIT3;
        return num;
      }),
      page: zod_1.z.string().optional().default("1").transform((val) => {
        const num = Number(val);
        return isNaN(num) || num < 1 ? 1 : num;
      })
    });
  }
});

// libs/comments/dist/types/CommentWithReplies.js
var require_CommentWithReplies = __commonJS({
  "libs/comments/dist/types/CommentWithReplies.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// libs/comments/dist/interfaces/ICommentRepository.js
var require_ICommentRepository = __commonJS({
  "libs/comments/dist/interfaces/ICommentRepository.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// libs/comments/dist/interfaces/ICommentService.js
var require_ICommentService = __commonJS({
  "libs/comments/dist/interfaces/ICommentService.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// libs/comments/dist/interfaces/IFileStorageService.js
var require_IFileStorageService = __commonJS({
  "libs/comments/dist/interfaces/IFileStorageService.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// libs/comments/dist/interfaces/IEntityAttachmentService.js
var require_IEntityAttachmentService = __commonJS({
  "libs/comments/dist/interfaces/IEntityAttachmentService.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
  }
});

// libs/comments/dist/repositories/CommentRepository.js
var require_CommentRepository = __commonJS({
  "libs/comments/dist/repositories/CommentRepository.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.CommentRepository = void 0;
    var tslib_1 = require("tslib");
    var database_models_1 = require_dist3();
    var pagination_1 = require_dist6();
    var mongoose_1 = tslib_1.__importDefault(require("mongoose"));
    var CommentRepository2 = class {
      async create(data, createdBy) {
        const comment = new database_models_1.Comment({
          ...data,
          entityId: new mongoose_1.default.Types.ObjectId(data.entityId),
          parentCommentId: data.parentCommentId ? new mongoose_1.default.Types.ObjectId(data.parentCommentId) : null,
          createdBy
        });
        return await comment.save();
      }
      async findById(commentId) {
        if (!mongoose_1.default.Types.ObjectId.isValid(commentId)) {
          return null;
        }
        return await database_models_1.Comment.findById(commentId);
      }
      async findByEntity(entityType, entityId, page = 1, limit = 50, sortDirection = pagination_1.SORT_DIRECTION.DESC) {
        if (!mongoose_1.default.Types.ObjectId.isValid(entityId)) {
          return [];
        }
        const skip = (page - 1) * limit;
        const sortOrder = sortDirection === pagination_1.SORT_DIRECTION.ASC ? 1 : -1;
        return await database_models_1.Comment.find({
          entityType,
          entityId: new mongoose_1.default.Types.ObjectId(entityId),
          parentCommentId: null
          // Only top-level comments
        }).sort({ createdAt: sortOrder }).skip(skip).limit(limit);
      }
      async countByEntity(entityType, entityId) {
        if (!mongoose_1.default.Types.ObjectId.isValid(entityId)) {
          return 0;
        }
        return await database_models_1.Comment.countDocuments({
          entityType,
          entityId: new mongoose_1.default.Types.ObjectId(entityId),
          parentCommentId: null
          // Only top-level comments
        });
      }
      async findReplies(parentCommentId, page = 1, limit = 50, sortDirection = pagination_1.SORT_DIRECTION.DESC) {
        if (!mongoose_1.default.Types.ObjectId.isValid(parentCommentId)) {
          return [];
        }
        const skip = (page - 1) * limit;
        const sortOrder = sortDirection === pagination_1.SORT_DIRECTION.ASC ? 1 : -1;
        return await database_models_1.Comment.find({
          parentCommentId: new mongoose_1.default.Types.ObjectId(parentCommentId)
        }).sort({ createdAt: sortOrder }).skip(skip).limit(limit);
      }
      async countReplies(parentCommentId) {
        if (!mongoose_1.default.Types.ObjectId.isValid(parentCommentId)) {
          return 0;
        }
        return await database_models_1.Comment.countDocuments({
          parentCommentId: new mongoose_1.default.Types.ObjectId(parentCommentId)
        });
      }
      async countRepliesByParentIds(parentCommentIds) {
        const validIds = parentCommentIds.filter((id) => mongoose_1.default.Types.ObjectId.isValid(id));
        if (validIds.length === 0) {
          return /* @__PURE__ */ new Map();
        }
        const objectIds = validIds.map((id) => new mongoose_1.default.Types.ObjectId(id));
        const results = await database_models_1.Comment.aggregate([
          {
            $match: {
              parentCommentId: { $in: objectIds }
            }
          },
          {
            $group: {
              _id: "$parentCommentId",
              count: { $sum: 1 }
            }
          }
        ]);
        const countsMap = /* @__PURE__ */ new Map();
        for (const result of results) {
          countsMap.set(result._id.toString(), result.count);
        }
        return countsMap;
      }
      async findRepliesByParentIds(parentCommentIds, limit = 5, sortDirection = pagination_1.SORT_DIRECTION.DESC) {
        const validIds = parentCommentIds.filter((id) => mongoose_1.default.Types.ObjectId.isValid(id));
        if (validIds.length === 0) {
          return /* @__PURE__ */ new Map();
        }
        const objectIds = validIds.map((id) => new mongoose_1.default.Types.ObjectId(id));
        const sortOrder = sortDirection === pagination_1.SORT_DIRECTION.ASC ? 1 : -1;
        const replies = await database_models_1.Comment.aggregate([
          {
            $match: {
              parentCommentId: { $in: objectIds }
            }
          },
          {
            $sort: { createdAt: sortOrder }
          },
          {
            $group: {
              _id: "$parentCommentId",
              replies: { $push: "$$ROOT" }
            }
          },
          {
            $project: {
              _id: 1,
              replies: { $slice: ["$replies", limit] }
            }
          }
        ]);
        const repliesMap = /* @__PURE__ */ new Map();
        for (const group of replies) {
          const parentId = group._id.toString();
          repliesMap.set(parentId, group.replies);
        }
        return repliesMap;
      }
      async update(commentId, data, modifiedBy) {
        if (!mongoose_1.default.Types.ObjectId.isValid(commentId)) {
          return null;
        }
        return await database_models_1.Comment.findByIdAndUpdate(commentId, {
          ...data,
          modifiedBy,
          modifiedAt: /* @__PURE__ */ new Date()
        }, { new: true });
      }
      async delete(commentId) {
        if (!mongoose_1.default.Types.ObjectId.isValid(commentId)) {
          return false;
        }
        const result = await database_models_1.Comment.findByIdAndDelete(commentId);
        return result !== null;
      }
      async search(query, entityType, page = 1, limit = 50, sortDirection = pagination_1.SORT_DIRECTION.DESC) {
        const skip = (page - 1) * limit;
        if (!query || query.trim().length === 0) {
          const filter2 = {};
          if (entityType) {
            filter2.entityType = entityType;
          }
          const sortOrder = sortDirection === pagination_1.SORT_DIRECTION.ASC ? 1 : -1;
          return await database_models_1.Comment.find(filter2).sort({ createdAt: sortOrder }).skip(skip).limit(limit);
        }
        const filter = {
          $text: { $search: query }
        };
        if (entityType) {
          filter.entityType = entityType;
        }
        return await database_models_1.Comment.find(filter).sort({ score: { $meta: "textScore" } }).skip(skip).limit(limit);
      }
      async countSearch(query, entityType) {
        if (!query || query.trim().length === 0) {
          const filter2 = {};
          if (entityType) {
            filter2.entityType = entityType;
          }
          return await database_models_1.Comment.countDocuments(filter2);
        }
        const filter = {
          $text: { $search: query }
        };
        if (entityType) {
          filter.entityType = entityType;
        }
        return await database_models_1.Comment.countDocuments(filter);
      }
      async findUniqueCommentersByEntity(entityType, entityId) {
        if (!mongoose_1.default.Types.ObjectId.isValid(entityId)) {
          return [];
        }
        const result = await database_models_1.Comment.distinct("createdBy", {
          entityType,
          entityId: new mongoose_1.default.Types.ObjectId(entityId)
        });
        return result;
      }
      /**
       * Find authorization-related fields for a comment
       * Used by permission middleware to check ownership
       */
      async findAuthorizationFields(id) {
        if (!mongoose_1.default.Types.ObjectId.isValid(id)) {
          return {};
        }
        const comment = await database_models_1.Comment.findById(id).select("createdBy").lean().exec();
        if (!comment) {
          return {};
        }
        return {
          createdBy: comment.createdBy
        };
      }
    };
    exports2.CommentRepository = CommentRepository2;
  }
});

// libs/comments/dist/utils/logger.js
var require_logger2 = __commonJS({
  "libs/comments/dist/utils/logger.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.logger = void 0;
    var logger_1 = require_dist2();
    exports2.logger = (0, logger_1.createDefaultLogger)();
  }
});

// libs/comments/dist/utils/extractMentions.js
var require_extractMentions = __commonJS({
  "libs/comments/dist/utils/extractMentions.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.extractMentions = extractMentions;
    var tslib_1 = require("tslib");
    var cheerio2 = tslib_1.__importStar(require("cheerio"));
    var logger_1 = require_logger2();
    var MENTION_SELECTOR = ".mention[data-id]";
    var MENTION_ATTRIBUTE = "data-id";
    function extractMentions(htmlContent) {
      if (!htmlContent || typeof htmlContent !== "string") {
        return [];
      }
      try {
        const $ = cheerio2.load(htmlContent);
        const mentions = /* @__PURE__ */ new Set();
        $(MENTION_SELECTOR).each((_, element) => {
          const dataId = $(element).attr(MENTION_ATTRIBUTE);
          if (dataId && dataId.trim()) {
            mentions.add(dataId.trim());
          }
        });
        return Array.from(mentions);
      } catch (error) {
        logger_1.logger.warn("Failed to extract mentions from HTML content", { error });
        return [];
      }
    }
  }
});

// libs/comments/dist/services/CommentService.js
var require_CommentService = __commonJS({
  "libs/comments/dist/services/CommentService.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.CommentService = void 0;
    var database_models_1 = require_dist3();
    var http_errors_1 = require_dist();
    var pagination_1 = require_dist6();
    var logger_1 = require_dist2();
    var extractMentions_1 = require_extractMentions();
    var CommentService2 = class {
      commentRepository;
      fileStorageService;
      storageBucket;
      entityAttachmentService;
      DEFAULT_EMBEDDED_REPLY_LIMIT = 5;
      logger;
      constructor(commentRepository2, fileStorageService, storageBucket, logger2, entityAttachmentService2) {
        this.commentRepository = commentRepository2;
        this.fileStorageService = fileStorageService;
        this.storageBucket = storageBucket;
        this.entityAttachmentService = entityAttachmentService2;
        this.logger = logger2 || (0, logger_1.createDefaultLogger)();
      }
      async createComment(data, createdBy) {
        if (data.parentCommentId) {
          const parentComment = await this.commentRepository.findById(data.parentCommentId);
          if (!parentComment) {
            throw new http_errors_1.NotFoundError("Parent comment not found");
          }
        }
        const mentions = (0, extractMentions_1.extractMentions)(data.content);
        const commentData = { ...data, mentions };
        return await this.commentRepository.create(commentData, createdBy);
      }
      async getComment(commentId) {
        const comment = await this.commentRepository.findById(commentId);
        if (!comment) {
          throw new http_errors_1.NotFoundError("Comment not found");
        }
        const [replies, replyCount] = await Promise.all([
          this.commentRepository.findReplies(commentId, 1, this.DEFAULT_EMBEDDED_REPLY_LIMIT, pagination_1.SORT_DIRECTION.DESC),
          this.commentRepository.countReplies(commentId)
        ]);
        return {
          ...comment.toObject(),
          replies: replies.map((r) => r.toObject()),
          replyCount,
          hasMoreReplies: replyCount > this.DEFAULT_EMBEDDED_REPLY_LIMIT
        };
      }
      async getCommentsByEntity(entityType, entityId, limit = 50, page = 1, sortDirection = pagination_1.SORT_DIRECTION.DESC, replySortDirection = pagination_1.SORT_DIRECTION.DESC) {
        const [comments, totalItems] = await Promise.all([
          this.commentRepository.findByEntity(entityType, entityId, page, limit, sortDirection),
          this.commentRepository.countByEntity(entityType, entityId)
        ]);
        if (comments.length === 0) {
          return {
            items: [],
            pagination: {
              page,
              limit,
              totalItems,
              totalPages: Math.ceil(totalItems / limit)
            }
          };
        }
        const commentIds = comments.map((c) => String(c._id));
        const [repliesMap, countsMap] = await Promise.all([
          this.commentRepository.findRepliesByParentIds(commentIds, this.DEFAULT_EMBEDDED_REPLY_LIMIT, replySortDirection),
          this.commentRepository.countRepliesByParentIds(commentIds)
        ]);
        const items = comments.map((comment) => {
          const commentId = String(comment._id);
          const replyCount = countsMap.get(commentId) || 0;
          const replies = repliesMap.get(commentId) || [];
          return {
            ...comment.toObject(),
            // Replies from aggregation are already plain objects, no need to call toObject()
            replies,
            replyCount,
            hasMoreReplies: replyCount > this.DEFAULT_EMBEDDED_REPLY_LIMIT
          };
        });
        return {
          items,
          pagination: {
            page,
            limit,
            totalItems,
            totalPages: Math.ceil(totalItems / limit)
          }
        };
      }
      async getReplies(parentCommentId, limit = 50, page = 1, sortDirection = pagination_1.SORT_DIRECTION.DESC) {
        const parentComment = await this.commentRepository.findById(parentCommentId);
        if (!parentComment) {
          throw new http_errors_1.NotFoundError("Parent comment not found");
        }
        const [items, totalItems] = await Promise.all([
          this.commentRepository.findReplies(parentCommentId, page, limit, sortDirection),
          this.commentRepository.countReplies(parentCommentId)
        ]);
        return {
          items,
          pagination: {
            page,
            limit,
            totalItems,
            totalPages: Math.ceil(totalItems / limit)
          }
        };
      }
      async patchComment(commentId, data, modifiedBy, userId) {
        const comment = await this.commentRepository.findById(commentId);
        if (!comment) {
          throw new http_errors_1.NotFoundError("Comment not found");
        }
        if (comment.createdBy !== userId) {
          throw new http_errors_1.ForbiddenError("You can only update your own comments");
        }
        const updates = {};
        const attachments = comment.attachments ? [...comment.attachments] : [];
        for (const operation of data.operations) {
          const { op, path: path2, value } = operation;
          if (path2 === database_models_1.VALID_PATCH_COMMENT_PATHS.CONTENT && op === database_models_1.VALID_PATCH_COMMENT_OPERATIONS.REPLACE) {
            updates.content = value;
          } else if (path2.startsWith("/attachments")) {
            if (op === database_models_1.VALID_PATCH_COMMENT_OPERATIONS.ADD && path2 === "/attachments/-") {
              attachments.push(value);
              updates.attachments = attachments;
            } else if (op === database_models_1.VALID_PATCH_COMMENT_OPERATIONS.REMOVE) {
              const match = path2.match(/^\/attachments\/(\d+)$/);
              if (match) {
                const index = parseInt(match[1], 10);
                if (index >= 0 && index < attachments.length) {
                  attachments.splice(index, 1);
                  updates.attachments = attachments;
                } else {
                  throw new Error(`Invalid attachment index: ${index}`);
                }
              }
            } else if (op === database_models_1.VALID_PATCH_COMMENT_OPERATIONS.REPLACE) {
              const match = path2.match(/^\/attachments\/(\d+)$/);
              if (match) {
                const index = parseInt(match[1], 10);
                if (index >= 0 && index < attachments.length) {
                  attachments[index] = value;
                  updates.attachments = attachments;
                } else {
                  throw new Error(`Invalid attachment index: ${index}`);
                }
              }
            }
          }
        }
        if (updates.content) {
          const newMentions = (0, extractMentions_1.extractMentions)(updates.content);
          updates.mentions = newMentions;
        }
        const updatedComment = await this.commentRepository.update(commentId, updates, modifiedBy);
        if (!updatedComment) {
          throw new http_errors_1.NotFoundError("Comment not found");
        }
        return updatedComment;
      }
      /**
       * Clean up files from storage for given attachments
       */
      async cleanupAttachmentFiles(attachments) {
        if (!this.fileStorageService || !this.storageBucket) {
          return;
        }
        for (const attachment of attachments) {
          if (attachment.fileId) {
            try {
              await this.fileStorageService.deleteFile(this.storageBucket, attachment.fileId);
            } catch (error) {
              this.logger.error(`Failed to delete file from storage`, {
                fileId: attachment.fileId,
                error: error instanceof Error ? error.message : "Unknown error"
              });
            }
          }
        }
      }
      async deleteComment(commentId, userId, preserveAttachments = true) {
        const comment = await this.commentRepository.findById(commentId);
        if (!comment) {
          throw new http_errors_1.NotFoundError("Comment not found");
        }
        if (comment.createdBy !== userId) {
          throw new http_errors_1.ForbiddenError("You can only delete your own comments");
        }
        const directChildren = await this.commentRepository.findReplies(commentId, 1, Number.MAX_SAFE_INTEGER);
        this.logger.info("Cascade deleting comment and direct children", {
          commentId,
          childCount: directChildren.length,
          preserveAttachments
        });
        const allAttachments = [];
        if (comment.attachments && comment.attachments.length > 0) {
          allAttachments.push(...comment.attachments);
        }
        for (const child of directChildren) {
          if (child.attachments && child.attachments.length > 0) {
            allAttachments.push(...child.attachments);
          }
        }
        if (allAttachments.length > 0) {
          if (preserveAttachments) {
            this.logger.info("Preserving AMPP attachments: adding to parent entity", {
              attachmentCount: allAttachments.length
            });
            if (this.entityAttachmentService) {
              try {
                await this.entityAttachmentService.addAttachmentsToEntity(comment.entityType, String(comment.entityId), allAttachments, userId);
              } catch (error) {
                this.logger.error("Failed to add attachments to parent entity", {
                  commentId,
                  entityType: comment.entityType,
                  entityId: String(comment.entityId),
                  error: error instanceof Error ? error.message : "Unknown error"
                });
              }
            }
          }
          this.logger.info("Cleaning up S3 files", {
            attachmentCount: allAttachments.length
          });
          await this.cleanupAttachmentFiles(allAttachments);
        }
        for (const child of directChildren) {
          await this.commentRepository.delete(String(child._id));
        }
        const deleted = await this.commentRepository.delete(commentId);
        if (!deleted) {
          throw new http_errors_1.NotFoundError("Comment not found");
        }
        this.logger.info("Successfully deleted comment and direct children", {
          commentId,
          deletedChildren: directChildren.length,
          deletedS3Files: allAttachments.length,
          amppReferencesAddedToParent: preserveAttachments ? allAttachments.length : 0
        });
      }
      async searchComments(query, entityType, limit = 50, page = 1, sortDirection = pagination_1.SORT_DIRECTION.DESC) {
        const [items, totalItems] = await Promise.all([
          this.commentRepository.search(query, entityType, page, limit, sortDirection),
          this.commentRepository.countSearch(query, entityType)
        ]);
        return {
          items,
          pagination: {
            page,
            limit,
            totalItems,
            totalPages: Math.ceil(totalItems / limit)
          }
        };
      }
      async getUniqueCommentersByEntity(entityType, entityId) {
        return await this.commentRepository.findUniqueCommentersByEntity(entityType, entityId);
      }
    };
    exports2.CommentService = CommentService2;
  }
});

// libs/comments/dist/services/EntityAttachmentService.js
var require_EntityAttachmentService = __commonJS({
  "libs/comments/dist/services/EntityAttachmentService.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.EntityAttachmentService = void 0;
    var database_models_1 = require_dist3();
    var database_models_2 = require_dist3();
    var database_models_3 = require_dist3();
    var database_models_4 = require_dist3();
    var logger_1 = require_dist2();
    var EntityAttachmentService2 = class {
      logger;
      constructor(logger2) {
        this.logger = logger2 || (0, logger_1.createDefaultLogger)();
      }
      /**
       * Filter comment attachments to only include those with AMPP references
       * and map them to the IAttachment format (type, assetId, clipId)
       */
      filterAndMapToEntityAttachments(commentAttachments) {
        return commentAttachments.filter((att) => att.assetId && att.clipId).map((att) => ({
          type: database_models_1.ATTACHMENT_OBJECT_TYPES.AMPP,
          assetId: att.assetId,
          clipId: att.clipId
        }));
      }
      async addAttachmentsToEntity(entityType, entityId, attachments, modifiedBy) {
        if (!attachments || attachments.length === 0) {
          return;
        }
        const entityAttachments = this.filterAndMapToEntityAttachments(attachments);
        if (entityAttachments.length === 0) {
          this.logger.info("No AMPP attachments to add to parent entity (S3-only attachments are kept on comment only)", {
            entityType,
            entityId,
            totalAttachments: attachments.length
          });
          return;
        }
        let targetEntityType = entityType;
        let targetEntityId = entityId;
        if (entityType === database_models_1.COMMENT_ENTITY_TYPE.DISTRIBUTION_BUNDLE) {
          const distributionBundle = await database_models_4.DistributionBundle.findById(entityId);
          if (!distributionBundle) {
            this.logger.error("DistributionBundle not found", { entityId });
            throw new Error(`DistributionBundle not found: ${entityId}`);
          }
          targetEntityType = database_models_1.COMMENT_ENTITY_TYPE.STORY;
          targetEntityId = String(distributionBundle.storyId);
          this.logger.info("Adding AMPP attachments to Story (from DistributionBundle comment)", {
            distributionBundleId: entityId,
            storyId: targetEntityId,
            attachmentCount: entityAttachments.length,
            skippedS3OnlyAttachments: attachments.length - entityAttachments.length
          });
        } else {
          this.logger.info("Adding AMPP attachments to parent entity", {
            entityType,
            entityId,
            attachmentCount: entityAttachments.length,
            skippedS3OnlyAttachments: attachments.length - entityAttachments.length
          });
        }
        const Model = this.getModelForEntityType(targetEntityType);
        await Model.findByIdAndUpdate(targetEntityId, {
          $push: { attachments: { $each: entityAttachments } },
          $set: { modifiedBy, modifiedAt: /* @__PURE__ */ new Date() }
        }, { new: true });
        this.logger.info("Successfully added AMPP attachments to parent entity", {
          entityType: targetEntityType,
          entityId: targetEntityId
        });
      }
      async removeAttachmentsFromEntity(entityType, entityId, attachments, modifiedBy) {
        if (!attachments || attachments.length === 0) {
          return;
        }
        const amppAttachments = attachments.filter((att) => att.assetId && att.clipId);
        if (amppAttachments.length === 0) {
          this.logger.info("No AMPP attachments to remove from parent entity (S3-only attachments are on comment only)", {
            entityType,
            entityId,
            totalAttachments: attachments.length
          });
          return;
        }
        let targetEntityType = entityType;
        let targetEntityId = entityId;
        if (entityType === database_models_1.COMMENT_ENTITY_TYPE.DISTRIBUTION_BUNDLE) {
          const distributionBundle = await database_models_4.DistributionBundle.findById(entityId);
          if (!distributionBundle) {
            this.logger.error("DistributionBundle not found", { entityId });
            throw new Error(`DistributionBundle not found: ${entityId}`);
          }
          targetEntityType = database_models_1.COMMENT_ENTITY_TYPE.STORY;
          targetEntityId = String(distributionBundle.storyId);
          this.logger.info("Removing AMPP attachments from Story (from DistributionBundle comment)", {
            distributionBundleId: entityId,
            storyId: targetEntityId,
            attachmentCount: amppAttachments.length
          });
        } else {
          this.logger.info("Removing AMPP attachments from parent entity", {
            entityType,
            entityId,
            attachmentCount: amppAttachments.length
          });
        }
        const Model = this.getModelForEntityType(targetEntityType);
        for (const att of amppAttachments) {
          await Model.findByIdAndUpdate(targetEntityId, {
            $pull: {
              attachments: {
                assetId: att.assetId,
                clipId: att.clipId
              }
            }
          }, { new: true });
        }
        await Model.findByIdAndUpdate(targetEntityId, {
          $set: { modifiedBy, modifiedAt: /* @__PURE__ */ new Date() }
        }, { new: true });
        this.logger.info("Successfully removed AMPP attachments from parent entity", {
          entityType: targetEntityType,
          entityId: targetEntityId
        });
      }
      getModelForEntityType(entityType) {
        switch (entityType) {
          case database_models_1.COMMENT_ENTITY_TYPE.STORY:
            return database_models_2.Story;
          case database_models_1.COMMENT_ENTITY_TYPE.PITCH:
            return database_models_3.Pitch;
          case database_models_1.COMMENT_ENTITY_TYPE.DISTRIBUTION_BUNDLE:
            return database_models_4.DistributionBundle;
          default:
            throw new Error(`Unsupported entity type: ${entityType}`);
        }
      }
    };
    exports2.EntityAttachmentService = EntityAttachmentService2;
  }
});

// libs/comments/dist/utils/mapAttachment.js
var require_mapAttachment = __commonJS({
  "libs/comments/dist/utils/mapAttachment.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.mapAttachment = mapAttachment;
    exports2.mapAttachments = mapAttachments;
    function mapAttachment(attachment) {
      const mapped = {
        _id: attachment._id?.toString() || attachment._id,
        name: attachment.name,
        fileId: attachment.fileId,
        contentType: attachment.contentType,
        size: attachment.size
      };
      if (attachment.assetId !== void 0 && attachment.assetId !== null) {
        mapped.assetId = attachment.assetId;
      }
      if (attachment.clipId !== void 0 && attachment.clipId !== null) {
        mapped.clipId = attachment.clipId;
      }
      return mapped;
    }
    function mapAttachments(attachments) {
      if (!attachments || attachments.length === 0) {
        return [];
      }
      return attachments.map(mapAttachment);
    }
  }
});

// libs/comments/dist/utils/mapCommentResponse.js
var require_mapCommentResponse = __commonJS({
  "libs/comments/dist/utils/mapCommentResponse.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.mapCommentResponse = mapCommentResponse2;
    exports2.mapCommentsResponse = mapCommentsResponse;
    exports2.mapPaginatedCommentsResponse = mapPaginatedCommentsResponse2;
    var mapAttachment_1 = require_mapAttachment();
    function mapCommentResponse2(comment) {
      const plainComment = comment.toObject ? comment.toObject() : comment;
      return {
        ...plainComment,
        attachments: (0, mapAttachment_1.mapAttachments)(plainComment.attachments),
        replies: plainComment.replies?.map((reply) => {
          const plainReply = reply.toObject ? reply.toObject() : reply;
          return {
            ...plainReply,
            attachments: (0, mapAttachment_1.mapAttachments)(plainReply.attachments)
          };
        })
      };
    }
    function mapCommentsResponse(comments) {
      return comments.map(mapCommentResponse2);
    }
    function mapPaginatedCommentsResponse2(paginatedResult) {
      return {
        items: mapCommentsResponse(paginatedResult.items),
        pagination: paginatedResult.pagination
      };
    }
  }
});

// libs/comments/dist/index.js
var require_dist13 = __commonJS({
  "libs/comments/dist/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.SORT_DIRECTION = void 0;
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_CreateCommentDto(), exports2);
    tslib_1.__exportStar(require_PatchCommentDto(), exports2);
    tslib_1.__exportStar(require_SearchCommentsDto(), exports2);
    tslib_1.__exportStar(require_CommentWithReplies(), exports2);
    tslib_1.__exportStar(require_ICommentRepository(), exports2);
    tslib_1.__exportStar(require_ICommentService(), exports2);
    tslib_1.__exportStar(require_IFileStorageService(), exports2);
    tslib_1.__exportStar(require_IEntityAttachmentService(), exports2);
    tslib_1.__exportStar(require_CommentRepository(), exports2);
    tslib_1.__exportStar(require_CommentService(), exports2);
    tslib_1.__exportStar(require_EntityAttachmentService(), exports2);
    tslib_1.__exportStar(require_mapCommentResponse(), exports2);
    tslib_1.__exportStar(require_extractMentions(), exports2);
    var pagination_1 = require_dist6();
    Object.defineProperty(exports2, "SORT_DIRECTION", { enumerable: true, get: function() {
      return pagination_1.SORT_DIRECTION;
    } });
  }
});

// apps/story-api/src/app.ts
var import_express19 = __toESM(require("express"));

// apps/story-api/src/middlewares/ErrorMiddleware.ts
var import_http_errors = __toESM(require_dist());

// apps/story-api/src/logger/Logger.ts
var import_logger = __toESM(require_dist2());
var logger = (0, import_logger.createDefaultLogger)();
var httpLogger = (0, import_logger.createHttpLogger)(logger);

// apps/story-api/src/middlewares/ErrorMiddleware.ts
var onError = (err, _request, response, next) => {
  Error.captureStackTrace(err);
  if (err instanceof import_http_errors.BaseError) {
    if (err.isOperational) {
      response.status(err.httpCode).json({ success: false, message: err.message, data: err.data });
      next();
      return;
    }
  }
  const error = new import_http_errors.InternalServerError(err.message);
  response.status(error.httpCode).json({ success: false, message: error.message });
  logger.error(error.errorMessage());
  next();
  return;
};
var ErrorMiddleware_default = onError;

// apps/story-api/src/app.ts
var import_swagger_ui_express = __toESM(require("swagger-ui-express"));

// apps/story-api/src/router/v1/Router.ts
var import_express16 = __toESM(require("express"));

// apps/story-api/src/api/v1/healthcheck/router/HealthcheckRouter.ts
var import_express = __toESM(require("express"));
var import_http_errors2 = __toESM(require_dist());
var routerHealthcheck = import_express.default.Router();
routerHealthcheck.get("/", (_req, res) => {
  try {
    logger.info("Healthcheck endpoint hit");
    res.status(import_http_errors2.HttpStatusCode.OK).json({ message: "OK" });
  } catch (error) {
    logger.error("Could not reach healthcheck endpoint");
    throw error;
  }
});
var HealthcheckRouter_default = routerHealthcheck;

// apps/story-api/src/api/v1/pitches/router/PitchRouter.ts
var import_express2 = __toESM(require("express"));

// apps/story-api/src/api/v1/pitches/controllers/PitchController.ts
var import_http_errors3 = __toESM(require_dist());
var import_auth = __toESM(require_dist4());
var import_audit = __toESM(require_dist5());
var PitchController = class extends import_audit.AuditableController {
  constructor(pitchService3) {
    super(pitchService3);
  }
  createPitch = async (req, res, next) => {
    try {
      const userId = (0, import_auth.getUserIdFromToken)(req);
      const pitchData = req.locals.body;
      const pitch = await this.service.createPitch(pitchData, userId);
      res.status(import_http_errors3.HttpStatusCode.CREATED).send({ success: true, data: pitch });
    } catch (error) {
      next(
        new import_http_errors3.InternalServerError(
          "Could not create a pitch",
          error instanceof Error ? error.message : "Unknown error"
        )
      );
      return;
    }
  };
  getPitchById = async (req, res, next) => {
    try {
      const params = req.locals.params;
      const { id } = params;
      const pitch = await this.service.getPitchById(id);
      if (!pitch) {
        next(new import_http_errors3.NotFoundError("Error retrieving pitch"));
        return;
      }
      res.status(import_http_errors3.HttpStatusCode.OK).send({ success: true, data: pitch });
    } catch (error) {
      next(
        new import_http_errors3.InternalServerError(
          "Error retrieving pitch",
          error instanceof Error ? error.message : "Unknown error"
        )
      );
      return;
    }
  };
  putPitch = async (req, res, next) => {
    try {
      const body = req.locals.body;
      const params = req.locals.params;
      const { id } = params;
      const userId = (0, import_auth.getUserIdFromToken)(req);
      const updateData = body;
      const updatedPitch = await this.service.updatePitch(
        id,
        updateData,
        userId
      );
      if (!updatedPitch) {
        next(new import_http_errors3.NotFoundError("Error retrieving pitch"));
        return;
      }
      res.status(import_http_errors3.HttpStatusCode.OK).send({ success: true, data: updatedPitch });
    } catch (error) {
      if (error instanceof import_http_errors3.NotFoundError) {
        next(error);
      } else {
        next(
          new import_http_errors3.InternalServerError(
            "Error updating pitch",
            error instanceof Error ? error.message : "Unknown error"
          )
        );
      }
    }
  };
  patchPitch = async (req, res, next) => {
    try {
      const userId = (0, import_auth.getUserIdFromToken)(req);
      const params = req.locals.params;
      const body = req.locals.body;
      const { id } = params;
      const { operations } = body;
      const pitch = await this.service.patchPitch(
        id,
        operations,
        userId
      );
      res.status(import_http_errors3.HttpStatusCode.OK).send({ success: true, data: pitch });
    } catch (error) {
      next(error);
    }
  };
  getPitches = async (req, res, next) => {
    try {
      const query = req.locals.query;
      const data = await this.service.getPitches(query);
      res.status(import_http_errors3.HttpStatusCode.OK).send({ success: true, data });
    } catch (error) {
      next(error);
      return;
    }
  };
};

// apps/story-api/src/core/v1/pitches/dtos/CreatePitchDto.ts
var import_dayjs = __toESM(require("dayjs"));
var import_zod = require("zod");
var import_database_models = __toESM(require_dist3());
var StatusEnum = import_zod.z.enum([
  import_database_models.PITCH_STATUS.DRAFT,
  import_database_models.PITCH_STATUS.AWAITING_APPROVAL
]);
var MediaEnum = import_zod.z.enum(Object.values(import_database_models.MEDIA_TYPES)).optional();
var RelatedObject = import_zod.z.object({
  type: import_zod.z.enum(Object.values(import_database_models.RELATED_OBJECT_TYPES)),
  relatedId: import_zod.z.string()
});
var CreatePitchSchema = import_zod.z.object({
  slug: import_zod.z.string().min(1, "Slug is required"),
  description: import_zod.z.string().min(1, "Description is required"),
  approver: import_zod.z.string().regex(/^[a-fA-F0-9]{32}$/, "Invalid user ID format"),
  status: StatusEnum,
  mediaType: MediaEnum,
  program: import_zod.z.string().regex(/^[a-zA-Z0-9]+$/, "Program code must be alphanumeric").optional(),
  channels: import_zod.z.array(
    import_zod.z.string().regex(/^[a-zA-Z0-9]+$/, "Channel code must be alphanumeric")
  ).optional(),
  tags: import_zod.z.array(import_zod.z.string()).optional(),
  deadline: import_zod.z.string().refine((val) => (0, import_dayjs.default)(val).isValid(), "Invalid date format").transform((val) => import_dayjs.default.utc(val).toDate()).optional(),
  links: import_zod.z.array(import_database_models.LinkObject).optional(),
  related: import_zod.z.array(RelatedObject).optional(),
  attachments: import_zod.z.array(import_database_models.AttachmentObject).optional()
});

// apps/story-api/src/core/v1/pitches/dtos/GetPitchDto.ts
var import_zod2 = require("zod");
var GetPitchSchema = import_zod2.z.object({
  id: import_zod2.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid Pitch ID format")
});

// apps/story-api/src/core/v1/pitches/dtos/GetPitchesDto.ts
var import_zod3 = require("zod");
var import_database_models3 = __toESM(require_dist3());

// apps/story-api/src/config/Config.ts
var import_dotenv = __toESM(require("dotenv"));
var import_fs = __toESM(require("fs"));
var import_path = __toESM(require("path"));
var import_database_models2 = __toESM(require_dist3());
import_dotenv.default.config();
var loadNotificationConfig = () => {
  try {
    const configPath = import_path.default.join(
      process.cwd(),
      "notification-delivery-channels.json"
    );
    const configData = import_fs.default.readFileSync(configPath, "utf8");
    return JSON.parse(configData);
  } catch {
    console.warn(
      "Could not load notification delivery channels config, using defaults"
    );
    return {
      notifications: {
        // load default channels if not found in the config file
        pitch: {
          deliveryChannels: {
            PITCH_REQUEST_APPROVAL: ["in-app", "email"],
            PITCH_REQUEST_CHANGES: ["in-app", "email"],
            PITCH_APPROVED: ["in-app", "email"],
            PITCH_REJECTED: ["in-app", "email"],
            PITCH_APPROVER_CHANGED: ["in-app", "email"],
            PITCH_MODIFIED: ["in-app", "email"],
            PITCH_DECISION_COMMENT_ADDED: ["in-app", "email"]
          },
          defaultChannels: ["in-app", "email"]
        },
        comment: {
          deliveryChannels: {
            COMMENT_CREATED: ["in-app", "email"],
            COMMENT_MENTIONED: ["in-app", "email"]
          },
          defaultChannels: ["in-app", "email"]
        }
      }
    };
  }
};
var notificationConfig = loadNotificationConfig();
var convertToDeliveryTypes = (channels) => {
  return channels.map((channel) => {
    switch (channel.trim().toLowerCase()) {
      case "in-app":
        return import_database_models2.DELIVERY_TYPE.IN_APP;
      case "email":
        return import_database_models2.DELIVERY_TYPE.EMAIL;
      case "teams":
        return import_database_models2.DELIVERY_TYPE.TEAMS;
      case "slack":
        return import_database_models2.DELIVERY_TYPE.SLACK;
      default:
        return import_database_models2.DELIVERY_TYPE.IN_APP;
    }
  });
};
var getDeliveryChannelsForEvent = (eventType) => {
  const pitchConfig = notificationConfig.notifications.pitch;
  const commentConfig = notificationConfig.notifications.comment;
  switch (eventType) {
    case import_database_models2.EVENT_TYPE.PITCH_REQUEST_APPROVAL:
      return convertToDeliveryTypes(
        pitchConfig.deliveryChannels.PITCH_REQUEST_APPROVAL || pitchConfig.defaultChannels
      );
    case import_database_models2.EVENT_TYPE.PITCH_REQUEST_CHANGES:
      return convertToDeliveryTypes(
        pitchConfig.deliveryChannels.PITCH_REQUEST_CHANGES || pitchConfig.defaultChannels
      );
    case import_database_models2.EVENT_TYPE.PITCH_APPROVED:
      return convertToDeliveryTypes(
        pitchConfig.deliveryChannels.PITCH_APPROVED || pitchConfig.defaultChannels
      );
    case import_database_models2.EVENT_TYPE.PITCH_REJECTED:
      return convertToDeliveryTypes(
        pitchConfig.deliveryChannels.PITCH_REJECTED || pitchConfig.defaultChannels
      );
    case import_database_models2.EVENT_TYPE.PITCH_APPROVER_CHANGED:
      return convertToDeliveryTypes(
        pitchConfig.deliveryChannels.PITCH_APPROVER_CHANGED || pitchConfig.defaultChannels
      );
    case import_database_models2.EVENT_TYPE.PITCH_MODIFIED:
      return convertToDeliveryTypes(
        pitchConfig.deliveryChannels.PITCH_MODIFIED || pitchConfig.defaultChannels
      );
    case import_database_models2.EVENT_TYPE.PITCH_DECISION_COMMENT_ADDED:
      return convertToDeliveryTypes(
        pitchConfig.deliveryChannels.PITCH_DECISION_COMMENT_ADDED || pitchConfig.defaultChannels
      );
    case import_database_models2.EVENT_TYPE.COMMENT_CREATED:
      return convertToDeliveryTypes(
        commentConfig.deliveryChannels.COMMENT_CREATED || commentConfig.defaultChannels
      );
    case import_database_models2.EVENT_TYPE.COMMENT_MENTIONED:
      return convertToDeliveryTypes(
        commentConfig.deliveryChannels.COMMENT_MENTIONED || commentConfig.defaultChannels
      );
    default:
      return convertToDeliveryTypes(pitchConfig.defaultChannels);
  }
};
var amppPlatformUrl = process.env.AMPP_PLATFORM_URL || "https://digitaljoy.cloud.grassvalley.com";
var amppFolderApiUrl = `${amppPlatformUrl}/api/v1/store/folder`;
var amppEssenceApiUrl = `${amppPlatformUrl}/api/store/essence-ref/v1`;
var amppIdentityProviderUrl = `${amppPlatformUrl}/identity`;
var amppSearchApiUrl = `${amppPlatformUrl}/api/v1/search`;
var s3FileStorePath = process.env.S3_FILE_STORE_PATH || "s3://eu-west-1.dj-s3-store/scs-file-store.partner-digitaljoy";
var s3Bucket = process.env.S3_BUCKET || "dj-s3-store";
var s3BucketRegion = process.env.S3_BUCKET_REGION || "eu-west-1";
var config = {
  port: Number(process.env.PORT) || 3e3,
  nodeEnv: process.env.NODE_ENV || "development",
  mongodbUri: process.env.MONGODB_URI || "mongodb://localhost:27017",
  logLevel: process.env.LOG_LEVEL || "info",
  mongodbMaxPoolSize: Number(process.env.MONGODB_MAX_POOL_SIZE) || 10,
  mongodbMinPoolSize: Number(process.env.MONGODB_MIN_POOL_SIZE) || 2,
  mongodbMaxIdleTime: Number(process.env.MONGODB_MAX_IDLE_TIME) || 3e4,
  mongodbWaitQueueTimeout: Number(process.env.MONGODB_WAIT_QUEUE_TIMEOUT) || 5e3,
  jwksUri: process.env.JWKS_URI || "",
  jwksIssuer: process.env.JWKS_ISSUER || "",
  jwksAudience: process.env.JWKS_AUDIENCE || "",
  jwksCacheMaxEntries: Number(process.env.JWKS_CACHE_MAX_ENTRIES) || 10,
  jwksCacheMaxAge: Number(process.env.JWKS_CACHE_MAX_AGE) || 36e5,
  jwksRequestsPerMinute: Number(process.env.JWKS_REQUESTS_PER_MINUTE) || 10,
  amppPlatformUrl,
  amppClientId: process.env.AMPP_CLIENT_ID || "",
  amppApiKey: process.env.AMPP_API_KEY || "",
  apiFoldersHierarchyLevel: Number(process.env.API_FOLDERS_HIERARCHY_LEVEL) || 2,
  paginationDefaultLimit: Number(process.env.PAGINATION_DEFAULT_LIMIT) || 50,
  paginationMaxLimit: Number(process.env.PAGINATION_MAX_LIMIT) || 100,
  amppFolderApiUrl,
  amppEssenceApiUrl,
  amppIdentityProviderUrl,
  amppSearchApiUrl,
  awsRegion: process.env.AWS_REGION || "us-east-1",
  awsAccessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
  awsSecretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "",
  swaggerApiHost: process.env.SWAGGER_API_HOST || "",
  s3FileStorePath,
  s3Bucket,
  s3BucketRegion,
  youtube: {
    clientId: process.env.YOUTUBE_CLIENT_ID || "",
    clientSecret: process.env.YOUTUBE_CLIENT_SECRET || "",
    redirectUri: process.env.YOUTUBE_REDIRECT_URI || ""
  },
  mos: {
    enabled: process.env.MOS_ENABLED === "true" || false,
    mosID: process.env.MOS_ID || "nrcs.story.api",
    manufacturer: process.env.MOS_MANUFACTURER || "Digital Joy",
    model: process.env.MOS_MODEL || "NRCS Story API",
    hwRev: process.env.MOS_HW_REV || "1.0",
    swRev: process.env.MOS_SW_REV || "1.0.0",
    DOM: process.env.MOS_DOM || (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
    SN: process.env.MOS_SN || "0001",
    mosRev: process.env.MOS_REV || "2.8.4",
    debug: process.env.MOS_DEBUG === "true" || false,
    ports: {
      lower: Number(process.env.MOS_PORT_LOWER) || 10540,
      upper: Number(process.env.MOS_PORT_UPPER) || 10541,
      query: Number(process.env.MOS_PORT_QUERY) || 10542
    }
  },
  getDeliveryChannelsForEvent
};

// apps/story-api/src/swagger/v1/swagger.ts
var import_audit2 = __toESM(require_dist5());
var import_users = __toESM(require_dist7());
var import_teams = __toESM(require_dist8());
var import_ai_service = __toESM(require_dist9());
var swagger_default = {
  openapi: "3.0.0",
  info: {
    title: "NRCS Story API",
    description: "NRCS API managing stories",
    version: "1.0.0"
  },
  servers: [
    {
      url: "http://localhost:3000",
      description: "Development server"
    }
  ],
  tags: [
    {
      name: "Healthcheck"
    },
    {
      name: "Auth"
    },
    {
      name: "Pitches"
    },
    {
      name: "Stories"
    },
    {
      name: "Folders"
    },
    {
      name: "Pages"
    },
    {
      name: "Attachments"
    },
    {
      name: "DistributionBundles"
    },
    {
      name: "Comments"
    },
    {
      name: "Users"
    },
    {
      name: "Teams"
    },
    {
      name: "AI"
    }
  ],
  paths: {
    // Audit endpoints for Pitches
    ...(0, import_audit2.getAuditEndpointPaths)("story-service", "pitches", "Pitches"),
    // Audit endpoints for Stories
    ...(0, import_audit2.getAuditEndpointPaths)("story-service", "stories", "Stories"),
    // Audit endpoints for Pages
    ...(0, import_audit2.getAuditEndpointPaths)("story-service", "pages", "Pages"),
    // Audit endpoints for Folders
    ...(0, import_audit2.getAuditEndpointPaths)("story-service", "folders", "Folders"),
    // Audit endpoints for Distribution Bundles
    ...(0, import_audit2.getAuditEndpointPaths)(
      "story-service",
      "distribution-bundles",
      "DistributionBundles"
    ),
    "/api/v1/story-service/healthcheck": {
      get: {
        summary: "API Healthcheck",
        description: "Checks if the api is healthy",
        operationId: "getHealthcheck",
        tags: ["Healthcheck"],
        responses: {
          "200": {
            description: "Api is healthy",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/HealthyResponse"
                }
              }
            }
          }
        }
      }
    },
    ...import_ai_service.aiPaths,
    "/api/v1/story-service/auth/me/permissions": {
      get: {
        summary: "Get current user permissions",
        description: "Returns the authenticated user's global roles, permissions, and team-specific permissions",
        operationId: "getMyPermissions",
        tags: ["Auth"],
        security: [
          {
            bearerAuth: []
          }
        ],
        responses: {
          "200": {
            description: "User permissions retrieved successfully",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/UserPermissionsResponse"
                }
              }
            }
          },
          "401": {
            description: "Unauthorized - User not authenticated",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/v1/story-service/pitches": {
      get: {
        summary: "Get all pitches",
        description: "Get all filtered and sorted pitches",
        operationId: "getPitches",
        tags: ["Pitches"],
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "ids",
            in: "query",
            description: "Comma-separated list of pitch IDs",
            required: false,
            schema: {
              type: "string"
            },
            example: "abcdef1234567890abcdef12,abcdef1234567890abcdef13"
          },
          {
            name: "status",
            in: "query",
            description: "Status filter",
            required: false,
            schema: {
              type: "string"
            },
            example: "draft"
          },
          {
            name: "sortBy",
            in: "query",
            description: "Field to sort by",
            required: false,
            schema: {
              type: "string"
            },
            example: "Deadline"
          },
          {
            name: "sortDirection",
            in: "query",
            description: "Sort direction",
            required: false,
            schema: {
              type: "string",
              enum: ["asc", "desc"]
            },
            example: "asc"
          },
          {
            name: "page",
            in: "query",
            description: "Page number",
            required: false,
            schema: {
              type: "string"
            },
            example: "1"
          },
          {
            name: "limit",
            in: "query",
            description: "Items per page",
            required: false,
            schema: {
              type: "string"
            },
            example: "10"
          }
        ],
        responses: {
          "200": {
            description: "Pitches retrieved successfully",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/PitchesResponse"
                }
              }
            }
          },
          "400": {
            description: "Invalid request data",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      },
      post: {
        summary: "Create a new pitch",
        description: "Create a new pitch with the provided data",
        operationId: "createPitch",
        tags: ["Pitches"],
        security: [
          {
            bearerAuth: []
          }
        ],
        requestBody: {
          description: "Pitch object that needs to be added",
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/CreatePitchDto"
              }
            }
          },
          required: true
        },
        responses: {
          "201": {
            description: "Pitch created successfully",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/PitchResponse"
                }
              }
            }
          },
          "400": {
            description: "Invalid request data",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/v1/story-service/pitches/{id}": {
      get: {
        summary: "Get pitch by ID",
        description: "Returns a single pitch based on the ID",
        operationId: "getPitchById",
        tags: ["Pitches"],
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "id",
            in: "path",
            description: "ID of the pitch to return",
            required: true,
            schema: {
              type: "string"
            }
          }
        ],
        responses: {
          "200": {
            description: "Successful operation",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/PitchResponse"
                }
              }
            }
          },
          "400": {
            description: "Invalid ID format",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "404": {
            description: "Pitch not found",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      },
      put: {
        summary: "Update an existing pitch with PUT operation",
        description: "Update a pitch with the provided data",
        operationId: "updatePitch",
        tags: ["Pitches"],
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "id",
            in: "path",
            description: "ID of the pitch to update",
            required: true,
            schema: {
              type: "string"
            }
          }
        ],
        requestBody: {
          description: "Pitch object with updated information",
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/PutPitchDto"
              }
            }
          },
          required: true
        },
        responses: {
          "200": {
            description: "Pitch updated successfully",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/PitchResponse"
                }
              }
            }
          },
          "400": {
            description: "Invalid request data",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "404": {
            description: "Pitch not found",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      },
      patch: {
        summary: "Update an existing pitch with PATCH operation",
        description: "Update specific fields of a pitch using JSON Patch format",
        operationId: "patchPitch",
        tags: ["Pitches"],
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "id",
            in: "path",
            description: "ID of the pitch to update",
            required: true,
            schema: {
              type: "string"
            }
          }
        ],
        requestBody: {
          description: "Array of update operations",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  operations: {
                    type: "array",
                    items: {
                      $ref: "#/components/schemas/PatchPitchOperation"
                    }
                  }
                }
              }
            }
          },
          required: true
        },
        responses: {
          "200": {
            description: "Pitch updated successfully",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/PitchResponse"
                }
              }
            }
          },
          "400": {
            description: "Invalid ID format or malformed request",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "403": {
            description: "Forbidden - User lacks permission to modify resource",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "404": {
            description: "Pitch not found",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "422": {
            description: "Business validation failed",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/v1/story-service/stories": {
      get: {
        summary: "Get all stories",
        description: "Get all filtered and sorted stories",
        operationId: "getStories",
        tags: ["Stories"],
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "ids",
            in: "query",
            description: "Comma-separated list of story IDs",
            required: false,
            schema: {
              type: "string"
            },
            example: "abcdef1234567890abcdef12,abcdef1234567890abcdef13"
          },
          {
            name: "status",
            in: "query",
            description: "Status filter",
            required: false,
            schema: {
              type: "string"
            },
            example: "Draft"
          },
          {
            name: "sortBy",
            in: "query",
            description: "Field to sort by",
            required: false,
            schema: {
              type: "string"
            },
            example: "createdAt"
          },
          {
            name: "sortDirection",
            in: "query",
            description: "Sort direction",
            required: false,
            schema: {
              type: "string",
              enum: ["asc", "desc"]
            },
            example: "asc"
          },
          {
            name: "page",
            in: "query",
            description: "Page number",
            required: false,
            schema: {
              type: "string"
            },
            example: "1"
          },
          {
            name: "limit",
            in: "query",
            description: "Items per page",
            required: false,
            schema: {
              type: "string"
            },
            example: "10"
          }
        ],
        responses: {
          "200": {
            description: "Stories retrieved successfully",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/StoriesResponse"
                }
              }
            }
          },
          "400": {
            description: "Invalid request data",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      },
      post: {
        summary: "Create a new story",
        description: "Create a new story with the provided data",
        operationId: "createStory",
        tags: ["Stories"],
        security: [
          {
            bearerAuth: []
          }
        ],
        requestBody: {
          description: "Story object that needs to be added",
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/CreateStoryDto"
              }
            }
          },
          required: true
        },
        responses: {
          "201": {
            description: "Story created successfully",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/StoryResponse"
                }
              }
            }
          },
          "400": {
            description: "Invalid request data",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "403": {
            description: "Forbidden",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "422": {
            description: "Business Validation failed",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/v1/story-service/stories/{id}": {
      get: {
        summary: "Get story by ID",
        description: "Returns a single story based on the ID",
        operationId: "getStoryById",
        tags: ["Stories"],
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "id",
            in: "path",
            description: "ID of the story to return",
            required: true,
            schema: {
              type: "string"
            }
          }
        ],
        responses: {
          "200": {
            description: "Successful operation",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/StoryResponse"
                }
              }
            }
          },
          "400": {
            description: "Invalid ID format",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "404": {
            description: "Story not found",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      },
      patch: {
        summary: "Update an existing story with PATCH operation",
        description: "Update specific fields of a story using JSON Patch format",
        operationId: "patchStory",
        tags: ["Stories"],
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "id",
            in: "path",
            description: "ID of the story to update",
            required: true,
            schema: {
              type: "string"
            }
          }
        ],
        requestBody: {
          description: "Array of update operations",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  operations: {
                    type: "array",
                    items: {
                      $ref: "#/components/schemas/PatchStoryOperation"
                    }
                  }
                }
              }
            }
          },
          required: true
        },
        responses: {
          "200": {
            description: "Story updated successfully",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/StoryResponse"
                }
              }
            }
          },
          "400": {
            description: "Invalid ID format or malformed request",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "403": {
            description: "Forbidden - User lacks permission to modify resource",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "404": {
            description: "Story not found",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "422": {
            description: "Business validation failed",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/v1/story-service/folders": {
      post: {
        summary: "Create a new folder",
        description: "Create a new folder with the provided data",
        operationId: "createFolder",
        tags: ["Folders"],
        security: [
          {
            bearerAuth: []
          }
        ],
        requestBody: {
          description: "Folder object that needs to be added",
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/CreateFolderDto"
              }
            }
          },
          required: true
        },
        responses: {
          "201": {
            description: "Folder created successfully",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/FolderResponse"
                }
              }
            }
          },
          "400": {
            description: "Invalid request data",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "403": {
            description: "Forbidden - Cannot add folder to another user's folder",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "404": {
            description: "Parent folder not found",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "422": {
            description: "Unprocessable entity - Constraints violation",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      },
      get: {
        summary: "Get folders and their content",
        description: "Fetches folders and their content.",
        operationId: "getFolders",
        tags: ["Folders"],
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "parentId",
            in: "query",
            description: "ID of the root folder",
            required: false,
            schema: {
              type: "string"
            }
          },
          {
            name: "expand",
            in: "query",
            description: "If set to 'all', loads all nested children recursively",
            required: false,
            schema: {
              type: "string",
              enum: ["all"]
            }
          },
          {
            name: "archived",
            in: "query",
            description: "If set to 'true', includes archived folders and pages. If omitted, loads only active items.",
            required: false,
            schema: {
              type: "boolean",
              default: false
            }
          }
        ],
        responses: {
          "200": {
            description: "Successful operation",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: {
                    $ref: "#/components/schemas/FoldersResponse"
                  }
                }
              }
            }
          },
          "400": {
            description: "Malformed input",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "403": {
            description: "Forbidden",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "404": {
            description: "Folder not found",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/v1/story-service/folders/{id}": {
      patch: {
        summary: "Update a folder",
        description: "Update specific fields of a folder using JSON Patch format",
        operationId: "updateFolder",
        tags: ["Folders"],
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "id",
            in: "path",
            description: "ID of the folder to update",
            required: true,
            schema: {
              type: "string"
            }
          }
        ],
        requestBody: {
          description: "Array of update operations",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  operations: {
                    type: "array",
                    items: {
                      $ref: "#/components/schemas/PatchFolderOperation"
                    }
                  }
                }
              }
            }
          },
          required: true
        },
        responses: {
          "200": {
            description: "Folder updated successfully",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/FolderResponse"
                }
              }
            }
          },
          "400": {
            description: "Invalid ID format or malformed request",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "403": {
            description: "Forbidden - User lacks permission to modify resource",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "404": {
            description: "Folder not found",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "422": {
            description: "Business validation failed",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/v1/story-service/folders/{id}/archive": {
      post: {
        summary: "Archive a folder",
        description: "Archives a folder and all subfolders and pages underneath it. Only accessible to the folder owner.",
        operationId: "archieveFolder",
        tags: ["Folders"],
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "id",
            in: "path",
            description: "ID of the folder to archive",
            required: true,
            schema: {
              type: "string"
            }
          }
        ],
        responses: {
          "204": {
            description: "Folder archived successfully (no content)"
          },
          "400": {
            description: "Invalid ID format",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "403": {
            description: "Forbidden",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/v1/story-service/folders/{id}/restore": {
      post: {
        summary: "Restore archived folder",
        operationId: "restoreFolder",
        tags: ["Folders"],
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" }
          }
        ],
        requestBody: {
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  newParentId: { type: "string" }
                }
              }
            }
          }
        },
        responses: {
          "204": {
            description: "Folder restored successfully (no content)"
          },
          "400": {
            description: "Invalid ID format",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "403": {
            description: "Forbidden",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "422": {
            description: "Unprocessable entity - Constraints violation",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/v1/story-service/pages": {
      post: {
        summary: "Create a new page",
        description: "Create a new page with the provided data",
        operationId: "createPage",
        tags: ["Pages"],
        security: [
          {
            bearerAuth: []
          }
        ],
        requestBody: {
          description: "Page object that needs to be added",
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/CreatePageDto"
              }
            }
          },
          required: true
        },
        responses: {
          "201": {
            description: "Page created successfully",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/PageResponse"
                }
              }
            }
          },
          "400": {
            description: "Invalid request data",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "403": {
            description: "Forbidden - Cannot add page to another user's folder",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "404": {
            description: "Parent folder not found",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "422": {
            description: "Unprocessable entity - Constraints violation",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/v1/story-service/pages/shared-with-me": {
      get: {
        summary: "Get all pages shared with user",
        description: "Returns pages shared with user",
        operationId: "getSharedPages",
        tags: ["Pages"],
        security: [
          {
            bearerAuth: []
          }
        ],
        responses: {
          "200": {
            description: "Successful operation",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/PageResponse"
                }
              }
            }
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/v1/story-service/pages/{id}": {
      get: {
        summary: "Get page by ID",
        description: "Returns a single page based on the ID",
        operationId: "getPageById",
        tags: ["Pages"],
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "id",
            in: "path",
            description: "ID of the page to return",
            required: true,
            schema: {
              type: "string"
            }
          }
        ],
        responses: {
          "200": {
            description: "Successful operation",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/PageResponse"
                }
              }
            }
          },
          "400": {
            description: "Invalid ID format",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "403": {
            description: "Forbidden - Cannot get another user's page",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "404": {
            description: "Page not found",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      },
      patch: {
        summary: "Update a page",
        description: "Update specific fields of a page using JSON Patch format",
        operationId: "updatePage",
        tags: ["Pages"],
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "id",
            in: "path",
            description: "ID of the page to update",
            required: true,
            schema: {
              type: "string"
            }
          }
        ],
        requestBody: {
          description: "Array of update operations",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  operations: {
                    type: "array",
                    items: {
                      $ref: "#/components/schemas/PatchPageOperation"
                    }
                  }
                }
              }
            }
          },
          required: true
        },
        responses: {
          "200": {
            description: "Page updated successfully",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/PageResponse"
                }
              }
            }
          },
          "400": {
            description: "Invalid ID format or malformed request",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "403": {
            description: "Forbidden - User lacks permission to modify resource",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "404": {
            description: "Page not found",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "422": {
            description: "Business validation failed",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/v1/story-service/pages/{id}/archive": {
      post: {
        summary: "Archive a page",
        description: "Archives a page and updates relevant timestamps. Only accessible to the page owner.",
        operationId: "archivePage",
        tags: ["Pages"],
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "id",
            in: "path",
            description: "ID of the page to archive",
            required: true,
            schema: {
              type: "string"
            }
          }
        ],
        responses: {
          "204": {
            description: "Page archived successfully (no content)"
          },
          "400": {
            description: "Invalid ID format",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "403": {
            description: "Forbidden",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/v1/story-service/pages/{id}/restore": {
      post: {
        summary: "Restore archived page",
        operationId: "restorePage",
        tags: ["Pages"],
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" }
          }
        ],
        requestBody: {
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  newFolderId: { type: "string" }
                }
              }
            }
          }
        },
        responses: {
          "204": {
            description: "Page restored successfully (no content)"
          },
          "400": {
            description: "Invalid ID format",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "403": {
            description: "Forbidden",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "422": {
            description: "Unprocessable entity - Constraints violation",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/v1/story-service/pages/{id}/clone": {
      post: {
        summary: "Clone a page",
        operationId: "clonePage",
        tags: ["Pages"],
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" }
          }
        ],
        requestBody: {
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  newFolderId: { type: "string" }
                }
              }
            }
          }
        },
        responses: {
          "201": {
            description: "Page cloned successfully",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/PageResponse"
                }
              }
            }
          },
          "400": {
            description: "Invalid request data",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "403": {
            description: "Forbidden",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "404": {
            description: "Parent folder or page not found",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "422": {
            description: "Unprocessable entity - Constraints violation",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/v1/story-service/set-upload-folder": {
      post: {
        summary: "Set upload folder in Framelight X",
        description: "Sets and retrieves the folder ID from Framelight X for file uploads",
        operationId: "setUploadFolder",
        tags: ["Attachments"],
        security: [
          {
            bearerAuth: []
          }
        ],
        requestBody: {
          description: "File upload context information",
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/SetUploadFolderDto"
              }
            }
          },
          required: true
        },
        responses: {
          "200": {
            description: "Folder ID retrieved successfully",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/SetUploadFolderResponse"
                }
              }
            }
          },
          "400": {
            description: "Malformed input",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/v1/story-service/distribution-bundles": {
      post: {
        summary: "Create a new distribution bundle",
        description: "Create a new distribution bundle with the provided data",
        operationId: "createDistributionBundle",
        tags: ["DistributionBundles"],
        security: [
          {
            bearerAuth: []
          }
        ],
        requestBody: {
          description: "Distribution bundle object that needs to be added",
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/CreateDistributionBundleDto"
              }
            }
          },
          required: true
        },
        responses: {
          "201": {
            description: "Distribution bundle created successfully",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/DistributionBundleResponse"
                }
              }
            }
          },
          "400": {
            description: "Invalid request data",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "403": {
            description: "Forbidden",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "404": {
            description: "Story or destination not found",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "422": {
            description: "Business validation failed",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      },
      get: {
        summary: "Get distribution bundles by story ID",
        description: "Get all distribution bundles for a specific story",
        operationId: "getDistributionBundlesByStoryId",
        tags: ["DistributionBundles"],
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "storyId",
            in: "query",
            description: "ID of the story to get distribution bundles for",
            required: true,
            schema: {
              type: "string",
              pattern: "^[a-fA-F0-9]{24}$"
            },
            example: "507f1f77bcf86cd799439011"
          }
        ],
        responses: {
          "200": {
            description: "Distribution bundles retrieved successfully",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/DistributionBundlesResponse"
                }
              }
            }
          },
          "400": {
            description: "Invalid story ID format",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "404": {
            description: "Story not found",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/v1/story-service/distribution-bundles/{id}": {
      get: {
        summary: "Get distribution bundle by ID",
        description: "Returns a single distribution bundle based on the ID",
        operationId: "getDistributionBundleById",
        tags: ["DistributionBundles"],
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "id",
            in: "path",
            description: "ID of the distribution bundle to return",
            required: true,
            schema: {
              type: "string",
              pattern: "^[a-fA-F0-9]{24}$"
            },
            example: "507f1f77bcf86cd799439011"
          }
        ],
        responses: {
          "200": {
            description: "Successful operation",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/DistributionBundleResponse"
                }
              }
            }
          },
          "400": {
            description: "Invalid ID format",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "404": {
            description: "Distribution bundle not found",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      },
      patch: {
        summary: "Update a distribution bundle",
        description: "Partially update a distribution bundle using JSON Patch operations",
        operationId: "patchDistributionBundle",
        tags: ["DistributionBundles"],
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "id",
            in: "path",
            description: "ID of the distribution bundle to update",
            required: true,
            schema: {
              type: "string",
              pattern: "^[a-fA-F0-9]{24}$"
            },
            example: "507f1f77bcf86cd799439011"
          }
        ],
        requestBody: {
          description: "Array of patch operations",
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/PatchDistributionBundleDto"
              }
            }
          },
          required: true
        },
        responses: {
          "200": {
            description: "Distribution bundle updated successfully",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/DistributionBundleResponse"
                }
              }
            }
          },
          "400": {
            description: "Invalid request data or operation",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "404": {
            description: "Distribution bundle not found",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "422": {
            description: "Business validation failed",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/v1/story-service/distribution-bundles/{id}/validate": {
      post: {
        summary: "Validate distribution bundle",
        description: "Validates a distribution bundle against platform requirements",
        operationId: "validateDistributionBundle",
        tags: ["DistributionBundles"],
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "id",
            in: "path",
            description: "ID of the distribution bundle to validate",
            required: true,
            schema: {
              type: "string",
              pattern: "^[a-fA-F0-9]{24}$"
            },
            example: "507f1f77bcf86cd799439011"
          }
        ],
        responses: {
          "200": {
            description: "Validation completed successfully",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: {
                    $ref: "#/components/schemas/ValidationRequirementResult"
                  }
                }
              }
            }
          },
          "400": {
            description: "Invalid ID format",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "404": {
            description: "Distribution bundle not found",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/v1/story-service/distribution-bundles/{id}/publish": {
      post: {
        summary: "Publish distribution bundle",
        description: "Publish a distribution bundle to the specified destination",
        operationId: "publishDistributionBundle",
        tags: ["DistributionBundles"],
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "id",
            in: "path",
            description: "ID of the distribution bundle to publish",
            required: true,
            schema: {
              type: "string",
              pattern: "^[a-fA-F0-9]{24}$"
            },
            example: "507f1f77bcf86cd799439011"
          }
        ],
        responses: {
          "200": {
            description: "Distribution bundle published successfully",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/DistributionBundleResponse"
                }
              }
            }
          },
          "400": {
            description: "Bad request - bundle may already be published",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "404": {
            description: "Distribution bundle not found",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/v1/story-service/distribution-bundles/{id}/video-status": {
      get: {
        summary: "Get video upload status",
        description: "Get the video upload and processing status from YouTube or Facebook for a published distribution bundle",
        operationId: "getVideoStatus",
        tags: ["DistributionBundles"],
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "id",
            in: "path",
            description: "ID of the distribution bundle",
            required: true,
            schema: {
              type: "string",
              pattern: "^[a-fA-F0-9]{24}$"
            },
            example: "507f1f77bcf86cd799439011"
          }
        ],
        responses: {
          "200": {
            description: "Video status retrieved successfully",
            content: {
              "application/json": {
                schema: {
                  oneOf: [
                    {
                      $ref: "#/components/schemas/YouTubeVideoStatusResponse"
                    },
                    {
                      $ref: "#/components/schemas/FacebookVideoStatusResponse"
                    }
                  ]
                }
              }
            }
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "404": {
            description: "Distribution bundle, destination, or video ID not found",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/v1/story-service/broadcast-bundles": {
      post: {
        summary: "Create a new broadcast bundle",
        description: "Create a new broadcast bundle with the provided data",
        operationId: "createBroadcastBundle",
        tags: ["BroadcastBundles"],
        security: [
          {
            bearerAuth: []
          }
        ],
        requestBody: {
          description: "Broadcast bundle object that needs to be added",
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/CreateBroadcastBundleDto"
              }
            }
          },
          required: true
        },
        responses: {
          "201": {
            description: "Broadcast bundle created successfully",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/BroadcastBundleResponse"
                }
              }
            }
          },
          "400": {
            description: "Invalid request data",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "403": {
            description: "Forbidden",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "404": {
            description: "Story not found",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "422": {
            description: "Business validation failed",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      },
      get: {
        summary: "Get broadcast bundles by story ID",
        description: "Get all broadcast bundles for a specific story",
        operationId: "getBroadcastBundlesByStoryId",
        tags: ["BroadcastBundles"],
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "storyId",
            in: "query",
            description: "ID of the story to get broadcast bundles for",
            required: true,
            schema: {
              type: "string",
              pattern: "^[a-fA-F0-9]{24}$"
            },
            example: "507f1f77bcf86cd799439011"
          }
        ],
        responses: {
          "200": {
            description: "Broadcast bundles retrieved successfully",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/BroadcastBundlesResponse"
                }
              }
            }
          },
          "400": {
            description: "Invalid story ID format",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "404": {
            description: "Story not found",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/v1/story-service/broadcast-bundles/{id}": {
      get: {
        summary: "Get broadcast bundle by ID",
        description: "Returns a single broadcast bundle based on the ID",
        operationId: "getBroadcastBundleById",
        tags: ["BroadcastBundles"],
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "id",
            in: "path",
            description: "ID of the broadcast bundle to return",
            required: true,
            schema: {
              type: "string",
              pattern: "^[a-fA-F0-9]{24}$"
            },
            example: "507f1f77bcf86cd799439011"
          }
        ],
        responses: {
          "200": {
            description: "Successful operation",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/BroadcastBundleWithElementsResponse"
                }
              }
            }
          },
          "400": {
            description: "Invalid ID format",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "404": {
            description: "Broadcast bundle not found",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      },
      patch: {
        summary: "Update a broadcast bundle",
        description: "Partially update a broadcast bundle using JSON Patch operations",
        operationId: "patchBroadcastBundle",
        tags: ["BroadcastBundles"],
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "id",
            in: "path",
            description: "ID of the broadcast bundle to update",
            required: true,
            schema: {
              type: "string",
              pattern: "^[a-fA-F0-9]{24}$"
            },
            example: "507f1f77bcf86cd799439011"
          }
        ],
        requestBody: {
          description: "Array of patch operations",
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/PatchBroadcastBundleDto"
              }
            }
          },
          required: true
        },
        responses: {
          "200": {
            description: "Broadcast bundle updated successfully",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/BroadcastBundleResponse"
                }
              }
            }
          },
          "400": {
            description: "Invalid request data or operation",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "404": {
            description: "Broadcast bundle not found",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "422": {
            description: "Business validation failed",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/v1/story-service/comments": {
      post: {
        summary: "Create a comment",
        description: "Create a new comment on a Story, Pitch, DistributionBundle or BroadcastBundle",
        operationId: "createComment",
        tags: ["Comments"],
        security: [
          {
            bearerAuth: []
          }
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/CreateCommentDto"
              }
            }
          }
        },
        responses: {
          "201": {
            description: "Comment created successfully",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: {
                      type: "boolean",
                      example: true
                    },
                    data: {
                      $ref: "#/components/schemas/Comment"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/v1/story-service/comments/search": {
      get: {
        summary: "Search comments",
        description: "Search comments by text query or list all comments. If query is omitted, returns all comments (optionally filtered by entityType)",
        operationId: "searchComments",
        tags: ["Comments"],
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "query",
            in: "query",
            required: false,
            schema: {
              type: "string"
            },
            example: "important feedback"
          },
          {
            name: "entityType",
            in: "query",
            required: false,
            schema: {
              type: "string",
              enum: ["Story", "Pitch", "DistributionBundle", "BroadcastBundle"]
            }
          },
          {
            name: "limit",
            in: "query",
            schema: {
              type: "integer",
              default: 50
            }
          },
          {
            name: "page",
            in: "query",
            schema: {
              type: "integer",
              default: 1
            }
          },
          {
            name: "sortDirection",
            in: "query",
            schema: {
              type: "string",
              enum: ["asc", "desc"],
              default: "desc"
            },
            description: "Sort direction for search results (asc = oldest first, desc = newest first). Only applies when query is omitted."
          }
        ],
        responses: {
          "200": {
            description: "Search results",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: {
                      type: "boolean",
                      example: true
                    },
                    data: {
                      type: "object",
                      properties: {
                        items: {
                          type: "array",
                          items: {
                            $ref: "#/components/schemas/Comment"
                          }
                        },
                        pagination: {
                          $ref: "#/components/schemas/Pagination"
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/v1/story-service/comments/entity/{entityType}/{entityId}": {
      get: {
        summary: "Get comments by entity",
        description: "Get all comments for a specific Story, Pitch, DistributionBundle, or BroadcastBundle",
        operationId: "getCommentsByEntity",
        tags: ["Comments"],
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "entityType",
            in: "path",
            required: true,
            schema: {
              type: "string",
              enum: ["Story", "Pitch", "DistributionBundle", "BroadcastBundle"]
            }
          },
          {
            name: "entityId",
            in: "path",
            required: true,
            schema: {
              type: "string"
            },
            example: "507f1f77bcf86cd799439011"
          },
          {
            name: "limit",
            in: "query",
            schema: {
              type: "integer",
              default: 50
            }
          },
          {
            name: "page",
            in: "query",
            schema: {
              type: "integer",
              default: 1
            }
          },
          {
            name: "sortDirection",
            in: "query",
            schema: {
              type: "string",
              enum: ["asc", "desc"],
              default: "desc"
            },
            description: "Sort direction for comments (asc = oldest first, desc = newest first)"
          },
          {
            name: "replySortDirection",
            in: "query",
            schema: {
              type: "string",
              enum: ["asc", "desc"],
              default: "desc"
            },
            description: "Sort direction for embedded replies (asc = oldest first, desc = newest first)"
          }
        ],
        responses: {
          "200": {
            description: "Comments retrieved successfully",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: {
                      type: "boolean",
                      example: true
                    },
                    data: {
                      type: "object",
                      properties: {
                        items: {
                          type: "array",
                          items: {
                            $ref: "#/components/schemas/Comment"
                          }
                        },
                        pagination: {
                          $ref: "#/components/schemas/Pagination"
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/v1/story-service/comments/{commentId}": {
      get: {
        summary: "Get a comment",
        description: "Get a specific comment by ID",
        operationId: "getComment",
        tags: ["Comments"],
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "commentId",
            in: "path",
            required: true,
            schema: {
              type: "string"
            },
            example: "507f1f77bcf86cd799439011"
          }
        ],
        responses: {
          "200": {
            description: "Comment retrieved successfully",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: {
                      type: "boolean",
                      example: true
                    },
                    data: {
                      $ref: "#/components/schemas/Comment"
                    }
                  }
                }
              }
            }
          }
        }
      },
      patch: {
        summary: "Update a comment",
        description: "Update a comment using JSON Patch operations (only by the comment creator). Supports only content updates.",
        operationId: "patchComment",
        tags: ["Comments"],
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "commentId",
            in: "path",
            required: true,
            schema: {
              type: "string"
            },
            example: "507f1f77bcf86cd799439011"
          }
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/PatchCommentDto"
              },
              examples: {
                "Update content": {
                  value: {
                    operations: [
                      {
                        op: "replace",
                        path: "/content",
                        value: "Updated comment content"
                      }
                    ]
                  }
                }
              }
            }
          }
        },
        responses: {
          "200": {
            description: "Comment updated successfully",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: {
                      type: "boolean",
                      example: true
                    },
                    data: {
                      $ref: "#/components/schemas/Comment"
                    }
                  }
                }
              }
            }
          }
        }
      },
      delete: {
        summary: "Delete a comment",
        description: "Delete a comment (only by the comment creator). Also deletes all direct child comments (one level only). Grandchildren and deeper descendants become orphaned. By default, attachments are removed from parent entity and S3. Use preserveAttachments=true to keep attachments on parent entity.",
        operationId: "deleteComment",
        tags: ["Comments"],
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "commentId",
            in: "path",
            required: true,
            schema: {
              type: "string"
            },
            example: "507f1f77bcf86cd799439011"
          },
          {
            name: "preserveAttachments",
            in: "query",
            required: false,
            schema: {
              type: "boolean",
              default: true
            },
            description: "If true (default), AMPP attachment references will be added to the parent entity (Story, Pitch, DistributionBundle, BroadcastBundle). S3 files are always cleaned up regardless of this flag. If false, S3 files are cleaned up without adding AMPP references to the parent.",
            example: true
          }
        ],
        responses: {
          "204": {
            description: "Comment deleted successfully"
          }
        }
      }
    },
    "/api/v1/story-service/comments/{commentId}/replies": {
      get: {
        summary: "Get comment replies",
        description: "Get all replies to a specific comment",
        operationId: "getCommentReplies",
        tags: ["Comments"],
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "commentId",
            in: "path",
            required: true,
            schema: {
              type: "string"
            },
            example: "507f1f77bcf86cd799439011"
          },
          {
            name: "limit",
            in: "query",
            schema: {
              type: "integer",
              default: 50
            }
          },
          {
            name: "page",
            in: "query",
            schema: {
              type: "integer",
              default: 1
            }
          },
          {
            name: "sortDirection",
            in: "query",
            schema: {
              type: "string",
              enum: ["asc", "desc"],
              default: "desc"
            },
            description: "Sort direction for replies (asc = oldest first, desc = newest first)"
          }
        ],
        responses: {
          "200": {
            description: "Replies retrieved successfully",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: {
                      type: "boolean",
                      example: true
                    },
                    data: {
                      type: "object",
                      properties: {
                        items: {
                          type: "array",
                          items: {
                            $ref: "#/components/schemas/Comment"
                          }
                        },
                        pagination: {
                          $ref: "#/components/schemas/Pagination"
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    // User endpoints
    ...import_users.userPaths,
    // Team endpoints
    ...import_teams.teamPaths,
    "/api/v1/story-service/files/upload": {
      post: {
        summary: "Upload file",
        description: "Upload a file to S3 storage. Returns file metadata that can be used when creating or updating comments with attachments.",
        operationId: "uploadFile",
        tags: ["Files"],
        security: [
          {
            bearerAuth: []
          }
        ],
        requestBody: {
          required: true,
          content: {
            "multipart/form-data": {
              schema: {
                type: "object",
                properties: {
                  file: {
                    type: "string",
                    format: "binary",
                    description: "File to upload (max 1GB)"
                  }
                },
                required: ["file"]
              }
            }
          }
        },
        responses: {
          "200": {
            description: "File uploaded successfully",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: {
                      type: "boolean",
                      example: true
                    },
                    data: {
                      type: "object",
                      properties: {
                        fileId: {
                          type: "string",
                          example: "uploads/550e8400-e29b-41d4-a716-446655440000-document.pdf",
                          description: "Storage key to use as fileId for downloads and attachment metadata"
                        },
                        name: {
                          type: "string",
                          example: "document.pdf",
                          description: "Original filename"
                        },
                        contentType: {
                          type: "string",
                          example: "application/pdf",
                          description: "MIME type"
                        },
                        size: {
                          type: "number",
                          example: 1024e3,
                          description: "File size in bytes"
                        }
                      },
                      required: ["fileId", "name", "contentType", "size"]
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/v1/story-service/files/{fileId}/download": {
      get: {
        summary: "Download file",
        description: "Download a file from S3 storage using the fileId (storage key)",
        operationId: "downloadFile",
        tags: ["Files"],
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "fileId",
            in: "path",
            required: true,
            schema: {
              type: "string"
            },
            description: "The storage key returned from file upload (URL encoded)",
            example: "uploads%2F550e8400-e29b-41d4-a716-446655440000-document.pdf"
          }
        ],
        responses: {
          "200": {
            description: "File stream",
            content: {
              "application/octet-stream": {
                schema: {
                  type: "string",
                  format: "binary"
                }
              }
            }
          }
        }
      }
    },
    "/api/v1/story-service/files/{fileId}": {
      delete: {
        summary: "Delete file",
        description: "Delete a file from S3 storage using the fileId (storage key)",
        operationId: "deleteFile",
        tags: ["Files"],
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "fileId",
            in: "path",
            required: true,
            schema: {
              type: "string"
            },
            description: "The storage key returned from file upload (URL encoded)",
            example: "uploads%2F550e8400-e29b-41d4-a716-446655440000-document.pdf"
          }
        ],
        responses: {
          "204": {
            description: "File deleted successfully"
          },
          "404": {
            description: "File not found",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/v1/story-service/link-preview": {
      get: {
        summary: "Get link previews",
        description: "Scrape and extract metadata from one or more external URLs. Returns Open Graph, Twitter Card, and standard HTML meta tags. Processes multiple URLs in parallel for optimal performance.",
        operationId: "getLinkPreview",
        tags: ["Link Preview"],
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: "urls",
            in: "query",
            required: true,
            schema: {
              oneOf: [
                {
                  type: "string",
                  format: "uri"
                },
                {
                  type: "array",
                  items: {
                    type: "string",
                    format: "uri"
                  },
                  minItems: 1
                }
              ]
            },
            description: "Single URL or array of URLs to scrape for metadata. Multiple URLs are processed in parallel.",
            examples: {
              single: {
                value: "https://example.com/article",
                summary: "Single URL"
              },
              multiple: {
                value: [
                  "https://example.com",
                  "https://bbc.com/news",
                  "https://youtube.com/watch?v=abc"
                ],
                summary: "Multiple URLs"
              }
            }
          }
        ],
        responses: {
          "200": {
            description: "Array of link preview metadata with URLs. Always returns an array, even for single URL requests.",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: {
                      type: "boolean",
                      example: true
                    },
                    data: {
                      type: "array",
                      items: {
                        $ref: "#/components/schemas/LinkPreviewWithUrl"
                      }
                    }
                  }
                }
              }
            }
          },
          "400": {
            description: "Invalid URL",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      }
    }
  },
  components: {
    schemas: {
      HealthyResponse: {
        type: "object",
        properties: {
          message: {
            type: "string",
            example: "OK"
          }
        }
      },
      ...import_ai_service.aiSchemas,
      UserPermissionsResponse: {
        type: "object",
        properties: {
          success: {
            type: "boolean",
            example: true
          },
          data: {
            $ref: "#/components/schemas/UserPermissionsDto"
          }
        }
      },
      UserPermissionsDto: {
        type: "object",
        properties: {
          globalRoles: {
            type: "array",
            items: {
              type: "string"
            },
            example: ["admin", "producer"]
          },
          permissions: {
            type: "array",
            items: {
              type: "string"
            },
            example: [
              "read:story",
              "create:story",
              "update:story",
              "delete:story"
            ]
          },
          teams: {
            type: "array",
            items: {
              $ref: "#/components/schemas/TeamPermissionsDto"
            }
          }
        }
      },
      TeamPermissionsDto: {
        type: "object",
        properties: {
          teamId: {
            type: "string",
            example: "507f1f77bcf86cd799439011"
          },
          teamName: {
            type: "string",
            example: "News Team"
          },
          roles: {
            type: "array",
            items: {
              type: "string"
            },
            example: ["producer"]
          },
          permissions: {
            type: "array",
            items: {
              type: "string"
            },
            example: ["read:story", "create:story"]
          }
        }
      },
      // User schemas
      ...import_users.userSchemas,
      // Team schemas
      ...import_teams.teamSchemas,
      CreatePitchDto: {
        type: "object",
        required: ["slug", "description", "approver", "status"],
        properties: {
          slug: {
            type: "string",
            example: "my-test-pitch"
          },
          description: {
            type: "string",
            example: "This is a description of the pitch"
          },
          approver: {
            type: "string",
            example: "abcdef1234567890abcdef1234567890"
          },
          status: {
            type: "string",
            enum: ["draft", "awaiting_approval"],
            example: "draft"
          },
          program: {
            type: "string",
            example: "ABC123"
          },
          channels: {
            type: "array",
            items: {
              type: "string"
            },
            example: ["XYZ789"]
          },
          tags: {
            type: "array",
            items: {
              type: "string"
            },
            example: ["tag1", "tag2"]
          },
          deadline: {
            type: "string",
            format: "date-time",
            example: "2025-05-15T00:00:00Z"
          },
          links: {
            type: "array",
            items: {
              $ref: "#/components/schemas/LinkObject"
            }
          },
          attachments: {
            type: "array",
            items: {
              $ref: "#/components/schemas/AttachmentObject"
            }
          },
          comments: {
            type: "array",
            items: {
              $ref: "#/components/schemas/CommentObject"
            }
          },
          related: {
            type: "array",
            items: {
              $ref: "#/components/schemas/RelatedObject"
            }
          }
        }
      },
      PutPitchDto: {
        type: "object",
        required: ["slug", "description", "approver", "status"],
        properties: {
          slug: {
            type: "string",
            example: "my-test-pitch"
          },
          description: {
            type: "string",
            example: "This is a description of the pitch"
          },
          approver: {
            type: "string",
            example: "abcdef1234567890abcdef1234567890"
          },
          status: {
            type: "string",
            enum: [
              "draft",
              "awaiting_approval",
              "approved",
              "rejected",
              "changes_requested"
            ],
            example: "approved"
          },
          program: {
            type: "string",
            example: "ABC123"
          },
          channels: {
            type: "array",
            items: {
              type: "string"
            },
            example: ["XYZ789"]
          },
          tags: {
            type: "array",
            items: {
              type: "string"
            },
            example: ["tag1", "tag2"]
          },
          deadline: {
            type: "string",
            format: "date-time",
            example: "2025-05-15T00:00:00Z"
          },
          links: {
            type: "array",
            items: {
              $ref: "#/components/schemas/LinkObject"
            }
          },
          attachments: {
            type: "array",
            items: {
              $ref: "#/components/schemas/AttachmentObject"
            }
          },
          comments: {
            type: "array",
            items: {
              $ref: "#/components/schemas/CommentObject"
            }
          },
          related: {
            type: "array",
            items: {
              $ref: "#/components/schemas/RelatedObject"
            }
          }
        }
      },
      PatchPitchOperation: {
        type: "object",
        required: ["op", "path", "value"],
        properties: {
          op: {
            type: "string",
            enum: ["replace", "add", "remove"],
            example: "replace"
          },
          path: {
            type: "string",
            enum: [
              "/slug",
              "/description",
              "/tags",
              "/channels",
              "/mediaTypes",
              "/program",
              "/approver",
              "/deadline",
              "/status",
              "/links",
              "/attachments",
              "/decisions"
            ],
            example: "/description"
          },
          value: {
            description: "The value to set. Type depends on the path being updated"
          }
        }
      },
      CreateFolderDto: {
        type: "object",
        required: ["name"],
        properties: {
          name: {
            type: "string",
            example: "Project Documents",
            description: "Name of the folder"
          },
          parentId: {
            type: "string",
            example: "507f1f77bcf86cd799439011",
            description: "ID of the parent folder (null for root folders)"
          },
          type: {
            type: "string",
            enum: ["folder", "notebook"],
            example: "folder",
            description: "Type of folder, can be either 'notebook' or 'folder'"
          }
        }
      },
      PatchFolderOperation: {
        type: "object",
        required: ["op", "path", "value"],
        properties: {
          op: {
            type: "string",
            enum: ["replace"],
            example: "replace"
          },
          path: {
            type: "string",
            enum: ["/name", "/parentId"],
            example: "/name"
          },
          value: {
            type: "string"
          }
        }
      },
      PatchStoryOperation: {
        type: "object",
        required: ["op", "path", "value"],
        properties: {
          op: {
            type: "string",
            enum: ["replace", "add", "remove"],
            example: "replace"
          },
          path: {
            type: "string",
            enum: [
              "/slug",
              "/description",
              "/tags",
              "/approver",
              "/status",
              "/links",
              "/attachments"
            ],
            example: "/description"
          },
          value: {
            description: "The value to set. Type depends on the path being updated"
          }
        }
      },
      CreatePageDto: {
        type: "object",
        required: ["name"],
        properties: {
          name: {
            type: "string",
            example: "Project Page",
            description: "Name of the page"
          },
          content: {
            type: "string",
            example: "This is a project Page",
            description: "Content of the page"
          },
          folderId: {
            type: "string",
            example: "507f1f77bcf86cd799439011",
            description: "ID of the parent folder (null for root)"
          },
          tags: {
            type: "array",
            items: {
              type: "string"
            },
            example: ["tag1", "tag2"]
          },
          links: {
            type: "array",
            items: {
              $ref: "#/components/schemas/LinkObject"
            }
          },
          attachments: {
            type: "array",
            items: {
              $ref: "#/components/schemas/AttachmentObject"
            }
          },
          initializeNotebook: {
            type: "boolean",
            description: "Create notebook structure if user has no pages",
            example: false
          }
        }
      },
      PatchPageOperation: {
        type: "object",
        required: ["op", "path", "value"],
        properties: {
          op: {
            type: "string",
            enum: ["replace"],
            example: "replace"
          },
          path: {
            type: "string",
            enum: [
              "/name",
              "/content",
              "/links",
              "/attachments",
              "/tags",
              "/sharedWith",
              "/folderId"
            ],
            example: "/name"
          },
          value: {
            oneOf: [
              {
                type: "string"
              },
              {
                type: "array",
                items: {
                  oneOf: [
                    {
                      $ref: "#/components/schemas/LinkObject"
                    },
                    {
                      $ref: "#/components/schemas/SharedWithObject"
                    },
                    {
                      $ref: "#/components/schemas/AttachmentObject"
                    },
                    {
                      type: "string"
                    }
                  ]
                }
              }
            ]
          }
        }
      },
      LinkObject: {
        type: "object",
        required: ["type", "url"],
        properties: {
          _id: {
            type: "string",
            example: "686e6da91b39af4a87aa49b4"
          },
          type: {
            type: "string",
            enum: ["external", "ampp"],
            example: "external"
          },
          url: {
            type: "string",
            format: "uri",
            example: "https://example.com/doc"
          },
          deeplinkId: {
            type: "string",
            example: "doc-123"
          }
        }
      },
      AttachmentObject: {
        type: "object",
        required: ["type", "assetId", "clipId"],
        properties: {
          _id: {
            type: "string",
            example: "686e6da91b39af4a87aa49b8"
          },
          type: {
            type: "string",
            enum: ["ampp"],
            example: "ampp"
          },
          assetId: {
            type: "string",
            example: "assetId"
          },
          clipId: {
            type: "string",
            example: "clipId"
          }
        }
      },
      CreateBroadcastBundleDto: {
        type: "object",
        required: ["title", "storyId", "programId"],
        properties: {
          title: {
            type: "string",
            example: "My Broadcast Bundle",
            description: "Title of the broadcast bundle"
          },
          storyId: {
            type: "string",
            pattern: "^[a-fA-F0-9]{24}$",
            example: "507f1f77bcf86cd799439011",
            description: "ID of the associated story"
          },
          programId: {
            type: "string",
            pattern: "^[a-fA-F0-9]{24}$",
            example: "507f1f77bcf86cd799439011",
            description: "ID of the associated program"
          },
          owner: {
            type: "string",
            pattern: "^[a-fA-F0-9]{32}$",
            example: "abcdef1234567890abcdef1234567890",
            description: "ID of the owner user"
          },
          approver: {
            type: "string",
            pattern: "^[a-fA-F0-9]{32}$",
            example: "abcdef1234567890abcdef1234567890",
            description: "ID of the approver user"
          },
          deadline: {
            type: "string",
            format: "date-time",
            example: "2025-05-15T00:00:00Z",
            description: "Deadline for the distribution bundle"
          },
          scheduledAt: {
            type: "string",
            format: "date-time",
            example: "2025-05-15T12:00:00Z",
            description: "Scheduled publication time"
          },
          status: {
            type: "string",
            enum: [
              "Inactive",
              "In-Progress",
              "Needs Approval",
              "Changes Needed",
              "Approved",
              "Published",
              "Deleted",
              "On Hold",
              "Canceled"
            ],
            "x-enum-varnames": [
              "INACTIVE",
              "IN_PROGRESS",
              "NEEDS_APPROVAL",
              "CHANGES_NEEDED",
              "APPROVED",
              "PUBLISHED",
              "DELETED",
              "ON_HOLD",
              "CANCELED"
            ],
            example: "Inactive",
            description: "Status of the broadcast bundle"
          },
          assignees: {
            type: "array",
            items: {
              $ref: "#/components/schemas/BroadcastAssigneeObject"
            },
            description: "List of assignees for the broadcast bundle"
          },
          mediaAssets: {
            type: "array",
            items: {
              $ref: "#/components/schemas/BroadcastMediaAssetObject"
            },
            description: "List of media assets for the broadcast bundle"
          },
          scripts: {
            type: "array",
            items: {
              $ref: "#/components/schemas/BroadcastScriptObject"
            },
            description: "List of scripts for the broadcast bundle"
          }
        }
      },
      BroadcastBundle: {
        type: "object",
        properties: {
          _id: {
            type: "string",
            example: "507f1f77bcf86cd799439011"
          },
          title: {
            type: "string",
            example: "My Broadcast Bundle"
          },
          storyId: {
            type: "string",
            example: "507f1f77bcf86cd799439022"
          },
          programId: {
            type: "string",
            example: "507f1f77bcf86cd799439022"
          },
          story: {
            type: "object",
            properties: {
              _id: {
                type: "string",
                example: "507f1f77bcf86cd799439022"
              },
              slug: {
                type: "string",
                example: "my-story-slug"
              },
              description: {
                type: "string",
                example: "Story description"
              },
              status: {
                type: "string",
                example: "draft"
              }
            }
          },
          owner: {
            type: "string",
            example: "abcdef1234567890abcdef1234567890"
          },
          approver: {
            type: "string",
            example: "abcdef1234567890abcdef1234567890"
          },
          status: {
            type: "string",
            enum: [
              "Inactive",
              "In-Progress",
              "Needs Approval",
              "Changes Needed",
              "Approved",
              "Published",
              "Deleted",
              "On Hold",
              "Canceled"
            ],
            "x-enum-varnames": [
              "INACTIVE",
              "IN_PROGRESS",
              "NEEDS_APPROVAL",
              "CHANGES_NEEDED",
              "APPROVED",
              "PUBLISHED",
              "DELETED",
              "ON_HOLD",
              "CANCELED"
            ],
            example: "In-Progress"
          },
          deadline: {
            type: "string",
            format: "date-time",
            example: "2025-05-15T00:00:00Z"
          },
          scheduledAt: {
            type: "string",
            format: "date-time",
            example: "2025-05-15T12:00:00Z"
          },
          assignees: {
            type: "array",
            items: {
              $ref: "#/components/schemas/BroadcastAssigneeObject"
            },
            description: "List of assignees for the broadcast bundle"
          },
          mediaAssets: {
            type: "array",
            items: {
              $ref: "#/components/schemas/BroadcastMediaAssetObject"
            },
            description: "List of media assets for the broadcast bundle"
          },
          scripts: {
            type: "array",
            items: {
              $ref: "#/components/schemas/BroadcastScriptObject"
            },
            description: "List of scripts for the broadcast bundle"
          },
          comments: {
            type: "array",
            items: {
              $ref: "#/components/schemas/BroadcastCommentObject"
            },
            description: "List of comments for the broadcast bundle"
          },
          createdAt: {
            type: "string",
            format: "date-time",
            example: "2025-01-01T12:00:00Z"
          },
          createdBy: {
            type: "string",
            example: "abcdef1234567890abcdef1234567890"
          },
          modifiedAt: {
            type: "string",
            format: "date-time",
            example: "2025-01-01T12:00:00Z"
          },
          modifiedBy: {
            type: "string",
            example: "abcdef1234567890abcdef1234567890"
          }
        }
      },
      BroadcastBundleResponse: {
        type: "object",
        properties: {
          success: {
            type: "boolean",
            example: true
          },
          data: {
            $ref: "#/components/schemas/BroadcastBundle"
          }
        }
      },
      BroadcastBundleWithElementsResponse: {
        type: "object",
        properties: {
          success: {
            type: "boolean",
            example: true
          },
          data: {
            $ref: "#/components/schemas/BroadcastBundleWithElements"
          }
        }
      },
      BroadcastBundleWithElements: {
        type: "object",
        allOf: [
          {
            $ref: "#/components/schemas/BroadcastBundle"
          },
          {
            type: "object",
            properties: {
              elements: {
                type: "array",
                items: {
                  $ref: "#/components/schemas/RundownItem"
                },
                description: "List of rundown items associated with the broadcast bundle"
              }
            }
          }
        ]
      },
      RundownItem: {
        type: "object",
        properties: {
          _id: {
            type: "string",
            example: "507f1f77bcf86cd799439033"
          },
          order: {
            type: "integer",
            example: 1
          },
          title: {
            type: "string",
            example: "Breaking News Intro"
          },
          type: {
            type: "string",
            enum: [
              "VO",
              "VTR",
              "PKG",
              "LIVE",
              "OTS",
              "SOT",
              "GFX",
              "EXTRO",
              "LEAD_IN",
              "READER",
              "BREAK",
              "SHOW_OPEN",
              "TEASE",
              "PLACEHOLDER"
            ],
            example: "VO"
          },
          bundleId: {
            type: "string",
            example: "507f1f77bcf86cd799439011"
          },
          status: {
            type: "string",
            enum: ["In progress", "Approved", "Needs Approval"],
            example: "In progress"
          },
          duration: {
            type: "number",
            example: 30
          },
          airTime: {
            type: "string",
            format: "date-time",
            example: "2025-05-15T12:00:00Z"
          },
          anchor: {
            type: "string",
            example: "John Doe"
          },
          source: {
            type: "string",
            example: "CNN"
          },
          notes: {
            type: "string",
            example: "Additional notes about the segment"
          },
          script: {
            type: "string",
            example: "This is the script content..."
          },
          elements: {
            type: "array",
            items: {
              $ref: "#/components/schemas/RundownItemElement"
            },
            description: "Elements within the rundown item"
          },
          isFloated: {
            type: "boolean",
            example: false
          },
          mosStatus: {
            type: "string",
            example: "ready"
          },
          storyMOSId: {
            type: "string",
            example: "MOS123456"
          },
          itemMOSId: {
            type: "string",
            example: "ITEM123456"
          },
          mosGatewayId: {
            type: "string",
            example: "GATEWAY123456"
          },
          createdAt: {
            type: "string",
            format: "date-time",
            example: "2025-01-01T12:00:00Z"
          },
          createdBy: {
            type: "string",
            example: "abcdef1234567890abcdef1234567890"
          },
          modifiedAt: {
            type: "string",
            format: "date-time",
            example: "2025-01-01T12:00:00Z"
          },
          modifiedBy: {
            type: "string",
            example: "abcdef1234567890abcdef1234567890"
          }
        }
      },
      RundownItemElement: {
        type: "object",
        properties: {
          userId: {
            type: "string",
            example: "abcdef1234567890abcdef1234567890"
          },
          type: {
            type: "string",
            enum: ["CG", "GFX", "VTR", "OTS", "CAM", "ENG", "TELEPROMPTER"],
            example: "CG"
          },
          content: {
            type: "string",
            example: "Lower third text"
          },
          attachment: {
            $ref: "#/components/schemas/Attachment"
          }
        }
      },
      Attachment: {
        type: "object",
        properties: {
          type: {
            type: "string",
            enum: ["ampp"],
            example: "ampp"
          },
          assetId: {
            type: "string",
            example: "asset123"
          },
          clipId: {
            type: "string",
            example: "clip456"
          }
        }
      },
      BroadcastBundlesResponse: {
        type: "object",
        properties: {
          success: {
            type: "boolean",
            example: true
          },
          data: {
            type: "array",
            items: {
              $ref: "#/components/schemas/BroadcastBundle"
            }
          }
        }
      },
      BroadcastAssigneeObject: {
        type: "object",
        required: ["userId", "assigneeType"],
        properties: {
          userId: {
            type: "string",
            pattern: "^[a-fA-F0-9]{32}$",
            example: "abcdef1234567890abcdef1234567890",
            description: "ID of the assigned user"
          },
          assigneeType: {
            type: "string",
            enum: ["audio", "photo", "hair", "makeup"],
            "x-enum-varnames": ["AUDIO", "PHOTO", "HAIR", "MAKEUP"],
            example: "audio",
            description: "Type of assignee role"
          }
        }
      },
      BroadcastMediaAssetObject: {
        type: "object",
        required: ["assetId", "clipId", "type"],
        properties: {
          _id: {
            type: "string",
            example: "507f1f77bcf86cd799439011",
            description: "Unique identifier for the media asset"
          },
          assetId: {
            type: "string",
            example: "asset-12345",
            description: "ID of the media asset"
          },
          clipId: {
            type: "string",
            example: "clip-67890",
            description: "ID of the media clip"
          },
          type: {
            type: "string",
            enum: ["ampp"],
            "x-enum-varnames": ["AMPP"],
            example: "ampp",
            description: "Type of media asset"
          }
        }
      },
      BroadcastScriptObject: {
        type: "object",
        required: ["content", "type"],
        properties: {
          _id: {
            type: "string",
            example: "507f1f77bcf86cd799439011",
            description: "Unique identifier for the script"
          },
          content: {
            type: "string",
            example: "This is the script content for the broadcast",
            description: "Content of the script"
          },
          type: {
            type: "string",
            enum: [
              "cam",
              "gfx",
              "pck",
              "vtr",
              "over_the_shoulder",
              "electronic_news_gathering",
              "voice_over",
              "outro"
            ],
            "x-enum-varnames": [
              "CAM",
              "GFX",
              "PCK",
              "VTR",
              "OTS",
              "ENG",
              "VO",
              "OUTRO"
            ],
            example: "cam",
            description: "Type of script"
          },
          createdBy: {
            type: "string",
            pattern: "^[a-fA-F0-9]{32}$",
            example: "abcdef1234567890abcdef1234567890",
            description: "ID of the user who created the script"
          },
          createdAt: {
            type: "string",
            format: "date-time",
            example: "2025-01-01T12:00:00Z",
            description: "When the script was created"
          }
        }
      },
      BroadcastCommentObject: {
        type: "object",
        required: ["content", "createdBy"],
        properties: {
          _id: {
            type: "string",
            example: "507f1f77bcf86cd799439011",
            description: "Unique identifier for the comment"
          },
          content: {
            type: "string",
            example: "This is a comment on the broadcast bundle",
            description: "Content of the comment"
          },
          createdBy: {
            type: "string",
            pattern: "^[a-fA-F0-9]{32}$",
            example: "abcdef1234567890abcdef1234567890",
            description: "ID of the user who created the comment"
          },
          createdAt: {
            type: "string",
            format: "date-time",
            example: "2025-01-01T12:00:00Z",
            description: "When the comment was created"
          }
        }
      },
      PatchBroadcastBundleOperation: {
        type: "object",
        required: ["op", "path", "value"],
        properties: {
          op: {
            type: "string",
            enum: ["replace", "add", "remove"],
            "x-enum-varnames": ["REPLACE", "ADD", "REMOVE"],
            example: "replace",
            description: "The operation to perform"
          },
          path: {
            type: "string",
            enum: [
              "/title",
              "/status",
              "/owner",
              "/approver",
              "/deadline",
              "/scheduledAt",
              "/assignees",
              "/mediaAssets",
              "/scripts"
            ],
            "x-enum-varnames": [
              "TITLE",
              "STATUS",
              "OWNER",
              "APPROVER",
              "DEADLINE",
              "SCHEDULED_AT",
              "ASSIGNEES",
              "MEDIA_ASSETS",
              "SCRIPTS"
            ],
            example: "/title",
            description: "The path to the field to update"
          },
          value: {
            description: "The value to set. Type depends on the path being updated",
            oneOf: [
              { type: "string" },
              {
                $ref: "#/components/schemas/BroadcastAssigneeObject"
              },
              {
                $ref: "#/components/schemas/BroadcastMediaAssetObject"
              },
              {
                $ref: "#/components/schemas/BroadcastScriptObject"
              }
            ]
          }
        }
      },
      PatchBroadcastBundleDto: {
        type: "object",
        required: ["operations"],
        properties: {
          operations: {
            type: "array",
            items: {
              $ref: "#/components/schemas/PatchBroadcastBundleOperation"
            },
            minItems: 1,
            description: "Array of patch operations to perform"
          }
        }
      },
      CommentAttachment: {
        type: "object",
        required: ["_id", "name", "fileId"],
        description: "Attachment metadata. All attachments are stored in S3 and may optionally reference AMPP assets.",
        properties: {
          _id: {
            type: "string",
            example: "507f1f77bcf86cd799439014",
            description: "Unique attachment ID"
          },
          name: {
            type: "string",
            example: "document.pdf",
            description: "Display name for the attachment"
          },
          fileId: {
            type: "string",
            example: "uploads/abc123-document.pdf",
            description: "S3 storage key/path (always required for all attachments)"
          },
          assetId: {
            type: "string",
            example: "ampp-asset-123",
            description: "Optional AMPP asset ID reference"
          },
          clipId: {
            type: "string",
            example: "ampp-clip-456",
            description: "Optional AMPP clip ID reference"
          },
          contentType: {
            type: "string",
            example: "application/pdf",
            description: "MIME type of the file"
          },
          size: {
            type: "number",
            example: 1024e3,
            description: "File size in bytes"
          }
        }
      },
      Comment: {
        type: "object",
        required: [
          "_id",
          "entityType",
          "entityId",
          "content",
          "createdBy",
          "createdAt"
        ],
        properties: {
          _id: {
            type: "string",
            example: "507f1f77bcf86cd799439011"
          },
          entityType: {
            type: "string",
            enum: ["Story", "Pitch", "DistributionBundle", "BroadcastBundle"],
            example: "Story"
          },
          entityId: {
            type: "string",
            example: "507f1f77bcf86cd799439012"
          },
          parentCommentId: {
            type: "string",
            example: "507f1f77bcf86cd799439013",
            nullable: true
          },
          content: {
            type: "string",
            example: "This is a comment on the story",
            description: 'HTML content of the comment. May contain mentions using <span class="mention" data-id="userId">@Username</span>'
          },
          mentions: {
            type: "array",
            items: {
              type: "string"
            },
            description: "Array of user IDs mentioned in the comment. Automatically extracted from HTML content on the server.",
            example: ["60bea1f7a48040e2b23139da9eaea431"]
          },
          attachments: {
            type: "array",
            items: {
              $ref: "#/components/schemas/CommentAttachment"
            },
            description: "Attachments are empty when creating a comment. Upload files separately using POST /comments/{commentId}/attachments",
            example: []
          },
          createdBy: {
            type: "string",
            example: "abcdef1234567890abcdef1234567890"
          },
          modifiedBy: {
            type: "string",
            example: "abcdef1234567890abcdef1234567890"
          },
          createdAt: {
            type: "string",
            format: "date-time"
          },
          modifiedAt: {
            type: "string",
            format: "date-time"
          },
          replies: {
            type: "array",
            items: {
              $ref: "#/components/schemas/Comment"
            },
            description: "Embedded replies to this comment. Limited to 5 most recent replies. Use GET /comments/{commentId}/replies for full reply list."
          },
          replyCount: {
            type: "number",
            example: 3,
            description: "Total number of replies to this comment"
          },
          hasMoreReplies: {
            type: "boolean",
            example: false,
            description: "Indicates if there are more replies beyond the embedded ones"
          }
        }
      },
      CreateCommentDto: {
        type: "object",
        required: ["entityType", "entityId", "content"],
        properties: {
          entityType: {
            type: "string",
            enum: ["Story", "Pitch", "DistributionBundle", "BroadcastBundle"],
            example: "Story"
          },
          entityId: {
            type: "string",
            pattern: "^[a-fA-F0-9]{24}$",
            example: "507f1f77bcf86cd799439011"
          },
          parentCommentId: {
            type: "string",
            pattern: "^[a-fA-F0-9]{24}$",
            example: "507f1f77bcf86cd799439012",
            description: "Optional ID of the parent comment for replies"
          },
          content: {
            type: "string",
            minLength: 1,
            example: '<p>This is my comment with <span class="mention" data-id="60bea1f7a48040e2b23139da9eaea431">@User</span></p>',
            description: 'HTML content of the comment. Use <span class="mention" data-id="userId">@Username</span> for mentions. Server automatically extracts mentioned user IDs.'
          },
          attachments: {
            type: "array",
            description: "Array of attachment metadata. Upload files via POST /files/upload first, then include the metadata here.",
            items: {
              type: "object",
              required: ["name", "fileId"],
              properties: {
                name: {
                  type: "string",
                  example: "document.pdf",
                  description: "Original filename"
                },
                fileId: {
                  type: "string",
                  example: "uploads/550e8400-e29b-41d4-a716-446655440000-document.pdf",
                  description: "S3 file path (always required). This is the fileId returned from file upload."
                },
                assetId: {
                  type: "string",
                  example: "ampp-asset-123",
                  description: "AMPP asset ID (optional)"
                },
                clipId: {
                  type: "string",
                  example: "ampp-clip-456",
                  description: "AMPP clip ID (optional)"
                },
                contentType: {
                  type: "string",
                  example: "application/pdf",
                  description: "MIME type of the file"
                },
                size: {
                  type: "number",
                  example: 1024e3,
                  description: "File size in bytes"
                }
              }
            },
            example: [
              {
                name: "document.pdf",
                fileId: "uploads/550e8400-e29b-41d4-a716-446655440000-document.pdf",
                contentType: "application/pdf",
                size: 1024e3
              },
              {
                name: "video-clip.mp4",
                fileId: "uploads/660e8400-e29b-41d4-a716-446655440001-clip.mp4",
                assetId: "ampp-asset-123",
                clipId: "ampp-clip-456",
                contentType: "video/mp4"
              }
            ]
          }
        }
      },
      PatchCommentOperation: {
        oneOf: [
          {
            type: "object",
            required: ["op", "path", "value"],
            description: "Replace content operation",
            properties: {
              op: {
                $ref: "#/components/schemas/PatchCommentOperationOp"
              },
              path: {
                $ref: "#/components/schemas/PatchCommentOperationPathContent"
              },
              value: {
                type: "string",
                minLength: 1,
                description: "The new content for the comment. HTML format with optional mentions.",
                example: '<p>Updated comment with <span class="mention" data-id="60bea1f7a48040e2b23139da9eaea431">@User</span></p>'
              }
            }
          },
          {
            type: "object",
            required: ["op", "path", "value"],
            description: "Add attachment operation",
            properties: {
              op: {
                $ref: "#/components/schemas/PatchCommentOperationOp"
              },
              path: {
                $ref: "#/components/schemas/PatchCommentOperationPathAttachments"
              },
              value: {
                type: "object",
                required: ["name", "fileId"],
                description: "Attachment metadata from file upload",
                properties: {
                  name: {
                    type: "string",
                    example: "document.pdf"
                  },
                  fileId: {
                    type: "string",
                    example: "uploads/550e8400-e29b-41d4-a716-446655440000-document.pdf",
                    description: "S3 file path (always required)"
                  },
                  assetId: {
                    type: "string",
                    example: "ampp-asset-123",
                    description: "AMPP asset ID (optional)"
                  },
                  clipId: {
                    type: "string",
                    example: "ampp-clip-456",
                    description: "AMPP clip ID (optional)"
                  },
                  contentType: {
                    type: "string",
                    example: "application/pdf"
                  },
                  size: {
                    type: "number",
                    example: 1024e3
                  }
                }
              }
            }
          },
          {
            type: "object",
            required: ["op", "path"],
            description: "Remove attachment operation",
            properties: {
              op: {
                $ref: "#/components/schemas/PatchCommentOperationOp"
              },
              path: {
                $ref: "#/components/schemas/PatchCommentOperationPathAttachmentIndex"
              }
            }
          },
          {
            type: "object",
            required: ["op", "path", "value"],
            description: "Replace attachment operation",
            properties: {
              op: {
                $ref: "#/components/schemas/PatchCommentOperationOp"
              },
              path: {
                $ref: "#/components/schemas/PatchCommentOperationPathAttachmentIndex"
              },
              value: {
                type: "object",
                required: ["name", "fileId"],
                description: "New attachment metadata",
                properties: {
                  name: {
                    type: "string",
                    example: "updated-document.pdf"
                  },
                  fileId: {
                    type: "string",
                    example: "uploads/660e8400-e29b-41d4-a716-446655440000-updated.pdf",
                    description: "S3 file path (always required)"
                  },
                  assetId: {
                    type: "string",
                    example: "ampp-asset-123",
                    description: "AMPP asset ID (optional)"
                  },
                  clipId: {
                    type: "string",
                    example: "ampp-clip-456",
                    description: "AMPP clip ID (optional)"
                  },
                  contentType: {
                    type: "string",
                    example: "application/pdf"
                  },
                  size: {
                    type: "number",
                    example: 2048e3
                  }
                }
              }
            }
          }
        ]
      },
      PatchCommentOperationOp: {
        type: "string",
        enum: ["replace", "add", "remove"],
        "x-enum-varnames": ["REPLACE", "ADD", "REMOVE"]
      },
      PatchCommentOperationPathContent: {
        type: "string",
        enum: ["/content"],
        "x-enum-varnames": ["CONTENT"]
      },
      PatchCommentOperationPathAttachments: {
        type: "string",
        enum: ["/attachments/-"],
        "x-enum-varnames": ["ATTACHMENTS_APPEND"],
        description: "Use /attachments/- to add to the end of the array"
      },
      PatchCommentOperationPathAttachmentIndex: {
        type: "string",
        pattern: "^/attachments/\\d+$",
        example: "/attachments/0",
        description: "Index of attachment to remove or replace (e.g., /attachments/0, /attachments/1)"
      },
      PatchCommentDto: {
        type: "object",
        required: ["operations"],
        properties: {
          operations: {
            type: "array",
            minItems: 1,
            description: "Array of JSON Patch operations to apply",
            items: {
              $ref: "#/components/schemas/PatchCommentOperation"
            }
          }
        }
      },
      SharedWithObject: {
        type: "object",
        required: ["userId", "sharedAt"],
        properties: {
          userId: {
            type: "string",
            example: "test-user-id"
          },
          sharedAt: {
            type: "string",
            format: "date-time"
          }
        }
      },
      RelatedObject: {
        type: "object",
        required: ["type", "relatedId"],
        properties: {
          _id: {
            type: "string",
            example: "686e6da91b39af4a87aa49b6"
          },
          type: {
            type: "string",
            enum: ["pitch", "story"],
            example: "pitch"
          },
          relatedId: {
            type: "string",
            example: "project-456"
          }
        }
      },
      DecisionObject: {
        type: "object",
        required: ["type", "decisionBy", "createdAt"],
        properties: {
          _id: {
            type: "string",
            example: "686e6da91b39af4a87aa49ba"
          },
          type: {
            type: "string",
            enum: ["approve", "reject", "request changes"],
            example: "approve"
          },
          explanation: {
            type: "string",
            example: "Approved for production"
          },
          decisionBy: {
            type: "string",
            example: "user-123"
          },
          createdAt: {
            type: "string",
            format: "date-time"
          }
        }
      },
      CommentObject: {
        type: "object",
        required: ["content", "createdBy", "createdAt"],
        properties: {
          _id: {
            type: "string",
            example: "686e6da91b39af4a87aa49bc"
          },
          content: {
            type: "string",
            example: "This is a comment"
          },
          createdBy: {
            type: "string",
            example: "user-123"
          },
          createdAt: {
            type: "string",
            format: "date-time"
          }
        }
      },
      Pitch: {
        type: "object",
        allOf: [
          {
            $ref: "#/components/schemas/PutPitchDto"
          },
          {
            type: "object",
            properties: {
              _id: {
                type: "string",
                example: "507f1f77bcf86cd799439011"
              },
              createdBy: {
                type: "string",
                example: "test-user-id"
              },
              modifiedBy: {
                type: "string",
                example: "test-user-id"
              },
              createdAt: {
                type: "string",
                format: "date-time"
              },
              modifiedAt: {
                type: "string",
                format: "date-time"
              },
              submittedBy: {
                type: "string",
                example: "test-user-id"
              },
              submitted: {
                type: "string",
                format: "date-time"
              },
              approvedBy: {
                type: "string",
                example: "abcdef1234567890abcdef1234567890"
              },
              approved: {
                type: "string",
                format: "date-time"
              },
              decisions: {
                type: "array",
                items: {
                  $ref: "#/components/schemas/DecisionObject"
                }
              },
              comments: {
                type: "array",
                items: {
                  $ref: "#/components/schemas/CommentObject"
                }
              },
              storyId: {
                type: "string",
                nullable: true,
                example: "507f1f77bcf86cd799439011"
              }
            }
          }
        ]
      },
      Folder: {
        type: "object",
        properties: {
          _id: {
            type: "string",
            example: "507f1f77bcf86cd799439011"
          },
          owner: {
            type: "string",
            example: "test-user-id"
          },
          name: {
            type: "string",
            example: "Project Documents"
          },
          type: {
            type: "string",
            enum: ["folder", "notebook"],
            example: "Project Documents"
          },
          parentId: {
            type: "string",
            example: "507f1f77bcf86cd799439022",
            nullable: true
          },
          archived: {
            type: "boolean",
            example: false
          },
          archivedAt: {
            type: "string",
            format: "date-time",
            nullable: true
          },
          originalParentId: {
            type: "string",
            example: "507f1f77bcf86cd799439022",
            nullable: true
          },
          createdAt: {
            type: "string",
            format: "date-time"
          },
          modifiedAt: {
            type: "string",
            format: "date-time"
          }
        }
      },
      Page: {
        type: "object",
        properties: {
          _id: {
            type: "string",
            example: "507f1f77bcf86cd799439011"
          },
          owner: {
            type: "string",
            example: "test-user-id"
          },
          name: {
            type: "string",
            example: "Project Page"
          },
          content: {
            type: "string",
            example: "This is a project Page"
          },
          folderId: {
            type: "string",
            example: "507f1f77bcf86cd799439022",
            nullable: true
          },
          tags: {
            type: "array",
            items: {
              type: "string"
            },
            example: ["tag1", "tag2"]
          },
          links: {
            type: "array",
            items: {
              $ref: "#/components/schemas/LinkObject"
            }
          },
          attachments: {
            type: "array",
            items: {
              $ref: "#/components/schemas/AttachmentObject"
            }
          },
          sharedWith: {
            type: "array",
            items: {
              $ref: "#/components/schemas/SharedWithObject"
            }
          },
          archived: {
            type: "boolean",
            example: false
          },
          archivedAt: {
            type: "string",
            format: "date-time",
            nullable: true
          },
          originalFolderId: {
            type: "string",
            example: "507f1f77bcf86cd799439022",
            nullable: true
          },
          createdAt: {
            type: "string",
            format: "date-time"
          },
          modifiedAt: {
            type: "string",
            format: "date-time"
          }
        }
      },
      PitchesResponse: {
        type: "object",
        properties: {
          success: {
            type: "boolean",
            example: true
          },
          data: {
            properties: {
              items: {
                type: "array",
                items: {
                  $ref: "#/components/schemas/Pitch"
                }
              },
              pagination: {
                $ref: "#/components/schemas/Pagination"
              }
            }
          }
        }
      },
      PitchResponse: {
        type: "object",
        properties: {
          success: {
            type: "boolean",
            example: true
          },
          data: {
            $ref: "#/components/schemas/Pitch"
          }
        }
      },
      CreateStoryDto: {
        type: "object",
        required: ["slug", "description"],
        properties: {
          slug: {
            type: "string",
            example: "my-test-story"
          },
          description: {
            type: "string",
            example: "This is a description of the story"
          },
          tags: {
            type: "array",
            items: {
              type: "string"
            },
            example: ["tag1", "tag2"]
          },
          approver: {
            type: "string",
            example: "abcdef1234567890abcdef1234567890"
          },
          links: {
            type: "array",
            items: {
              $ref: "#/components/schemas/LinkObject"
            }
          },
          attachments: {
            type: "array",
            items: {
              $ref: "#/components/schemas/AttachmentObject"
            }
          },
          related: {
            type: "array",
            items: {
              $ref: "#/components/schemas/RelatedObject"
            }
          }
        }
      },
      StoryResponse: {
        type: "object",
        properties: {
          success: {
            type: "boolean",
            example: true
          },
          data: {
            $ref: "#/components/schemas/StoryObject"
          }
        }
      },
      StoriesResponse: {
        type: "object",
        properties: {
          success: {
            type: "boolean",
            example: true
          },
          data: {
            properties: {
              items: {
                type: "array",
                items: {
                  $ref: "#/components/schemas/StoryObject"
                }
              },
              pagination: {
                $ref: "#/components/schemas/Pagination"
              }
            }
          }
        }
      },
      StoryObject: {
        type: "object",
        properties: {
          _id: {
            type: "string",
            example: "507f1f77bcf86cd799439011"
          },
          slug: {
            type: "string",
            example: "my-test-story"
          },
          description: {
            type: "string",
            example: "This is a description of the story"
          },
          tags: {
            type: "array",
            items: {
              type: "string"
            },
            example: ["tag1", "tag2"]
          },
          status: {
            type: "string",
            enum: ["Draft", "In progress", "On Hold", "Canceled", "Complete"],
            example: "Draft"
          },
          approver: {
            type: "string",
            example: "abcdef1234567890abcdef1234567890"
          },
          links: {
            type: "array",
            items: {
              $ref: "#/components/schemas/LinkObject"
            }
          },
          attachments: {
            type: "array",
            items: {
              $ref: "#/components/schemas/AttachmentObject"
            }
          },
          comments: {
            type: "array",
            items: {
              $ref: "#/components/schemas/CommentObject"
            }
          },
          pitchId: {
            type: "string",
            example: "507f1f77bcf86cd799439011"
          },
          related: {
            type: "array",
            items: {
              $ref: "#/components/schemas/RelatedObject"
            }
          },
          createdAt: {
            type: "string",
            format: "date-time",
            example: "2023-01-01T12:00:00.000Z"
          },
          createdBy: {
            type: "string",
            example: "abcdef1234567890abcdef1234567890"
          },
          modifiedAt: {
            type: "string",
            format: "date-time",
            example: "2023-01-01T12:00:00.000Z"
          },
          modifiedBy: {
            type: "string",
            example: "abcdef1234567890abcdef1234567890"
          },
          completionDate: {
            type: "string",
            format: "date-time",
            example: "2023-01-01T12:00:00.000Z"
          }
        }
      },
      FolderResponse: {
        type: "object",
        properties: {
          success: {
            type: "boolean",
            example: true
          },
          data: {
            $ref: "#/components/schemas/Folder"
          }
        }
      },
      FoldersResponse: {
        type: "object",
        properties: {
          success: {
            type: "boolean",
            example: true
          },
          data: {
            type: "array",
            items: {
              oneOf: [
                {
                  $ref: "#/components/schemas/PageObject"
                },
                {
                  $ref: "#/components/schemas/FolderObject"
                },
                {
                  $ref: "#/components/schemas/ParentFolderObject"
                }
              ]
            }
          }
        }
      },
      PageObject: {
        type: "object",
        properties: {
          id: {
            type: "string",
            description: "Unique identifier of the page"
          },
          type: {
            type: "string",
            enum: ["page"],
            description: "Type indicator, always 'page' for page objects"
          },
          name: {
            type: "string",
            description: "Name of the page"
          },
          folderId: {
            type: "string",
            description: "ID of the parent folder",
            nullable: true
          }
        },
        required: ["id", "type", "name"]
      },
      FolderObject: {
        type: "object",
        properties: {
          id: {
            type: "string",
            description: "Unique identifier of the folder"
          },
          type: {
            type: "string",
            enum: ["folder", "notebook"],
            description: "Type indicator, either 'folder' or 'notebook' for folder objects"
          },
          name: {
            type: "string",
            description: "Name of the folder"
          },
          parentId: {
            type: "string",
            description: "ID of the parent folder",
            nullable: true
          }
        },
        required: ["id", "type", "name"]
      },
      ParentFolderObject: {
        allOf: [
          {
            $ref: "#/components/schemas/FolderObject"
          },
          {
            type: "object",
            properties: {
              children: {
                type: "array",
                description: "Array of child folders and pages",
                items: {
                  oneOf: [
                    {
                      $ref: "#/components/schemas/PageObject"
                    },
                    {
                      $ref: "#/components/schemas/FolderObject"
                    }
                  ]
                }
              }
            },
            required: ["children"]
          }
        ]
      },
      PageResponse: {
        type: "object",
        properties: {
          success: {
            type: "boolean",
            example: true
          },
          data: {
            $ref: "#/components/schemas/Page"
          }
        }
      },
      PagesResponse: {
        type: "object",
        properties: {
          success: {
            type: "boolean",
            example: true
          },
          data: {
            type: "array",
            items: {
              $ref: "#/components/schemas/Page"
            }
          }
        }
      },
      SetUploadFolderDto: {
        type: "object",
        required: ["fileType"],
        properties: {
          fileType: {
            type: "string",
            description: "Type of file being uploaded",
            example: "attachment"
          },
          fileContextResourceType: {
            type: "string",
            description: "Type of resource the file is associated with",
            example: "page",
            nullable: true
          },
          fileContextResourceId: {
            type: "string",
            description: "ID of the resource the file is associated with",
            pattern: "^[a-fA-F0-9]{24}$",
            example: "507f1f77bcf86cd799439011",
            nullable: true
          }
        }
      },
      SetUploadFolderResponse: {
        type: "object",
        properties: {
          success: {
            type: "boolean",
            example: true
          },
          data: {
            type: "object",
            properties: {
              folderId: {
                type: "string",
                description: "Framelight X folder ID",
                example: "flx-folder-12345"
              }
            }
          }
        }
      },
      ErrorResponse: {
        type: "object",
        properties: {
          success: {
            type: "boolean",
            example: false
          },
          message: {
            type: "string",
            example: "An error occurred"
          },
          data: {
            type: "object"
          }
        }
      },
      Pagination: {
        type: "object",
        properties: {
          page: {
            type: "integer",
            example: 1,
            description: "Current page number"
          },
          limit: {
            type: "integer",
            example: 10,
            description: "Number of items per page"
          },
          totalItems: {
            type: "integer",
            example: 100,
            description: "Total number of items across all pages"
          },
          totalPages: {
            type: "integer",
            example: 10,
            description: "Total number of available pages"
          }
        }
      },
      CreateDistributionBundleDto: {
        type: "object",
        required: ["title", "storyId", "destinationId"],
        properties: {
          title: {
            type: "string",
            example: "My Distribution Bundle",
            description: "Title of the distribution bundle"
          },
          storyId: {
            type: "string",
            pattern: "^[a-fA-F0-9]{24}$",
            example: "507f1f77bcf86cd799439011",
            description: "ID of the associated story"
          },
          destinationId: {
            type: "string",
            pattern: "^[a-fA-F0-9]{24}$",
            example: "507f1f77bcf86cd799439022",
            description: "ID of the destination"
          },
          owner: {
            type: "string",
            pattern: "^[a-fA-F0-9]{32}$",
            example: "abcdef1234567890abcdef1234567890",
            description: "ID of the owner user"
          },
          approver: {
            type: "string",
            pattern: "^[a-fA-F0-9]{32}$",
            example: "abcdef1234567890abcdef1234567890",
            description: "ID of the approver user"
          },
          assignees: {
            type: "array",
            items: {
              $ref: "#/components/schemas/AssigneeObject"
            },
            description: "List of assignees for the distribution bundle"
          },
          platformMetadata: {
            oneOf: [
              {
                $ref: "#/components/schemas/FacebookPlatformMetadata"
              },
              {
                $ref: "#/components/schemas/YouTubePlatformMetadata"
              }
            ],
            description: "Platform-specific metadata"
          },
          deadline: {
            type: "string",
            format: "date-time",
            example: "2025-05-15T00:00:00Z",
            description: "Deadline for the distribution bundle"
          },
          scheduledAt: {
            type: "string",
            format: "date-time",
            example: "2025-05-15T12:00:00Z",
            description: "Scheduled publication time"
          }
        }
      },
      AssigneeObject: {
        type: "object",
        required: ["userId", "assigneeType"],
        properties: {
          userId: {
            type: "string",
            pattern: "^[a-fA-F0-9]{32}$",
            example: "abcdef1234567890abcdef1234567890",
            description: "ID of the assigned user"
          },
          assigneeType: {
            type: "string",
            enum: ["journalist", "editor", "graphics", "camera"],
            "x-enum-varnames": ["JOURNALIST", "EDITOR", "GRAPHICS", "CAMERA"],
            example: "journalist",
            description: "Type of assignee role"
          }
        }
      },
      MediaAssetObject: {
        type: "object",
        required: ["assetId", "clipId", "type"],
        properties: {
          assetId: {
            type: "string",
            example: "asset-12345",
            description: "ID of the media asset"
          },
          clipId: {
            type: "string",
            example: "clip-67890",
            description: "ID of the media clip"
          },
          type: {
            type: "string",
            enum: ["ampp"],
            "x-enum-varnames": ["AMPP"],
            example: "ampp",
            description: "Type of media asset"
          }
        }
      },
      FacebookPlatformMetadata: {
        type: "object",
        required: ["platform"],
        properties: {
          platform: {
            type: "string",
            enum: ["facebook"],
            "x-enum-varnames": ["FACEBOOK"],
            example: "facebook"
          },
          video: {
            $ref: "#/components/schemas/MediaAssetObject"
          },
          thumbnail: {
            $ref: "#/components/schemas/MediaAssetObject"
          },
          description: {
            type: "string",
            example: "Post description for Facebook",
            description: "Description for the Facebook post"
          },
          category: {
            type: "string",
            example: "Entertainment",
            description: "Category for the Facebook post"
          },
          hashtags: {
            type: "array",
            items: {
              type: "string"
            },
            example: ["news", "update"],
            description: "Hashtags for the Facebook post"
          }
        }
      },
      YouTubePlatformMetadata: {
        type: "object",
        required: ["platform"],
        properties: {
          platform: {
            type: "string",
            enum: ["youtube"],
            "x-enum-varnames": ["YOUTUBE"],
            example: "youtube"
          },
          video: {
            $ref: "#/components/schemas/MediaAssetObject"
          },
          thumbnail: {
            $ref: "#/components/schemas/MediaAssetObject"
          },
          description: {
            type: "string",
            example: "Video description for YouTube",
            description: "Description for the YouTube video"
          },
          categoryId: {
            type: "string",
            example: "22",
            description: "YouTube category ID"
          },
          hashtags: {
            type: "array",
            items: {
              type: "string"
            },
            example: ["tutorial", "howto"],
            description: "Hashtags for the YouTube video"
          }
        }
      },
      DistributionBundle: {
        type: "object",
        properties: {
          _id: {
            type: "string",
            example: "507f1f77bcf86cd799439011"
          },
          title: {
            type: "string",
            example: "My Distribution Bundle"
          },
          storyId: {
            type: "string",
            example: "507f1f77bcf86cd799439022"
          },
          destinationId: {
            type: "string",
            example: "507f1f77bcf86cd799439033"
          },
          destination: {
            type: "object",
            properties: {
              _id: {
                type: "string",
                example: "507f1f77bcf86cd799439033"
              },
              title: {
                type: "string",
                example: "Facebook Page"
              },
              type: {
                type: "string",
                example: "social_media"
              },
              entityType: {
                type: "string",
                example: "page"
              },
              status: {
                type: "string",
                example: "active"
              }
            }
          },
          owner: {
            type: "string",
            example: "abcdef1234567890abcdef1234567890"
          },
          approver: {
            type: "string",
            example: "abcdef1234567890abcdef1234567890"
          },
          assignees: {
            type: "array",
            items: {
              $ref: "#/components/schemas/AssigneeObject"
            },
            description: "List of assignees for the distribution bundle"
          },
          platformMetadata: {
            oneOf: [
              {
                $ref: "#/components/schemas/FacebookPlatformMetadata"
              },
              {
                $ref: "#/components/schemas/YouTubePlatformMetadata"
              }
            ]
          },
          status: {
            type: "string",
            enum: [
              "Inactive",
              "In-Progress",
              "Needs Approval",
              "Changes Needed",
              "Approved",
              "Uploading",
              "Uploaded",
              "Processing",
              "Scheduled for Publish",
              "Publishing Error",
              "Published",
              "Deleted",
              "On Hold",
              "Canceled"
            ],
            "x-enum-varnames": [
              "INACTIVE",
              "IN_PROGRESS",
              "NEEDS_APPROVAL",
              "CHANGES_NEEDED",
              "APPROVED",
              "UPLOADING",
              "UPLOADED",
              "PROCESSING",
              "SCHEDULED_FOR_PUBLISH",
              "PUBLISHING_ERROR",
              "PUBLISHED",
              "DELETED",
              "ON_HOLD",
              "CANCELED"
            ],
            example: "In-Progress"
          },
          deadline: {
            type: "string",
            format: "date-time",
            example: "2025-05-15T00:00:00Z"
          },
          scheduledAt: {
            type: "string",
            format: "date-time",
            example: "2025-05-15T12:00:00Z"
          },
          publishedAt: {
            type: "string",
            format: "date-time",
            example: "2025-05-15T12:00:00Z"
          },
          createdAt: {
            type: "string",
            format: "date-time",
            example: "2025-01-01T12:00:00Z"
          },
          createdBy: {
            type: "string",
            example: "abcdef1234567890abcdef1234567890"
          },
          modifiedAt: {
            type: "string",
            format: "date-time",
            example: "2025-01-01T12:00:00Z"
          },
          modifiedBy: {
            type: "string",
            example: "abcdef1234567890abcdef1234567890"
          }
        }
      },
      DistributionBundleResponse: {
        type: "object",
        properties: {
          success: {
            type: "boolean",
            example: true
          },
          data: {
            $ref: "#/components/schemas/DistributionBundle"
          }
        }
      },
      DistributionBundlesResponse: {
        type: "object",
        properties: {
          success: {
            type: "boolean",
            example: true
          },
          data: {
            type: "array",
            items: {
              $ref: "#/components/schemas/DistributionBundle"
            }
          }
        }
      },
      ValidationRequirementResult: {
        type: "object",
        required: ["fails", "key", "validationDetails"],
        properties: {
          fails: {
            type: "boolean",
            example: false,
            description: "Whether this requirement validation failed"
          },
          key: {
            type: "string",
            example: "video",
            description: "The key of the requirement that was validated"
          },
          validationDetails: {
            type: "array",
            items: {
              $ref: "#/components/schemas/ValidationResult"
            },
            description: "Detailed validation results for this requirement"
          }
        }
      },
      ValidationResult: {
        type: "object",
        required: [
          "fails",
          "message",
          "value",
          "validationType",
          "label",
          "actualValue"
        ],
        properties: {
          fails: {
            type: "boolean",
            example: false,
            description: "Whether this specific validation failed"
          },
          message: {
            type: "string",
            example: "Video resolution is within acceptable range",
            description: "Validation message"
          },
          item: {
            type: "string",
            nullable: true,
            example: null,
            description: "Optional item identifier"
          },
          value: {
            oneOf: [
              {
                type: "object",
                properties: {
                  min: {
                    type: "string"
                  },
                  max: {
                    type: "string"
                  }
                },
                required: ["min", "max"]
              },
              {
                type: "array",
                items: {
                  type: "string"
                }
              }
            ],
            description: "Expected value range or list of valid options"
          },
          validationType: {
            type: "string",
            enum: ["range", "optionList"],
            example: "range",
            description: "Type of validation performed"
          },
          label: {
            type: "string",
            example: "Video Resolution",
            description: "Human-readable label for this validation"
          },
          actualValue: {
            type: "string",
            example: "1920x1080",
            description: "The actual value that was validated"
          }
        }
      },
      PatchDistributionBundleOperation: {
        type: "object",
        required: ["op", "path", "value"],
        properties: {
          op: {
            type: "string",
            enum: ["replace", "add", "remove"],
            "x-enum-varnames": ["REPLACE", "ADD", "REMOVE"],
            example: "replace",
            description: "The operation to perform"
          },
          path: {
            type: "string",
            enum: [
              "/title",
              "/status",
              "/owner",
              "/approver",
              "/assignees",
              "/deadline",
              "/scheduledAt",
              "/platformMetaData",
              "/platformMetadata/description",
              "/platformMetadata/video",
              "/platformMetadata/thumbnail",
              "/platformMetadata/category",
              "/platformMetadata/categoryId",
              "/platformMetadata/hashtags"
            ],
            "x-enum-varnames": [
              "TITLE",
              "STATUS",
              "OWNER",
              "APPROVER",
              "ASSIGNEES",
              "DEADLINE",
              "SCHEDULED_AT",
              "PLATFORM_METADATA",
              "PLATFORM_METADATA_DESCRIPTION",
              "PLATFORM_METADATA_VIDEO",
              "PLATFORM_METADATA_THUMBNAIL",
              "PLATFORM_METADATA_CATEGORY",
              "PLATFORM_METADATA_CATEGORY_ID",
              "PLATFORM_METADATA_HASHTAGS"
            ],
            example: "/title",
            description: "The path to the field to update"
          },
          value: {
            description: "The value to set. Type depends on the path being updated"
          }
        }
      },
      PatchDistributionBundleDto: {
        type: "object",
        required: ["operations"],
        properties: {
          operations: {
            type: "array",
            items: {
              $ref: "#/components/schemas/PatchDistributionBundleOperation"
            },
            minItems: 1,
            description: "Array of patch operations to perform"
          }
        }
      },
      ...import_audit2.auditTrailSchema,
      YouTubeVideoStatusResponse: {
        type: "object",
        required: ["uploadStatus"],
        properties: {
          uploadStatus: {
            type: "string",
            enum: ["deleted", "failed", "processed", "rejected", "uploaded"],
            example: "processed",
            description: "YouTube video upload status"
          },
          processingStatus: {
            type: "string",
            enum: ["processing", "succeeded", "failed", "terminated"],
            example: "succeeded",
            description: "YouTube video processing status"
          },
          processingFailureReason: {
            type: "string",
            example: "uploadFailed",
            description: "Reason for processing failure, if any"
          },
          processingProgress: {
            type: "object",
            properties: {
              partsTotal: {
                type: "string",
                example: "10",
                description: "Total number of parts to process"
              },
              partsProcessed: {
                type: "string",
                example: "8",
                description: "Number of parts already processed"
              },
              timeLeftMs: {
                type: "string",
                example: "5000",
                description: "Estimated time left in milliseconds"
              }
            },
            description: "Processing progress details"
          }
        }
      },
      FacebookVideoStatusResponse: {
        type: "object",
        required: ["status"],
        properties: {
          status: {
            type: "string",
            enum: ["ready", "processing", "error"],
            example: "ready",
            description: "Facebook video status"
          },
          videoId: {
            type: "string",
            example: "123456789",
            description: "Facebook video ID"
          },
          error: {
            type: "object",
            properties: {
              message: {
                type: "string",
                example: "Video processing failed",
                description: "Error message"
              },
              code: {
                type: "number",
                example: 400,
                description: "Error code"
              }
            },
            description: "Error details if status is error"
          }
        }
      },
      LinkPreview: {
        type: "object",
        description: "Link preview metadata extracted from external URLs. Only properties that are found will be included.",
        properties: {
          title: {
            type: "string",
            example: "Example Article Title",
            description: "Page title extracted from Open Graph, Twitter Card, or HTML title tag"
          },
          description: {
            type: "string",
            example: "This is a description of the article content.",
            description: "Page description from Open Graph, Twitter Card, or HTML meta description"
          },
          image: {
            type: "string",
            format: "uri",
            example: "https://example.com/image.jpg",
            description: "Preview image URL from Open Graph or Twitter Card tags"
          },
          creator: {
            type: "string",
            example: "Example Site",
            description: "Creator, site name, or author from Open Graph or Twitter Card tags"
          },
          publishedDate: {
            type: "string",
            format: "date-time",
            example: "2023-01-15T10:30:00Z",
            description: "Published/upload date extracted from Open Graph tags (articles), video meta tags, or schema.org microdata (YouTube, video platforms)"
          }
        }
      },
      LinkPreviewWithUrl: {
        type: "object",
        required: ["url", "preview"],
        description: "Link preview result that includes the requested URL and its extracted metadata",
        properties: {
          url: {
            type: "string",
            format: "uri",
            example: "https://example.com/article",
            description: "The URL that was scraped"
          },
          preview: {
            $ref: "#/components/schemas/LinkPreview",
            description: "The extracted metadata for this URL"
          }
        }
      }
    },
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT"
      }
    }
  }
};

// apps/story-api/src/swagger/v2/swagger.ts
var swagger_default2 = {
  openapi: "3.0.0",
  info: {
    title: "NRCS Story API",
    description: "NRCS API managing stories",
    version: "1.0.0"
  },
  servers: [
    {
      url: "http://localhost:3000",
      description: "Development server"
    }
  ],
  paths: {
    "/api/v2/healthcheck": {
      get: {
        summary: "API Healthcheck",
        description: "Checks if the api is healthy",
        operationId: "getHealthcheck",
        responses: {
          "200": {
            description: "Api is healthy",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/HealthyResponse"
                }
              }
            }
          }
        }
      }
    }
  },
  components: {
    schemas: {
      HealthyResponse: {
        type: "object",
        properties: {
          message: {
            type: "string",
            example: "OK"
          }
        }
      }
    }
  }
};

// apps/story-api/src/config/swagger/SwaggerConfig.ts
var getSwaggerSpecs = () => {
  const v1Spec2 = swagger_default;
  const v2Spec2 = swagger_default2;
  if (config?.swaggerApiHost) {
    const server = {
      url: config.swaggerApiHost,
      description: "Server host from environment"
    };
    v1Spec2.servers = [server];
    v2Spec2.servers = [server];
  }
  return { v1Spec: v1Spec2, v2Spec: v2Spec2 };
};
var { v1Spec, v2Spec } = getSwaggerSpecs();
var swaggerOptions = {
  explorer: true,
  swaggerOptions: {
    urls: [
      {
        url: "/api/v1/story-service/swagger/swagger.json",
        name: "v1",
        spec: v1Spec
      },
      {
        url: "/api/v2/story-service/swagger/swagger.json",
        name: "v2",
        spec: v2Spec
      }
    ]
  }
};

// apps/story-api/src/core/v1/pitches/dtos/GetPitchesDto.ts
var import_pagination = __toESM(require_dist6());
var DEFAULT_LIMIT = config.paginationDefaultLimit;
var MAX_LIMIT = config.paginationMaxLimit;
var GetPitchesSchema = import_zod3.z.object({
  ids: import_zod3.z.string().optional().transform((val) => {
    if (!val)
      return void 0;
    const ids = val.split(",");
    return ids.filter((id) => /^[a-fA-F0-9]{24}$/.test(id));
  }).refine((ids) => !ids || ids.length > 0, {
    message: "All provided IDs must be in valid Pitch ID format"
  }),
  status: import_zod3.z.enum(Object.values(import_database_models3.PITCH_STATUS)).optional(),
  sortBy: import_zod3.z.enum(Object.values(import_database_models3.PITCH_VALID_SORT_STATES)).optional(),
  sortDirection: import_zod3.z.enum(Object.values(import_pagination.SORT_DIRECTION)).optional().default(import_pagination.SORT_DIRECTION.ASC),
  limit: import_zod3.z.string().optional().default(String(DEFAULT_LIMIT)).transform((val) => {
    const num = Number(val);
    if (isNaN(num) || num < 1)
      return DEFAULT_LIMIT;
    if (num > MAX_LIMIT)
      return MAX_LIMIT;
    return num;
  }),
  page: import_zod3.z.string().optional().default("1").transform((val) => {
    const num = Number(val);
    return isNaN(num) || num < 1 ? 1 : num;
  })
});

// apps/story-api/src/core/v1/pitches/dtos/PatchPitchDto.ts
var import_zod4 = require("zod");
var import_dayjs2 = __toESM(require("dayjs"));
var import_database_models4 = __toESM(require_dist3());
var replaceSlugSchema = import_zod4.z.object({
  op: import_zod4.z.literal(import_database_models4.VALID_PATCH_PITCH_OPERATIONS.REPLACE),
  path: import_zod4.z.literal(import_database_models4.VALID_PATCH_PITCH_PATHS.SLUG),
  value: import_zod4.z.string().min(1, "Slug is required")
});
var replaceDescriptionSchema = import_zod4.z.object({
  op: import_zod4.z.literal(import_database_models4.VALID_PATCH_PITCH_OPERATIONS.REPLACE),
  path: import_zod4.z.literal(import_database_models4.VALID_PATCH_PITCH_PATHS.DESCRIPTION),
  value: import_zod4.z.string().min(1, "Description is required")
});
var replaceTagsSchema = import_zod4.z.object({
  op: import_zod4.z.literal(import_database_models4.VALID_PATCH_PITCH_OPERATIONS.REPLACE),
  path: import_zod4.z.literal(import_database_models4.VALID_PATCH_PITCH_PATHS.TAGS),
  value: import_zod4.z.array(import_zod4.z.string())
});
var replaceChannelsSchema = import_zod4.z.object({
  op: import_zod4.z.literal(import_database_models4.VALID_PATCH_PITCH_OPERATIONS.REPLACE),
  path: import_zod4.z.literal(import_database_models4.VALID_PATCH_PITCH_PATHS.CHANNELS),
  value: import_zod4.z.array(
    import_zod4.z.string().regex(/^[a-zA-Z0-9]+$/, "Channel code must be alphanumeric")
  )
});
var replaceMediaTypesSchema = import_zod4.z.object({
  op: import_zod4.z.literal(import_database_models4.VALID_PATCH_PITCH_OPERATIONS.REPLACE),
  path: import_zod4.z.literal(import_database_models4.VALID_PATCH_PITCH_PATHS.MEDIA_TYPES),
  value: import_zod4.z.enum(Object.values(import_database_models4.MEDIA_TYPES))
});
var replaceProgramSchema = import_zod4.z.object({
  op: import_zod4.z.literal(import_database_models4.VALID_PATCH_PITCH_OPERATIONS.REPLACE),
  path: import_zod4.z.literal(import_database_models4.VALID_PATCH_PITCH_PATHS.PROGRAM),
  value: import_zod4.z.string().regex(/^[a-zA-Z0-9]+$/, "Program code must be alphanumeric")
});
var replaceApproverSchema = import_zod4.z.object({
  op: import_zod4.z.literal(import_database_models4.VALID_PATCH_PITCH_OPERATIONS.REPLACE),
  path: import_zod4.z.literal(import_database_models4.VALID_PATCH_PITCH_PATHS.APPROVER),
  value: import_zod4.z.string().regex(/^[a-fA-F0-9]{32}$/, "Invalid user ID format")
});
var replaceDeadlineSchema = import_zod4.z.object({
  op: import_zod4.z.literal(import_database_models4.VALID_PATCH_PITCH_OPERATIONS.REPLACE),
  path: import_zod4.z.literal(import_database_models4.VALID_PATCH_PITCH_PATHS.DEADLINE),
  value: import_zod4.z.string().refine((val) => (0, import_dayjs2.default)(val).isValid(), "Invalid date format").transform((val) => import_dayjs2.default.utc(val).toDate())
});
var replaceStatusSchema = import_zod4.z.object({
  op: import_zod4.z.literal(import_database_models4.VALID_PATCH_PITCH_OPERATIONS.REPLACE),
  path: import_zod4.z.literal(import_database_models4.VALID_PATCH_PITCH_PATHS.STATUS),
  value: import_zod4.z.enum(Object.values(import_database_models4.PITCH_STATUS))
});
var addLinksSchema = import_zod4.z.object({
  op: import_zod4.z.literal(import_database_models4.VALID_PATCH_PITCH_OPERATIONS.ADD),
  path: import_zod4.z.literal(import_database_models4.VALID_PATCH_PITCH_PATHS.LINKS),
  value: import_database_models4.LinkObject
});
var addAttachmentsSchema = import_zod4.z.object({
  op: import_zod4.z.literal(import_database_models4.VALID_PATCH_PITCH_OPERATIONS.ADD),
  path: import_zod4.z.literal(import_database_models4.VALID_PATCH_PITCH_PATHS.ATTACHMENTS),
  value: import_database_models4.AttachmentObject
});
var addDecisionsSchema = import_zod4.z.object({
  op: import_zod4.z.literal(import_database_models4.VALID_PATCH_PITCH_OPERATIONS.ADD),
  path: import_zod4.z.literal(import_database_models4.VALID_PATCH_PITCH_PATHS.DECISIONS),
  value: import_zod4.z.object({
    type: import_zod4.z.enum(Object.values(import_database_models4.PITCH_DECISION_TYPES)),
    comment: import_zod4.z.string().optional()
  })
});
var removeLinksSchema = import_zod4.z.object({
  op: import_zod4.z.literal(import_database_models4.VALID_PATCH_PITCH_OPERATIONS.REMOVE),
  path: import_zod4.z.literal(import_database_models4.VALID_PATCH_PITCH_PATHS.LINKS),
  value: import_zod4.z.string()
  // ID of the link to remove
});
var removeAttachmentsSchema = import_zod4.z.object({
  op: import_zod4.z.literal(import_database_models4.VALID_PATCH_PITCH_OPERATIONS.REMOVE),
  path: import_zod4.z.literal(import_database_models4.VALID_PATCH_PITCH_PATHS.ATTACHMENTS),
  value: import_zod4.z.string()
  // ID of the attachment to remove
});
var PatchOperationSchema = import_zod4.z.union([
  replaceSlugSchema,
  replaceDescriptionSchema,
  replaceTagsSchema,
  replaceChannelsSchema,
  replaceMediaTypesSchema,
  replaceProgramSchema,
  replaceApproverSchema,
  replaceDeadlineSchema,
  replaceStatusSchema,
  addLinksSchema,
  addAttachmentsSchema,
  addDecisionsSchema,
  removeLinksSchema,
  removeAttachmentsSchema
]);
var PatchPitchSchema = import_zod4.z.object({
  operations: import_zod4.z.array(PatchOperationSchema).nonempty()
});

// apps/story-api/src/core/v1/pitches/dtos/PutPitchDto.ts
var import_zod5 = require("zod");
var import_database_models5 = __toESM(require_dist3());
var StatusEnum2 = import_zod5.z.enum(Object.values(import_database_models5.PITCH_STATUS));
var PutPitchSchema = CreatePitchSchema.extend({
  status: StatusEnum2
});

// apps/story-api/src/core/v1/pitches/repositories/PitchRepository.ts
var import_database_models6 = __toESM(require_dist3());
var import_pagination2 = __toESM(require_dist6());
var import_audit3 = __toESM(require_dist5());
var PitchRepository = class extends import_audit3.AuditableRepository {
  constructor() {
    super(import_database_models6.Pitch);
  }
  async findById(id, session) {
    const query = import_database_models6.Pitch.findById(id);
    if (session) {
      query.session(session);
    }
    return query.exec();
  }
  async findPitches(options) {
    const { ids, status, sortOptions, pagination } = options;
    const filter = {};
    if (ids && ids.length > 0) {
      filter._id = { $in: ids };
    }
    if (status) {
      filter.status = status;
    }
    let sort = { status: 1, createdAt: -1 };
    if (sortOptions) {
      sort = {
        [sortOptions.field]: sortOptions.direction === import_pagination2.SORT_DIRECTION.ASC ? 1 : -1
      };
    }
    const result = await import_pagination2.PaginationService.paginate(import_database_models6.Pitch, pagination, {
      filter,
      sort,
      lean: true
    });
    return {
      pitches: result.items,
      pagination: result.pagination
    };
  }
  /**
   * Find authorization-related fields for a pitch
   * Used by permission middleware to check ownership and status
   */
  async findAuthorizationFields(id) {
    const pitch = await import_database_models6.Pitch.findById(id).select("createdBy status").lean().exec();
    if (!pitch) {
      return {};
    }
    return {
      createdBy: pitch.createdBy,
      status: pitch.status
    };
  }
};

// apps/story-api/src/core/v1/pitches/services/PitchService.ts
var import_database_models7 = __toESM(require_dist3());
var import_mongoose = __toESM(require("mongoose"));

// apps/story-api/src/common/ValidationMiddleware.ts
var import_http_errors4 = __toESM(require_dist());
var sendErrors = (errors, next) => {
  return next(
    new import_http_errors4.BadRequestError("Bad request", {
      errors: errors.map((error) => ({
        type: error.type,
        errors: error.errors
      }))
    })
  );
};
var validateRequest = ({ params, query, body }) => (req, res, next) => {
  const errors = [];
  req.locals = {};
  if (params) {
    const parsed = params.safeParse(req.params);
    req.locals.params = parsed.data;
    if (!parsed.success) {
      errors.push({ type: "Params", errors: parsed.error });
    }
  }
  if (query) {
    const parsed = query.safeParse(req.query);
    req.locals.query = parsed.data;
    if (!parsed.success) {
      errors.push({ type: "Query", errors: parsed.error });
    }
  }
  if (body) {
    const parsed = body.safeParse(req.body);
    req.locals.body = parsed.data;
    if (!parsed.success) {
      errors.push({ type: "Body", errors: parsed.error });
    }
  }
  if (errors.length > 0) {
    return sendErrors(errors, next);
  }
  return next();
};

// apps/story-api/src/common/utils/EntityUtils.ts
var import_http_errors5 = __toESM(require_dist());
async function getSuffixedName(findEntities, userId, parentId, name) {
  const existingEntities = await findEntities(userId, parentId ?? null);
  const baseName = name.trim();
  let newName = baseName;
  let suffix = 1;
  while (existingEntities.some((e) => e.name.toLowerCase() === newName.toLowerCase())) {
    newName = `${baseName}_${suffix}`;
    suffix++;
  }
  return newName;
}
async function validateParentBase(findEntityById, validateEntityParentType, parentId, userId, entityType = "entity") {
  const parent = await findEntityById(parentId);
  if (!parent) {
    throw new import_http_errors5.NotFoundError(`Parent ${entityType} not found`);
  }
  validateEntityParentType(parent);
  if (parent.owner !== userId) {
    throw new import_http_errors5.ForbiddenError(`Cannot add to another user's ${entityType}`);
  }
  if (parent.archived) {
    throw new import_http_errors5.UnprocessableEntityError(
      `Cannot add to an archived ${entityType}`
    );
  }
  return parent;
}
async function validateHierarchyDepth(entity, maxDepth, entityType = "entity") {
  if (entity.depthLevel + 1 > maxDepth) {
    throw new import_http_errors5.UnprocessableEntityError(
      `Maximum hierarchy depth of ${maxDepth} reached for ${entityType}`
    );
  }
}

// apps/story-api/src/common/utils/ErrorUtils.ts
var import_http_errors6 = __toESM(require_dist());
function handleServiceError(error, errorMessage) {
  logger.error(errorMessage, error);
  if (error instanceof import_http_errors6.BaseError) {
    throw error;
  }
  const message = error instanceof Error ? error.message : "Unknown error";
  throw new import_http_errors6.InternalServerError(errorMessage, message);
}

// apps/story-api/src/common/utils/PatchUtils.ts
var import_zod6 = require("zod");
function createPatchOperations(operationSchemas) {
  return import_zod6.z.discriminatedUnion("path", operationSchemas);
}
function createPatchSchema(operationsSchema) {
  return import_zod6.z.object({
    operations: import_zod6.z.array(operationsSchema).nonempty().refine(
      (operations) => {
        const pathSet = /* @__PURE__ */ new Set();
        return operations.every(
          (op) => !pathSet.has(op.path) && pathSet.add(op.path)
        );
      },
      { message: "Duplicate paths are not allowed in operations" }
    )
  });
}

// apps/story-api/src/core/v1/pitches/services/PitchService.ts
var import_http_errors7 = __toESM(require_dist());
var import_database_models8 = __toESM(require_dist3());
var import_audit4 = __toESM(require_dist5());
var PitchService = class extends import_audit4.AuditableService {
  constructor(pitchRepository3, messageService3, storyService4) {
    super(pitchRepository3);
    this.messageService = messageService3;
    this.storyService = storyService4;
  }
  async createPitch(pitchData, userId) {
    const session = await import_mongoose.default.startSession();
    try {
      return await session.withTransaction(async () => {
        let submitted, submittedBy;
        const status = pitchData.status;
        if (status === import_database_models7.PITCH_STATUS.AWAITING_APPROVAL) {
          submittedBy = userId;
          submitted = /* @__PURE__ */ new Date();
        }
        const newPitch = {
          ...pitchData,
          submitted,
          submittedBy
        };
        const result = await this.repository.create(newPitch, userId, session);
        if (status === import_database_models7.PITCH_STATUS.AWAITING_APPROVAL) {
          await this.messageService.createMessage(
            {
              eventType: import_database_models8.EVENT_TYPE.PITCH_REQUEST_APPROVAL,
              pitch: result,
              actionDoneBy: userId
            },
            session
          );
        }
        return result;
      });
    } catch (error) {
      logger.error("Could not create a pitch");
      throw error;
    } finally {
      await session.endSession();
    }
  }
  async getPitchById(id) {
    try {
      return await this.repository.findById(id);
    } catch (error) {
      logger.error(`Error finding pitch with id: ${id}`);
      throw error;
    }
  }
  async updatePitch(id, pitchData, userId) {
    const session = await import_mongoose.default.startSession();
    try {
      let result = null;
      await session.withTransaction(async () => {
        const existingPitch = await this.repository.findById(id, session);
        if (!existingPitch) {
          throw new import_http_errors7.NotFoundError("Pitch not found");
        }
        const previousStatus = existingPitch.status;
        const newStatus = pitchData.status;
        const previousApprover = existingPitch.approver;
        const newApprover = pitchData.approver;
        const changes = [];
        Object.keys(pitchData).forEach((key) => {
          const oldValue = existingPitch[key];
          const newValue = pitchData[key];
          if (oldValue !== newValue && newValue !== void 0) {
            changes.push({
              property: key,
              oldValue: String(oldValue || ""),
              newValue: String(newValue)
            });
          }
        });
        const updateData = {
          ...pitchData
        };
        if (newStatus === import_database_models7.PITCH_STATUS.AWAITING_APPROVAL && previousStatus !== import_database_models7.PITCH_STATUS.AWAITING_APPROVAL) {
          updateData.submitted = /* @__PURE__ */ new Date();
          updateData.submittedBy = userId;
        }
        result = await this.repository.update(
          id,
          updateData,
          userId,
          session
        );
        if (!result) {
          throw new import_http_errors7.NotFoundError("Failed to update pitch");
        }
        if (newStatus && newStatus !== previousStatus) {
          switch (newStatus) {
            case import_database_models7.PITCH_STATUS.AWAITING_APPROVAL:
              await this.messageService.createMessage(
                {
                  eventType: import_database_models8.EVENT_TYPE.PITCH_REQUEST_APPROVAL,
                  pitch: result,
                  actionDoneBy: userId
                },
                session
              );
              break;
            case import_database_models7.PITCH_STATUS.CHANGES_REQUESTED:
              await this.messageService.createMessage(
                {
                  eventType: import_database_models8.EVENT_TYPE.PITCH_REQUEST_CHANGES,
                  pitch: result,
                  actionDoneBy: userId,
                  actionData: {
                    requestedChanges: "Changes have been requested"
                    // Default message, should be customizable
                  }
                },
                session
              );
              break;
            case import_database_models7.PITCH_STATUS.REJECTED:
              await this.messageService.createMessage(
                {
                  eventType: import_database_models8.EVENT_TYPE.PITCH_REJECTED,
                  pitch: result,
                  actionDoneBy: userId,
                  actionData: {
                    rejectionReason: "Pitch has been rejected"
                    // Default message, should be customizable
                  }
                },
                session
              );
              break;
            case import_database_models7.PITCH_STATUS.APPROVED:
              {
                const storyData = {
                  slug: result.slug,
                  description: result.description,
                  tags: result.tags,
                  approver: result.approver || userId,
                  links: result.links,
                  attachments: result.attachments
                };
                const story = await this.storyService.createStory(
                  storyData,
                  result.createdBy,
                  session
                );
                const storyId = story._id ? story._id.toString() : story.id;
                await this.repository.update(id, { storyId }, userId, session);
                await this.messageService.createMessage(
                  {
                    eventType: import_database_models8.EVENT_TYPE.PITCH_APPROVED,
                    pitch: result,
                    actionDoneBy: userId,
                    actionData: {
                      storyId,
                      assignedTo: result.createdBy
                    }
                  },
                  session
                );
              }
              break;
          }
        }
        if (newApprover && newApprover !== previousApprover && result.status !== import_database_models7.PITCH_STATUS.DRAFT) {
          await this.messageService.createMessage(
            {
              eventType: import_database_models8.EVENT_TYPE.PITCH_APPROVER_CHANGED,
              pitch: result,
              actionDoneBy: userId,
              actionData: {
                newApprover,
                previousApprover
              }
            },
            session
          );
        }
        const nonStatusChanges = changes.filter(
          (change) => change.property !== "status" && change.property !== "approver" && change.property !== "modifiedAt" && change.property !== "modifiedBy"
        );
        if (nonStatusChanges.length > 0 && result.status !== import_database_models7.PITCH_STATUS.DRAFT) {
          await this.messageService.createMessage(
            {
              eventType: import_database_models8.EVENT_TYPE.PITCH_MODIFIED,
              pitch: result,
              actionDoneBy: userId,
              actionData: {
                changes: nonStatusChanges
              }
            },
            session
          );
        }
      });
      return result;
    } catch (error) {
      logger.error(`Error updating pitch with id: ${id}`);
      throw error;
    } finally {
      await session.endSession();
    }
  }
  async patchPitch(id, operations, userId) {
    const session = await import_mongoose.default.startSession();
    try {
      return await session.withTransaction(async () => {
        const existingPitch = await this.repository.findById(id, session);
        if (!existingPitch) {
          throw new import_http_errors7.NotFoundError("Pitch not found");
        }
        const updates = this.getPitchUpdates(operations);
        const changes = [];
        const processedUpdates = {};
        let submitted;
        let submittedBy;
        for (const [key, value] of Object.entries(updates)) {
          const oldValue = existingPitch[key];
          if (key === "status" && value === import_database_models7.PITCH_STATUS.AWAITING_APPROVAL && existingPitch.status !== import_database_models7.PITCH_STATUS.AWAITING_APPROVAL) {
            submitted = /* @__PURE__ */ new Date();
            submittedBy = userId;
          }
          if (key === "decisions") {
            if (!processedUpdates.decisions) {
              processedUpdates.decisions = [...existingPitch.decisions || []];
            }
            const decisionValue = value;
            processedUpdates.decisions.push({
              type: decisionValue.type,
              explanation: decisionValue.comment,
              decisionBy: userId,
              createdAt: /* @__PURE__ */ new Date()
            });
            changes.push({
              property: "decisions",
              oldValue: `${(existingPitch.decisions || []).length} decisions`,
              newValue: `${processedUpdates.decisions.length} decisions`
            });
            continue;
          }
          if ((key === "links" || key === "attachments") && Array.isArray(existingPitch[key])) {
            const currentArray = existingPitch[key] || [];
            const opForKey = operations.find((op) => op.path === `/${key}`);
            if (opForKey?.op === "add") {
              if (key === "links") {
                processedUpdates.links = [
                  ...currentArray,
                  value
                ];
              } else if (key === "attachments") {
                processedUpdates.attachments = [
                  ...currentArray,
                  value
                ];
              }
            } else if (opForKey?.op === "remove") {
              const filtered = currentArray.filter(
                (item) => item._id?.toString() !== value && item.id !== value
              );
              if (key === "links") {
                processedUpdates.links = filtered;
              } else if (key === "attachments") {
                processedUpdates.attachments = filtered;
              }
            }
            changes.push({
              property: key,
              oldValue: `${currentArray.length} items`,
              newValue: `${(key === "links" ? processedUpdates.links?.length : processedUpdates.attachments?.length) || 0} items`
            });
            continue;
          }
          if (oldValue !== value) {
            Object.assign(processedUpdates, { [key]: value });
            changes.push({
              property: key,
              oldValue: String(oldValue || ""),
              newValue: String(value || "")
            });
          }
        }
        if (submitted && submittedBy) {
          processedUpdates.submitted = submitted;
          processedUpdates.submittedBy = submittedBy;
        }
        processedUpdates.modifiedAt = /* @__PURE__ */ new Date();
        const result = await this.repository.update(
          id,
          processedUpdates,
          userId,
          session
        );
        if (!result) {
          throw new import_http_errors7.NotFoundError("Failed to update pitch");
        }
        const statusChange = changes.find((c) => c.property === "status");
        const approverChange = changes.find((c) => c.property === "approver");
        if (statusChange) {
          switch (statusChange.newValue) {
            case import_database_models7.PITCH_STATUS.AWAITING_APPROVAL:
              await this.messageService.createMessage(
                {
                  eventType: import_database_models8.EVENT_TYPE.PITCH_REQUEST_APPROVAL,
                  pitch: result,
                  actionDoneBy: userId
                },
                session
              );
              break;
            case import_database_models7.PITCH_STATUS.CHANGES_REQUESTED: {
              const changeDecision = operations.find(
                (op) => op.path === import_database_models7.VALID_PATCH_PITCH_PATHS.DECISIONS && op.op === import_database_models7.VALID_PATCH_PITCH_OPERATIONS.ADD && op.value.type === import_database_models7.PITCH_DECISION_TYPES.REQUEST_CHANGES
              );
              await this.messageService.createMessage(
                {
                  eventType: import_database_models8.EVENT_TYPE.PITCH_REQUEST_CHANGES,
                  pitch: result,
                  actionDoneBy: userId,
                  actionData: {
                    requestedChanges: changeDecision?.value?.comment || "Changes have been requested"
                  }
                },
                session
              );
              break;
            }
            case import_database_models7.PITCH_STATUS.REJECTED: {
              const rejectDecision = operations.find(
                (op) => op.path === import_database_models7.VALID_PATCH_PITCH_PATHS.DECISIONS && op.op === import_database_models7.VALID_PATCH_PITCH_OPERATIONS.ADD && op.value.type === import_database_models7.PITCH_DECISION_TYPES.REJECT
              );
              await this.messageService.createMessage(
                {
                  eventType: import_database_models8.EVENT_TYPE.PITCH_REJECTED,
                  pitch: result,
                  actionDoneBy: userId,
                  actionData: {
                    rejectionReason: rejectDecision?.value?.comment || "Pitch has been rejected"
                  }
                },
                session
              );
              break;
            }
            case import_database_models7.PITCH_STATUS.APPROVED: {
              const storyData = {
                slug: result.slug,
                description: result.description,
                tags: result.tags,
                approver: result.approver || userId,
                links: result.links,
                attachments: result.attachments
              };
              const story = await this.storyService.createStory(
                storyData,
                existingPitch.createdBy,
                session
              );
              const storyId = story._id ? story._id.toString() : story.id;
              const pitchId = result._id ? result._id.toString() : result.id;
              await this.repository.update(
                pitchId,
                { storyId },
                userId,
                session
              );
              await this.messageService.createMessage(
                {
                  eventType: import_database_models8.EVENT_TYPE.PITCH_APPROVED,
                  pitch: result,
                  actionDoneBy: userId,
                  actionData: {
                    storyId,
                    assignedTo: result.createdBy
                  }
                },
                session
              );
              break;
            }
          }
        }
        if (approverChange && result.status !== import_database_models7.PITCH_STATUS.DRAFT) {
          await this.messageService.createMessage(
            {
              eventType: import_database_models8.EVENT_TYPE.PITCH_APPROVER_CHANGED,
              pitch: result,
              actionDoneBy: userId,
              actionData: {
                newApprover: approverChange.newValue,
                previousApprover: approverChange.oldValue
              }
            },
            session
          );
        }
        const nonSpecialChanges = changes.filter(
          (c) => c.property !== "status" && c.property !== "approver" && c.property !== "modifiedAt" && c.property !== "modifiedBy" && c.property !== "decisions"
        );
        if (nonSpecialChanges.length > 0 && result.status !== import_database_models7.PITCH_STATUS.DRAFT) {
          await this.messageService.createMessage(
            {
              eventType: import_database_models8.EVENT_TYPE.PITCH_MODIFIED,
              pitch: result,
              actionDoneBy: userId,
              actionData: {
                changes: nonSpecialChanges
              }
            },
            session
          );
        }
        const commentDecision = operations.find(
          (op) => op.path === import_database_models7.VALID_PATCH_PITCH_PATHS.DECISIONS && op.op === import_database_models7.VALID_PATCH_PITCH_OPERATIONS.ADD && op.value.comment
        );
        if (commentDecision && result.status !== import_database_models7.PITCH_STATUS.DRAFT) {
          await this.messageService.createMessage(
            {
              eventType: import_database_models8.EVENT_TYPE.PITCH_DECISION_COMMENT_ADDED,
              pitch: result,
              actionDoneBy: userId,
              actionData: {
                comment: commentDecision.value.comment || ""
              }
            },
            session
          );
        }
        return result;
      });
    } catch (error) {
      logger.error(`Error patching pitch with id: ${id}`);
      throw error;
    } finally {
      await session.endSession();
    }
  }
  getPitchUpdates(operations) {
    const updates = {};
    for (const operation of operations) {
      const path2 = operation.path;
      const value = operation.value;
      switch (path2) {
        case import_database_models7.VALID_PATCH_PITCH_PATHS.SLUG:
          updates.slug = value;
          break;
        case import_database_models7.VALID_PATCH_PITCH_PATHS.DESCRIPTION:
          updates.description = value;
          break;
        case import_database_models7.VALID_PATCH_PITCH_PATHS.TAGS:
          updates.tags = value;
          break;
        case import_database_models7.VALID_PATCH_PITCH_PATHS.CHANNELS:
          updates.channels = value;
          break;
        case import_database_models7.VALID_PATCH_PITCH_PATHS.MEDIA_TYPES:
          updates.mediaType = value;
          break;
        case import_database_models7.VALID_PATCH_PITCH_PATHS.PROGRAM:
          updates.program = value;
          break;
        case import_database_models7.VALID_PATCH_PITCH_PATHS.APPROVER:
          updates.approver = value;
          break;
        case import_database_models7.VALID_PATCH_PITCH_PATHS.DEADLINE:
          updates.deadline = value;
          break;
        case import_database_models7.VALID_PATCH_PITCH_PATHS.STATUS:
          updates.status = value;
          break;
        case import_database_models7.VALID_PATCH_PITCH_PATHS.LINKS:
          updates.links = value;
          break;
        case import_database_models7.VALID_PATCH_PITCH_PATHS.ATTACHMENTS:
          updates.attachments = value;
          break;
        case import_database_models7.VALID_PATCH_PITCH_PATHS.DECISIONS:
          updates.decisions = value;
          break;
      }
    }
    return updates;
  }
  async getPitches(query) {
    try {
      const { page, limit, ids, status, sortBy, sortDirection } = query;
      const pagination = { page, limit };
      const sortOptions = sortBy && sortDirection ? {
        field: sortBy,
        direction: sortDirection
      } : void 0;
      const options = {
        pagination,
        ...ids !== void 0 && { ids },
        ...status !== void 0 && { status },
        ...sortOptions && { sortOptions }
      };
      const result = await this.repository.findPitches(options);
      return {
        items: result.pitches,
        pagination: result.pagination
      };
    } catch (error) {
      handleServiceError(error, "Error getting pitches");
    }
  }
};

// apps/story-api/src/middlewares/MongoMiddleware.ts
var import_mongoose3 = __toESM(require("mongoose"));

// apps/story-api/src/db/Database.ts
var import_mongoose2 = __toESM(require("mongoose"));
async function connectToDatabase() {
  const dbOptions = {
    maxPoolSize: config.mongodbMaxPoolSize,
    minPoolSize: config.mongodbMinPoolSize,
    maxIdleTimeMS: config.mongodbMaxIdleTime,
    waitQueueTimeoutMS: config.mongodbWaitQueueTimeout,
    retryWrites: true,
    retryReads: true
  };
  import_mongoose2.default.connection.on(
    "connected" /* Connected */,
    () => logger.info("DB connected")
  );
  import_mongoose2.default.connection.on(
    "disconnected" /* Disconnected */,
    () => logger.warn("DB disconnected")
  );
  import_mongoose2.default.connection.on(
    "error" /* Error */,
    (err) => logger.error("DB error:", err)
  );
  import_mongoose2.default.connection.on(
    "reconnected" /* Reconnected */,
    () => logger.info("DB reconnected")
  );
  import_mongoose2.default.Promise = Promise;
  if (config.nodeEnv === "development" || config.nodeEnv === "test") {
    import_mongoose2.default.set("debug", true);
  }
  try {
    await import_mongoose2.default.connect(config.mongodbUri, dbOptions);
    logger.info(`Successfully connected to database.`);
  } catch (error) {
    logger.error("Could not connect to the database: ", error);
    throw error;
  }
}

// apps/story-api/src/middlewares/MongoMiddleware.ts
var import_http_errors8 = __toESM(require_dist());
var connectToMongo = async (_req, _res, next) => {
  try {
    if (import_mongoose3.default.connection.readyState !== 1) {
      await connectToDatabase();
    }
    next();
  } catch (error) {
    next(new import_http_errors8.InternalServerError("Could not connect to the database"));
    throw error;
  }
};

// apps/story-api/src/middlewares/auth/AuthMiddleware.ts
var import_auth2 = __toESM(require_dist4());
var authMiddleware = (0, import_auth2.createAuthMiddleware)({
  jwksUri: config.jwksUri,
  jwksIssuer: config.jwksIssuer,
  jwksAudience: config.jwksAudience,
  jwksRequestsPerMinute: config.jwksRequestsPerMinute,
  jwksCacheMaxAge: config.jwksCacheMaxAge,
  jwksCacheMaxEntries: config.jwksCacheMaxEntries
});

// apps/story-api/src/api/v1/pitches/router/PitchRouter.ts
var import_messaging = __toESM(require_dist10());

// apps/story-api/src/core/v1/stories/index.ts
var import_database_models14 = __toESM(require_dist3());

// apps/story-api/src/core/v1/stories/dtos/CreateStoryDto.ts
var import_zod7 = require("zod");
var import_database_models9 = __toESM(require_dist3());
var RelatedObject2 = import_zod7.z.object({
  type: import_zod7.z.enum(Object.values(import_database_models9.RELATED_OBJECT_TYPES)),
  relatedId: import_zod7.z.string()
});
var CreateStorySchema = import_zod7.z.object({
  slug: import_zod7.z.string().min(1, "Slug is required"),
  description: import_zod7.z.string().min(1, "Description is required"),
  tags: import_zod7.z.array(import_zod7.z.string()).optional(),
  approver: import_zod7.z.string().regex(/^[a-fA-F0-9]{32}$/, "Invalid user ID format").optional(),
  links: import_zod7.z.array(import_database_models9.LinkObject).optional(),
  attachments: import_zod7.z.array(import_database_models9.AttachmentObject).optional(),
  related: import_zod7.z.array(RelatedObject2).optional()
});

// apps/story-api/src/core/v1/stories/dtos/GetStoryDto.ts
var import_zod8 = require("zod");
var GetStorySchema = import_zod8.z.object({
  id: import_zod8.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid Story ID format")
});

// apps/story-api/src/core/v1/stories/dtos/GetStoriesDto.ts
var import_zod9 = require("zod");
var import_database_models10 = __toESM(require_dist3());
var import_pagination3 = __toESM(require_dist6());
var DEFAULT_LIMIT2 = config.paginationDefaultLimit;
var MAX_LIMIT2 = config.paginationMaxLimit;
var GetStoriesSchema = import_zod9.z.object({
  ids: import_zod9.z.string().optional().transform((val) => {
    if (!val)
      return void 0;
    const ids = val.split(",");
    return ids.filter((id) => /^[a-fA-F0-9]{24}$/.test(id));
  }).refine((ids) => !ids || ids.length > 0, {
    message: "All provided IDs must be in valid Story ID format"
  }),
  status: import_zod9.z.enum(Object.values(import_database_models10.STORY_STATUS)).optional(),
  sortBy: import_zod9.z.enum(Object.values(import_database_models10.STORY_VALID_SORT_STATES)).optional(),
  sortDirection: import_zod9.z.enum(Object.values(import_pagination3.SORT_DIRECTION)).optional().default(import_pagination3.SORT_DIRECTION.ASC),
  limit: import_zod9.z.string().optional().default(String(DEFAULT_LIMIT2)).transform((val) => {
    const num = Number(val);
    if (isNaN(num) || num < 1)
      return DEFAULT_LIMIT2;
    if (num > MAX_LIMIT2)
      return MAX_LIMIT2;
    return num;
  }),
  page: import_zod9.z.string().optional().default("1").transform((val) => {
    const num = Number(val);
    return isNaN(num) || num < 1 ? 1 : num;
  })
});

// apps/story-api/src/core/v1/stories/dtos/PatchStoryDto.ts
var import_zod10 = require("zod");
var import_database_models11 = __toESM(require_dist3());
var replaceSlugSchema2 = import_zod10.z.object({
  op: import_zod10.z.literal(import_database_models11.VALID_PATCH_STORY_OPERATIONS.REPLACE),
  path: import_zod10.z.literal(import_database_models11.VALID_PATCH_STORY_PATHS.SLUG),
  value: import_zod10.z.string().min(1, "Slug is required")
});
var replaceDescriptionSchema2 = import_zod10.z.object({
  op: import_zod10.z.literal(import_database_models11.VALID_PATCH_STORY_OPERATIONS.REPLACE),
  path: import_zod10.z.literal(import_database_models11.VALID_PATCH_STORY_PATHS.DESCRIPTION),
  value: import_zod10.z.string().min(1, "Description is required")
});
var replaceTagsSchema2 = import_zod10.z.object({
  op: import_zod10.z.literal(import_database_models11.VALID_PATCH_STORY_OPERATIONS.REPLACE),
  path: import_zod10.z.literal(import_database_models11.VALID_PATCH_STORY_PATHS.TAGS),
  value: import_zod10.z.array(import_zod10.z.string())
});
var replaceApproverSchema2 = import_zod10.z.object({
  op: import_zod10.z.literal(import_database_models11.VALID_PATCH_STORY_OPERATIONS.REPLACE),
  path: import_zod10.z.literal(import_database_models11.VALID_PATCH_STORY_PATHS.APPROVER),
  value: import_zod10.z.string().regex(/^[a-fA-F0-9]{32}$/, "Invalid user ID format")
});
var replaceStatusSchema2 = import_zod10.z.object({
  op: import_zod10.z.literal(import_database_models11.VALID_PATCH_STORY_OPERATIONS.REPLACE),
  path: import_zod10.z.literal(import_database_models11.VALID_PATCH_STORY_PATHS.STATUS),
  value: import_zod10.z.enum(Object.values(import_database_models11.STORY_STATUS))
});
var replaceCreatorSchema = import_zod10.z.object({
  op: import_zod10.z.literal(import_database_models11.VALID_PATCH_STORY_OPERATIONS.REPLACE),
  path: import_zod10.z.literal(import_database_models11.VALID_PATCH_STORY_PATHS.CREATOR),
  value: import_zod10.z.string().regex(/^[a-fA-F0-9]{32}$/, "Invalid user ID format")
});
var addLinksSchema2 = import_zod10.z.object({
  op: import_zod10.z.literal(import_database_models11.VALID_PATCH_STORY_OPERATIONS.ADD),
  path: import_zod10.z.literal(import_database_models11.VALID_PATCH_STORY_PATHS.LINKS),
  value: import_database_models11.LinkObject
});
var addAttachmentsSchema2 = import_zod10.z.object({
  op: import_zod10.z.literal(import_database_models11.VALID_PATCH_STORY_OPERATIONS.ADD),
  path: import_zod10.z.literal(import_database_models11.VALID_PATCH_STORY_PATHS.ATTACHMENTS),
  value: import_database_models11.AttachmentObject
});
var removeLinksSchema2 = import_zod10.z.object({
  op: import_zod10.z.literal(import_database_models11.VALID_PATCH_STORY_OPERATIONS.REMOVE),
  path: import_zod10.z.literal(import_database_models11.VALID_PATCH_STORY_PATHS.LINKS),
  value: import_zod10.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid link ID format")
});
var removeAttachmentsSchema2 = import_zod10.z.object({
  op: import_zod10.z.literal(import_database_models11.VALID_PATCH_STORY_OPERATIONS.REMOVE),
  path: import_zod10.z.literal(import_database_models11.VALID_PATCH_STORY_PATHS.ATTACHMENTS),
  value: import_zod10.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid attachment ID format")
});
var PatchOperationSchema2 = import_zod10.z.union([
  // Replace operations
  replaceSlugSchema2,
  replaceDescriptionSchema2,
  replaceTagsSchema2,
  replaceApproverSchema2,
  replaceStatusSchema2,
  replaceCreatorSchema,
  // Add operations
  addLinksSchema2,
  addAttachmentsSchema2,
  // Remove operations
  removeLinksSchema2,
  removeAttachmentsSchema2
]);
var PatchStorySchema = import_zod10.z.object({
  operations: import_zod10.z.array(PatchOperationSchema2).nonempty("At least one operation is required")
});

// apps/story-api/src/core/v1/stories/repositories/StoryRepository.ts
var import_database_models12 = __toESM(require_dist3());
var import_pagination4 = __toESM(require_dist6());
var import_audit5 = __toESM(require_dist5());
var StoryRepository = class extends import_audit5.AuditableRepository {
  constructor() {
    super(import_database_models12.Story);
  }
  async findById(id, session) {
    if (session) {
      return await import_database_models12.Story.findById(id).session(session).exec();
    }
    return await import_database_models12.Story.findById(id).exec();
  }
  async findStories(options) {
    const { ids, status, sortOptions, pagination } = options;
    const filter = {};
    if (ids && ids.length > 0) {
      filter._id = { $in: ids };
    }
    if (status) {
      filter.status = status;
    }
    let sort = { status: 1, createdAt: -1 };
    if (sortOptions) {
      sort = {
        [sortOptions.field]: sortOptions.direction === import_pagination4.SORT_DIRECTION.ASC ? 1 : -1
      };
    }
    const result = await import_pagination4.PaginationService.paginate(import_database_models12.Story, pagination, {
      filter,
      sort,
      lean: true
    });
    return result;
  }
  /**
   * Find authorization-related fields for a story
   * Used by permission middleware to check ownership and status
   */
  async findAuthorizationFields(id) {
    const story = await import_database_models12.Story.findById(id).select("createdBy status").lean().exec();
    if (!story) {
      return {};
    }
    return {
      createdBy: story.createdBy,
      status: story.status
    };
  }
};

// apps/story-api/src/core/v1/stories/services/StoryService.ts
var import_database_models13 = __toESM(require_dist3());
var import_mongoose4 = __toESM(require("mongoose"));
var import_http_errors9 = __toESM(require_dist());
var import_audit6 = __toESM(require_dist5());
var StoryService = class extends import_audit6.AuditableService {
  constructor(storyRepository6) {
    super(storyRepository6);
  }
  async createStory(storyData, userId, session) {
    try {
      const newStory = {
        ...storyData,
        status: import_database_models13.STORY_STATUS.DRAFT,
        approver: storyData.approver || userId
      };
      return await this.repository.create(newStory, userId, session);
    } catch (error) {
      handleServiceError(error, `Could not create a story`);
    }
  }
  async getStoryById(id) {
    try {
      return await this.repository.findById(id);
    } catch (error) {
      handleServiceError(error, `Error finding story with id: ${id}`);
    }
  }
  async getStories(query) {
    try {
      const { page, limit, ids, status, sortBy, sortDirection } = query;
      const pagination = { page, limit };
      const sortOptions = sortBy && sortDirection ? {
        field: sortBy,
        direction: sortDirection
      } : void 0;
      const options = {
        pagination,
        ...ids !== void 0 && { ids },
        ...status !== void 0 && { status },
        ...sortOptions && { sortOptions }
      };
      return await this.repository.findStories(options);
    } catch (error) {
      handleServiceError(error, "Error getting stories");
    }
  }
  async patchStory(id, operations, userId) {
    const session = await import_mongoose4.default.startSession();
    try {
      return await session.withTransaction(async () => {
        const existingStory = await this.repository.findById(id, session);
        if (!existingStory) {
          throw new import_http_errors9.NotFoundError("Story not found");
        }
        const updates = this.getStoryUpdates(operations);
        const processedUpdates = {};
        for (const [key, value] of Object.entries(updates)) {
          Object.assign(processedUpdates, { [key]: value });
        }
        for (const operation of operations) {
          if (operation.path === "/links" && (operation.op === "add" || operation.op === "remove")) {
            processedUpdates.links = this.processLinksOperation(
              existingStory.links || [],
              operation
            );
          } else if (operation.path === "/attachments" && (operation.op === "add" || operation.op === "remove")) {
            processedUpdates.attachments = this.processAttachmentsOperation(
              existingStory.attachments || [],
              operation
            );
          }
        }
        const result = await this.repository.update(
          id,
          processedUpdates,
          userId,
          session
        );
        if (!result) {
          throw new import_http_errors9.NotFoundError("Story not found after update");
        }
        return result;
      });
    } catch (error) {
      handleServiceError(error, "Could not patch story");
    } finally {
      await session.endSession();
    }
  }
  getStoryUpdates(operations) {
    const updates = {};
    for (const operation of operations) {
      if (operation.op === "replace") {
        const field = operation.path.substring(1);
        switch (field) {
          case "slug":
            updates.slug = operation.value;
            break;
          case "description":
            updates.description = operation.value;
            break;
          case "status":
            updates.status = operation.value;
            break;
          case "priority":
            updates.priority = operation.value;
            break;
          case "approver":
            updates.approver = operation.value;
            break;
          case "reporter":
            updates.reporter = operation.value;
            break;
          case "deadline":
            updates.deadline = operation.value;
            break;
          case "tags":
            updates.tags = operation.value;
            break;
          case "channels":
            updates.channels = operation.value;
            break;
          case "mediaType":
            updates.mediaType = operation.value;
            break;
          case "program":
            updates.program = operation.value;
            break;
          case "creator":
            updates.createdBy = operation.value;
            break;
        }
      }
    }
    return updates;
  }
  processLinksOperation(currentLinks, operation) {
    if (operation.op === "add") {
      return [...currentLinks, operation.value];
    } else if (operation.op === "remove") {
      const linkIdToRemove = operation.value;
      return currentLinks.filter(
        (link) => link._id?.toString() !== linkIdToRemove
      );
    }
    return currentLinks;
  }
  processAttachmentsOperation(currentAttachments, operation) {
    if (operation.op === "add") {
      return [...currentAttachments, operation.value];
    } else if (operation.op === "remove") {
      const attachmentIdToRemove = operation.value;
      return currentAttachments.filter(
        (attachment) => attachment._id?.toString() !== attachmentIdToRemove
      );
    }
    return currentAttachments;
  }
  async getStoryAuditHistory(id, limit = 100, skip = 0) {
    try {
      return await this.repository.getAuditHistory(id, limit, skip);
    } catch (error) {
      handleServiceError(
        error,
        `Error getting audit history for story with id: ${id}`
      );
    }
  }
  async revertStoryToVersion(id, versionId, userId) {
    try {
      return await this.repository.revertToVersion(id, versionId, userId);
    } catch (error) {
      handleServiceError(
        error,
        `Error reverting story with id: ${id} to version: ${versionId}`
      );
    }
  }
};

// apps/story-api/src/api/v1/pitches/router/PitchRouter.ts
var import_auth3 = __toESM(require_dist4());
var routerPitches = import_express2.default.Router();
var pitchRepository = new PitchRepository();
var messageRepository = new import_messaging.MessageRepository();
var pitchMessageFactory = new import_messaging.PitchMessageFactory(
  config.getDeliveryChannelsForEvent
);
var messageHookFactory = new import_messaging.MessageHookFactory([pitchMessageFactory]);
var messageService = new import_messaging.MessageService(
  messageRepository,
  messageHookFactory,
  logger
);
var storyRepository = new StoryRepository();
var storyService = new StoryService(storyRepository);
var pitchService = new PitchService(
  pitchRepository,
  messageService,
  storyService
);
var pitchController = new PitchController(pitchService);
routerPitches.use(authMiddleware);
routerPitches.use(connectToMongo);
routerPitches.use((0, import_auth3.attachDatabaseUser)());
routerPitches.get(
  "/",
  (0, import_auth3.requireAbility)("read", "Pitch"),
  validateRequest({ query: GetPitchesSchema }),
  pitchController.getPitches
);
routerPitches.post(
  "/",
  (0, import_auth3.requireAbility)("create", "Pitch"),
  validateRequest({ body: CreatePitchSchema }),
  pitchController.createPitch
);
routerPitches.get(
  "/:id",
  validateRequest({ params: GetPitchSchema }),
  (0, import_auth3.requireAbilityOn)(
    "read",
    "Pitch",
    (req) => pitchRepository.findAuthorizationFields(req.params.id)
  ),
  pitchController.getPitchById
);
routerPitches.put(
  "/:id",
  validateRequest({ params: GetPitchSchema, body: PutPitchSchema }),
  (0, import_auth3.requireAbilityOn)(
    "update",
    "Pitch",
    (req) => pitchRepository.findAuthorizationFields(req.params.id)
  ),
  pitchController.putPitch
);
routerPitches.patch(
  "/:id",
  validateRequest({ params: GetPitchSchema, body: PatchPitchSchema }),
  (0, import_auth3.requireAbilityOn)(
    "update",
    "Pitch",
    (req) => pitchRepository.findAuthorizationFields(req.params.id)
  ),
  pitchController.patchPitch
);
routerPitches.get(
  "/:id/audit-history",
  validateRequest({ params: GetPitchSchema }),
  pitchController.getAuditHistory
);
routerPitches.get(
  "/:id/version/:versionId",
  pitchController.getDocumentAtVersion
);
routerPitches.post("/:id/revert/:versionId", pitchController.revertToVersion);
var PitchRouter_default = routerPitches;

// apps/story-api/src/api/v1/stories/router/StoryRouter.ts
var import_express3 = __toESM(require("express"));

// apps/story-api/src/api/v1/stories/controllers/StoryController.ts
var import_http_errors10 = __toESM(require_dist());
var import_audit7 = __toESM(require_dist5());
var import_auth4 = __toESM(require_dist4());
var StoryController = class extends import_audit7.AuditableController {
  constructor(storyService4) {
    super(storyService4);
  }
  createStory = async (req, res, next) => {
    try {
      const userId = (0, import_auth4.getUserIdFromToken)(req);
      const storyData = req.locals.body;
      const story = await this.service.createStory(storyData, userId);
      res.status(import_http_errors10.HttpStatusCode.CREATED).send({ success: true, data: story });
    } catch (error) {
      next(
        new import_http_errors10.InternalServerError(
          "Could not create a story",
          error instanceof Error ? error.message : "Unknown error"
        )
      );
      return;
    }
  };
  getStoryById = async (req, res, next) => {
    try {
      const params = req.locals.params;
      const { id } = params;
      const story = await this.service.getStoryById(id);
      if (!story) {
        next(new import_http_errors10.NotFoundError("Error retrieving story"));
        return;
      }
      res.status(import_http_errors10.HttpStatusCode.OK).send({ success: true, data: story });
    } catch (error) {
      next(
        new import_http_errors10.InternalServerError(
          "Error retrieving story",
          error instanceof Error ? error.message : "Unknown error"
        )
      );
      return;
    }
  };
  getStories = async (req, res, next) => {
    try {
      const query = req.locals.query;
      const data = await this.service.getStories(query);
      res.status(import_http_errors10.HttpStatusCode.OK).send({ success: true, data });
    } catch (error) {
      next(error);
      return;
    }
  };
  patchStory = async (req, res, next) => {
    try {
      const userId = (0, import_auth4.getUserIdFromToken)(req);
      const params = req.locals.params;
      const body = req.locals.body;
      const { id } = params;
      const { operations } = body;
      const story = await this.service.patchStory(id, operations, userId);
      res.status(import_http_errors10.HttpStatusCode.OK).send({ success: true, data: story });
    } catch (error) {
      next(error);
      return;
    }
  };
  getStoryAuditHistory = async (req, res, next) => {
    try {
      const { id } = req.params;
      const limit = parseInt(req.query.limit) || 100;
      const skip = parseInt(req.query.skip) || 0;
      const auditHistory = await this.service.getStoryAuditHistory(
        id,
        limit,
        skip
      );
      res.status(import_http_errors10.HttpStatusCode.OK).send({ success: true, data: auditHistory });
    } catch (error) {
      next(
        new import_http_errors10.InternalServerError(
          "Error retrieving story audit history",
          error instanceof Error ? error.message : "Unknown error"
        )
      );
      return;
    }
  };
  revertStoryToVersion = async (req, res, next) => {
    try {
      const userId = (0, import_auth4.getUserIdFromToken)(req);
      const { id, versionId } = req.params;
      const revertedStory = await this.service.revertStoryToVersion(
        id,
        versionId,
        userId
      );
      if (!revertedStory) {
        next(new import_http_errors10.NotFoundError("Version not found"));
        return;
      }
      res.status(import_http_errors10.HttpStatusCode.OK).send({ success: true, data: revertedStory });
    } catch (error) {
      next(
        new import_http_errors10.InternalServerError(
          "Error reverting story to version",
          error instanceof Error ? error.message : "Unknown error"
        )
      );
      return;
    }
  };
};

// apps/story-api/src/api/v1/stories/router/StoryRouter.ts
var import_auth5 = __toESM(require_dist4());
var routerStories = import_express3.default.Router();
var storyRepository2 = new StoryRepository();
var storyService2 = new StoryService(storyRepository2);
var storyController = new StoryController(storyService2);
routerStories.use(authMiddleware);
routerStories.use(connectToMongo);
routerStories.use((0, import_auth5.attachDatabaseUser)());
routerStories.get(
  "/",
  (0, import_auth5.requireAbility)("read", "Story"),
  validateRequest({ query: GetStoriesSchema }),
  storyController.getStories
);
routerStories.post(
  "/",
  validateRequest({ body: CreateStorySchema }),
  storyController.createStory
);
routerStories.get(
  "/:id",
  validateRequest({ params: GetStorySchema }),
  (0, import_auth5.requireAbilityOn)(
    "read",
    "Story",
    (req) => storyRepository2.findAuthorizationFields(req.params.id)
  ),
  storyController.getStoryById
);
routerStories.patch(
  "/:id",
  validateRequest({ params: GetStorySchema, body: PatchStorySchema }),
  (0, import_auth5.requireAbilityOn)(
    "update",
    "Story",
    (req) => storyRepository2.findAuthorizationFields(req.params.id)
  ),
  storyController.patchStory
);
routerStories.get(
  "/:id/audit-history",
  validateRequest({ params: GetStorySchema }),
  storyController.getAuditHistory
);
routerStories.get(
  "/:id/version/:versionId",
  storyController.getDocumentAtVersion
);
routerStories.post("/:id/revert/:versionId", storyController.revertToVersion);
var StoryRouter_default = routerStories;

// apps/story-api/src/api/v1/folders/router/FolderRouter.ts
var import_express4 = __toESM(require("express"));

// apps/story-api/src/api/v1/folders/controllers/FolderController.ts
var import_auth6 = __toESM(require_dist4());
var import_http_errors11 = __toESM(require_dist());
var import_audit8 = __toESM(require_dist5());
var FolderController = class extends import_audit8.AuditableController {
  constructor(folderService2) {
    super(folderService2);
  }
  createFolder = async (req, res, next) => {
    try {
      const userId = (0, import_auth6.getUserIdFromToken)(req);
      const folderData = req.locals.body;
      const folder = await this.service.createFolder(folderData, userId);
      res.status(import_http_errors11.HttpStatusCode.CREATED).send({ success: true, data: folder });
    } catch (error) {
      next(error);
    }
  };
  updateFolder = async (req, res, next) => {
    try {
      const userId = (0, import_auth6.getUserIdFromToken)(req);
      const params = req.locals.params;
      const body = req.locals.body;
      const { id } = params;
      const { operations } = body;
      const Folder2 = await this.service.updateFolder(
        id,
        operations,
        userId
      );
      res.status(import_http_errors11.HttpStatusCode.OK).send({ success: true, data: Folder2 });
    } catch (error) {
      next(error);
    }
  };
  archiveFolder = async (req, res, next) => {
    try {
      const userId = (0, import_auth6.getUserIdFromToken)(req);
      const params = req.locals.params;
      const { id } = params;
      await this.service.archiveFolder(id, userId);
      res.status(import_http_errors11.HttpStatusCode.NO_CONTENT).send();
    } catch (error) {
      next(error);
    }
  };
  getFolders = async (req, res, next) => {
    try {
      const userId = (0, import_auth6.getUserIdFromToken)(req);
      const query = req.locals.query;
      const data = await this.service.getFolders(query, userId);
      res.status(import_http_errors11.HttpStatusCode.OK).send({ success: true, data });
    } catch (error) {
      next(error);
    }
  };
  restoreFolder = async (req, res, next) => {
    try {
      const userId = (0, import_auth6.getUserIdFromToken)(req);
      const params = req.locals.params;
      const body = req.locals.body;
      const { id } = params;
      const newParentId = body?.newParentId;
      await this.service.restoreFolder(id, userId, newParentId);
      res.status(import_http_errors11.HttpStatusCode.NO_CONTENT).send();
    } catch (error) {
      next(error);
    }
  };
};

// apps/story-api/src/core/v1/folders/services/FolderService.ts
var import_mongoose5 = __toESM(require("mongoose"));

// apps/story-api/src/core/v1/folders/utils/FolderUtils.ts
var import_database_models15 = __toESM(require_dist3());
var import_http_errors12 = __toESM(require_dist());
async function validateFolderOwnership(folder, userId) {
  if (!folder) {
    throw new import_http_errors12.NotFoundError("Folder not found");
  }
  const isOwner = folder.owner.toString() === userId;
  if (!isOwner) {
    throw new import_http_errors12.ForbiddenError(
      "You do not have permission to access this folder"
    );
  }
  return { folder };
}
function getFolderUpdates(operations) {
  const updates = {};
  for (const operation of operations) {
    switch (operation.path) {
      case import_database_models15.VALID_PATCH_FOLDER_PATHS.NAME:
        updates.name = operation.value;
        break;
      case import_database_models15.VALID_PATCH_FOLDER_PATHS.PARENT_ID: {
        updates.parentId = operation.value;
        break;
      }
    }
  }
  return updates;
}
function isParentIdChanged(updatedParentId, currentParentId) {
  if (currentParentId === null)
    return updatedParentId !== null;
  return updatedParentId !== currentParentId.toString();
}
async function validateFolderUpdates(updates, currentFolder, userId, folderRepository3, maxHierarchyDepth) {
  const validatedUpdates = {};
  const { parentId: currentParentId, name: currentName } = currentFolder;
  const targetParentId = updates.parentId !== void 0 ? updates.parentId : currentParentId;
  if (updates.parentId !== void 0 && isParentIdChanged(updates.parentId, currentParentId)) {
    const { parentId, depthLevel } = await getNewParentIdUpdates(
      updates.parentId,
      folderRepository3,
      userId,
      maxHierarchyDepth
    );
    validatedUpdates.originalParentId = currentParentId;
    validatedUpdates.parentId = parentId;
    validatedUpdates.depthLevel = depthLevel;
  }
  if (updates.name && updates.name !== currentName) {
    const newName = await getSuffixedName(
      (userId2, parentId) => folderRepository3.findFoldersByOwnerAndParent(userId2, parentId),
      userId,
      targetParentId,
      updates.name
    );
    validatedUpdates.name = newName;
  }
  return validatedUpdates;
}
async function getNewParentIdUpdates(newParentId, folderRepository3, userId, maxHierarchyDepth) {
  let parentId, depthLevel;
  if (newParentId === null) {
    parentId = null;
    depthLevel = 1;
  } else {
    const targetParent = await validateParentBase(
      (id) => folderRepository3.findFolderById(id),
      validateFolderParentType,
      newParentId,
      userId,
      "folder"
    );
    await validateHierarchyDepth(targetParent, maxHierarchyDepth, "folder");
    depthLevel = targetParent.depthLevel + 1;
    parentId = targetParent._id?.toString() ?? "";
  }
  return { parentId, depthLevel };
}
async function getDescendantsPagesAndFolders(folders, archived, userId, items, folderRepository3, pageRepository3) {
  let descendantFolders = [];
  let descendantPages = [];
  const folderIds = folders.map((f) => f._id);
  descendantFolders = await folderRepository3.findAllDescendantFolders(
    folderIds,
    archived
  );
  const allFolderIds = Array().concat(folders.map((f) => f._id?.toString() ?? "")).concat(descendantFolders.map((f) => f._id?.toString() ?? ""));
  descendantPages = await pageRepository3.findPagesByFolderIdsAndOwner(
    allFolderIds,
    userId,
    archived
  );
  const descendantItems = Array().concat(
    descendantFolders.map((folder) => ({
      id: folder._id?.toString() ?? "",
      type: folder.type,
      name: folder.name,
      parentId: folder.parentId?.toString() ?? null
    }))
  ).concat(
    descendantPages.map((page) => ({
      id: page._id?.toString() ?? "",
      type: "page",
      name: page.name,
      folderId: page.folderId?.toString() ?? null
    }))
  );
  return buildFolderTree(items.concat(descendantItems));
}
function buildFolderTree(all) {
  const roots = [];
  const folderMap = /* @__PURE__ */ new Map();
  const folders = all.filter(
    (item) => item.type === import_database_models15.FOLDER_TYPE.FOLDER || item.type === import_database_models15.FOLDER_TYPE.NOTEBOOK
  );
  folders.forEach((folder) => {
    folderMap.set(folder.id, {
      ...folder,
      children: []
    });
  });
  folders.forEach((folder) => {
    const node = folderMap.get(folder.id);
    const parentId = folder.parentId;
    if (parentId && folderMap.has(parentId)) {
      folderMap.get(parentId)?.children.push(node);
    } else {
      roots.push(node);
    }
  });
  const pages = all.filter((item) => item.type === "page");
  pages.forEach((page) => {
    const folderId = page.folderId;
    if (folderId && folderMap.has(folderId)) {
      folderMap.get(folderId).children.push(page);
    } else {
      roots.push(page);
    }
  });
  return roots;
}
async function resolveTargetFolder(isOwner, originalFolderId, parentValidator, userId, folderRepository3, newFolderId) {
  if (newFolderId) {
    const folder = await validateParentBase(
      folderRepository3.findFolderById,
      parentValidator,
      newFolderId,
      userId,
      "folder"
    );
    return folder._id?.toString() ?? "";
  }
  return isOwner ? originalFolderId : null;
}
async function resolveRestoreLocation(originalFolderId, parentValidator, userId, folderRepository3, newFolderId) {
  if (newFolderId) {
    await validateParentBase(
      folderRepository3.findFolderById,
      parentValidator,
      newFolderId,
      userId,
      "folder"
    );
    return newFolderId;
  }
  if (originalFolderId) {
    const originalFolder = await folderRepository3.findFolderById(
      originalFolderId
    );
    return originalFolder?.archived ? null : originalFolderId;
  }
  return null;
}
function validateFolderParentType(parent) {
  if (parent.type === import_database_models15.FOLDER_TYPE.NOTEBOOK) {
    throw new import_http_errors12.ForbiddenError("Cannot have a notebook parent");
  }
}

// apps/story-api/src/core/v1/folders/services/FolderService.ts
var import_audit9 = __toESM(require_dist5());
var FolderService = class extends import_audit9.AuditableService {
  pageRepository;
  MAX_HIERARCHY_DEPTH;
  constructor(folderRepository3, pageRepository3, maxHierarchyDepth = 2) {
    super(folderRepository3);
    this.pageRepository = pageRepository3;
    this.MAX_HIERARCHY_DEPTH = maxHierarchyDepth;
  }
  async createFolder(folderData, userId) {
    try {
      const { parentId, name, type } = folderData;
      let parentFolder = null;
      let depthLevel = 1;
      if (parentId) {
        parentFolder = await validateParentBase(
          (id) => this.repository.findFolderById(id),
          validateFolderParentType,
          parentId,
          userId,
          "folder"
        );
        await validateHierarchyDepth(
          parentFolder,
          this.MAX_HIERARCHY_DEPTH,
          "folder"
        );
        depthLevel = parentFolder.depthLevel + 1;
      }
      const newName = await getSuffixedName(
        (userId2, parentId2) => this.repository.findFoldersByOwnerAndParent(userId2, parentId2),
        userId,
        parentId,
        name
      );
      const newFolder = {
        owner: userId,
        name: newName,
        type,
        parentId: parentId ?? null,
        archived: false,
        archivedAt: null,
        originalParentId: parentId ?? null,
        depthLevel
      };
      return await this.repository.create(newFolder, userId);
    } catch (error) {
      handleServiceError(error, "Error creating a folder");
    }
  }
  async updateFolder(id, operations, userId) {
    try {
      const folderResponse = await this.repository.findFolderById(id);
      const { folder } = await validateFolderOwnership(folderResponse, userId);
      const updates = getFolderUpdates(operations);
      const validatedUpdates = await validateFolderUpdates(
        updates,
        folder,
        userId,
        this.repository,
        this.MAX_HIERARCHY_DEPTH
      );
      return await this.repository.update(id, validatedUpdates, userId);
    } catch (error) {
      handleServiceError(error, `Error creating folder with id ${id}`);
    }
  }
  async archiveFolder(id, userId) {
    try {
      const folderResponse = await this.repository.findFolderById(id);
      const { folder } = await validateFolderOwnership(folderResponse, userId);
      if (folder.archived) {
        return;
      }
      const session = await import_mongoose5.default.startSession();
      try {
        session.startTransaction();
        const rootFolderId = folder._id;
        const descendantFolderIds = await this.repository.findAllDescendantFolderIds(rootFolderId);
        const allFolderIds = [rootFolderId.toString(), ...descendantFolderIds];
        await this.repository.bulkArchiveFolders(allFolderIds, session);
        await this.pageRepository.bulkArchivePagesByFolderIds(
          allFolderIds,
          userId,
          session
        );
        await session.commitTransaction();
      } catch (error) {
        await session.abortTransaction();
        throw error;
      } finally {
        await session.endSession();
      }
    } catch (error) {
      handleServiceError(error, `Error archiving folder with id: ${id}`);
    }
  }
  async getFolders(query, userId) {
    try {
      const { parentId, expand, archived = false } = query;
      if (parentId) {
        const folderResponse = await this.repository.findFolderById(parentId);
        await validateFolderOwnership(folderResponse, userId);
      }
      const [folders, pages] = await Promise.all([
        this.repository.findFoldersByOwnerAndParent(userId, parentId),
        this.pageRepository.findPagesByOwnerAndParent(userId, parentId)
      ]);
      const filteredFolders = folders.filter((f) => f.archived === archived);
      const filteredPages = pages.filter((p) => p.archived === archived);
      const currentItems = Array().concat(
        filteredFolders.map((folder) => ({
          id: folder._id.toString(),
          type: folder.type,
          name: folder.name,
          parentId: folder.parentId?.toString() ?? null
        }))
      ).concat(
        filteredPages.map((page) => ({
          id: page._id.toString(),
          type: "page",
          name: page.name,
          folderId: page.folderId?.toString() ?? null
        }))
      );
      let result = currentItems;
      if (expand === "all" && filteredFolders.length > 0) {
        result = await getDescendantsPagesAndFolders(
          filteredFolders,
          archived,
          userId,
          currentItems,
          this.repository,
          this.pageRepository
        );
      }
      return result;
    } catch (error) {
      handleServiceError(error, "Error getting folders");
    }
  }
  async restoreFolder(id, userId, newParentId) {
    try {
      const folderResponse = await this.repository.findFolderById(id);
      const { folder } = await validateFolderOwnership(folderResponse, userId);
      if (!folder.archived) {
        return;
      }
      const targetFolderId = await resolveRestoreLocation(
        folder.originalParentId,
        validateFolderParentType,
        userId,
        this.repository,
        newParentId
      );
      const newName = await getSuffixedName(
        (userId2, folderId) => this.repository.findFoldersByOwnerAndParent(userId2, folderId),
        userId,
        targetFolderId,
        folder.name
      );
      const session = await import_mongoose5.default.startSession();
      try {
        session.startTransaction();
        const rootFolderId = folder._id;
        const descendantFolderIds = await this.repository.findAllDescendantFolderIds(rootFolderId, true);
        const allFolderIds = [rootFolderId.toString(), ...descendantFolderIds];
        await this.repository.bulkRestoreFolders(allFolderIds, session);
        await this.pageRepository.bulkRestorePagesByFolderIds(
          allFolderIds,
          userId,
          session
        );
        const rootFolderUpdates = {
          name: newName,
          parentId: targetFolderId,
          originalParentId: targetFolderId
        };
        await this.repository.update(id, rootFolderUpdates, userId, session);
        await session.commitTransaction();
      } catch (error) {
        await session.abortTransaction();
        throw error;
      } finally {
        await session.endSession();
      }
    } catch (error) {
      handleServiceError(error, `Error restoring folder with id: ${id}`);
    }
  }
};

// apps/story-api/src/core/v1/folders/dtos/CreateFolderDto.ts
var import_zod11 = require("zod");
var import_database_models16 = __toESM(require_dist3());
var CreateFolderSchema = import_zod11.z.object({
  name: import_zod11.z.string().min(1, "Name is required"),
  parentId: import_zod11.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid Folder ID format").nullable().optional(),
  type: import_zod11.z.enum(Object.values(import_database_models16.FOLDER_TYPE)).optional()
});

// apps/story-api/src/core/v1/folders/dtos/GetFolderDto.ts
var import_zod12 = require("zod");
var GetFolderSchema = import_zod12.z.object({
  id: import_zod12.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid Folder ID format")
});

// apps/story-api/src/core/v1/folders/dtos/GetFoldersDto.ts
var import_zod13 = require("zod");
var GetFoldersSchema = import_zod13.z.object({
  parentId: import_zod13.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid Folder ID format").optional(),
  expand: import_zod13.z.literal("all").optional(),
  archived: import_zod13.z.enum(["true", "false"]).transform((value) => value === "true").optional()
});

// apps/story-api/src/core/v1/folders/dtos/UpdateFolderDto.ts
var import_zod14 = require("zod");
var import_database_models17 = __toESM(require_dist3());
var replaceNameSchema = import_zod14.z.object({
  op: import_zod14.z.literal(import_database_models17.VALID_PATCH_FOLDER_OPERATIONS.REPLACE),
  path: import_zod14.z.literal(import_database_models17.VALID_PATCH_FOLDER_PATHS.NAME),
  value: import_zod14.z.string().min(1, "Name is required")
});
var replaceParentIdSchema = import_zod14.z.object({
  op: import_zod14.z.literal(import_database_models17.VALID_PATCH_FOLDER_OPERATIONS.REPLACE),
  path: import_zod14.z.literal(import_database_models17.VALID_PATCH_FOLDER_PATHS.PARENT_ID),
  value: import_zod14.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid Folder ID format").nullable()
});
var PatchOperationSchema3 = createPatchOperations([
  replaceNameSchema,
  replaceParentIdSchema
]);
var UpdateFolderSchema = createPatchSchema(PatchOperationSchema3);

// apps/story-api/src/core/v1/folders/dtos/RestoreFolderDto.ts
var import_zod15 = require("zod");
var RestoreFolderSchema = import_zod15.z.object({
  newParentId: import_zod15.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid Folder ID format").nullable().optional()
}).optional();

// apps/story-api/src/core/v1/folders/repositories/FolderRepository.ts
var import_dayjs3 = __toESM(require("dayjs"));
var import_database_models18 = __toESM(require_dist3());
var import_audit10 = __toESM(require_dist5());
var FolderRepository = class extends import_audit10.AuditableRepository {
  constructor() {
    super(import_database_models18.Folder);
  }
  async findFoldersByOwnerAndParent(owner, parentId, archived) {
    const query = {
      owner,
      parentId: parentId ?? null
    };
    if (archived != null) {
      query.archived = archived;
    }
    return import_database_models18.Folder.find(query);
  }
  async findFolderById(folderId) {
    return import_database_models18.Folder.findById(folderId);
  }
  async findAllDescendantFolders(rootFolderId, archived = false) {
    const result = await import_database_models18.Folder.aggregate([
      {
        $graphLookup: {
          from: "Folders",
          startWith: rootFolderId,
          connectFromField: "_id",
          connectToField: "parentId",
          as: "descendants",
          restrictSearchWithMatch: { archived }
        }
      }
    ]).exec();
    return result[0]?.descendants || [];
  }
  async findAllDescendantFolderIds(rootFolderId, archived = false) {
    const descendants = await this.findAllDescendantFolders(
      rootFolderId,
      archived
    );
    return descendants.map((descendant) => descendant._id.toString());
  }
  async bulkArchiveFolders(folderIds, session) {
    const now = (0, import_dayjs3.default)().toDate();
    await import_database_models18.Folder.updateMany(
      { _id: { $in: folderIds } },
      {
        $set: {
          archived: true,
          archivedAt: now,
          modifiedAt: now
        }
      },
      { session }
    );
  }
  async bulkRestoreFolders(folderIds, session) {
    const now = (0, import_dayjs3.default)().toDate();
    await import_database_models18.Folder.updateMany(
      { _id: { $in: folderIds } },
      {
        $set: {
          archived: false,
          archivedAt: null,
          modifiedAt: now
        }
      },
      { session }
    );
  }
  /**
   * Find authorization-related fields for a folder
   * Used by permission middleware to check ownership
   */
  async findAuthorizationFields(id) {
    const folder = await import_database_models18.Folder.findById(id).select("createdBy owner").lean().exec();
    if (!folder) {
      return {};
    }
    return {
      createdBy: folder.createdBy,
      owner: folder.owner
    };
  }
};

// apps/story-api/src/core/v1/pages/repositories/PageRepository.ts
var import_dayjs4 = __toESM(require("dayjs"));
var import_database_models19 = __toESM(require_dist3());
var import_audit11 = __toESM(require_dist5());
var PageRepository = class extends import_audit11.AuditableRepository {
  constructor() {
    super(import_database_models19.Page);
  }
  async findPagesByOwnerAndParent(owner, folderId) {
    return import_database_models19.Page.find({ owner, folderId: folderId ?? null });
  }
  async findPagesByFolderIdsAndOwner(ids, userId, archived) {
    return import_database_models19.Page.find({
      folderId: { $in: ids },
      owner: userId,
      archived
    }).lean();
  }
  async findPagesSharedWithUser(userId) {
    return import_database_models19.Page.find({
      "sharedWith.userId": userId
    }).select("_id name owner sharedWith").lean();
  }
  async findPageById(pageId) {
    return import_database_models19.Page.findById(pageId);
  }
  async bulkArchivePagesByFolderIds(folderIds, userId, session) {
    const now = (0, import_dayjs4.default)().toDate();
    await import_database_models19.Page.updateMany(
      { folderId: { $in: folderIds } },
      {
        $set: {
          archived: true,
          archivedAt: now,
          modifiedAt: now,
          modifiedBy: userId
        }
      },
      { session }
    );
  }
  async bulkRestorePagesByFolderIds(folderIds, userId, session) {
    const now = (0, import_dayjs4.default)().toDate();
    await import_database_models19.Page.updateMany(
      { folderId: { $in: folderIds } },
      {
        $set: {
          archived: false,
          archivedAt: null,
          modifiedAt: now,
          modifiedBy: userId
        }
      },
      { session }
    );
  }
  /**
   * Find authorization-related fields for a page
   * Used by permission middleware to check ownership
   */
  async findAuthorizationFields(id) {
    const page = await import_database_models19.Page.findById(id).select("createdBy owner").lean().exec();
    if (!page) {
      return {};
    }
    return {
      createdBy: page.createdBy,
      owner: page.owner
    };
  }
};

// apps/story-api/src/core/v1/pages/dtos/CreatePageDto.ts
var import_zod16 = require("zod");
var import_database_models20 = __toESM(require_dist3());
var CreatePageSchema = import_zod16.z.object({
  name: import_zod16.z.string().min(1, "Name is required"),
  content: import_zod16.z.string().min(1, "Content is required").optional(),
  folderId: import_zod16.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid Folder ID format").nullable().optional(),
  tags: import_zod16.z.array(import_zod16.z.string()).optional(),
  links: import_zod16.z.array(import_database_models20.LinkObject).optional(),
  attachments: import_zod16.z.array(import_database_models20.AttachmentObject).optional(),
  initializeNotebook: import_zod16.z.boolean().optional().describe("Create notebook structure if user has no pages")
});

// apps/story-api/src/core/v1/pages/dtos/GetPageDto.ts
var import_zod17 = require("zod");
var GetPageSchema = import_zod17.z.object({
  id: import_zod17.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid Page ID format")
});

// apps/story-api/src/core/v1/pages/dtos/PageTargetFolderBaseDto.ts
var import_zod18 = require("zod");
var PageTargetFolderBaseSchema = import_zod18.z.object({
  newFolderId: import_zod18.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid Folder ID format").nullable().optional()
}).optional();

// apps/story-api/src/core/v1/pages/dtos/UpdatePageDto.ts
var import_zod19 = require("zod");

// apps/story-api/src/core/v1/pages/utils/PageUtils.ts
var import_http_errors13 = __toESM(require_dist());
var import_database_models21 = __toESM(require_dist3());
async function validatePageOwnership(page, userId) {
  if (!page) {
    throw new import_http_errors13.NotFoundError("Page not found");
  }
  const isOwner = page.owner.toString() === userId;
  const isSharedWith = page.sharedWith.some(
    (sw) => sw.userId.toString() === userId
  );
  if (!isOwner && !isSharedWith) {
    throw new import_http_errors13.ForbiddenError("You do not have permission to access this page");
  }
  return { page, isOwner, isSharedWith };
}
function getPageUpdates(operations, isOwner) {
  const updates = {};
  for (const operation of operations) {
    validateOperation(operation, isOwner);
    const path2 = operation.path;
    const value = operation.value;
    switch (path2) {
      case "/name" /* NAME */:
        updates.name = value;
        break;
      case "/content" /* CONTENT */:
        updates.content = value;
        break;
      case "/links" /* LINKS */:
        updates.links = value;
        break;
      case "/attachments" /* ATTACHMENTS */:
        updates.attachments = value;
        break;
      case "/tags" /* TAGS */:
        updates.tags = value;
        break;
      case "/sharedWith" /* SHARED_WITH */:
        updates.sharedWith = value;
        break;
      case "/folderId" /* FOLDER_ID */:
        updates.folderId = value;
        break;
    }
  }
  return updates;
}
function validateOperation(operation, isOwner) {
  if (!isOwner) {
    if ([
      "/sharedWith" /* SHARED_WITH */,
      "/folderId" /* FOLDER_ID */
    ].includes(operation.path)) {
      throw new import_http_errors13.ForbiddenError(`You cannot modify ${operation.path}`);
    }
  }
}
function isFolderIdChanged(updatedFolderId, currentFolderId) {
  if (currentFolderId === null)
    return updatedFolderId !== null;
  return updatedFolderId !== currentFolderId.toString();
}
async function validatePageUpdates(updates, currentPage, userId, folderRepository3, pageRepository3) {
  const validatedUpdates = {};
  const { folderId: currentFolderId, name: currentName } = currentPage;
  const targetFolderId = updates.folderId !== void 0 ? updates.folderId : currentFolderId;
  if (updates.folderId !== void 0 && isFolderIdChanged(updates.folderId, currentFolderId)) {
    const { folderId } = await getNewFolderIdUpdates(
      updates.folderId,
      folderRepository3,
      userId
    );
    validatedUpdates.originalFolderId = currentFolderId;
    validatedUpdates.folderId = folderId;
  }
  if (updates.name && updates.name !== currentName) {
    const newName = await getSuffixedName(
      (userId2, folderId) => pageRepository3.findPagesByOwnerAndParent(userId2, folderId),
      userId,
      targetFolderId,
      updates.name
    );
    validatedUpdates.name = newName;
  }
  if (updates.content) {
    validatedUpdates.content = updates.content;
  }
  if (updates.links) {
    validatedUpdates.links = updates.links;
  }
  if (updates.attachments) {
    validatedUpdates.attachments = updates.attachments;
  }
  if (updates.tags) {
    validatedUpdates.tags = updates.tags;
  }
  if (updates.sharedWith) {
    validatedUpdates.sharedWith = updates.sharedWith;
  }
  return validatedUpdates;
}
async function getNewFolderIdUpdates(newParentId, folderRepository3, userId) {
  let folderId;
  if (newParentId === null) {
    folderId = null;
  } else {
    const targetFolder = await validateParentBase(
      (id) => folderRepository3.findFolderById(id),
      validatePageParentType,
      newParentId,
      userId,
      "folder"
    );
    folderId = targetFolder._id.toString();
  }
  return { folderId };
}
function validatePageParentType(parent) {
  if (parent.type === import_database_models21.FOLDER_TYPE.FOLDER) {
    throw new import_http_errors13.ForbiddenError("Cannot add page to a folder");
  }
}

// apps/story-api/src/core/v1/pages/dtos/UpdatePageDto.ts
var import_dayjs5 = __toESM(require("dayjs"));
var import_database_models22 = __toESM(require_dist3());
var replaceNameSchema2 = import_zod19.z.object({
  op: import_zod19.z.literal("replace" /* REPLACE */),
  path: import_zod19.z.literal("/name" /* NAME */),
  value: import_zod19.z.string().min(1, "Name is required")
});
var replaceContentSchema = import_zod19.z.object({
  op: import_zod19.z.literal("replace" /* REPLACE */),
  path: import_zod19.z.literal("/content" /* CONTENT */),
  value: import_zod19.z.string().min(1, "Content is required")
});
var replaceFolderIdSchema = import_zod19.z.object({
  op: import_zod19.z.literal("replace" /* REPLACE */),
  path: import_zod19.z.literal("/folderId" /* FOLDER_ID */),
  value: import_zod19.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid Folder ID format").nullable()
});
var replaceTagsSchema3 = import_zod19.z.object({
  op: import_zod19.z.literal("replace" /* REPLACE */),
  path: import_zod19.z.literal("/tags" /* TAGS */),
  value: import_zod19.z.array(import_zod19.z.string())
});
var replaceSharedWithSchema = import_zod19.z.object({
  op: import_zod19.z.literal("replace" /* REPLACE */),
  path: import_zod19.z.literal("/sharedWith" /* SHARED_WITH */),
  value: import_zod19.z.array(
    import_zod19.z.object({
      userId: import_zod19.z.string().regex(/^[a-fA-F0-9]{32}$/, "Invalid user ID format"),
      sharedAt: import_zod19.z.string().refine((val) => (0, import_dayjs5.default)(val).isValid(), "Invalid date format").transform((val) => import_dayjs5.default.utc(val).toDate()).optional()
    })
  )
});
var addLinksSchema3 = import_zod19.z.object({
  op: import_zod19.z.literal("add" /* ADD */),
  path: import_zod19.z.literal("/links" /* LINKS */),
  value: import_database_models22.LinkObject
});
var addAttachmentsSchema3 = import_zod19.z.object({
  op: import_zod19.z.literal("add" /* ADD */),
  path: import_zod19.z.literal("/attachments" /* ATTACHMENTS */),
  value: import_database_models22.AttachmentObject
});
var removeLinksSchema3 = import_zod19.z.object({
  op: import_zod19.z.literal("remove" /* REMOVE */),
  path: import_zod19.z.literal("/links" /* LINKS */),
  value: import_zod19.z.string()
  // ID of the link to remove
});
var removeAttachmentsSchema3 = import_zod19.z.object({
  op: import_zod19.z.literal("remove" /* REMOVE */),
  path: import_zod19.z.literal("/attachments" /* ATTACHMENTS */),
  value: import_zod19.z.string()
  // ID of the attachment to remove
});
var PatchOperationSchema4 = import_zod19.z.union([
  replaceNameSchema2,
  replaceContentSchema,
  replaceFolderIdSchema,
  replaceTagsSchema3,
  replaceSharedWithSchema,
  addLinksSchema3,
  addAttachmentsSchema3,
  removeLinksSchema3,
  removeAttachmentsSchema3
]);
var UpdatePageSchema = import_zod19.z.object({
  operations: import_zod19.z.array(PatchOperationSchema4).nonempty().refine(
    (operations) => {
      const pathSet = /* @__PURE__ */ new Set();
      return operations.every(
        (op) => !pathSet.has(op.path) && pathSet.add(op.path)
      );
    },
    { message: "Duplicate paths are not allowed in operations" }
  )
});

// apps/story-api/src/api/v1/folders/router/FolderRouter.ts
var import_auth7 = __toESM(require_dist4());
var routerFolders = import_express4.default.Router();
var folderRepository = new FolderRepository();
var pageRepository = new PageRepository();
var folderService = new FolderService(
  folderRepository,
  pageRepository,
  config.apiFoldersHierarchyLevel
);
var folderController = new FolderController(folderService);
routerFolders.use(authMiddleware);
routerFolders.use(connectToMongo);
routerFolders.use((0, import_auth7.attachDatabaseUser)());
routerFolders.get(
  "/",
  (0, import_auth7.requireAbility)("read", "Folder"),
  validateRequest({ query: GetFoldersSchema }),
  folderController.getFolders
);
routerFolders.post(
  "/",
  (0, import_auth7.requireAbility)("create", "Folder"),
  validateRequest({ body: CreateFolderSchema }),
  folderController.createFolder
);
routerFolders.patch(
  "/:id",
  validateRequest({ params: GetFolderSchema, body: UpdateFolderSchema }),
  (0, import_auth7.requireAbilityOn)(
    "update",
    "Folder",
    (req) => folderRepository.findAuthorizationFields(req.params.id)
  ),
  folderController.updateFolder
);
routerFolders.post(
  "/:id/archive",
  validateRequest({ params: GetFolderSchema }),
  (0, import_auth7.requireAbilityOn)(
    "update",
    "Folder",
    (req) => folderRepository.findAuthorizationFields(req.params.id)
  ),
  folderController.archiveFolder
);
routerFolders.post(
  "/:id/restore",
  validateRequest({ params: GetFolderSchema, body: RestoreFolderSchema }),
  (0, import_auth7.requireAbilityOn)(
    "update",
    "Folder",
    (req) => folderRepository.findAuthorizationFields(req.params.id)
  ),
  folderController.restoreFolder
);
routerFolders.get(
  "/:id/audit-history",
  validateRequest({ params: GetFolderSchema }),
  folderController.getAuditHistory
);
routerFolders.get(
  "/:id/version/:versionId",
  folderController.getDocumentAtVersion
);
routerFolders.post("/:id/revert/:versionId", folderController.revertToVersion);
var FolderRouter_default = routerFolders;

// apps/story-api/src/api/v1/pages/router/PageRouter.ts
var import_express5 = __toESM(require("express"));

// apps/story-api/src/api/v1/pages/controllers/PageController.ts
var import_http_errors14 = __toESM(require_dist());
var import_auth8 = __toESM(require_dist4());
var import_audit12 = __toESM(require_dist5());
var PageController = class extends import_audit12.AuditableController {
  constructor(pageService2) {
    super(pageService2);
  }
  createPage = async (req, res, next) => {
    try {
      const userId = (0, import_auth8.getUserIdFromToken)(req);
      const pageData = req.locals.body;
      const page = await this.service.createPage(pageData, userId);
      res.status(import_http_errors14.HttpStatusCode.CREATED).send({ success: true, data: page });
    } catch (error) {
      next(error);
    }
  };
  getSharedPages = async (req, res, next) => {
    try {
      const userId = (0, import_auth8.getUserIdFromToken)(req);
      const pages = await this.service.getPagesBySharedUser(userId);
      res.status(import_http_errors14.HttpStatusCode.OK).send({ success: true, data: pages });
    } catch (error) {
      next(error);
    }
  };
  getPageById = async (req, res, next) => {
    try {
      const userId = (0, import_auth8.getUserIdFromToken)(req);
      const params = req.locals.params;
      const { id } = params;
      const page = await this.service.getPageById(id, userId);
      res.status(import_http_errors14.HttpStatusCode.OK).send({ success: true, data: page });
    } catch (error) {
      next(error);
    }
  };
  updatePage = async (req, res, next) => {
    try {
      const userId = (0, import_auth8.getUserIdFromToken)(req);
      const params = req.locals.params;
      const body = req.locals.body;
      const { id } = params;
      const { operations } = body;
      const page = await this.service.updatePage(
        id,
        operations,
        userId
      );
      res.status(import_http_errors14.HttpStatusCode.OK).send({ success: true, data: page });
    } catch (error) {
      next(error);
    }
  };
  archivePage = async (req, res, next) => {
    try {
      const userId = (0, import_auth8.getUserIdFromToken)(req);
      const params = req.locals.params;
      const { id } = params;
      await this.service.archivePage(id, userId);
      res.status(import_http_errors14.HttpStatusCode.NO_CONTENT).send();
    } catch (error) {
      next(error);
    }
  };
  clonePage = async (req, res, next) => {
    try {
      const userId = (0, import_auth8.getUserIdFromToken)(req);
      const params = req.locals.params;
      const body = req.locals.body;
      const { id } = params;
      const newFolderId = body?.newFolderId;
      const clonedPage = await this.service.clonePage(id, userId, newFolderId);
      res.status(import_http_errors14.HttpStatusCode.CREATED).send({
        success: true,
        data: clonedPage
      });
    } catch (error) {
      next(error);
    }
  };
  restorePage = async (req, res, next) => {
    try {
      const userId = (0, import_auth8.getUserIdFromToken)(req);
      const params = req.locals.params;
      const body = req.locals.body;
      const { id } = params;
      const newFolderId = body?.newFolderId;
      await this.service.restorePage(id, userId, newFolderId);
      res.status(import_http_errors14.HttpStatusCode.NO_CONTENT).send();
    } catch (error) {
      next(error);
    }
  };
};

// apps/story-api/src/core/v1/pages/services/PageService.ts
var import_mongoose6 = __toESM(require("mongoose"));
var import_database_models23 = __toESM(require_dist3());
var import_http_errors15 = __toESM(require_dist());
var import_audit13 = __toESM(require_dist5());
var PageService = class extends import_audit13.AuditableService {
  folderRepository;
  constructor(pageRepository3, folderRepository3) {
    super(pageRepository3);
    this.folderRepository = folderRepository3;
  }
  async createPage(pageData, userId) {
    try {
      const {
        folderId,
        name,
        content,
        links,
        attachments,
        tags,
        initializeNotebook
      } = pageData;
      if (initializeNotebook && !folderId) {
        const existingPages = await this.repository.findPagesByOwnerAndParent(
          userId,
          null
        );
        if (existingPages.length === 0) {
          const userFolders = await this.folderRepository.findFoldersByOwnerAndParent(
            userId,
            null,
            false
          );
          const hasAnyFolder = userFolders.length > 0;
          if (!hasAnyFolder) {
            const session = await import_mongoose6.default.startSession();
            try {
              const createdPage = await session.withTransaction(async () => {
                const folderName = await getSuffixedName(
                  (userId2, parentId) => this.folderRepository.findFoldersByOwnerAndParent(
                    userId2,
                    parentId
                  ),
                  userId,
                  null,
                  "My Folder"
                );
                const folderData = {
                  owner: userId,
                  name: folderName,
                  type: import_database_models23.FOLDER_TYPE.FOLDER,
                  parentId: null,
                  originalParentId: null,
                  archived: false,
                  archivedAt: null,
                  depthLevel: 1
                };
                const folder = await this.folderRepository.create(
                  folderData,
                  userId,
                  session
                );
                const notebookName = await getSuffixedName(
                  (userId2, parentId) => this.folderRepository.findFoldersByOwnerAndParent(
                    userId2,
                    parentId
                  ),
                  userId,
                  folder._id?.toString() ?? "",
                  "My Notebook"
                );
                const notebookData = {
                  owner: userId,
                  name: notebookName,
                  type: import_database_models23.FOLDER_TYPE.NOTEBOOK,
                  parentId: folder._id?.toString() ?? "",
                  originalParentId: folder._id?.toString() ?? "",
                  archived: false,
                  archivedAt: null,
                  depthLevel: 2
                };
                const notebook = await this.folderRepository.create(
                  notebookData,
                  userId,
                  session
                );
                const newName2 = await getSuffixedName(
                  (userId2, folderId2) => this.repository.findPagesByOwnerAndParent(userId2, folderId2),
                  userId,
                  notebook._id?.toString() ?? "",
                  name
                );
                const newPage2 = {
                  owner: userId,
                  name: newName2,
                  content,
                  links,
                  attachments,
                  tags,
                  folderId: notebook._id?.toString() ?? "",
                  archived: false,
                  archivedAt: null,
                  originalFolderId: notebook._id?.toString() ?? ""
                };
                return await this.repository.create(newPage2, userId, session);
              });
              return createdPage;
            } catch (error) {
              await session.abortTransaction();
              throw error;
            } finally {
              await session.endSession();
            }
          }
        }
      }
      if (folderId) {
        await validateParentBase(
          (id) => this.folderRepository.findFolderById(id),
          validatePageParentType,
          folderId,
          userId,
          "folder"
        );
      }
      const newName = await getSuffixedName(
        (userId2, folderId2) => this.repository.findPagesByOwnerAndParent(userId2, folderId2),
        userId,
        folderId,
        name
      );
      const newPage = {
        owner: userId,
        name: newName,
        content,
        links,
        attachments,
        tags,
        folderId: folderId ?? null,
        archived: false,
        archivedAt: null,
        originalFolderId: folderId ?? null
      };
      return await this.repository.create(newPage, userId);
    } catch (error) {
      handleServiceError(error, "Error creating a page");
    }
  }
  async getPagesBySharedUser(userId) {
    try {
      const pages = await this.repository.findPagesSharedWithUser(userId);
      return pages.map((page) => ({
        id: page._id?.toString() ?? "",
        name: page.name,
        owner: page.owner.toString(),
        sharedAt: page.sharedWith.find((sw) => sw.userId.toString() === userId)?.sharedAt
      }));
    } catch (error) {
      handleServiceError(
        error,
        `Error retrieving pages shared with user: ${userId}`
      );
    }
  }
  async getPageById(id, userId) {
    try {
      const pageResponse = await this.repository.findPageById(id);
      const { page } = await validatePageOwnership(pageResponse, userId);
      return page;
    } catch (error) {
      handleServiceError(error, `Error retrieving page with id: ${id}`);
    }
  }
  async updatePage(id, operations, userId) {
    try {
      const pageResponse = await this.repository.findPageById(id);
      const { page, isOwner } = await validatePageOwnership(
        pageResponse,
        userId
      );
      if (!isOwner && page.archived) {
        throw new import_http_errors15.ForbiddenError("Cannot update archived page");
      }
      const updates = getPageUpdates(operations, isOwner);
      const processedUpdates = {};
      for (const [key, value] of Object.entries(updates)) {
        if ((key === "links" || key === "attachments") && Array.isArray(page[key])) {
          const currentArray = page[key] || [];
          const opForKey = operations.find((op) => op.path === `/${key}`);
          if (opForKey?.op === "add") {
            if (key === "links") {
              processedUpdates.links = [
                ...currentArray,
                value
              ];
            } else if (key === "attachments") {
              processedUpdates.attachments = [
                ...currentArray,
                value
              ];
            }
          } else if (opForKey?.op === "remove") {
            const filtered = currentArray.filter(
              (item) => item._id?.toString() !== value && item.id !== value
            );
            if (key === "links") {
              processedUpdates.links = filtered;
            } else if (key === "attachments") {
              processedUpdates.attachments = filtered;
            }
          }
        } else {
          Object.assign(processedUpdates, { [key]: value });
        }
      }
      const validatedUpdates = await validatePageUpdates(
        processedUpdates,
        page,
        userId,
        this.folderRepository,
        this.repository
      );
      validatedUpdates.modifiedAt = /* @__PURE__ */ new Date();
      return await this.repository.update(id, validatedUpdates, userId);
    } catch (error) {
      handleServiceError(error, `Error updating page with id: ${id}`);
    }
  }
  async archivePage(id, userId) {
    try {
      const pageResponse = await this.repository.findPageById(id);
      const { page, isOwner } = await validatePageOwnership(
        pageResponse,
        userId
      );
      if (!isOwner) {
        throw new import_http_errors15.ForbiddenError("Only the page owner can archive this page");
      }
      if (page.archived) {
        return;
      }
      const updateData = {
        archived: true,
        archivedAt: /* @__PURE__ */ new Date()
      };
      await this.repository.update(id, updateData, userId);
    } catch (error) {
      handleServiceError(error, `Error archiving page with id: ${id}`);
    }
  }
  async clonePage(id, userId, newFolderId) {
    try {
      const pageResponse = await this.repository.findPageById(id);
      const { page: originalPage, isOwner } = await validatePageOwnership(
        pageResponse,
        userId
      );
      if (originalPage.archived) {
        throw new import_http_errors15.UnprocessableEntityError("Cannot clone archived page");
      }
      const targetFolderId = await resolveTargetFolder(
        isOwner,
        originalPage.folderId,
        validatePageParentType,
        userId,
        this.folderRepository,
        newFolderId
      );
      const newName = await getSuffixedName(
        (userId2, folderId) => this.repository.findPagesByOwnerAndParent(userId2, folderId),
        userId,
        targetFolderId,
        originalPage.name
      );
      const now = /* @__PURE__ */ new Date();
      const clonedPage = {
        ...originalPage.toObject(),
        _id: void 0,
        owner: userId,
        name: newName,
        folderId: targetFolderId,
        sharedWith: [],
        archived: false,
        archivedAt: null,
        originalFolderId: targetFolderId,
        createdAt: now,
        modifiedAt: now
      };
      return this.repository.create(clonedPage, userId);
    } catch (error) {
      handleServiceError(error, `Error cloning page with id: ${id}`);
    }
  }
  async restorePage(id, userId, newFolderId) {
    try {
      const pageResponse = await this.repository.findPageById(id);
      const { page, isOwner } = await validatePageOwnership(
        pageResponse,
        userId
      );
      if (!isOwner) {
        throw new import_http_errors15.ForbiddenError("Only the page owner can restore this page");
      }
      if (!page.archived) {
        return;
      }
      const targetFolderId = await resolveRestoreLocation(
        page.originalFolderId,
        validatePageParentType,
        userId,
        this.folderRepository,
        newFolderId
      );
      const newName = await getSuffixedName(
        (userId2, folderId) => this.repository.findPagesByOwnerAndParent(userId2, folderId),
        userId,
        targetFolderId,
        page.name
      );
      const updates = {
        archived: false,
        archivedAt: null,
        name: newName,
        folderId: targetFolderId,
        originalFolderId: targetFolderId
      };
      await this.repository.update(id, updates, userId);
    } catch (error) {
      handleServiceError(error, `Error restoring page with id: ${id}`);
    }
  }
};

// apps/story-api/src/api/v1/pages/router/PageRouter.ts
var import_auth9 = __toESM(require_dist4());
var routerPages = import_express5.default.Router();
var pageRepository2 = new PageRepository();
var folderRepository2 = new FolderRepository();
var pageService = new PageService(pageRepository2, folderRepository2);
var pageController = new PageController(pageService);
routerPages.use(authMiddleware);
routerPages.use(connectToMongo);
routerPages.use((0, import_auth9.attachDatabaseUser)());
routerPages.post(
  "/",
  (0, import_auth9.requireAbility)("create", "Page"),
  validateRequest({ body: CreatePageSchema }),
  pageController.createPage
);
routerPages.get("/shared-with-me", pageController.getSharedPages);
routerPages.get(
  "/:id",
  validateRequest({ params: GetPageSchema }),
  (0, import_auth9.requireAbilityOn)(
    "read",
    "Page",
    (req) => pageRepository2.findAuthorizationFields(req.params.id)
  ),
  pageController.getPageById
);
routerPages.patch(
  "/:id",
  validateRequest({ params: GetPageSchema, body: UpdatePageSchema }),
  (0, import_auth9.requireAbilityOn)(
    "update",
    "Page",
    (req) => pageRepository2.findAuthorizationFields(req.params.id)
  ),
  pageController.updatePage
);
routerPages.post(
  "/:id/archive",
  validateRequest({ params: GetPageSchema }),
  (0, import_auth9.requireAbilityOn)(
    "update",
    "Page",
    (req) => pageRepository2.findAuthorizationFields(req.params.id)
  ),
  pageController.archivePage
);
routerPages.post(
  "/:id/restore",
  validateRequest({ params: GetPageSchema, body: PageTargetFolderBaseSchema }),
  (0, import_auth9.requireAbilityOn)(
    "update",
    "Page",
    (req) => pageRepository2.findAuthorizationFields(req.params.id)
  ),
  pageController.restorePage
);
routerPages.post(
  "/:id/clone",
  validateRequest({ params: GetPageSchema, body: PageTargetFolderBaseSchema }),
  (0, import_auth9.requireAbilityOn)(
    "read",
    "Page",
    (req) => pageRepository2.findAuthorizationFields(req.params.id)
  ),
  pageController.clonePage
);
routerPages.get(
  "/:id/audit-history",
  validateRequest({ params: GetPageSchema }),
  pageController.getAuditHistory
);
routerPages.get("/:id/version/:versionId", pageController.getDocumentAtVersion);
routerPages.post("/:id/revert/:versionId", pageController.revertToVersion);
var PageRouter_default = routerPages;

// apps/story-api/src/api/v1/framelight/router/FramelightRouter.ts
var import_express6 = __toESM(require("express"));

// apps/story-api/src/core/v1/framelight/dtos/SetUploadFolderDto.ts
var import_zod20 = require("zod");

// apps/story-api/src/core/v1/framelight/utils/FramelightUtils.ts
var UPLOAD_FILE_TYPES = /* @__PURE__ */ ((UPLOAD_FILE_TYPES2) => {
  UPLOAD_FILE_TYPES2["Attachment"] = "attachment";
  UPLOAD_FILE_TYPES2["Video"] = "video";
  return UPLOAD_FILE_TYPES2;
})(UPLOAD_FILE_TYPES || {});
var UPLOAD_FILE_CONTENT_TYPES = /* @__PURE__ */ ((UPLOAD_FILE_CONTENT_TYPES2) => {
  UPLOAD_FILE_CONTENT_TYPES2["Page"] = "page";
  UPLOAD_FILE_CONTENT_TYPES2["Pitch"] = "pitch";
  UPLOAD_FILE_CONTENT_TYPES2["Story"] = "story";
  return UPLOAD_FILE_CONTENT_TYPES2;
})(UPLOAD_FILE_CONTENT_TYPES || {});
var DEFAULT_FOLDER_ID = "01JX2CEQW1N50S29FREGVC55QPF";
async function determineFolderId(uploadFolderData, userId) {
  return DEFAULT_FOLDER_ID;
}

// apps/story-api/src/core/v1/framelight/dtos/SetUploadFolderDto.ts
var SetUploadFolderSchema = import_zod20.z.object({
  fileType: import_zod20.z.enum(Object.values(UPLOAD_FILE_TYPES)),
  fileContextResourceType: import_zod20.z.enum(Object.values(UPLOAD_FILE_CONTENT_TYPES)).optional(),
  fileContextResourceId: import_zod20.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid ID format").optional()
});

// apps/story-api/src/api/v1/framelight/controllers/FramelightController.ts
var import_http_errors16 = __toESM(require_dist());
var import_auth10 = __toESM(require_dist4());
var FramelightController = class {
  framelightService;
  constructor(framelightService2) {
    this.framelightService = framelightService2;
  }
  setUploadFolder = async (req, res, next) => {
    try {
      const userId = (0, import_auth10.getUserIdFromToken)(req);
      const uploadFolderData = req.locals.body;
      const folderId = await this.framelightService.setUploadFolder(
        uploadFolderData,
        userId
      );
      res.status(import_http_errors16.HttpStatusCode.OK).send({ success: true, data: folderId });
    } catch (error) {
      next(error);
    }
  };
};

// apps/story-api/src/core/v1/framelight/services/FramelightService.ts
var import_http_errors17 = __toESM(require_dist());
var FrameLightService = class {
  constructor(framelightRepository2) {
    this.framelightRepository = framelightRepository2;
  }
  async setUploadFolder(data, userId) {
    try {
      const folderId = await determineFolderId(data, userId);
      const folderExists = await this.framelightRepository.verifyFolderExists(
        folderId
      );
      if (!folderExists) {
        throw new import_http_errors17.BadRequestError(
          "Target folder does not exist in Framelight X"
        );
      }
      return folderId;
    } catch (error) {
      handleServiceError(error, "Error setting upload folder");
    }
  }
};

// apps/story-api/src/core/v1/framelight/repositories/FramelightRepository.ts
var import_ampp = __toESM(require_dist12());
var FramelightRepository = class {
  constructor(amppService) {
    this.amppService = amppService;
  }
  async verifyFolderExists(folderId) {
    try {
      return await this.amppService.verifyFolderExists(folderId);
    } catch (error) {
      if (error instanceof import_ampp.AMPPResponseError) {
        if (error.response?.status === 404) {
          return false;
        }
        throw new Error(
          `Framelight API error: ${error.response?.status} - ${error.response?.statusText}`
        );
      }
      throw error;
    }
  }
};

// apps/story-api/src/api/v1/framelight/router/FramelightRouter.ts
var import_ampp2 = __toESM(require_dist12());
var import_auth11 = __toESM(require_dist4());
var routerFramelight = import_express6.default.Router();
var framelightRepository = new FramelightRepository(import_ampp2.amppAssetService);
var framelightService = new FrameLightService(framelightRepository);
var framelightController = new FramelightController(framelightService);
routerFramelight.use(authMiddleware);
routerFramelight.use(connectToMongo);
routerFramelight.use((0, import_auth11.attachDatabaseUser)());
routerFramelight.post(
  "/set-upload-folder",
  (0, import_auth11.requireAbility)("configure", "FramelightSettings"),
  validateRequest({ body: SetUploadFolderSchema }),
  framelightController.setUploadFolder
);
var FramelightRouter_default = routerFramelight;

// apps/story-api/src/api/v1/distributionBundles/routers/DistributionBundlesRouter.ts
var import_express7 = __toESM(require("express"));

// apps/story-api/src/core/v1/distributionBundles/dtos/CreateDistributionBundleDto.ts
var import_zod22 = require("zod");
var import_dayjs6 = __toESM(require("dayjs"));
var import_database_models25 = __toESM(require_dist3());

// apps/story-api/src/core/v1/distributionBundles/dtos/PlatformMetadataDto.ts
var import_zod21 = require("zod");
var import_database_models24 = __toESM(require_dist3());
var MediaAssetObjectSchema = import_zod21.z.object({
  assetId: import_zod21.z.string(),
  clipId: import_zod21.z.string(),
  type: import_zod21.z.enum(Object.values(import_database_models24.MEDIA_ASSET_TYPE))
});
var FacebookPlatformMetadataSchema = import_zod21.z.object({
  platform: import_zod21.z.literal(import_database_models24.PLATFORM_TYPE.FACEBOOK),
  video: MediaAssetObjectSchema.optional(),
  thumbnail: MediaAssetObjectSchema.optional(),
  description: import_zod21.z.string().min(1, "Description is required").optional(),
  category: import_zod21.z.string().min(1, "Category is required").optional(),
  hashtags: import_zod21.z.array(import_zod21.z.string().min(1, "Hashtag is required")).optional()
});
var YouTubePlatformMetadataSchema = import_zod21.z.object({
  platform: import_zod21.z.literal(import_database_models24.PLATFORM_TYPE.YOUTUBE),
  video: MediaAssetObjectSchema.optional(),
  thumbnail: MediaAssetObjectSchema.optional(),
  description: import_zod21.z.string().min(1, "Description is required").optional(),
  categoryId: import_zod21.z.string().min(1, "Category ID is required").optional(),
  hashtags: import_zod21.z.array(import_zod21.z.string().min(1, "Hashtag is required")).optional()
});

// apps/story-api/src/core/v1/distributionBundles/dtos/CreateDistributionBundleDto.ts
var AssigneeObject = import_zod22.z.object({
  userId: import_zod22.z.string().regex(/^[a-fA-F0-9]{32}$/, "Invalid user ID format"),
  assigneeType: import_zod22.z.enum(Object.values(import_database_models25.ASSIGNEE_TYPE))
});
var CreateDistributionBundleSchema = import_zod22.z.object({
  title: import_zod22.z.string().min(1, "Title is required"),
  storyId: import_zod22.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid Story ID format"),
  destinationId: import_zod22.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid Destination ID format"),
  owner: import_zod22.z.string().regex(/^[a-fA-F0-9]{32}$/, "Invalid user ID format").optional(),
  approver: import_zod22.z.string().regex(/^[a-fA-F0-9]{32}$/, "Invalid user ID format").optional(),
  assignees: import_zod22.z.array(AssigneeObject).optional(),
  platformMetadata: import_zod22.z.discriminatedUnion("platform", [
    FacebookPlatformMetadataSchema,
    YouTubePlatformMetadataSchema
  ]).optional(),
  deadline: import_zod22.z.string().refine((val) => (0, import_dayjs6.default)(val).isValid(), "Invalid date format").transform((val) => import_dayjs6.default.utc(val).toDate()).optional(),
  scheduledAt: import_zod22.z.string().refine((val) => (0, import_dayjs6.default)(val).isValid(), "Invalid date format").transform((val) => import_dayjs6.default.utc(val).toDate()).optional()
});

// apps/story-api/src/api/v1/distributionBundles/controllers/DistributionBundlesController.ts
var import_http_errors18 = __toESM(require_dist());
var import_audit14 = __toESM(require_dist5());
var DistributionBundlesController = class extends import_audit14.AuditableController {
  constructor(distributionBundlesService2) {
    super(distributionBundlesService2);
  }
  createDistributionBundle = async (req, res, next) => {
    try {
      const userId = req.token?.sub || req.token?.client_id;
      if (!userId) {
        throw new Error("User ID not found in token");
      }
      const distributionBundleData = req.locals.body;
      const distributionBundle = await this.service.createDistributionBundle(
        distributionBundleData,
        userId
      );
      res.status(import_http_errors18.HttpStatusCode.CREATED).send({ success: true, data: distributionBundle });
    } catch (error) {
      next(error);
    }
  };
  getDistributionBundleById = async (req, res, next) => {
    try {
      const { id } = req.params;
      const distributionBundle = await this.service.getDistributionBundleById(
        id
      );
      res.status(import_http_errors18.HttpStatusCode.OK).send({
        success: true,
        data: distributionBundle
      });
    } catch (error) {
      next(error);
    }
  };
  patchDistributionBundle = async (req, res, next) => {
    try {
      const userId = req.token?.sub || req.token?.client_id;
      if (!userId) {
        throw new Error("User ID not found in token");
      }
      const { id } = req.params;
      const { operations } = req.locals.body;
      const distributionBundle = await this.service.patchDistributionBundle(
        id,
        operations,
        userId
      );
      res.status(import_http_errors18.HttpStatusCode.OK).send({
        success: true,
        data: distributionBundle
      });
    } catch (error) {
      next(error);
    }
  };
  getDistributionBundlesByStoryId = async (req, res, next) => {
    try {
      const { storyId } = req.query;
      const distributionBundles = await this.service.getDistributionBundlesByStoryId(storyId);
      res.status(import_http_errors18.HttpStatusCode.OK).send({
        success: true,
        data: distributionBundles
      });
    } catch (error) {
      next(error);
    }
  };
  publishDistributionBundle = async (req, res, next) => {
    try {
      const userId = req.token?.sub || req.token?.client_id;
      const { id } = req.params;
      if (!userId) {
        throw new Error("User ID not found in token");
      }
      const distributionBundle = await this.service.publishDistributionBundle(
        id,
        userId
      );
      res.status(import_http_errors18.HttpStatusCode.OK).send({
        success: true,
        data: distributionBundle
      });
    } catch (error) {
      next(error);
    }
  };
  validateDistributionBundle = async (req, res, next) => {
    try {
      const { id } = req.params;
      const distributionBundle = await this.service.validateDistributionBundle(
        id
      );
      res.status(import_http_errors18.HttpStatusCode.OK).send({
        success: true,
        data: distributionBundle
      });
    } catch (error) {
      next(error);
    }
  };
  getVideoStatus = async (req, res, next) => {
    try {
      const { id } = req.params;
      const videoStatus = await this.service.getVideoStatus(id);
      res.status(import_http_errors18.HttpStatusCode.OK).send({
        success: true,
        data: videoStatus
      });
    } catch (error) {
      next(error);
    }
  };
};

// apps/story-api/src/api/v1/distributionBundles/routers/DistributionBundlesRouter.ts
var import_ampp4 = __toESM(require_dist12());

// apps/story-api/src/core/v1/distributionBundles/services/DistributionBundlesService.ts
var import_database_models30 = __toESM(require_dist3());
var import_http_errors20 = __toESM(require_dist());
var import_database_models31 = __toESM(require_dist3());

// apps/story-api/src/core/v1/distributionBundles/utils/AmppAssetAdapter.ts
var DEFAULT_ASPECT_RATIO = "16:9";
var CHANNEL_LAYOUTS = {
  1: "mono",
  2: "stereo",
  6: "5.1",
  8: "7.1"
};
async function adaptToAsset(amppResponse) {
  if (!amppResponse.hits || amppResponse.hits.length === 0) {
    return null;
  }
  const hit = amppResponse.hits[0];
  const doc = hit.doc;
  const version = doc.version;
  const fileSize = 0;
  const assetType = detectAssetType(doc["type:type"], version["mimeType:text"]);
  const asset = {
    id: doc["asset:id"],
    name: doc["name:text"],
    key: doc["asset:id"],
    // Using asset ID as key
    size: fileSize,
    extension: extractExtensionFromMimeType(version["mimeType:text"]),
    clipId: version["clip:id"],
    video: buildVideoMetadata(version, assetType),
    audio: buildAudioMetadata(version),
    container: detectContainer(version["mimeType:text"])
  };
  return asset;
}
function buildVideoMetadata(version, assetType) {
  if (assetType !== "video" && !version["numVideoTracks:int"]) {
    return void 0;
  }
  return {
    width: version["width:int"] || 0,
    height: version["height:int"] || 0,
    codec: mapVideoCodec(version["videoCompression:enum"]),
    frameRate: parseFrameRate(version["frameRate:frameRate"]),
    aspectRatio: parseAspectRatio(version["pictureAspect:rational"]),
    duration: parseDuration(version)
  };
}
function buildAudioMetadata(version) {
  if (!version["numAudioTracks:int"]) {
    return void 0;
  }
  return {
    codec: mapAudioCodec(version["audioFormat:enum"]),
    sampleRate: version["sampleRate:int"] || 0,
    channels: version["numAudioTracks:int"] || 0,
    channelLayout: getChannelLayout(version["numAudioTracks:int"])
  };
}
function extractExtensionFromMimeType(mimeType) {
  if (!mimeType)
    return "unknown";
  const mimeToExtension = {
    "video/mp4": "mp4",
    "video/quicktime": "mov",
    "video/x-msvideo": "avi",
    "video/webm": "webm",
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/gif": "gif",
    "text/plain": "txt",
    "text/vtt": "vtt",
    "application/x-subrip": "srt",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx"
  };
  return mimeToExtension[mimeType] || "unknown";
}
function detectAssetType(assetTypeField, mimeType) {
  if (assetTypeField) {
    if (assetTypeField === "video")
      return "video";
    if (assetTypeField === "image")
      return "image";
    if (assetTypeField === "subtitles")
      return "subtitle";
    if (assetTypeField === "audio")
      return "other";
  }
  if (mimeType) {
    if (mimeType.startsWith("video/"))
      return "video";
    if (mimeType.startsWith("image/"))
      return "image";
    if (mimeType.startsWith("audio/"))
      return "other";
    if (mimeType.includes("vtt") || mimeType.includes("subrip"))
      return "subtitle";
  }
  return "other";
}
function detectContainer(mimeType) {
  if (!mimeType)
    return "unknown";
  const mimeToContainer = {
    "video/mp4": "mp4",
    "video/quicktime": "mov",
    "video/x-msvideo": "avi",
    "video/webm": "webm",
    "image/jpeg": "jpeg",
    "image/png": "png",
    "image/gif": "gif"
  };
  return mimeToContainer[mimeType] || mimeType.split("/")[1] || "unknown";
}
function parseFrameRate(frameRate) {
  if (!frameRate || frameRate.length < 2)
    return 0;
  const [numerator, denominator] = frameRate;
  if (!denominator || denominator === 0)
    return 0;
  return numerator / denominator;
}
function parseAspectRatio(aspectRatio) {
  if (!aspectRatio)
    return DEFAULT_ASPECT_RATIO;
  return aspectRatio.join(":");
}
function parseDuration(version) {
  if (version["duration:frames"] && version["frameRate:frameRate"]) {
    const frameRate = parseFrameRate(version["frameRate:frameRate"]);
    if (frameRate > 0) {
      return version["duration:frames"] / frameRate;
    }
  }
  return 0;
}
function getChannelLayout(numChannels) {
  if (!numChannels)
    return "mono";
  return CHANNEL_LAYOUTS[numChannels] || `${numChannels}ch`;
}
function mapVideoCodec(codec) {
  if (!codec)
    return "unknown";
  const codecMap = {
    h264: "h264",
    avc: "h264",
    mpeg4h264: "h264",
    hevc: "h265",
    prores: "prores",
    prores122: "prores",
    prores147: "prores",
    prores245: "prores",
    prores293: "prores",
    proreshq184: "prores",
    proreshq220: "prores",
    proreshq367: "prores",
    proreshq440: "prores",
    dnxhd: "dnxhd",
    dnxhd115: "dnxhd",
    dnxhd120: "dnxhd",
    dnxhd145: "dnxhd",
    dnxhd175: "dnxhd",
    dnxhd185: "dnxhd",
    dnxhd220: "dnxhd",
    dnxhd240: "dnxhd",
    dnxhd290: "dnxhd",
    dnxhd365: "dnxhd",
    dnxhd440: "dnxhd",
    dnxhd75: "dnxhd",
    dnxhd90: "dnxhd",
    jpeg: "mjpeg",
    jpeg2k: "jpeg2000",
    mpeg2: "mpeg2",
    mpeg4: "mpeg4"
  };
  return codecMap[codec.toLowerCase()] || codec;
}
function mapAudioCodec(codec) {
  if (!codec)
    return "unknown";
  const codecMap = {
    aac: "aac",
    ac3: "ac3",
    pcm: "pcm",
    dolby: "dolby",
    dolbye: "dolby-e"
  };
  return codecMap[codec.toLowerCase()] || codec;
}

// apps/story-api/src/core/v1/distributionBundles/utils/PackageValidators.ts
var PackageValidators = class {
  strLength(data) {
    const isValid = {
      fails: false,
      message: "",
      label: data.requirementDetail.label,
      validationType: "range",
      value: {
        min: data.requirementDetail.min || "0",
        max: data.requirementDetail.max || "999999"
      },
      actualValue: data.value?.length?.toString() || "0"
    };
    const max = isNaN(Number(data.requirementDetail.max)) ? null : Number(data.requirementDetail.max);
    const min = isNaN(Number(data.requirementDetail.min)) ? null : Number(data.requirementDetail.min);
    if (max && data.value && data.value.length > max) {
      isValid.fails = true;
      isValid.message = `Text length exceeds maximum of ${max} characters`;
    }
    if (min && (!data.value || data.value.length < min)) {
      isValid.fails = true;
      isValid.message = `Text length is below minimum of ${min} characters`;
    }
    return isValid;
  }
  videoDuration(data) {
    const isValid = {
      fails: false,
      message: "",
      label: data.requirementDetail.label,
      validationType: "range",
      value: {
        min: data.requirementDetail.min || "0",
        max: data.requirementDetail.max || "999999"
      },
      actualValue: data.value.video?.duration?.toString() || "0"
    };
    const max = isNaN(Number(data.requirementDetail.max)) ? null : Number(data.requirementDetail.max);
    const min = isNaN(Number(data.requirementDetail.min)) ? null : Number(data.requirementDetail.min);
    const duration = data.value.video?.duration || 0;
    if (max && duration > max) {
      isValid.fails = true;
      isValid.message = `Video duration exceeds maximum of ${max} seconds`;
    }
    if (min && duration < min) {
      isValid.fails = true;
      isValid.message = `Video duration is below minimum of ${min} seconds`;
    }
    return isValid;
  }
  fileSize(data) {
    const isValid = {
      fails: false,
      message: "",
      label: data.requirementDetail.label,
      validationType: "range",
      value: {
        min: data.requirementDetail.min || "0",
        max: data.requirementDetail.max || "999999999999"
      },
      actualValue: data.value.size.toString()
    };
    const max = isNaN(Number(data.requirementDetail.max)) ? null : Number(data.requirementDetail.max);
    const min = isNaN(Number(data.requirementDetail.min)) ? null : Number(data.requirementDetail.min);
    if (max && Number(data.value.size) > max) {
      isValid.fails = true;
      isValid.message = `File size exceeds maximum of ${max} bytes`;
    }
    if (min && Number(data.value.size) < min) {
      isValid.fails = true;
      isValid.message = `File size is below minimum of ${min} bytes`;
    }
    return isValid;
  }
  fileCodec(data, type) {
    const isValid = {
      fails: false,
      message: "",
      label: data.requirementDetail.label,
      validationType: "optionList",
      value: data.requirementDetail.optionList || [],
      actualValue: ""
    };
    let codec = "";
    if (type === "video") {
      codec = data.value.video?.codec || "unknown";
    } else {
      codec = data.value.audio?.codec || "unknown";
    }
    isValid.actualValue = codec;
    if (data.requirementDetail.optionList && !data.requirementDetail.optionList.includes(codec)) {
      isValid.fails = true;
      isValid.message = `${type} codec '${codec}' is not allowed. Allowed codecs: ${data.requirementDetail.optionList.join(
        ", "
      )}`;
    }
    return isValid;
  }
  fileContainer(data) {
    const isValid = {
      fails: false,
      message: "",
      label: data.requirementDetail.label,
      validationType: "optionList",
      value: data.requirementDetail.optionList || [],
      actualValue: data.value.container || data.value.extension
    };
    const container = data.value.container || data.value.extension;
    if (data.requirementDetail.optionList && !data.requirementDetail.optionList.includes(container)) {
      isValid.fails = true;
      isValid.message = `File container/format '${container}' is not allowed. Allowed formats: ${data.requirementDetail.optionList.join(
        ", "
      )}`;
    }
    return isValid;
  }
  fileFramerate(data) {
    const isValid = {
      fails: false,
      message: "",
      label: data.requirementDetail.label,
      validationType: "range",
      value: {
        min: data.requirementDetail.min || "0",
        max: data.requirementDetail.max || "999"
      },
      actualValue: data.value.video?.frameRate?.toString() || "0"
    };
    const frameRate = data.value.video?.frameRate || 0;
    const max = isNaN(Number(data.requirementDetail.max)) ? null : Number(data.requirementDetail.max);
    const min = isNaN(Number(data.requirementDetail.min)) ? null : Number(data.requirementDetail.min);
    if (max && frameRate > max) {
      isValid.fails = true;
      isValid.message = `Frame rate exceeds maximum of ${max} fps`;
    }
    if (min && frameRate < min) {
      isValid.fails = true;
      isValid.message = `Frame rate is below minimum of ${min} fps`;
    }
    return isValid;
  }
  fileAspectratio(data) {
    const isValid = {
      fails: false,
      message: "",
      label: data.requirementDetail.label,
      validationType: "optionList",
      value: data.requirementDetail.optionList || [],
      actualValue: data.value.video?.aspectRatio || ""
    };
    const aspectRatio = data.value.video?.aspectRatio || "";
    if (data.requirementDetail.optionList && data.requirementDetail.optionList.length > 0 && !data.requirementDetail.optionList.includes(aspectRatio)) {
      isValid.fails = true;
      isValid.message = `Aspect ratio '${aspectRatio}' is not allowed. Allowed ratios: ${data.requirementDetail.optionList.join(
        ", "
      )}`;
    }
    return isValid;
  }
  videoResolution(data) {
    const isValid = {
      fails: false,
      message: "",
      label: data.requirementDetail.label,
      validationType: "optionList",
      value: data.requirementDetail.optionList || [],
      actualValue: ""
    };
    const width = data.value.video?.width || 0;
    const height = data.value.video?.height || 0;
    const resolution = `${width}x${height}`;
    isValid.actualValue = resolution;
    if (data.requirementDetail.optionList && data.requirementDetail.optionList.length > 0) {
      const allowed = data.requirementDetail.optionList.some((res) => {
        const [allowedWidth, allowedHeight] = res.split("x").map(Number);
        return width === allowedWidth && height === allowedHeight;
      });
      if (!allowed) {
        isValid.fails = true;
        isValid.message = `Resolution ${resolution} is not allowed. Allowed resolutions: ${data.requirementDetail.optionList.join(
          ", "
        )}`;
      }
    }
    return isValid;
  }
  audioChannels(data) {
    const isValid = {
      fails: false,
      message: "",
      label: data.requirementDetail.label,
      validationType: "range",
      value: {
        min: data.requirementDetail.min || "0",
        max: data.requirementDetail.max || "999"
      },
      actualValue: data.value.audio?.channels?.toString() || "0"
    };
    const channels = data.value.audio?.channels || 0;
    const max = isNaN(Number(data.requirementDetail.max)) ? null : Number(data.requirementDetail.max);
    const min = isNaN(Number(data.requirementDetail.min)) ? null : Number(data.requirementDetail.min);
    if (max && channels > max) {
      isValid.fails = true;
      isValid.message = `Audio channels exceed maximum of ${max}`;
    }
    if (min && channels < min) {
      isValid.fails = true;
      isValid.message = `Audio channels are below minimum of ${min}`;
    }
    return isValid;
  }
  audioBitrate(data) {
    const isValid = {
      fails: false,
      message: "",
      label: data.requirementDetail.label,
      validationType: "range",
      value: {
        min: data.requirementDetail.min || "0",
        max: data.requirementDetail.max || "999999999"
      },
      actualValue: data.value.audio?.bitrate?.toString() || "0"
    };
    const bitrate = data.value.audio?.bitrate || 0;
    const max = isNaN(Number(data.requirementDetail.max)) ? null : Number(data.requirementDetail.max);
    const min = isNaN(Number(data.requirementDetail.min)) ? null : Number(data.requirementDetail.min);
    if (max && bitrate > max) {
      isValid.fails = true;
      isValid.message = `Audio bitrate exceeds maximum of ${max} bps`;
    }
    if (min && bitrate < min) {
      isValid.fails = true;
      isValid.message = `Audio bitrate is below minimum of ${min} bps`;
    }
    return isValid;
  }
  tagsLength(data) {
    const isValid = {
      fails: false,
      message: "",
      label: data.requirementDetail.label,
      validationType: "range",
      value: {
        min: data.requirementDetail.min || "0",
        max: data.requirementDetail.max || "999999"
      },
      actualValue: data.value.join(",").length.toString()
    };
    const totalLength = data.value.join(",").length;
    const max = isNaN(Number(data.requirementDetail.max)) ? null : Number(data.requirementDetail.max);
    const min = isNaN(Number(data.requirementDetail.min)) ? null : Number(data.requirementDetail.min);
    if (max && totalLength > max) {
      isValid.fails = true;
      isValid.message = `Tags total length exceeds maximum of ${max} characters`;
    }
    if (min && totalLength < min) {
      isValid.fails = true;
      isValid.message = `Tags total length is below minimum of ${min} characters`;
    }
    return isValid;
  }
  videoBitrate(data) {
    const isValid = {
      fails: false,
      message: "",
      label: data.requirementDetail.label,
      validationType: "range",
      value: {
        min: data.requirementDetail.min || "0",
        max: data.requirementDetail.max || "999999999"
      },
      actualValue: data.value.video?.bitrate?.toString() || "0"
    };
    const bitrate = data.value.video?.bitrate || 0;
    const max = isNaN(Number(data.requirementDetail.max)) ? null : Number(data.requirementDetail.max);
    const min = isNaN(Number(data.requirementDetail.min)) ? null : Number(data.requirementDetail.min);
    if (max && bitrate > max) {
      isValid.fails = true;
      isValid.message = `Video bitrate exceeds maximum of ${max} bps`;
    }
    if (min && bitrate < min) {
      isValid.fails = true;
      isValid.message = `Video bitrate is below minimum of ${min} bps`;
    }
    return isValid;
  }
  audioSamplerate(data) {
    const isValid = {
      fails: false,
      message: "",
      label: data.requirementDetail.label,
      validationType: "range",
      value: {
        min: data.requirementDetail.min || "0",
        max: data.requirementDetail.max || "999999"
      },
      actualValue: data.value.audio?.sampleRate?.toString() || "0"
    };
    const sampleRate = data.value.audio?.sampleRate || 0;
    const max = isNaN(Number(data.requirementDetail.max)) ? null : Number(data.requirementDetail.max);
    const min = isNaN(Number(data.requirementDetail.min)) ? null : Number(data.requirementDetail.min);
    if (max && sampleRate > max) {
      isValid.fails = true;
      isValid.message = `Audio sample rate exceeds maximum of ${max} Hz`;
    }
    if (min && sampleRate < min) {
      isValid.fails = true;
      isValid.message = `Audio sample rate is below minimum of ${min} Hz`;
    }
    return isValid;
  }
};
var PackageValidators_default = new PackageValidators();

// apps/story-api/src/core/v1/distributionBundles/utils/DistributionBundleValidator.ts
var DistributionBundleValidator = class {
  constructor(ammpService) {
    this.ammpService = ammpService;
  }
  async execute(params) {
    const { amppVideoResponse, amppThumbnailResponse, template, metadata } = params;
    const fails = [];
    const mainAsset = amppVideoResponse ? await adaptToAsset(amppVideoResponse) : null;
    if (mainAsset && mainAsset.clipId) {
      mainAsset.size = await this.ammpService.getFileSizeForClip(
        mainAsset.clipId
      );
    }
    const thumbnailAsset = amppThumbnailResponse ? await adaptToAsset(amppThumbnailResponse) : null;
    if (thumbnailAsset && thumbnailAsset.clipId) {
      thumbnailAsset.size = await this.ammpService.getFileSizeForClip(
        thumbnailAsset.clipId
      );
    }
    if (!mainAsset) {
      fails.push({
        fails: true,
        key: "main",
        validationDetails: [
          {
            fails: true,
            message: "Main video asset is required",
            item: null,
            value: [],
            validationType: "optionList",
            label: "Main video asset",
            actualValue: ""
          }
        ]
      });
      return fails;
    }
    const enrichedMainAsset = {
      ...mainAsset,
      title: metadata.title || "",
      captions: metadata.description || "",
      tags: metadata.tags?.map((tag) => ({ tag })) || []
    };
    const mainAssetValidations = this.validateMainAsset(
      enrichedMainAsset,
      template
    );
    if (mainAssetValidations.length > 0) {
      fails.push(...mainAssetValidations);
    }
    if (thumbnailAsset) {
      const thumbnailValidations = this.validateThumbnail(
        thumbnailAsset,
        template
      );
      if (thumbnailValidations.length > 0) {
        fails.push(...thumbnailValidations);
      }
    }
    return fails;
  }
  validateMainAsset(mainAsset, template) {
    const fails = [];
    const assetRequirements = this.getRequirementsByType(
      "main" /* MAIN_ASSET */,
      template
    );
    const assetValidations = this.runValidations(mainAsset, assetRequirements);
    fails.push(...assetValidations);
    const metadataRequirements = this.getRequirementsByType(
      "metadata" /* METADATA */,
      template
    );
    const metadataValidations = this.runValidations(
      mainAsset,
      metadataRequirements
    );
    fails.push(...metadataValidations);
    return fails;
  }
  validateThumbnail(thumbnailAsset, template) {
    const requirements = this.getRequirementsByType(
      "complementary" /* COMPLEMENTARY_ASSET */,
      template
    ).filter(
      (req) => req.key.includes("thumbnail") || req.key.includes("image")
    );
    return this.runValidations(thumbnailAsset, requirements);
  }
  getRequirementsByType(type, template) {
    return template.requirements.filter(
      (requirement) => requirement.key.includes(type)
    );
  }
  runValidations(asset, requirements) {
    const requirementFails = [];
    requirements.forEach((requirement) => {
      const fails = [];
      if (requirement.requirementDetails) {
        const requirementDetail = requirement.requirementDetails;
        const validation = this.validate({
          asset,
          key: requirement.key,
          validationContainer: requirementDetail
        });
        if (validation.fails) {
          fails.push(validation);
        }
      }
      if (fails.length > 0) {
        requirementFails.push({
          fails: true,
          key: requirement.key,
          validationDetails: fails
        });
      }
    });
    return requirementFails;
  }
  validate(data) {
    const { validationContainer, asset } = data;
    let isValid = {
      fails: false,
      message: "",
      label: validationContainer.label,
      actualValue: "",
      validationType: validationContainer.optionList ? "optionList" : "range",
      value: validationContainer.optionList ? validationContainer.optionList : {
        min: validationContainer.min,
        max: validationContainer.max
      }
    };
    if (!validationContainer.required) {
      const hasValue = this.hasValidationValue(
        asset,
        validationContainer.validator
      );
      if (!hasValue) {
        return isValid;
      }
    }
    const validatorMap = {
      "metadata-title-length": () => PackageValidators_default.strLength({
        value: asset.title || "",
        requirementDetail: validationContainer
      }),
      "metadata-description-length": () => PackageValidators_default.strLength({
        value: asset.captions || "",
        requirementDetail: validationContainer
      }),
      "metadata-tags-length": () => PackageValidators_default.tagsLength({
        value: asset.tags?.map((t) => t.tag) || [],
        requirementDetail: validationContainer
      }),
      "video-size": () => PackageValidators_default.fileSize({
        value: asset,
        requirementDetail: validationContainer
      }),
      "image-size": () => PackageValidators_default.fileSize({
        value: asset,
        requirementDetail: validationContainer
      }),
      "video-codec": () => PackageValidators_default.fileCodec(
        {
          value: asset,
          requirementDetail: validationContainer
        },
        "video"
      ),
      "audio-codec": () => PackageValidators_default.fileCodec(
        {
          value: asset,
          requirementDetail: validationContainer
        },
        "audio"
      ),
      "video-container": () => PackageValidators_default.fileContainer({
        value: asset,
        requirementDetail: validationContainer
      }),
      "image-format": () => PackageValidators_default.fileContainer({
        value: asset,
        requirementDetail: validationContainer
      }),
      "video-framerate": () => PackageValidators_default.fileFramerate({
        value: asset,
        requirementDetail: validationContainer
      }),
      "video-aspect-ratio": () => PackageValidators_default.fileAspectratio({
        value: asset,
        requirementDetail: validationContainer
      }),
      "image-aspect-ratio": () => PackageValidators_default.fileAspectratio({
        value: asset,
        requirementDetail: validationContainer
      }),
      "video-resolution": () => PackageValidators_default.videoResolution({
        value: asset,
        requirementDetail: validationContainer
      }),
      "video-duration": () => PackageValidators_default.videoDuration({
        value: asset,
        requirementDetail: validationContainer
      }),
      "video-bitrate": () => PackageValidators_default.videoBitrate({
        value: asset,
        requirementDetail: validationContainer
      }),
      "audio-bitrate": () => PackageValidators_default.audioBitrate({
        value: asset,
        requirementDetail: validationContainer
      }),
      "audio-channels": () => PackageValidators_default.audioChannels({
        value: asset,
        requirementDetail: validationContainer
      }),
      "audio-samplerate": () => PackageValidators_default.audioSamplerate({
        value: asset,
        requirementDetail: validationContainer
      })
    };
    const validator = validatorMap[validationContainer.validator];
    if (validator) {
      isValid = validator();
    }
    return isValid;
  }
  hasValidationValue(asset, validator) {
    switch (validator) {
      case "metadata-title-length":
        return !!(asset.title && asset.title.trim());
      case "metadata-description-length":
        return !!(asset.captions && asset.captions.trim());
      case "metadata-tags-length":
        return !!(asset.tags && asset.tags.length > 0);
      case "video-size":
      case "image-size":
        return asset.size > 0;
      case "video-duration":
        return !!(asset.video?.duration && asset.video.duration > 0);
      case "video-codec":
        return !!asset.video?.codec;
      case "audio-codec":
        return !!asset.audio?.codec;
      case "video-container":
      case "image-format":
        return !!(asset.container || asset.extension);
      case "video-framerate":
        return !!(asset.video?.frameRate && asset.video.frameRate > 0);
      case "video-aspect-ratio":
      case "image-aspect-ratio":
        return !!asset.video?.aspectRatio;
      case "video-resolution":
        return !!(asset.video?.width && asset.video.height);
      case "video-bitrate":
        return !!(asset.video?.bitrate && asset.video.bitrate > 0);
      case "audio-bitrate":
        return !!(asset.audio?.bitrate && asset.audio.bitrate > 0);
      case "audio-channels":
        return !!(asset.audio?.channels && asset.audio.channels > 0);
      case "audio-samplerate":
        return !!(asset.audio?.sampleRate && asset.audio.sampleRate > 0);
      default:
        return true;
    }
  }
};
var DistributionBundleValidator_default = DistributionBundleValidator;

// apps/story-api/src/core/v1/distributionBundles/services/DistributionBundlesService.ts
var import_node_util = require("node:util");
var import_audit16 = __toESM(require_dist5());

// apps/story-api/src/core/v1/distributionBundles/services/YouTubeStatusService.ts
var import_axios = __toESM(require("axios"));
var YouTubeStatusService = class {
  async getVideoStatus(videoId, accessToken) {
    try {
      logger.debug("Fetching YouTube video status", { videoId });
      const url = `https://www.googleapis.com/youtube/v3/videos`;
      const response = await import_axios.default.get(url, {
        params: {
          part: "status,processingDetails",
          id: videoId
        },
        headers: {
          Authorization: `Bearer ${accessToken}`
        },
        timeout: 1e4
      });
      if (!response.data.items || response.data.items.length === 0) {
        logger.debug("YouTube video not found (likely deleted)", { videoId });
        return {
          uploadStatus: "deleted" /* DELETED */,
          processingStatus: void 0,
          processingFailureReason: void 0,
          processingProgress: void 0
        };
      }
      const video = response.data.items[0];
      const status = video.status;
      const processingDetails = video.processingDetails;
      logger.debug("YouTube video status retrieved", {
        videoId,
        uploadStatus: status?.uploadStatus,
        processingStatus: processingDetails?.processingStatus,
        privacyStatus: status?.privacyStatus,
        publishAt: status?.publishAt
      });
      return {
        uploadStatus: status?.uploadStatus,
        processingStatus: processingDetails?.processingStatus,
        privacyStatus: status?.privacyStatus,
        publishAt: status?.publishAt,
        processingFailureReason: processingDetails?.processingFailureReason,
        processingProgress: processingDetails?.processingProgress ? {
          partsTotal: processingDetails.processingProgress.partsTotal,
          partsProcessed: processingDetails.processingProgress.partsProcessed,
          timeLeftMs: processingDetails.processingProgress.timeLeftMs
        } : void 0
      };
    } catch (error) {
      if (import_axios.default.isAxiosError(error)) {
        logger.error("YouTube API error", {
          videoId,
          status: error.response?.status,
          data: error.response?.data
        });
        throw new Error(
          `Failed to fetch YouTube video status: ${error.response?.data?.error?.message || error.message}`
        );
      }
      throw error;
    }
  }
};

// apps/story-api/src/core/v1/distributionBundles/services/FacebookStatusService.ts
var import_axios2 = __toESM(require("axios"));
var FacebookStatusService = class {
  async getVideoStatus(videoId, accessToken) {
    try {
      logger.debug("Fetching Facebook video status", { videoId });
      const url = `https://graph.facebook.com/v23.0/${videoId}`;
      const response = await import_axios2.default.get(url, {
        params: {
          fields: "status,published,scheduled_publish_time",
          access_token: accessToken
        },
        timeout: 1e4
      });
      const videoStatus = response.data.status?.video_status;
      const published = response.data.published;
      const scheduledPublishTime = response.data.scheduled_publish_time;
      logger.debug("Facebook video status retrieved", {
        videoId,
        status: videoStatus,
        published,
        scheduledPublishTime
      });
      return {
        status: videoStatus || "processing" /* PROCESSING */,
        videoId,
        published,
        scheduledPublishTime
      };
    } catch (error) {
      if (import_axios2.default.isAxiosError(error)) {
        const errorCode = error.response?.data?.error?.code;
        const errorMessage = error.response?.data?.error?.message || error.message;
        logger.error("Facebook API error", {
          videoId,
          status: error.response?.status,
          errorCode,
          errorMessage
        });
        if (errorCode === 100 || errorCode === 803 || error.response?.status === 404) {
          logger.debug("Facebook video not found (likely deleted)", {
            videoId
          });
        }
        return {
          status: "error" /* ERROR */,
          videoId,
          error: {
            message: errorMessage,
            code: errorCode || error.response?.status || 500
          }
        };
      }
      throw error;
    }
  }
};

// apps/story-api/src/core/v1/distributionBundles/services/DistributionBundlesService.ts
var import_ampp3 = __toESM(require_dist12());

// apps/story-api/src/core/v1/domain-events/index.ts
var import_database_models29 = __toESM(require_dist3());

// apps/story-api/src/core/v1/domain-events/repositories/DomainEventRepository.ts
var import_database_models26 = __toESM(require_dist3());
var import_audit15 = __toESM(require_dist5());
var DomainEventRepository = class extends import_audit15.AuditableRepository {
  constructor() {
    super(import_database_models26.DomainEvent);
  }
  async findUnpublishedEvents(limit = 100) {
    return await import_database_models26.DomainEvent.find({
      eventPublished: false,
      permanentError: false
    }).sort({ createdAt: 1 }).limit(limit).exec();
  }
};

// apps/story-api/src/core/v1/domain-events/services/DomainEventService.ts
var import_http_errors19 = __toESM(require_dist());
var DomainEventService = class {
  constructor(domainEventRepository2, domainEventHookFactory2) {
    this.domainEventRepository = domainEventRepository2;
    this.domainEventHookFactory = domainEventHookFactory2;
  }
  async createEventInternal(eventData, userId, session) {
    try {
      return await this.domainEventRepository.create(
        eventData,
        userId,
        session
      );
    } catch (error) {
      handleServiceError(error, "Error creating domain event");
    }
  }
  async createEvent(data, session) {
    try {
      const factory = this.domainEventHookFactory.getEventFactory(data);
      const eventData = await factory.createEventData(data);
      await this.createEventInternal(eventData, data.actionDoneBy, session);
      logger.info(`Domain event created for event ${data.eventType}`);
    } catch (error) {
      handleServiceError(error, "Error creating domain event");
    }
  }
  async updateEvent(id, updateData, userId, session) {
    try {
      return await this.domainEventRepository.update(
        id,
        updateData,
        userId,
        session
      );
    } catch (error) {
      handleServiceError(error, `Error updating domain event with id: ${id}`);
    }
  }
  async getUnpublishedEvents(limit) {
    try {
      return await this.domainEventRepository.findUnpublishedEvents(limit);
    } catch (error) {
      handleServiceError(error, "Error fetching unpublished domain events");
    }
  }
  async markEventWithError(eventId, error, userId, isPermanent = false, session) {
    try {
      const updateData = {
        error,
        permanentError: isPermanent
      };
      const result = await this.domainEventRepository.update(
        eventId,
        updateData,
        userId,
        session
      );
      if (!result) {
        throw new import_http_errors19.NotFoundError("Domain event not found");
      }
      logger.warn(
        `Domain event marked with error: ${eventId} - ${error} (permanent: ${isPermanent})`
      );
      return result;
    } catch (error2) {
      handleServiceError(
        error2,
        `Error marking domain event with error: ${eventId}`
      );
    }
  }
};

// apps/story-api/src/core/v1/domain-events/services/DomainEventHookFactory.ts
var DomainEventHookFactory = class {
  constructor(factories) {
    this.factories = factories;
  }
  getEventFactory(data) {
    const factory = this.factories.find(
      (f) => f.supportsEventType(data.eventType)
    );
    if (!factory) {
      throw new Error(`No factory found for event type: ${data.eventType}`);
    }
    return factory;
  }
};

// apps/story-api/src/core/v1/domain-events/utils/DomainEventUtils.ts
var import_database_models27 = __toESM(require_dist3());
var STORY_EVENT_TYPE = /* @__PURE__ */ ((STORY_EVENT_TYPE2) => {
  STORY_EVENT_TYPE2["BUNDLE_PUBLISH"] = "bundle.publish";
  STORY_EVENT_TYPE2["BUNDLE_THUMBNAIL_UPLOAD"] = "bundle.thumbnail.upload";
  STORY_EVENT_TYPE2["BUNDLE_APPROVED"] = "bundle.approved";
  return STORY_EVENT_TYPE2;
})(STORY_EVENT_TYPE || {});

// apps/story-api/src/core/v1/domain-events/services/PlatformPayloadFactory.ts
var import_database_models28 = __toESM(require_dist3());
var PlatformPayloadFactory = class _PlatformPayloadFactory {
  constructor(amppService) {
    this.amppService = amppService;
  }
  static PAYLOAD_VERSION = "1.0";
  async createPayload(bundle, destination) {
    switch (destination.type) {
      case import_database_models28.CHANNEL_TYPE.FACEBOOK:
        return await this.createFacebookPayload(bundle, destination);
      case import_database_models28.CHANNEL_TYPE.YOUTUBE:
        return await this.createYouTubePayload(bundle, destination);
      default:
        throw new Error(`Unsupported platform type: ${destination.type}`);
    }
  }
  async getMediaUrls(videoClipId, thumbnailClipId) {
    const videoEssenceResponse = await this.amppService.getEssenceReferences(
      videoClipId
    );
    let videoUrl;
    const videoUncEssence = videoEssenceResponse.results.find(
      (essence) => essence.properties["scs-db-locations/unc"] === "cloud:file"
    );
    if (videoUncEssence) {
      videoUrl = videoUncEssence.uri;
    } else {
      const videoRefEssence = videoEssenceResponse.results.find(
        (essence) => essence.properties["scs-db-locations/ref"] === "cloud:file"
      );
      if (!videoRefEssence) {
        throw new Error(
          `No suitable video essence found for clip: ${videoClipId}`
        );
      }
      const s3BasePath = config.s3FileStorePath;
      videoUrl = `${s3BasePath}/${videoRefEssence.uri}`;
    }
    const thumbnailUrl = `https://digitaljoy.cloud.grassvalley.com/api/v1/store/still/stills/${thumbnailClipId}/poster.jpeg?generateIfNeeded=true`;
    return {
      videoUrl,
      thumbnailUrl
    };
  }
  async createFacebookPayload(bundle, destination) {
    const platformMetadata = bundle.platformMetadata;
    if (!platformMetadata) {
      throw new Error(
        "Platform metadata is required for Facebook bundle publishing"
      );
    }
    if (!platformMetadata.video?.clipId || !platformMetadata.thumbnail?.clipId) {
      throw new Error(
        `Video and thumbnail clipIds are required in platformMetadata for Facebook. Current metadata: ${JSON.stringify(
          platformMetadata,
          null,
          2
        )}`
      );
    }
    const { videoUrl, thumbnailUrl } = await this.getMediaUrls(
      platformMetadata.video.clipId,
      platformMetadata.thumbnail.clipId
    );
    const payload = {
      version: _PlatformPayloadFactory.PAYLOAD_VERSION,
      type: import_database_models28.ENTITY_TYPE.PAGE,
      title: bundle.title,
      description: platformMetadata.description || "",
      category: platformMetadata.category || "",
      hashtags: platformMetadata.hashtags || [],
      pageId: destination.externalId,
      videoUrl,
      videoId: platformMetadata.videoId,
      thumbnailUrl,
      bundleId: String(bundle._id),
      scheduledAt: bundle.scheduledAt
    };
    return payload;
  }
  async createYouTubePayload(bundle, destination) {
    const platformMetadata = bundle.platformMetadata;
    if (!platformMetadata) {
      throw new Error(
        "Platform metadata is required for YouTube bundle publishing"
      );
    }
    if (!platformMetadata.video?.clipId || !platformMetadata.thumbnail?.clipId) {
      throw new Error(
        `Video and thumbnail clipIds are required in platformMetadata for YouTube. Current metadata: ${JSON.stringify(
          platformMetadata,
          null,
          2
        )}`
      );
    }
    const { videoUrl, thumbnailUrl } = await this.getMediaUrls(
      platformMetadata.video.clipId,
      platformMetadata.thumbnail.clipId
    );
    const payload = {
      version: _PlatformPayloadFactory.PAYLOAD_VERSION,
      type: import_database_models28.ENTITY_TYPE.CHANNEL,
      title: bundle.title,
      description: platformMetadata.description || "",
      categoryId: platformMetadata.categoryId || "",
      hashtags: platformMetadata.hashtags || [],
      channelId: destination.externalId,
      videoUrl,
      videoId: platformMetadata.videoId,
      thumbnailUrl,
      bundleId: String(bundle._id),
      scheduledAt: bundle.scheduledAt
    };
    return payload;
  }
};

// apps/story-api/src/core/v1/domain-events/services/StoryDomainEventFactory.ts
var StoryDomainEventFactory = class {
  constructor(amppService) {
    this.amppService = amppService;
    this.platformPayloadFactory = new PlatformPayloadFactory(this.amppService);
  }
  SUPPORTED_EVENT_TYPES = Object.values(STORY_EVENT_TYPE);
  platformPayloadFactory;
  supportsEventType(eventType) {
    return this.SUPPORTED_EVENT_TYPES.includes(eventType);
  }
  async createEventData(data) {
    const storyData = data;
    switch (storyData.eventType) {
      case "bundle.publish" /* BUNDLE_PUBLISH */:
        return this.createBundlePublishEvent(
          storyData
        );
      case "bundle.thumbnail.upload" /* BUNDLE_THUMBNAIL_UPLOAD */:
        return await this.createThumbnailUploadEvent(
          storyData
        );
      case "bundle.approved" /* BUNDLE_APPROVED */:
        return await this.createBundleApprovedEvent(
          storyData
        );
      default:
        throw new Error(`Unsupported story event type: ${data.eventType}`);
    }
  }
  async createBundlePublishEvent(data) {
    if (!data.bundle || !data.destination) {
      throw new Error(
        "Bundle and destination are required for BUNDLE_PUBLISH event"
      );
    }
    const platformPayload = await this.platformPayloadFactory.createPayload(
      data.bundle,
      data.destination
    );
    return {
      eventDomain: import_database_models27.EVENT_DOMAIN.STORY,
      eventType: "bundle.publish" /* BUNDLE_PUBLISH */,
      eventSourceId: data.storyId,
      payload: JSON.stringify(platformPayload)
    };
  }
  async createThumbnailUploadEvent(data) {
    const payload = {
      version: "v1.0",
      eventDomain: import_database_models27.EVENT_DOMAIN.STORY,
      eventType: "bundle.thumbnail.upload" /* BUNDLE_THUMBNAIL_UPLOAD */,
      storyId: data.storyId,
      actionDoneBy: data.actionDoneBy,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      bundleId: data.bundleId,
      thumbnailUrl: data.thumbnailUrl,
      uploadedBy: data.uploadedBy
    };
    return {
      eventDomain: import_database_models27.EVENT_DOMAIN.STORY,
      eventType: "bundle.thumbnail.upload" /* BUNDLE_THUMBNAIL_UPLOAD */,
      eventSourceId: data.storyId,
      payload: JSON.stringify(payload)
    };
  }
  async createBundleApprovedEvent(data) {
    const payload = {
      version: "v1.0",
      eventDomain: import_database_models27.EVENT_DOMAIN.STORY,
      eventType: "bundle.approved" /* BUNDLE_APPROVED */,
      storyId: data.storyId,
      actionDoneBy: data.actionDoneBy,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      bundleId: data.bundleId,
      approvedBy: data.approvedBy,
      approvedAt: data.approvedAt.toISOString()
    };
    return {
      eventDomain: import_database_models27.EVENT_DOMAIN.STORY,
      eventType: "bundle.approved" /* BUNDLE_APPROVED */,
      eventSourceId: data.storyId,
      payload: JSON.stringify(payload)
    };
  }
};

// apps/story-api/src/core/v1/distributionBundles/services/DistributionBundlesService.ts
var import_mongoose7 = __toESM(require("mongoose"));
var DistributionBundlesService = class extends import_audit16.AuditableService {
  distributionTemplateRepository;
  storyRepository;
  destinationRepository;
  domainEventService;
  amppService;
  distributionBundleValidator;
  secretService;
  tokenService;
  youtubeConfig;
  youtubeStatusService;
  facebookStatusService;
  NAMESPACE = "NRCS";
  constructor(distributionBundlesRepository2, distributionTemplateRepository2, storyRepository6, destinationRepository2, amppService, domainEventService2) {
    super(distributionBundlesRepository2);
    this.distributionTemplateRepository = distributionTemplateRepository2;
    this.storyRepository = storyRepository6;
    this.destinationRepository = destinationRepository2;
    this.domainEventService = domainEventService2;
    this.amppService = amppService;
    this.distributionBundleValidator = new DistributionBundleValidator_default(
      amppService
    );
    this.secretService = import_ampp3.amppSecretService;
    this.tokenService = new import_ampp3.OAuthTokenService(
      this.secretService,
      this.NAMESPACE
    );
    this.youtubeConfig = config.youtube;
    this.youtubeStatusService = new YouTubeStatusService();
    this.facebookStatusService = new FacebookStatusService();
  }
  async createDistributionBundle(distributionBundleData, userId) {
    try {
      const story = await this.storyRepository.findById(
        distributionBundleData.storyId
      );
      if (!story) {
        throw new import_http_errors20.NotFoundError("Story not found");
      }
      const destination = await this.destinationRepository.findDestinationById(
        distributionBundleData.destinationId
      );
      if (!destination) {
        throw new import_http_errors20.NotFoundError("Destination not found");
      }
      const approver = distributionBundleData.approver || story.approver;
      let status = import_database_models30.DISTRIBUTION_BUNDLE_STATUS.INACTIVE;
      if (distributionBundleData.owner && distributionBundleData.scheduledAt) {
        status = import_database_models30.DISTRIBUTION_BUNDLE_STATUS.IN_PROGRESS;
      }
      const createData = {
        ...distributionBundleData,
        approver,
        status
      };
      return await this.repository.create(createData, userId);
    } catch (error) {
      handleServiceError(error, "Error creating a distribution bundle");
    }
  }
  async patchDistributionBundle(id, operations, userId) {
    const session = await import_mongoose7.default.startSession();
    try {
      let result = null;
      await session.withTransaction(async () => {
        const existingDistributionBundle = await this.repository.getDistributionBundleById(id, session);
        if (!existingDistributionBundle) {
          throw new import_http_errors20.NotFoundError("Distribution bundle not found");
        }
        const updates = this.getDistributionBundleUpdates(
          operations,
          existingDistributionBundle
        );
        if (Object.keys(updates).length === 0) {
          result = existingDistributionBundle;
          return;
        }
        result = await this.repository.update(id, updates, userId, session);
        if (!result) {
          throw new import_http_errors20.NotFoundError("Failed to update distribution bundle");
        }
        const statusChanged = updates.status && existingDistributionBundle.status !== updates.status;
        const isNowApproved = updates.status === import_database_models30.DISTRIBUTION_BUNDLE_STATUS.APPROVED;
        if (statusChanged && isNowApproved) {
          const approvalEventData = {
            eventType: "bundle.approved" /* BUNDLE_APPROVED */,
            actionDoneBy: userId,
            storyId: result.storyId.toString(),
            bundleId: result._id?.toString() || result.id || id,
            approvedBy: userId,
            approvedAt: /* @__PURE__ */ new Date()
          };
          await this.domainEventService.createEvent(approvalEventData, session);
          logger.info(`Bundle approved event created for bundle: ${id}`);
          if (result.scheduledAt) {
            await this.createPublishEvent(result, userId, session);
            logger.info(
              `Auto-publish initiated for approved bundle: ${id} scheduled at ${result.scheduledAt}`
            );
          }
        }
      });
      return result;
    } catch (error) {
      logger.error(`Error patching distribution bundle: ${id}`, error);
      handleServiceError(error, "Error updating distribution bundle");
    } finally {
      await session.endSession();
    }
  }
  async getDistributionBundleById(id) {
    try {
      const distribution = await this.repository.getDistributionBundleById(id);
      if (!distribution) {
        throw new import_http_errors20.NotFoundError("Distribution not found");
      }
      return distribution;
    } catch (error) {
      handleServiceError(error, "Error retrieving distribution bundle");
    }
  }
  async getDistributionBundlesByStoryId(storyId) {
    try {
      return await this.repository.getDistributionBundlesByStoryId(storyId);
    } catch (error) {
      handleServiceError(
        error,
        "Error retrieving distribution bundles by story ID"
      );
    }
  }
  async publishDistributionBundle(id, userId) {
    const session = await import_mongoose7.default.startSession();
    try {
      return await session.withTransaction(async () => {
        const bundle = await this.repository.getDistributionBundleById(
          id,
          session
        );
        if (!bundle) {
          throw new import_http_errors20.NotFoundError("Distribution bundle not found");
        }
        if (bundle.status === import_database_models30.DISTRIBUTION_BUNDLE_STATUS.PUBLISHED) {
          throw new import_http_errors20.BadRequestError("Distribution bundle is already published");
        }
        const publishedAt = /* @__PURE__ */ new Date();
        const publishData = {
          status: import_database_models30.DISTRIBUTION_BUNDLE_STATUS.PUBLISHED,
          publishedAt
        };
        const result = await this.repository.update(
          id,
          publishData,
          userId,
          session
        );
        if (!result) {
          throw new Error("Distribution bundle not found");
        }
        await this.createPublishEvent(result, userId, session);
        return result;
      });
    } catch (error) {
      logger.error(`Could not publish distribution bundle: ${id}`);
      handleServiceError(error, "Error publishing distribution bundle");
    } finally {
      await session.endSession();
    }
  }
  async createPublishEvent(bundle, userId, session) {
    const destination = await this.destinationRepository.findDestinationById(
      bundle.destinationId.toString()
    );
    if (!destination) {
      throw new import_http_errors20.NotFoundError("Destination not found for bundle");
    }
    const publishedAt = bundle.publishedAt || /* @__PURE__ */ new Date();
    const eventData = {
      eventType: "bundle.publish" /* BUNDLE_PUBLISH */,
      actionDoneBy: userId,
      storyId: bundle.storyId.toString(),
      bundleId: bundle._id?.toString() || bundle.id,
      title: bundle.title,
      publishedBy: userId,
      publishedAt,
      bundle,
      destination
    };
    await this.domainEventService.createEvent(eventData, session);
    logger.info(`Domain event created for bundle publish: ${bundle._id}`);
  }
  async validateDistributionBundle(id) {
    try {
      const distributionBundle = await this.repository.getDistributionBundleById(id);
      if (!distributionBundle) {
        throw new import_http_errors20.NotFoundError("Distribution not found");
      }
      const destination = distributionBundle.destination;
      const template = await this.distributionTemplateRepository.findTemplateByType(
        destination.type
      );
      if (!template) {
        throw new import_http_errors20.NotFoundError("Distribution template not found");
      }
      let videoAssetId;
      let thumbnailAssetId;
      if (!distributionBundle.platformMetadata) {
        throw new import_http_errors20.NotFoundError("Platform metadata not found");
      }
      switch (destination.type) {
        case import_database_models31.CHANNEL_TYPE.FACEBOOK: {
          const fbMetadata = distributionBundle.platformMetadata;
          videoAssetId = fbMetadata.video?.assetId;
          thumbnailAssetId = fbMetadata.thumbnail?.assetId;
          break;
        }
        case import_database_models31.CHANNEL_TYPE.YOUTUBE: {
          const ytMetadata = distributionBundle.platformMetadata;
          videoAssetId = ytMetadata.video?.assetId;
          thumbnailAssetId = ytMetadata.thumbnail?.assetId;
          break;
        }
      }
      const amppVideoResponse = videoAssetId ? await this.amppService.searchAssetById(videoAssetId) : void 0;
      const amppThumbnailResponse = thumbnailAssetId ? await this.amppService.searchAssetById(thumbnailAssetId) : void 0;
      if (videoAssetId && (!amppVideoResponse?.hits || amppVideoResponse.hits.length === 0)) {
        throw new import_http_errors20.NotFoundError(
          `Video asset with ID ${videoAssetId} not found in AMPP`
        );
      }
      if (thumbnailAssetId && (!amppThumbnailResponse?.hits || amppThumbnailResponse.hits.length === 0)) {
        throw new import_http_errors20.NotFoundError(
          `Thumbnail asset with ID ${thumbnailAssetId} not found in AMPP`
        );
      }
      const attachmentResponses = [];
      if (distributionBundle.story?.attachments) {
        for (const attachment of distributionBundle.story.attachments) {
          const attachmentResponse = await this.amppService.searchAssetById(
            attachment.assetId
          );
          attachmentResponses.push(attachmentResponse);
        }
      }
      const metadata = {
        title: distributionBundle.title,
        description: distributionBundle.platformMetadata.description || "",
        tags: distributionBundle.platformMetadata.tags || []
      };
      const validationResults = await this.distributionBundleValidator.execute({
        amppVideoResponse,
        amppThumbnailResponse,
        amppAttachmentResponses: attachmentResponses,
        template,
        metadata
      });
      return validationResults;
    } catch (error) {
      handleServiceError(error, "Error retrieving distribution bundle");
    }
  }
  getDistributionBundleUpdates(operations, existingDistributionBundle) {
    const updates = {};
    for (const operation of operations) {
      const path2 = operation.path;
      const value = operation.value;
      const op = operation.op;
      switch (path2) {
        case import_database_models30.VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.TITLE:
          if (existingDistributionBundle.title !== value) {
            updates.title = value;
          }
          break;
        case import_database_models30.VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.STATUS:
          if (existingDistributionBundle.status !== value) {
            updates.status = value;
          }
          break;
        case import_database_models30.VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.OWNER:
          if (existingDistributionBundle.owner !== value) {
            updates.owner = value;
          }
          break;
        case import_database_models30.VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.APPROVER:
          if (existingDistributionBundle.approver !== value) {
            updates.approver = value;
          }
          break;
        case import_database_models30.VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.DEADLINE: {
          const newDeadline = value;
          if (!existingDistributionBundle.deadline || existingDistributionBundle.deadline.getTime() !== newDeadline?.getTime()) {
            updates.deadline = newDeadline ?? void 0;
          }
          break;
        }
        case import_database_models30.VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.SCHEDULED_AT: {
          const newScheduledAt = value;
          if (!existingDistributionBundle.scheduledAt || existingDistributionBundle.scheduledAt.getTime() !== newScheduledAt?.getTime()) {
            updates.scheduledAt = newScheduledAt ?? void 0;
          }
          break;
        }
        case import_database_models30.VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA: {
          const newPlatformData = value;
          if (!(0, import_node_util.isDeepStrictEqual)(
            existingDistributionBundle.platformMetadata,
            newPlatformData
          )) {
            updates.platformMetadata = newPlatformData;
          }
          break;
        }
        case import_database_models30.VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_DESCRIPTION: {
          const newDescription = value;
          if (!existingDistributionBundle.platformMetadata || existingDistributionBundle.platformMetadata.description !== newDescription) {
            updates.platformMetadata = {
              ...existingDistributionBundle.platformMetadata,
              description: newDescription
            };
          }
          break;
        }
        case import_database_models30.VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_VIDEO: {
          const newVideo = value;
          if (!existingDistributionBundle.platformMetadata || !(0, import_node_util.isDeepStrictEqual)(
            existingDistributionBundle.platformMetadata.video,
            newVideo
          )) {
            updates.platformMetadata = {
              ...existingDistributionBundle.platformMetadata,
              video: newVideo
            };
          }
          break;
        }
        case import_database_models30.VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_THUMBNAIL: {
          const newThumbnail = value;
          if (!existingDistributionBundle.platformMetadata || !(0, import_node_util.isDeepStrictEqual)(
            existingDistributionBundle.platformMetadata.thumbnail,
            newThumbnail
          )) {
            updates.platformMetadata = {
              ...existingDistributionBundle.platformMetadata,
              thumbnail: newThumbnail
            };
          }
          break;
        }
        case import_database_models30.VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_CATEGORY: {
          const newCategory = value;
          if (!existingDistributionBundle.platformMetadata || existingDistributionBundle.platformMetadata.category !== newCategory) {
            updates.platformMetadata = {
              ...existingDistributionBundle.platformMetadata,
              category: newCategory
            };
          }
          break;
        }
        case import_database_models30.VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_CATEGORY_ID: {
          const newCategoryId = value;
          if (!existingDistributionBundle.platformMetadata || existingDistributionBundle.platformMetadata.categoryId !== newCategoryId) {
            updates.platformMetadata = {
              ...existingDistributionBundle.platformMetadata,
              categoryId: newCategoryId
            };
          }
          break;
        }
        case import_database_models30.VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_HASHTAGS: {
          const hashtagsToModify = Array.isArray(value) ? value : [];
          const existingHashtags = existingDistributionBundle.platformMetadata?.hashtags || [];
          let newHashtags;
          if (op === import_database_models30.VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.ADD) {
            newHashtags = [...existingHashtags, ...hashtagsToModify];
          } else if (op === import_database_models30.VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REMOVE) {
            newHashtags = existingHashtags.filter(
              (tag) => !hashtagsToModify.includes(tag)
            );
          } else {
            break;
          }
          if (!(0, import_node_util.isDeepStrictEqual)(existingHashtags, newHashtags)) {
            updates.platformMetadata = {
              ...existingDistributionBundle.platformMetadata,
              hashtags: newHashtags
            };
          }
          break;
        }
        case import_database_models30.VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.ASSIGNEES: {
          const currentAssignees = updates.assignees || existingDistributionBundle.assignees || [];
          const newAssignees = this.processAssigneesOperation(
            currentAssignees,
            operation
          );
          if (!(0, import_node_util.isDeepStrictEqual)(
            existingDistributionBundle.assignees,
            newAssignees
          )) {
            updates.assignees = newAssignees;
          }
          break;
        }
        default:
          break;
      }
    }
    return updates;
  }
  processAssigneesOperation(currentAssignees, operation) {
    const { op, value } = operation;
    if (op === import_database_models30.VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.ADD) {
      return [...currentAssignees, value];
    }
    if (op === import_database_models30.VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REMOVE) {
      const assigneeToRemove = value;
      return currentAssignees.filter(
        (assignee) => assignee.userId !== assigneeToRemove.userId || assignee.assigneeType !== assigneeToRemove.assigneeType
      );
    }
    return currentAssignees;
  }
  async getVideoStatus(id) {
    try {
      const bundle = await this.repository.getDistributionBundleById(id);
      if (!bundle) {
        throw new import_http_errors20.NotFoundError("Distribution bundle not found");
      }
      if (!bundle.destination) {
        throw new import_http_errors20.NotFoundError("Destination not found for bundle");
      }
      const destinationType = bundle.destination.type;
      const externalId = bundle.destination.externalId;
      switch (destinationType) {
        case import_database_models31.CHANNEL_TYPE.YOUTUBE: {
          const ytMetadata = bundle.platformMetadata;
          const videoId = ytMetadata?.videoId;
          if (!videoId) {
            throw new import_http_errors20.NotFoundError("YouTube video ID not found in bundle");
          }
          const tokenResult = await this.tokenService.getValidYouTubeAccessToken(
            externalId,
            this.youtubeConfig
          );
          if (!tokenResult.isValid || !tokenResult.token) {
            if (tokenResult.reason === "expired") {
              throw new import_http_errors20.BadRequestError(
                "YouTube access token expired and refresh failed. Please re-authorize the channel."
              );
            }
            throw new import_http_errors20.NotFoundError(
              "YouTube access token not found for destination"
            );
          }
          logger.info(`Checking YouTube video status`, {
            bundleId: id,
            videoId,
            channelId: externalId
          });
          const status = await this.youtubeStatusService.getVideoStatus(
            videoId,
            tokenResult.token
          );
          await this.updateBundleStatusFromYouTubeStatus(
            id,
            status,
            ytMetadata
          );
          return status;
        }
        case import_database_models31.CHANNEL_TYPE.FACEBOOK: {
          const fbMetadata = bundle.platformMetadata;
          const videoId = fbMetadata?.videoId;
          if (!videoId) {
            throw new import_http_errors20.NotFoundError("Facebook video ID not found in bundle");
          }
          const accessToken = await this.secretService.getSecret(
            this.NAMESPACE,
            `facebook.${externalId}.access-token`
          );
          if (!accessToken) {
            throw new import_http_errors20.NotFoundError(
              "Facebook access token not found for destination"
            );
          }
          logger.info(`Checking Facebook video status`, {
            bundleId: id,
            videoId,
            pageId: externalId
          });
          const status = await this.facebookStatusService.getVideoStatus(
            videoId,
            accessToken
          );
          await this.updateBundleStatusFromFacebookStatus(
            id,
            status,
            fbMetadata
          );
          return status;
        }
        default:
          throw new import_http_errors20.BadRequestError(
            `Unsupported destination type: ${destinationType}`
          );
      }
    } catch (error) {
      handleServiceError(error, "Error retrieving video status");
    }
  }
  async updateBundleStatusFromYouTubeStatus(bundleId, status, metadata) {
    try {
      let newStatus = null;
      let platformMetadataUpdate = null;
      switch (status.uploadStatus) {
        case "deleted":
          logger.warn(`YouTube video has been deleted`, {
            bundleId,
            videoId: metadata.videoId
          });
          platformMetadataUpdate = {
            ...metadata,
            videoId: void 0,
            video: {
              ...metadata.video,
              uploadSessionId: void 0,
              uploadStatus: import_database_models30.UPLOAD_STATUS.ERROR
            },
            error: "Video was deleted from YouTube"
          };
          newStatus = import_database_models30.DISTRIBUTION_BUNDLE_STATUS.DELETED;
          break;
        case "uploaded":
          if (status.privacyStatus === "private" && status.publishAt) {
            newStatus = import_database_models30.DISTRIBUTION_BUNDLE_STATUS.SCHEDULED_FOR_PUBLISH;
          } else if (status.processingStatus === "processing") {
            newStatus = import_database_models30.DISTRIBUTION_BUNDLE_STATUS.PROCESSING;
          }
          break;
        case "processed":
          if (status.privacyStatus === "private" && status.publishAt) {
            newStatus = import_database_models30.DISTRIBUTION_BUNDLE_STATUS.SCHEDULED_FOR_PUBLISH;
          } else if (status.processingStatus === "succeeded") {
            newStatus = import_database_models30.DISTRIBUTION_BUNDLE_STATUS.PUBLISHED;
          }
          break;
        case "failed":
        case "rejected":
          logger.error(`YouTube video processing failed`, {
            bundleId,
            videoId: metadata.videoId,
            uploadStatus: status.uploadStatus,
            failureReason: status.processingFailureReason
          });
          platformMetadataUpdate = {
            ...metadata,
            error: status.processingFailureReason || `Upload status: ${status.uploadStatus}`
          };
          newStatus = import_database_models30.DISTRIBUTION_BUNDLE_STATUS.PUBLISHING_ERROR;
          break;
      }
      if (newStatus) {
        await this.repository.update(
          bundleId,
          {
            status: newStatus,
            ...platformMetadataUpdate && {
              platformMetadata: platformMetadataUpdate
            }
          },
          "system"
        );
        logger.info(`Updated bundle status based on YouTube video status`, {
          bundleId,
          newStatus,
          uploadStatus: status.uploadStatus,
          processingStatus: status.processingStatus
        });
      }
    } catch (error) {
      logger.error(`Failed to update bundle status from YouTube status`, {
        bundleId,
        error
      });
    }
  }
  async updateBundleStatusFromFacebookStatus(bundleId, status, metadata) {
    try {
      let newStatus = null;
      let platformMetadataUpdate = null;
      if (status.error && (status.error.code === 100 || status.error.code === 803 || status.error.code === 404)) {
        logger.warn(`Facebook video has been deleted or not found`, {
          bundleId,
          videoId: metadata.videoId,
          postId: metadata.postId
        });
        platformMetadataUpdate = {
          ...metadata,
          videoId: void 0,
          postId: void 0,
          video: {
            ...metadata.video,
            uploadSessionId: void 0,
            uploadStatus: import_database_models30.UPLOAD_STATUS.ERROR
          },
          error: status.error.message || "Video was deleted from Facebook"
        };
        newStatus = import_database_models30.DISTRIBUTION_BUNDLE_STATUS.DELETED;
      } else {
        if (status.published === false && status.scheduledPublishTime) {
          newStatus = import_database_models30.DISTRIBUTION_BUNDLE_STATUS.SCHEDULED_FOR_PUBLISH;
        } else {
          switch (status.status) {
            case "processing":
              newStatus = import_database_models30.DISTRIBUTION_BUNDLE_STATUS.PROCESSING;
              break;
            case "ready":
              newStatus = import_database_models30.DISTRIBUTION_BUNDLE_STATUS.PUBLISHED;
              break;
            case "error":
              logger.error(`Facebook video processing failed`, {
                bundleId,
                videoId: metadata.videoId,
                error: status.error
              });
              platformMetadataUpdate = {
                ...metadata,
                error: status.error?.message || "Facebook video processing failed"
              };
              newStatus = import_database_models30.DISTRIBUTION_BUNDLE_STATUS.PUBLISHING_ERROR;
              break;
          }
        }
      }
      if (newStatus) {
        await this.repository.update(
          bundleId,
          {
            status: newStatus,
            ...platformMetadataUpdate && {
              platformMetadata: platformMetadataUpdate
            }
          },
          "system"
        );
        logger.info(`Updated bundle status based on Facebook video status`, {
          bundleId,
          newStatus,
          facebookStatus: status.status
        });
      }
    } catch (error) {
      logger.error(`Failed to update bundle status from Facebook status`, {
        bundleId,
        error
      });
    }
  }
};

// apps/story-api/src/core/v1/distributionBundles/repositories/DistributionBundlesRepository.ts
var import_mongoose8 = __toESM(require("mongoose"));
var import_database_models32 = __toESM(require_dist3());
var import_audit17 = __toESM(require_dist5());
var DistributionBundlesRepository = class extends import_audit17.AuditableRepository {
  constructor() {
    super(import_database_models32.DistributionBundle);
  }
  async getDistributionBundleById(id, session) {
    const pipeline = [
      {
        $match: {
          _id: new import_mongoose8.default.Types.ObjectId(id)
        }
      },
      {
        $lookup: {
          from: "Destinations",
          localField: "destinationId",
          foreignField: "_id",
          as: "destination"
        }
      },
      {
        $unwind: {
          path: "$destination",
          preserveNullAndEmptyArrays: true
        }
      },
      {
        $project: {
          _id: 1,
          title: 1,
          destinationId: 1,
          deadline: 1,
          scheduledAt: 1,
          status: 1,
          platformMetadata: 1,
          approver: 1,
          owner: 1,
          assignees: 1,
          storyId: 1,
          publishedAt: 1,
          createdAt: 1,
          createdBy: 1,
          modifiedAt: 1,
          modifiedBy: 1,
          destination: {
            _id: "$destination._id",
            title: "$destination.title",
            type: "$destination.type",
            entityType: "$destination.entityType",
            status: "$destination.status",
            externalId: "$destination.externalId"
          }
        }
      }
    ];
    const aggregation = import_database_models32.DistributionBundle.aggregate(pipeline);
    if (session) {
      aggregation.session(session);
    }
    const result = await aggregation;
    return result.length > 0 ? result[0] : null;
  }
  async getDistributionBundlesByStoryId(storyId) {
    const pipeline = [
      {
        $match: {
          storyId: new import_mongoose8.default.Types.ObjectId(storyId)
        }
      },
      {
        $lookup: {
          from: "Destinations",
          localField: "destinationId",
          foreignField: "_id",
          as: "destination"
        }
      },
      {
        $unwind: {
          path: "$destination",
          preserveNullAndEmptyArrays: true
        }
      },
      {
        $project: {
          _id: 1,
          title: 1,
          destinationId: 1,
          deadline: 1,
          scheduledAt: 1,
          status: 1,
          platformMetadata: 1,
          approver: 1,
          owner: 1,
          assignees: 1,
          storyId: 1,
          publishedAt: 1,
          createdAt: 1,
          createdBy: 1,
          modifiedAt: 1,
          modifiedBy: 1,
          destination: {
            _id: "$destination._id",
            title: "$destination.title",
            type: "$destination.type",
            entityType: "$destination.entityType",
            status: "$destination.status",
            externalId: "$destination.externalId"
          }
        }
      },
      {
        $sort: {
          createdAt: -1
        }
      }
    ];
    return await import_database_models32.DistributionBundle.aggregate(pipeline);
  }
  /**
   * Find authorization-related fields for a distribution bundle
   * Used by permission middleware to check ownership and status
   */
  async findAuthorizationFields(id) {
    const bundle = await import_database_models32.DistributionBundle.findById(id).select("createdBy owner status").lean().exec();
    if (!bundle) {
      return {};
    }
    return {
      createdBy: bundle.createdBy,
      owner: bundle.owner,
      status: bundle.status
    };
  }
};

// apps/story-api/src/core/v1/destinations/repositories/DestinationRepository.ts
var import_database_models33 = __toESM(require_dist3());
var DestinationRepository = class {
  async findDestinationById(id, session) {
    const query = import_database_models33.Destination.findById(id);
    if (session) {
      query.session(session);
    }
    return query.exec();
  }
};

// apps/story-api/src/core/v1/distributionBundles/dtos/GetDistributionBundleDto.ts
var import_zod23 = require("zod");
var GetDistributionBundleSchema = import_zod23.z.object({
  id: import_zod23.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid Distribution Bundle ID format")
});

// apps/story-api/src/core/v1/distributionBundles/dtos/GetDistributionBundlesDto.ts
var import_zod24 = require("zod");
var GetDistributionBundlesSchema = import_zod24.z.object({
  storyId: import_zod24.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid Story ID format")
});

// apps/story-api/src/core/v1/distributionBundles/dtos/ValidateDistributionBundleDto.ts
var import_zod25 = require("zod");
var ValidateDistributionBundleSchema = import_zod25.z.object({
  id: import_zod25.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid Distribution Bundle ID format")
});

// apps/story-api/src/core/v1/distribution-template/index.ts
var distribution_template_exports = {};
__export(distribution_template_exports, {
  DistributionTemplateRepository: () => DistributionTemplateRepository
});
__reExport(distribution_template_exports, __toESM(require_dist3()));

// apps/story-api/src/core/v1/distribution-template/repositories/DistributionTemplateRepository.ts
var import_database_models34 = __toESM(require_dist3());
var import_pagination5 = __toESM(require_dist6());
var import_audit18 = __toESM(require_dist5());
var DistributionTemplateRepository = class extends import_audit18.AuditableRepository {
  constructor() {
    super(import_database_models34.DistributionTemplate);
  }
  async findTemplateById(id, session) {
    return await import_database_models34.DistributionTemplate.findById(id, null, { session });
  }
  async findTemplateByType(type) {
    return await import_database_models34.DistributionTemplate.findOne({ type });
  }
  async findTemplates(options) {
    const { pagination, sortDirection } = options;
    const sort = {
      createdAt: sortDirection === import_pagination5.SORT_DIRECTION.ASC ? 1 : -1
    };
    const result = await import_pagination5.PaginationService.paginate(
      import_database_models34.DistributionTemplate,
      pagination,
      {
        filter: {},
        sort,
        lean: true
      }
    );
    return {
      templates: result.items,
      pagination: result.pagination
    };
  }
};

// apps/story-api/src/core/v1/distributionBundles/dtos/PatchDistributionBundleDto.ts
var import_zod26 = require("zod");
var import_dayjs7 = __toESM(require("dayjs"));
var import_database_models35 = __toESM(require_dist3());
var AssigneeObject2 = import_zod26.z.object({
  userId: import_zod26.z.string().regex(/^[a-fA-F0-9]{32}$/, "Invalid user ID format"),
  assigneeType: import_zod26.z.enum(Object.values(import_database_models35.ASSIGNEE_TYPE))
});
var replaceTitleSchema = import_zod26.z.object({
  op: import_zod26.z.literal(import_database_models35.VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE),
  path: import_zod26.z.literal(import_database_models35.VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.TITLE),
  value: import_zod26.z.string().min(1, "Title is required")
});
var replaceApproverSchema3 = import_zod26.z.object({
  op: import_zod26.z.literal(import_database_models35.VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE),
  path: import_zod26.z.literal(import_database_models35.VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.APPROVER),
  value: import_zod26.z.string().regex(/^[a-fA-F0-9]{32}$/, "Invalid user ID format")
});
var replaceOwnerSchema = import_zod26.z.object({
  op: import_zod26.z.literal(import_database_models35.VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE),
  path: import_zod26.z.literal(import_database_models35.VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.OWNER),
  value: import_zod26.z.string().regex(/^[a-fA-F0-9]{32}$/, "Invalid user ID format")
});
var replaceScheduledAtSchema = import_zod26.z.object({
  op: import_zod26.z.literal(import_database_models35.VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE),
  path: import_zod26.z.literal(import_database_models35.VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.SCHEDULED_AT),
  value: import_zod26.z.string().refine((val) => (0, import_dayjs7.default)(val).isValid(), "Invalid date format").transform((val) => import_dayjs7.default.utc(val).toDate()).nullable()
});
var replaceDeadlineSchema2 = import_zod26.z.object({
  op: import_zod26.z.literal(import_database_models35.VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE),
  path: import_zod26.z.literal(import_database_models35.VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.DEADLINE),
  value: import_zod26.z.string().refine((val) => (0, import_dayjs7.default)(val).isValid(), "Invalid date format").transform((val) => import_dayjs7.default.utc(val).toDate()).nullable()
});
var replaceStatusSchema3 = import_zod26.z.object({
  op: import_zod26.z.literal(import_database_models35.VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE),
  path: import_zod26.z.literal(import_database_models35.VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.STATUS),
  value: import_zod26.z.enum(
    Object.values(import_database_models35.DISTRIBUTION_BUNDLE_STATUS)
  )
});
var replacePlatformMetadata = import_zod26.z.object({
  op: import_zod26.z.literal(import_database_models35.VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE),
  path: import_zod26.z.literal(import_database_models35.VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA),
  value: import_zod26.z.discriminatedUnion("platform", [
    FacebookPlatformMetadataSchema,
    YouTubePlatformMetadataSchema
  ]).nullable()
});
var replacePlatformMetadataDescription = import_zod26.z.object({
  op: import_zod26.z.literal(import_database_models35.VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE),
  path: import_zod26.z.literal(
    import_database_models35.VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_DESCRIPTION
  ),
  value: import_zod26.z.string().min(1, "Description is required").nullable()
});
var replacePlatformMetadataVideo = import_zod26.z.object({
  op: import_zod26.z.literal(import_database_models35.VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE),
  path: import_zod26.z.literal(
    import_database_models35.VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_VIDEO
  ),
  value: MediaAssetObjectSchema.nullable()
});
var replacePlatformMetadataThumbnail = import_zod26.z.object({
  op: import_zod26.z.literal(import_database_models35.VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE),
  path: import_zod26.z.literal(
    import_database_models35.VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_THUMBNAIL
  ),
  value: MediaAssetObjectSchema.nullable()
});
var replacePlatformMetadataCategory = import_zod26.z.object({
  op: import_zod26.z.literal(import_database_models35.VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE),
  path: import_zod26.z.literal(
    import_database_models35.VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_CATEGORY
  ),
  value: import_zod26.z.string().min(1, "Category is required").optional()
});
var replacePlatformMetadataCategoryId = import_zod26.z.object({
  op: import_zod26.z.literal(import_database_models35.VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REPLACE),
  path: import_zod26.z.literal(
    import_database_models35.VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_CATEGORY_ID
  ),
  value: import_zod26.z.string().min(1, "Category ID is required").optional()
});
var addPlatformMetadataHashtags = import_zod26.z.object({
  op: import_zod26.z.literal(import_database_models35.VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.ADD),
  path: import_zod26.z.literal(
    import_database_models35.VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_HASHTAGS
  ),
  value: import_zod26.z.array(import_zod26.z.string().min(1, "Hashtag is required")).nonempty("Hashtags array cannot be empty")
});
var removePlatformMetadataHashtags = import_zod26.z.object({
  op: import_zod26.z.literal(import_database_models35.VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REMOVE),
  path: import_zod26.z.literal(
    import_database_models35.VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.PLATFORM_METADATA_HASHTAGS
  ),
  value: import_zod26.z.array(import_zod26.z.string().min(1, "Hashtag is required")).nonempty("Hashtags array cannot be empty")
});
var addAssigneesSchema = import_zod26.z.object({
  op: import_zod26.z.literal(import_database_models35.VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.ADD),
  path: import_zod26.z.literal(import_database_models35.VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.ASSIGNEES),
  value: AssigneeObject2
});
var removeAssigneesSchema = import_zod26.z.object({
  op: import_zod26.z.literal(import_database_models35.VALID_PATCH_DISTRIBUTION_BUNDLE_OPERATIONS.REMOVE),
  path: import_zod26.z.literal(import_database_models35.VALID_PATCH_DISTRIBUTION_BUNDLE_PATHS.ASSIGNEES),
  value: AssigneeObject2
});
var PatchOperationSchema5 = import_zod26.z.union([
  replaceTitleSchema,
  replaceOwnerSchema,
  replaceDeadlineSchema2,
  replaceApproverSchema3,
  replaceScheduledAtSchema,
  replaceStatusSchema3,
  replacePlatformMetadata,
  replacePlatformMetadataDescription,
  replacePlatformMetadataVideo,
  replacePlatformMetadataThumbnail,
  replacePlatformMetadataCategory,
  replacePlatformMetadataCategoryId,
  addPlatformMetadataHashtags,
  removePlatformMetadataHashtags,
  addAssigneesSchema,
  removeAssigneesSchema
]);
var PatchDistributionBundleSchema = import_zod26.z.object({
  operations: import_zod26.z.array(PatchOperationSchema5).nonempty()
});

// apps/story-api/src/api/v1/distributionBundles/routers/DistributionBundlesRouter.ts
var import_auth12 = __toESM(require_dist4());
var distributionBundlesRepository = new DistributionBundlesRepository();
var storyRepository3 = new StoryRepository();
var destinationRepository = new DestinationRepository();
var domainEventRepository = new DomainEventRepository();
var storyDomainEventFactory = new StoryDomainEventFactory(import_ampp4.amppAssetService);
var domainEventHookFactory = new DomainEventHookFactory([
  storyDomainEventFactory
]);
var domainEventService = new DomainEventService(
  domainEventRepository,
  domainEventHookFactory
);
var distributionTemplateRepository = new DistributionTemplateRepository();
var distributionBundlesService = new DistributionBundlesService(
  distributionBundlesRepository,
  distributionTemplateRepository,
  storyRepository3,
  destinationRepository,
  import_ampp4.amppAssetService,
  domainEventService
);
var distributionBundlesController = new DistributionBundlesController(
  distributionBundlesService
);
var routerDistributionBundles = import_express7.default.Router();
routerDistributionBundles.use(authMiddleware);
routerDistributionBundles.use(connectToMongo);
routerDistributionBundles.use((0, import_auth12.attachDatabaseUser)());
routerDistributionBundles.get(
  "/",
  (0, import_auth12.requireAbility)("read", "DistributionBundle"),
  validateRequest({
    query: GetDistributionBundlesSchema
  }),
  distributionBundlesController.getDistributionBundlesByStoryId
);
routerDistributionBundles.post(
  "/",
  (0, import_auth12.requireAbility)("create", "DistributionBundle"),
  validateRequest({ body: CreateDistributionBundleSchema }),
  distributionBundlesController.createDistributionBundle
);
routerDistributionBundles.get(
  "/:id",
  validateRequest({
    params: GetDistributionBundleSchema
  }),
  (0, import_auth12.requireAbilityOn)(
    "read",
    "DistributionBundle",
    (req) => distributionBundlesRepository.findAuthorizationFields(req.params.id)
  ),
  distributionBundlesController.getDistributionBundleById
);
routerDistributionBundles.patch(
  "/:id",
  validateRequest({
    params: GetDistributionBundleSchema,
    body: PatchDistributionBundleSchema
  }),
  (0, import_auth12.requireAbilityOn)(
    "update",
    "DistributionBundle",
    (req) => distributionBundlesRepository.findAuthorizationFields(req.params.id)
  ),
  distributionBundlesController.patchDistributionBundle
);
routerDistributionBundles.post(
  "/:id/publish",
  validateRequest({
    params: GetDistributionBundleSchema
  }),
  (0, import_auth12.requireAbilityOn)(
    "update",
    "DistributionBundle",
    (req) => distributionBundlesRepository.findAuthorizationFields(req.params.id)
  ),
  distributionBundlesController.publishDistributionBundle
);
routerDistributionBundles.get(
  "/:id/validate",
  validateRequest({
    params: ValidateDistributionBundleSchema
  }),
  (0, import_auth12.requireAbilityOn)(
    "read",
    "DistributionBundle",
    (req) => distributionBundlesRepository.findAuthorizationFields(req.params.id)
  ),
  distributionBundlesController.validateDistributionBundle
);
routerDistributionBundles.get(
  "/:id/video-status",
  validateRequest({
    params: GetDistributionBundleSchema
  }),
  (0, import_auth12.requireAbilityOn)(
    "read",
    "DistributionBundle",
    (req) => distributionBundlesRepository.findAuthorizationFields(req.params.id)
  ),
  distributionBundlesController.getVideoStatus
);
routerDistributionBundles.get(
  "/:id/audit-history",
  validateRequest({ params: GetDistributionBundleSchema }),
  distributionBundlesController.getAuditHistory
);
routerDistributionBundles.get(
  "/:id/version/:versionId",
  distributionBundlesController.getDocumentAtVersion
);
routerDistributionBundles.post(
  "/:id/revert/:versionId",
  distributionBundlesController.revertToVersion
);
var DistributionBundlesRouter_default = routerDistributionBundles;

// apps/story-api/src/api/v1/broadcastBundles/routers/BroadcastBundlesRouter.ts
var import_express8 = __toESM(require("express"));

// apps/story-api/src/api/v1/broadcastBundles/controllers/BroadcastBundlesController.ts
var import_http_errors21 = __toESM(require_dist());
var import_audit19 = __toESM(require_dist5());
var BroadcastBundlesController = class extends import_audit19.AuditableController {
  constructor(broadcastBundlesService2) {
    super(broadcastBundlesService2);
  }
  createBroadcastBundle = async (req, res, next) => {
    try {
      const userId = req.token?.sub || req.token?.client_id;
      if (!userId) {
        throw new Error("User ID not found in token");
      }
      const broadcastBundleData = req.locals.body;
      const broadcastBundle = await this.service.createBroadcastBundle(
        broadcastBundleData,
        userId
      );
      res.status(import_http_errors21.HttpStatusCode.CREATED).send({ success: true, data: broadcastBundle });
    } catch (error) {
      next(error);
    }
  };
  getBroadcastBundleById = async (req, res, next) => {
    try {
      const { id } = req.params;
      const broadcastBundle = await this.service.getBroadcastBundleById(id);
      res.status(import_http_errors21.HttpStatusCode.OK).send({
        success: true,
        data: broadcastBundle
      });
    } catch (error) {
      next(error);
    }
  };
  patchBroadcastBundle = async (req, res, next) => {
    try {
      const userId = req.token?.sub || req.token?.client_id;
      if (!userId) {
        throw new Error("User ID not found in token");
      }
      const { id } = req.params;
      const { operations } = req.locals.body;
      const broadcastBundle = await this.service.patchBroadcastBundle(
        id,
        operations,
        userId
      );
      res.status(import_http_errors21.HttpStatusCode.OK).send({
        success: true,
        data: broadcastBundle
      });
    } catch (error) {
      next(error);
    }
  };
  getBroadcastBundlesByStoryId = async (req, res, next) => {
    try {
      const { storyId } = req.query;
      const broadcastBundles = await this.service.getBroadcastBundlesByStoryId(
        storyId
      );
      res.status(import_http_errors21.HttpStatusCode.OK).send({
        success: true,
        data: broadcastBundles
      });
    } catch (error) {
      next(error);
    }
  };
};

// apps/story-api/src/core/v1/broadcastBundles/dtos/CreateBroadcastBundleDto.ts
var import_zod27 = require("zod");
var import_database_models36 = __toESM(require_dist3());
var import_dayjs8 = __toESM(require("dayjs"));
var AssigneeObject3 = import_zod27.z.object({
  userId: import_zod27.z.string().regex(/^[a-fA-F0-9]{32}$/, "Invalid user ID format"),
  assigneeType: import_zod27.z.enum(
    Object.values(import_database_models36.BROADCAST_BUNDLE_ASSIGNEE_TYPE)
  )
});
var CreateBroadcastBundleSchema = import_zod27.z.object({
  title: import_zod27.z.string().min(1, "Title is required"),
  storyId: import_zod27.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid Story ID format"),
  programId: import_zod27.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid Program ID format"),
  owner: import_zod27.z.string().regex(/^[a-fA-F0-9]{32}$/, "Invalid user ID format").optional(),
  approver: import_zod27.z.string().regex(/^[a-fA-F0-9]{32}$/, "Invalid user ID format").optional(),
  assignees: import_zod27.z.array(AssigneeObject3).optional(),
  deadline: import_zod27.z.string().refine((val) => (0, import_dayjs8.default)(val).isValid(), "Invalid date format").transform((val) => import_dayjs8.default.utc(val).toDate()).optional(),
  scheduledAt: import_zod27.z.string().refine((val) => (0, import_dayjs8.default)(val).isValid(), "Invalid date format").transform((val) => import_dayjs8.default.utc(val).toDate()).optional()
});

// apps/story-api/src/core/v1/broadcastBundles/dtos/GetBroadcastBundleDto.ts
var import_zod28 = require("zod");
var GetBroadcastBundleSchema = import_zod28.z.object({
  id: import_zod28.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid Broadcast Bundle ID format")
});

// apps/story-api/src/core/v1/broadcastBundles/dtos/PatchBroadcastBundleDto.ts
var import_zod29 = require("zod");
var import_database_models37 = __toESM(require_dist3());
var import_dayjs9 = __toESM(require("dayjs"));
var AssigneeObject4 = import_zod29.z.object({
  userId: import_zod29.z.string().regex(/^[a-fA-F0-9]{32}$/, "Invalid user ID format"),
  assigneeType: import_zod29.z.enum(
    Object.values(import_database_models37.BROADCAST_BUNDLE_ASSIGNEE_TYPE)
  )
});
var MediaAssetObjectSchema2 = import_zod29.z.object({
  assetId: import_zod29.z.string().min(1, "Asset ID is required"),
  clipId: import_zod29.z.string().min(1, "Clip ID is required"),
  type: import_zod29.z.enum(
    Object.values(import_database_models37.BROADCAST_BUNDLE_MEDIA_ASSET_TYPE)
  )
});
var ScriptObjectSchema = import_zod29.z.object({
  content: import_zod29.z.string().min(1, "Script content is required"),
  type: import_zod29.z.enum(
    Object.values(import_database_models37.BROADCAST_BUNDLE_SCRIPT_TYPE)
  )
});
var replaceTitleSchema2 = import_zod29.z.object({
  op: import_zod29.z.literal(import_database_models37.VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE),
  path: import_zod29.z.literal(import_database_models37.VALID_PATCH_BROADCAST_BUNDLE_PATHS.TITLE),
  value: import_zod29.z.string().min(1, "Title is required")
});
var replaceApproverSchema4 = import_zod29.z.object({
  op: import_zod29.z.literal(import_database_models37.VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE),
  path: import_zod29.z.literal(import_database_models37.VALID_PATCH_BROADCAST_BUNDLE_PATHS.APPROVER),
  value: import_zod29.z.string().regex(/^[a-fA-F0-9]{32}$/, "Invalid user ID format")
});
var replaceOwnerSchema2 = import_zod29.z.object({
  op: import_zod29.z.literal(import_database_models37.VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE),
  path: import_zod29.z.literal(import_database_models37.VALID_PATCH_BROADCAST_BUNDLE_PATHS.OWNER),
  value: import_zod29.z.string().regex(/^[a-fA-F0-9]{32}$/, "Invalid user ID format")
});
var replaceStatusSchema4 = import_zod29.z.object({
  op: import_zod29.z.literal(import_database_models37.VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE),
  path: import_zod29.z.literal(import_database_models37.VALID_PATCH_BROADCAST_BUNDLE_PATHS.STATUS),
  value: import_zod29.z.enum(
    Object.values(import_database_models37.BROADCAST_BUNDLE_STATUS)
  )
});
var replaceScheduledAtSchema2 = import_zod29.z.object({
  op: import_zod29.z.literal(import_database_models37.VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE),
  path: import_zod29.z.literal(import_database_models37.VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCHEDULED_AT),
  value: import_zod29.z.string().refine((val) => (0, import_dayjs9.default)(val).isValid(), "Invalid date format").transform((val) => import_dayjs9.default.utc(val).toDate()).nullable()
});
var replaceDeadlineSchema3 = import_zod29.z.object({
  op: import_zod29.z.literal(import_database_models37.VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REPLACE),
  path: import_zod29.z.literal(import_database_models37.VALID_PATCH_BROADCAST_BUNDLE_PATHS.DEADLINE),
  value: import_zod29.z.string().refine((val) => (0, import_dayjs9.default)(val).isValid(), "Invalid date format").transform((val) => import_dayjs9.default.utc(val).toDate()).nullable()
});
var addScriptsSchema = import_zod29.z.object({
  op: import_zod29.z.literal(import_database_models37.VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD),
  path: import_zod29.z.literal(import_database_models37.VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCRIPTS),
  value: ScriptObjectSchema
});
var addMediaAssetsSchema = import_zod29.z.object({
  op: import_zod29.z.literal(import_database_models37.VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD),
  path: import_zod29.z.literal(import_database_models37.VALID_PATCH_BROADCAST_BUNDLE_PATHS.MEDIA_ASSETS),
  value: MediaAssetObjectSchema2
});
var addAssigneesSchema2 = import_zod29.z.object({
  op: import_zod29.z.literal(import_database_models37.VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD),
  path: import_zod29.z.literal(import_database_models37.VALID_PATCH_BROADCAST_BUNDLE_PATHS.ASSIGNEES),
  value: AssigneeObject4
});
var removeAssigneesSchema2 = import_zod29.z.object({
  op: import_zod29.z.literal(import_database_models37.VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE),
  path: import_zod29.z.literal(import_database_models37.VALID_PATCH_BROADCAST_BUNDLE_PATHS.ASSIGNEES),
  value: AssigneeObject4
});
var removeMediaAssetsSchema = import_zod29.z.object({
  op: import_zod29.z.literal(import_database_models37.VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE),
  path: import_zod29.z.literal(import_database_models37.VALID_PATCH_BROADCAST_BUNDLE_PATHS.MEDIA_ASSETS),
  value: import_zod29.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid ID format")
});
var removeScriptsSchema = import_zod29.z.object({
  op: import_zod29.z.literal(import_database_models37.VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE),
  path: import_zod29.z.literal(import_database_models37.VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCRIPTS),
  value: import_zod29.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid ID format")
});
var PatchOperationSchema6 = import_zod29.z.union([
  replaceTitleSchema2,
  replaceOwnerSchema2,
  replaceApproverSchema4,
  replaceStatusSchema4,
  replaceScheduledAtSchema2,
  replaceDeadlineSchema3,
  addAssigneesSchema2,
  addMediaAssetsSchema,
  addScriptsSchema,
  removeAssigneesSchema2,
  removeMediaAssetsSchema,
  removeScriptsSchema
]);
var PatchBroadcastBundleSchema = import_zod29.z.object({
  operations: import_zod29.z.array(PatchOperationSchema6).nonempty()
});

// apps/story-api/src/core/v1/broadcastBundles/dtos/GetBroadcastBundlesDto.ts
var import_zod30 = require("zod");
var GetBroadcastBundlesSchema = import_zod30.z.object({
  storyId: import_zod30.z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid Story ID format")
});

// apps/story-api/src/core/v1/broadcastBundles/services/BroadcastBundleService.ts
var import_database_models38 = __toESM(require_dist3());
var import_http_errors22 = __toESM(require_dist());
var import_node_util2 = require("node:util");
var import_audit20 = __toESM(require_dist5());
var import_mongoose9 = __toESM(require("mongoose"));
var BroadcastBundlesService = class extends import_audit20.AuditableService {
  storyRepository;
  programRepository;
  rundownItemRepository;
  updateHandlers;
  constructor(broadcastBundlesRepository2, storyRepository6, programRepository2, rundownItemRepository2) {
    super(broadcastBundlesRepository2);
    this.storyRepository = storyRepository6;
    this.programRepository = programRepository2;
    this.rundownItemRepository = rundownItemRepository2;
    this.updateHandlers = {
      [import_database_models38.VALID_PATCH_BROADCAST_BUNDLE_PATHS.TITLE]: this.handleTitleUpdate,
      [import_database_models38.VALID_PATCH_BROADCAST_BUNDLE_PATHS.STATUS]: this.handleStatusUpdate,
      [import_database_models38.VALID_PATCH_BROADCAST_BUNDLE_PATHS.OWNER]: this.handleOwnerUpdate,
      [import_database_models38.VALID_PATCH_BROADCAST_BUNDLE_PATHS.APPROVER]: this.handleApproverUpdate,
      [import_database_models38.VALID_PATCH_BROADCAST_BUNDLE_PATHS.DEADLINE]: this.handleDeadlineUpdate,
      [import_database_models38.VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCHEDULED_AT]: this.handleScheduledAtUpdate,
      [import_database_models38.VALID_PATCH_BROADCAST_BUNDLE_PATHS.ASSIGNEES]: this.handleAssigneesUpdate,
      [import_database_models38.VALID_PATCH_BROADCAST_BUNDLE_PATHS.MEDIA_ASSETS]: this.handleMediaAssetsUpdate,
      [import_database_models38.VALID_PATCH_BROADCAST_BUNDLE_PATHS.SCRIPTS]: this.handleScriptsUpdate
    };
  }
  async createBroadcastBundle(broadcastBundleData, userId) {
    try {
      const [story, program] = await Promise.all([
        this.storyRepository.findById(broadcastBundleData.storyId),
        this.programRepository.findProgramById(broadcastBundleData.programId)
      ]);
      if (!story) {
        throw new import_http_errors22.NotFoundError("Story not found");
      }
      if (!program) {
        throw new import_http_errors22.NotFoundError("Program not found");
      }
      if (broadcastBundleData.assignees && broadcastBundleData.assignees.length > 0) {
        this.checkForDuplicateAssignees(
          broadcastBundleData.assignees
        );
      }
      const approver = broadcastBundleData.approver || story.approver;
      const createData = {
        ...broadcastBundleData,
        approver,
        status: import_database_models38.BROADCAST_BUNDLE_STATUS.INACTIVE
      };
      return await this.repository.create(createData, userId);
    } catch (error) {
      handleServiceError(error, "Error creating a broadcast bundle");
    }
  }
  async patchBroadcastBundle(id, operations, userId) {
    const session = await import_mongoose9.default.startSession();
    try {
      let result = null;
      await session.withTransaction(async () => {
        const existingBroadcastBundle = await this.repository.getBroadcastBundleById(id, session);
        if (!existingBroadcastBundle) {
          throw new import_http_errors22.NotFoundError("Broadcast bundle not found");
        }
        const updates = this.getBroadcastBundleUpdates(
          operations,
          existingBroadcastBundle,
          userId
        );
        if (Object.keys(updates).length === 0) {
          result = existingBroadcastBundle;
          return;
        }
        result = await this.repository.update(id, updates, userId, session);
        if (!result) {
          throw new import_http_errors22.NotFoundError("Failed to update broadcast bundle");
        }
      });
      return result;
    } catch (error) {
      logger.error(`Error patching broadcast bundle: ${id}`, error);
      handleServiceError(error, "Error updating broadcast bundle");
    } finally {
      await session.endSession();
    }
  }
  async getBroadcastBundleById(id) {
    try {
      const [broadcastBundle, rundownItems] = await Promise.all([
        this.repository.getBroadcastBundleById(id),
        this.rundownItemRepository.getRundownItemsByBundleId(id)
      ]);
      if (!broadcastBundle) {
        throw new import_http_errors22.NotFoundError("Broadcast not found");
      }
      return {
        ...broadcastBundle,
        elements: rundownItems
      };
    } catch (error) {
      handleServiceError(error, "Error retrieving broadcast bundle");
    }
  }
  async getBroadcastBundlesByStoryId(storyId) {
    try {
      return await this.repository.getBroadcastBundlesByStoryId(storyId);
    } catch (error) {
      handleServiceError(
        error,
        "Error retrieving broadcast bundles by story ID"
      );
    }
  }
  getBroadcastBundleUpdates(operations, existingBroadcastBundle, userId) {
    const updates = {};
    for (const operation of operations) {
      const handler = this.updateHandlers[operation.path];
      if (handler) {
        const fieldUpdates = handler(
          operation.value,
          existingBroadcastBundle,
          operation,
          updates,
          userId
        );
        Object.assign(updates, fieldUpdates);
      }
    }
    return updates;
  }
  handleTitleUpdate = (value, existingBundle) => {
    if (existingBundle.title !== value) {
      return { title: value };
    }
    return {};
  };
  handleStatusUpdate = (value, existingBundle) => {
    if (existingBundle.status !== value) {
      return { status: value };
    }
    return {};
  };
  handleOwnerUpdate = (value, existingBundle) => {
    if (existingBundle.owner !== value) {
      return { owner: value };
    }
    return {};
  };
  handleApproverUpdate = (value, existingBundle) => {
    if (existingBundle.approver !== value) {
      return { approver: value };
    }
    return {};
  };
  handleDeadlineUpdate = (value, existingBundle) => {
    const newDeadline = value;
    if (!existingBundle.deadline || existingBundle.deadline.getTime() !== newDeadline?.getTime()) {
      return { deadline: newDeadline ?? void 0 };
    }
    return {};
  };
  handleScheduledAtUpdate = (value, existingBundle) => {
    const newScheduledAt = value;
    if (!existingBundle.scheduledAt || existingBundle.scheduledAt.getTime() !== newScheduledAt?.getTime()) {
      return { scheduledAt: newScheduledAt ?? void 0 };
    }
    return {};
  };
  handleAssigneesUpdate = (value, existingBundle, operation, currentUpdates) => {
    const currentAssignees = currentUpdates.assignees || existingBundle.assignees || [];
    const newAssignees = this.processAssigneesOperation(
      currentAssignees,
      operation,
      value
    );
    if (!(0, import_node_util2.isDeepStrictEqual)(existingBundle.assignees, newAssignees)) {
      return { assignees: newAssignees };
    }
    return {};
  };
  handleMediaAssetsUpdate = (value, existingBundle, operation) => {
    const currentMediaAssets = existingBundle.mediaAssets || [];
    const newMediaAssets = this.processMediaAssetsOperation(
      currentMediaAssets,
      operation
    );
    if (!(0, import_node_util2.isDeepStrictEqual)(existingBundle.mediaAssets, newMediaAssets)) {
      return { mediaAssets: newMediaAssets };
    }
    return {};
  };
  handleScriptsUpdate = (value, existingBundle, operation, currentUpdates, userId) => {
    const currentScripts = existingBundle.scripts || [];
    const newScripts = this.processScriptsOperation(
      currentScripts,
      operation,
      userId
    );
    if (!(0, import_node_util2.isDeepStrictEqual)(existingBundle.scripts, newScripts)) {
      return { scripts: newScripts };
    }
    return {};
  };
  processAssigneesOperation(currentAssignees, operation, value) {
    const newAssignees = Array.isArray(value) ? value : [value];
    if (operation.op === import_database_models38.VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD) {
      const updatedAssignees = [...currentAssignees, ...newAssignees];
      this.checkForDuplicateAssignees(updatedAssignees);
      return updatedAssignees;
    } else if (operation.op === import_database_models38.VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE) {
      const keysToRemove = new Set(
        newAssignees.map((el) => `${el.userId}-${el.assigneeType}`)
      );
      const updatedAssignees = currentAssignees.filter(
        (el) => !keysToRemove.has(`${el.userId}-${el.assigneeType}`)
      );
      this.checkForDuplicateAssignees(updatedAssignees);
      return updatedAssignees;
    }
    return currentAssignees;
  }
  processMediaAssetsOperation(currentMediaAssets, operation) {
    const { op, value } = operation;
    if (op === import_database_models38.VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD) {
      return [
        ...currentMediaAssets,
        value
      ];
    }
    if (op === import_database_models38.VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE) {
      const mediaAssetToRemove = value;
      return currentMediaAssets.filter(
        (mediaAsset) => mediaAsset._id.toString() !== mediaAssetToRemove
      );
    }
    return currentMediaAssets;
  }
  processScriptsOperation(currentScripts, operation, userId) {
    const { op, value } = operation;
    if (op === import_database_models38.VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.ADD) {
      return [
        ...currentScripts,
        { ...value, createdBy: userId }
      ];
    }
    if (op === import_database_models38.VALID_PATCH_BROADCAST_BUNDLE_OPERATIONS.REMOVE) {
      const scriptToRemove = value;
      return currentScripts.filter(
        (script) => script._id.toString() !== scriptToRemove
      );
    }
    return currentScripts;
  }
  checkForDuplicateAssignees(assignees) {
    if (!assignees || assignees.length === 0) {
      return;
    }
    const seen = /* @__PURE__ */ new Set();
    for (const element of assignees) {
      const key = `${element.userId}-${element.assigneeType}`;
      if (seen.has(key)) {
        throw new import_http_errors22.UnprocessableEntityError(
          `Duplicate element found: userId ${element.userId} and type ${element.assigneeType}`
        );
      }
      seen.add(key);
    }
  }
};

// apps/story-api/src/core/v1/broadcastBundles/repositories/BroadcastBundleRepository.ts
var import_mongoose10 = __toESM(require("mongoose"));
var import_database_models39 = __toESM(require_dist3());
var import_audit21 = __toESM(require_dist5());
var BroadcastBundlesRepository = class extends import_audit21.AuditableRepository {
  constructor() {
    super(import_database_models39.BroadcastBundle);
  }
  async getBroadcastBundleById(id, session) {
    let query = this.model.findById(id);
    if (session) {
      query = query.session(session);
    }
    return await query.lean().exec();
  }
  async getBroadcastBundlesByStoryId(storyId) {
    return await this.model.find({ storyId: new import_mongoose10.default.Types.ObjectId(storyId) }).lean().exec();
  }
  /**
   * Find authorization-related fields for a broadcast bundle
   * Used by permission middleware to check ownership and status
   */
  async findAuthorizationFields(id) {
    const bundle = await this.model.findById(id).select("createdBy owner status").lean().exec();
    if (!bundle) {
      return {};
    }
    return {
      createdBy: bundle.createdBy,
      owner: bundle.owner,
      status: bundle.status
    };
  }
};

// apps/story-api/src/core/v1/programs/repositories/ProgramRepository.ts
var import_database_models40 = __toESM(require_dist3());
var import_audit22 = __toESM(require_dist5());
var ProgramRepository = class extends import_audit22.AuditableRepository {
  constructor() {
    super(import_database_models40.Program);
  }
  async findProgramById(id, session) {
    const query = import_database_models40.Program.findById(id);
    if (session) {
      query.session(session);
    }
    return query.exec();
  }
};

// apps/story-api/src/core/v1/rundownItems/repositories/RundownItemRepository.ts
var import_mongoose11 = __toESM(require("mongoose"));
var import_database_models41 = __toESM(require_dist3());
var import_audit23 = __toESM(require_dist5());
var RundownItemRepository = class extends import_audit23.AuditableRepository {
  constructor() {
    super(import_database_models41.RundownItem);
  }
  async getRundownItemsByBundleId(bundleId) {
    return await this.model.find({ bundleId: new import_mongoose11.default.Types.ObjectId(bundleId) }).lean().exec();
  }
};

// apps/story-api/src/api/v1/broadcastBundles/routers/BroadcastBundlesRouter.ts
var import_auth13 = __toESM(require_dist4());
var broadcastBundlesRepository = new BroadcastBundlesRepository();
var storyRepository4 = new StoryRepository();
var programRepository = new ProgramRepository();
var rundownItemRepository = new RundownItemRepository();
var broadcastBundlesService = new BroadcastBundlesService(
  broadcastBundlesRepository,
  storyRepository4,
  programRepository,
  rundownItemRepository
);
var broadcastBundlesController = new BroadcastBundlesController(
  broadcastBundlesService
);
var routerBroadcastBundles = import_express8.default.Router();
routerBroadcastBundles.use(authMiddleware);
routerBroadcastBundles.use(connectToMongo);
routerBroadcastBundles.use((0, import_auth13.attachDatabaseUser)());
routerBroadcastBundles.get(
  "/",
  (0, import_auth13.requireAbility)("read", "BroadcastBundle"),
  validateRequest({
    query: GetBroadcastBundlesSchema
  }),
  broadcastBundlesController.getBroadcastBundlesByStoryId
);
routerBroadcastBundles.post(
  "/",
  (0, import_auth13.requireAbility)("create", "BroadcastBundle"),
  validateRequest({ body: CreateBroadcastBundleSchema }),
  broadcastBundlesController.createBroadcastBundle
);
routerBroadcastBundles.get(
  "/:id",
  validateRequest({
    params: GetBroadcastBundleSchema
  }),
  (0, import_auth13.requireAbilityOn)(
    "read",
    "BroadcastBundle",
    (req) => broadcastBundlesRepository.findAuthorizationFields(req.params.id)
  ),
  broadcastBundlesController.getBroadcastBundleById
);
routerBroadcastBundles.patch(
  "/:id",
  validateRequest({
    params: GetBroadcastBundleSchema,
    body: PatchBroadcastBundleSchema
  }),
  (0, import_auth13.requireAbilityOn)(
    "update",
    "BroadcastBundle",
    (req) => broadcastBundlesRepository.findAuthorizationFields(req.params.id)
  ),
  broadcastBundlesController.patchBroadcastBundle
);
routerBroadcastBundles.get(
  "/:id/audit-history",
  validateRequest({ params: GetBroadcastBundleSchema }),
  broadcastBundlesController.getAuditHistory
);
routerBroadcastBundles.get(
  "/:id/version/:versionId",
  broadcastBundlesController.getDocumentAtVersion
);
routerBroadcastBundles.post(
  "/:id/revert/:versionId",
  broadcastBundlesController.revertToVersion
);
var BroadcastBundlesRouter_default = routerBroadcastBundles;

// apps/story-api/src/api/v1/comments/router/CommentRouter.ts
var import_express9 = __toESM(require("express"));

// apps/story-api/src/api/v1/comments/controllers/CommentController.ts
var import_http_errors23 = __toESM(require_dist());
var import_comments = __toESM(require_dist13());
var import_auth14 = __toESM(require_dist4());
var CommentController = class {
  constructor(commentService2, notificationService2) {
    this.commentService = commentService2;
    this.notificationService = notificationService2;
  }
  createComment = async (req, res) => {
    const userId = (0, import_auth14.getUserIdFromToken)(req);
    const commentData = req.locals.body;
    const comment = await this.commentService.createComment(
      commentData,
      userId
    );
    if (this.notificationService) {
      await this.notificationService.notifyCommentCreated(
        comment,
        commentData.entityType,
        commentData.entityId,
        userId
      );
    }
    const responseData = (0, import_comments.mapCommentResponse)(comment);
    res.status(import_http_errors23.HttpStatusCode.CREATED).send({ success: true, data: responseData });
  };
  getComment = async (req, res) => {
    const { commentId } = req.params;
    const comment = await this.commentService.getComment(commentId);
    const responseData = (0, import_comments.mapCommentResponse)(comment);
    res.status(import_http_errors23.HttpStatusCode.OK).send({ success: true, data: responseData });
  };
  getCommentsByEntity = async (req, res) => {
    const { entityType, entityId } = req.params;
    const limit = req.query.limit ? parseInt(req.query.limit) : void 0;
    const page = req.query.page ? parseInt(req.query.page) : void 0;
    const sortDirection = req.query.sortDirection;
    const replySortDirection = req.query.replySortDirection;
    const paginatedComments = await this.commentService.getCommentsByEntity(
      entityType,
      entityId,
      limit,
      page,
      sortDirection,
      replySortDirection
    );
    const responseData = (0, import_comments.mapPaginatedCommentsResponse)(paginatedComments);
    res.status(import_http_errors23.HttpStatusCode.OK).send({ success: true, data: responseData });
  };
  getReplies = async (req, res) => {
    const { commentId } = req.params;
    const limit = req.query.limit ? parseInt(req.query.limit) : void 0;
    const page = req.query.page ? parseInt(req.query.page) : void 0;
    const sortDirection = req.query.sortDirection;
    const paginatedReplies = await this.commentService.getReplies(
      commentId,
      limit,
      page,
      sortDirection
    );
    const responseData = (0, import_comments.mapPaginatedCommentsResponse)(paginatedReplies);
    res.status(import_http_errors23.HttpStatusCode.OK).send({ success: true, data: responseData });
  };
  patchComment = async (req, res) => {
    const userId = (0, import_auth14.getUserIdFromToken)(req);
    const { commentId } = req.params;
    const patchData = req.locals.body;
    const comment = await this.commentService.patchComment(
      commentId,
      patchData,
      userId,
      userId
    );
    if (this.notificationService) {
      await this.notificationService.notifyCommentMentions(comment, userId);
    }
    const responseData = (0, import_comments.mapCommentResponse)(comment);
    res.status(import_http_errors23.HttpStatusCode.OK).send({ success: true, data: responseData });
  };
  deleteComment = async (req, res) => {
    const userId = (0, import_auth14.getUserIdFromToken)(req);
    const { commentId } = req.params;
    const preserveAttachments = req.query.preserveAttachments === void 0 ? true : req.query.preserveAttachments === "true";
    await this.commentService.deleteComment(
      commentId,
      userId,
      preserveAttachments
    );
    res.status(import_http_errors23.HttpStatusCode.NO_CONTENT).send({ success: true, data: null });
  };
  searchComments = async (req, res) => {
    const queryData = req.locals.query;
    const paginatedComments = await this.commentService.searchComments(
      queryData.query,
      queryData.entityType,
      queryData.limit,
      queryData.page,
      queryData.sortDirection
    );
    const responseData = (0, import_comments.mapPaginatedCommentsResponse)(paginatedComments);
    res.status(import_http_errors23.HttpStatusCode.OK).send({ success: true, data: responseData });
  };
};

// apps/story-api/src/api/v1/comments/router/CommentRouter.ts
var import_comments2 = __toESM(require_dist13());
var import_cloud_services = __toESM(require_dist11());
var import_messaging2 = __toESM(require_dist10());

// apps/story-api/src/services/comment-notifications/PitchCommentRecipientResolver.ts
var PitchCommentRecipientResolver = class {
  constructor(pitchService3) {
    this.pitchService = pitchService3;
  }
  async resolveRecipients(pitchId, commenterId, mentionedUsers) {
    try {
      const pitch = await this.pitchService.getPitchById(pitchId);
      if (!pitch) {
        console.warn(`Pitch not found: ${pitchId}`);
        return [];
      }
      const recipients = [];
      if (commenterId === pitch.createdBy && pitch.approver) {
        recipients.push(pitch.approver);
      } else if (commenterId === pitch.approver && pitch.createdBy) {
        recipients.push(pitch.createdBy);
      }
      return recipients.filter(
        (recipientId) => recipientId !== commenterId && !mentionedUsers.includes(recipientId)
      );
    } catch (error) {
      console.error(
        `Error resolving pitch comment recipients for pitch ${pitchId}:`,
        error
      );
      return [];
    }
  }
};

// apps/story-api/src/services/comment-notifications/GenericCommentRecipientResolver.ts
var GenericCommentRecipientResolver = class {
  constructor(commentService2, entityType) {
    this.commentService = commentService2;
    this.entityType = entityType;
  }
  async resolveRecipients(entityId, commenterId, mentionedUsers) {
    try {
      const previousCommenters = await this.commentService.getUniqueCommentersByEntity(
        this.entityType,
        entityId
      );
      return previousCommenters.filter(
        (recipientId) => recipientId !== commenterId && !mentionedUsers.includes(recipientId)
      );
    } catch (error) {
      console.error(
        `Error resolving generic comment recipients for ${this.entityType} ${entityId}:`,
        error
      );
      return [];
    }
  }
};

// apps/story-api/src/services/comment-notifications/RecipientResolverFactory.ts
var import_database_models42 = __toESM(require_dist3());
var RecipientResolverFactory = class {
  constructor(pitchService3, commentService2) {
    this.pitchService = pitchService3;
    this.commentService = commentService2;
  }
  // Cache resolver instances for performance
  resolverCache = /* @__PURE__ */ new Map();
  /**
   * Gets the appropriate recipient resolver for the given entity type.
   * Returns cached instance if available for better performance.
   *
   * @param entityType - The type of entity (Pitch, Story, DistributionBundle, BroadcastBundle)
   * @returns The appropriate resolver instance
   */
  getResolver(entityType) {
    const cachedResolver = this.resolverCache.get(entityType);
    if (cachedResolver) {
      return cachedResolver;
    }
    let resolver;
    switch (entityType) {
      case import_database_models42.COMMENT_ENTITY_TYPE.PITCH:
        resolver = new PitchCommentRecipientResolver(this.pitchService);
        break;
      case import_database_models42.COMMENT_ENTITY_TYPE.STORY:
        resolver = new GenericCommentRecipientResolver(
          this.commentService,
          import_database_models42.COMMENT_ENTITY_TYPE.STORY
        );
        break;
      case import_database_models42.COMMENT_ENTITY_TYPE.DISTRIBUTION_BUNDLE:
        resolver = new GenericCommentRecipientResolver(
          this.commentService,
          import_database_models42.COMMENT_ENTITY_TYPE.DISTRIBUTION_BUNDLE
        );
        break;
      case import_database_models42.COMMENT_ENTITY_TYPE.BROADCAST_BUNDLE:
        resolver = new GenericCommentRecipientResolver(
          this.commentService,
          import_database_models42.COMMENT_ENTITY_TYPE.BROADCAST_BUNDLE
        );
        break;
      default:
        console.warn(
          `Unknown entity type: ${entityType}, using generic resolver`
        );
        resolver = new GenericCommentRecipientResolver(
          this.commentService,
          entityType
        );
    }
    this.resolverCache.set(entityType, resolver);
    return resolver;
  }
};

// apps/story-api/src/services/comment-notifications/CommentNotificationService.ts
var import_database_models43 = __toESM(require_dist3());
var CommentNotificationService = class {
  constructor(messageService3, recipientResolverFactory, metadataResolverFactory2) {
    this.messageService = messageService3;
    this.recipientResolverFactory = recipientResolverFactory;
    this.metadataResolverFactory = metadataResolverFactory2;
  }
  /**
   * Sends notifications when a comment is created.
   * Handles both COMMENT_CREATED and COMMENT_MENTIONED notifications.
   *
   * @param comment - The created comment
   * @param entityType - The type of entity commented on (Pitch, Story, etc.)
   * @param entityId - The ID of the entity commented on
   * @param commenterId - The ID of the user who created the comment
   */
  async notifyCommentCreated(comment, entityType, entityId, commenterId) {
    const mentionedUsers = comment.mentions || [];
    const metadata = await this.fetchMetadata(entityType, entityId);
    const recipients = await this.resolveRecipients(
      entityType,
      entityId,
      commenterId,
      mentionedUsers
    );
    const notificationMetadata = this.buildNotificationMetadata(metadata);
    await this.sendCreatedNotification(
      comment,
      commenterId,
      recipients,
      metadata.storyId,
      notificationMetadata
    );
    if (mentionedUsers.length > 0) {
      await this.sendMentionNotifications(
        comment,
        commenterId,
        metadata.storyId,
        notificationMetadata
      );
    }
  }
  /**
   * Builds notification metadata from resolved comment metadata.
   */
  buildNotificationMetadata(metadata) {
    if (!metadata.entitySlug) {
      return void 0;
    }
    return {
      entitySlug: metadata.entitySlug,
      parent: metadata.parent ? {
        entityId: metadata.parent.entityId,
        entityType: metadata.parent.entityType,
        entitySlug: metadata.parent.entitySlug
      } : void 0
    };
  }
  /**
   * Fetches metadata for the entity using the appropriate resolver.
   * Delegates to entity-specific resolvers via the factory pattern.
   *
   * @param entityType - The type of entity
   * @param entityId - The ID of the entity
   * @returns Metadata object with entity-specific fields
   */
  async fetchMetadata(entityType, entityId) {
    try {
      const resolver = this.metadataResolverFactory.getResolver(entityType);
      return await resolver.resolveMetadata(entityId);
    } catch (error) {
      console.error("Error fetching comment metadata:", error);
      return {};
    }
  }
  /**
   * Resolves recipients for the comment based on entity type and business rules.
   */
  async resolveRecipients(entityType, entityId, commenterId, mentionedUsers) {
    try {
      const resolver = this.recipientResolverFactory.getResolver(entityType);
      return await resolver.resolveRecipients(
        entityId,
        commenterId,
        mentionedUsers
      );
    } catch (error) {
      console.error("Error resolving comment recipients:", error);
      return [];
    }
  }
  /**
   * Sends COMMENT_CREATED notification to recipients.
   * Silent failure to avoid blocking comment creation.
   */
  async sendCreatedNotification(comment, commenterId, recipients, storyId, metadata) {
    try {
      const messageData = {
        eventType: import_database_models43.EVENT_TYPE.COMMENT_CREATED,
        comment,
        actionDoneBy: commenterId,
        additionalRecipients: recipients,
        storyId,
        metadata
      };
      await this.messageService.createMessage(messageData);
    } catch (error) {
      console.error("Error sending COMMENT_CREATED notification:", error);
    }
  }
  /**
   * Sends notifications when a comment is updated with new mentions.
   * Only sends COMMENT_MENTIONED notifications (not COMMENT_CREATED).
   *
   * Use this for patch/update operations where only mentions need notification.
   *
   * @param comment - The updated comment
   * @param userId - The ID of the user who updated the comment
   */
  async notifyCommentMentions(comment, userId) {
    const mentionedUsers = comment.mentions || [];
    if (mentionedUsers.length > 0) {
      const metadata = await this.fetchMetadata(
        comment.entityType,
        String(comment.entityId)
      );
      const notificationMetadata = this.buildNotificationMetadata(metadata);
      await this.sendMentionNotifications(
        comment,
        userId,
        metadata.storyId,
        notificationMetadata
      );
    }
  }
  /**
   * Sends COMMENT_MENTIONED notifications to all mentioned users.
   * Silent failure to avoid blocking comment creation/update.
   */
  async sendMentionNotifications(comment, commenterId, storyId, metadata) {
    try {
      const messageData = {
        eventType: import_database_models43.EVENT_TYPE.COMMENT_MENTIONED,
        comment,
        actionDoneBy: commenterId,
        storyId,
        metadata
      };
      await this.messageService.createMessage(messageData);
    } catch (error) {
      console.error("Error sending COMMENT_MENTIONED notifications:", error);
    }
  }
};

// apps/story-api/src/services/comment-notifications/CommentMetadataResolverFactory.ts
var import_database_models46 = __toESM(require_dist3());

// apps/story-api/src/services/comment-notifications/StoryCommentMetadataResolver.ts
var import_database_models44 = __toESM(require_dist3());
var StoryCommentMetadataResolver = class {
  /**
   * Fetches story metadata including the slug.
   *
   * @param entityId - The ID of the story entity
   * @returns Promise resolving to metadata with entitySlug
   */
  async resolveMetadata(entityId) {
    try {
      const story = await import_database_models44.Story.findById(entityId).select("slug").lean();
      return {
        entitySlug: story?.slug || ""
      };
    } catch (error) {
      console.error(`Error fetching metadata for story ${entityId}:`, error);
      return {};
    }
  }
};

// apps/story-api/src/services/comment-notifications/PitchCommentMetadataResolver.ts
var import_database_models45 = __toESM(require_dist3());
var PitchCommentMetadataResolver = class {
  /**
   * Fetches pitch metadata including the slug.
   *
   * @param entityId - The ID of the pitch entity
   * @returns Promise resolving to metadata with entitySlug
   */
  async resolveMetadata(entityId) {
    try {
      const pitch = await import_database_models45.Pitch.findById(entityId).select("slug").lean();
      return {
        entitySlug: pitch?.slug || ""
      };
    } catch (error) {
      console.error(`Error fetching metadata for pitch ${entityId}:`, error);
      return {};
    }
  }
};

// apps/story-api/src/services/comment-notifications/BundleCommentMetadataResolver.ts
var BundleCommentMetadataResolver = class {
  /**
   * @param bundleModel - Mongoose model for the bundle entity (DistributionBundle or BroadcastBundle)
   */
  constructor(bundleModel) {
    this.bundleModel = bundleModel;
  }
  /**
   * Fetches bundle metadata including title, storyId, and parent story info.
   *
   * @param entityId - The ID of the bundle entity
   * @returns Promise resolving to metadata with storyId, entitySlug, and parent info
   */
  async resolveMetadata(entityId) {
    try {
      const bundle = await this.bundleModel.findById(entityId).select("storyId title").populate("story", "slug").lean();
      if (!bundle) {
        return {};
      }
      const storyId = bundle.storyId?.toString();
      return {
        storyId,
        entitySlug: bundle.title,
        parent: storyId ? {
          entityId: storyId,
          entityType: "Story",
          entitySlug: bundle.story?.slug || ""
        } : void 0
      };
    } catch (error) {
      console.error(`Error fetching metadata for bundle ${entityId}:`, error);
      return {};
    }
  }
};

// apps/story-api/src/services/comment-notifications/CommentMetadataResolverFactory.ts
var CommentMetadataResolverFactory = class {
  resolverCache;
  constructor() {
    this.resolverCache = /* @__PURE__ */ new Map();
  }
  /**
   * Returns the appropriate metadata resolver for the given entity type.
   * Uses caching to avoid creating multiple instances of the same resolver.
   *
   * @param entityType - The type of entity being commented on
   * @returns Metadata resolver instance for the entity type
   * @throws Error if entity type is not supported
   */
  getResolver(entityType) {
    const cachedResolver = this.resolverCache.get(entityType);
    if (cachedResolver) {
      return cachedResolver;
    }
    let resolver;
    switch (entityType) {
      case import_database_models46.COMMENT_ENTITY_TYPE.STORY:
        resolver = new StoryCommentMetadataResolver();
        break;
      case import_database_models46.COMMENT_ENTITY_TYPE.PITCH:
        resolver = new PitchCommentMetadataResolver();
        break;
      case import_database_models46.COMMENT_ENTITY_TYPE.DISTRIBUTION_BUNDLE:
        resolver = new BundleCommentMetadataResolver(import_database_models46.DistributionBundle);
        break;
      case import_database_models46.COMMENT_ENTITY_TYPE.BROADCAST_BUNDLE:
        resolver = new BundleCommentMetadataResolver(import_database_models46.BroadcastBundle);
        break;
      default:
        throw new Error(
          `No metadata resolver available for entity type: ${entityType}`
        );
    }
    this.resolverCache.set(entityType, resolver);
    return resolver;
  }
  /**
   * Clears the resolver cache.
   * Useful for testing or when resolvers need to be recreated.
   */
  clearCache() {
    this.resolverCache.clear();
  }
};

// apps/story-api/src/api/v1/comments/router/CommentRouter.ts
var import_auth15 = __toESM(require_dist4());
var routerComments = import_express9.default.Router();
var commentRepository = new import_comments2.CommentRepository();
var s3FileService = (0, import_cloud_services.createS3FileService)({
  AWS_REGION: config.s3BucketRegion,
  AWS_ACCESS_KEY_ID: config.awsAccessKeyId,
  AWS_SECRET_ACCESS_KEY: config.awsSecretAccessKey
});
var entityAttachmentService = new import_comments2.EntityAttachmentService(logger);
var messageRepository2 = new import_messaging2.MessageRepository();
var commentMessageFactory = new import_messaging2.CommentMessageFactory(
  config.getDeliveryChannelsForEvent
);
var messageHookFactory2 = new import_messaging2.MessageHookFactory([commentMessageFactory]);
var messageService2 = new import_messaging2.MessageService(
  messageRepository2,
  messageHookFactory2,
  logger
);
var commentService = new import_comments2.CommentService(
  commentRepository,
  s3FileService,
  config.s3Bucket,
  logger,
  entityAttachmentService
);
var pitchRepository2 = new PitchRepository();
var storyRepository5 = new StoryRepository();
var storyService3 = new StoryService(storyRepository5);
var pitchService2 = new PitchService(
  pitchRepository2,
  messageService2,
  storyService3
);
var resolverFactory = new RecipientResolverFactory(
  pitchService2,
  commentService
);
var metadataResolverFactory = new CommentMetadataResolverFactory();
var notificationService = new CommentNotificationService(
  messageService2,
  resolverFactory,
  metadataResolverFactory
);
var commentController = new CommentController(
  commentService,
  notificationService
);
routerComments.use(authMiddleware);
routerComments.use(connectToMongo);
routerComments.use((0, import_auth15.attachDatabaseUser)());
routerComments.get(
  "/search",
  (0, import_auth15.requireAbility)("read", "Comment"),
  validateRequest({ query: import_comments2.SearchCommentsSchema }),
  commentController.searchComments
);
routerComments.post(
  "/",
  (0, import_auth15.requireAbility)("create", "Comment"),
  validateRequest({ body: import_comments2.CreateCommentSchema }),
  commentController.createComment
);
routerComments.get(
  "/entity/:entityType/:entityId",
  commentController.getCommentsByEntity
);
routerComments.get(
  "/:commentId",
  (0, import_auth15.requireAbilityOn)(
    "read",
    "Comment",
    (req) => commentRepository.findAuthorizationFields(req.params.commentId)
  ),
  commentController.getComment
);
routerComments.get("/:commentId/replies", commentController.getReplies);
routerComments.patch(
  "/:commentId",
  validateRequest({ body: import_comments2.PatchCommentSchema }),
  (0, import_auth15.requireAbilityOn)(
    "update",
    "Comment",
    (req) => commentRepository.findAuthorizationFields(req.params.commentId)
  ),
  commentController.patchComment
);
routerComments.delete(
  "/:commentId",
  (0, import_auth15.requireAbilityOn)(
    "delete",
    "Comment",
    (req) => commentRepository.findAuthorizationFields(req.params.commentId)
  ),
  commentController.deleteComment
);
var CommentRouter_default = routerComments;

// apps/story-api/src/api/v1/files/router/FileRouter.ts
var import_express10 = __toESM(require("express"));
var import_multer = __toESM(require("multer"));

// apps/story-api/src/api/v1/files/controllers/FileController.ts
var import_http_errors24 = __toESM(require_dist());
var FileController = class {
  constructor(fileService2) {
    this.fileService = fileService2;
  }
  uploadFile = async (req, res) => {
    if (!req.file) {
      throw new Error("No file uploaded");
    }
    const fileMetadata = await this.fileService.uploadFile(
      req.file.buffer,
      req.file.originalname,
      req.file.mimetype
    );
    res.status(import_http_errors24.HttpStatusCode.OK).send({
      success: true,
      data: fileMetadata
    });
  };
  downloadFile = async (req, res) => {
    const { fileId } = req.params;
    const decodedFileId = decodeURIComponent(fileId);
    const { stream, contentType, contentLength, filename } = await this.fileService.downloadFile(decodedFileId);
    if (contentType) {
      res.setHeader("Content-Type", contentType);
    }
    if (contentLength) {
      res.setHeader("Content-Length", contentLength);
    }
    res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
    stream.pipe(res);
  };
  deleteFile = async (req, res) => {
    const { fileId } = req.params;
    const decodedFileId = decodeURIComponent(fileId);
    await this.fileService.deleteFile(decodedFileId);
    res.status(import_http_errors24.HttpStatusCode.NO_CONTENT).send();
  };
};

// apps/story-api/src/api/v1/files/services/FileService.ts
var import_crypto = require("crypto");
var import_http_errors25 = __toESM(require_dist());
var FileService = class {
  constructor(fileStorageService, storageBucket) {
    this.fileStorageService = fileStorageService;
    this.storageBucket = storageBucket;
  }
  async uploadFile(fileBuffer, originalFilename, mimeType) {
    const uniqueFilename = `${(0, import_crypto.randomUUID)()}-${originalFilename}`;
    const storageKey = `uploads/${uniqueFilename}`;
    await this.fileStorageService.uploadFile(
      this.storageBucket,
      storageKey,
      fileBuffer,
      mimeType
    );
    return {
      fileId: storageKey,
      name: originalFilename,
      contentType: mimeType,
      size: fileBuffer.length
    };
  }
  async downloadFile(fileId) {
    const storageKey = fileId;
    try {
      const { stream, contentType, contentLength } = await this.fileStorageService.getFileStream(
        this.storageBucket,
        storageKey
      );
      const filename = storageKey.split("/").pop() || "download";
      return {
        stream,
        contentType,
        contentLength,
        filename
      };
    } catch {
      throw new import_http_errors25.NotFoundError("File not found");
    }
  }
  async deleteFile(storageKey) {
    await this.fileStorageService.deleteFile(this.storageBucket, storageKey);
  }
};

// apps/story-api/src/middlewares/FileUploadMiddleware.ts
var import_http_errors26 = __toESM(require_dist());
var requireFile = (req, res, next) => {
  if (!req.file) {
    res.status(import_http_errors26.HttpStatusCode.BAD_REQUEST).send({
      success: false,
      message: "No file provided"
    });
    return;
  }
  next();
};

// apps/story-api/src/api/v1/files/router/FileRouter.ts
var import_cloud_services2 = __toESM(require_dist11());
var routerFiles = import_express10.default.Router();
var s3FileService2 = (0, import_cloud_services2.createS3FileService)({
  AWS_REGION: config.s3BucketRegion,
  AWS_ACCESS_KEY_ID: config.awsAccessKeyId,
  AWS_SECRET_ACCESS_KEY: config.awsSecretAccessKey
});
var fileService = new FileService(s3FileService2, config.s3Bucket);
var fileController = new FileController(fileService);
var upload = (0, import_multer.default)({
  storage: import_multer.default.memoryStorage(),
  limits: {
    fileSize: 1024 * 1024 * 1024
    // 1GB max file size
  }
});
routerFiles.use(authMiddleware);
routerFiles.post(
  "/upload",
  upload.single("file"),
  requireFile,
  fileController.uploadFile
);
routerFiles.get("/:fileId/download", fileController.downloadFile);
routerFiles.delete("/:fileId", fileController.deleteFile);
var FileRouter_default = routerFiles;

// apps/story-api/src/api/v1/linkPreview/router/LinkPreviewRouter.ts
var import_express11 = __toESM(require("express"));

// apps/story-api/src/api/v1/linkPreview/controllers/LinkPreviewController.ts
var import_http_errors27 = __toESM(require_dist());
var LinkPreviewController = class {
  constructor(linkPreviewService2) {
    this.linkPreviewService = linkPreviewService2;
  }
  getLinkPreview = async (req, res) => {
    const { urls } = req.locals.query;
    const previews = await Promise.all(
      urls.map(async (url) => {
        const preview = await this.linkPreviewService.getLinkPreview(url);
        return { url, preview };
      })
    );
    res.status(import_http_errors27.HttpStatusCode.OK).send({
      success: true,
      data: previews
    });
  };
};

// apps/story-api/src/core/v1/linkPreview/services/LinkPreviewService.ts
var import_axios3 = __toESM(require("axios"));
var cheerio = __toESM(require("cheerio"));
var import_link_preview_js = require("link-preview-js");
var LinkPreviewService = class {
  async getLinkPreview(url) {
    try {
      const response = await import_axios3.default.get(url, {
        timeout: 1e4,
        maxRedirects: 5
      });
      const html = response.data;
      const headers = response.headers;
      const customResult = this.parseWithCheerio(html);
      const libraryResult = await this.parseWithLibrary(html, url, headers);
      const mergedResult = this.mergeResults(customResult, libraryResult);
      logger.info("Successfully extracted link preview", {
        url,
        extractedFields: Object.keys(mergedResult),
        customFields: Object.keys(customResult),
        libraryFields: Object.keys(libraryResult)
      });
      return mergedResult;
    } catch (error) {
      logger.error("Failed to fetch link preview", {
        url,
        error: error instanceof Error ? error.message : "Unknown error"
      });
      return {};
    }
  }
  /**
   * Parse HTML using custom cheerio logic
   */
  parseWithCheerio(html) {
    const $ = cheerio.load(html);
    const result = {};
    const title = this.extractTitle($);
    if (title)
      result.title = title;
    const description = this.extractDescription($);
    if (description)
      result.description = description;
    const image = this.extractImage($);
    if (image)
      result.image = image;
    const creator = this.extractCreator($);
    if (creator)
      result.creator = creator;
    const publishedDate = this.extractPublishedDate($);
    if (publishedDate)
      result.publishedDate = publishedDate;
    return result;
  }
  /**
   * Parse HTML using link-preview-js library
   */
  async parseWithLibrary(html, url, headers) {
    try {
      const data = await (0, import_link_preview_js.getPreviewFromContent)({
        data: html,
        url,
        headers
      });
      const result = {};
      if (data.title)
        result.title = data.title;
      if (data.description)
        result.description = data.description;
      if (data.images?.[0])
        result.image = data.images[0];
      if (data.siteName)
        result.creator = data.siteName;
      return result;
    } catch (error) {
      logger.warn("Library parsing failed, using custom only", {
        url,
        error: error instanceof Error ? error.message : "Unknown error"
      });
      return {};
    }
  }
  /**
   * Merge results from both implementations
   * Prefer custom values, fallback to library values
   */
  mergeResults(custom, library) {
    const merged = {};
    const title = custom.title || library.title;
    if (title)
      merged.title = title;
    const description = custom.description || library.description;
    if (description)
      merged.description = description;
    const image = custom.image || library.image;
    if (image)
      merged.image = image;
    const creator = custom.creator || library.creator;
    if (creator)
      merged.creator = creator;
    if (custom.publishedDate)
      merged.publishedDate = custom.publishedDate;
    return merged;
  }
  extractTitle($) {
    return this.getMetaTag($, "og:title") || this.getMetaTag($, "twitter:title") || $("title").text().trim() || null;
  }
  extractDescription($) {
    return this.getMetaTag($, "og:description") || this.getMetaTag($, "twitter:description") || this.getMetaTag($, "description");
  }
  extractImage($) {
    return this.getMetaTag($, "og:image") || this.getMetaTag($, "twitter:image");
  }
  extractCreator($) {
    return this.getMetaTag($, "og:site_name") || this.getMetaTag($, "twitter:site") || this.getMetaTag($, "twitter:creator");
  }
  extractPublishedDate($) {
    return this.getMetaTag($, "article:published_time") || this.getMetaTag($, "og:article:published_time") || this.getMetaTag($, "video:release_date") || this.getItemProp($, "uploadDate") || this.getItemProp($, "datePublished");
  }
  getMetaTag($, property) {
    const content = $(`meta[property="${property}"]`).attr("content") || $(`meta[name="${property}"]`).attr("content");
    return content?.trim() || null;
  }
  getItemProp($, itemprop) {
    const content = $(`meta[itemprop="${itemprop}"]`).attr("content");
    return content?.trim() || null;
  }
};

// apps/story-api/src/core/v1/linkPreview/dtos/GetLinkPreviewDto.ts
var import_zod31 = require("zod");
var urlSchema = import_zod31.z.string({
  required_error: "URL is required",
  invalid_type_error: "URL must be a string"
}).url("Invalid URL format").min(1, "URL cannot be empty");
var GetLinkPreviewSchema = import_zod31.z.object({
  urls: import_zod31.z.union([
    urlSchema,
    import_zod31.z.array(urlSchema).min(1, "At least one URL is required")
  ]).transform((val) => Array.isArray(val) ? val : [val])
});

// apps/story-api/src/api/v1/linkPreview/router/LinkPreviewRouter.ts
var routerLinkPreview = import_express11.default.Router();
var linkPreviewService = new LinkPreviewService();
var linkPreviewController = new LinkPreviewController(linkPreviewService);
routerLinkPreview.use(authMiddleware);
routerLinkPreview.get(
  "/",
  validateRequest({ query: GetLinkPreviewSchema }),
  linkPreviewController.getLinkPreview
);
var LinkPreviewRouter_default = routerLinkPreview;

// apps/story-api/src/api/v1/auth/router/AuthRouter.ts
var import_express12 = __toESM(require("express"));

// apps/story-api/src/api/v1/auth/controllers/AuthController.ts
var import_http_errors28 = __toESM(require_dist());
var import_auth16 = __toESM(require_dist4());
var AuthController = class {
  getMyPermissions = async (req, res, next) => {
    try {
      const authReq = req;
      if (!authReq.user) {
        res.status(import_http_errors28.HttpStatusCode.UNAUTHORIZED).send({
          success: false,
          message: "User not authenticated"
        });
        return;
      }
      const permissions = await import_auth16.UserPermissionsService.getUserPermissions(
        authReq.user
      );
      res.status(import_http_errors28.HttpStatusCode.OK).send({ success: true, data: permissions });
    } catch (error) {
      next(
        new import_http_errors28.InternalServerError(
          "Error retrieving user permissions",
          error instanceof Error ? error.message : "Unknown error"
        )
      );
    }
  };
};

// apps/story-api/src/api/v1/auth/router/AuthRouter.ts
var import_auth17 = __toESM(require_dist4());
var routerAuth = import_express12.default.Router();
var authController = new AuthController();
routerAuth.use(authMiddleware);
routerAuth.use(connectToMongo);
routerAuth.use((0, import_auth17.attachDatabaseUser)());
routerAuth.get("/me/permissions", authController.getMyPermissions);
var AuthRouter_default = routerAuth;

// apps/story-api/src/api/v1/users/router/UserRouter.ts
var import_express13 = __toESM(require("express"));

// apps/story-api/src/api/v1/users/controllers/UserController.ts
var import_http_errors29 = __toESM(require_dist());
var UserController = class {
  constructor(userService2) {
    this.userService = userService2;
  }
  getUsers = async (req, res, next) => {
    try {
      const query = req.locals.query;
      const data = await this.userService.getUsers(query);
      res.status(import_http_errors29.HttpStatusCode.OK).send({ success: true, data });
    } catch (error) {
      next(error);
    }
  };
  getUserByAmppId = async (req, res, next) => {
    try {
      const params = req.locals.params;
      const { amppId } = params;
      const user = await this.userService.getUserByAmppId(amppId);
      res.status(import_http_errors29.HttpStatusCode.OK).send({ success: true, data: user });
    } catch (error) {
      next(error);
    }
  };
  createUser = async (req, res, next) => {
    try {
      const userData = req.locals.body;
      const user = await this.userService.createUser(userData);
      res.status(import_http_errors29.HttpStatusCode.CREATED).send({ success: true, data: user });
    } catch (error) {
      next(error);
    }
  };
  updateUser = async (req, res, next) => {
    try {
      const params = req.locals.params;
      const body = req.locals.body;
      const { amppId } = params;
      const user = await this.userService.updateUser(amppId, body);
      res.status(import_http_errors29.HttpStatusCode.OK).send({ success: true, data: user });
    } catch (error) {
      next(error);
    }
  };
  deleteUser = async (req, res, next) => {
    try {
      const params = req.locals.params;
      const { amppId } = params;
      await this.userService.deleteUser(amppId);
      res.status(import_http_errors29.HttpStatusCode.NO_CONTENT).send();
    } catch (error) {
      next(error);
    }
  };
};

// apps/story-api/src/api/v1/users/router/UserRouter.ts
var import_users2 = __toESM(require_dist7());
var import_auth18 = __toESM(require_dist4());
var routerUsers = import_express13.default.Router();
var userRepository = new import_users2.UserRepository();
var userService = new import_users2.UserService(userRepository);
var userController = new UserController(userService);
routerUsers.use(authMiddleware);
routerUsers.use(connectToMongo);
routerUsers.use((0, import_auth18.attachDatabaseUser)());
routerUsers.get(
  "/",
  (0, import_auth18.requireAbility)("read", "User"),
  validateRequest({ query: import_users2.GetUsersSchema }),
  userController.getUsers
);
routerUsers.get(
  "/:amppId",
  (0, import_auth18.requireAbility)("read", "User"),
  validateRequest({ params: import_users2.GetUserByAmppIdSchema }),
  userController.getUserByAmppId
);
routerUsers.post(
  "/",
  (0, import_auth18.requireAbility)("manage", "User"),
  validateRequest({ body: import_users2.CreateUserSchema }),
  userController.createUser
);
routerUsers.put(
  "/:amppId",
  (0, import_auth18.requireAbility)("manage", "User"),
  validateRequest({ params: import_users2.GetUserByAmppIdSchema, body: import_users2.UpdateUserSchema }),
  userController.updateUser
);
routerUsers.delete(
  "/:amppId",
  (0, import_auth18.requireAbility)("manage", "User"),
  validateRequest({ params: import_users2.GetUserByAmppIdSchema }),
  userController.deleteUser
);
var UserRouter_default = routerUsers;

// apps/story-api/src/api/v1/teams/router/TeamRouter.ts
var import_express14 = __toESM(require("express"));

// apps/story-api/src/api/v1/teams/controllers/TeamController.ts
var import_http_errors30 = __toESM(require_dist());
var TeamController = class {
  constructor(teamService2) {
    this.teamService = teamService2;
  }
  getTeams = async (req, res, next) => {
    try {
      const query = req.locals.query;
      const data = await this.teamService.getTeams(query);
      res.status(import_http_errors30.HttpStatusCode.OK).send({ success: true, data });
    } catch (error) {
      next(error);
    }
  };
  getTeamById = async (req, res, next) => {
    try {
      const params = req.locals.params;
      const { id } = params;
      const team = await this.teamService.getTeamById(id);
      res.status(import_http_errors30.HttpStatusCode.OK).send({ success: true, data: team });
    } catch (error) {
      next(error);
    }
  };
  createTeam = async (req, res, next) => {
    try {
      const teamData = req.locals.body;
      const team = await this.teamService.createTeam(teamData);
      res.status(import_http_errors30.HttpStatusCode.CREATED).send({ success: true, data: team });
    } catch (error) {
      next(error);
    }
  };
  updateTeam = async (req, res, next) => {
    try {
      const params = req.locals.params;
      const body = req.locals.body;
      const { id } = params;
      const team = await this.teamService.updateTeam(id, body);
      res.status(import_http_errors30.HttpStatusCode.OK).send({ success: true, data: team });
    } catch (error) {
      next(error);
    }
  };
  deleteTeam = async (req, res, next) => {
    try {
      const params = req.locals.params;
      const { id } = params;
      await this.teamService.deleteTeam(id);
      res.status(import_http_errors30.HttpStatusCode.NO_CONTENT).send();
    } catch (error) {
      next(error);
    }
  };
  getTeamMembers = async (req, res, next) => {
    try {
      const params = req.locals.params;
      const { id } = params;
      const members = await this.teamService.getTeamMembers(id);
      res.status(import_http_errors30.HttpStatusCode.OK).send({ success: true, data: members });
    } catch (error) {
      next(error);
    }
  };
  addMember = async (req, res, next) => {
    try {
      const params = req.locals.params;
      const body = req.locals.body;
      const { id: teamId } = params;
      const { userId } = body;
      await this.teamService.addMember(teamId, userId);
      res.status(import_http_errors30.HttpStatusCode.OK).send({ success: true });
    } catch (error) {
      next(error);
    }
  };
  removeMember = async (req, res, next) => {
    try {
      const params = req.locals.params;
      const body = req.locals.body;
      const { id: teamId } = params;
      const { userId } = body;
      await this.teamService.removeMember(teamId, userId);
      res.status(import_http_errors30.HttpStatusCode.OK).send({ success: true });
    } catch (error) {
      next(error);
    }
  };
};

// apps/story-api/src/api/v1/teams/router/TeamRouter.ts
var import_teams2 = __toESM(require_dist8());
var import_auth19 = __toESM(require_dist4());
var routerTeams = import_express14.default.Router();
var teamRepository = new import_teams2.TeamRepository();
var teamService = new import_teams2.TeamService(teamRepository);
var teamController = new TeamController(teamService);
routerTeams.use(authMiddleware);
routerTeams.use(connectToMongo);
routerTeams.use((0, import_auth19.attachDatabaseUser)());
routerTeams.get(
  "/",
  (0, import_auth19.requireAbility)("read", "Team"),
  validateRequest({ query: import_teams2.GetTeamsSchema }),
  teamController.getTeams
);
routerTeams.get(
  "/:id",
  (0, import_auth19.requireAbility)("read", "Team"),
  validateRequest({ params: import_teams2.GetTeamSchema }),
  teamController.getTeamById
);
routerTeams.post(
  "/",
  (0, import_auth19.requireAbility)("manage", "Team"),
  validateRequest({ body: import_teams2.CreateTeamSchema }),
  teamController.createTeam
);
routerTeams.put(
  "/:id",
  (0, import_auth19.requireAbility)("manage", "Team"),
  validateRequest({ params: import_teams2.GetTeamSchema, body: import_teams2.UpdateTeamSchema }),
  teamController.updateTeam
);
routerTeams.delete(
  "/:id",
  (0, import_auth19.requireAbility)("manage", "Team"),
  validateRequest({ params: import_teams2.GetTeamSchema }),
  teamController.deleteTeam
);
routerTeams.get(
  "/:id/members",
  (0, import_auth19.requireAbility)("read", "TeamMember"),
  validateRequest({ params: import_teams2.GetTeamSchema }),
  teamController.getTeamMembers
);
routerTeams.post(
  "/:id/members",
  validateRequest({ params: import_teams2.GetTeamSchema, body: import_teams2.TeamMemberSchema }),
  (0, import_auth19.requireAbilityOn)("add", "TeamMember", (req) => ({ teamId: req.params.id })),
  teamController.addMember
);
routerTeams.delete(
  "/:id/members",
  validateRequest({ params: import_teams2.GetTeamSchema, body: import_teams2.TeamMemberSchema }),
  (0, import_auth19.requireAbilityOn)("remove", "TeamMember", (req) => ({
    teamId: req.params.id
  })),
  teamController.removeMember
);
var TeamRouter_default = routerTeams;

// apps/story-api/src/api/v1/ai/routers/AiRouter.ts
var import_express15 = __toESM(require("express"));

// apps/story-api/src/api/v1/ai/controllers/AiController.ts
var import_http_errors31 = __toESM(require_dist());
var import_ai_service2 = __toESM(require_dist9());
var AiController = class {
  constructor(llmService) {
    this.llmService = llmService;
  }
  summarize = async (req, res, next) => {
    try {
      const requestData = req.locals.body;
      const payload = {
        inputText: requestData.inputText,
        taskType: import_ai_service2.LLMTaskType.SUMMARIZE
      };
      const response = await this.llmService.process(payload);
      res.status(import_http_errors31.HttpStatusCode.OK).send({
        success: true,
        data: response.data,
        metadata: response.metadata
      });
    } catch (error) {
      next(
        new import_http_errors31.InternalServerError(
          `Failed to generate summary: ${error instanceof Error ? error.message : "Unknown error"}`
        )
      );
    }
  };
  generateStory = async (req, res, next) => {
    try {
      const requestData = req.locals.body;
      const payload = {
        inputText: requestData.inputText,
        taskType: import_ai_service2.LLMTaskType.GENERATE_STORY
      };
      const response = await this.llmService.process(payload);
      res.status(import_http_errors31.HttpStatusCode.OK).send({
        success: true,
        data: response.data,
        metadata: response.metadata
      });
    } catch (error) {
      next(
        new import_http_errors31.InternalServerError(
          `Failed to generate story: ${error instanceof Error ? error.message : "Unknown error"}`
        )
      );
    }
  };
  extractTags = async (req, res, next) => {
    try {
      const requestData = req.locals.body;
      const payload = {
        inputText: requestData.inputText,
        taskType: import_ai_service2.LLMTaskType.EXTRACT_TAGS
      };
      const response = await this.llmService.process(payload);
      res.status(import_http_errors31.HttpStatusCode.OK).send({
        success: true,
        data: response.data,
        metadata: response.metadata
      });
    } catch (error) {
      next(
        new import_http_errors31.InternalServerError(
          `Failed to extract tags: ${error instanceof Error ? error.message : "Unknown error"}`
        )
      );
    }
  };
};

// apps/story-api/src/api/v1/ai/dtos/AiRequestDto.ts
var import_zod32 = require("zod");
var BaseAiRequestSchema = import_zod32.z.object({
  inputText: import_zod32.z.string().min(Number(process.env.LLM_MIN_INPUT_TEXT_LENGTH) || 5, `Input text is too short, minimum length is ${Number(process.env.LLM_MIN_INPUT_TEXT_LENGTH) || 5} characters`).max(Number(process.env.LLM_MAX_INPUT_TEXT_LENGTH) || 1e3, `Input text is too long, maximum length is ${Number(process.env.LLM_MAX_INPUT_TEXT_LENGTH) || 1e3} characters`).transform((val) => val.trim())
  // Trim whitespace during validation
});
var SummarizeRequestSchema = BaseAiRequestSchema;
var StoryRequestSchema = BaseAiRequestSchema;
var TagsRequestSchema = BaseAiRequestSchema;

// apps/story-api/src/api/v1/ai/routers/AiRouter.ts
var import_ai_service3 = __toESM(require_dist9());
var routerAi = import_express15.default.Router();
var aiService = import_ai_service3.defaultBedrockService;
var aiController = new AiController(aiService);
routerAi.post(
  "/summarize",
  validateRequest({ body: SummarizeRequestSchema }),
  aiController.summarize
);
routerAi.post(
  "/story",
  validateRequest({ body: StoryRequestSchema }),
  aiController.generateStory
);
routerAi.post(
  "/tags",
  validateRequest({ body: TagsRequestSchema }),
  aiController.extractTags
);
var AiRouter_default = routerAi;

// apps/story-api/src/router/v1/Router.ts
var router = import_express16.default.Router();
router.use("/healthcheck", HealthcheckRouter_default);
router.use("/auth", AuthRouter_default);
router.use("/pitches", PitchRouter_default);
router.use("/stories", StoryRouter_default);
router.use("/folders", FolderRouter_default);
router.use("/pages", PageRouter_default);
router.use("/distribution-bundles", DistributionBundlesRouter_default);
router.use("/broadcast-bundles", BroadcastBundlesRouter_default);
router.use("/comments", CommentRouter_default);
router.use("/files", FileRouter_default);
router.use("/link-preview", LinkPreviewRouter_default);
router.use("/users", UserRouter_default);
router.use("/teams", TeamRouter_default);
router.use("/ai", AiRouter_default);
router.use("/", FramelightRouter_default);
var Router_default = router;

// apps/story-api/src/router/v2/Router.ts
var import_express18 = __toESM(require("express"));

// apps/story-api/src/api/v2/healthcheck/router/HealthcheckRouter.ts
var import_express17 = __toESM(require("express"));
var import_http_errors32 = __toESM(require_dist());
var routerHealthcheck2 = import_express17.default.Router();
routerHealthcheck2.get("/", (_req, res) => {
  res.status(import_http_errors32.HttpStatusCode.OK).json({ message: "OK" });
});
var HealthcheckRouter_default2 = routerHealthcheck2;

// apps/story-api/src/router/v2/Router.ts
var router2 = import_express18.default.Router();
router2.use("/healthcheck", HealthcheckRouter_default2);
var Router_default2 = router2;

// apps/story-api/src/app.ts
var import_dayjs10 = __toESM(require("dayjs"));
var import_utc = __toESM(require("dayjs/plugin/utc"));
var import_cors = __toESM(require("cors"));
import_dayjs10.default.extend(import_utc.default);
var app = (0, import_express19.default)();
app.use((0, import_cors.default)());
app.use(httpLogger);
app.use(import_express19.default.json());
app.get("/api/v1/story-service/swagger/swagger.json", (req, res) => {
  res.json(v1Spec);
});
app.get("/api/v2/story-service/swagger/swagger.json", (req, res) => {
  res.json(v2Spec);
});
app.use(
  "/api/v1/story-service/docs",
  import_swagger_ui_express.default.serve,
  import_swagger_ui_express.default.setup(null, swaggerOptions)
);
app.use(`/api/v1/story-service`, Router_default);
app.use(`/api/v2/story-service`, Router_default2);
app.use(ErrorMiddleware_default);
var app_default = app;

// apps/story-api/src/index.ts
app_default.listen(config.port, () => {
  logger.info(`Server running on port ${config.port}`);
});
//# sourceMappingURL=index.js.map
