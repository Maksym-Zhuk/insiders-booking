import { IsEmail, IsEnum } from 'class-validator';
import { Role } from 'src/generated/prisma/client';

export class CreateMemberRoomDto {
  @IsEmail()
  email: string;

  @IsEnum(Role)
  role: Role;
}
