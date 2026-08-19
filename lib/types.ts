export interface BlogPost {
    title: string;
    slug: string;
    date: string;
    location: string;
    excerpt: string;
    banner: Asset;
    photographsCollection: Collection<Asset>;
    thumbnail: Asset;
    description: RichText;
    contentfulMetadata: ContentfulMetadata;
    videos: string[];
}

export interface ContentfulMetadata {
    tags: Tag[];
}

export interface Tag {
    id: string;
    name: string;
}

export interface RichText {
    json: any;
}

export interface Collection<T> {
    items: T[];
}

export interface Asset {
    url: string;
    width: number;
    height: number;
}

export interface Article {
    title: string;
    slug: string;
    date: string;
    location: string;
    excerpt: string;
    banner: Asset;
    photographsCollection: Collection<Asset>;
    photographs2Collection: Collection<Asset>;
    photographs3Collection: Collection<Asset>;
    thumbnail: Asset;
    description: RichText;
    description2: RichText;
    description3: RichText;
    contentfulMetadata: ContentfulMetadata;
    videos: string[];
}
