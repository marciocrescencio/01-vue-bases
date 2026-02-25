<script setup lang="ts">
import PokemonInfo from './components/PokemonInfo.vue';
import ShoppingCart from './components/ShoppingCart.vue';
import { useProducts } from './composable/useProducts';

const { products, handleDecrementQuantity, handleIncrementQuantity } = useProducts();

</script>

<template>
  <div>
    
    <h2>Meu carrinho de compras</h2>

    <ShoppingCart
      v-for="product in products"
      :name="product.name"
      :quantity="product.quantity"
      @decrement="() => handleDecrementQuantity(product.id)"
      @increment="() => handleIncrementQuantity(product.id)"
    />

    <suspense>
      <PokemonInfo />
    </suspense>    
  </div>

</template>

<style scoped>

</style>
