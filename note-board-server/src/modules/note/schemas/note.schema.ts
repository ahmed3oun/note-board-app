export const COLORS = ['yellow', 'blue', 'green', 'purple', 'orange', 'pink'] as const;
export type Color = typeof COLORS[number];

export interface Note {
    id: string;
    title: string;
    content: string;
    color: typeof COLORS[number];
    creatorId: string;
    creatorFullname?: string;
    position: number;
    createdAt: string;
    updatedAt: string;
}