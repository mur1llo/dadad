

const secoes = document.querySelectorAll('main section');

const observador = new IntersectionObserver((entradas) => {

    entradas.forEach((entrada) => {

        if (entrada.isIntersecting) {

            entrada.target.classList.add('visivel');

            observador.unobserve(entrada.target);

        }

    });

}, {
    threshold: 0.12
});

secoes.forEach((secao) => {

    secao.classList.add('animar');

    observador.observe(secao);

});



const linksMenu = document.querySelectorAll('.menu a');

window.addEventListener('scroll', () => {

    let secaoAtual = '';

    secoes.forEach((secao) => {

        const topo = secao.offsetTop;
        const altura = secao.offsetHeight;

        if (window.scrollY >= topo - 200) {

            secaoAtual = secao.getAttribute('id');

        }

    });

    linksMenu.forEach((link) => {

        link.classList.remove('ativo');

        if (link.getAttribute('href') === '#' + secaoAtual) {

            link.classList.add('ativo');

        }

    });

});



const botaoTopo = document.createElement('button');

botaoTopo.innerText = '↑';

botaoTopo.id = 'voltar-topo';

botaoTopo.title = 'Voltar ao topo';

document.body.appendChild(botaoTopo);

window.addEventListener('scroll', () => {

    if (window.scrollY > 400) {

        botaoTopo.classList.add('mostrar');

    } else {

        botaoTopo.classList.remove('mostrar');

    }

});

botaoTopo.addEventListener('click', () => {

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

});

// Animação dos números do canal ao entrarem na tela.
const contadores = document.querySelectorAll('.contador');
const observadorContadores = new IntersectionObserver((entradas, observador) => {
    entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        const elemento = entrada.target;
        const destino = Number(elemento.dataset.target);
        const inicio = performance.now();
        const duracao = 1400;
        function atualizar(agora) {
            const progresso = Math.min((agora - inicio) / duracao, 1);
            const valor = Math.floor(destino * (1 - Math.pow(1 - progresso, 3)));
            if (elemento.dataset.format === 'mil') {
                elemento.textContent = (valor / 1000).toFixed(1).replace('.', ',') + ' mil';
            } else {
                elemento.textContent = valor.toLocaleString('pt-BR');
            }
            if (progresso < 1) requestAnimationFrame(atualizar);
        }
        requestAnimationFrame(atualizar);
        observador.unobserve(elemento);
    });
}, { threshold: 0.5 });
contadores.forEach((contador) => observadorContadores.observe(contador));

// Galeria com ampliação das imagens.
const lightbox = document.querySelector('#lightbox');
if (lightbox) {
    const imagemAmpliada = lightbox.querySelector('img');
    const legenda = lightbox.querySelector('p');
    document.querySelectorAll('.foto-lfs').forEach((botao) => {
        botao.addEventListener('click', () => {
            const imagem = botao.querySelector('img');
            imagemAmpliada.src = imagem.src;
            imagemAmpliada.alt = imagem.alt;
            legenda.textContent = botao.querySelector('span').textContent;
            lightbox.classList.add('aberto');
            lightbox.setAttribute('aria-hidden', 'false');
        });
    });
    function fecharLightbox() {
        lightbox.classList.remove('aberto');
        lightbox.setAttribute('aria-hidden', 'true');
    }
    lightbox.querySelector('.lightbox-fechar').addEventListener('click', fecharLightbox);
    lightbox.addEventListener('click', (evento) => {
        if (evento.target === lightbox) fecharLightbox();
    });
    document.addEventListener('keydown', (evento) => {
        if (evento.key === 'Escape') fecharLightbox();
    });
}


// Menu mobile: abrir/fechar e recolher após selecionar uma seção.
const botaoMenu = document.querySelector('.menu-toggle');
const menuPrincipal = document.querySelector('#menu-principal');

if (botaoMenu && menuPrincipal) {
    botaoMenu.addEventListener('click', () => {
        const aberto = menuPrincipal.classList.toggle('aberto');
        botaoMenu.setAttribute('aria-expanded', String(aberto));
        botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
        botaoMenu.textContent = aberto ? '×' : '☰';
    });

    menuPrincipal.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            menuPrincipal.classList.remove('aberto');
            botaoMenu.setAttribute('aria-expanded', 'false');
            botaoMenu.setAttribute('aria-label', 'Abrir menu');
            botaoMenu.textContent = '☰';
        });
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 700) {
            menuPrincipal.classList.remove('aberto');
            botaoMenu.setAttribute('aria-expanded', 'false');
            botaoMenu.setAttribute('aria-label', 'Abrir menu');
            botaoMenu.textContent = '☰';
        }
    });
}
