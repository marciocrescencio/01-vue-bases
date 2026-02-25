<template>
    <div v-if="$props.quantity > 0">
        <button @click="$emit('decrement')"> - </button>
        <span>{{ name }}</span>
        <span>{{  quantity }}</span>
        <button @click="$emit('increment')"> + </button>
    </div>
</template>

<script setup lang="ts">

// declaração baseada em tipo
// definir props com tipos puros através de um argumento do tipo genérico
defineProps<{
    name: string;
    quantity: number;
}>();

// declaração para emitir eventos
// o método $emit é utilizado no template
// com Typescript é possível declarar eventos emitidos usando anotações de tipo puro
defineEmits<{
    (event: 'increment'): void;
    (event: 'decrement'): void;
}>();

</script>

<style scoped>
div {
  display: flex;
  gap:10px;
  align-items: center;
  margin-bottom: 10px;
}

button {
  padding: 10px 20px;
}

span {
  width: 70px;
}
</style>
