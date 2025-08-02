
export type Variant = {
  id: string;
  name: string;
  is_top_variant: boolean;
  specs: {
    engine: string;
    transmission: string;
    mileage: string;
  };
  features: string[];
  colours: { name: string; hex: string }[];
  images: {
    front: string;
    rear: string;
    left: string;
    right: string;
    interior: string;
  };
  view360?: {
    type: "frame-sequence" | "model";
    frames?: string[];
    model3d?: string;
  };
  price_odisha: string;
  modelName: string;
  brandName: string;
};

export const sampleVariants: Variant[] = [
  {
    id: "baleno_alpha",
    name: "Alpha",
    is_top_variant: true,
    specs: {
      engine: "1.2L Petrol",
      transmission: "Manual",
      mileage: "21 km/l",
    },
    features: ["ABS", "Dual Airbags", "Touchscreen Infotainment", "LED Headlamps"],
    colours: [
      { name: "Pearl White", hex: "#ffffff" },
      { name: "Canyon Red", hex: "#b22222" },
      { name: "Midnight Blue", hex: "#1f3b5f" },
    ],
    images: {
      front: "https://via.placeholder.com/400x200?text=Front+View",
      rear: "https://via.placeholder.com/200x100?text=Rear+View",
      left: "https://via.placeholder.com/200x100?text=Left+View",
      right: "https://via.placeholder.com/200x100?text=Right+View",
      interior: "https://via.placeholder.com/200x100?text=Interior",
    },
    view360: {
      type: "frame-sequence",
      frames: [
        "https://via.placeholder.com/400x200?text=360+1",
        "https://via.placeholder.com/400x200?text=360+2",
        "https://via.placeholder.com/400x200?text=360+3",
      ],
    },
    price_odisha: "₹9.2L (Bhubaneswar)",
    modelName: "Baleno",
    brandName: "Maruti Suzuki",
  },
  {
    id: "nexon_xz_plus",
    name: "XZ Plus",
    is_top_variant: true,
    specs: {
      engine: "1.5L Diesel",
      transmission: "Automatic",
      mileage: "18 km/l",
    },
    features: ["6 Airbags", "Sunroof", "ESP", "Touchscreen"],
    colours: [
      { name: "Calypso Red", hex: "#c0392b" },
      { name: "Sky Blue", hex: "#5dade2" },
    ],
    images: {
      front: "https://via.placeholder.com/400x200?text=Nexon+Front",
      rear: "https://via.placeholder.com/200x100?text=Nexon+Rear",
      left: "https://via.placeholder.com/200x100?text=Nexon+Left",
      right: "https://via.placeholder.com/200x100?text=Nexon+Right",
      interior: "https://via.placeholder.com/200x100?text=Nexon+Interior",
    },
    view360: {
      type: "frame-sequence",
      frames: [
        "https://via.placeholder.com/400x200?text=Nexon+360+1",
        "https://via.placeholder.com/400x200?text=Nexon+360+2",
        "https://via.placeholder.com/400x200?text=Nexon+360+3",
      ],
    },
    price_odisha: "₹12.8L (Bhubaneswar)",
    modelName: "Nexon",
    brandName: "Tata Motors",
  },
];
