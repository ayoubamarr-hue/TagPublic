export interface DesignMetadata {
  title: string;
  description: string;
  mainTag: string;
  supportingTags: string[];
}

export interface GeneratedResponse {
  metadata: DesignMetadata | null;
  error?: string;
}

export enum LoadingState {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}
