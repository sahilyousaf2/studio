export type MenuItemCategory = 'Burgers' | 'Pizzas' | 'Drinks' | 'Deals';

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuItemCategory;
  imageId: string;
};

export type GalleryImage = {
  id: string;
  imageId: string;
  description: string;
};
