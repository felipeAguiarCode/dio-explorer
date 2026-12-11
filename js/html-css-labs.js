/* Laboratórios dos artigos web, inicializados pelo mesmo registro dos outros simuladores. */
BLOG_SIMS['html-form-data'] = function(root) {
  const form = root.querySelector('form');
  const email = form.querySelector('input[type=email]');
  const includeName = root.querySelector('[data-include-name]');
  const disabled = root.querySelector('[data-disable-email]');
  const output = root.querySelector('output');
  function update() {
    if (includeName.checked) email.name = 'email';
    else email.removeAttribute('name');
    email.disabled = disabled.checked;
    output.textContent = 'Confira a ficha para ver os pares de nome e valor.';
  }
  root.addEventListener('input', update);
  form.addEventListener('invalid', () => {
    output.textContent = email.validity.valueMissing
      ? 'O e-mail é obrigatório. Preencha o campo ou teste o modo desabilitado.'
      : 'Confira o formato do endereço antes de coletar a ficha.';
  }, true);
  form.addEventListener('submit', event => {
    event.preventDefault();
    const lines = Array.from(new FormData(form), ([key, value]) => key + ' = ' + value);
    output.textContent = lines.length ? lines.join('\n') : 'Ficha vazia. Nenhum campo habilitado com nome e valor foi incluído.';
  });
  update();
};

BLOG_SIMS['css-margins'] = function(root) {
  const layout = root.querySelector('[name=layout]');
  const after = root.querySelector('[name=after]'), before = root.querySelector('[name=before]');
  const notices = root.querySelector('.web-notices');
  const [first, second] = notices.children;
  const output = root.querySelector('output');
  function measure() {
    if (!notices.clientWidth) return;
    const distance = Math.round(second.getBoundingClientRect().top - first.getBoundingClientRect().bottom);
    const rule = layout.value === 'gap' ? 'Margens: 0 px. Gap: 12 px.'
      : 'Margem inferior: ' + after.value + ' px. Margem superior: ' + before.value + ' px.';
    output.textContent = rule + '\nDistância medida entre as bordas: ' + distance + ' px.';
  }
  function update() {
    const gap = layout.value === 'gap';
    notices.style.display = layout.value === 'block' ? 'block' : 'flex';
    notices.style.gap = gap ? '12px' : '0';
    first.style.marginBottom = gap ? '0' : after.value + 'px';
    second.style.marginTop = gap ? '0' : before.value + 'px';
    after.disabled = before.disabled = gap;
    measure();
  }
  root.addEventListener('input', update);
  new ResizeObserver(measure).observe(notices);
  update();
};

BLOG_SIMS['css-cascade'] = function(root) {
  const preview = root.querySelector('[data-cascade-preview]').attachShadow({mode:'open'});
  preview.innerHTML = '<style></style><div class="aviso aberto">Inscrições abertas</div>';
  const rules = preview.querySelector('style'), ticket = preview.querySelector('div');
  const selector = root.querySelector('select'), active = root.querySelector('[name=active]');
  const output = root.querySelector('output');
  function update() {
    const declarations = selector.value + ' { border-color: teal; }\n.aviso { border-color: tomato; }';
    rules.textContent = '.aviso { padding:12px; border:4px solid; border-radius:6px; }\n' + declarations;
    ticket.classList.toggle('aberto', active.checked);
    const reason = !ticket.matches(selector.value) ? 'A primeira regra exige a classe aberto, ausente no cartão.'
      : selector.value === '.aviso' ? 'Os seletores empatam. A segunda regra vem por último.'
      : 'As duas regras correspondem. A primeira tem maior especificidade.';
    output.textContent = declarations + '\n\n' + reason + '\nCor calculada: ' + getComputedStyle(ticket).borderTopColor + '.';
  }
  root.addEventListener('input', update);
  update();
};

BLOG_SIMS['web-selectors'] = function(root) {
  const preview = root.querySelector('[data-selector-preview]').attachShadow({mode:'open'});
  preview.innerHTML = '<style>article,section{border:1px solid var(--line-strong);border-radius:6px;padding:12px}section{margin-top:10px}h2,p{margin:0;padding:4px;font:inherit}h2{font-weight:700}section p{margin-top:4px}[data-hit]{outline:2px dashed var(--accent);outline-offset:-2px}</style>'
    + '<div><article class="card"><h2>Mapa do bairro</h2><section><h2>Detalhes</h2><p>Três percursos a pé.</p></section></article></div>';
  const fixture = preview.querySelector('div'), input = root.querySelector('input');
  const output = root.querySelector('output');
  function update() {
    fixture.querySelectorAll('[data-hit]').forEach(node => node.removeAttribute('data-hit'));
    if (!input.value.trim()) { output.textContent = 'Digite um seletor para consultar o cartão.'; return; }
    let matches;
    try { matches = Array.from(fixture.querySelectorAll(input.value)); }
    catch { output.textContent = 'Seletor inválido. Confira os combinadores, colchetes e parênteses.'; return; }
    matches.forEach(node => node.setAttribute('data-hit',''));
    output.textContent = !matches.length ? 'Seletor válido. Nenhum elemento encontrado.'
      : matches.length + (matches.length === 1 ? ' elemento encontrado' : ' elementos encontrados') + ': '
        + matches.map(node => '<' + node.localName + '> ' + (node.firstElementChild || node).textContent).join(' · ');
  }
  input.addEventListener('input', update);
  root.querySelectorAll('[data-selector]').forEach(button => button.addEventListener('click', () => {
    input.value = button.dataset.selector;
    update();
  }));
  update();
};

BLOG_SIMS['web-grid'] = function(root) {
  const gallery = root.querySelector('.web-gallery');
  const width = root.querySelector('[name=width]'), minimum = root.querySelector('[name=minimum]');
  const output = root.querySelector('output');
  function measure() {
    if (!gallery.clientWidth) return;
    const firstTop = gallery.firstElementChild.offsetTop;
    const columns = Array.from(gallery.children).filter(card => card.offsetTop === firstTop).length;
    output.textContent = 'Largura desejada: ' + width.value + ' px. Medida: ' + gallery.clientWidth + ' px.'
      + '\nMínimo por cartão: ' + minimum.value + ' px. Intervalo: 12 px.'
      + '\n' + columns + (columns === 1 ? ' coluna ocupada.' : ' colunas ocupadas.');
  }
  function update() {
    gallery.style.width = width.value + 'px';
    gallery.style.setProperty('--card-min',minimum.value + 'px');
    measure();
  }
  root.addEventListener('input', update);
  new ResizeObserver(measure).observe(gallery);
  update();
};
