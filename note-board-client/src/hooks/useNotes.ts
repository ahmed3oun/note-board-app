import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';
import { Note, CreateNoteInput, UpdateNoteInput, Color } from '@/types';

const fetchNotes = async (title?: string, color?: Color): Promise<Note[]> => {
    const params = new URLSearchParams();
    title && params.append('title', title);
    color && params.append('color', color)
    const { data } = await api.get('/api/note/find', { params });
    return data;
};

const fetchNoteById = async (id: string): Promise<Note> => {
    const { data } = await api.get(`/api/note/find/${id}`);
    return data;
};

const createNote = async (note: CreateNoteInput): Promise<Note> => {
    const { data } = await api.post('/api/note/new', note);
    return data;
};

const updateNote = async ({ id, ...updates }: UpdateNoteInput & { id: string }): Promise<Note> => {
    const { data } = await api.patch(`/api/note/update/${id}`, updates);
    return data;
};

const deleteNote = async (id: string): Promise<void> => {
    await api.delete(`/api/note/delete/${id}`);
};

export function useNotes(title?: string, color?: Color) {
    return useQuery({
        queryKey: ['notes', { title, color }],
        queryFn: () => fetchNotes(title, color)
    });
}

export function useNoteById(id: string) {
    return useQuery({
        queryKey: ['note', id],
        queryFn: () => fetchNoteById(id),
        enabled: !!id
    });
}

export function useCreateNote() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: createNote,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notes'] }),
    });
}

export function useUpdateNote() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: updateNote,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notes'] }),
    });
}

export function useDeleteNote() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: deleteNote,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notes'] }),
    });
}