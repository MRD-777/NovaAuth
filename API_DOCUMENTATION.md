# 📚 توثيق API - خدمة المصادقة

## نظرة عامة
هذه خدمة مصادقة (Authentication Service) شاملة تستخدم:
- **JWT Tokens** للمصادقة الآمنة
- **Opaque Refresh Tokens** لتحديث الـ Access Token
- **Rate Limiting** لحماية من الهجمات
- **Password Hashing** مع bcryptjs
- **Email Verification** مع OTP
- **Account Lockout** بعد محاولات فاشلة

---

## 🔐 المصادقة الأساسية

### 1. التسجيل (Register)
**الطلب:**
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "محمد أحمد",
  "userName": "mohammedahmed",
  "email": "mohammed@example.com",
  "password": "SecurePass123!"
}
```

**المتطلبات:**
- كلمة المرور: 8+ أحرف، تحتوي على:
  - حرف كبير (A-Z)
  - حرف صغير (a-z)
  - رقم (0-9)
  - رمز خاص (!@#$%...)
- البريد الإلكتروني: صيغة صحيحة

**الاستجابة الناجحة (201):**
```json
{
  "status": "success",
  "message": "User registered successfully.",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "محمد أحمد",
    "userName": "mohammedahmed",
    "email": "mohammed@example.com",
    "isVerified": false,
    "isBlocked": false,
    "role": "user",
    "createdAt": "2025-11-14T10:00:00.000Z"
  }
}
```

---

### 2. إرسال OTP للتحقق (Send OTP)
**الطلب:**
```http
POST /api/auth/send-otp
Content-Type: application/json

{
  "email": "mohammed@example.com"
}
```

**الاستجابة الناجحة (200):**
```json
{
  "status": "success",
  "message": "OTP sent successfully to your email"
}
```

**ملاحظات:**
- سيتم إرسال كود OTP إلى البريد الإلكتروني
- الكود ساري لمدة 10 دقائق
- الحد الأقصى: 10 محاولات في 15 دقيقة

---

### 3. التحقق من OTP (Verify OTP)
**الطلب:**
```http
POST /api/auth/verify-otp
Content-Type: application/json

{
  "email": "mohammed@example.com",
  "otp": "123456"
}
```

**الاستجابة الناجحة (200):**
```json
{
  "status": "success",
  "message": "Email verified successfully",
  "isVerified": true
}
```

**الأخطاء المحتملة:**
- 400: OTP خاطئ أو منتهي الصلاحية
- 404: لم يتم العثور على المستخدم

---

### 4. تسجيل الدخول (Login)
**الطلب:**
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "mohammed@example.com",
  "password": "SecurePass123!"
}
```

**الاستجابة الناجحة (200):**
```json
{
  "id": "507f1f77bcf86cd799439011",
  "status": "success",
  "message": "Login successful"
}
```

**Cookies المُرسلة تلقائياً:**
- `accessToken`: توكن الوصول (15 دقيقة) - HTTP Only
- `refreshToken`: توكن التحديث (7 أيام) - HTTP Only

**الأخطاء المحتملة:**
- 400: بيانات دخول خاطئة
- 423: الحساب مقفول (5 محاولات فاشلة = قفل 15 دقيقة)
- 429: الكثير من محاولات الدخول (حد أقصى: 5 محاولات/15 دقيقة)

---

### 5. تحديث التوكن (Refresh Token)
**الطلب:**
```http
POST /api/auth/refresh-token
Cookie: refreshToken=YOUR_REFRESH_TOKEN
```

أو باستخدام Authorization Header:
```http
POST /api/auth/refresh-token
Authorization: Bearer YOUR_REFRESH_TOKEN
```

**الاستجابة الناجحة (200):**
```json
{
  "status": "success",
  "message": "Token refreshed successfully",
  "accessToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

**الخطأ:**
- 401: توكن غير صالح أو منتهي الصلاحية

---

### 6. تسجيل الخروج (Logout)
**الطلب:**
```http
POST /api/auth/log-out
Cookie: refreshToken=YOUR_REFRESH_TOKEN
```

**الاستجابة الناجحة (200):**
```json
{
  "status": "success",
  "message": "Logout successful"
}
```

---

### 7. التحقق من التوكن (Verify Token)
**الطلب:**
```http
GET /api/auth/verifyToken
Cookie: accessToken=YOUR_ACCESS_TOKEN
Authorization: Bearer YOUR_ACCESS_TOKEN
```

**الاستجابة الناجحة (200):**
```json
{
  "status": "success",
  "data": {
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "محمد أحمد",
      "userName": "mohammedahmed",
      "email": "mohammed@example.com",
      "role": "user",
      "isVerified": true,
      "isBlocked": false
    }
  }
}
```

---

## 🔄 إعادة تعيين كلمة المرور

### 8. طلب إعادة تعيين كلمة المرور (Forgot Password)
**الطلب:**
```http
POST /api/auth/send-forgot-password
Content-Type: application/json

