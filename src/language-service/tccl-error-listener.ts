import {
  ANTLRErrorListener,
  ATNSimulator,
  Recognizer,
  Token,
} from 'antlr4ng';

export interface TcclError {
  startLineNumber: number;
  startColumn: number;
  endLineNumber: number;
  endColumn: number;
  message: string;
  /**
   * Identifies the kind of error. The main thread turns a known code into a
   * message in the UI language; `message` (English) is used for the rest, such
   * as syntax errors from ANTLR.
   */
  code: string;
  /** Values for the message of this `code`. */
  params?: Record<string, string>;
  severity: 'warning' | 'error';
}

export class TcclErrorListener implements ANTLRErrorListener {
  reportAmbiguity(): void {
    throw new Error('Method not implemented.');
  }
  reportAttemptingFullContext(): void {
    throw new Error('Method not implemented.');
  }
  reportContextSensitivity(): void {
    throw new Error('Method not implemented.');
  }
  private errors: TcclError[] = [];

  public syntaxError(
    _recognizer: Recognizer<ATNSimulator>,
    _offendingSymbol: Token | null,
    line: number,
    charPositionInLine: number,
    message: string,
  ): void {
    this.errors.push({
      startLineNumber: line,
      endLineNumber: line,
      // ANTLR columns are 0-based, Monaco's are 1-based (endColumn exclusive).
      startColumn: charPositionInLine + 1,
      endColumn: charPositionInLine + 2,
      message,
      code: '1',
      severity: 'error',
    });
  }

  public getErrors(): TcclError[] {
    return this.errors;
  }
}
