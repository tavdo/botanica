import type { Bouquet, Flower } from "@/types/database";

export const MOCK_FLOWERS: Flower[] = [
  {
    id: "mock-1",
    name_ka: "ვარდა",
    price_per_stem: 3.5,
    image_url:
      "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=400&h=400&fit=crop",
    in_stock: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "mock-2",
    name_ka: "ტიტა",
    price_per_stem: 2.0,
    image_url:
      "https://images.unsplash.com/photo-1490750967868-88aa448d1122?w=400&h=400&fit=crop",
    in_stock: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "mock-3",
    name_ka: "გედევრა",
    price_per_stem: 2.5,
    image_url:
      "https://images.unsplash.com/photo-1508616518555-aa64a1048bf1?w=400&h=400&fit=crop",
    in_stock: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "mock-4",
    name_ka: "ლილია",
    price_per_stem: 4.0,
    image_url:
      "https://images.unsplash.com/photo-1582794543139-59e8a3b5a762?w=400&h=400&fit=crop",
    in_stock: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "mock-5",
    name_ka: "პიონი",
    price_per_stem: 5.0,
    image_url:
      "https://images.unsplash.com/photo-1462275646924-a51e7ebf3b44?w=400&h=400&fit=crop",
    in_stock: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "mock-6",
    name_ka: "hortensia",
    price_per_stem: 4.5,
    image_url:
      "https://images.unsplash.com/photo-1591886963781-a593eda5582e?w=400&h=400&fit=crop",
    in_stock: true,
    created_at: new Date().toISOString(),
  },
];

export const MOCK_BOUQUETS: Bouquet[] = [
  {
    id: "mock-b1",
    name_ka: "რომანტიკული ვარდები",
    description_ka:
      "12 ვარდის ელეგანტური თაიგული, იდეალურია სიყვარულის გამოხატვისთვის.",
    price: 85,
    image_urls: [
      "https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=800&h=600&fit=crop",
    ],
    occasion: "just_because",
    active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "mock-b2",
    name_ka: "დაბადების დღის სიურპრიზი",
    description_ka:
      "ფერადი ყვავილების ნაზი კომპოზიცია, რომელიც გაახარებს ნებისმიერ დაბადების დღეს.",
    price: 65,
    image_urls: [
      "https://images.unsplash.com/photo-1464349095432-e22fbced11fe?w=800&h=600&fit=crop",
    ],
    occasion: "birthday",
    active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "mock-b3",
    name_ka: "ქორწილის ბუკეტი",
    description_ka:
      "თეთრი ვარდებისა და ლილიების კლასიკური კომპოზიცია თქვენი განსაკუთრებული დღისთვის.",
    price: 150,
    image_urls: [
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&h=600&fit=crop",
    ],
    occasion: "wedding",
    active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "mock-b4",
    name_ka: "წლიურის ბუკეტი",
    description_ka:
      "პიონებისა და ვარდების ნაზი შეხვედრა — იდეალური საჩუქარი ურთიერთობის წლიურზე.",
    price: 95,
    image_urls: [
      "https://images.unsplash.com/photo-1522673607210-8e2aa1a487a0?w=800&h=600&fit=crop",
    ],
    occasion: "anniversary",
    active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "mock-b5",
    name_ka: "თანაგრძნობის ბუკეტი",
    description_ka:
      "თეთრი ყვავილების ნაზი კომპოზიცია სიმშვიდისა და პატივისცემის გამოხატვისთვის.",
    price: 70,
    image_urls: [
      "https://images.unsplash.com/photo-1490750967868-88aa448d1122?w=800&h=600&fit=crop",
    ],
    occasion: "sympathy",
    active: true,
    created_at: new Date().toISOString(),
  },
];
