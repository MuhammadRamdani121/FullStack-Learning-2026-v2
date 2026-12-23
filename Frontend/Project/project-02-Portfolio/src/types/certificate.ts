export interface Certificate {
  id: number;
  slug: string;
  title: string;
  issuer: string;
  date: string;
  pdfUrl: string;
  credentialUrl: string;
  featured: boolean;
}
