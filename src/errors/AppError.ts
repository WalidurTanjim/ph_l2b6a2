export class AppError extends Error {
     public readonly statusCode: number;
     public readonly isOperational: boolean;

     constructor(message: string, statusCode: number, isOperational = true) {
          super(message);
          this.statusCode = statusCode;
          this.isOperational = isOperational;

          Object.setPrototypeOf(this, new.target.prototype);

          if (typeof (Error as any).captureStackTrace === "function") {
               (Error as any).captureStackTrace(this, this.constructor);
          }
     }
}
