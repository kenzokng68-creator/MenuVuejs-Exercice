<script setup></script>

<template>
  <div>
  <nav>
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

<style scoped></style>
