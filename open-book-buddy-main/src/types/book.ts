export interface Book {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
  isbn?: string[];
  publisher?: string[];
  language?: string[];
  subject?: string[];
  number_of_pages_median?: number;
}

export interface SearchResponse {
  docs: Book[];
  numFound: number;
  start: number;
}
