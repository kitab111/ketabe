import type { Book } from '@types-app/book';

// TEMPORARY: Remove this entire folder once the backend API is deployed and connected.
const mockTimestamp = '2026-12-22T00:00:00.000Z';

export const mockBooks: Book[] = [
  { id: 'ecc25f35-03a9-4b2b-a213-e7c0036720f3', title: 'وجه مظلم', author: 'جورجي أمادو – توكايا غراندي', priceUsd: 5, type: 'used', condition: 'مستعمل بحالة ممتازة', imageUrl: '', createdAt: mockTimestamp, updatedAt: mockTimestamp },
  { id: 'c727a316-e5c4-4d96-9999-e116b342d7d1', title: 'فلتغفري', author: 'أثير عبد الله النشمي', priceUsd: 5, type: 'used', condition: 'جديد لكن مغبّر', imageUrl: '', createdAt: mockTimestamp, updatedAt: mockTimestamp },
  { id: '87f6e253-13f3-4105-86d4-3577ecf1295a', title: 'أحببتك أكثر مما ينبغي', author: 'أثير عبد الله النشمي', priceUsd: 4, type: 'used', condition: 'جديد لكن مغبّر', imageUrl: '', createdAt: mockTimestamp, updatedAt: mockTimestamp },
  { id: '9ea8d63d-5e3e-467b-8051-32f6e469345c', title: 'لقاء', author: 'ميخائيل نعيمة', priceUsd: 3, type: 'used', condition: 'تُحدّد الحالة عند الطلب', imageUrl: '', createdAt: mockTimestamp, updatedAt: mockTimestamp },
  { id: '8abbcf6c-0368-4175-9fac-120b7bb38c8b', title: 'مجهولة نهر السين', author: 'غيوم ميسو', priceUsd: 5, type: 'used', condition: 'جديد لكن مغبّر', imageUrl: '', createdAt: mockTimestamp, updatedAt: mockTimestamp },
  { id: '16a78f68-4e1b-4821-b77a-d9366f2a54a0', title: 'المكتبة المفقودة', author: 'إيفي وودز', priceUsd: 4, type: 'used', condition: 'مستعمل بحالة ممتازة', imageUrl: '', createdAt: mockTimestamp, updatedAt: mockTimestamp },
  { id: 'e3a438da-eb03-41ed-b780-aed13a7b21d3', title: 'سأرى بعينيك يا حبيبي', author: 'رشاد أبو شاور – دار الآداب', priceUsd: null, type: 'new', condition: 'جديد', imageUrl: '', createdAt: mockTimestamp, updatedAt: mockTimestamp },
  { id: 'd73b4028-23db-40e8-b91f-d6f0904924c2', title: 'حزن وجمال', author: 'ترجمة د. سهيل إدريس – دار الآداب', priceUsd: 8, type: 'new', condition: 'جديد', imageUrl: '', createdAt: mockTimestamp, updatedAt: mockTimestamp },
  { id: 'c074bca0-5fe6-44db-ac11-b6b7f6aa16a1', title: 'فكّر بعقل طفلك', author: 'غزل البغدادي – عصير الكتب', priceUsd: 10, type: 'new', condition: 'جديد', imageUrl: '', createdAt: mockTimestamp, updatedAt: mockTimestamp },
  { id: 'e94289bc-1529-4435-af67-dd2a9094b10f', title: 'يالو', author: 'إلياس خوري – دار الكتب', priceUsd: 10, type: 'new', condition: 'جديد', imageUrl: '', createdAt: mockTimestamp, updatedAt: mockTimestamp },
  { id: 'dad151c7-06d3-4339-a818-b57e7b975aa5', title: 'الغيوم', author: 'خوان خوسيه ساير – عصير الكتب', priceUsd: 11, type: 'new', condition: 'جديد', imageUrl: '', createdAt: mockTimestamp, updatedAt: mockTimestamp },
  { id: '938d8d1d-1f16-4c26-891e-266d7484ea92', title: 'الكتاب الذي تتمنى أن يقرأه كل من تحب وبعض ممن لا تحب', author: 'فيليبا بيري – دار الساقي', priceUsd: 12, type: 'new', condition: 'جديد', imageUrl: '', createdAt: mockTimestamp, updatedAt: mockTimestamp },
  { id: '623a06fb-ece7-497b-9b9c-3d7e151bf1f5', title: 'بريدا', author: 'باولو كويلو', priceUsd: 6, type: 'new', condition: 'جديد', imageUrl: '', createdAt: mockTimestamp, updatedAt: mockTimestamp },
  { id: '82f02dd2-68a8-48de-aa9e-a11527ae9fbe', title: 'جمهورية كأن', author: 'علاء الأسواني – دار الأدب', priceUsd: 11, type: 'new', condition: 'جديد', imageUrl: '', createdAt: mockTimestamp, updatedAt: mockTimestamp },
  { id: 'a682c3a7-7e99-427b-84e3-48f84dd15084', title: 'رسائل إلى ميلينا', author: 'فرانتس كافكا', priceUsd: 8, type: 'new', condition: 'جديد', imageUrl: '', createdAt: mockTimestamp, updatedAt: mockTimestamp },
  { id: '348f1a47-d787-4aed-925a-ad997cc5febe', title: 'ألف شمس ساطعة', author: 'خالد حسيني', priceUsd: 10, type: 'new', condition: 'جديد', imageUrl: '', createdAt: mockTimestamp, updatedAt: mockTimestamp },
  { id: '2f872c9e-840d-48e3-9652-acb9fd792f34', title: 'البنت التي لا تحب اسمها', author: 'أليف شافاك', priceUsd: 5, type: 'new', condition: 'جديد', imageUrl: '', createdAt: mockTimestamp, updatedAt: mockTimestamp },
  { id: '6bf60bcc-f580-42cf-9beb-9e552f2cab59', title: 'الخيميائي', author: 'باولو كويلو', priceUsd: 5, type: 'new', condition: 'جديد', imageUrl: '', createdAt: mockTimestamp, updatedAt: mockTimestamp },
  { id: '88ea6db5-55e9-470e-b354-46978729ed48', title: 'الرسائل', author: 'ستيفان زفايغ وسيغموند فرويد', priceUsd: 5, type: 'new', condition: 'جديد', imageUrl: '', createdAt: mockTimestamp, updatedAt: mockTimestamp },
  { id: 'b29d9be6-06d3-4653-bfae-c5a85c734b7e', title: 'قواعد العشق الأربعون', author: 'أليف شافاك', priceUsd: 10, type: 'new', condition: 'جديد', imageUrl: '', createdAt: mockTimestamp, updatedAt: mockTimestamp },
  { id: '460224cc-fdb3-4c44-bb03-1e2b253bb3a3', title: 'الأعمال النثرية', author: 'إيليا أبو ماضي', priceUsd: 10, type: 'new', condition: 'جديد', imageUrl: '', createdAt: mockTimestamp, updatedAt: mockTimestamp },
  { id: 'a0cad2a3-c40c-4103-a639-40e049d17567', title: 'موسم الهجرة إلى الشمال', author: 'الطيب صالح', priceUsd: 4, type: 'new', condition: 'جديد', imageUrl: '', createdAt: mockTimestamp, updatedAt: mockTimestamp },
  { id: 'bdb57b3c-58c1-467c-a940-1e1e8d41e098', title: 'الشفق', author: 'ستيفاني ماير', priceUsd: 5, type: 'new', condition: 'جديد', imageUrl: '', createdAt: mockTimestamp, updatedAt: mockTimestamp },
  { id: 'fca8a194-f0a7-4b92-8a42-8a5d0def48f6', title: 'الأجنحة المتكسرة', author: 'جبران خليل جبران', priceUsd: 4, type: 'new', condition: 'جديد', imageUrl: '', createdAt: mockTimestamp, updatedAt: mockTimestamp },
  { id: 'e392f900-d9e9-4e2b-8ec9-1e353c9d30e3', title: 'انهيار رجل – جزآن', author: 'مايكل توماس', priceUsd: 12, type: 'new', condition: 'جديد', imageUrl: '', createdAt: mockTimestamp, updatedAt: mockTimestamp }
];
