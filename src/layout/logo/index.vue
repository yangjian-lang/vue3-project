<template>
  <div class="logo">
    <img src="/public/logo.png" alt="" srcset="" />
    <p>新晨甄选平台</p>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped lang="scss">
.logo {
  width: 100%;
  height: $base_menu_logo_height;
  color: white;
  display: flex;
  align-items: center;
  padding: 10px;

  img {
    width: 20px;
    height: 20px;
  }

  p {
    font-size: $base_logo_title_fontSize;
    margin-left: 15px;
  }
}
</style>
