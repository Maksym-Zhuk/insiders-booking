import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from 'src/generated/prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { MeetingRoomsService } from '../meeting-rooms/meeting-rooms.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';

@Injectable()
export class BookingsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly meetingRooms: MeetingRoomsService,
  ) {}

  private async assertNoOverlap(
    meetingRoomId: string,
    start: Date,
    end: Date,
    excludeId?: string,
  ) {
    const conflict = await this.prisma.booking.findFirst({
      where: {
        meetingRoomId,
        id: excludeId ? { not: excludeId } : undefined,
        startTime: { lt: end },
        endTime: { gt: start },
      },
    });
    if (conflict) {
      throw new ConflictException('Booking overlaps with an existing one');
    }
  }

  private readonly participants = {
    participants: { select: { id: true, name: true, email: true } },
  } satisfies Prisma.BookingInclude;

  async create(userId: string, dto: CreateBookingDto) {
    await this.meetingRooms.assertRoomAdmin(userId, dto.meetingRoomId);

    const start = new Date(dto.startTime);
    const end = new Date(dto.endTime);
    if (end <= start) {
      throw new BadRequestException('endTime must be after startTime');
    }
    await this.assertNoOverlap(dto.meetingRoomId, start, end);

    return this.prisma.booking.create({
      data: {
        userId,
        meetingRoomId: dto.meetingRoomId,
        startTime: start,
        endTime: end,
        description: dto.description,
      },
      include: this.participants,
    });
  }

  findAll(userId: string, roomId?: string) {
    return this.prisma.booking.findMany({
      where: {
        meetingRoomId: roomId,
        meetingRoom: {
          OR: [
            { ownerId: userId },
            { memberRooms: { some: { memberId: userId } } },
          ],
        },
      },
      include: this.participants,
    });
  }

  async findOne(userId: string, id: string) {
    const booking = await this.prisma.booking.findUnique({
      where: { id },
      include: this.participants,
    });
    if (!booking) throw new NotFoundException('Booking not found');

    const role = await this.meetingRooms.getRoomRole(
      userId,
      booking.meetingRoomId,
    );
    if (!role) throw new ForbiddenException('Not a member of this room');
    return booking;
  }

  async getParticipants(userId: string, id: string) {
    const booking = await this.prisma.booking.findUnique({
      where: { id },
      select: {
        meetingRoomId: true,
        participants: { select: { id: true, name: true, email: true } },
      },
    });
    if (!booking) throw new NotFoundException('Booking not found');

    const role = await this.meetingRooms.getRoomRole(
      userId,
      booking.meetingRoomId,
    );
    if (!role) throw new ForbiddenException('Not a member of this room');

    return booking.participants;
  }

  async update(userId: string, id: string, dto: UpdateBookingDto) {
    const booking = await this.prisma.booking.findUnique({ where: { id } });
    if (!booking) throw new NotFoundException('Booking not found');
    await this.meetingRooms.assertRoomAdmin(userId, booking.meetingRoomId);

    const start = dto.startTime ? new Date(dto.startTime) : booking.startTime;
    const end = dto.endTime ? new Date(dto.endTime) : booking.endTime;
    if (end <= start) {
      throw new BadRequestException('endTime must be after startTime');
    }
    await this.assertNoOverlap(booking.meetingRoomId, start, end, id);

    return this.prisma.booking.update({
      where: { id },
      data: { startTime: start, endTime: end, description: dto.description },
      include: this.participants,
    });
  }

  async remove(userId: string, id: string) {
    const booking = await this.prisma.booking.findUnique({ where: { id } });
    if (!booking) throw new NotFoundException('Booking not found');
    await this.meetingRooms.assertRoomAdmin(userId, booking.meetingRoomId);
    return this.prisma.booking.delete({ where: { id } });
  }

  async setParticipation(userId: string, id: string, joining: boolean) {
    const booking = await this.prisma.booking.findUnique({ where: { id } });
    if (!booking) throw new NotFoundException('Booking not found');

    const role = await this.meetingRooms.getRoomRole(
      userId,
      booking.meetingRoomId,
    );
    if (!role) throw new ForbiddenException('Not a member of this room');

    return this.prisma.booking.update({
      where: { id },
      data: {
        participants: joining
          ? { connect: { id: userId } }
          : { disconnect: { id: userId } },
      },
      include: this.participants,
    });
  }
}
