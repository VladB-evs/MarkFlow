
export interface MarkdownState {
  content: string;
  isSaving: boolean;
  lastUpdated: Date;
}

export type ViewMode = 'editor' | 'preview' | 'split';

export interface AIAction {
  id: string;
  label: string;
  prompt: string;
  icon: string;
}
