# إعداد متغيرات البيئة (Environment Variables)

## الملفات المطلوبة

أنشئ ملف `.env` في مجلد `back/` واملأه بالمتغيرات التالية:

```env
# Server Configuration
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

# JWT Configuration
JWT_SECRET=your-secret-key-change-this-in-production
JWT_EXPIRES_IN=7d

# Supabase Configuration (مطلوب)
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
SUPABASE_ANON_KEY=your_anon_key_here

# Google OAuth (اختياري)
GOOGLE_CLIENT_ID=your_google_client_id

# Email Configuration (اختياري)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
VERIFICATION_CODE_EXPIRY=10
```

## كيفية الحصول على مفاتيح Supabase:

1. اذهب إلى [Supabase Dashboard](https://app.supabase.com)
2. اختر مشروعك
3. اذهب إلى Settings > API
4. انسخ:
   - **Project URL** → `SUPABASE_URL`
   - **service_role key** → `SUPABASE_SERVICE_ROLE_KEY` (للـ backend)
   - **anon public key** → `SUPABASE_ANON_KEY` (للـ frontend)

## ملاحظات مهمة:

- ⚠️ **لا تشارك ملف `.env`** - أضفه إلى `.gitignore`
- 🔒 **استخدم `SUPABASE_SERVICE_ROLE_KEY` في الـ backend فقط** - هذا المفتاح له صلاحيات كاملة
- ✅ تأكد من أن جميع الجداول موجودة في Supabase كما هو موضح في قاعدة البيانات

## اختبار الاتصال:

بعد إعداد `.env`، شغّل السيرفر:

```bash
npm run dev
```

يجب أن ترى رسالة: `✅ Supabase client initialized successfully`

