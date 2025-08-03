export interface WebsiteSection {
  id: string;
  name: string;
  content: string;
  order: number;
}

export interface WebsiteIdea {
  id: string;
  title: string;
  description: string;
  sections: WebsiteSection[];
  createdAt: Date;
  updatedAt: Date;
}

export interface GenerateSectionsRequest {
  websiteIdea: string;
}

export interface GenerateSectionsResponse {
  id: string;
  title: string;
  description: string;
  sections: WebsiteSection[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ApiError {
  message: string;
  status: number;
} 