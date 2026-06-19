export interface ProductsSectionProps {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  inStock: boolean;
  rating: number;
}

export const Products: ProductsSectionProps[] = [
  {
    id: 1,
    name: "iPhone 16",
    category: "Smartphone",
    price: 1200,
    image:
      "https://www.machines.com.my/cdn/shop/files/iPhone_16_Pink_PDP_Image_Position_1a_Pink_Colour__MY-EN.jpg?v=1725954714",
    inStock: true,
    rating: 4.8,
  },
  {
    id: 2,
    name: "MacBook Air M2",
    category: "Ordinateur",
    price: 1500,
    image: "https://magimag.ma/web/image/product.template/6429/image_1024?unique=b4af3da",
    inStock: true,
    rating: 4.7,
  },
  {
    id: 3,
    name: "Sony Headphones",
    category: "Audio",
    price: 200,
    image:
      "https://sonyworld.ma/cdn/shop/files/sony-WH1000XM4S-3.jpg?v=1704971136&width=1445",
    inStock: true,
    rating: 4.5,
  },
  {
    id: 4,
    name: "Samsung Galaxy S24",
    category: "Smartphone",
    price: 950,
    image: "https://www.boutika.co.ma/51440-medium_default/samsung-galaxy-s24.jpg",
    inStock: true,
    rating: 4.4,
  },
  {
    id: 5,
    name: "Dell XPS 15",
    category: "Ordinateur",
    price: 1700,
    image: "https://m3.ngt.ma/22451-large_default/ordinateur-portable-dell-xps-15-9530-i7-13th-dl-xps9530-i7-32go.jpg",
    inStock: false,
    rating: 4.3,
  },
  {
    id: 6,
    name: "iPad Pro 12.9",
    category: "Tablette",
    price: 1100,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWh9AdVtxsXqYiDh8WiR_XFqdw3gnBKAoWGA&s",
    inStock: true,
    rating: 4.6,
  },
  {
    id: 7,
    name: "Apple Watch Ultra 2",
    category: "Montre connectée",
    price: 850,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMt5EPVYKNL-VhjPUCXmvGaz7z4XPPxcfOug&s",
    inStock: true,
    rating: 4.5,
  },
  {
    id: 8,
    name: "PlayStation 5",
    category: "Console",
    price: 550,
    image: "https://www.ultrapc.ma/60810-large_default/sony-playstation-5-slim-digital-edition.jpg",
    inStock: false,
    rating: 4.9,
  },
  {
    id: 9,
    name: "JBL Flip 6",
    category: "Audio",
    price: 130,
    image: "https://www.ultrapc.ma/30723-large_default/jbl-haut-parleurs-flip-6-noir.jpg",
    inStock: true,
    rating: 4.2,
  },
];