{
  "email": "mohammed@example.com"
}
```

**الاستجابة الناجحة (200):**
```json
{
  "status": "success",
  "message": "Password reset link sent to email"
}
```

**ملاحظات:**
- سيتم إرسال رابط إعادة التعيين إلى البريد الإلكتروني
- الرابط ساري لمدة ساعة واحدة

---

### 9. التحقق وإعادة تعيين كلمة المرور (Reset Password)
**الطلب:**
```http
POST /api/auth/reset-password
Content-Type: application/json

{
  "email": "mohammed@example.com",
  "resetToken": "TOKEN_FROM_EMAIL",
  "newPassword": "NewSecurePass456!"
}
```

**الاستجابة الناجحة (200):**
```json
{
  "status": "success",
  "message": "Password reset successfully"
}
```

---

## 👤 إدارة الملف الشخصي

### 10. الحصول على معلومات الحساب (Get Account Info)
**الطلب:**
```http
GET /api/auth/user/account-information/USER_ID
Cookie: accessToken=YOUR_ACCESS_TOKEN
Authorization: Bearer YOUR_ACCESS_TOKEN
```

**المتطلبات:**
- يجب أن تكون مُتحققاً من بريدك الإلكتروني
- يجب أن تكون صاحب الحساب أو إداري

**الاستجابة الناجحة (200):**
```json
{
  "status": "success",
  "data": {
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "محمد أحمد",
      "userName": "mohammedahmed",
      "email": "mohammed@example.com",
      "role": "user",
      "isVerified": true,
      "lastLogin": "2025-11-14T10:30:00.000Z"
    }
  }
}
```

---

### 11. تحديث الملف الشخصي (Update Profile)
**الطلب:**
```http
PUT /api/auth/user/update/owner-account/USER_ID
Content-Type: application/json
Cookie: accessToken=YOUR_ACCESS_TOKEN

{
  "name": "محمد علي",
  "email": "newemail@example.com"
}
```

**المتطلبات:**
- يجب أن تكون مُتحققاً من بريدك الإلكتروني
- يجب أن تكون صاحب الحساب أو إداري

**الاستجابة الناجحة (200):**
```json
{
  "status": "success",
  "message": "Profile updated successfully",
  "data": {
    "name": "محمد علي",
    "email": "newemail@example.com"
  }
}
```

---

### 12. تحديث كلمة المرور (Update Password)
**الطلب:**
```http
PUT /api/auth/user/update/password/owner-account/USER_ID
Content-Type: application/json
Cookie: accessToken=YOUR_ACCESS_TOKEN

{
  "currentPassword": "SecurePass123!",
  "newPassword": "NewSecurePass456!"
}
```

**المتطلبات:**
- يجب إدخال كلمة المرور الحالية بشكل صحيح
- كلمة المرور الجديدة يجب أن تتبع نفس متطلبات التسجيل

**الاستجابة الناجحة (200):**
```json
{
  "status": "success",
  "message": "Password updated successfully"
}
```

---

### 13. حذف الحساب (Delete Own Account)
**الطلب:**
```http
DELETE /api/auth/user/delete/owner-account/USER_ID
Content-Type: application/json
Cookie: accessToken=YOUR_ACCESS_TOKEN

