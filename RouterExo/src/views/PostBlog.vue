<script setup>
import { ref, computed } from "vue";

// envoi du body au composant enfant
const props = defineProps({
  body: {
    type: String,
    required: true,
  },
});

// texte raccourci (premiers mots)
const shortText = computed(() => {
  return props.body.split(" ").splice(0, 10).join(" ");
});

// gestion de l’affichage du contenu complet
const showPopUp = ref(false);

function togglePopUp() {
  showPopUp.value = !showPopUp.value;
}
</script>

<template>
  <article>
    <!-- aperçu du texte -->
    <p>
      {{ shortText }}…
      <button type="button" @click="togglePopUp">
        Lire la suite
      </button>
    </p>

    <!-- contenu complet -->
    <section v-if="showPopUp" class="popUp" role="dialog" aria-modal="true">
      <div class="popUpContent">
        <p>{{ props.body }}</p>
        <button type="button" @click="togglePopUp">
          Fermer
        </button>
      </div>
    </section>
  </article>
</template>


<style scoped>
.popUp {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.4); /* Fond sombre transparent */
  display: flex;
  justify-content: center; /* Centre horizontalement le carré */
  align-items: center;     /* Centre verticalement le carré */
  z-index: 1000;
}

/* Le petit carré blanc au milieu */
.popUpContent {
  background: white;
  width: 350px;       /* Largeur fixe du petit carré */
  min-height: 200px;  /* Hauteur minimale */
  padding: 25px;
  border-radius: 15px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.2);
  color: black;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  text-align: center;
}
button {
  margin-top: 10px;
  cursor: pointer;
}
</style>
