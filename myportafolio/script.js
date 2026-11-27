const usuario = 'uribdaniela12-create';
const normalizar = texto => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
async function conectarProyectos() {
  try {
    const repos = [];
    for (let pagina = 1; ; pagina++) {
      const respuesta = await fetch(`https://api.github.com/users/${usuario}/repos?per_page=100&page=${pagina}`);
      if (!respuesta.ok) return;
      const lote = await respuesta.json();
      repos.push(...lote);
      if (lote.length < 100) break;
    }
    for (const [id, nombre] of [['rueda', 'ruedalibre'], ['cafe', 'cafeorigen']]) {
      const candidatos = repos.filter(repo => !repo.fork && normalizar(repo.name).includes(nombre));
      const repo = candidatos.find(repo => normalizar(repo.name) === nombre) || (candidatos.length === 1 ? candidatos[0] : null);
      if (repo) {
        const enlace = document.getElementById(id);
        enlace.href = repo.html_url;
        enlace.textContent = 'Ver repositorio ↗';
      }
    }
  } catch (error) {
    // Se conservan los enlaces de búsqueda si GitHub no responde.
  }
}
conectarProyectos();
