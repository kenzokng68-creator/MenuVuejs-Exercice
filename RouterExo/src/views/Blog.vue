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
  <main>
    <h1>Bienvenue dans le Blog</h1>
    <article>
      <div class="containerBody">
        <p v-if="loading">chargement</p>
        <p v-if="error">{{ error }}</p>
        <div class="blogBody">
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
      </div>
    </article>
  </main>
</template>

<style scoped>
main {
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
}
h1 {
  text-align: center;
}
.containerBody {
  max-width: 10000px;
}
.blogBody ul {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  list-style: none;
  padding: 20px;
}
.blogBody li {
   background: rgba(255, 255, 255, 0.1);
  border-radius: 24px;
  padding: 25px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3);
  box-sizing: border-box;
  transition: transform 0.3s ease-out background-color 0.3s, box-shadow 0.3s;
}
.blogBody li:hover {
  background-color: dodgerblue;
  color: white;
  transform : translateY(-15px);
  box-shadow:
    rgba(50, 50, 93, 0.25) 0px 50px 100px -20px,
    rgba(0, 0, 0, 0.3) 0px 30px 60px -30px,
    rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset;
}
</style>
