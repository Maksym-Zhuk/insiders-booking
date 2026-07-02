import { IsEnum } from 'class-validator';
import { Role } from 'src/generated/prisma/client';

export class UpdateMemberRoomDto {
  @IsEnum(Role)
  role: Role;
}
