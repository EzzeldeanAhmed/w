import { IsString, IsNotEmpty, MinLength, MaxLength } from 'class-validator';

export class GenerateSectionsDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(10, { message: 'Website idea must be at least 10 characters long' })
  @MaxLength(500, { message: 'Website idea must not exceed 500 characters' })
  websiteIdea: string;
} 