import { ActionButton } from '@components/action-button';
import { FormField } from '@components/form-field';
import { ModalPanel } from '@components/modal-panel';

export function buildCartInnerMarkup(): string {
  return `
    <div id="cartItems"></div>
    <div class="cart-total" id="cartTotalBox" style="display:none">
      <span>المجموع التقريبي:</span>
      <strong id="cartTotal">0$</strong>
    </div>
    ${ActionButton({
      id: 'checkoutBtn',
      label: 'إرسال الطلب عبر واتساب',
      isFullWidth: true
    })}
  `;
}

export function renderCartModalMarkup(): string {
  return ModalPanel({
    modalId: 'cartModal',
    title: 'سلة طلباتك',
    bodyHtml: buildCartInnerMarkup()
  });
}

function buildAdminLoginMarkup(): string {
  return `
    <div id="adminLoginSection">
      <p class="notice">أدخل كلمة سر الإدارة للوصول إلى إدارة الكتب والعروض.</p>
      <form id="adminLoginForm" class="formgrid">
        ${FormField({
          name: 'password',
          label: 'كلمة سر الإدارة *',
          inputType: 'password',
          placeholder: 'أدخل كلمة السر',
          isRequired: true,
          isFullWidth: true
        })}
        <div class="field full">
          ${ActionButton({ label: 'دخول الإدارة', type: 'submit' })}
        </div>
      </form>
    </div>
  `;
}

function buildAdminProductsTabMarkup(): string {
  return `
    <div class="admincontent active" id="admin-products">
      <h3>إضافة كتاب أو تعديل بياناته</h3>
      <form id="productForm" class="formgrid">
        <input type="hidden" name="id">
        ${FormField({ name: 'title', label: 'اسم الكتاب *', isRequired: true })}
        ${FormField({ name: 'author', label: 'المؤلف' })}
        ${FormField({
          name: 'price',
          label: 'السعر بالدولار',
          inputType: 'number',
          min: '0',
          step: '0.5',
          placeholder: 'اتركه فارغاً إذا لم يُحدّد'
        })}
        ${FormField({
          name: 'type',
          label: 'القسم',
          elementType: 'select',
          options: [
            { value: 'new', label: 'جديد' },
            { value: 'used', label: 'مستعمل' }
          ]
        })}
        ${FormField({
          name: 'condition',
          label: 'حالة النسخة',
          placeholder: 'جديد / جديد لكن مغبّر / ممتاز'
        })}
        ${FormField({
          name: 'image',
          label: 'صورة الغلاف (يفضل بحجم صغير)',
          inputType: 'file',
          accept: 'image/*'
        })}
        <div class="field full">
          ${ActionButton({ label: 'حفظ الكتاب', type: 'submit' })}
        </div>
      </form>
      <div class="adminlist" id="adminBookList"></div>
    </div>
  `;
}

function buildAdminOffersTabMarkup(): string {
  return `
    <div class="admincontent" id="admin-offers">
      <h3>إدارة شريط العروض</h3>
      <form id="offerForm" class="formgrid">
        ${FormField({
          name: 'text',
          label: 'نص العرض',
          placeholder: 'مثلاً: توصيل مجاني في مناطق محددة',
          isRequired: true,
          isFullWidth: true
        })}
        ${FormField({
          name: 'kind',
          label: 'نوع العرض',
          elementType: 'select',
          options: [
            { value: 'عرض عام', label: 'عرض عام' },
            { value: 'توصيل مجاني', label: 'توصيل مجاني' },
            { value: 'خصم على التوصيل', label: 'خصم على التوصيل' },
            { value: 'خصم على الكتب', label: 'خصم على الكتب' }
          ]
        })}
        ${FormField({
          name: 'areas',
          label: 'المناطق المشمولة',
          placeholder: 'كل لبنان أو أسماء المناطق'
        })}
        ${FormField({ name: 'start', label: 'بداية العرض', inputType: 'date' })}
        ${FormField({ name: 'end', label: 'نهاية العرض', inputType: 'date' })}
        <div class="field full">
          ${ActionButton({ label: 'حفظ العرض وإظهاره', type: 'submit' })}
        </div>
      </form>
      <div class="adminrow" style="margin-top:12px">
        <span>إظهار شريط العروض</span>
        ${ActionButton({ id: 'toggleOfferBtn', label: 'تبديل الإظهار / الإخفاء' })}
      </div>
      <div id="offerAdminList" class="adminlist"></div>
    </div>
  `;
}

function buildAdminExportTabMarkup(): string {
  return `
    <div class="admincontent" id="admin-export">
      <h3>تصدير نسخة احتياطية من البيانات</h3>
      <div class="notice">
        تُحفظ التعديلات الآن في الخادم (جاهز للربط بقاعدة بيانات PostgreSQL). يمكنك تصدير نسخة JSON كاملة للكتب والعروض في أي وقت من الزر أدناه.
      </div>
      ${ActionButton({ id: 'generateExportBtn', label: 'إنشاء ونسخ نسخة JSON' })}
      <textarea class="export-box" id="exportOutput" readonly placeholder="ستظهر هنا البيانات المحدّثة عند الضغط على الزر أعلاه..."></textarea>
    </div>
  `;
}

export function buildAdminInnerMarkup(): string {
  return `
    ${buildAdminLoginMarkup()}
    <div id="adminDashboardSection" class="is-hidden">
      <div class="admin-header-actions">
        ${ActionButton({ id: 'adminLogoutBtn', label: 'تسجيل الخروج', variant: 'outline' })}
      </div>
      <div class="tabs">
        <button class="tab active" type="button" data-tab="products">الكتب والمخزون</button>
        <button class="tab" type="button" data-tab="offers">العروض</button>
        <button class="tab" type="button" data-tab="export">تصدير البيانات</button>
      </div>
      ${buildAdminProductsTabMarkup()}
      ${buildAdminOffersTabMarkup()}
      ${buildAdminExportTabMarkup()}
    </div>
  `;
}

export function renderAdminModalMarkup(): string {
  return ModalPanel({
    modalId: 'adminModal',
    title: 'لوحة إدارة كتابي',
    bodyHtml: buildAdminInnerMarkup()
  });
}

export function buildBookRequestFormFieldsMarkup(): string {
  return `
    ${FormField({ name: 'book', label: 'اسم الكتاب *', placeholder: 'اسم الكتاب', isRequired: true })}
    ${FormField({ name: 'author', label: 'اسم المؤلف', placeholder: 'اسم المؤلف' })}
    ${FormField({ name: 'phone', label: 'رقم الهاتف *', placeholder: 'رقم التواصل', isRequired: true })}
    ${FormField({ name: 'area', label: 'المنطقة', placeholder: 'البلدة أو المنطقة' })}
    ${FormField({
      name: 'note',
      label: 'ملاحظات إضافية',
      elementType: 'textarea',
      placeholder: 'الطبعة المطلوبة أو أي تفاصيل أخرى',
      isFullWidth: true
    })}
    <div class="field full">
      ${ActionButton({ label: 'إرسال الطلب عبر واتساب', type: 'submit' })}
    </div>
  `;
}
