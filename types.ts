
export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  afterUrl: string;
}

export interface GradingService {
  title: string;
  description: string;
  icon: string;
}

export enum EditorState {
  IDLE = 'IDLE',
  UPLOADING = 'UPLOADING',
  PROCESSING = 'PROCESSING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR'
}
