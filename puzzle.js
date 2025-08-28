
document.addEventListener("DOMContentLoaded", function () {
  const codeEl = document.getElementById("code");
  const container = document.getElementById("code-container");
  let codeText = codeEl.textContent;

  function checkEmpty() {
    if (codeText.length === 0) {
      container.style.display = "none";
      document.getElementById("invite").style.display = "block";
      startConfetti();
    }
  }

  document.addEventListener("keydown", function(e) {
    if (e.key === "Backspace") {
      e.preventDefault();
      codeText = codeText.slice(0,-1);
      codeEl.textContent = codeText;
      checkEmpty();
    }
  });

  container.addEventListener("click", function() {
    if (codeText.length > 0) {
      codeText = codeText.slice(0,-1);
      codeEl.textContent = codeText;
      checkEmpty();
    }
  });

  function startConfetti() {
    const canvas = document.getElementById("confetti-canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const confettiCount = 100;
    const confettis = [];
    for(let i=0;i<confettiCount;i++){
      confettis.push({x:Math.random()*canvas.width, y:Math.random()*canvas.height, r:Math.random()*6+4, dx:Math.random()*2-1, dy:Math.random()*3+2, color:'hsl('+Math.random()*360+',100%,50%)'});
    }
    function render(){
      ctx.clearRect(0,0,canvas.width,canvas.height);
      confettis.forEach(c=>{ctx.fillStyle=c.color; ctx.beginPath(); ctx.arc(c.x,c.y,c.r,0,Math.PI*2); ctx.fill(); c.x+=c.dx; c.y+=c.dy; if(c.y>canvas.height){c.y=0;c.x=Math.random()*canvas.width;} });
      requestAnimationFrame(render);
    }
    render();
  }
});
