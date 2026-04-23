<script>
  import { formatPrice } from '../data.js';

  export let cartItems = [];
  export let cartCount = 0;
  export let subtotal = 0;
  export let supportFee = 0;
  export let total = 0;
  export let navigate;
  export let updateQuantity;
  export let removeFromCart;
  export let clearCart;
</script>

<section class="page-hero checkout-hero panel">
  <div class="section-heading">
    <p class="eyebrow">Compra</p>
    <h1>Un checkout claro, corto y pensado para inspirar confianza.</h1>
  </div>

  <p class="lead">
    Esta página simula el cierre de compra con resumen del pedido, formulario de entrega y método
    de pago visual.
  </p>
</section>

{#if cartItems.length === 0}
  <section class="page-section empty-checkout">
    <div class="panel empty-state">
      <p class="eyebrow">Carrito vacío</p>
      <h2>Aún no has añadido productos.</h2>
      <p class="lead small">
        Vuelve a la tienda para seleccionar un equipo o servicio y probar el flujo completo.
      </p>
      <button class="button primary" type="button" on:click={() => navigate('/tienda')}>
        Ir a la tienda
      </button>
    </div>
  </section>
{:else}
  <section class="page-section checkout-shell">
    <div class="checkout-main">
      <article class="panel">
        <p class="eyebrow">Pedido</p>
        <h2>{cartCount} artículo{cartCount === 1 ? '' : 's'} en la compra</h2>

        <div class="checkout-list">
          {#each cartItems as item}
            <div class="checkout-item">
              <div class={`product-art ${item.tone}`}>
                <span>{item.icon}</span>
              </div>

              <div class="checkout-copy">
                <strong>{item.name}</strong>
                <p>{item.description}</p>
                <span>{formatPrice(item.price)}</span>
              </div>

              <div class="quantity-stepper">
                <button type="button" on:click={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                <strong>{item.quantity}</strong>
                <button type="button" on:click={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
              </div>

              <button class="remove-link" type="button" on:click={() => removeFromCart(item.id)}>
                Eliminar
              </button>
            </div>
          {/each}
        </div>
      </article>

      <article class="panel">
        <p class="eyebrow">Datos de entrega</p>
        <h2>Información necesaria para finalizar.</h2>

        <form class="contact-form checkout-form">
          <label>
            Nombre completo
            <input type="text" placeholder="Ej. Olga Martínez" />
          </label>

          <label>
            Teléfono o WhatsApp
            <input type="text" placeholder="Ej. 300 123 4567" />
          </label>

          <label>
            Dirección o punto de referencia
            <input type="text" placeholder="Ej. Vereda El Rosal, casa 4" />
          </label>

          <label>
            Observaciones
            <textarea rows="4" placeholder="Necesito ayuda con la configuración inicial"></textarea>
          </label>
        </form>
      </article>
    </div>

    <aside class="checkout-summary panel">
      <p class="eyebrow">Resumen final</p>
      <h2>Total estimado</h2>

      <div class="summary-line">
        <span>Subtotal</span>
        <strong>{formatPrice(subtotal)}</strong>
      </div>

      <div class="summary-line">
        <span>Soporte de entrega</span>
        <strong>{formatPrice(supportFee)}</strong>
      </div>

      <div class="summary-line total-line">
        <span>Total</span>
        <strong>{formatPrice(total)}</strong>
      </div>

      <div class="payment-card">
        <span class="payment-label">Método de pago demo</span>
        <strong>Tarjeta, PSE o pago guiado por asesor</strong>
        <p>Esta sección es frontend únicamente y no procesa pagos reales.</p>
      </div>

      <div class="summary-actions">
        <button class="button primary" type="button">Finalizar compra</button>
        <button class="button secondary" type="button" on:click={() => navigate('/tienda')}>
          Seguir comprando
        </button>
        <button class="button ghost" type="button" on:click={clearCart}>
          Vaciar pedido
        </button>
      </div>
    </aside>
  </section>
{/if}
