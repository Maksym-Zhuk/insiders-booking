import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { MemberRoomService } from './member-room.service';
import { CreateMemberRoomDto } from './dto/create-member-room.dto';
import { UpdateMemberRoomDto } from './dto/update-member-room.dto';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Controller('meeting-rooms/:roomId/members')
export class MemberRoomController {
  constructor(private readonly memberRoomService: MemberRoomService) {}

  @Post()
  add(
    @CurrentUser('userId') userId: string,
    @Param('roomId') roomId: string,
    @Body() createMemberRoomDto: CreateMemberRoomDto,
  ) {
    return this.memberRoomService.add(userId, roomId, createMemberRoomDto);
  }

  @Get()
  findAll(
    @CurrentUser('userId') userId: string,
    @Param('roomId') roomId: string,
  ) {
    return this.memberRoomService.findAll(userId, roomId);
  }

  @Patch(':memberId')
  update(
    @CurrentUser('userId') userId: string,
    @Param('roomId') roomId: string,
    @Param('memberId') memberId: string,
    @Body() updateMemberRoomDto: UpdateMemberRoomDto,
  ) {
    return this.memberRoomService.update(
      userId,
      roomId,
      memberId,
      updateMemberRoomDto,
    );
  }

  @Delete(':memberId')
  remove(
    @CurrentUser('userId') userId: string,
    @Param('roomId') roomId: string,
    @Param('memberId') memberId: string,
  ) {
    return this.memberRoomService.remove(userId, roomId, memberId);
  }
}