{
  "password": "SecurePass123!"
}
```

**المتطلبات:**
- يجب إدخال كلمة المرور الصحيحة
- يجب أن تكون مُتحققاً من بريدك الإلكتروني

**الاستجابة الناجحة (200):**
```json
{
  "status": "success",
  "message": "Account deleted successfully"
}
```

---

## 👨‍💼 عمليات إدارية (Admin Only)

### 14. الحصول على جميع المستخدمين (Get All Users)
**الطلب:**
```http
GET /api/auth/allUsers
Cookie: accessToken=ADMIN_ACCESS_TOKEN
Authorization: Bearer ADMIN_ACCESS_TOKEN
```

**المتطلبات:**
- يجب أن تكون إداري (`role: "admin"`)
- يجب أن تكون مُتحققاً من بريدك الإلكتروني

**الاستجابة الناجحة (200):**
```json
{
  "status": "success",
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "محمد أحمد",
      "email": "mohammed@example.com",
      "role": "user",
      "isVerified": true,
      "isBlocked": false
    },
    {
      "_id": "507f1f77bcf86cd799439012",
      "name": "فاطمة علي",
      "email": "fatma@example.com",
      "role": "user",
      "isVerified": false,
      "isBlocked": false
    }
  ]
}
```

---

### 15. حذف مستخدم (Delete User)
**الطلب:**
```http
DELETE /api/auth/deleteUser/USER_ID_TO_DELETE
Cookie: accessToken=ADMIN_ACCESS_TOKEN
Authorization: Bearer ADMIN_ACCESS_TOKEN
```

**المتطلبات:**
- يجب أن تكون إداري
- يجب أن تكون مُتحققاً من بريدك الإلكتروني

**الاستجابة الناجحة (200):**
```json
{
  "status": "success",
  "message": "User deleted successfully"
}
```

---

## 🛡️ معالجة الأخطاء

### رموز الأخطاء الشائعة:

| الكود | الخطأ | الحل |
|------|-------|-----|
| 400 | Bad Request | تحقق من صيغة الطلب والبيانات المرسلة |
| 401 | Unauthorized | التوكن غير صالح أو منتهي الصلاحية |
| 403 | Forbidden | ليس لديك الصلاحيات اللازمة |
| 404 | Not Found | المستخدم أو المورد غير موجود |
| 423 | Locked | الحساب مقفول بسبب محاولات دخول فاشلة |
| 429 | Too Many Requests | تم تجاوز حد المحاولات المسموح |
| 500 | Server Error | خطأ في الخادم |

---

## 📝 أمثلة عملية

### مثال 1: تسجيل دخول كامل باستخدام Postman/cURL

```bash
# 1. تسجيل مستخدم جديد
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "محمد أحمد",
    "userName": "mohammedahmed",
    "email": "mohammed@example.com",
    "password": "SecurePass123!"
  }'

# 2. إرسال OTP
curl -X POST http://localhost:5000/api/auth/send-otp \
  -H "Content-Type: application/json" \
  -d '{"email": "mohammed@example.com"}'

# 3. التحقق من OTP
curl -X POST http://localhost:5000/api/auth/verify-otp \
  -H "Content-Type: application/json" \
  -d '{
    "email": "mohammed@example.com",
    "otp": "123456"
  }'

# 4. تسجيل الدخول
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{
    "email": "mohammed@example.com",
    "password": "SecurePass123!"
  }'

# 5. التحقق من التوكن
curl -X GET http://localhost:5000/api/auth/verifyToken \
  -H "Cookie: accessToken=YOUR_TOKEN"
```

---

### مثال 2: استخدام JavaScript/Fetch API

```javascript
// تسجيل دخول
async function login(email, password) {
  const response = await fetch('http://localhost:5000/api/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    credentials: 'include', // يشمل الـ cookies تلقائياً
    body: JSON.stringify({ email, password })
  });

  if (response.ok) {
    const data = await response.json();
    console.log('تم تسجيل الدخول:', data);
    return data;
  } else {
    const error = await response.json();
    console.error('خطأ:', error.message);
  }
}

// الحصول على بيانات المستخدم
async function getUserData() {
  const response = await fetch('http://localhost:5000/api/auth/verifyToken', {
    method: 'GET',
    credentials: 'include' // يشمل الـ cookies
  });

  if (response.ok) {
    const data = await response.json();
    console.log('بيانات المستخدم:', data.data.user);
    return data.data.user;
  } else {
    console.error('خطأ في الحصول على البيانات');
  }
}

// تسجيل الخروج
async function logout() {
  const response = await fetch('http://localhost:5000/api/auth/log-out', {
    method: 'POST',
    credentials: 'include'
  });

  if (response.ok) {
    console.log('تم تسجيل الخروج');
  }
}
```

---

## ⚙️ متغيرات البيئة المطلوبة

أنشئ ملف `.env` يحتوي على:

```env
# قاعدة البيانات
MONGODB_URI=mongodb://localhost:27017/auth-service

# Tokens
JWT_SECRET=your_super_secret_key_change_this_in_production
JWT_REFRESH_SECRET=your_refresh_token_secret

# البريد الإلكتروني
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-email-password
EMAIL_FROM=noreply@authservice.com

# البيئة
NODE_ENV=development
PORT=5000
```

---

## 🚀 تشغيل الخدمة

```bash
# تثبيت المكتبات
npm install

# تشغيل في بيئة التطوير
npm run dev

# تشغيل في الإنتاج
npm start
```

---

## 📌 ملاحظات مهمة

1. **الـ Cookies**: يتم حفظ التوكنات في HTTP-only cookies (آمن من XSS)
2. **HTTPS**: استخدم HTTPS في الإنتاج
3. **CORS**: تم تكوين CORS للسماح بالطلبات من نفس الأصل
4. **Rate Limiting**: محمي من هجمات brute force
5. **Account Lockout**: الحساب يُقفل بعد 5 محاولات دخول فاشلة لمدة 15 دقيقة

---

**آخر تحديث**: 14 نوفمبر 2025
