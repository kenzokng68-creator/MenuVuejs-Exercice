<script setup>
import { ref, onMounted } from "vue";
import PostBlog from "./PostBlog.vue";
const url = "https://dummyjson.com/posts";
const users = ref([]);
const loading = ref(true);
const error = ref(null);

onMounted(async () => {
  try {
    const response = await fetch(url);
    const data = await response.json();
    console.log(data);
    
    users.value = data.posts;
  } catch (err) {
    error.value = "Erreur lors du chargement";
  } finally {
    loading.value = false;
  }
});
console.log(users);
</script>

<template>
  <h1>Bienvenue dans le Blog</h1>
  <article>
    <div>
      <p v-if="loading">chargement</p>
      <p v-if="error">{{ error }}</p>

      <ul>
        <li v-for="user in users" :key="user.id">
         <h3>{{ user.title }}</h3> 
          <!-- affichage de postBlog.vue -->
           <PostBlog :body="user.body" />
          <div>
            <span> 😭 {{ user.reactions.dislikes }}</span>
            <span> 😎 {{ user.reactions.likes }}</span>
            <span></span>
          </div>
        </li>
      </ul>
    </div>
  </article>
</template>

<style scoped>

</style>
