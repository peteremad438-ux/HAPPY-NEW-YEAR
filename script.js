(function () {
  var reduce =
    window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  // snow (CSS-driven, cheap)
  var snowN = reduce ? 0 : window.innerWidth < 700 ? 16 : 26;
  var snowFrag = document.createDocumentFragment();
  for (var i = 0; i < snowN; i++) {
    var f = document.createElement("div");
    var s = 3 + Math.random() * 5;
    f.className = "flake";
    f.style.cssText =
      "width:" + s + "px;height:" + s + "px;left:" + Math.random() * 100 +
      "vw;--dx:" + (Math.random() * 80 - 40) + "px;animation-duration:" +
      (7 + Math.random() * 7) + "s;animation-delay:-" + Math.random() * 10 + "s";
    snowFrag.appendChild(f);
  }
  document.body.appendChild(snowFrag);

  gsap.set("#armR", { svgOrigin: "205 206", rotation: 45 });
  gsap.set("#bag", { svgOrigin: "69 195" });
  gsap.set("#ho", { svgOrigin: "64 74" });
  gsap.set("#gift", { transformOrigin: "50% 50%" });
  gsap.set("#msg", { opacity: 0 });
  gsap.set("#body", { svgOrigin: "150 396" });

  function toss(c) {
    return gsap
      .timeline()
      .set("#giftBox", { fill: c })
      .set("#gift", { opacity: 1, x: 0, y: 0, rotation: 0 })
      .to("#bag", { rotation: -9, duration: 0.1, yoyo: true, repeat: 1 })
      .to(
        "#gift",
        {
          y: -190,
          x: 55,
          rotation: 300,
          duration: 0.55,
          ease: "power2.out",
        },
        "<.05",
      )
      .to("#gift", {
        y: -10,
        x: 10,
        rotation: 600,
        duration: 0.5,
        ease: "power2.in",
      })
      .to("#gift", { opacity: 0, duration: 0.05 });
  }

  function dance() {
    return gsap
      .timeline({ repeat: 2 })
      .to("#body", {
        scaleY: 0.9,
        scaleX: 1.06,
        duration: 0.15,
        ease: "power1.in",
      })
      .to("#body", {
        y: -60,
        scaleY: 1.08,
        scaleX: 0.95,
        rotation: -8,
        duration: 0.3,
        ease: "power2.out",
      })
      .to("#bag", { rotation: 12, duration: 0.3, ease: "sine.inOut" }, "<")
      .to("#body", {
        y: 0,
        scaleY: 0.88,
        scaleX: 1.08,
        rotation: 0,
        duration: 0.25,
        ease: "power2.in",
      })
      .to("#bag", { rotation: 0, duration: 0.25 }, "<")
      .to("#body", {
        scaleY: 1,
        scaleX: 1,
        duration: 0.3,
        ease: "elastic.out(1,.4)",
      });
  }

  function show() {
    var tl = gsap.timeline();
    tl.set("#santa", { opacity: 1, x: -(window.innerWidth + 320) })
      .to("#santa", { x: 0, duration: 2.4, ease: "power1.out" })
      .to(
        "#body",
        {
          y: -14,
          duration: 0.2,
          yoyo: true,
          repeat: 11,
          ease: "sine.inOut",
        },
        0,
      )
      .to("#eyes", { x: -7, duration: 0.25 })
      .to("#body", { rotation: -4, duration: 0.3 }, "<")
      .to("#eyes", { x: 7, duration: 0.35 }, "+=0.3")
      .to("#body", { rotation: 4, duration: 0.4 }, "<")
      .to("#eyes", { x: 0, duration: 0.25 }, "+=0.3")
      .to("#body", { rotation: 0, duration: 0.3 }, "<")
      .to("#armR", { rotation: -6, duration: 0.45, ease: "back.out(2)" })
      .fromTo(
        "#ho",
        { opacity: 0, scale: 0 },
        { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(3)" },
        "<",
      )
      .to("#armR", {
        rotation: -26,
        duration: 0.22,
        yoyo: true,
        repeat: 7,
        ease: "sine.inOut",
      })
      .to(
        "#body",
        {
          rotation: 3,
          duration: 0.44,
          yoyo: true,
          repeat: 3,
          ease: "sine.inOut",
        },
        "<",
      )
      .to("#armR", { rotation: 45, duration: 0.4 })
      .to("#ho", { opacity: 0, scale: 0, duration: 0.25 }, "<")
      .add(toss("#e63946"))
      .add(toss("#ffc83d"), "-=0.1")
      .add(dance())
      .call(giftReveal);
    if (reduce) {
      tl.progress(1);
    }
  }

  // الهدية بتطلع من شنطة بابا نويل وتتفتح والرسالة تطلع منها
  function giftReveal() {
    var msg = document.getElementById("msg"),
      pop = document.getElementById("pop"),
      bag = document.getElementById("bag").getBoundingClientRect(),
      m = msg.getBoundingClientRect(),
      sx = bag.left + bag.width / 2,
      sy = bag.top + bag.height * 0.15,
      ex = m.left + m.width / 2,
      ey = m.top + m.height / 2,
      showNext = function () {
        gsap.set("#next", { visibility: "visible" });
        gsap.fromTo(
          "#next",
          { opacity: 0, scale: 0.6 },
          { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(2)" },
        );
      };
    if (reduce) {
      gsap.set(msg, { opacity: 1, scale: 1 });
      showNext();
      return;
    }
    gsap.set(pop, { x: sx, y: sy, xPercent: -50, yPercent: -50, scale: 0, opacity: 1, rotation: 0 });
    var t = gsap.timeline();
    t.to("#bag", { rotation: -10, duration: 0.1, yoyo: true, repeat: 3 })
      .to(pop, { scale: 1, y: sy - 70, duration: 0.45, ease: "back.out(2)" }, "<")
      .to(pop, { x: ex, y: ey, rotation: 360, scale: 1.3, duration: 0.8, ease: "power2.inOut" })
      .to(pop, { scale: 0.9, duration: 0.12, yoyo: true, repeat: 1 })
      .add(function () {
        // انفجار الهدية
        for (var i = 0; i < 8; i++) {
          var sp = document.createElement("div"),
            ang = (Math.PI * 2 * i) / 8;
          sp.className = "spark";
          sp.textContent = i % 2 ? "✨" : "❄";
          document.body.appendChild(sp);
          gsap.set(sp, { x: ex, y: ey, opacity: 1 });
          gsap.to(sp, {
            x: ex + Math.cos(ang) * 90,
            y: ey + Math.sin(ang) * 70,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out",
            onComplete: function () {
              sp.remove();
            },
          });
        }
      })
      .to(pop, { scale: 2.2, opacity: 0, duration: 0.3, ease: "power2.out" })
      .fromTo(
        msg,
        { opacity: 0, scale: 0.1, rotation: -8 },
        { opacity: 1, scale: 1, rotation: 0, duration: 0.7, ease: "back.out(1.6)" },
        "<",
      )
      .add(showNext, "-=0.1");
  }

  // ===== الموسيقى =====
  var SONG_URL = "papaaa.mp3"; // أغنية بابا نويل
  var SONG2_URL = "hhhh(MP3_160K) (2).mp3"; // أغنية الصفحة التانية
  var LEVEL1 = 0.55; // أقصى صوت لأغنية بابا نويل (أوطى شوية)
  var LEVEL2 = 0.8; // أقصى صوت لأغنية الصفحة التانية
  var INTRO_SECONDS = 1.5; // أغنية بابا نويل بتدخل بتدريج في المدة دي
  var BUILD_SECONDS = 6; // الأغنية التانية بتعلى من الهدوء للصوت الكامل في المدة دي
  var TAPE_STOP_SECONDS = 1.8;
  var ctx,
    muted = false,
    cur = null;
  var E = 329.63,
    G = 392,
    C = 261.63,
    D = 293.66,
    F = 349.23;
  var MELODY = [
    [E, 1], [E, 1], [E, 2], [E, 1], [E, 1], [E, 2], [E, 1], [G, 1],
    [C, 1.5], [D, 0.5], [E, 4], [F, 1], [F, 1], [F, 1.5], [F, 0.5], [F, 1],
    [E, 1], [E, 1], [E, 0.5], [E, 0.5], [E, 1], [D, 1], [D, 1], [E, 1],
    [D, 2], [G, 2],
  ];

  function getCtx() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended" && ctx.resume) ctx.resume();
    return ctx;
  }

  // بيعمل مشغّل موسيقى: startVol = الصوت في البداية، rampSec = مدة التعلّي لحد الصوت الكامل
  function makePlayer(url, startVol, rampSec, level) {
    var p = {
      stopped: false,
      setMuted: function () {},
      tapeStop: function (d, done) {
        done();
      },
    };
    try {
      if (url) {
        var a = new Audio(url),
          o = { v: startVol };
        a.loop = true;
        a.muted = muted;
        a.volume = rampSec > 0 ? startVol : level;
        a.play().catch(function () {});
        if (rampSec > 0)
          p.ramp = gsap.to(o, {
            v: level,
            duration: rampSec,
            ease: "power1.inOut",
            onUpdate: function () {
              a.volume = Math.min(1, o.v);
            },
          });
        p.setMuted = function (m) {
          a.muted = m;
        };
        p.tapeStop = function (dur, done) {
          if (p.ramp) p.ramp.kill();
          a.preservesPitch = a.mozPreservesPitch = a.webkitPreservesPitch = false;
          var s = { r: a.playbackRate || 1 },
            v0 = a.volume;
          gsap.to(s, {
            r: 0.08,
            duration: dur,
            ease: "power2.in",
            onUpdate: function () {
              a.playbackRate = Math.max(0.0625, s.r);
              a.volume = Math.max(0, Math.min(1, v0 * (1 - this.progress())));
            },
            onComplete: function () {
              a.pause();
              done();
            },
          });
        };
        return p;
      }
      var c = getCtx();
      if (!c) return p;
      var master = c.createGain(),
        out = c.createGain(),
        dl = c.createDelay(),
        fb = c.createGain(),
        t0 = c.currentTime,
        voices = [];
      out.gain.value = muted ? 0 : 1;
      if (rampSec > 0) {
        master.gain.setValueAtTime(Math.max(0.02, startVol * 0.5), t0);
        master.gain.exponentialRampToValueAtTime(0.5 * level, t0 + rampSec);
      } else master.gain.value = 0.5 * level;
      dl.delayTime.value = 0.28;
      fb.gain.value = 0.3;
      dl.connect(fb);
      fb.connect(dl);
      master.connect(out);
      out.connect(c.destination);
      out.connect(dl);
      dl.connect(c.destination);

      var note = function (f, t, d) {
        [[f, 0.34], [f * 2, 0.1]].forEach(function (q, i) {
          var o = c.createOscillator(),
            g = c.createGain();
          o.type = i ? "sine" : "triangle";
          o.frequency.value = q[0];
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(q[1], t + 0.015);
          g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.9);
          o.connect(g);
          g.connect(master);
          o.start(t);
          o.stop(t + d + 1);
          voices.push(o);
          o.onended = function () {
            var k = voices.indexOf(o);
            if (k > -1) voices.splice(k, 1);
          };
        });
      };
      var loop = function (t) {
        if (p.stopped) return;
        MELODY.forEach(function (n) {
          var d = n[1] * 0.36;
          note(n[0], t, d);
          t += d;
        });
        var next = t + 1.2;
        setTimeout(
          function () {
            loop(next);
          },
          Math.max(200, (next - c.currentTime - 1.5) * 1000),
        );
      };
      loop(t0 + 0.2);
      p.setMuted = function (m) {
        out.gain.value = m ? 0 : 1;
      };
      p.tapeStop = function (dur, done) {
        p.stopped = true;
        var t = c.currentTime;
        voices.forEach(function (v) {
          try {
            v.detune.cancelScheduledValues(t);
            v.detune.setValueAtTime(0, t);
            v.detune.linearRampToValueAtTime(-3600, t + dur);
          } catch (e) {}
        });
        [master, fb].forEach(function (n) {
          n.gain.cancelScheduledValues(t);
          n.gain.setValueAtTime(n.gain.value, t);
          n.gain.linearRampToValueAtTime(0, t + dur);
        });
        setTimeout(done, dur * 1000 + 80);
      };
    } catch (e) {}
    return p;
  }

  // ===== تكّة الشريط =====
  function clack() {
    if (muted) return;
    try {
      var c = getCtx();
      if (!c) return;
      var t = c.currentTime + 0.02;
      var hit = function (at, vol) {
        var len = Math.floor(c.sampleRate * 0.05),
          buf = c.createBuffer(1, len, c.sampleRate),
          d = buf.getChannelData(0),
          k;
        for (k = 0; k < len; k++)
          d[k] = (Math.random() * 2 - 1) * Math.pow(1 - k / len, 3);
        var src = c.createBufferSource(),
          bp = c.createBiquadFilter(),
          g = c.createGain();
        src.buffer = buf;
        bp.type = "bandpass";
        bp.frequency.value = 2200;
        bp.Q.value = 0.8;
        g.gain.value = vol;
        src.connect(bp);
        bp.connect(g);
        g.connect(c.destination);
        src.start(at);
        var o = c.createOscillator(),
          og = c.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(180, at);
        o.frequency.exponentialRampToValueAtTime(50, at + 0.06);
        og.gain.setValueAtTime(vol * 0.9, at);
        og.gain.exponentialRampToValueAtTime(0.001, at + 0.08);
        o.connect(og);
        og.connect(c.destination);
        o.start(at);
        o.stop(at + 0.1);
      };
      hit(t, 0.7);
      hit(t + 0.09, 0.4);
    } catch (e) {}
  }

  var muteBtn = document.getElementById("mute");
  muteBtn.addEventListener("click", function () {
    muted = !muted;
    if (cur) cur.setMuted(muted);
    muteBtn.textContent = muted ? "🔇" : "🔊";
    muteBtn.setAttribute(
      "aria-label",
      muted ? "تشغيل الموسيقى" : "كتم الموسيقى",
    );
  });

  // ===== الخلفية =====
  function buildBg() {
    var sky = document.getElementById("sky"),
      frag = document.createDocumentFragment(),
      small = window.innerWidth < 700,
      i,
      e,
      sz;
    for (i = 0; i < (small ? 30 : 45); i++) {
      e = document.createElement("i");
      e.className = "star";
      sz = 1 + Math.random() * 2;
      e.style.cssText =
        "left:" + Math.random() * 100 + "%;top:" + Math.random() * 62 +
        "%;width:" + sz + "px;height:" + sz + "px;animation-duration:" +
        (1 + Math.random() * 2) + "s;animation-delay:-" + Math.random() * 3 + "s";
      frag.appendChild(e);
    }
    var cols = ["255,214,120", "255,120,170", "160,200,255", "255,255,255"];
    for (i = 0; i < (small ? 6 : 9); i++) {
      e = document.createElement("i");
      e.className = "bokeh";
      sz = 30 + Math.random() * 80;
      var c = cols[i % 4];
      e.style.cssText =
        "width:" + sz + "px;height:" + sz + "px;left:" + Math.random() * 100 +
        "%;top:" + (30 + Math.random() * 65) + "%;opacity:.4;--dx:" +
        (Math.random() * 60 - 30) + "px;animation-duration:" + (6 + Math.random() * 5) +
        "s;background:radial-gradient(circle,rgba(" + c + ",.5),rgba(" + c + ",0) 70%)";
      frag.appendChild(e);
    }
    sky.appendChild(frag);
  }

  // ===== الزرار الأول: بيبدأ العرض + الموسيقى =====
    document.getElementById("go").addEventListener("click", function () {
    cur = makePlayer(SONG_URL, 0, INTRO_SECONDS, LEVEL1);
    muteBtn.style.display = "flex";
    gsap.to("#start", {
      opacity: 0,
      duration: 0.5,
      onComplete: function () {
        document.getElementById("start").style.display = "none";
        show();
      },
    });
  });

  // ===== الخطوة التانية =====
  function reveal() {
    buildBg();
    var s = document.getElementById("step2");
    s.style.display = "block";
    gsap.fromTo(
      s,
      { opacity: 0 },
      { opacity: 1, duration: 1.4, ease: "power1.out" },
    );
    gsap.delayedCall(1.5, function () {
      document.getElementById("stage").style.display = "none";
      document.getElementById("ground").style.display = "none";
      document.querySelectorAll(".flake").forEach(function (n, k) {
        if (k % 2) n.remove();
      });
    });
    gsap.fromTo(
      "#frame",
      { y: 140, rotation: -14, opacity: 0, scale: 0.85 },
      {
        y: 0,
        rotation: -3,
        opacity: 1,
        scale: 1,
        duration: 1.7,
        delay: 0.8,
        ease: "elastic.out(1,.6)",
        onComplete: function () {
          if (!reduce)
            gsap.to("#frame", {
              rotation: -2,
              y: -8,
              duration: 3.2,
              yoyo: true,
              repeat: -1,
              ease: "sine.inOut",
            });
        },
      },
    );
    gsap.from("#paper > *", {
      opacity: 0,
      y: 14,
      stagger: 0.25,
      duration: 0.8,
      delay: 1.7,
    });
  }

  var pre = new Audio(SONG2_URL);
  pre.preload = "auto";
  var busy = false;
  document.getElementById("next").addEventListener("click", function () {
    if (busy) return;
    busy = true;
    this.style.pointerEvents = "none";
    muteBtn.style.display = "none";
    // أغنية بابا نويل تبطّأ وتقف → تكّة → الصفحة التانية والأغنية تبدأ هادية وتعلى
    var go = function () {
      clack();
      setTimeout(function () {
        cur = makePlayer(SONG2_URL || SONG_URL, 0.03, BUILD_SECONDS, LEVEL2);
        muteBtn.style.display = "flex";
        reveal();
      }, 350);
    };
    if (cur) cur.tapeStop(TAPE_STOP_SECONDS, go);
    else go();
  });
  // ===== الصفحة التالتة: صور متعلقة على سلك النور =====
  ["photo-him.jpg", "photo-her.jpg"].forEach(function (u) {
    new Image().src = u;
  });

  function rain(n, emojis) {
    for (var i = 0; i < n; i++) {
      var e = document.createElement("div");
      e.className = "spark";
      e.textContent = emojis[i % emojis.length];
      e.style.fontSize = 14 + Math.random() * 16 + "px";
      document.body.appendChild(e);
      (function (e) {
        gsap.set(e, {
          x: Math.random() * window.innerWidth,
          y: -40,
          opacity: 1,
          rotation: Math.random() * 360,
        });
        gsap.to(e, {
          y: window.innerHeight + 40,
          x: "+=" + (Math.random() * 120 - 60),
          rotation: "+=" + (Math.random() * 360 - 180),
          duration: 3.5 + Math.random() * 3,
          delay: Math.random() * 1.5,
          ease: "none",
          onComplete: function () {
            e.remove();
          },
        });
      })(e);
    }
  }

  function rotOf(i, t) {
    return +t.getAttribute("data-rot");
  }

  function reveal3() {
    var s3 = document.getElementById("step3"),
      pols = gsap.utils.toArray(".slot .pol"),
      photos = gsap.utils.toArray(".slot.him .pol, .slot.her .pol"),
      emptyPol = document.querySelector(".slot.empty .pol"),
      hideWrap = function () {
        document.getElementById("wrap").style.display = "none";
      };
    s3.style.display = "block";
    gsap.killTweensOf("#frame");
    gsap.set(pols, { transformOrigin: "50% -14px" });
    gsap.set(["#title3", ".orn3", "#end3"], { opacity: 0 });
    if (reduce) {
      hideWrap();
      gsap.set(pols, { opacity: 1, rotation: rotOf });
      gsap.set(["#title3", ".orn3", "#end3", "#more2"], { opacity: 1 });
      return;
    }
    gsap
      .timeline()
      .to("#frame", { y: -70, opacity: 0, rotation: -8, duration: 0.8, ease: "power2.in" })
      .call(hideWrap)
      .fromTo(
        ["#title3", ".orn3"],
        { opacity: 0, y: -16 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.2 },
      )
      .fromTo(
        photos,
        { y: -320, opacity: 0, rotation: function (i) { return i ? 14 : -14; } },
        { y: 0, opacity: 1, rotation: rotOf, duration: 1.6, ease: "elastic.out(1,.55)", stagger: 0.4 },
        "-=0.2",
      )
      .fromTo(
        emptyPol,
        { y: -320, opacity: 0, rotation: 8 },
        { y: 0, opacity: 1, rotation: rotOf, duration: 1.6, ease: "elastic.out(1,.55)" },
        "+=0.4",
      )
      .fromTo("#end3", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 1 }, "+=0.3")
      .call(function () {
        pols.forEach(function (p, i) {
          gsap.to(p, {
            rotation: +p.getAttribute("data-rot") + (i % 2 ? -1.8 : 1.8),
            duration: 2.6 + i * 0.5,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
          });
        });
        rain(28, ["🤍", "❄", "✨", "❤️"]);
        gsap.fromTo("#more2", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(2)" });
      });
  }

  var busy3 = false;
  document.getElementById("more").addEventListener("click", function () {
    if (busy3) return;
    busy3 = true;
    this.style.pointerEvents = "none";
    reveal3();
  });
  document.querySelector(".slot.empty .pol").addEventListener("click", function () {
    rain(18, ["❤️", "🤍", "✨"]);
  });

  // ===== الصفحة الرابعة: الفيديو =====
  var busy4 = false;
  document.getElementById("more2").addEventListener("click", function () {
    if (busy4) return;
    busy4 = true;
    this.style.pointerEvents = "none";
    var s4 = document.getElementById("step4");
    s4.style.display = "block";
    gsap.set(["#title4", ".orn4"], { opacity: 0 });
    gsap
      .timeline()
      .to("#step3", { opacity: 0, duration: 0.7 })
      .call(function () {
        document.getElementById("step3").style.display = "none";
      })
      .fromTo(["#title4", ".orn4"], { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.2 })
      .fromTo(
        "#vframe",
        { y: 140, rotation: -14, opacity: 0, scale: 0.85 },
        { y: 0, rotation: -4, opacity: 1, scale: 1, duration: 1.5, ease: "elastic.out(1,.6)" },
        "-=0.3",
      )
      .call(function () {
        if (!reduce)
          gsap.to("#vframe", { rotation: -3, y: -8, duration: 3.2, yoyo: true, repeat: -1, ease: "sine.inOut" });
      });

    // زرار الصفحة الخامسة يظهر بعد ما الفريم يستقر
    gsap.delayedCall(5, function () {
      gsap.fromTo("#more3", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(2)" });
    });

    // الموسيقى تتكتم وقت الفيديو وترجع بعده
    var v = document.getElementById("vid");
    v.addEventListener("play", function () {
      if (cur) cur.setMuted(true);
    });
    var back = function () {
      if (cur) cur.setMuted(muted);
    };
    v.addEventListener("pause", back);
    v.addEventListener("ended", back);
  });

  // ===== الصفحة الخامسة: نجمة بتعدّي وأمنية =====
  var busy5 = false;
  document.getElementById("more3").addEventListener("click", function () {
    if (busy5) return;
    busy5 = true;
    this.style.pointerEvents = "none";
    var vid = document.getElementById("vid");
    vid.pause();
    var s5 = document.getElementById("step5"),
      sky5 = document.getElementById("sky5"),
      wish = document.getElementById("wish5"),
      full = wish.getAttribute("data-text"),
      W = window.innerWidth,
      H = window.innerHeight;

    // نجوم الخلفية
    var frag = document.createDocumentFragment(), n = W < 700 ? 40 : 70, k, st, z;
    for (k = 0; k < n; k++) {
      st = document.createElement("i");
      st.className = "star";
      z = 1 + Math.random() * 2;
      st.style.cssText =
        "left:" + Math.random() * 100 + "%;top:" + Math.random() * 100 +
        "%;width:" + z + "px;height:" + z + "px;animation-duration:" +
        (1 + Math.random() * 2) + "s;animation-delay:-" + Math.random() * 3 + "s";
      frag.appendChild(st);
    }
    sky5.appendChild(frag);

    s5.style.display = "block";
    gsap.set(s5, { opacity: 0 });
    gsap.set(["#ask5", "#sign5"], { opacity: 0 });
    wish.textContent = "";

    var typeIt = function () {
      var o = { i: 0 };
      gsap.to(o, {
        i: full.length,
        duration: reduce ? 0 : full.length * 0.05,
        ease: "none",
        onUpdate: function () {
          wish.textContent = full.slice(0, Math.round(o.i));
        },
        onComplete: function () {
          wish.textContent = full;
          gsap.to("#sign5", { opacity: 1, duration: 1.2 });
          if (!reduce) rain(20, ["🤍", "✨", "❄"]);
        },
      });
    };

    if (reduce) {
      gsap.set(s5, { opacity: 1 });
      gsap.set(["#ask5", "#sign5"], { opacity: 1 });
      wish.textContent = full;
      gsap.to("#step4", { opacity: 0, duration: 0.01 });
      document.getElementById("step4").style.display = "none";
      return;
    }

    var dx = -W * 0.85,
      dy = Math.abs(dx) * Math.tan((30 * Math.PI) / 180),
      sx = W * 0.95,
      sy = -30,
      ex = sx + dx,
      ey = sy + dy;

    gsap.set("#shoot", { x: sx, y: sy, rotation: -30, opacity: 0 });
    gsap
      .timeline()
      .to("#step4", { opacity: 0, duration: 0.8 })
      .call(function () {
        document.getElementById("step4").style.display = "none";
      })
      .to(s5, { opacity: 1, duration: 1 })
      .to("#shoot", { opacity: 1, duration: 0.1 }, "+=0.6")
      .to("#shoot", { x: ex, y: ey, duration: 1.6, ease: "power1.in" }, "<")
      .to("#shoot", { opacity: 0, duration: 0.25 }, "-=0.2")
      .call(function () {
        // وميض صغير مكان ما النجمة اختفت
        for (var q = 0; q < 8; q++) {
          var sp = document.createElement("div"),
            ang = (Math.PI * 2 * q) / 8;
          sp.className = "spark";
          sp.textContent = q % 2 ? "✨" : "❄";
          document.body.appendChild(sp);
          gsap.set(sp, { x: Math.max(20, ex), y: Math.min(H - 40, ey), opacity: 1 });
          gsap.to(sp, {
            x: "+=" + Math.cos(ang) * 70,
            y: "+=" + Math.sin(ang) * 60,
            opacity: 0,
            duration: 0.9,
            ease: "power2.out",
            onComplete: (function (el) { return function () { el.remove(); }; })(sp),
          });
        }
      })
      .fromTo("#ask5", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 1 }, "+=0.2")
      .call(typeIt, null, "+=1.2");
  });
})();