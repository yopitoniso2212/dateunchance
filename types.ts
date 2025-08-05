export type AnalysisType = 
  | 'text-word-count' 
  | 'text-character-count'
  | 'data-average'
  | 'data-sum'
  | 'sentiment-analysis';

export interface AnalysisRequest {
  type: AnalysisType;
  data: string | number[];
}

export interface AnalysisResult {
  success: boolean;
  analysisType: AnalysisType;
  result: any;
  timestamp: Date;
}