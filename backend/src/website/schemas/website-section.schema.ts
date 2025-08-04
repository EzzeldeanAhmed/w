import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type WebsiteSectionDocument = WebsiteSection & Document;

@Schema()
export class WebsiteSection {
  id?: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  content: string;

  @Prop({ required: true })
  order: number;
}

export const WebsiteSectionSchema = SchemaFactory.createForClass(WebsiteSection);

// Transform the document to include id as a string
WebsiteSectionSchema.set('toJSON', {
  transform: function(doc, ret) {
ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  }
}); 