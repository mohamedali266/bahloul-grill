begin;

insert into restaurants (
  id,
  name,
  public_slug,
  logo_text,
  menu_url,
  phone_country_code,
  phone_number,
  social_links
) values (
  'bahloul-grill',
  'Bahloul Grill',
  'bahloul-grill',
  'Bahloul Grill',
  null,
  '+49',
  '178 1797146',
  '[{"id":"instagram","platform":"instagram","label":"Instagram","url":"https://www.instagram.com/majedbahloul/","active":true},{"id":"tiktok","platform":"tiktok","label":"TikTok","url":"https://www.tiktok.com/@grillbahloul1","active":true}]'::jsonb
) on conflict (id) do update set
  name = excluded.name,
  public_slug = excluded.public_slug,
  logo_text = excluded.logo_text;

insert into categories (id, restaurant_id, name_en, name_de, sort_order) values
  ('grill-kilo', 'bahloul-grill', 'Grill by the kilogram', 'Grillgerichte pro Kilogramm', '1'),
  ('teller', 'bahloul-grill', 'Plates', 'Teller', '2'),
  ('sandwich', 'bahloul-grill', 'Sandwiches', 'Sandwichs', '3'),
  ('warm', 'bahloul-grill', 'Hot starters', 'Warme Vorspeisen', '4'),
  ('cold', 'bahloul-grill', 'Cold starters & salads', 'Vorspeisen & Salate', '5'),
  ('drinks', 'bahloul-grill', 'Drinks', 'Getränke', '6')
on conflict (id) do nothing;

