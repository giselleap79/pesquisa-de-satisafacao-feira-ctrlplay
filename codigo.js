// ===== VARIÁVEIS DE VOTOS =====
var nota1 = 0;
var nota2 = 0;
var nota3 = 0;
var nota4 = 0;
var nota5 = 0;
var pessoas = 0;

// ===== REFERÊNCIAS DE ÁUDIO =====
var bgMusic    = document.getElementById('bg-music');
var sndClick   = document.getElementById('snd-click');
var sndResult  = document.getElementById('snd-resultado');
var sndSair    = document.getElementById('snd-sair');
var musicCtrl  = document.getElementById('music-ctrl');
var musicIcon  = document.getElementById('music-icon');
var musicOn    = false;

// ===== CONFIGURAÇÃO VISUAL =====
var barColors = {
  1: 'linear-gradient(90deg, #ff4d6d, #ff6b6b)',
  2: 'linear-gradient(90deg, #ff9f43, #ffd32a)',
  3: 'linear-gradient(90deg, #ffd32a, #ffe066)',
  4: 'linear-gradient(90deg, #00d2d3, #00f0ff)',
  5: 'linear-gradient(90deg, #1dd1a1, #00f0ff)'
};

var barLabels = {
  1: '😞 Péssimo',
  2: '😕 Ruim',
  3: '😐 Regular',
  4: '🙂 Bom',
  5: '😄 Ótimo'
};

// ===== INICIALIZAÇÃO =====
window.addEventListener('DOMContentLoaded', function () {
  criarParticulas();
  renderizarBarrasIniciais(); // Cria a estrutura das barras
  atualizarTotal();

  // Inicia música ao primeiro clique/toque do usuário
  document.addEventListener('click', iniciarMusica, { once: true });
  document.addEventListener('touchstart', iniciarMusica, { once: true });

  // Controle de música (botão flutuante)
  musicCtrl.addEventListener('click', function (e) {
    e.stopPropagation();
    toggleMusica();
  });
});

// ===== MÚSICA =====
function iniciarMusica() {
  bgMusic.volume = 0.35;
  bgMusic.play().then(function () {
    musicOn = true;
    musicIcon.textContent = '🔊';
  }).catch(function () {
    musicOn = false;
    musicIcon.textContent = '🔇';
  });
}

function toggleMusica() {
  if (musicOn) {
    bgMusic.pause();
    musicOn = false;
    musicIcon.textContent = '🔇';
  } else {
    bgMusic.play();
    musicOn = true;
    musicIcon.textContent = '🔊';
  }
}

// ===== EFEITO SONORO =====
function playClick() {
  sndClick.currentTime = 0;
  sndClick.volume = 0.7;
  sndClick.play().catch(function(){});
}

// ===== REGISTRAR VOTO =====
function votar(nota) {
  playClick();

  if (nota === 1) nota1++;
  else if (nota === 2) nota2++;
  else if (nota === 3) nota3++;
  else if (nota === 4) nota4++;
  else if (nota === 5) nota5++;

  atualizarTotal();
  atualizarResultados(); // Atualiza as barras em tempo real

  // Animação no botão clicado
  var btn = document.querySelector('.note-btn[data-nota="' + nota + '"]');
  if (btn) {
    btn.classList.remove('voted');
    void btn.offsetWidth; 
    btn.classList.add('voted');
  }

  spawnClickParticle(nota);
}

// Funções legadas
function n1() { votar(1); }
function n2() { votar(2); }
function n3() { votar(3); }
function n4() { votar(4); }
function n5() { votar(5); }

// ===== ATUALIZAR TOTAL =====
function atualizarTotal() {
  pessoas = nota1 + nota2 + nota3 + nota4 + nota5;
  document.getElementById('pessoas').textContent = pessoas;
}

