
-- CATEGORIES
CREATE TABLE public.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  tagline TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.categories TO anon, authenticated;
GRANT ALL ON public.categories TO service_role;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "categories_public_read" ON public.categories FOR SELECT USING (true);

-- PRODUCTS
CREATE TABLE public.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
  short_description TEXT,
  description TEXT,
  material TEXT,
  color TEXT,
  price_fcfa INT NOT NULL,
  compare_at_fcfa INT,
  images TEXT[] NOT NULL DEFAULT '{}',
  is_new BOOLEAN NOT NULL DEFAULT false,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  is_unique_piece BOOLEAN NOT NULL DEFAULT false,
  is_active BOOLEAN NOT NULL DEFAULT true,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.products TO anon, authenticated;
GRANT ALL ON public.products TO service_role;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "products_public_read_active" ON public.products FOR SELECT USING (is_active = true);
CREATE INDEX products_category_idx ON public.products(category_id);
CREATE INDEX products_active_idx ON public.products(is_active);

-- PRODUCT VARIANTS (stock par pointure)
CREATE TABLE public.product_variants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  size TEXT NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(product_id, size)
);
GRANT SELECT ON public.product_variants TO anon, authenticated;
GRANT ALL ON public.product_variants TO service_role;
ALTER TABLE public.product_variants ENABLE ROW LEVEL SECURITY;
CREATE POLICY "variants_public_read" ON public.product_variants FOR SELECT USING (true);
CREATE INDEX variants_product_idx ON public.product_variants(product_id);

-- ORDERS
CREATE TABLE public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number TEXT UNIQUE NOT NULL DEFAULT ('SC-' || to_char(now(), 'YYMMDD') || '-' || upper(substring(gen_random_uuid()::text, 1, 5))),
  customer_first_name TEXT NOT NULL,
  customer_last_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_whatsapp TEXT,
  customer_email TEXT,
  city TEXT NOT NULL,
  neighborhood TEXT,
  address TEXT,
  delivery_instructions TEXT,
  delivery_method TEXT NOT NULL DEFAULT 'delivery',
  delivery_fee_fcfa INT NOT NULL DEFAULT 0,
  subtotal_fcfa INT NOT NULL,
  total_fcfa INT NOT NULL,
  payment_method TEXT NOT NULL DEFAULT 'cash_on_delivery',
  status TEXT NOT NULL DEFAULT 'pending',
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT INSERT ON public.orders TO anon, authenticated;
GRANT ALL ON public.orders TO service_role;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "orders_public_insert" ON public.orders FOR INSERT WITH CHECK (true);

-- ORDER ITEMS
CREATE TABLE public.order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
  product_name TEXT NOT NULL,
  size TEXT NOT NULL,
  quantity INT NOT NULL,
  unit_price_fcfa INT NOT NULL,
  line_total_fcfa INT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT INSERT ON public.order_items TO anon, authenticated;
GRANT ALL ON public.order_items TO service_role;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "order_items_public_insert" ON public.order_items FOR INSERT WITH CHECK (true);

-- Seed catégories
INSERT INTO public.categories (slug, name, tagline, sort_order) VALUES
  ('sandales', 'Sandales Homme', 'Le confort et l''élégance du véritable cuir.', 1),
  ('mocassins', 'Mocassins', 'Un style raffiné pour toutes vos occasions.', 2),
  ('souliers', 'Souliers Homme', 'L''élégance classique au quotidien.', 3),
  ('friperie', 'Friperie & Arrivages', 'Modèles authentiques disponibles en quantité limitée.', 4);

