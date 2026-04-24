'use client';

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { NoteForm, } from './NoteForm';
import { NoteFormValues } from '@/app/defenitions'
import { useCreateNote } from '@/hooks/useNotes';
import { useAuth } from '@/hooks/useAuth';
import { toast } from "sonner"
// import { AxiosError } from 'axios';

interface NoteFormModalProps {
    open: boolean;
    onClose: () => void;
}

export function NoteFormModal({ open, onClose }: NoteFormModalProps) {
    const { mutateAsync, isPending } = useCreateNote();

    const handleSubmit = async (data: NoteFormValues) => {
        try {
            const createdNote: any = await mutateAsync({
                ...data,
                position: +(data.position)
            });
            if (createdNote)
                toast.success('Note created successfully!', { position: 'bottom-center' })
        } catch (err: any) {
            toast.error(
                (err as any).response?.data.message || err.message || 'Note creation failed!',
                { position: 'bottom-center' }
            )
        }
        onClose();
    };

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="flex flex-col items-center">
                <DialogHeader>
                    <DialogTitle>Create New Note</DialogTitle>
                </DialogHeader>
                <NoteForm
                    onSubmit={handleSubmit}
                    isSubmitting={isPending}
                    submitLabel="Create"
                />
            </DialogContent>
        </Dialog>
    );
}