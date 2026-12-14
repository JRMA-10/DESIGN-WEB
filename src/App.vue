<script setup lang="ts"></script>

<template>
  <cabecalho />
  <router-view />
  <rodape/>
</template>

<script>
import cabecalho from './components/Header.vue'
import rodape from './components/Footer.vue'

export default {
  name: 'App',
  components: {
    cabecalho, rodape
  }
}
</script>

<style scoped>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}
</style>
