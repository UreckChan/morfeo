<script setup lang="ts">
import {useIdioma} from './idioma';
import {INSTALAR} from './mensajes';
import Copiar from './Copiar.vue';

const {ingles} = useIdioma();
</script>

<template><Copiar :texto="ingles() ? INSTALAR.en : INSTALAR.es" /></template>
