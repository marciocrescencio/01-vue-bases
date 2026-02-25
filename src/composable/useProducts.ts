import { ref } from "vue";

// por convenção, função composable deve começar com 'use'
export const useProducts = () => {

    const products = ref([
  {
    id: 1,
    name: 'Camiseta',
    quantity: 10,
  },
  {
    id: 2,
    name: 'Calça',
    quantity: 5,
  },
  {
    id: 3,
    name: 'Botas',
    quantity: 3,
  },
]);

function handleIncrementQuantity(productId: number) {
  const product = products.value.find( (product) => product.id === productId);
  if ( !product ) return;
  product.quantity++;
}

function handleDecrementQuantity(productId: number) {
  const product = products.value.find( (product) => product.id === productId);
  if ( !product ) return;
  if ( product.quantity === 0 ) return;
  product.quantity--;
}

    return {
        // props
        products,

        // methods
        handleDecrementQuantity,
        handleIncrementQuantity,
    };
}
