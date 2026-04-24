'use client';

import { Dialog, DialogContent, DialogHeader, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { useDeleteNote } from '@/hooks/useNotes';
import { toast } from "sonner"
import { Button } from './ui/button';

interface DeleteConfirmModelProps {
    noteId: string;
    open: boolean;
    onClose: () => void;
}
const DeleteConfirmModel = ({ open, onClose, noteId }: DeleteConfirmModelProps) => {

    const { mutateAsync, isError, error, isPending } = useDeleteNote();

    const handleSubmit = async () => {
        await mutateAsync(noteId);
        if (isError) {
            toast.error(
                (error as any).response?.data.message || 'Note Removing failed!',
                { position: 'bottom-center' }
            )
            onClose();
            return;
        }
        toast.success(`Note id ${noteId} deleted successfully!`, { position: 'bottom-center' })

        onClose();
    };


    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="flex flex-col items-center">
                <DialogHeader>
                    <DialogTitle>Are you sure to delete this note</DialogTitle>
                </DialogHeader>
                <DialogDescription>
                    <Button
                        variant="default"
                        size="default"
                        className='cursor-pointer'
                        aria-disabled={isPending}
                        onClick={handleSubmit}
                    >
                        YES
                    </Button>
                    <Button
                        variant="ghost"
                        size="default"
                        className='cursor-pointer'
                        aria-disabled={isPending}
                        onClick={() => onClose()}
                    >
                        CANCEL
                    </Button>
                </DialogDescription>
            </DialogContent>
        </Dialog>
    );
};

export default DeleteConfirmModel;