import { runtimeConfig, type LogLevel } from '@/config';

export interface LogContext {
  readonly [key: string]: unknown;
}

export interface RemoteLogTransport {
  send(level: LogLevel, message: string, context?: LogContext): Promise<void>;
}

const priorities: Record<LogLevel, number> = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
};

class Logger {
  private remoteTransport?: RemoteLogTransport;

  setRemoteTransport(transport: RemoteLogTransport): void {
    this.remoteTransport = transport;
  }

  debug(message: string, context?: LogContext): void {
    this.write('debug', message, context);
  }

  info(message: string, context?: LogContext): void {
    this.write('info', message, context);
  }

  warn(message: string, context?: LogContext): void {
    this.write('warn', message, context);
  }

  error(message: string, error?: unknown, context?: LogContext): void {
    this.write('error', message, {
      ...context,
      error: error instanceof Error ? { name: error.name, message: error.message } : error,
    });
  }

  private write(level: LogLevel, message: string, context?: LogContext): void {
    if (priorities[level] < priorities[runtimeConfig.logLevel]) return;

    const payload = { timestamp: new Date().toISOString(), level, message, context };
    const consoleMethod = level === 'debug' ? 'log' : level;
    console[consoleMethod]('[NexactCAD]', payload);

    if (runtimeConfig.featureFlags.remoteTelemetry && this.remoteTransport) {
      void this.remoteTransport.send(level, message, context).catch((transportError: unknown) => {
        console.error('[NexactCAD] Remote log transport failed', transportError);
      });
    }
  }
}

export const logger = new Logger();
