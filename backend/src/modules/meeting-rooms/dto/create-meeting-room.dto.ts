import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateMeetingRoomDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;
}
