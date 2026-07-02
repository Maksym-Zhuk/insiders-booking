import { Module } from '@nestjs/common';
import { MemberRoomService } from './member-room.service';
import { MemberRoomController } from './member-room.controller';
import { MeetingRoomsModule } from '../meeting-rooms/meeting-rooms.module';

@Module({
  imports: [MeetingRoomsModule],
  controllers: [MemberRoomController],
  providers: [MemberRoomService],
})
export class MemberRoomModule {}
