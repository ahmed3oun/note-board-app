import { Module } from '@nestjs/common';
import { NoteService } from './note.service';
import { NoteController } from './note.controller';
import { FirebaseModule } from '@modules/firebase/firebase.module';
import { NoteGateway } from './note.gateway';

@Module({
  controllers: [NoteController],
  imports: [
    FirebaseModule
  ],
  providers: [
    NoteService,
    NoteGateway
  ],
  exports: [NoteModule]
})
export class NoteModule { }
