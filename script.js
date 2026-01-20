/* ================= PRELOADER ================= */
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");

  if (preloader) {
    preloader.style.opacity = "0";

    setTimeout(() => {
      preloader.remove();
      document.body.style.overflowY = "auto";
      document.documentElement.style.overflowY = "auto";
    }, 900);
  }
});

/* ================= PROGRESS BAR ================= */
const progressFill = document.querySelector(".progress-fill");
let progress = 0;

if (progressFill) {
  const interval = setInterval(() => {
    progress += Math.random() * 8;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
    }
    progressFill.style.width = progress + "%";
  }, 180);
}

/* ================= PARTÍCULAS (SAFE) ================= */
const canvas = document.getElementById("particles");

if (canvas) {
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  const total = 40;

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.vx = Math.random() * 0.3 - 0.15;
      this.vy = Math.random() * 0.3 - 0.15;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
      if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
    }
    draw() {
      ctx.fillStyle = "rgba(168,85,247,.4)";
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  for (let i = 0; i < total; i++) particles.push(new Particle());

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }
  animate();

  window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}
function gerarNumeroAleatorio() {
    return Math.floor(Math.random() * 100) + 10;
}

const dados = [
    gerarNumeroAleatorio(),
    gerarNumeroAleatorio(),
    gerarNumeroAleatorio(),
    gerarNumeroAleatorio(),
    gerarNumeroAleatorio()
];

const ctx = document.getElementById('meuGrafico').getContext('2d');

new Chart(ctx, {
    type: 'bar',
    data: {
        labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai'],
        datasets: [{
            label: 'Crescimento (%)',
            data: dados,
            backgroundColor: [
                '#00ffcc',
                '#00ccff',
                '#0066ff',
                '#6600ff',
                '#cc00ff'
            ],
            borderRadius: 8
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                labels: {
                    color: '#fff'
                }
            }
        },
        scales: {
            x: {
                ticks: { color: '#fff' }
            },
            y: {
                ticks: { color: '#fff' }
            }
        }
    }
});
