'use client'
import { Note } from "@/types";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Pencil, Trash2 } from 'lucide-react';
import { formatRelativeTime } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { useDeleteNote } from '@/hooks/useNotes';
import { useEffect, useState } from "react";
import { toast } from "sonner";
import DeleteConfirmModel from "./DeleteConfirmModel";

const colorMap: Record<string, string> = {
    yellow: 'bg-yellow-100 border-yellow-300',
    blue: 'bg-blue-100 border-blue-300',
    green: 'bg-green-100 border-green-300',
    purple: 'bg-purple-100 border-purple-300',
    orange: 'bg-orange-100 border-orange-300',
    pink: 'bg-pink-100 border-pink-300',
};

const NoteCard = ({ note }: { note: Note }) => {

    const deleteMutation = useDeleteNote()
    const router = useRouter()
    const [duration, setDuration] = useState(formatRelativeTime(note.updatedAt))
    const [durationLabel, setDurationLabel] = useState('Created')
    const [isDeleteConfirmModelOpen, setIsDeleteConfirmModelOpen] = useState(false)

    useEffect(() => {
        setInterval(() => {
            const dur = formatRelativeTime(note.updatedAt)
            setDuration(dur)
            if (note.updatedAt !== note.createdAt) {
                setDurationLabel('Updated')
            }
        }, 15000);
    })

    const handleDelete = async () => {
        await deleteMutation.mutateAsync(note.id)
        toast.success(`Note id ${note.id} deleted successfully!`, { position: 'bottom-center' })
    }

    return (
        <>

            <Card
                className={`cursor-grab flex-col justify-between hover:shadow-lg transition-shadow ${colorMap[note.color] || 'bg-white'}`}
            >
                <CardHeader className="pb-2">
                    <CardTitle className="text-lg line-clamp-2">{note.title}</CardTitle>
                </CardHeader>
                <CardContent className="pb-2">
                    <span className="text-md text-gray-700 my-2">Position : {note.position}</span>
                    <p className="text-sm text-muted-foreground line-clamp-3">{note.content?.substring(0, 100) || 'No content'}</p>
                </CardContent>
                <CardFooter className="flex justify-between items-center pt-2 text-xs text-muted-foreground">
                    <div>
                        <div>Created by {note.creatorFullname || note.creatorId.slice(0, 8)}</div>
                        <div>{durationLabel} {duration}</div>
                    </div>
                    <div className="flex gap-1">
                        <Button
                            variant="ghost"
                            size="icon"
                            className='cursor-pointer'
                            onClick={() => router.push(`/note/${note.id}`)}
                        >
                            <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            className='cursor-pointer'
                            onClick={() => setIsDeleteConfirmModelOpen(true)}
                        >
                            <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                    </div>
                </CardFooter>
            </Card>

            <DeleteConfirmModel
                noteId={note.id}
                open={isDeleteConfirmModelOpen}
                onClose={() => setIsDeleteConfirmModelOpen(false)}
            />
        </>
    );
};

export default NoteCard;