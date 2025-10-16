export interface ErrorInfo {
  filePath: string;
  lineNumber?: number;
  errorType: 'Error' | 'Warning' | 'Suggestion';
  description: string;
  suggestion: string;
}
