export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  parentId?: string;
  icon?: string;
  orderIndex?: number;
  createdAt?: string;
  updatedAt?: string;
  parent?: Category;
  children?: Category[];
}