import { BlogPost, Article } from './types';

const BLOG_GRAPHQL_FIELDS = `
  title
  date
  banner {
    url
    width
    height
  }
  photographsCollection {
    items {
      url
      width
      height
    }
  }
  location
  thumbnail {
    url
    width
    height
  }
  excerpt
  videos
  searchText
  slug
   contentfulMetadata {
        tags {
            id
            name
        }
      }
  description  {
    json
  }
`;

const ARTICLE_GRAPHQL_FIELDS = `
  title
  date
  banner {
    url
    width
    height
  }
  photographsCollection(limit: 20) {
    items {
      url
      width
      height
    }
  }
  photographs2Collection(limit: 20) {
    items {
      url
      width
      height
    }
  }
  photographs3Collection(limit: 20) {
    items {
      url
      width
      height
    }
  }
  location
  thumbnail {
    url
    width
    height
  }
  excerpt
  videos
  searchText
  slug
   contentfulMetadata {
        tags {
            id
            name
        }
      }
  description  {
    json
  }
  description2  {
    json
  }
  description3  {
    json
  }
`;

async function fetchGraphQL(query: string, preview = false): Promise<any> {
  const spaceId = process.env.CONTENTFUL_SPACE_ID;
  const token = preview ? process.env.CONTENTFUL_PREVIEW_ACCESS_TOKEN : process.env.CONTENTFUL_ACCESS_TOKEN;
  
  console.log(`fetchGraphQL - spaceId: ${spaceId}, preview: ${preview}, token starts with: ${token ? token.substring(0, 5) : 'undefined'}`);
  
  try {
    const res = await fetch(`https://graphql.contentful.com/content/v1/spaces/${spaceId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ query }),
      next: { tags: ['blog'] },
    });
    
    const json = await res.json();
    if (json.errors) {
      console.error("fetchGraphQL - GraphQL errors encountered:", JSON.stringify(json.errors, null, 2));
    }
    return json;
  } catch (err) {
    console.error("fetchGraphQL - network error:", err);
    throw err;
  }
}

function extractPost(fetchResponse: any): any {
  return fetchResponse?.data?.blogCollection?.items?.[0];
}

function extractPostEntries(fetchResponse: any): any[] {
  return fetchResponse?.data?.blogCollection?.items;
}

export async function getPreviewPostBySlug(slug: string | null): Promise<any> {
  const entry = await fetchGraphQL(
    `query {
      blogCollection(where: { slug: "${slug}" }, preview: true, limit: 1) {
        items {
          ${BLOG_GRAPHQL_FIELDS}
        }
      }
    }`,
    true
  );
  return extractPost(entry);
}

export async function getAllPosts(isDraftMode: boolean, filter?: any): Promise<BlogPost[]> {
  const entries = await fetchGraphQL(
    `query {
      blogCollection(where: { slug_exists: true }, order: date_DESC, preview: ${isDraftMode ? 'true' : 'false'
    }, limit: 20) {
        items {
          ${BLOG_GRAPHQL_FIELDS}
        }
      }
    }`,
    isDraftMode
  );
  return extractPostEntries(entries);
}

export async function getPostAndMorePosts(
  slug: string,
  preview: boolean
): Promise<{
  blog: BlogPost;
  moreBlogs: BlogPost[];
}> {
  const entry = await fetchGraphQL(
    `query {
      blogCollection(where: { slug: "${slug}" }, preview: ${preview ? 'true' : 'false'}, limit: 1) {
        items {
          ${BLOG_GRAPHQL_FIELDS}
        }
      }
    }`,
    preview
  );
  const entries = await fetchGraphQL(
    `query {
      blogCollection(where: { slug_not_in: "${slug}" }, order: date_DESC, preview: ${preview ? 'true' : 'false'
    }, limit: 10) {
        items {
          ${BLOG_GRAPHQL_FIELDS}
        }
      }
    }`,
    preview
  );

  const selectRandom = (arr: any[], n: number) => {
    let result = new Array(n);
    let len = arr.length;
    const taken = new Array(len);
    if (n > len) {
      n = len;
      result = new Array(n);
    }
    while (n--) {
      const x = Math.floor(Math.random() * len);
      result[n] = arr[x in taken ? taken[x] : x];
      taken[x] = --len in taken ? taken[len] : len;
    }
    return result;
  };
  return {
    blog: extractPost(entry),
    moreBlogs: selectRandom(extractPostEntries(entries), 5),
  };
}

interface BlogQuery {
  query: string;
  page: number;
  sort?: string;
  limit?: number;
  // category?: string;
}

function buildBlogFilter(query: BlogQuery) {
  const limit = query.limit ?? 24;
  const skip = (query.page - 1) * limit;
  let filterString = '';

  if (query.query) {
    // search title
    // search searchText
    // or filter
    filterString = `OR: [ {title_contains: "${query.query}"}, {searchText_contains: "${query.query}"} ]`;
  }
  // if (query.category) {
  //     filters.push(`category_contains_some: "${query.category}"`);
  // }
  return `where: { ${filterString} }, skip: ${skip}, limit: ${limit}, order: ${query.sort ?? 'date_DESC'}`;
}

export const blog = {
  getTotalBlog: async (): Promise<number> => {
    const entries = await fetchGraphQL(
      `query {
            blogCollection {
              total
            }
          }`
    );
    return entries?.data?.blogCollection?.total;
  },
  getAllBlog: async (query: BlogQuery): Promise<BlogPost[]> => {
    const entries = await fetchGraphQL(
      `query {
            blogCollection(${buildBlogFilter(query)}) {
              items {
                ${BLOG_GRAPHQL_FIELDS}
              }
            }
          }`
    );
    return entries?.data?.blogCollection?.items;
  },

  getBlogBySlug: async (slug: string): Promise<BlogPost> => {
    const entry = await fetchGraphQL(
      `query {
            blogCollection(where: { slug: "${slug}" }, limit: 1) {
              items {
                ${BLOG_GRAPHQL_FIELDS}
              }
            }
          }`
    );
    return entry?.data?.blogCollection?.items?.[0];
  },
};

function extractArticle(fetchResponse: any): any {
  return fetchResponse?.data?.articleCollection?.items?.[0];
}

function extractArticleEntries(fetchResponse: any): any[] {
  return fetchResponse?.data?.articleCollection?.items;
}

export async function getAllArticles(query: BlogQuery): Promise<Article[]> {
  const entries = await fetchGraphQL(
    `query {
            articleCollection(${buildBlogFilter(query)}) {
              items {
                ${ARTICLE_GRAPHQL_FIELDS}
              }
            }
          }`
  );
  return entries?.data?.articleCollection?.items;
}

export async function getArticleBySlug(slug: string): Promise<Article> {
  const entry = await fetchGraphQL(
    `query {
            articleCollection(where: { slug: "${slug}" }, limit: 1) {
              items {
                ${ARTICLE_GRAPHQL_FIELDS}
              }
            }
          }`
  );
  return entry?.data?.articleCollection?.items?.[0];
}

export async function getArticleAndMoreArticles(
  slug: string,
  preview: boolean
): Promise<{
  article: Article;
  moreArticles: Article[];
}> {
  const entry = await fetchGraphQL(
    `query {
      articleCollection(where: { slug: "${slug}" }, preview: ${preview ? 'true' : 'false'}, limit: 1) {
        items {
          ${ARTICLE_GRAPHQL_FIELDS}
        }
      }
    }`,
    preview
  );
  const entries = await fetchGraphQL(
    `query {
      articleCollection(where: { slug_not_in: "${slug}" }, order: date_DESC, preview: ${preview ? 'true' : 'false'
    }, limit: 10) {
        items {
          ${ARTICLE_GRAPHQL_FIELDS}
        }
      }
    }`,
    preview
  );

  const selectRandom = (arr: any[], n: number) => {
    let result = new Array(n);
    let len = arr.length;
    const taken = new Array(len);
    if (n > len) {
      n = len;
      result = new Array(n);
    }
    while (n--) {
      const x = Math.floor(Math.random() * len);
      result[n] = arr[x in taken ? taken[x] : x];
      taken[x] = --len in taken ? taken[len] : len;
    }
    return result;
  };
  return {
    article: extractArticle(entry),
    moreArticles: selectRandom(extractArticleEntries(entries), 5),
  };
}

export async function getArticlesByTag(
  tag: string,
  preview: boolean
): Promise<Article[]> {
  const camelCaseTag = tag.replace(/-([a-z])/g, (g) => g[1].toUpperCase());
  const tagIds = Array.from(new Set([tag, camelCaseTag]));

  const entries = await fetchGraphQL(
    `query {
      articleCollection(
        where: { contentfulMetadata: { tags: { id_contains_some: [${tagIds.map(t => `"${t}"`).join(', ')}] } } }
        order: date_DESC
        preview: ${preview ? 'true' : 'false'}
        limit: 10
      ) {
        items {
          ${ARTICLE_GRAPHQL_FIELDS}
        }
      }
    }`,
    preview
  );
  return entries?.data?.articleCollection?.items || [];
}

export const article = {
  getTotalArticle: async (): Promise<number> => {
    const entries = await fetchGraphQL(
      `query {
            articleCollection {
              total
            }
          }`
    );
    return entries?.data?.articleCollection?.total;
  },
  getAllArticle: getAllArticles,
  getArticleBySlug: getArticleBySlug,
  getArticlesByTag: getArticlesByTag,
};


export interface HeavyBudgetFilm {
  title: string;
  tagline: string;
  youtubeUrl: string;
  exploreUrl: string;
  featuredShot?: {
    url: string;
  };
  featuredShotTitle: string;
  featuredShotDescription: string;
}

export const heavyBudgetFilmService = {
  getFilmData: async (): Promise<HeavyBudgetFilm | null> => {
    try {
      const entry = await fetchGraphQL(
        `query {
          heavyBudgetFilmCollection(limit: 1) {
            items {
              title
              tagline
              youtubeUrl
              exploreUrl
              featuredShot {
                url
              }
              featuredShotTitle
              featuredShotDescription
            }
          }
        }`
      );
      return entry?.data?.heavyBudgetFilmCollection?.items?.[0] || null;
    } catch (e) {
      console.error("Failed to fetch heavyBudgetFilmCollection from Contentful:", e);
      return null;
    }
  }
};

export interface ContentfulSong {
  title: string;
  duration: string;
  category: string;
  image?: {
    url: string;
  };
}

export interface Artist {
  name: string;
  role: string;
  location: string;
  genre: string;
  activeSince: string;
  biography: string[];
  songs?: ContentfulSong[];
  galleryImages?: {
    url: string;
  }[];
  featuredVideoUrl: string;
  featuredVideoTitle: string;
  featuredVideoCategory: string;
  featuredVideoSubTitle: string;
  featuredVideoDate: string;
  featuredVideoCreator: string;
  recentsTitle: string;
  recentsSubtitle: string;
  recentsText1: string;
  recentsText2: string;
  profilePicture?: {
    url: string;
  };
}

export const artistService = {
  getArtistData: async (): Promise<Artist | null> => {
    try {
      const entry = await fetchGraphQL(
        `query {
          artistCollection(limit: 1) {
            items {
              name
              role
              location
              genre
              activeSince
              biography
              songsCollection {
                items {
                  title
                  duration
                  category
                  image {
                    url
                  }
                }
              }
              galleryImagesCollection {
                items {
                  url
                }
              }
              featuredVideoUrl
              featuredVideoTitle
              featuredVideoCategory
              featuredVideoSubTitle
              featuredVideoDate
              featuredVideoCreator
              recentsTitle
              recentsSubtitle
              recentsText1
              recentsText2
              profilePicture {
                url
              }
            }
          }
        }`
      );
      const item = entry?.data?.artistCollection?.items?.[0];
      if (!item) return null;
      return {
        ...item,
        songs: item.songsCollection?.items || [],
        galleryImages: item.galleryImagesCollection?.items || []
      };
    } catch (e) {
      console.error("Failed to fetch artistCollection from Contentful:", e);
      return null;
    }
  }
};
