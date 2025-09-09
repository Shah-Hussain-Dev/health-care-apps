export interface SymptomsType {
  id: number;
  hi_id?: number;
  count: number;
  description: string;
  link: string;
  hi_name: string;
  image?:string;
  slug: string;
  taxonomy: string;
  meta: any[];
  _links: Links;
}

export interface Links {
  self: About[];
  collection: About[];
  about: About[];
  'wp:post_type': About[];
  curies: Cury[];
}

export interface About {
  href: string;
}

export interface Cury {
  name: string;
  href: string;
  templated: boolean;
}
