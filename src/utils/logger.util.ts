import pino from "pino";
import { NODE_ENV, LOG_LEVEL } from "../bootstrap";

const base = { app: "webstore" };

interface Request {
  method: string;
  url: string;
  path: string;
  parameters?: unknown;
  headers?: {
    origin?: string
  };
};

interface Response {
  statusCode?: number;
  headers?: unknown;
}

interface Bindings {
  pid?: number;
  hostname?: string;
}

const logger = pino({
  level: LOG_LEVEL,
  formatters: {
    bindings: (bindings) => ({
      pid: bindings.pid,
      hostname: bindings.hostname,
    }),
    log: (log) => log,
  },
  timestamp: pino.stdTimeFunctions.isoTime,
  base,
  serializers: {
    err: pino.stdSerializers.err,
    req: (req: Request) => ({
      method: req.method,
      url: req.url,
      path: req.path,
      parameters: req.parameters,
      origin: req.headers?.origin,
    }),
    res: (res: Response) => ({
      statusCode: res.statusCode,
      headers: res.headers,
    }),
  },
  ...(NODE_ENV === "production"
    ? {
        formatters: {
          bindings: (bindings: Bindings) => ({
            pid: bindings.pid,
            hostname: bindings.hostname,
            app: "webstore"
          }),
          log: (log: Record<string, unknown>) => log,
        },
      }
    : {
        transport: {
          target: "pino-pretty",
          options: {
            colorize: true,
            translateTime: "HH:MM:ss",
            ignore: "pid,hostname,app",
            customColors: "err:red,warn:yellow,info:blue,debug:gray",
          },
        },
      }),
});

export default logger;

export const createChildLogger = (bindings: Record<string, unknown>) => {
  return logger.child(bindings);
};