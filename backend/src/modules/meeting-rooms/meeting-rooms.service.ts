import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Role } from 'src/generated/prisma/client';
import { CreateMeetingRoomDto } from './dto/create-meeting-room.dto';
import { UpdateMeetingRoomDto } from './dto/update-meeting-room.dto';

@Injectable()
export class MeetingRoomsService {
  constructor(private readonly prisma: PrismaService) {}

  async getRoomRole(userId: string, roomId: string): Promise<Role | null> {
    const room = await this.prisma.meetingRoom.findUnique({
      where: { id: roomId },
      select: {
        ownerId: true,
        memberRooms: { where: { memberId: userId }, select: { role: true } },
      },
    });
    if (!room) return null;
    if (room.ownerId === userId) return Role.ADMIN;
    return room.memberRooms[0]?.role ?? null;
  }

  async assertRoomAdmin(userId: string, roomId: string): Promise<void> {
    const role = await this.getRoomRole(userId, roomId);
    if (role !== Role.ADMIN) {
      throw new ForbiddenException('Only room admins can perform this action');
    }
  }

  async create(userId: string, dto: CreateMeetingRoomDto) {
    return this.prisma.meetingRoom.create({
      data: {
        ...dto,
        ownerId: userId,
        memberRooms: { create: { memberId: userId, role: Role.ADMIN } },
      },
    });
  }

  findAll(userId: string) {
    return this.prisma.meetingRoom.findMany({
      where: {
        OR: [
          { ownerId: userId },
          { memberRooms: { some: { memberId: userId } } },
        ],
      },
    });
  }

  async findOne(userId: string, id: string) {
    const role = await this.getRoomRole(userId, id);
    if (!role) throw new ForbiddenException('Not a member of this room');

    const room = await this.prisma.meetingRoom.findUnique({
      where: { id },
      include: { memberRooms: true, bookings: true },
    });
    if (!room) throw new NotFoundException('Meeting room not found');
    return room;
  }

  async update(userId: string, id: string, dto: UpdateMeetingRoomDto) {
    await this.assertRoomAdmin(userId, id);
    return this.prisma.meetingRoom.update({ where: { id }, data: dto });
  }

  async remove(userId: string, id: string) {
    const room = await this.prisma.meetingRoom.findUnique({
      where: { id },
      select: { ownerId: true },
    });
    if (!room) throw new NotFoundException('Meeting room not found');
    if (room.ownerId !== userId) {
      throw new ForbiddenException('Only the room owner can delete this room');
    }
    return this.prisma.meetingRoom.delete({ where: { id } });
  }
}
