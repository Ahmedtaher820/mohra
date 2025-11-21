<template>
  <div class="tank-you">
    <Header />
    <section class="thank-you-section">
      <div class="thank-you-icon">
        <!-- <img src="/images/thank-you-icon.svg" alt="شكراً لك" /> -->
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="64"
          height="64"
          viewBox="0 0 24 24"
        >
          <!-- Icon from Material Symbols by Google - https://github.com/google/material-design-icons/blob/master/LICENSE -->
          <path
            fill="#25d366"
            d="m10.6 13.8l-2.15-2.15q-.275-.275-.7-.275t-.7.275t-.275.7t.275.7L9.9 15.9q.3.3.7.3t.7-.3l5.65-5.65q.275-.275.275-.7t-.275-.7t-.7-.275t-.7.275zM12 22q-2.075 0-3.9-.788t-3.175-2.137T2.788 15.9T2 12t.788-3.9t2.137-3.175T8.1 2.788T12 2t3.9.788t3.175 2.137T21.213 8.1T22 12t-.788 3.9t-2.137 3.175t-3.175 2.138T12 22"
          />
        </svg>
      </div>
      <h1 class="thank-you-title">شكراً لطلبك!</h1>
      <p class="thank-you-message">
        تم ارسال الطلب وسوف يراسلكم احد من خدمه عملاء مهرة
      </p>
    </section>
  </div>
</template>
<style>
.tank-you {
  height: 100vh;
}
.thank-you-section {
  direction: rtl;
  text-align: center;
  padding: 60px 20px;
  background-color: #f9f9f9;
  font-family: "Cairo", sans-serif;
  color: #333;
  height: calc(100vh - 96px);
}

.thank-you-icon img {
  width: 100px;
  height: 100px;
  margin-bottom: 20px;
}

.thank-you-title {
  font-size: 32px;
  color: #2c3e50;
  margin: 20px 0;
}

.thank-you-message {
  font-size: 18px;
  line-height: 1.8;
  margin-bottom: 30px;
}

.thank-you-note {
  font-size: 16px;
  color: #777;
}
</style>
