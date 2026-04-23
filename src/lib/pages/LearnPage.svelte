<script>
  export let tutorials = [];
  export let faqItems = [];
  export let navigate;
</script>

<section class="page-hero learn-hero panel">
  <div class="section-heading">
    <p class="eyebrow">Aprende</p>
    <h1>Aprender a usar la tecnología sigue siendo parte del producto.</h1>
  </div>

  <p class="lead">
    Aquí el mockup concentra tutoriales y preguntas frecuentes para no repetir mensajes comerciales
    de la tienda.
  </p>
</section>

<section class="page-section">
  <div class="section-heading split-head">
    <div>
      <p class="eyebrow">Tutoriales</p>
      <h2>Contenido corto y orientado a tareas concretas.</h2>
    </div>

    <button class="button tertiary" type="button" on:click={() => navigate('/tienda')}>
      Ver productos relacionados
    </button>
  </div>

  <div class="card-grid three">
    {#each tutorials as tutorial}
      <article class="tutorial-card panel">
        <p class="badge">{tutorial.meta}</p>
        <h3>{tutorial.title}</h3>
        <p>{tutorial.text}</p>
      </article>
    {/each}
  </div>
</section>

<section class="page-section two-column">
  <article class="panel support-card">
    <p class="eyebrow">Acompañamiento</p>
    <h2>La promesa no termina cuando el producto llega.</h2>
    <p class="lead small">
      El sitio separa con claridad el área de compra y el área de aprendizaje para que ambas sean
      fáciles de entender.
    </p>
    <button class="button primary" type="button" on:click={() => navigate('/contacto')}>
      Solicitar apoyo
    </button>
  </article>

  <article class="panel">
    <p class="eyebrow">Preguntas frecuentes</p>
    <h2>Mensajes breves para construir confianza.</h2>
    <div class="faq-list">
      {#each faqItems as item}
        <details>
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      {/each}
    </div>
  </article>
</section>
