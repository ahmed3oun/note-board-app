import { Inject, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { NoteDto } from './dto'
import { app } from 'firebase-admin';
import { User } from '@src/types';
import { Color, Note } from './schemas/note.schema';
import { NoteGateway } from './note.gateway';

@Injectable()
export class NoteService {

  private firestoreDb: FirebaseFirestore.Firestore;
  constructor(
    @Inject('FIREBASE_APP') private readonly firebaseApp: app.App,
    private readonly noteGateway: NoteGateway
  ) {
    this.firestoreDb = this.firebaseApp.firestore()
  }


  async create(noteDto: NoteDto, user: User): Promise<Note> {
    try {
      const note: Omit<Note, 'id'> = {
        title: noteDto.title,
        content: noteDto.content,
        color: noteDto.color,
        creatorId: user.id,
        position: noteDto.position,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      const docRef = this.firestoreDb.collection('notes').doc();
      const fullNote: Note = { ...note, id: docRef.id };
      const result = await docRef.set(fullNote);
      !result && (() => { throw new InternalServerErrorException('Failed to create note') })()

      this.noteGateway.emitNoteCreated(fullNote, user)
      return fullNote;
    } catch (error) {
      throw error;
    }
  }

  async findAll(title?: string, color?: Color): Promise<Note[]> {
    try {
      let query: FirebaseFirestore.Query = this.firestoreDb.collection('notes');
      const usersCollection = this.firestoreDb.collection('users');

      if (title) {
        const end = title.replace(/.$/, c => String.fromCharCode(c.charCodeAt(0) + 1));
        query = query.where('title', '>=', title).where('title', '<', end);
      }
      if (color) {
        query = query.where('color', '==', color);
      }

      query = query.orderBy('position');
      const querySnapshot = await query.get();

      const notes: Note[] = []

      querySnapshot.forEach((doc: FirebaseFirestore.QueryDocumentSnapshot) => {
        const data = doc.data() as Omit<Note, 'id'>
        notes.push({ id: doc.id, ...data })
      })

      const notesWithCreatorFullname = await Promise.all(
        notes.map(async (note) => {
          const creatorUserDoc = await usersCollection.doc(note.creatorId).get();
          let creatorFullname: string | undefined;
          if (creatorUserDoc.exists) {
            const userData = creatorUserDoc.data() as User;
            creatorFullname = userData.fullname;
          }
          const updateNote: Note = { ...note, creatorFullname }
          return updateNote;
        })
      );

      return notesWithCreatorFullname
    } catch (error) {
      throw new InternalServerErrorException('Failed to fetching notes...');
    }
  }

  async findOne(id: string): Promise<Note> {
    try {
      const docRef = this.firestoreDb.collection('notes').doc(id);
      const doc = await docRef.get();

      if (!doc.exists) {
        throw new NotFoundException(`Note with ID "${id}" not found`);
      }

      const data = doc.data() as Omit<Note, 'id'>;
      const note: Note = { id: doc.id, ...data };

      return note
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Failed to fetch note');
    }
  }

  async update(id: string, updateNoteDto: Partial<NoteDto>): Promise<Note> {
    try {
      const docRef = this.firestoreDb.collection('notes').doc(id);
      const doc = await docRef.get();

      if (!doc.exists) {
        throw new NotFoundException(`Note with ID "${id}" not found`);
      }

      const updateData = {
        ...updateNoteDto,
        updatedAt: new Date().toISOString(),
      };

      Object.keys(updateData).forEach(key =>
        updateData[key as keyof Note] === undefined && delete updateData[key as keyof Note]
      );

      await docRef.update(updateData);

      const updatedDoc = await docRef.get();
      const updatedData = updatedDoc.data() as Omit<Note, 'id'>;
      const updNote = { id: updatedDoc.id, ...updatedData }

      return updNote;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Failed to update note');
    }
  }

  async remove(id: string): Promise<{ message: string }> {
    try {
      const docRef = this.firestoreDb.collection('notes').doc(id);
      const doc = await docRef.get();

      if (!doc.exists) {
        throw new NotFoundException(`Note with ID "${id}" not found`);
      }

      await docRef.delete();
      return { message: `Note with ID "${id}" successfully deleted` };
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Failed to delete note');
    }
  }
}
