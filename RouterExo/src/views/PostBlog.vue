<script setup>
import { ref, computed } from "vue";
// envoie du body a l'enfant
const props = defineProps({
  body: {
    type: String,
    required: true,
  },
});
// computed pour monter les 100 caracteres first
const shortText = computed(() => {
  return props.body.split(" ").splice(0, 10).join(" ");
});

// Fonction pour basculer entre text reduit => long
const showPopUp = ref(false);

function togglePopUp() {
  showPopUp.value = !showPopUp.value;
}
</script>

<template>
  <div>
    <!-- texte reduit -->
    <p>
      {{ shortText }}...
      <button @click="togglePopUp">Lire la suite</button>
    </p>
    <!-- popUp : texte complet -->
    <div v-if="showPopUp" class="popUp">
      <div class="popUpContent">
        <p>{{ props.body }}</p>
        <button @click="togglePopUp">Adios 😂</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Fond semi-transparent couvrant tout l'écran */
.popUp {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(245, 245, 245, 0.774);

  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

/* Contenu du popup */
.popupContent {
  background: rgba(255, 255, 255, 0.548);
  padding: 20px;
  border-radius: 8px;
  max-width: 600px;
  width: 90%;
  box-shadow: 0 4px 10px rgba(0,0,0,0.3);
}
button {
  margin-top: 10px;
  cursor: pointer;
}
</style>
