    function startCelebration() {
      const celebration = document.getElementById('celebration');
      for(let i = 0; i < 180; i++) {
        setTimeout(() => {
          const c = document.createElement('div');
          c.className = 'confetti';
          c.style.left = Math.random() * 100 + 'vw';
          c.style.backgroundColor = `hsl(${Math.random()*360},100%,50%)`;
          c.style.animationDelay = Math.random() * 0.5 + 's';
          celebration.appendChild(c);
          setTimeout(() => c.remove(), 4000);
        }, i * 30);
      }
    }

    const canvas = document.getElementById('c');
    const ctx = canvas.getContext('2d');
    const giftBtn = document.getElementById('gift-btn');
    const giftBox = document.getElementById('gift-box');
    const closeGift = document.getElementById('close-gift');

    function resizeCanvas() {
      canvas.width = innerWidth;
      canvas.height = innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let drop = { x: 0, y: -200, speed: 0, landed: false, targetY: 0 };
    let isDropped = false;

    function resetDrop() {
      drop.x = canvas.width / 2;
      drop.y = -200;
      drop.speed = 0;
      drop.landed = false;
      drop.targetY = canvas.height - 250;
      isDropped = false;
      canvas.style.cursor = 'default';
      canvas.onclick = null;
      giftBtn.disabled = false;
    }

    function drawDrop() {
      ctx.save();
      ctx.translate(drop.x, drop.y);

      
      ctx.fillStyle = '#1E90FF';
      ctx.beginPath();
      ctx.arc(0, -60, 50, 0, Math.PI);
      ctx.fill();

    
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-30,-50); ctx.lineTo(-18,-15);
      ctx.moveTo(30,-50);  ctx.lineTo(18,-15);
      ctx.stroke();

      
      ctx.fillStyle = '#DC143C';
      ctx.fillRect(-50, -15, 100, 100);
      ctx.fillStyle = '#1E90FF';
      ctx.fillRect(-50, -30, 100, 18);
      ctx.fillStyle = '#000';
      ctx.fillRect(-32, -15, 10, 100);
      ctx.fillRect(-2, -15, 10, 100);
      ctx.fillRect(28, -15, 10, 100);

      ctx.restore();
    }

    function updateDrop() {
      if (isDropped && !drop.landed) {
        drop.speed += 0.35;
        drop.y += drop.speed;
        if (drop.y >= drop.targetY) {
          drop.y = drop.targetY;
          drop.landed = true;
          canvas.style.cursor = 'pointer';
          canvas.onclick = openGift;
        }
      }
    }

    function openGift() {
      giftBox.classList.add('show');
      startCelebration();
      canvas.onclick = null;
      canvas.style.cursor = 'default';
    }


    giftBtn.addEventListener('click', () => {
      if (!isDropped) {
        isDropped = true;
        giftBtn.disabled = true;
        giftBtn.textContent = "🪂 Drop gift";
giftBtn.style.animation = "showBtn 0.6s ease forwards 5.8s";

      }
    });


    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      updateDrop();
      drawDrop();
      requestAnimationFrame(animate);
    }

document.getElementById('close-gift').addEventListener('click', () => {
  giftBox.classList.remove('show');
});

  
    resetDrop();
    animate();
