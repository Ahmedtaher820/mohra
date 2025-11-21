<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from "vue";
import { Form, Field, ErrorMessage } from "vee-validate";
import * as yup from "yup";

const totalSeconds = ref(48 * 60 * 60);
const intervalId = ref<number | null>(null);
const numberOfUser = ref([
  72, 98, 102, 55, 80, 75, 82, 60, 65, 77, 103, 45, 64, 67, 85, 95, 30, 33, 55,
]);
const currentUser = ref(64);
const userIdx = ref(1);
const rules = {
  required: (value: any) => !!value || "الحقل مطلوب",
};
const region = ref(["الرياض", "جدة", "مكة", "المدينة", "الدمام", "اخري"]);
const form = ref({
  damagedHair: false,
  hairLoss: false,
  usedProducts: false,
  productsWorked: false,
  name: "",
  whatsApp: "",
  phone: "",
  region: "",
  address: "",
  productCount: 1,
  totalPrice: 199,
});
const isWhatsValid = ref<boolean>(true);
const isPhoneValid = ref(true);
const isFirstWhatsLoad = ref(true);
const isFirstPhoneLoad = ref(true);
const whatsIsEmpty = ref(false);
const phoneIsEmpty = ref(false);

const formRef = ref(null);

const totalPriceCount = computed(
  () => form.value.totalPrice * form.value.productCount
);
const hours = computed(() =>
  Math.floor(totalSeconds.value / 3600)
    .toString()
    .padStart(2, "0")
);

const minutes = computed(() =>
  Math.floor((totalSeconds.value % 3600) / 60)
    .toString()
    .padStart(2, "0")
);

const seconds = computed(() =>
  (totalSeconds.value % 60).toString().padStart(2, "0")
);

watch(
  () => form.value.whatsApp,
  (val) => {
    whatsIsEmpty.value = val.trim() === "";
  }
);

watch(
  () => form.value.phone,
  (val) => {
    phoneIsEmpty.value = val.trim() === "";
  }
);

function getNumberOfUser() {
  setInterval(() => {
    const currentIndex =
      userIdx.value > numberOfUser.value.length ? 0 : ++userIdx.value;
    if (currentIndex === 0) {
      userIdx.value = 0;
    }
    currentUser.value = numberOfUser.value[currentIndex] || 55;
  }, 2500);
}

function controlNumberOfProduct(handleNumber: "minus" | "plus") {
  if (handleNumber === "minus" && form.value.productCount === 1) return;
  if (handleNumber === "minus")
    form.value.productCount = form.value.productCount - 1;
  if (handleNumber === "plus")
    form.value.productCount = form.value.productCount + 1;
}
function handleWhatsInput(formatted: string, inputData: any): void {
  // note: this function run on load, then run on input
  if (isFirstWhatsLoad.value === true) {
    isFirstWhatsLoad.value = false;
    return;
  }
  isWhatsValid.value = inputData?.valid ?? false;
}
function handlePhoneInput(formatted: string, inputData: any): void {
  // note: this function run on load, then run on input
  if (isFirstPhoneLoad.value === true) {
    isFirstPhoneLoad.value = false;
    return;
  }
  isPhoneValid.value = inputData?.valid ?? false;
}

function submitForm() {
  if (!formRef.value || typeof (formRef.value as any).validate !== "function") {
    console.warn("Form ref is not available");
    return;
  }
  (formRef.value as any).validate().then(async (isValid: boolean) => {
    whatsIsEmpty.value = form.value.whatsApp.trim() === "";
    phoneIsEmpty.value = form.value.phone.trim() === "";
    if (phoneIsEmpty.value || whatsIsEmpty.value) return;
    if (isValid && isPhoneValid.value) {
      const res = await $fetch(
        "https://smtp-api.mohra-ksa.com/api/send-email",
        {
          method: "POST",
          body: {
            clientEmail: "info@mohra-ksa.com",
            subject: "طلب جديد من موقع موهرة",
            message: `
      الاسم: ${form.value.name}
      المنطقة: ${form.value.region}
      رقم الواتس: ${form.value.whatsApp}
      رقم الجوال: ${form.value.phone}
      العنوان: ${form.value.address}
      عدد القطع: ${form.value.productCount}
      الإجمالي: ${Number(totalPriceCount.value).toFixed(2)} SAR
      مقصف: ${form.value.damagedHair ? "نعم" : "لا"}
      تساقط: ${form.value.hairLoss ? "نعم" : "لا"}
      استعمل منتجات قبل كده: ${form.value.usedProducts ? "نعم" : "لا"}
      المنتجات جابت نتيجة: ${form.value.productsWorked ? "نعم" : "لا"}
    `,
            companyName: "شركة موهرة",
            senderName: "نموذج الطلب",
            companyAddress: "السعودية",
          },
        }
      );

      if (res.success) {
        if (process.client && (window as any).fbq) {
          (window as any).fbq("track", "Lead");
        }
        navigateTo("/thank-you");
      }
      // redirect or send
    } else {
      console.warn("Form is invalid");
    }
  });
}
onMounted(() => {
  intervalId.value = window.setInterval(() => {
    if (totalSeconds.value > 0) {
      totalSeconds.value--;
    } else if (intervalId.value !== null) {
      clearInterval(intervalId.value);
      intervalId.value = null;
    }
  }, 1000);
  getNumberOfUser();
});

