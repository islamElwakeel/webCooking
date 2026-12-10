// غيّر البيانات دي بس
export const KITCHEN_NAME = 'مطبخ بالهنا';
// الإيميل الوحيد اللي يقدر يدخل لوحة التحكم (لازم يطابق firestore.rules)
export const ADMIN_EMAIL = 'olfatadel1999@gmail.com';
export const WHATSAPP_NUMBER = '201153866521'; // رقم مبدئي بس، بيتغير من لوحة التحكم

// سيبها فاضية = وضع تجربة (البيانات بتتحفظ على الجهاز ده بس).
// املاها من Firebase Console > Project settings > Your apps عشان التطبيق يشتغل أونلاين لكل الناس.
export const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyB-O03qu6EYclBEen6BGqKEwE0QCJ4ZJkY',
  // Same domain as the site so Google sign-in by redirect works on Safari/iPhone.
  authDomain: 'matbakh-belhana.web.app',
  projectId: 'matbakh-belhana',
  storageBucket: 'matbakh-belhana.firebasestorage.app',
  messagingSenderId: '751880943537',
  appId: '1:751880943537:web:73bca66c3e7a95ffaf2f90',
};
