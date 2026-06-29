export type Phone = {
  id: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  description: string;
  specs: {
    display: string;
    processor: string;
    ram: string;
    storage: string;
    camera: string;
    battery: string;
  };
};

export const phones: Phone[] = [
  {
    id: "iphone-15-pro-max",
    name: "iPhone 15 Pro Max",
    brand: "Apple",
    price: 1199,
    image: "/images/iphone-15-pro-max.png",
    description: "The ultimate iPhone experience with a titanium design, A17 Pro chip, and the most advanced camera system.",
    specs: {
      display: "6.7-inch Super Retina XDR display with ProMotion",
      processor: "A17 Pro chip",
      ram: "8GB",
      storage: "256GB, 512GB, 1TB",
      camera: "Pro camera system (48MP Main, 12MP Ultra Wide, 12MP Telephoto)",
      battery: "All-day battery life",
    },
  },
  {
    id: "samsung-galaxy-s24-ultra",
    name: "Samsung Galaxy S24 Ultra",
    brand: "Samsung",
    price: 1299,
    image: "/images/samsung-galaxy-s24-ultra.png",
    description: "Experience the power of Galaxy AI with the new S Pen, a stunning display, and a revolutionary camera.",
    specs: {
      display: "6.8-inch Dynamic AMOLED 2X display",
      processor: "Snapdragon 8 Gen 3 for Galaxy",
      ram: "12GB",
      storage: "256GB, 512GB, 1TB",
      camera: "200MP Wide, 12MP Ultra-Wide, 10MP Telephoto (3x), 50MP Telephoto (5x)",
      battery: "5000 mAh",
    },
  },
  {
    id: "google-pixel-8-pro",
    name: "Google Pixel 8 Pro",
    brand: "Google",
    price: 999,
    image: "/images/google-pixel-8-pro.png",
    description: "The most advanced Pixel camera ever, with Google AI for incredible photos and videos.",
    specs: {
      display: "6.7-inch Super Actua display",
      processor: "Google Tensor G3",
      ram: "12GB",
      storage: "128GB, 256GB, 512GB",
      camera: "50MP Wide, 48MP Ultra-Wide, 48MP Telephoto",
      battery: "Beyond 24-hour battery life",
    },
  },
];