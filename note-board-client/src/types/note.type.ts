export interface Note {
  id: string;
  title: string;
  content: string; // could be JSON or markdown
  color: Color;
  creatorId: string;
  creatorFullname?: string;
  position: number;
  createdAt: string;
  updatedAt: string;
}

export type CreateNoteInput = Omit<Note, 'id' | 'creatorId' | 'creatorFullname' | 'createdAt' | 'updatedAt'>;
export type UpdateNoteInput = Partial<CreateNoteInput>;

export const COLORS = ['yellow', 'blue', 'green', 'purple', 'orange', 'pink'] as const;
export type Color = typeof COLORS[number];