// ===== RENDERIZAÇÃO INICIAL DAS BARRAS =====
function renderizarBarrasIniciais() {
  var barsEl = document.getElementById('bars');
  barsEl.innerHTML = '';

  for (var i = 1; i <= 5; i++) {
    var row = document.createElement('div');
    row.className = 'bar-row';
    row.id = 'bar-row-' + i;

    var label = document.createElement('div');
    label.className = 'bar-label';
    label.textContent = barLabels[i];

    var track = document.createElement('div');
    track.className = 'bar-track';

    var fill = document.createElement('div');
    fill.className = 'bar-fill';
    fill.id = 'fill-' + i;
    fill.style.width = '0%';
    fill.style.background = barColors[i];

    track.appendChild(fill);

    var count = document.createElement('div');
    count.className = 'bar-count';
    count.id = 'count-' + i;
    count.textContent = '0 (0%)';

    row.appendChild(label);
    row.appendChild(track);
    row.appendChild(count);
    barsEl.appendChild(row);
  }
}

// ===== ATUALIZAR RESULTADOS (TEMPO REAL) =====
function atualizarResultados() {
  var votos = [nota1, nota2, nota3, nota4, nota5];
  var total = pessoas || 1;

  votos.forEach(function (v, i) {
    var nota = i + 1;
    var pct = Math.round((v / total) * 100);
    
    var fill = document.getElementById('fill-' + nota);
    var countText = document.getElementById('count-' + nota);
    
    if (fill) fill.style.width = pct + '%';
    if (countText) countText.textContent = v + ' (' + pct + '%)';
  });
}

// ===== SAIR =====
function sair() {
  sndSair.currentTime = 0;
  sndSair.volume = 0.8;
  sndSair.play().catch(function(){});

  setTimeout(function () {
    if (confirm('Deseja encerrar a pesquisa?')) {
      window.close();
    }
  }, 300);
}

// ===== PARTÍCULAS FLUTUANTES =====
function criarParticulas() {
  var container = document.getElementById('particles');
  var colors = ['#00f0ff', '#ff00c8', '#a855f7', '#1dd1a1', '#ffd32a'];

  for (var i = 0; i < 28; i++) {
    var p = document.createElement('div');
    p.className = 'particle';
    var size = Math.random() * 4 + 2;
    p.style.cssText = [
      'width:' + size + 'px',
      'height:' + size + 'px',
      'left:' + Math.random() * 100 + '%',
      'top:' + (80 + Math.random() * 30) + 'vh',
      'background:' + colors[Math.floor(Math.random() * colors.length)],
      'box-shadow: 0 0 6px ' + colors[Math.floor(Math.random() * colors.length)],
      'animation-duration:' + (6 + Math.random() * 10) + 's',
      'animation-delay:' + (Math.random() * 8) + 's'
    ].join(';');
    container.appendChild(p);
  }
}

// ===== PARTÍCULA AO CLICAR EM NOTA =====
function spawnClickParticle(nota) {
  var btn = document.querySelector('.note-btn[data-nota="' + nota + '"]');
  if (!btn) return;

  var rect = btn.getBoundingClientRect();
  var colors = { 1: '#ff4d6d', 2: '#ff9f43', 3: '#ffd32a', 4: '#00d2d3', 5: '#1dd1a1' };
  var color = colors[nota];

  for (var i = 0; i < 6; i++) {
    var spark = document.createElement('div');
    spark.style.cssText = [
      'position:fixed',
      'width:6px',
      'height:6px',
      'border-radius:50%',
      'background:' + color,
      'box-shadow: 0 0 8px ' + color,
      'left:' + (rect.left + rect.width / 2) + 'px',
      'top:' + (rect.top + rect.height / 2) + 'px',
      'pointer-events:none',
      'z-index:9999',
      'transition: transform 0.5s ease, opacity 0.5s ease',
      'opacity:1'
    ].join(';');
    document.body.appendChild(spark);

    var angle = (i / 6) * Math.PI * 2;
    var dist = 40 + Math.random() * 30;
    var dx = Math.cos(angle) * dist;
    var dy = Math.sin(angle) * dist;

    setTimeout(function (s, x, y) {
      s.style.transform = 'translate(' + x + 'px, ' + y + 'px) scale(0)';
      s.style.opacity = '0';
    }, 10, spark, dx, dy);

    setTimeout(function (s) {
      if (s.parentNode) s.parentNode.removeChild(s);
    }, 600, spark);
  }
}
