<script>
  export let contactChannels = [];
  export let navigate;
</script>

<section class="page-hero contact-hero panel">
  <div class="section-heading">
    <p class="eyebrow">Contacto</p>
    <h1>La asistencia humana sigue visible antes y después de comprar.</h1>
  </div>

  <p class="lead">
    Esta vista queda enfocada en soporte y asesoría para evitar duplicar el catálogo de la tienda.
  </p>
</section>

<section class="page-section two-column">
  <article class="panel">
    <p class="eyebrow">Canales disponibles</p>
    <h2>Opciones directas de contacto para acompañar el proceso.</h2>
    <div class="card-grid one">
      {#each contactChannels as channel}
        <div class="channel-card">
          <strong>{channel.name}</strong>
          <p>{channel.detail}</p>
          <button class="button ghost" type="button">{channel.action}</button>
        </div>
      {/each}
    </div>
  </article>

  <article class="panel form-panel">
    <p class="eyebrow">Formulario demo</p>
    <h2>Cuéntanos qué necesita la persona usuaria.</h2>

    <form class="contact-form">
      <label>
        Nombre
        <input type="text" placeholder="Ej. Olga Martínez" />
      </label>

      <label>
        Necesidad principal
        <select>
          <option>Comprar dispositivo accesible</option>
          <option>Usar WhatsApp</option>
          <option>Pedir citas médicas</option>
          <option>Recibir soporte después de comprar</option>
        </select>
      </label>

      <label>
        Mensaje
        <textarea rows="5" placeholder="Describe la necesidad o dificultad principal"></textarea>
      </label>

      <div class="form-actions">
        <button class="button primary" type="button">Enviar solicitud</button>
        <button class="button secondary" type="button" on:click={() => navigate('/tienda')}>
          Ir a la tienda
        </button>
      </div>
    </form>
  </article>
</section>
