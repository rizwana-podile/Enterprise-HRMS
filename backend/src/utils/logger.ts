export enum LogLevel {
  INFO = "INFO",
  WARN = "WARN",
  ERROR = "ERROR",
  DEBUG = "DEBUG",
}

export class Logger {
  private static format(level: LogLevel, message: string, meta?: any): string {
    const timestamp = new Date().toISOString();
    const metaStr = meta ? " " + JSON.stringify(meta) : "";
    return `[${timestamp}] [${level}] ${message}${metaStr}`;
  }

  public static info(message: string, meta?: any) {
    console.log(this.format(LogLevel.INFO, message, meta));
  }

  public static warn(message: string, meta?: any) {
    console.warn(this.format(LogLevel.WARN, message, meta));
  }

  public static error(message: string, meta?: any) {
    console.error(this.format(LogLevel.ERROR, message, meta));
  }

  public static debug(message: string, meta?: any) {
    if (process.env.NODE_ENV !== "production") {
      console.debug(this.format(LogLevel.DEBUG, message, meta));
    }
  }
}
