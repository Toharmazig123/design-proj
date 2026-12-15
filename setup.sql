-- פרטי משתמשים
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id)
        ON DELETE CASCADE,
    full_name TEXT,
    phone TEXT,
    account_type TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- הרשאות משתמשים
CREATE TABLE public.user_roles (
    user_id UUID PRIMARY KEY REFERENCES auth.users(id)
        ON DELETE CASCADE,
    role TEXT NOT NULL DEFAULT 'customer'
        CHECK (role IN ('customer','admin','supplier'))
);

-- קטגוריות ותתי קטגוריות
CREATE TABLE public.categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    parent_id UUID REFERENCES public.categories(id),
    image_url TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ספקים
CREATE TABLE public.suppliers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    contact_name TEXT,
    phone TEXT,
    email TEXT,
    address TEXT,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- מוצרים
CREATE TABLE public.products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sku TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    category_id UUID REFERENCES public.categories(id),
    price NUMERIC(12,2) NOT NULL CHECK (price >= 0),
    sale_price NUMERIC(12,2) CHECK (sale_price >= 0),
    material TEXT,
    color TEXT,
    style TEXT,
    width_cm NUMERIC,
    height_cm NUMERIC,
    depth_cm NUMERIC,
    length_cm NUMERIC,
    diameter_cm NUMERIC,
    weight_kg NUMERIC,
    stock_quantity INTEGER DEFAULT 0,
    availability TEXT,
    delivery_days INTEGER,
    shipping_cost NUMERIC(12,2),
    installation_cost NUMERIC(12,2),
    warranty_months INTEGER,
    is_customizable BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- תמונות מוצרים
CREATE TABLE public.product_images (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID REFERENCES public.products(id)
        ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    is_main BOOLEAN DEFAULT FALSE,
    sort_order INTEGER DEFAULT 0
);

-- מידות וצבעים שונים לאותו מוצר
CREATE TABLE public.product_variants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID NOT NULL REFERENCES public.products(id)
        ON DELETE CASCADE,
    sku TEXT UNIQUE NOT NULL,
    color TEXT,
    material TEXT,
    size TEXT,
    price NUMERIC(12,2) CHECK (price >= 0),
    stock_quantity INTEGER DEFAULT 0
);

-- עלויות רכישה מספקים
CREATE TABLE public.supplier_products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    supplier_id UUID NOT NULL REFERENCES public.suppliers(id),
    product_id UUID NOT NULL REFERENCES public.products(id),
    supplier_sku TEXT,
    cost_price NUMERIC(12,2) CHECK (cost_price >= 0),
    delivery_days INTEGER,
    UNIQUE (supplier_id, product_id)
);

-- הפעלת אבטחה על כל הטבלאות
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.suppliers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.supplier_products ENABLE ROW LEVEL SECURITY;

-- משתמש יכול לראות את הפרופיל שלו
CREATE POLICY "Read own profile"
ON public.profiles
FOR SELECT TO authenticated
USING (auth.uid() = id);

-- משתמש יכול לראות את ההרשאה שלו
CREATE POLICY "Read own role"
ON public.user_roles
FOR SELECT TO authenticated
USING (auth.uid() = user_id);

-- צפייה במוצרים פעילים
CREATE POLICY "Read active products"
ON public.products
FOR SELECT TO anon, authenticated
USING (is_active = TRUE);

-- צפייה בקטגוריות פעילות
CREATE POLICY "Read active categories"
ON public.categories
FOR SELECT TO anon, authenticated
USING (is_active = TRUE);

-- צפייה בתמונות של מוצרים פעילים
CREATE POLICY "Read product images"
ON public.product_images
FOR SELECT TO anon, authenticated
USING (
    EXISTS (
        SELECT 1 FROM public.products
        WHERE products.id = product_images.product_id
        AND products.is_active = TRUE
    )
);

-- צפייה בגרסאות של מוצרים פעילים
CREATE POLICY "Read product variants"
ON public.product_variants
FOR SELECT TO anon, authenticated
USING (
    EXISTS (
        SELECT 1 FROM public.products
        WHERE products.id = product_variants.product_id
        AND products.is_active = TRUE
    )
);

-- הרשאות קריאה
GRANT SELECT ON public.profiles, public.user_roles
TO authenticated;

GRANT SELECT ON public.products, public.categories,
public.product_images, public.product_variants
TO anon, authenticated;

-- הגנה על מידע עסקי פנימי
REVOKE ALL ON public.suppliers, public.supplier_products
FROM anon, authenticated;