export type LogLevel = 'DEBUG' | 'INFO' | 'WARN' | 'ERROR';

export interface LogMetadata {
  correlationId?: string;
  operation?: string;
  durationMs?: number;
  status?: number;
  category?: string;
  [key: string]: unknown;
}

const SENSITIVE_KEY_PATTERN =
  /pass(word)?|token|secret|access_?key|api_?key|auth(orization)?|cookie|email|phone|mobile|full_?name|name|message|requirements|payload|body|cvv|card|credential/i;

export function sanitizeLogString(value: string): string {
  // Strip CR, LF, and ASCII control characters to prevent log injection
  return value.replace(/[\r\n\x00-\x1F\x7F]/g, ' ').slice(0, 300);
}

export function redactSensitiveData(input: unknown, depth = 0): unknown {
  if (depth > 5) return '[MAX_DEPTH_REDACTED]';
  if (input === null || input === undefined) return input;

  if (typeof input === 'string') {
    return sanitizeLogString(input);
  }
  if (typeof input === 'number' || typeof input === 'boolean') {
    return input;
  }
  if (Array.isArray(input)) {
    return input.map((item) => redactSensitiveData(item, depth + 1));
  }
  if (typeof input === 'object') {
    const out: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(input as Record<string, unknown>)) {
      if (SENSITIVE_KEY_PATTERN.test(key)) {
        out[key] = '[REDACTED]';
      } else {
        out[key] = redactSensitiveData(val, depth + 1);
      }
    }
    return out;
  }
  return '[UNSERIALIZABLE]';
}

export function createCorrelationId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID().replace(/-/g, '').slice(0, 12);
  }
  return Math.random().toString(36).slice(2, 14);
}

function writeLog(level: LogLevel, message: string, metadata?: LogMetadata): void {
  try {
    if (level === 'DEBUG' && !import.meta.env.DEV) {
      return;
    }

    const entry = {
      timestamp: new Date().toISOString(),
      level,
      message: sanitizeLogString(message),
      ...(metadata ? (redactSensitiveData(metadata) as Record<string, unknown>) : {}),
    };

    if (level === 'ERROR') {
      console.error(entry);
    } else if (level === 'WARN') {
      console.warn(entry);
    } else if (import.meta.env.DEV) {
      console.info(entry);
    }
  } catch {
    // Logging must never crash the application
  }
}

export const logger = {
  debug: (message: string, metadata?: LogMetadata) => writeLog('DEBUG', message, metadata),
  info: (message: string, metadata?: LogMetadata) => writeLog('INFO', message, metadata),
  warn: (message: string, metadata?: LogMetadata) => writeLog('WARN', message, metadata),
  error: (message: string, metadata?: LogMetadata) => writeLog('ERROR', message, metadata),
};
