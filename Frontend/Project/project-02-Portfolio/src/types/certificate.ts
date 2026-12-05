export interface Certificate {
  id: number;
  slug: string;
  title: string;
  issuer: string;
  date: string;
  image?: string;
  credentialUrl?: string;
  featured: boolean;
}
