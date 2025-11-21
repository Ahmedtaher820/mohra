<template>
  <section>
    <div class="d-flex justify-center mt-auto">
      <h2 class="text-bold client-title mx-8">آراء العملاء</h2>

      <div class="text-h3 mt-2 d-flex">
        <span class="text-h5 mr-n3"> 5/ </span>
        4.8
      </div>
    </div>

    <div class="d-flex align-center flex-column my-auto">
      <v-rating
        :model-value="4.8"
        color="yellow-darken-3"
        half-increments
      ></v-rating>
      <div class="px-3">عدد التقييم 3,360</div>
    </div>

    <v-list
      bg-color="transparent"
      class="d-flex flex-column-reverse"
      density="compact"
    >
      <v-list-item v-for="(rating, i) in 5" :key="i">
        <v-progress-linear
          :model-value="rating * 20"
          class="mx-n5"
          color="yellow-darken-3"
          height="20"
          rounded
        ></v-progress-linear>

        <template v-slot:prepend>
          <span>{{ rating }}</span>
          <v-icon class="mx-3" icon="mdi-star"></v-icon>
        </template>

        <template v-slot:append>
          <div class="rating-values">
            <span class="d-flex justify-end"> {{ rating * 224 }} </span>
          </div>
        </template>
      </v-list-item>
    </v-list>
  </section>
</template>

<style>
.client-title {
  font-size: 46px;
}
</style>