onBeforeUnmount(() => {
  if (intervalId.value !== null) {
    clearInterval(intervalId.value);
  }
});
</script>

<template>
  <div class="signup">
    <h2 class="get-now">أحصل الان</h2>
    <div class="count-down">
      <label class="time-label" for="">الوقت المتبقي للخصم</label>
      <div class="time">
        <div class="unit">
          <span class="num">{{ seconds }}</span>
          <span class="text">ثانية </span>
        </div>
        <div class="unit">
          <span class="num">{{ minutes }}</span>
          <span class="text">دقيقة </span>
        </div>
        <div class="unit">
          <span class="num">{{ hours }}</span> <span class="text">ساعة </span>
        </div>
      </div>
    </div>
    <div class="users">
      يشاهد هذا المنتج الآن
      <p class="current-people">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
        >
          <!-- Icon from Material Symbols by Google - https://github.com/google/material-design-icons/blob/master/LICENSE -->
          <path
            fill="#0f3a5a"
            d="M12 11q.825 0 1.413-.588Q14 9.825 14 9t-.587-1.413Q12.825 7 12 7q-.825 0-1.412.587Q10 8.175 10 9q0 .825.588 1.412Q11.175 11 12 11Zm0 2q-1.65 0-2.825-1.175Q8 10.65 8 9q0-1.65 1.175-2.825Q10.35 5 12 5q1.65 0 2.825 1.175Q16 7.35 16 9q0 1.65-1.175 2.825Q13.65 13 12 13Zm0 11q-2.475 0-4.662-.938q-2.188-.937-3.825-2.574Q1.875 18.85.938 16.663Q0 14.475 0 12t.938-4.663q.937-2.187 2.575-3.825Q5.15 1.875 7.338.938Q9.525 0 12 0t4.663.938q2.187.937 3.825 2.574q1.637 1.638 2.574 3.825Q24 9.525 24 12t-.938 4.663q-.937 2.187-2.574 3.825q-1.638 1.637-3.825 2.574Q14.475 24 12 24Zm0-2q1.8 0 3.375-.575T18.25 19.8q-.825-.925-2.425-1.612q-1.6-.688-3.825-.688t-3.825.688q-1.6.687-2.425 1.612q1.3 1.05 2.875 1.625T12 22Zm-7.7-3.6q1.2-1.3 3.225-2.1q2.025-.8 4.475-.8q2.45 0 4.463.8q2.012.8 3.212 2.1q1.1-1.325 1.713-2.95Q22 13.825 22 12q0-2.075-.788-3.887q-.787-1.813-2.15-3.175q-1.362-1.363-3.175-2.151Q14.075 2 12 2q-2.05 0-3.875.787q-1.825.788-3.187 2.151Q3.575 6.3 2.788 8.113Q2 9.925 2 12q0 1.825.6 3.463q.6 1.637 1.7 2.937Z"
          />
        </svg>
        {{ currentUser }}
      </p>
      عميل
    </div>
    <v-form ref="formRef" @submit.prevent="submitForm">
      <h3 class="">يرجى ادخال معلوماتك لإكمال الطلب</h3>
      <div class="count-of-product">
        <div>
          <span>عدد القطع: </span>
        </div>
        <div class="count-of-product">
          <div class="plus" @click="controlNumberOfProduct('plus')">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
            >
              <path fill="#fff" d="M11 13H5v-2h6V5h2v6h6v2h-6v6h-2z" />
            </svg>
          </div>
          <div class="product-num">{{ form.productCount }}</div>
          <div class="minus" @click="controlNumberOfProduct('minus')">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
            >
              <path fill="#fff" d="M4 20v-2h16v2Z" />
            </svg>
          </div>
        </div>
      </div>
      <div class="form-inputs">
        <div class="name-input">
          <label for="name">الأسم بالكامل</label>
          <v-text-field
            dir="rtl"
            v-model="form.name"
            :rules="[rules.required]"
            placeholder="ادخل اسمك بالكامل"
          />
        </div>
        <div class="">
          <label for="whatsNumber">رقم الواتس</label>
          <vue-tel-input
            v-model="form.whatsApp"
            v-model:is-valid="isPhoneValid"
            :inputOptions="{ placeholder: 'ادخل رقم الواتس' }"
            :default-country="'SA'"
            :validCharactersOnly="true"
            :autoFormat="false"
            mode="national"
            @on-input="handleWhatsInput"
          />
          <p v-if="!isWhatsValid && !isFirstWhatsLoad" class="err-msg mt-2">
            رقم الواتساب غير صالح، يرجى التحقق من الرقم.
          </p>
          <p v-if="whatsIsEmpty" class="err-msg mt-2">رقم الواتساب مطلوب</p>
        </div>
        <div class="">
          <label for="whatsNumber">رقم الهاتف</label>
          <vue-tel-input
            v-model="form.phone"
            :inputOptions="{ placeholder: 'ادخل رقم الهاتف' }"
            :default-country="'SA'"
            :validCharactersOnly="true"
            :autoFormat="false"
            mode="national"
            @on-input="handlePhoneInput"
          />
          <p v-if="!isPhoneValid && !isFirstPhoneLoad" class="err-msg mt-2">
            رقم الهاتف غير صالح، يرجى التحقق من الرقم.
          </p>
          <p v-if="phoneIsEmpty" class="err-msg mt-2">رقم الهاتف مطلوب</p>
        </div>
        <div>
          <label for="region">المنطقه</label>
          <v-select
            dir="rtl"
            v-model="form.region"
            :items="region"
            :rules="[rules.required]"
            placeholder="اختر المنطقة"
          />
        </div>
        <div class="form-input">
          <Field id="address" name="address" type="text">
            <label for="address">العنوان بالتفصيل</label>
            <v-textarea
              v-model="form.address"
              :rules="[rules.required]"
              rows="4"
              dir="rtl"
            />

            <ErrorMessage class="err-msg" name="address" />
          </Field>
        </div>
        <div class="question">
          <div class="question-row">
            <span>هل شعرك مُقصف؟</span>
            <div class="content">
              <div
                @click="form.hairLoss = true"
                :class="{ active: form.hairLoss }"
              >
                نعم
              </div>
              <div
                @click="form.hairLoss = false"
                :class="{ active: !form.hairLoss }"
              >
                لا
              </div>
            </div>
          </div>
          <div class="question-row">
            <div class="question-row">
              <span>هل تعاني من تساقط الشعر؟</span>
              <div class="content">
                <div
                  @click="form.damagedHair = true"
                  :class="{ active: form.damagedHair }"
                >
                  نعم
                </div>
                <div
                  @click="form.damagedHair = false"
                  :class="{ active: !form.damagedHair }"
                >
                  لا
                </div>
              </div>
            </div>
          </div>
          <div class="question-row">
            <span>هل استعملت منتجات عناية بالشعر من قبل؟</span>
            <div class="content">
              <div
                @click="form.usedProducts = true"
                :class="{ active: form.usedProducts }"
              >
                نعم
              </div>
              <div
                @click="form.usedProducts = false"
                :class="{ active: !form.usedProducts }"
              >
                لا
              </div>
            </div>
          </div>
          <div class="question-row">
            <span>هل أتت هذه المنتجات بنتيجة؟</span>
            <div class="content">
              <div
                @click="form.productsWorked = true"
                :class="{ active: form.productsWorked }"
              >
                نعم
              </div>
              <div
                @click="form.productsWorked = false"
                :class="{ active: !form.productsWorked }"
              >
                لا
              </div>
            </div>
          </div>
        </div>
        <div class="note">
          <div class="note-content">
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
              >
                <!-- Icon from Material Symbols by Google - https://github.com/google/material-design-icons/blob/master/LICENSE -->
                <path
                  fill="currentColor"
                  d="M1.75 13.325q-.425 0-.712-.287t-.288-.713t.288-.712t.712-.288h3.5q.425 0 .713.288t.287.712t-.288.713t-.712.287zM7 20q-1.25 0-2.125-.875T4 17H2.75q-.5 0-.8-.375t-.175-.85l.225-.95h3.125q1.05 0 1.775-.725t.725-1.775q0-.325-.075-.6t-.2-.55h.95q1.05 0 1.775-.725t.725-1.775t-.725-1.775T8.3 6.175H4.5l.15-.6q.15-.7.688-1.137T6.6 4h10.15q.5 0 .8.375t.175.85L17.075 8H19q.475 0 .9.213t.7.587l1.875 2.475q.275.35.35.763t0 .837L22.15 16.2q-.075.35-.35.575t-.625.225H20q0 1.25-.875 2.125T17 20t-2.125-.875T14 17h-4q0 1.25-.875 2.125T7 20M3.75 9.675q-.425 0-.712-.288t-.288-.712t.288-.712t.712-.288h4.5q.425 0 .713.288t.287.712t-.288.713t-.712.287zM7 18q.425 0 .713-.288T8 17t-.288-.712T7 16t-.712.288T6 17t.288.713T7 18m10 0q.425 0 .713-.288T18 17t-.288-.712T17 16t-.712.288T16 17t.288.713T17 18m-1.075-5h4.825l.1-.525L19 10h-2.375z"
                />
              </svg>
              <span> الشحن مجانا </span>
            </div>
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
              >
                <!-- Icon from Material Symbols by Google - https://github.com/google/material-design-icons/blob/master/LICENSE -->
                <path
                  fill="currentColor"
                  d="M9 11q-.85 0-1.425-.575T7 9V4q0-.825.575-1.412T9 2h6v9zm8 0V2h3q.825 0 1.413.588T22 4v5q0 .85-.587 1.425T20 11zM8 21v-8h6.8q.35 0 .6.2t.35.475t.038.575t-.338.525L13.975 16H10.75q-.325 0-.537.225T10 16.75q0 .325.213.538t.512.212h3.05q.35 0 .688-.112t.612-.338l3.475-2.9q.55-.4 1.163-.5t1.212.05t1.138.513t.912.937L17.1 20.075q-.55.45-1.2.688T14.55 21zm-5 1q-.425 0-.712-.288T2 21v-7q0-.425.288-.712T3 13h3v8q0 .425-.288.713T5 22z"
                />
              </svg>
              <span> الدفع عند الاستلام </span>
            </div>
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                >
                  <!-- Icon from Material Symbols by Google - https://github.com/google/material-design-icons/blob/master/LICENSE -->
                  <path
                    fill="currentColor"
                    d="M12 16q1.875 0 3.188-1.312T16.5 11.5t-1.312-3.187T12 7T8.813 8.313T7.5 11.5t1.313 3.188T12 16m0-1.8q-1.125 0-1.912-.788T9.3 11.5t.788-1.912T12 8.8t1.913.788t.787 1.912t-.787 1.913T12 14.2m0 4.8q-3.35 0-6.113-1.8t-4.362-4.75q-.125-.225-.187-.462t-.063-.488t.063-.488t.187-.462q1.6-2.95 4.363-4.75T12 4t6.113 1.8t4.362 4.75q.125.225.188.463t.062.487t-.062.488t-.188.462q-1.6 2.95-4.362 4.75T12 19m0-2q2.825 0 5.188-1.487T20.8 11.5q-1.25-2.525-3.613-4.012T12 6T6.813 7.488T3.2 11.5q1.25 2.525 3.613 4.013T12 17"
                  />
                </svg>
              </svg>
              <span> المعاينه عند الاستلام </span>
            </div>
          </div>
        </div>
      </div>
      <div class="d-flex w-full justify-center ga-3 align-center mb-4">
        <p class="price-title">الأجمالي:</p>
        <div class="form-price">
          {{ Number(totalPriceCount).toFixed(2) }} SAR
        </div>
      </div>
      <v-btn type="submit" min-height="48" class="send-btn btn">
        أرسال الطلب
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
        >
          <!-- Icon from Material Symbols by Google - https://github.com/google/material-design-icons/blob/master/LICENSE -->
          <path
            fill="currentColor"
            d="m7.825 12l3.875 3.9q.275.275.288.688t-.288.712q-.275.275-.7.275t-.7-.275l-4.6-4.6q-.15-.15-.213-.325T5.426 12t.063-.375t.212-.325l4.6-4.6q.275-.275.688-.287t.712.287q.275.275.275.7t-.275.7zm6.6 0l3.875 3.9q.275.275.288.688t-.288.712q-.275.275-.7.275t-.7-.275l-4.6-4.6q-.15-.15-.213-.325T12.026 12t.063-.375t.212-.325l4.6-4.6q.275-.275.688-.287t.712.287q.275.275.275.7t-.275.7z"
          />
        </svg>
      </v-btn>
      <a
        href="https://wa.me/+966568022317"
        target="_blank"
        rel="noopener noreferrer"
        class="whats-btn btn"
      >
        يمكنك الاستفسار اكثر من هنا
        <svg
          fill="#fff"
          viewBox="0 0 32 32"
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
          stroke="#fff"
        >
          <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
          <g
            id="SVGRepo_tracerCarrier"
            stroke-linecap="round"
            stroke-linejoin="round"
          ></g>
          <g id="SVGRepo_iconCarrier">
            <title>whatsapp</title>
            <path
              d="M26.576 5.363c-2.69-2.69-6.406-4.354-10.511-4.354-8.209 0-14.865 6.655-14.865 14.865 0 2.732 0.737 5.291 2.022 7.491l-0.038-0.070-2.109 7.702 7.879-2.067c2.051 1.139 4.498 1.809 7.102 1.809h0.006c8.209-0.003 14.862-6.659 14.862-14.868 0-4.103-1.662-7.817-4.349-10.507l0 0zM16.062 28.228h-0.005c-0 0-0.001 0-0.001 0-2.319 0-4.489-0.64-6.342-1.753l0.056 0.031-0.451-0.267-4.675 1.227 1.247-4.559-0.294-0.467c-1.185-1.862-1.889-4.131-1.889-6.565 0-6.822 5.531-12.353 12.353-12.353s12.353 5.531 12.353 12.353c0 6.822-5.53 12.353-12.353 12.353h-0zM22.838 18.977c-0.371-0.186-2.197-1.083-2.537-1.208-0.341-0.124-0.589-0.185-0.837 0.187-0.246 0.371-0.958 1.207-1.175 1.455-0.216 0.249-0.434 0.279-0.805 0.094-1.15-0.466-2.138-1.087-2.997-1.852l0.010 0.009c-0.799-0.74-1.484-1.587-2.037-2.521l-0.028-0.052c-0.216-0.371-0.023-0.572 0.162-0.757 0.167-0.166 0.372-0.434 0.557-0.65 0.146-0.179 0.271-0.384 0.366-0.604l0.006-0.017c0.043-0.087 0.068-0.188 0.068-0.296 0-0.131-0.037-0.253-0.101-0.357l0.002 0.003c-0.094-0.186-0.836-2.014-1.145-2.758-0.302-0.724-0.609-0.625-0.836-0.637-0.216-0.010-0.464-0.012-0.712-0.012-0.395 0.010-0.746 0.188-0.988 0.463l-0.001 0.002c-0.802 0.761-1.3 1.834-1.3 3.023 0 0.026 0 0.053 0.001 0.079l-0-0.004c0.131 1.467 0.681 2.784 1.527 3.857l-0.012-0.015c1.604 2.379 3.742 4.282 6.251 5.564l0.094 0.043c0.548 0.248 1.25 0.513 1.968 0.74l0.149 0.041c0.442 0.14 0.951 0.221 1.479 0.221 0.303 0 0.601-0.027 0.889-0.078l-0.031 0.004c1.069-0.223 1.956-0.868 2.497-1.749l0.009-0.017c0.165-0.366 0.261-0.793 0.261-1.242 0-0.185-0.016-0.366-0.047-0.542l0.003 0.019c-0.092-0.155-0.34-0.247-0.712-0.434z"
            ></path>
          </g>
        </svg>
      </a>
    </v-form>
  </div>
</template>

<style scoped>
:deep(.v-field) {
  border: none !important;
  direction: ltr !important;
}
:deep(.v-input__details) {
  text-align: right !important;
}
.form-price {
  background-color: var(--brand-base);
  padding: 8px 12px;
  border-radius: 8px;
  color: white;
}
.price-title {
  font-size: 18px;
  font-weight: 700;
}
.vue-tel-input {
  padding: 12px 16px !important;
}
</style>