insert into menu_items (id, restaurant_id, category_id, name_en, name_de, description_en, description_de, price, image_style, image_url, available, sort_order) values
  ('bahloul-menu-01', 'bahloul-grill', 'grill-kilo', '1 kg lamb skewers', '1 kg Lammspieß', 'Lamb with hummus, aubergine purée, salad, grilled tomato, onion and bread.', 'Lammfleisch, dazu Hommus, Auberginenpüree, Salat, gegrillte Tomate, Zwiebel, Brot.', '60', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-01.webp', 'true', '1'),
  ('bahloul-menu-02', 'bahloul-grill', 'grill-kilo', '1 kg lamb kofta', '1 kg Kebab Lamm', 'Minced lamb skewers with hummus, salad, grilled tomato, onion, bread and fries.', 'Hackfleischspieß; dazu Hommus, Salat, gegrillte Tomate, Zwiebel, Brot, Pommes frites.', '50', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-02.webp', 'true', '2'),
  ('bahloul-menu-03', 'bahloul-grill', 'grill-kilo', '1 kg mixed grill platter', '1 kg Mix-Grillteller', 'Lamb, chicken and minced meat skewers with hummus, salad, grilled tomato, onion, bread and fries.', 'Lammspieß, Shisch-Tawoukspieß, Hackfleischspieß; dazu Hommus, Salat, gegrillte Tomate, Zwiebel, Brot und Pommes frites.', '55', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-03.webp', 'true', '3'),
  ('bahloul-menu-04', 'bahloul-grill', 'grill-kilo', '1 kg chicken kofta', '1 kg Hähnchen Kebab', 'Minced chicken with hummus, salad, grilled tomato, onion, bread and fries.', 'Gehacktes Hähnchenfleisch, dazu Hommus, Salat, gegrillte Tomate, Zwiebel, Brot und Pommes frites.', '40', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-04.webp', 'true', '4'),
  ('bahloul-menu-05', 'bahloul-grill', 'grill-kilo', '1 kg shish tawook', '1 kg Shisch-Tawouk', 'Chicken skewers with cabbage salad, garlic paste, grilled tomato and fries.', 'Hähnchen-Fleischspieß, dazu Krautsalat, Knoblauchpaste, gegrillte Tomate, Pommes frites.', '45', 'grill', null, 'true', '5'),
  ('bahloul-menu-06', 'bahloul-grill', 'grill-kilo', '1 kg mixed kofta', '1 kg gemischtes Kebab', '', '', '55', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-06.webp', 'true', '6'),
  ('bahloul-menu-07', 'bahloul-grill', 'grill-kilo', '1 kg grilled chicken wings', '1 kg gegrillte Flügel', '', '', '40', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-07.webp', 'true', '7'),
  ('bahloul-menu-15', 'bahloul-grill', 'teller', 'Lamb skewers', 'Lammspieß', 'Lamb with hummus, aubergine purée, salad, grilled tomato, onion, bread and fries.', 'Lammfleisch, dazu Hommus, Auberginenpüree, Salat, gegrillte Tomate, Zwiebel, Brot und Pommes frites.', '16', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-15.webp', 'true', '8'),
  ('bahloul-menu-16', 'bahloul-grill', 'teller', 'Lamb kofta', 'Kebab Lamm', 'Minced lamb skewers with hummus, salad, grilled tomato, onion, bread and fries.', 'Hackfleischspieß, dazu Hommus, Salat, gegrillte Tomate, Zwiebel, Brot und Pommes frites.', '15', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-16.webp', 'true', '9'),
  ('bahloul-menu-17', 'bahloul-grill', 'teller', 'Mixed grill plate', 'Mix-Grillteller', 'Lamb, chicken and minced meat skewers with hummus, salad, grilled tomato, onion, bread and fries.', 'Lammspieß, Shisch-Tawoukspieß, Hackfleischspieß; dazu Hommus, Salat, gegrillte Tomate, Zwiebel, Brot und Pommes frites.', '16', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-17.webp', 'true', '10'),
  ('bahloul-menu-18', 'bahloul-grill', 'teller', 'Chicken kofta', 'Hähnchen Kebab', 'Minced chicken, salad, grilled tomato, onion, bread and fries.', 'Gehacktes Hähnchenfleisch, Salat, gegrillte Tomate, Zwiebel, Brot und Pommes frites.', '14', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-18.webp', 'true', '11'),
  ('bahloul-menu-19', 'bahloul-grill', 'teller', 'Shish tawook', 'Shisch-Tawouk', 'Chicken skewers with cabbage salad, garlic paste, grilled tomato, bread and fries.', 'Hähnchen-Fleischspieß, dazu Krautsalat, Knoblauchpaste, gegrillte Tomate, Brot und Pommes frites.', '14', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-19.webp', 'true', '12'),
  ('bahloul-menu-20', 'bahloul-grill', 'teller', 'Lamb skewers & kofta', 'Kebab Grill Lamm', '', '', '16', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-20.webp', 'true', '13'),
  ('bahloul-menu-21', 'bahloul-grill', 'teller', 'Grilled lamb liver', 'Grill Soda Lamm', 'With bread and fries.', 'Dazu Brot & Pommes frites.', '15', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-21.webp', 'true', '14'),
  ('bahloul-menu-22', 'bahloul-grill', 'teller', 'Fried lamb liver', 'Frittierte Soda', '', '', '15', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-22.webp', 'true', '15'),
  ('bahloul-menu-23', 'bahloul-grill', 'teller', 'Grilled chicken wings', 'Gegrillte Flügel', '', '', '14', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-23.webp', 'true', '16'),
  ('bahloul-menu-24', 'bahloul-grill', 'teller', 'Falafel plate', 'Falafel Teller', 'Fried chickpea balls with hummus, salad and sauce, served with bread and fries.', 'Frittierte Kichererbsenbällchen mit Hommus, Salat & Sauce, dazu Brot & Pommes frites.', '7', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-24.webp', 'true', '17'),
  ('bahloul-menu-25', 'bahloul-grill', 'teller', 'Fried vegetable plate', 'Makali Teller', 'Assorted fried vegetables with salad and sauce, served with bread and fries.', 'Verschiedene frittierte Gemüsesorten mit Salat & Sauce, dazu Brot & Pommes frites.', '8', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-25.webp', 'true', '18'),
  ('bahloul-menu-26', 'bahloul-grill', 'teller', 'Mixed vegetable plate', 'Makali Mix Teller', 'Assorted fried vegetables, halloumi and falafel with salad and sauce, served with bread and fries.', 'Verschiedene frittierte Gemüsesorten, Halloumi, Falafel, mit Salat & Sauce, dazu Brot & Pommes frites.', '10', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-26.webp', 'true', '19'),
  ('bahloul-menu-27', 'bahloul-grill', 'teller', 'Halloumi plate', 'Halloumi Teller', 'Fried cheese with salad and sauce, served with bread and fries.', 'Frittierter Käse mit Salat & Sauce, dazu Brot & Pommes frites.', '7.5', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-27.webp', 'true', '20'),
  ('bahloul-menu-29', 'bahloul-grill', 'teller', 'Lamb head plate', 'Lammkopf Teller', 'With salad and sauce, served with bread and fries.', 'Mit Salat & Sauce, dazu Brot & Pommes frites.', '18', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-29.webp', 'true', '21'),
  ('bahloul-menu-30', 'bahloul-grill', 'teller', 'Lamb tongue plate', 'Lammzunge Teller', 'With salad and sauce, served with bread and fries.', 'Mit Salat & Sauce, dazu Brot & Pommes frites.', '15', 'grill', null, 'true', '22'),
  ('bahloul-menu-31', 'bahloul-grill', 'teller', 'Sausage plate', 'Wurst Teller', 'With salad and sauce, served with bread and fries.', 'Mit Salat & Sauce, dazu Brot & Pommes frites.', '17', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-31.webp', 'true', '23'),
  ('bahloul-menu-32', 'bahloul-grill', 'teller', 'Grilled / fried bone marrow', 'Gegrillt / gebratenes Mark', '', '', '17', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-32.webp', 'true', '24'),
  ('bahloul-menu-34', 'bahloul-grill', 'teller', 'Al Bahloul royal platter', 'Königliches Al Bahloul', 'Grilled lamb hearts, lamb liver and sheep testicles, served with salad, sauce and fries.', 'Gegrillte Lammherzen, Lammleber, Schaf-Ei, dazu Salat, Sauce & Pommes.', '17', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-34.webp', 'true', '25'),
  ('bahloul-menu-35', 'bahloul-grill', 'teller', 'Rice with meat or chicken', 'Reis mit Fleisch oder Huhn', '', '', '17', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-35.webp', 'true', '26'),
  ('bahloul-menu-39', 'bahloul-grill', 'sandwich', 'Lamb skewer sandwich', 'Lammspieß', 'One lamb skewer with hummus, aubergine purée, salad, grilled tomato and onion.', '1x Lammfleisch-Spieß, dazu Hommus, Auberginenpüree, Salat, gegrillte Tomate, Zwiebel.', '7', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-39.webp', 'true', '27'),
  ('bahloul-menu-40', 'bahloul-grill', 'sandwich', 'Lamb kofta sandwich', 'Kebab Lamm', 'Two minced lamb skewers with hummus and salad.', '2x Lamm-Hackfleischspieß, dazu Hommus, Salat.', '7', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-40.webp', 'true', '28'),
  ('bahloul-menu-41', 'bahloul-grill', 'sandwich', 'Chicken kofta sandwich', 'Kebab Hähnchen', 'Two minced chicken skewers with hummus and salad.', '2x Hähnchen-Hackfleischspieß, dazu Hommus, Salat.', '6', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-41.webp', 'true', '29'),
  ('bahloul-menu-42', 'bahloul-grill', 'sandwich', 'Shish tawook sandwich', 'Shisch-Tawouk', 'Chicken skewer with cabbage salad, mayonnaise, garlic paste and grilled tomato.', 'Hähnchen-Fleischspieß, dazu Krautsalat, Mayonnaise, Knoblauchpaste, gegrillte Tomate.', '6', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-42.webp', 'true', '30'),
  ('bahloul-menu-43', 'bahloul-grill', 'sandwich', 'Grilled lamb liver sandwich', 'Grill Leber Lamm', '', '', '7', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-43.webp', 'true', '31'),
  ('bahloul-menu-44', 'bahloul-grill', 'sandwich', 'Falafel sandwich', 'Falafel Sandwichs', 'Fried chickpea balls with salad and sauce.', 'Frittierte Kichererbsenbällchen mit Salat & Sauce.', '4', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-44.webp', 'true', '32'),
  ('bahloul-menu-45', 'bahloul-grill', 'sandwich', 'Fried vegetable sandwich', 'Makali Sandwichs', 'Assorted fried vegetables with salad and sauce.', 'Verschiedene frittierte Gemüsesorten mit Salat & Sauce.', '4', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-45.webp', 'true', '33'),
  ('bahloul-menu-47', 'bahloul-grill', 'sandwich', 'Halloumi sandwich', 'Halloumi Sandwichs', 'Fried cheese with salad and sauce.', 'Frittierter Käse mit Salat & Sauce.', '4', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-47.webp', 'true', '34'),
  ('bahloul-menu-48', 'bahloul-grill', 'sandwich', 'Fries sandwich', 'Pommes Sandwichs', 'Fries, salad and garlic sauce.', 'Pommes, Salat & Knoblauchsauce.', '4', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-48.webp', 'true', '35'),
  ('bahloul-menu-49', 'bahloul-grill', 'sandwich', 'Lamb head sandwich', 'Lammkopf Sandwichs', '', '', '8', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-49.webp', 'true', '36'),
  ('bahloul-menu-50', 'bahloul-grill', 'sandwich', 'Lamb tongue sandwich', 'Lammzunge Sandwichs', '', '', '7', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-50.webp', 'true', '37'),
  ('bahloul-menu-55', 'bahloul-grill', 'warm', 'Foul with oil', 'Foul mit Öl', 'Fava beans and chickpeas with lemon, garlic, salt and olive oil.', 'Saubohnen & Kichererbsen in Zitrone, Knoblauch, Salz & Olivenöl.', '6', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-55.webp', 'true', '38'),
  ('bahloul-menu-56', 'bahloul-grill', 'warm', 'Foul with yoghurt', 'Foul mit Joghurt', '', '', '6', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-56.webp', 'true', '39'),
  ('bahloul-menu-57', 'bahloul-grill', 'warm', 'Fries plate', 'Pommes Teller', 'Salad and garlic sauce.', 'Salat & Knoblauchsauce.', '4', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-57.webp', 'true', '40'),
  ('bahloul-menu-58', 'bahloul-grill', 'warm', 'Grilled kibbeh – 1 piece', 'Grill Kibbeh – 1 Stück', '', '', '3', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-58.webp', 'true', '41'),
  ('bahloul-menu-59', 'bahloul-grill', 'warm', 'Fried kibbeh – 1 piece', 'Gebratenes Kibbeh – 1 Stück', '', '', '2.5', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-59.webp', 'true', '42'),
  ('bahloul-menu-60', 'bahloul-grill', 'warm', 'Lentil soup', 'Linsensuppe', '', '', '4', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-60.webp', 'true', '43'),
  ('bahloul-menu-66', 'bahloul-grill', 'cold', 'Mixed salad', 'Gemischter Salat', '', '', '6', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-66.webp', 'true', '44'),
  ('bahloul-menu-67', 'bahloul-grill', 'cold', 'Hummus', 'Hummus', '', '', '6', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-67.webp', 'true', '45'),
  ('bahloul-menu-68', 'bahloul-grill', 'cold', 'Mutabal', 'Mutabal', 'Grilled aubergine purée with lemon, yoghurt, sesame paste and olive oil.', 'Gegrillte Auberginen (püriert) mit Zitrone, Joghurt, Sesampaste und Olivenöl.', '6', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-68.webp', 'true', '46'),
  ('bahloul-menu-74', 'bahloul-grill', 'drinks', 'Ayran – 0.25 l', 'Ayran – 0,25 l', '', '', '1.5', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-74.webp', 'true', '47'),
  ('bahloul-menu-75', 'bahloul-grill', 'drinks', 'Water – 0.5 l', 'Wasser – 0,5 l', '', '', '1.5', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-75.webp', 'true', '48'),
  ('bahloul-menu-76', 'bahloul-grill', 'drinks', 'Coca-Cola – 0.33 l', 'Coca-Cola – 0,33 l', '', '', '2', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-76.webp', 'true', '49'),
  ('bahloul-menu-77', 'bahloul-grill', 'drinks', 'Fanta – 0.33 l', 'Fanta – 0,33 l', '', '', '2', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-77.webp', 'true', '50'),
  ('bahloul-menu-78-sprite', 'bahloul-grill', 'drinks', 'Sprite – 0.33 l', 'Sprite – 0,33 l', '', '', '2', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-78-sprite.webp', 'true', '51'),
  ('bahloul-menu-78-fritz', 'bahloul-grill', 'drinks', 'Fritz Cola – 0.33 l', 'Fritz Cola – 0,33 l', '', '', '2.5', 'catalog-clean', '/menu-images/bahloul/catalog-20261214/bahloul-menu-78-fritz.webp', 'true', '52')
on conflict (id) do nothing;

insert into opening_hours (id, restaurant_id, day, open_time, close_time, enabled, sort_order) values
  ('hour-Monday', 'bahloul-grill', 'Monday', '10:00', '22:00', true, 1),
  ('hour-Tuesday', 'bahloul-grill', 'Tuesday', '10:00', '22:00', true, 2),
  ('hour-Wednesday', 'bahloul-grill', 'Wednesday', '10:00', '22:00', true, 3),
  ('hour-Thursday', 'bahloul-grill', 'Thursday', '10:00', '23:00', true, 4),
  ('hour-Friday', 'bahloul-grill', 'Friday', '10:00', '00:00', true, 5),
  ('hour-Saturday', 'bahloul-grill', 'Saturday', '09:00', '00:00', true, 6),
  ('hour-Sunday', 'bahloul-grill', 'Sunday', '09:00', '21:00', true, 7)
on conflict (id) do update set
  open_time = excluded.open_time,
  close_time = excluded.close_time,
  enabled = excluded.enabled,
  sort_order = excluded.sort_order;


commit;
