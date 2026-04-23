<script>
  import { formatPrice } from '../data.js';

  export let open = false;
  export let cartItems = [];
  export let cartCount = 0;
  export let subtotal = 0;
  export let supportFee = 0;
  export let total = 0;
  export let closeCart;
  export let navigate;
  export let updateQuantity;
  export let removeFromCart;
  export let clearCart;

  const goToCheckout = () => {
    closeCart();
    navigate('/checkout');
  };
</script>

{#if open}
  <button class="cart-overlay" type="button" on:click={closeCart} aria-label="Cerrar carrito"></button>
{/if}

<aside class:open class="cart-drawer" aria-hidden={!open}>
  <div class="cart-header">
    <div>
      <p class="eyebrow">Carrito</p>
      <h2>{cartCount} artículo{cartCount === 1 ? '' : 's'}</h2>
    </div>

    <button class="icon-button" type="button" on:click={closeCart} aria-label="Cerrar carrito">
      ×
    </button>
  </div>

  {#if cartItems.length === 0}
    <div class="empty-cart">
      <p>Tu carrito está vacío.</p>
      <span>Explora la tienda y añade productos o servicios para continuar la compra.</span>
      <button class="button primary" type="button" on:click={() => { closeCart(); navigate('/tienda'); }}>
        Ir a la tienda
      </button>
    </div>
  {:else}
    <div class="cart-list">
      {#each cartItems as item}
        <article class="cart-item">
          <div class={`product-art ${item.tone}`}>
            <span>{item.icon}</span>
          </div>

          <div class="cart-item-copy">
            <strong>{item.name}</strong>
            <p>{item.category}</p>
            <span>{formatPrice(item.price)}</span>
          </div>

          <div class="quantity-stepper">
            <button type="button" on:click={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
            <strong>{item.quantity}</strong>
            <button type="button" on:click={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
          </div>

          <button class="remove-link" type="button" on:click={() => removeFromCart(item.id)}>
            Quitar
          </button>
        </article>
      {/each}
    </div>

    <div class="cart-summary">
      <div>
        <span>Subtotal</span>
        <strong>{formatPrice(subtotal)}</strong>
      </div>
      <div>
        <span>Soporte de entrega</span>
        <strong>{formatPrice(supportFee)}</strong>
      </div>
      <div class="cart-total">
        <span>Total estimado</span>
        <strong>{formatPrice(total)}</strong>
      </div>
    </div>

    <div class="cart-actions">
      <button class="button primary" type="button" on:click={goToCheckout}>
        Ir a compra
      </button>
      <button class="button secondary" type="button" on:click={clearCart}>
        Vaciar carrito
      </button>
    </div>
  {/if}
</aside>
