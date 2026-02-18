import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class ProfileDto {
  @IsString()
  @ApiProperty()
  @ApiPropertyOptional()
  username: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  @ApiPropertyOptional()
  description?: string;

  // We add this for Swagger's sake, though Multer handles the actual file
  @ApiProperty({ type: 'string', format: 'binary' })
  @IsOptional()
  @ApiPropertyOptional()
  image: any;
}
