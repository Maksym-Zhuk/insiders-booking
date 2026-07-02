import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { MeetingRoomsService } from '../meeting-rooms/meeting-rooms.service';
import { CreateMemberRoomDto } from './dto/create-member-room.dto';
import { UpdateMemberRoomDto } from './dto/update-member-room.dto';

@Injectable()
export class MemberRoomService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly meetingRooms: MeetingRoomsService,
  ) {}

  private async assertNotOwner(roomId: string, memberId: string) {
    const room = await this.prisma.meetingRoom.findUnique({
      where: { id: roomId },
      select: { ownerId: true },
    });
    if (room?.ownerId === memberId) {
      throw new ForbiddenException("Cannot change the room owner's membership");
    }
  }

  async add(userId: string, roomId: string, dto: CreateMemberRoomDto) {
    await this.meetingRooms.assertRoomAdmin(userId, roomId);

    const member = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (!member) throw new NotFoundException('User not found');
    await this.assertNotOwner(roomId, member.id);

    return this.prisma.memberRoom.upsert({
      where: { memberId_roomId: { memberId: member.id, roomId } },
      create: { memberId: member.id, roomId, role: dto.role },
      update: { role: dto.role },
    });
  }

  async findAll(userId: string, roomId: string) {
    const role = await this.meetingRooms.getRoomRole(userId, roomId);
    if (!role) throw new ForbiddenException('Not a member of this room');

    return this.prisma.memberRoom.findMany({
      where: { roomId },
      include: { member: { select: { id: true, name: true, email: true } } },
    });
  }

  async update(
    userId: string,
    roomId: string,
    memberId: string,
    dto: UpdateMemberRoomDto,
  ) {
    await this.meetingRooms.assertRoomAdmin(userId, roomId);
    await this.assertNotOwner(roomId, memberId);

    return this.prisma.memberRoom.update({
      where: { memberId_roomId: { memberId, roomId } },
      data: { role: dto.role },
    });
  }

  async remove(userId: string, roomId: string, memberId: string) {
    await this.meetingRooms.assertRoomAdmin(userId, roomId);
    await this.assertNotOwner(roomId, memberId);

    return this.prisma.memberRoom.delete({
      where: { memberId_roomId: { memberId, roomId } },
    });
  }
}
