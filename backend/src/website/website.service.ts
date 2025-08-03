import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { WebsiteIdea, WebsiteIdeaDocument } from './schemas/website-idea.schema';
import { WebsiteSection } from './schemas/website-section.schema';
import { GenerateSectionsDto } from './dto/generate-sections.dto';

@Injectable()
export class WebsiteService {
  constructor(
    @InjectModel(WebsiteIdea.name) private websiteIdeaModel: Model<WebsiteIdeaDocument>,
  ) {}

  async generateSections(dto: GenerateSectionsDto): Promise<WebsiteIdea> {
    try {
      // This is where you would integrate with an AI service
      // For now, we'll generate dummy sections based on the website idea
      const sections = this.generateDummySections(dto.websiteIdea);
      
      // Save to database
      const websiteIdea = new this.websiteIdeaModel({
        title: dto.websiteIdea,
        description: `Website idea: ${dto.websiteIdea}`,
        sections: sections,
      });
      
      await websiteIdea.save();
      
      console.log('Saved website idea:', websiteIdea);
      console.log('Website idea ID:', websiteIdea.id);
      console.log('Website idea _id:', websiteIdea._id);
      
      return websiteIdea;
    } catch (error) {
      throw new BadRequestException('Failed to generate sections');
    }
  }

  async getWebsiteIdea(id: string): Promise<WebsiteIdea> {
    try {
      const websiteIdea = await this.websiteIdeaModel.findById(id).exec();
      if (!websiteIdea) {
        throw new BadRequestException('Website idea not found');
      }
      return websiteIdea;
    } catch (error) {
      console.error('Error fetching website idea:', error);
      throw new BadRequestException('Invalid website idea ID');
    }
  }

  async getAllWebsiteIdeas(): Promise<WebsiteIdea[]> {
    return this.websiteIdeaModel.find().sort({ createdAt: -1 }).exec();
  }

  private generateDummySections(websiteIdea: string): WebsiteSection[] {
    // Generate contextual sections based on the website idea
    const idea = websiteIdea.toLowerCase();
    
    let sections: WebsiteSection[] = [];
    
    if (idea.includes('bakery') || idea.includes('food') || idea.includes('restaurant')) {
      sections = [
        {
          name: 'Hero Section',
          content: `Welcome to our delicious bakery! We specialize in fresh, handmade breads, pastries, and cakes. Our artisanal approach ensures every bite is a moment of pure joy. Visit us today and experience the difference that passion and quality ingredients make.`,
          order: 1,
        },
        {
          name: 'About Us',
          content: `Founded with a passion for creating exceptional baked goods, our bakery has been serving the community for over 10 years. We use only the finest ingredients, sourced locally whenever possible. Our master bakers combine traditional techniques with modern innovation to bring you the perfect balance of taste and texture.`,
          order: 2,
        },
        {
          name: 'Contact & Location',
          content: `Visit us at 123 Baker Street, Downtown. We're open Monday through Saturday, 6 AM to 8 PM. Call us at (555) 123-4567 or email orders@ourbakery.com for custom orders and special events. Free delivery available for orders over $50.`,
          order: 3,
        },
      ];
    } else if (idea.includes('photographer') || idea.includes('portfolio')) {
      sections = [
        {
          name: 'Hero Section',
          content: `Capturing life's beautiful moments, one frame at a time. I'm a professional photographer specializing in portraits, weddings, and commercial photography. Let me tell your story through the lens of creativity and passion.`,
          order: 1,
        },
        {
          name: 'Portfolio Gallery',
          content: `Explore my latest work showcasing diverse styles and subjects. From intimate wedding ceremonies to corporate headshots, each image is crafted with attention to detail and artistic vision. My portfolio reflects years of experience and a deep understanding of light, composition, and human emotion.`,
          order: 2,
        },
        {
          name: 'Services & Booking',
          content: `I offer comprehensive photography services including engagement sessions, wedding coverage, family portraits, and commercial projects. Packages start at $200. Contact me to discuss your vision and book your session. Available for travel throughout the region.`,
          order: 3,
        },
      ];
    } else if (idea.includes('e-commerce') || idea.includes('shop') || idea.includes('store')) {
      sections = [
        {
          name: 'Hero Section',
          content: `Discover unique, handcrafted treasures in our online store. We curate the finest selection of handmade jewelry, home decor, and artisan goods. Each piece tells a story and brings beauty to your everyday life. Shop with confidence knowing every item is carefully selected for quality and craftsmanship.`,
          order: 1,
        },
        {
          name: 'Featured Products',
          content: `Browse our carefully curated collection of handmade jewelry, home decor, and artisan goods. From delicate necklaces to statement pieces, rustic home accessories to modern decor, we offer something for every style and occasion. All items are made by skilled artisans using sustainable materials.`,
          order: 2,
        },
        {
          name: 'Shopping & Support',
          content: `Secure checkout with multiple payment options. Free shipping on orders over $75. 30-day return policy. Need help? Contact our customer service team at support@ourstore.com or call (555) 987-6543. We're here to ensure your shopping experience is exceptional.`,
          order: 3,
        },
      ];
    } else {
      // Default sections for any other type of website
      sections = [
        {
          name: 'Hero Section',
          content: `Welcome to our website! We're excited to share our passion and expertise with you. Whether you're looking for information, services, or inspiration, you've come to the right place. Let us help you achieve your goals and bring your vision to life.`,
          order: 1,
        },
        {
          name: 'About Us',
          content: `We are a dedicated team committed to delivering exceptional value and outstanding service. With years of experience and a deep understanding of our industry, we help our clients succeed and grow. Our mission is to exceed expectations and build lasting relationships.`,
          order: 2,
        },
        {
          name: 'Contact Information',
          content: `Ready to get started? We'd love to hear from you! Reach out to us via email at info@ourcompany.com or call us at (555) 123-4567. Our office is located at 456 Business Ave, Suite 100. We're available Monday through Friday, 9 AM to 6 PM.`,
          order: 3,
        },
      ];
    }

    // Return sections without manual IDs - MongoDB will handle them
    return sections;
  }
} 