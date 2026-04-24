import { WebSocketGateway, WebSocketServer, SubscribeMessage, OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { User } from '@src/types';
import { Note } from './schemas/note.schema';
import { Logger } from '@nestjs/common';

const logger = new Logger()
@WebSocketGateway(
    {
        cors: { origin: 'http://localhost:3000' },
        namespace: 'notes'
    }
)
export class NoteGateway implements OnGatewayConnection, OnGatewayDisconnect {

    // @WebSocketServer() server: Server;
    private clientsMap = new Map<string, Socket>();

    async handleConnection(client: Socket) {
        const userId = client.handshake.auth.userId;
        if (!userId) {
            client.disconnect();
            return;
        }
        try {
            this.clientsMap.set(userId, client)
            logger.debug(`User ${userId} connected`)
        } catch {
            client.disconnect();
        }
    }

    handleDisconnect(client: Socket) {
        for (const [userId, client] of this.clientsMap.entries()) {
            if (userId === client.id) {
                this.clientsMap.delete(userId);
                break;
            }
        }
        logger.debug(`User ${client.id} disconnected`)
    }

    emitNoteCreated(note: Note, user: User) {
        const client = this.clientsMap.get(user.id)
        client && client.broadcast.emit('note:created', note, user);
    }

    emitNoteUpdated(note: Note, user: User) {
        const client = this.clientsMap.get(user.id)
        client && client.broadcast.except(user.id).emit('note:updated', note, user);
    }

    emitNoteDeleted(id: string, user: User) {
        const client = this.clientsMap.get(user.id)
        client && client.broadcast.except(user.id).emit('note:deleted', id, user);
    }
}