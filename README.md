# مطبخ بالهنا

تطبيق موبايل (PWA) لمطبخ بيتي: الزبون يختار من المنيو ويحط في السلة، والطلب كله بيتبعت رسالة واتساب.

- `index.html`: صفحة الزبون (المنيو، السلة، بياناتي)
- `admin.html`: لوحة التحكم (إضافة وتعديل وحذف وإخفاء الأصناف)
- `config.js`: اسم المطبخ ورقم الواتساب وإعدادات Firebase

## تشغيله على جهازك
```bash
python3 -m http.server 8000
```
وافتح http://localhost:8000. من غير Firebase التطبيق بيشتغل "وضع تجربة" والأصناف بتتحفظ على الجهاز ده بس.

## تشغيله أونلاين على Firebase (مجاني)
اسم المشروع: **Matbakh Belhana**، والـ ID: `matbakh-belhana` (لو مأخوذ، غيّره في `.firebaserc` و`.github/workflows/firebase-deploy.yml`).

1. https://console.firebase.google.com > Add project > اكتب `Matbakh Belhana`.
2. Build > **Firestore Database** > Create database (Production mode).
3. Build > **Authentication** > Email/Password > Enable، وبعدين Users > Add user (إيميلك وباسورد لوحة التحكم).
4. Project settings > Your apps > Web (`</>`) > انسخ `firebaseConfig` وحطه في `FIREBASE_CONFIG` جوه `config.js`.
5. Firestore > Rules: انسخ `firestore.rules` وحط إيميلك مكان `ADMIN_EMAIL_HERE` ودوس Publish.
6. Project settings > Service accounts > Generate new private key، وحط محتوى الملف كله في GitHub:
   Settings > Secrets and variables > Actions > New secret باسم `FIREBASE_SERVICE_ACCOUNT`.
7. أي push بعد كده بيرفع الموقع لوحده على https://matbakh-belhana.web.app
8. ادخل https://matbakh-belhana.web.app/admin.html بإيميلك ودوس "ضيف الأصناف الجاهزة".

## اختبار
```bash
node test.mjs
```
