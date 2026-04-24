class AppError extends Error {
  public readonly statusCode: number;
  public readonly errorCode: string;
  public readonly timestamp: Date;
  public readonly metadata: Record<string, unknown>;

  constructor(
    message: string,
    statusCode: number = 500,
    options?: {
      errorCode?: string;
      metadata?: Record<string, unknown>;
    }
  ) {
    super(message);

    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.errorCode = options?.errorCode ?? this.defaultErrorCode(statusCode);
    this.timestamp = new Date();
    this.metadata = options?.metadata ?? {};

    Error.captureStackTrace(this, this.constructor);
  }

  private defaultErrorCode(statusCode: number): string {
    const errorCodes: Record<number, string> = {
      400: "BAD_REQUEST",
      401: "UNAUTHORIZED",
      403: "FORBIDDEN",
      404: "NOT_FOUND",
      409: "CONFLICT",
      422: "UNPROCESSABLE_ENTITY",
      429: "TOO_MANY_REQUESTS",
      500: "INTERNAL_SERVER_ERROR",
      502: "BAD_GATEWAY",
      503: "SERVICE_UNAVAILABLE",
    };
    return errorCodes[statusCode] || "UNKNOWN_ERROR";
  }

  toJSON() {
    const response: Record<string, unknown> = {
      name: this.name,
      message: this.message,
      statusCode: this.statusCode,
      errorCode: this.errorCode,
      timestamp: this.timestamp.toISOString(),
    };
    
    if (Object.keys(this.metadata).length > 0) {
      response.metadata = this.metadata;
    }
    
    return response;
  }

  static badRequest(message: string, options?: { errorCode?: string; metadata?: Record<string, unknown> }): AppError {
    return new AppError(message, 400, options);
  }

  static unauthorized(message: string = "Unauthorized", options?: { errorCode?: string; metadata?: Record<string, unknown> }): AppError {
    return new AppError(message, 401, options);
  }

  static forbidden(message: string = "Forbidden", options?: { errorCode?: string; metadata?: Record<string, unknown> }): AppError {
    return new AppError(message, 403, options);
  }

  static notFound(resource: string, options?: { errorCode?: string; metadata?: Record<string, unknown> }): AppError {
    return new AppError(`${resource} not found`, 404, options);
  }

  static conflict(message: string, options?: { errorCode?: string; metadata?: Record<string, unknown> }): AppError {
    return new AppError(message, 409, options);
  }

  static validationError(message: string, metadata: Record<string, unknown> = {}): AppError {
    return new AppError(message, 422, { metadata });
  }

  static tooManyRequests(message: string = "Too many requests", options?: { errorCode?: string; metadata?: Record<string, unknown> }): AppError {
    return new AppError(message, 429, options);
  }

  static serviceUnavailable(message: string = "Service unavailable", options?: { errorCode?: string; metadata?: Record<string, unknown> }): AppError {
    return new AppError(message, 503, options);
  }

  static internalError(message: string = "Internal server error", options?: { errorCode?: string; metadata?: Record<string, unknown> }): AppError {
    return new AppError(message, 500, options);
  }
}

export default AppError;