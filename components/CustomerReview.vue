<script setup>
/***************************************
 **** Section Props Declaration  ******
 **************************************/
//#region Props
//#endregion

/***************************************
 **** Section Emits Declaration ********
 **************************************/
//#region Emits
//#endregion

/***************************************
 **** Section Variables Declaration ****
 **************************************/
//#region Variables
const slides = ref([1, 2, 3, 4, 5]);

const swiperOptions = ref({
  pagination: true,
  navigation: true,
  breakpoints: {
    320: {
      slidesPerView: 1,
      spaceBetween: 20,
    },
    480: {
      slidesPerView: 2,
      spaceBetween: 30,
    },
    640: {
      slidesPerView: 3,
      spaceBetween: 40,
    },
    960: {
      slidesPerView: 4,
      spaceBetween: 40,
    },
  },
});

//#endregion

/***************************************
 **** Section Meta Declaration  ******
 **************************************/
//#region Meta

// useHead({
//   title: 'Customer Rating',
//   meta: [{ name: 'description', content: 'customer rating', key: 'desc' }]
// })
//#endregion

/***************************************
 **** Section Computed Variables  ******
 **************************************/
//#region Computed

//#endregion

/***************************************
 **** Section Watchers *****************
 **************************************/
//#region Watchers

//#endregion

/***************************************
 **** Section Lifecycle Hooks  *********
 **************************************/
//#region Lifecycle Hooks
//#endregion

/***************************************
 **** Section Functions Declaration ****
 **************************************/
//#region Functions

//#endregion
</script>

<template>
  <section class="customers-ratings-section" aria-label="customer ratings">
    <div class="text-white text-center mt-4">
      <h2 class="align-center">شاهد اراء العملاء وابدأ رحلتك!",</h2>
    </div>
    <ClientOnly>
      <swiper-container
        space-between="40"
        :slide-to-clicked-slide="true"
        :navigation="true"
        :pagination="true"
        :autoplay="true"
        :breakpoints="swiperOptions.breakpoints"
        ref="containerRef"
        dir="rtl"
        class="my-swiper"
      >
        <swiper-slide v-for="(slide, idx) in slides" :key="idx">
          <div class="image-container">
            <img
              class="product-img"
              :src="`/images/customer-rate-${slide}.jpg`"
              :alt="`product number ${++idx}`"
            />
          </div>
        </swiper-slide>
      </swiper-container>
    </ClientOnly>
  </section>
</template>

<style scoped>
.customers-ratings-section {
  margin-top: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: linear-gradient(135deg, #3f617b73, #3f617b73),
    url("/public/images/1.jpg");
  background-color: #3f617b73;
  background-size: 100%;
  background-repeat: no-repeat, no-repeat;
  gap: 40px;
  min-height: 450px;
  padding: 0 30px;
}
.my-swiper {
  width: 100vw;
}
.rating-title {
  color: #ffffff;
}
h2 {
  font-size: 29px;
  margin-bottom: 12px;
}
.image-container {
  aspect-ratio: 1 / 1;
  width: 100vw;
  max-height: 270px;
  margin-bottom: 50px;
  overflow: hidden;
}
.product-img {
  width: 100%;
  height: 100%;
}
.swiper-button-prev{
    color: #666;
}
</style>
