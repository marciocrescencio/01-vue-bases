<template>
    <section>
        <h2>#{{ pokemon?.id }} {{ pokemon?.name }}</h2>
        <img :src="pokemon?.image" :alt="pokemon?.name" />

        <button :disabled="pokemonId === 1"  @click="pokemonId--">Anterior</button>
        <h3>pokemonId: {{  pokemonId }}</h3>
        <button @click="pokemonId++">Próximo</button>
    </section>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { useFetch } from '../composable/useFetch';
import type { PokeapiPokemonResponse } from '../interfaces/pokeapi-pokemon.response';

// as interfaces tem a função de nomear os tipos 
interface Pokemon {
    id: number;
    name: string;
    image: string;
}

const pokemon = ref<Pokemon | null>(null)
const pokemonId = ref(1);

const { data, hasError, isLoading } = useFetch<PokeapiPokemonResponse>(
    () => `https://pokeapi.co/api/v2/pokemon/${pokemonId.value}`
);

watch(data, (newPokemon) => {
    if ( !newPokemon ) return;

    pokemon.value = {
        id: newPokemon.id,
        name: newPokemon.name,
        image: newPokemon.sprites.front_default,
    };
});

</script>

<style scoped>

section {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
}

img {
    width: 120 px;
    height: 120 px;
}

button {
    padding: 10px 20px;
}
</style>
