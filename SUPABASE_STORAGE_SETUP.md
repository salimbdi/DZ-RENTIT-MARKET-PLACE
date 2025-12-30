# إعداد Supabase Storage لرفع صور المنتجات

## الخطوات المطلوبة:

### 1. إنشاء Storage Bucket في Supabase

1. اذهب إلى [Supabase Dashboard](https://app.supabase.com)
2. اختر مشروعك
3. اذهب إلى **Storage** من القائمة الجانبية
4. اضغط على **"New bucket"**
5. أدخل اسم الـ bucket: `products` أو `product-images`
6. اختر **Public bucket** (للسماح بالوصول العام للصور)
7. اضغط **"Create bucket"**

### 2. إعداد Policies (الصلاحيات)

1. بعد إنشاء الـ bucket، اذهب إلى **Policies**
2. أضف Policy جديدة:
   - **Policy name**: `Allow authenticated uploads`
   - **Allowed operation**: INSERT
   - **Target roles**: authenticated
   - **Policy definition**: 
   ```sql
   (bucket_id = 'products'::text) AND (auth.role() = 'authenticated')
   ```

3. أضف Policy للقراءة:
   - **Policy name**: `Allow public read`
   - **Allowed operation**: SELECT
   - **Target roles**: anon, authenticated
   - **Policy definition**:
   ```sql
   bucket_id = 'products'::text
   ```

### 3. اختبار الرفع

بعد إعداد الـ bucket، يمكنك اختبار رفع الصور من خلال:
- إضافة منتج جديد من Dashboard
- اختيار صور للمنتج
- يجب أن يتم رفع الصور تلقائياً

### ملاحظات مهمة:

- إذا كان اسم الـ bucket مختلفاً (`product-images` بدلاً من `products`)، سيتم تجربة الأسماء المختلفة تلقائياً
- الصور المحملة ستكون متاحة على عنوان URL عام يمكن استخدامه في قاعدة البيانات
- حجم الصورة الأقصى: 10MB لكل صورة

