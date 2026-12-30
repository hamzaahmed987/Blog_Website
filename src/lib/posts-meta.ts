export interface BlogPostMeta {
  slug: string;
  readingMinutes: number;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  image: string;
  imageAlt: string;
  publishedAt: string;
  updatedAt: string;
  featured: boolean;
  editorsPick: boolean;
}

export const author = {
  name: "Hamza Ahmed",
  role: "Full Stack & Agentic AI Developer",
  avatar: "/Profile-Picture.jpg",
  bio: "Hamza builds websites, AI agents and digital products, and writes practical notes on technology, development and ideas worth exploring.",
  location: "Karachi, Pakistan",
};

export const posts: BlogPostMeta[] = [
  {
    "slug": "understanding-artificial-intelligence",
    "readingMinutes": 2,
    "title": "Understanding Artificial Intelligence",
    "excerpt": "A clear, practical introduction to how AI systems learn, where they are useful, and where human judgment still matters.",
    "category": "Artificial Intelligence",
    "tags": [
      "AI",
      "Machine Learning",
      "Future"
    ],
    "image": "/ai.avif",
    "imageAlt": "Abstract representation of artificial intelligence",
    "publishedAt": "2026-12-30",
    "updatedAt": "2026-12-31",
    "featured": true,
    "editorsPick": true
  },
  {
    "slug": "web-development-trends",
    "readingMinutes": 2,
    "title": "Web Development Trends Worth Watching",
    "excerpt": "AI-assisted workflows, faster frameworks, edge delivery and better accessibility are reshaping how modern websites are built.",
    "category": "Web Development",
    "tags": [
      "Next.js",
      "Frontend",
      "Performance"
    ],
    "image": "/web.avif",
    "imageAlt": "Web development workspace and code",
    "publishedAt": "2026-12-29",
    "updatedAt": "2026-12-31",
    "featured": true,
    "editorsPick": true
  },
  {
    "slug": "sustainable-living-tips",
    "readingMinutes": 1,
    "title": "Sustainable Living Tips That Actually Fit Real Life",
    "excerpt": "Practical ways to reduce waste, save energy and make more thoughtful choices without turning everyday life into a project.",
    "category": "Sustainability",
    "tags": [
      "Environment",
      "Lifestyle",
      "Habits"
    ],
    "image": "/nat.avif",
    "imageAlt": "Green natural landscape",
    "publishedAt": "2026-12-28",
    "updatedAt": "2026-12-31",
    "featured": true,
    "editorsPick": false
  },
  {
    "slug": "ps5-review",
    "readingMinutes": 2,
    "title": "From Stunning Graphics to Lightning-Fast Load Times: Why PS5 Stands Out",
    "excerpt": "Stunning graphics, fast loading and a controller that changes how games feel — why the PS5 still stands out.",
    "category": "Technology",
    "tags": [
      "Gaming",
      "PlayStation",
      "Hardware"
    ],
    "image": "/p1.png",
    "imageAlt": "From Stunning Graphics to Lightning-Fast Load Times: Why PS5 Stands Out",
    "publishedAt": "2022-08-20",
    "updatedAt": "2026-12-31",
    "featured": false,
    "editorsPick": true
  },
  {
    "slug": "island-life",
    "readingMinutes": 1,
    "title": "The Allure of Island Life: Sun, Sand, and Serenity",
    "excerpt": "Sun, sand and a slower rhythm: what island life teaches us about rest, nature and living deliberately.",
    "category": "Travel",
    "tags": [
      "Islands",
      "Slow Living",
      "Nature"
    ],
    "image": "/p2.png",
    "imageAlt": "The Allure of Island Life: Sun, Sand, and Serenity",
    "publishedAt": "2022-08-20",
    "updatedAt": "2026-12-31",
    "featured": false,
    "editorsPick": false
  },
  {
    "slug": "guide-to-smartphones",
    "readingMinutes": 1,
    "title": "Your Ultimate Guide to the Best Smartphones of 2024",
    "excerpt": "A practical guide to choosing a smartphone around performance, camera, battery life and long-term value.",
    "category": "Technology",
    "tags": [
      "Smartphones",
      "Buying Guide",
      "Mobile"
    ],
    "image": "/p3.png",
    "imageAlt": "Your Ultimate Guide to the Best Smartphones of 2024",
    "publishedAt": "2022-08-20",
    "updatedAt": "2026-12-31",
    "featured": false,
    "editorsPick": true
  },
  {
    "slug": "car-maintenance",
    "readingMinutes": 3,
    "title": "How to Maintain Your Car and Extend Its Lifespan",
    "excerpt": "Simple maintenance habits that protect your car, prevent expensive repairs and extend its lifespan.",
    "category": "Lifestyle",
    "tags": [
      "Cars",
      "Maintenance",
      "Guides"
    ],
    "image": "/p4.png",
    "imageAlt": "How to Maintain Your Car and Extend Its Lifespan",
    "publishedAt": "2022-08-20",
    "updatedAt": "2026-12-31",
    "featured": false,
    "editorsPick": false
  },
  {
    "slug": "nature-healing",
    "readingMinutes": 3,
    "title": "The Healing Power of Nature: Benefits for Mind, Body, and Soul",
    "excerpt": "How time in nature can reduce stress, restore attention and support a healthier mind and body.",
    "category": "Wellness",
    "tags": [
      "Nature",
      "Mindfulness",
      "Health"
    ],
    "image": "/p5.png",
    "imageAlt": "The Healing Power of Nature: Benefits for Mind, Body, and Soul",
    "publishedAt": "2022-08-20",
    "updatedAt": "2026-12-31",
    "featured": false,
    "editorsPick": true
  },
  {
    "slug": "beach-activities",
    "readingMinutes": 3,
    "title": "Beach Activities: Fun Things to Do at the Shore",
    "excerpt": "From swimming and surfing to quiet sunset walks, here are memorable ways to enjoy a day at the shore.",
    "category": "Travel",
    "tags": [
      "Beaches",
      "Adventure",
      "Travel Tips"
    ],
    "image": "/p9.png",
    "imageAlt": "Beach Activities: Fun Things to Do at the Shore",
    "publishedAt": "2022-08-20",
    "updatedAt": "2026-12-31",
    "featured": false,
    "editorsPick": false
  },
  {
    "slug": "property-ownership",
    "readingMinutes": 2,
    "title": "Finding Your Dream Home: A Guide to Property Ownership",
    "excerpt": "A clear starting guide to budgets, locations, financing and the decisions behind buying a home.",
    "category": "Business",
    "tags": [
      "Property",
      "Finance",
      "Home"
    ],
    "image": "/p6.png",
    "imageAlt": "Finding Your Dream Home: A Guide to Property Ownership",
    "publishedAt": "2022-08-20",
    "updatedAt": "2026-12-31",
    "featured": false,
    "editorsPick": false
  },
  {
    "slug": "luxury-cars-2024",
    "readingMinutes": 4,
    "title": "Luxury Cars in 2024: What’s Hot and What’s Not",
    "excerpt": "Electric performance, futuristic cabins and changing tastes: a look at the luxury cars defining the market.",
    "category": "Lifestyle",
    "tags": [
      "Luxury Cars",
      "Electric Vehicles",
      "Automotive"
    ],
    "image": "/p7.png",
    "imageAlt": "Luxury Cars in 2024: What’s Hot and What’s Not",
    "publishedAt": "2022-08-20",
    "updatedAt": "2026-12-31",
    "featured": false,
    "editorsPick": false
  },
  {
    "slug": "luxury-tours-2024",
    "readingMinutes": 3,
    "title": "Luxury Tours: Indulge in the Best of Travel Experiences",
    "excerpt": "Private yachts, safaris, polar expeditions and wine country — travel experiences designed around exclusivity.",
    "category": "Travel",
    "tags": [
      "Luxury Travel",
      "Experiences",
      "Destinations"
    ],
    "image": "/p8.png",
    "imageAlt": "Luxury Tours: Indulge in the Best of Travel Experiences",
    "publishedAt": "2022-08-20",
    "updatedAt": "2026-12-31",
    "featured": false,
    "editorsPick": false
  }
];

export const categories = Array.from(new Set(posts.map((post) => post.category))).sort();
export const tags = Array.from(new Set(posts.flatMap((post) => post.tags))).sort();
export const featuredPosts = posts.filter((post) => post.featured);
export const editorsPicks = posts.filter((post) => post.editorsPick);

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function getRelatedPosts(post: BlogPostMeta, limit = 3) {
  return posts
    .filter((candidate) => candidate.slug !== post.slug)
    .map((candidate) => ({
      candidate,
      score:
        (candidate.category === post.category ? 3 : 0) +
        candidate.tags.filter((tag) => post.tags.includes(tag)).length,
    }))
    .sort((a, b) => b.score - a.score || b.candidate.publishedAt.localeCompare(a.candidate.publishedAt))
    .slice(0, limit)
    .map(({ candidate }) => candidate);
}

export function slugifyTopic(value: string) {
  return value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));
}
