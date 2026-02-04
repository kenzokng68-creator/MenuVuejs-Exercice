<script setup></script>

<template>
  <div class="menuContainer">
  <nav class="navMenu">
    <router-link to="/">Home</router-link>
    <router-link to="/about">About us</router-link>
    <router-link to="/services">Services</router-link>
    <router-link to="/blog">Blog</router-link>
    <router-link to="/contact">Contact</router-link>
  </nav>
  <main>
    <RouterView/>
  </main>
</div>
</template>

<style scoped>
*{
  padding: 0;
  margin: 0;
  box-sizing: border-box;
}
.navMenu {
  display: flex;
  justify-content: space-around;
  background-color: midnightblue;
  height: 32px;
}
.navMenu a{
  text-decoration: none;
  color: white;
  text-align: center;
}
.navMenu a:hover{
  color: red;
}
.navMenu a:active{
  color: red;
}
</style>
