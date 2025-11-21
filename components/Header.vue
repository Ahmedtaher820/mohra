<template>
  <div @click="navigateTo('/')" class="header">
    <img src="/images/white-logo.jpg" alt="" />
  </div>
</template>
<style>
.header {
  padding: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.header img {
  width: 80px;
  height: 80px;
}
</style>