-- Seed produits (démo — remplaçables via admin)
WITH cats AS (SELECT id, slug FROM public.categories)
INSERT INTO public.products (slug, name, category_id, short_description, description, material, color, price_fcfa, compare_at_fcfa, images, is_new, is_featured, is_unique_piece, sort_order) VALUES
  ('sandale-heritage-cognac', 'Sandale Héritage Cognac', (SELECT id FROM cats WHERE slug='sandales'), 'Sandale artisanale en véritable cuir cognac.', 'Confectionnée dans un cuir cognac patiné, cette sandale allie confort quotidien et raffinement. Semelle souple, finitions soignées, idéale pour les journées chaudes de Cotonou.', 'Cuir véritable', 'Cognac', 28000, NULL, ARRAY['/images/sandale-cognac.jpg'], true, true, false, 1),
  ('sandale-classique-marron', 'Sandale Classique Marron', (SELECT id FROM cats WHERE slug='sandales'), 'Modèle intemporel en cuir marron chaud.', 'Une sandale classique au style épuré. Cuir marron véritable, coutures apparentes, semelle confortable pour un port toute la journée.', 'Cuir véritable', 'Marron', 25000, 32000, ARRAY['/images/sandale-marron.jpg'], false, true, false, 2),
  ('mocassin-prestige-noir', 'Mocassin Prestige Noir', (SELECT id FROM cats WHERE slug='mocassins'), 'Mocassin en cuir noir pour occasions élégantes.', 'Le mocassin Prestige incarne l''élégance masculine. Cuir noir brillant, ligne épurée, parfait pour le bureau ou les cérémonies.', 'Cuir véritable', 'Noir', 45000, NULL, ARRAY['/images/mocassin-noir.jpg'], true, true, false, 3),
  ('mocassin-cuir-caramel', 'Mocassin Caramel', (SELECT id FROM cats WHERE slug='mocassins'), 'Mocassin caramel au caractère affirmé.', 'Un mocassin au ton caramel chaleureux, parfait pour affirmer son style au quotidien. Cuir souple, semelle en cuir, finition soignée.', 'Cuir véritable', 'Caramel', 42000, NULL, ARRAY['/images/mocassin-caramel.jpg'], false, false, false, 4),
  ('soulier-derby-noir', 'Derby Ville Noir', (SELECT id FROM cats WHERE slug='souliers'), 'Soulier derby en cuir noir pour la ville.', 'Le derby classique revisité. Cuir noir grainé, laçage élégant, semelle robuste. Pour les hommes qui aiment allier tradition et modernité.', 'Cuir véritable', 'Noir', 55000, NULL, ARRAY['/images/derby-noir.jpg'], false, true, false, 5),
  ('soulier-oxford-cognac', 'Oxford Cérémonie Cognac', (SELECT id FROM cats WHERE slug='souliers'), 'Oxford cognac pour cérémonies et événements.', 'Un Oxford aux lignes intemporelles, parfait pour mariages et cérémonies. Cuir cognac patiné à la main.', 'Cuir véritable', 'Cognac', 65000, 75000, ARRAY['/images/oxford-cognac.jpg'], true, true, false, 6),
  ('friperie-loafer-vintage', 'Loafer Vintage Bordeaux', (SELECT id FROM cats WHERE slug='friperie'), 'Pièce unique — loafer vintage bordeaux.', 'Une pièce rare issue de notre sélection friperie. Loafer en cuir bordeaux dans un état exceptionnel. Une seule paire disponible.', 'Cuir véritable', 'Bordeaux', 22000, NULL, ARRAY['/images/friperie-bordeaux.jpg'], false, false, true, 7),
  ('friperie-boots-camel', 'Boots Chelsea Camel', (SELECT id FROM cats WHERE slug='friperie'), 'Pièce unique — boots Chelsea camel.', 'Boots Chelsea couleur camel, cuir souple et confortable. Modèle unique disponible en une seule pointure.', 'Cuir véritable', 'Camel', 30000, NULL, ARRAY['/images/friperie-camel.jpg'], true, false, true, 8);

-- Seed variants (stock par pointure)
INSERT INTO public.product_variants (product_id, size, stock)
SELECT p.id, s.size, s.stock
FROM public.products p
CROSS JOIN LATERAL (
  VALUES ('39', 2), ('40', 4), ('41', 5), ('42', 3), ('43', 2), ('44', 1)
) AS s(size, stock)
WHERE p.is_unique_piece = false;

-- Pièces uniques : 1 seule pointure, 1 seul exemplaire
INSERT INTO public.product_variants (product_id, size, stock)
SELECT id, '42', 1 FROM public.products WHERE slug = 'friperie-loafer-vintage';
INSERT INTO public.product_variants (product_id, size, stock)
SELECT id, '43', 1 FROM public.products WHERE slug = 'friperie-boots-camel';

-- updated_at trigger
CREATE OR REPLACE FUNCTION public.set_updated_at() RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END;
$$ LANGUAGE plpgsql SET search_path = public;
CREATE TRIGGER products_updated_at BEFORE UPDATE ON public.products FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER orders_updated_at BEFORE UPDATE ON public.orders FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
