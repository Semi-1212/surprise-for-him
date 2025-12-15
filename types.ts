export interface Memory {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  date: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  successMessage: string;
}

export enum MessageTone {
  ROMANTIC = 'Romantic',
  FUNNY = 'Funny',
  APPRECIATIVE = 'Appreciative',
  POETIC = 'Poetic'
}