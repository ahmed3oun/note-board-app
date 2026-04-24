import { Controller, Get, Post, Body, Patch, Param, Delete, Res, UseGuards, Query } from '@nestjs/common';
import { NoteService } from './note.service';
import { NoteDto } from './dto';
import type { FastifyReply } from 'fastify';
import { AuthGuard } from '../../guards';
import { CurrentUser } from '../..//decorators';
import type { User } from '../..//types';
import { NoteGateway } from './note.gateway';
import type { Color } from './schemas';
import { ApiTags } from '@nestjs/swagger';
import { SkipThrottle } from '@nestjs/throttler';


@ApiTags('note')
@SkipThrottle({ skip: false })
@Controller('note')
export class NoteController {
  constructor(
    private readonly noteService: NoteService,
    private readonly noteGateway: NoteGateway
  ) { }

  @UseGuards(AuthGuard)
  @Post('/new')
  async create(
    @Body() noteDto: NoteDto,
    @CurrentUser() currentUser: User,
    @Res() res: FastifyReply,
  ) {
    const note = await this.noteService.create(noteDto, currentUser);
    this.noteGateway.emitNoteCreated(note, currentUser);

    return res.code(201).send(note);
  }

  @UseGuards(AuthGuard)
  @Get('/find')
  async findAll(
    @Res() res: FastifyReply,
    @Query('title') title?: string,
    @Query('color') color?: Color,
  ) {
    const notes = await this.noteService.findAll(title, color);

    return res.code(200).send(notes);
  }

  @UseGuards(AuthGuard)
  @Get('/find/:id')
  async findOne(
    @Param('id') id: string,
    @Res() res: FastifyReply,
  ) {
    const note = await this.noteService.findOne(id);

    return res.code(200).send(note);
  }

  @UseGuards(AuthGuard)
  @Patch('/update/:id')
  async update(
    @Param('id') id: string,
    @Body() noteDto: Partial<NoteDto>,
    @CurrentUser() currentUser: User,
    @Res() res: FastifyReply,
  ) {
    const updatedNote = await this.noteService.update(id, noteDto);
    this.noteGateway.emitNoteUpdated(updatedNote, currentUser)

    return res.code(200).send(updatedNote);
  }

  @UseGuards(AuthGuard)
  @Delete('/delete/:id')
  async remove(
    @Param('id') id: string,
    @CurrentUser() currentUser: User,
    @Res() res: FastifyReply,
  ) {
    const { message } = await this.noteService.remove(id);
    this.noteGateway.emitNoteDeleted(id, currentUser)

    return res.code(200).send({
      message
    });
  }
}
