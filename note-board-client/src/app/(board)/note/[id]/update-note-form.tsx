'use client';
import { useNoteById, useUpdateNote } from "@/hooks/useNotes";
import { useParams } from "next/navigation";
import { notFound } from 'next/navigation'
import { useEffect } from "react";
import { Skeleton } from "@/components/ui/skeleton"
import { NoteForm } from "@/components/NoteForm";
import { toast } from "sonner";
import { NoteFormValues } from "@/app/defenitions";
import { Card } from "@/components/ui/card";

const UpdateNoteForm = () => {

    const params = useParams<{ id: string; }>();
    const {
        data: note,
        isPending,
        error,
        status
    } = useNoteById(params.id);

    const { mutateAsync, isPending: isUpdatePending } = useUpdateNote();

    const handleSubmit = async (data: NoteFormValues) => {
        try {
            const updatedNote: any = await mutateAsync({
                id: params.id,
                ...data,
                position: +(data.position)
            });
            if (updatedNote)
                toast.success('Note Updated successfully!', { position: 'bottom-center' })
        } catch (err: any) {
            toast.error(
                (err as any)?.response?.data.message || err.message || 'Note creation failed!',
                { position: 'bottom-center' }
            )
        }
    };


    useEffect(() => {
        if (status === 'error' && (error as any)?.response?.status === 404) {
            notFound();
        }
    }, [status]);

    return (
        <>
            <Card className="w-full max-w-md mx-auto p-2">
                {
                    isPending ?
                        <NoteFormSkeleton /> :
                        <NoteForm
                            onSubmit={handleSubmit}
                            defaultValues={{
                                color: note?.color,
                                content: note?.content,
                                title: note?.title,
                                position: String(note?.position)
                            }}
                            isSubmitting={isUpdatePending}
                            submitLabel="Update"
                        />
                }
            </Card>
        </>
    )

}


const NoteFormSkeleton = () => {
    return (
        <>
            <div className="mx-auto flex w-full max-w-xs flex-col gap-7">
                <div className="flex flex-col gap-3">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-8 w-full" />
                </div>
                <div className="flex flex-col gap-3">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-8 w-full" />
                </div>
                <div className="flex flex-col gap-3">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-16 w-full" />
                </div>
                <div className="flex flex-col gap-3">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-8 w-full" />
                </div>
                <Skeleton className="h-6 w-full" />
            </div>
        </>
    )
}

export default UpdateNoteForm;