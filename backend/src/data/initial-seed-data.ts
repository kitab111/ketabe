import { v4 as generateUuid } from 'uuid';
import { Book, CreateBookInput } from '../types/book';
import { Offer } from '../types/offer';

const seedBookInputs: CreateBookInput[] = [
  { title: 'وجه مظلم', author: 'جورجي أمادو – توكايا غراندي', priceUsd: 5, type: 'used', condition: 'مستعمل بحالة ممتازة', imageUrl: '' },
  { title: 'فلتغفري', author: 'أثير عبد الله النشمي', priceUsd: 5, type: 'used', condition: 'جديد لكن مغبّر', imageUrl: '' },
  { title: 'أحببتك أكثر مما ينبغي', author: 'أثير عبد الله النشمي', priceUsd: 4, type: 'used', condition: 'جديد لكن مغبّر', imageUrl: '' },
  { title: 'لقاء', author: 'ميخائيل نعيمة', priceUsd: 3, type: 'used', condition: 'تُحدّد الحالة عند الطلب', imageUrl: '' },
  { title: 'مجهولة نهر السين', author: 'غيوم ميسو', priceUsd: 5, type: 'used', condition: 'جديد لكن مغبّر', imageUrl: '' },
  { title: 'المكتبة المفقودة', author: 'إيفي وودز', priceUsd: 4, type: 'used', condition: 'مستعمل بحالة ممتازة', imageUrl: '' },
  { title: 'سأرى بعينيك يا حبيبي', author: 'رشاد أبو شاور – دار الآداب', priceUsd: null, type: 'new', condition: 'جديد', imageUrl: '' },
  { title: 'حزن وجمال', author: 'ترجمة د. سهيل إدريس – دار الآداب', priceUsd: 8, type: 'new', condition: 'جديد', imageUrl: '' },
  { title: 'فكّر بعقل طفلك', author: 'غزل البغدادي – عصير الكتب', priceUsd: 10, type: 'new', condition: 'جديد', imageUrl: '' },
  { title: 'يالو', author: 'إلياس خوري – دار الكتب', priceUsd: 10, type: 'new', condition: 'جديد', imageUrl: '' },
  { title: 'الغيوم', author: 'خوان خوسيه ساير – عصير الكتب', priceUsd: 11, type: 'new', condition: 'جديد', imageUrl: '' },
  { title: 'الكتاب الذي تتمنى أن يقرأه كل من تحب وبعض ممن لا تحب', author: 'فيليبا بيري – دار الساقي', priceUsd: 12, type: 'new', condition: 'جديد', imageUrl: '' },
  { title: 'بريدا', author: 'باولو كويلو', priceUsd: 6, type: 'new', condition: 'جديد', imageUrl: '' },
  { title: 'جمهورية كأن', author: 'علاء الأسواني – دار الأدب', priceUsd: 11, type: 'new', condition: 'جديد', imageUrl: '' },
  { title: 'رسائل إلى ميلينا', author: 'فرانتس كافكا', priceUsd: 8, type: 'new', condition: 'جديد', imageUrl: '' },
  { title: 'ألف شمس ساطعة', author: 'خالد حسيني', priceUsd: 10, type: 'new', condition: 'جديد', imageUrl: '' },
  { title: 'البنت التي لا تحب اسمها', author: 'أليف شافاك', priceUsd: 5, type: 'new', condition: 'جديد', imageUrl: '' },
  { title: 'الخيميائي', author: 'باولو كويلو', priceUsd: 5, type: 'new', condition: 'جديد', imageUrl: '' },
  { title: 'الرسائل', author: 'ستيفان زفايغ وسيغموند فرويد', priceUsd: 5, type: 'new', condition: 'جديد', imageUrl: '' },
  { title: 'قواعد العشق الأربعون', author: 'أليف شافاك', priceUsd: 10, type: 'new', condition: 'جديد', imageUrl: '' },
  { title: 'الأعمال النثرية', author: 'إيليا أبو ماضي', priceUsd: 10, type: 'new', condition: 'جديد', imageUrl: '' },
  { title: 'موسم الهجرة إلى الشمال', author: 'الطيب صالح', priceUsd: 4, type: 'new', condition: 'جديد', imageUrl: '' },
  { title: 'الشفق', author: 'ستيفاني ماير', priceUsd: 5, type: 'new', condition: 'جديد', imageUrl: '' },
  { title: 'الأجنحة المتكسرة', author: 'جبران خليل جبران', priceUsd: 4, type: 'new', condition: 'جديد', imageUrl: '' },
  { title: 'انهيار رجل – جزآن', author: 'مايكل توماس', priceUsd: 12, type: 'new', condition: 'جديد', imageUrl: '' }
];

export function createInitialBooks(): Book[] {
  const timestamp = new Date().toISOString();

  return seedBookInputs.map((bookInput) => ({
    id: generateUuid(),
    title: bookInput.title,
    author: bookInput.author,
    priceUsd: bookInput.priceUsd,
    type: bookInput.type,
    condition: bookInput.condition,
    imageUrl: bookInput.imageUrl,
    createdAt: timestamp,
    updatedAt: timestamp
  }));
}

export function createInitialOffers(): Offer[] {
  return [];
}
