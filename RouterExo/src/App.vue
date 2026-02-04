<script setup></script>

<template>
  <div class="menuContainer">
    <header>
      <nav class="navMenu" aria-label="Navigation principale">
        <router-link to="/">Home</router-link>
        <router-link to="/about">About us</router-link>
        <router-link to="/services">Services</router-link>
        <router-link to="/blog">Blog</router-link>
        <router-link to="/contact">Contact</router-link>
      </nav>
    </header>

    <main>
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
*{
  padding: 0;
  margin: 0;
  box-sizing: border-box;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
.menuContainer{
background: linear-gradient(55deg, #0a3d20, #2e7d32, #66bb6a);}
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
