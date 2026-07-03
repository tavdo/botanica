-- Seed data for Botanica Flowers

INSERT INTO flowers (name_ka, price_per_stem, image_url, in_stock) VALUES
  ('ვარდა', 3.50, 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=400&h=400&fit=crop', true),
  ('ტიტა', 2.00, 'https://images.unsplash.com/photo-1490750967868-88aa448d1122?w=400&h=400&fit=crop', true),
  ('ქrysanthemum', 2.50, 'https://images.unsplash.com/photo-1508616518555-aa64a1048bf1?w=400&h=400&fit=crop', true),
  ('ლილია', 4.00, 'https://images.unsplash.com/photo-1582794543139-59e8a3b5a762?w=400&h=400&fit=crop', true),
  ('პიონი', 5.00, 'https://images.unsplash.com/photo-1462275646924-a51e7ebf3b44?w=400&h=400&fit=crop', true),
  ('ჰydrangea', 4.50, 'https://images.unsplash.com/photo-1591886963781-a593eda5582e?w=400&h=400&fit=crop', true),
  ('გიპსოფილა', 1.50, 'https://images.unsplash.com/photo-1464349095432-e22fbced11fe?w=400&h=400&fit=crop', true),
  ('ორქიდეა', 8.00, 'https://images.unsplash.com/photo-1566597638404-4f6d6de0f2d4?w=400&h=400&fit=crop', true),
  ('ალstroemeria', 2.80, 'https://images.unsplash.com/photo-1455659817274-f9110b3f1c48?w=400&h=400&fit=crop', false),
  ('ანemone', 3.20, 'https://images.unsplash.com/photo-1496062031456-07b8f162162f?w=400&h=400&fit=crop', true);

INSERT INTO bouquets (name_ka, description_ka, price, image_urls, occasion, active) VALUES
  (
    'რომანტიკული ვარდები',
    '12 ვარდის ელეგანტური თაიგული, იდეალურია სიყვარულის გამოხატვისთვის.',
    85.00,
    ARRAY['https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=800&h=600&fit=crop'],
    'just_because',
    true
  ),
  (
    'დაბადების დღის სიურპრიზი',
    'ფერადი ყვავილების ნაზი კომპოზიცია, რომელიც გაახარებს ნებისმიერ დაბადების დღეს.',
    65.00,
    ARRAY['https://images.unsplash.com/photo-1464349095432-e22fbced11fe?w=800&h=600&fit=crop'],
    'birthday',
    true
  ),
  (
    'ქორწილის ბუკეტი',
    'თეთრი ვარდებისა და ლილიების კლასიკური კომპოზიცია თქვენი განსაკუთრებული დღისთვის.',
    150.00,
    ARRAY['https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&h=600&fit=crop'],
    'wedding',
    true
  ),
  (
    'წლიურის ბუკეტი',
    'პიონებისა და ვარდების ნაზი შეხვედრა — იდეალური საჩუქარი ურთიერთობის წლიურზე.',
    95.00,
    ARRAY['https://images.unsplash.com/photo-1522673607210-8e2aa1a487a0?w=800&h=600&fit=crop'],
    'anniversary',
    true
  ),
  (
    'თანაგრძნობის ბუკეტი',
    'თეთრი ყვავილების ნაზი კომპოზიცია სიმშვიდისა და პატივისცემის გამოხატვისთვის.',
    70.00,
    ARRAY['https://images.unsplash.com/photo-1490750967868-88aa448d1122?w=800&h=600&fit=crop'],
    'sympathy',
    true
  ),
  (
    'გაზაფხულის ბუკეტი',
    'ტიტისა და ჰydrangea-ს ფერადი კომპოზიცია, რომელიც გაზაფხულის სიხალეს გადმოგვცემს.',
    55.00,
    ARRAY['https://images.unsplash.com/photo-1490750967868-88aa448d1122?w=800&h=600&fit=crop', 'https://images.unsplash.com/photo-1591886963781-a593eda5582e?w=800&h=600&fit=crop'],
    'just_because',
    true
  );
