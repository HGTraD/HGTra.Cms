export default function Background() {
  return (
    <>
      {/* Gradient */}
      <div className="fixed inset-0 -z-50 background-gradient" />

      {/* Chấm trắng */}
      <div className="fixed inset-0 -z-40 background-dots" />

      {/* Glow */}
      <div className="fixed inset-0 -z-30 background-glow" />

      {/* Mây */}
      <div className="fixed inset-0 -z-20 overflow-hidden">
        <div className="background-cloud cloud1" />
        <div className="background-cloud cloud2" />
        <div className="background-cloud cloud3" />
      </div>

      {/* Cánh hoa */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <span className="petal p1">🌸</span>
        <span className="petal p2">🌸</span>
        <span className="petal p3">🌸</span>
        <span className="petal p4">🌸</span>
        <span className="petal p5">🌸</span>
        <span className="petal p6">🌸</span>
      </div>
    </>
  );
}/* =========================
   Gradient
========================= */

.background-gradient{
    background:linear-gradient(
        180deg,
        #9fdfff 0%,
        #c7f0ff 38%,
        #eefbff 70%,
        #ffeaf5 100%
    );
}

/* =========================
   Dots
========================= */

.background-dots{

    background-image:
        radial-gradient(rgba(255,255,255,.9) 1.8px,transparent 2px),
        radial-gradient(rgba(255,255,255,.75) 3px,transparent 3.5px);

    background-size:
        34px 34px,
        120px 120px;

    opacity:.65;

    animation:dotsFloat 18s ease-in-out infinite;
}

/* =========================
   Glow
========================= */

.background-glow{

    background:
        radial-gradient(circle at 18% 22%,rgba(255,185,220,.28),transparent 260px),
        radial-gradient(circle at 82% 15%,rgba(180,225,255,.24),transparent 320px),
        radial-gradient(circle at 68% 82%,rgba(255,255,255,.18),transparent 360px);

    animation:glowMove 24s ease-in-out infinite alternate;
}

/* =========================
   Clouds
========================= */

.background-cloud{

    position:absolute;

    width:320px;
    height:110px;

    border-radius:999px;

    background:rgba(255,255,255,.28);

    filter:blur(20px);

    animation:cloudMove linear infinite;
}

.cloud1{

    top:8%;
    left:-380px;

    animation-duration:70s;
}

.cloud2{

    top:28%;
    left:-450px;

    width:260px;
    height:90px;

    animation-duration:95s;
}

.cloud3{

    top:62%;
    left:-420px;

    width:360px;
    height:120px;

    animation-duration:120s;
}

/* =========================
   Sakura
========================= */

.petal{

    position:absolute;

    top:-60px;

    font-size:24px;

    opacity:.72;

    animation:
        petalFall linear infinite,
        petalSpin 6s ease-in-out infinite;

    user-select:none;
}

.p1{
    left:8%;
    animation-duration:18s,5s;
}

.p2{
    left:24%;
    animation-duration:22s,6s;
    animation-delay:3s;
}

.p3{
    left:40%;
    animation-duration:17s,4s;
    animation-delay:7s;
}

.p4{
    left:60%;
    animation-duration:20s,5s;
    animation-delay:10s;
}

.p5{
    left:78%;
    animation-duration:24s,7s;
    animation-delay:5s;
}

.p6{
    left:90%;
    animation-duration:19s,6s;
    animation-delay:12s;
}

/* =========================
   Animations
========================= */

@keyframes cloudMove{

    from{
        transform:translateX(0);
    }

    to{
        transform:translateX(calc(100vw + 500px));
    }

}

@keyframes dotsFloat{

    0%,100%{
        transform:translateY(0);
    }

    50%{
        transform:translateY(-8px);
    }

}

@keyframes glowMove{

    from{
        transform:translateX(-12px) translateY(0);
    }

    to{
        transform:translateX(12px) translateY(8px);
    }

}

@keyframes petalFall{

    from{
        transform:translateY(-80px);
    }

    to{
        transform:translateY(calc(100vh + 120px));
    }

}

@keyframes petalSpin{

    0%{
        rotate:0deg;
        translate:0 0;
    }

    25%{
        translate:12px 0;
    }

    50%{
        rotate:180deg;
        translate:-12px 0;
    }

    75%{
        translate:10px 0;
    }

    100%{
        rotate:360deg;
        translate:0 0;
    }

}

@media (max-width:768px){

    .petal{
        font-size:18px;
    }

    .cloud3{
        display:none;
    }

}