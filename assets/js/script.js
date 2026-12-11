/* ==========================================================================
   Cacau em Flor — Vitrine | assets/js/script.js
   --------------------------------------------------------------------------
   JavaScript da vitrine. Atenção: nenhum script aqui é necessário para o
   conteúdo aparecer — todo o texto, preços e fotos já estão no index.html.
   Este arquivo só cuida de duas interações:
     1. O SLIDE do topo: passa sozinho a cada 4,5 segundos, com setas
        (anterior/próximo), bolinhas para escolher a foto e suporte a
        arrastar com o dedo no celular. Pausa quando o mouse passa por cima
        ou quando o teclado foca no slide, e respeita quem prefere menos
        movimento na tela (prefers-reduced-motion).
     2. O FILTRO DO CARDÁPIO: os botões "Todas / Sobremesas / Bolos /
        Docinhos" mostram ou escondem as categorias do cardápio.
   Não há nenhuma requisição a servidor: a página funciona até sem internet.
   ========================================================================== */
// Nenhum script aqui é necessário para o conteúdo aparecer: todo o
      // texto, preços e fotos já estão no HTML acima. Estes scripts só
      // cuidam do slide e do filtro do cardápio. As fontes da marca são
      // arquivos próprios da página (ver @font-face no <style>) — a página
      // não pede NADA a nenhum servidor externo.

      // ----- Slide: passa sozinho a cada 4,5s, com setas e bolinhas bem pequenas -----
      (function(){
        var itens = Array.prototype.slice.call(document.querySelectorAll('.slide-item'));
        var dotsBox = document.getElementById('dots');
        var atual = 0, timer = null;
        var reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var dots = itens.map(function(_, i){
          var b = document.createElement('button');
          b.setAttribute('aria-label', 'Ir para a foto ' + (i + 1));
          b.innerHTML = '<i></i>';
          b.addEventListener('click', function(){ ir(i); reiniciar(); });
          dotsBox.appendChild(b);
          return b;
        });
        function ir(i){
          itens[atual].classList.remove('ativo');
          dots[atual].classList.remove('ativo');
          atual = (i + itens.length) % itens.length;
          itens[atual].classList.add('ativo');
          dots[atual].classList.add('ativo');
        }
        function reiniciar(){
          if (timer) clearInterval(timer);
          if (!reduz) timer = setInterval(function(){ ir(atual + 1); }, 4500);
        }
        document.getElementById('btnAnt').addEventListener('click', function(){ ir(atual - 1); reiniciar(); });
        document.getElementById('btnProx').addEventListener('click', function(){ ir(atual + 1); reiniciar(); });
        var slide = document.getElementById('slide');
        slide.addEventListener('mouseenter', function(){ if (timer) clearInterval(timer); });
        slide.addEventListener('mouseleave', reiniciar);
        slide.addEventListener('focusin', function(){ if (timer) clearInterval(timer); });
        slide.addEventListener('focusout', reiniciar);
        // Toque: arrastar para o lado troca a foto
        var x0 = null;
        slide.addEventListener('touchstart', function(e){ x0 = e.touches[0].clientX; }, {passive:true});
        slide.addEventListener('touchend', function(e){
          if (x0 === null) return;
          var dx = e.changedTouches[0].clientX - x0;
          if (Math.abs(dx) > 40) { ir(atual + (dx < 0 ? 1 : -1)); reiniciar(); }
          x0 = null;
        }, {passive:true});
        dots[0].classList.add('ativo');
        reiniciar();
      })();

      // ----- Filtro do cardápio por categoria -----
      (function(){
        var botoes = document.querySelectorAll('.filtros button');
        var cats = document.querySelectorAll('.cat');
        botoes.forEach(function(btn){
          btn.addEventListener('click', function(){
            botoes.forEach(function(b){ b.classList.remove('ativo'); });
            btn.classList.add('ativo');
            var f = btn.getAttribute('data-filtro');
            cats.forEach(function(c){
              c.classList.toggle('oculto', f !== 'todas' && c.getAttribute('data-cat') !== f);
            });
          });
        });
      })();
