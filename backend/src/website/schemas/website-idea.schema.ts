import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { WebsiteSection, WebsiteSectionSchema } from './website-section.schema';

export type WebsiteIdeaDocument = WebsiteIdea & Document;

@Schema({ timestamps: true })
export class WebsiteIdea {
  id?: string;

  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  description: string;

  @Prop({ type: [WebsiteSectionSchema], required: true })
  sections: WebsiteSection[];

  @Prop({ type: Date, default: Date.now })
  createdAt: Date;

  @Prop({ type: Date, default: Date.now })
  updatedAt: Date;
}

export const WebsiteIdeaSchema = SchemaFactory.createForClass(WebsiteIdea);

// Transform the document to include id as a string
WebsiteIdeaSchema.set('toJSON', {
  transform: function(doc, ret) {
ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  }
}); 