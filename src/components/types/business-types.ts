export interface BusinessType {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export type BusinessTypeFormValues = Pick<
  BusinessType,
  "name" | "slug" | "description" | "image" | "isActive"
>;

export const initialBusinessTypes: BusinessType[] = [
  {
    id: "bt-001",
    name: "E-Commerce Store",
    slug: "ecommerce",
    description: "Online retail and product selling business.",
    image: null,
    isActive: true,
    createdAt: "2026-10-12T10:00:00.000Z",
    updatedAt: "2026-10-12T10:00:00.000Z",
  },
  {
    id: "bt-002",
    name: "Restaurant & POS",
    slug: "restaurant-pos",
    description: "Restaurant operations, kitchen and POS management.",
    image: null,
    isActive: true,
    createdAt: "2026-10-15T10:00:00.000Z",
    updatedAt: "2026-10-15T10:00:00.000Z",
  },
  {
    id: "bt-003",
    name: "Healthcare Clinic",
    slug: "healthcare-clinic",
    description: "Clinic, doctor and patient management.",
    image: null,
    isActive: true,
    createdAt: "2026-10-18T10:00:00.000Z",
    updatedAt: "2026-10-18T10:00:00.000Z",
  },
  {
    id: "bt-004",
    name: "Education Platform",
    slug: "education",
    description: "Learning management and online education.",
    image: null,
    isActive: false,
    createdAt: "2026-10-20T10:00:00.000Z",
    updatedAt: "2026-10-20T10:00:00.000Z",
  },
  {
    id: "bt-005",
    name: "Beauty & Cosmetics",
    slug: "beauty-cosmetics",
    description: "Beauty product and cosmetics management.",
    image: null,
    isActive: true,
    createdAt: "2026-10-22T10:00:00.000Z",
    updatedAt: "2026-10-22T10:00:00.000Z",
  },
  {
    id: "bt-006",
    name: "Grocery Store",
    slug: "grocery",
    description: "Grocery inventory, sales and order management.",
    image: null,
    isActive: true,
    createdAt: "2026-10-25T10:00:00.000Z",
    updatedAt: "2026-10-25T10:00:00.000Z",
  },
  {
    id: "bt-007",
    name: "Logistics & Fleet",
    slug: "logistics",
    description: "Fleet, delivery and logistics operations.",
    image: null,
    isActive: false,
    createdAt: "2026-10-27T10:00:00.000Z",
    updatedAt: "2026-10-27T10:00:00.000Z",
  },
  {
    id: "bt-008",
    name: "Digital Products",
    slug: "digital-products",
    description: "Digital products and downloadable services.",
    image: null,
    isActive: true,
    createdAt: "2026-10-30T10:00:00.000Z",
    updatedAt: "2026-10-30T10:00:00.000Z",
  },
];
