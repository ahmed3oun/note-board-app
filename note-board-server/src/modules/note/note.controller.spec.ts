import { Test, TestingModule } from '@nestjs/testing';
import { NoteController } from './note.controller';
import { NoteService } from './note.service';
import { NoteGateway } from './note.gateway';
import { NoteDto } from './dto';
import { User } from '@src/types';
import { FastifyReply } from 'fastify';
import { COLORS } from "./schemas";

describe('NoteController', () => {
  let controller: NoteController;
  let noteService: jest.Mocked<NoteService>;
  let noteGateway: jest.Mocked<NoteGateway>;

  // Helper to create a FastifyReply mock
  const createMockReply = () => {
    const reply: Partial<FastifyReply> = {
      code: jest.fn().mockReturnThis(),
      send: jest.fn().mockReturnThis(),
    };
    return reply as FastifyReply;
  };

  const mockUser: User = {
    id: 'user123',
    email: 'test@example.com',
    // ... other required fields
  };

  const mockNote = {
    id: 'note123',
    title: 'Test Note',
    content: 'Test content',
    color: 'blue',
    creatorId: mockUser.id,
    position: 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NoteController],
      providers: [
        {
          provide: NoteService,
          useValue: {
            create: jest.fn(),
            findAll: jest.fn(),
            findOne: jest.fn(),
            update: jest.fn(),
            remove: jest.fn(),
          },
        },
        {
          provide: NoteGateway,
          useValue: {
            emitNoteCreated: jest.fn(),
            emitNoteUpdated: jest.fn(),
            emitNoteDeleted: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<NoteController>(NoteController);
    noteService = module.get(NoteService) as jest.Mocked<NoteService>;
    noteGateway = module.get(NoteGateway) as jest.Mocked<NoteGateway>;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('should create a note, emit event, and return 201 with the note', async () => {
      const createNoteDto: NoteDto = {
        title: 'Test Note',
        content: 'Test content',
        color: 'blue',
        position: 1,
      };
      const reply = createMockReply();

      noteService.create.mockResolvedValue(mockNote);

      await controller.create(createNoteDto, mockUser, reply);

      expect(noteService.create).toHaveBeenCalledWith(createNoteDto, mockUser);
      expect(noteGateway.emitNoteCreated).toHaveBeenCalledWith(mockNote, mockUser);
      expect(reply.code).toHaveBeenCalledWith(201);
      expect(reply.send).toHaveBeenCalledWith(mockNote);
    });
  });

  describe('findAll', () => {
    it('should fetch all notes with optional filters and return 200', async () => {
      const notesArray = [mockNote];
      const reply = createMockReply();

      noteService.findAll.mockResolvedValue(notesArray);

      await controller.findAll(reply, undefined, undefined);

      expect(noteService.findAll).toHaveBeenCalledWith(undefined, undefined);
      expect(reply.code).toHaveBeenCalledWith(200);
      expect(reply.send).toHaveBeenCalledWith(notesArray);
    });

    it('should pass title and color filters to the service', async () => {
      const title = 'My Note';
      const color = 'pink';
      const reply = createMockReply();
      const notesArray = [mockNote];

      noteService.findAll.mockResolvedValue(notesArray);

      await controller.findAll(reply, title, color);

      expect(noteService.findAll).toHaveBeenCalledWith(title, color);
      expect(reply.code).toHaveBeenCalledWith(200);
      expect(reply.send).toHaveBeenCalledWith(notesArray);
    });
  });

  describe('findOne', () => {
    it('should fetch a single note by id and return 200', async () => {
      const reply = createMockReply();

      noteService.findOne.mockResolvedValue(mockNote);

      await controller.findOne('note123', reply);

      expect(noteService.findOne).toHaveBeenCalledWith('note123');
      expect(reply.code).toHaveBeenCalledWith(200);
      expect(reply.send).toHaveBeenCalledWith(mockNote);
    });
  });

  describe('update', () => {
    it('should update a note, emit event, and return 200 with updated note', async () => {
      const updateDto: Partial<NoteDto> = { title: 'Updated Title' };
      const updatedNote = { ...mockNote, title: 'Updated Title' };
      const reply = createMockReply();

      noteService.update.mockResolvedValue(updatedNote);

      await controller.update('note123', updateDto, mockUser, reply);

      expect(noteService.update).toHaveBeenCalledWith('note123', updateDto);
      expect(noteGateway.emitNoteUpdated).toHaveBeenCalledWith(updatedNote, mockUser);
      expect(reply.code).toHaveBeenCalledWith(200);
      expect(reply.send).toHaveBeenCalledWith(updatedNote);
    });
  });

  describe('remove', () => {
    it('should delete a note, emit event, and return 200 with success message', async () => {
      const reply = createMockReply();
      const deleteResult = { message: 'Note with ID "note123" successfully deleted' };

      noteService.remove.mockResolvedValue(deleteResult);

      await controller.remove('note123', mockUser, reply);

      expect(noteService.remove).toHaveBeenCalledWith('note123');
      expect(noteGateway.emitNoteDeleted).toHaveBeenCalledWith('note123', mockUser);
      expect(reply.code).toHaveBeenCalledWith(200);
      expect(reply.send).toHaveBeenCalledWith({ message: deleteResult.message });
    });
  });
});
