import { Controller, Post, Get, Body, Param, HttpCode, HttpStatus } from '@nestjs/common';
import { WebsiteService } from './website.service';
import { GenerateSectionsDto } from './dto/generate-sections.dto';
import { WebsiteIdea } from './schemas/website-idea.schema';
import { WebsiteSection } from './schemas/website-section.schema';

@Controller('website')
export class WebsiteController {
  constructor(private readonly websiteService: WebsiteService) {}

  @Post('generate-sections')
  @HttpCode(HttpStatus.OK)
  async generateSections(@Body() dto: GenerateSectionsDto): Promise<WebsiteIdea> {
    return this.websiteService.generateSections(dto);
  }

  @Get(':id')
  async getWebsiteIdea(@Param('id') id: string): Promise<WebsiteIdea> {
    return this.websiteService.getWebsiteIdea(id);
  }

  @Get()
  async getAllWebsiteIdeas(): Promise<WebsiteIdea[]> {
    return this.websiteService.getAllWebsiteIdeas();
  }
} 