<script setup>
const questionAndAnswer = ref([
  {
    question: "هل زيت Bhringraj من مهرة يناسب كل أنواع الشعر؟",
    answers: [""],
  },
]);
</script>
<template>
  <section class="faq">
    <v-container>
      <div class="faq-title">الاسئلة الشائعة</div>
      <v-expansion-panels variant="accordion" dir="rtl">
        <v-expansion-panel>
          <v-expansion-panel-title expand-icon="mdi-menu-down">
            1) هل زيت Bhringraj من مهرة يناسب كل أنواع الشعر؟
          </v-expansion-panel-title>
          <v-expansion-panel-text>
            نعم، يناسب جميع أنواع الشعر بدون استثناء. سواء شعرك دهني، جاف، مجعد،
            ناعم، خفيف أو تالف… زيت Bhringraj الأصلي مصمم ليعالج كل مشاكل الشعر
            لأنه يعتمد على زيوت وخلاصات هندية طبيعية تساعد على التقوية والترطيب
            والتطويل وتقليل التساقط.
          </v-expansion-panel-text>
        </v-expansion-panel>
        <v-expansion-panel>
          <v-expansion-panel-title expand-icon="mdi-menu-down">
            2 ) هل زيت Bhringraj يعالج مشاكل التساقط؟
          </v-expansion-panel-title>
          <v-expansion-panel-text>
            نعم، الزيت يساعد بشكل كبير على وقف التساقط وتقوية الجذور لأنه يحتوي
            على خلاصات البرينجراج، البراهمي، النيم، والكركديه — وهي مكونات هندية
            قوية معروفة بقدرتها على إعادة إنبات الشعر وتحسين كثافته.
          </v-expansion-panel-text>
        </v-expansion-panel>
        <v-expansion-panel>
          <v-expansion-panel-title expand-icon="mdi-menu-down">
            3 ) هل زيت Bhringraj من مهرة أصلي ومضمون؟
          </v-expansion-panel-title>
          <v-expansion-panel-text>
            نعم. نحن في مهرة المستورد الرسمي والوحيد للمنتج الأصلي في السعودية.
            احذروا التقليد، المنتج الأصلي متوفر فقط عبر متجر مهرة وبعلامة الجودة
            المعتمدة.
          </v-expansion-panel-text>
        </v-expansion-panel>
        <v-expansion-panel>
          <v-expansion-panel-title expand-icon="mdi-menu-down">
            4 ) هل يحتوي زيت Bhringraj على أي مواد كيميائية؟
          </v-expansion-panel-title>
          <v-expansion-panel-text>
            أبدًا. الزيت طبيعي 100% بدون أي تدخل كيميائي. خالٍ من:
            <ul>
              <li>الكبريتات</li>
              <li>البارابين</li>
              <li>الزيوت المعدنية</li>
              <li>العطور الصناعية الثقيلة</li>
              <li>أي مواد تؤذي</li>
            </ul>
            الشعر هو زيت هندي طبيعي لكن يتم تصنيعه في أمريكا لضمان الجودة
            العالية.
          </v-expansion-panel-text>
        </v-expansion-panel>
        <v-expansion-panel>
          <v-expansion-panel-title expand-icon="mdi-menu-down">
            5 ) هل يساعد زيت Bhringraj على تطويل الشعر؟
          </v-expansion-panel-title>
          <v-expansion-panel-text>
            نعم، يساعد بشكل كبير. تركيبته الطبيعية تغذي البصيلات وتحفّز الدورة
            الدموية في فروة الرأس، وهذه الخطوة أساسية لتسريع نمو الشعر وزيادة
            طوله خلال أسابيع قليلة.
          </v-expansion-panel-text>
        </v-expansion-panel>
        <v-expansion-panel>
          <v-expansion-panel-title expand-icon="mdi-menu-down">
            6) كيف أعرف أن زيت Bhringraj مناسب لمشكلتي؟
          </v-expansion-panel-title>
          <v-expansion-panel-text>
            لأن الزيت يعالج تقريبًا كل مشاكل الشعر مثل:
            <ul>
              <li>التساقط</li>
              <li>التقصف</li>
              <li>الهيشان والنفشة</li>
              <li>ضعف البصيلات</li>
              <li>بطء النمو</li>
              <li>القشرة</li>
              <li>بهتان الشعر</li>
              <li>الجفاف</li>
            </ul>
            إذا عندك أي من هذه المشاكل… زيت Bhringraj الأصلي من مهرة هو
            الخيار المناسب .
          </v-expansion-panel-text>
        </v-expansion-panel>
      </v-expansion-panels>
    </v-container>
  </section>
</template>

<style scoped>
.faq {
  margin-bottom: 120px;
}
.faq-title {
  background-color: var(--brand-base);
  color: #fff;
  width: fit-content;
  margin: 20px auto;
  padding: 4px 16px;
  border-radius: 12px;
  font-size: 24px;
}
.faq ul {
  margin: 10px 20px 0 0;
}
:deep(.v-expansion-panel-title) {
  padding: 24px 10px !important;
}
</style>
