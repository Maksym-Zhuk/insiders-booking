import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { MeetingRoomsService } from './meeting-rooms.service';
import { CreateMeetingRoomDto } from './dto/create-meeting-room.dto';
import { UpdateMeetingRoomDto } from './dto/update-meeting-room.dto';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Controller('meeting-rooms')
export class MeetingRoomsController {
  constructor(private readonly meetingRoomsService: MeetingRoomsService) {}

  @Post()
  create(
    @CurrentUser('userId') userId: string,
    @Body() createMeetingRoomDto: CreateMeetingRoomDto,
  ) {
    return this.meetingRoomsService.create(userId, createMeetingRoomDto);
  }

  @Get()
  findAll(@CurrentUser('userId') userId: string) {
    return this.meetingRoomsService.findAll(userId);
  }

  @Get(':id')
  findOne(@CurrentUser('userId') userId: string, @Param('id') id: string) {
    return this.meetingRoomsService.findOne(userId, id);
  }

  @Patch(':id')
  update(
    @CurrentUser('userId') userId: string,
    @Param('id') id: string,
    @Body() updateMeetingRoomDto: UpdateMeetingRoomDto,
  ) {
    return this.meetingRoomsService.update(userId, id, updateMeetingRoomDto);
  }

  @Delete(':id')
  remove(@CurrentUser('userId') userId: string, @Param('id') id: string) {
    return this.meetingRoomsService.remove(userId, id);
  }
}
