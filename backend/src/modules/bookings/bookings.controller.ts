import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Controller('bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post()
  create(
    @CurrentUser('userId') userId: string,
    @Body() createBookingDto: CreateBookingDto,
  ) {
    return this.bookingsService.create(userId, createBookingDto);
  }

  @Get()
  findAll(
    @CurrentUser('userId') userId: string,
    @Query('roomId') roomId?: string,
  ) {
    return this.bookingsService.findAll(userId, roomId);
  }

  @Get(':id')
  findOne(@CurrentUser('userId') userId: string, @Param('id') id: string) {
    return this.bookingsService.findOne(userId, id);
  }

  @Get(':id/participants')
  getParticipants(
    @CurrentUser('userId') userId: string,
    @Param('id') id: string,
  ) {
    return this.bookingsService.getParticipants(userId, id);
  }

  @Patch(':id')
  update(
    @CurrentUser('userId') userId: string,
    @Param('id') id: string,
    @Body() updateBookingDto: UpdateBookingDto,
  ) {
    return this.bookingsService.update(userId, id, updateBookingDto);
  }

  @Delete(':id')
  remove(@CurrentUser('userId') userId: string, @Param('id') id: string) {
    return this.bookingsService.remove(userId, id);
  }

  @Post(':id/join')
  join(@CurrentUser('userId') userId: string, @Param('id') id: string) {
    return this.bookingsService.setParticipation(userId, id, true);
  }

  @Delete(':id/join')
  leave(@CurrentUser('userId') userId: string, @Param('id') id: string) {
    return this.bookingsService.setParticipation(userId, id, false);
  }
}
