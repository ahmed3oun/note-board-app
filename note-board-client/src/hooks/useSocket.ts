import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { disconnectSocket, getSocket } from '@/lib/socket';
import { Note, UserT } from '@/types';
import { toast } from 'sonner';

export function useSocket() {
    const queryClient = useQueryClient();

    useEffect(() => {
        let mounted = true;
        const initSocket = async () => {
            const socket = await getSocket();
            if (!socket || !mounted) return;

            socket.on('note:created', (note: Note, creatorUser: UserT) => {
                console.log('note:created event received → refetching notes');
                toast.info(
                    `${creatorUser.fullname} Created A New Note titled ${note.title}`,
                    {
                        position: 'top-center',
                        duration: 5000
                    }
                )
                queryClient.invalidateQueries({ queryKey: ['notes'] });
            });

            socket.on('note:updated', (note: Note, updaterUser: UserT) => {
                console.log('note:updated event received → refetching notes');
                toast.info(
                    `${updaterUser.fullname} Updated The Note Id ${note.id} Named ${note.title}`,
                    {
                        position: 'top-center',
                        duration: 5000
                    }
                )
                queryClient.invalidateQueries({ queryKey: ['notes'] });
            });

            socket.on('note:deleted', (id: string, deletorUser: UserT) => {
                console.log('note:deleted event received → refetching notes');
                toast.info(
                    `${deletorUser.fullname} Deleted The Note Id ${id}`,
                    {
                        position: 'bottom-center',
                        duration: 5000
                    }
                )
                queryClient.invalidateQueries({ queryKey: ['notes'] });
            });
        };

        initSocket();

        return () => {
            mounted = false;
            disconnectSocket()
        };
    }, [queryClient]);
}