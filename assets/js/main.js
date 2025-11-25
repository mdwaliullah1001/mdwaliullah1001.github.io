
(function() {
  "use strict";

  // we used strict mode to prevent any accedental error




  document.addEventListener("mousemove", (e) => {
    console.log(e);
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    const anchor = document.getElementById("anchor");
    const rekt = anchor.getBoundingClientRect();
    const anchorX = rekt.left + rekt.width / 2;
    const anchorY = rekt.top + rekt.height / 2;

    const angleDeg = angle(mouseX, mouseY, anchorX, anchorY);

    console.log(angleDeg);

    const eyes = document.querySelectorAll(".eye");
    eyes.forEach((eye) => {
      eye.style.transform = `rotate(${90 + angleDeg}deg)`;
    });
  });

  function angle(cx, cy, ex, ey) {
    const dy = ey - cy;
    const dx = ex - cx;
    const rad = Math.atan2(dy, dx);
    const deg = (rad * 180) / Math.PI;
    return deg;
  }





















  const eyelid = document.querySelector(".eyelid");
  const minion = document.querySelector(".minion-scale");

  let blinkInterval;
  let fastBlink = false;


  function blink() {
      eyelid.classList.add("closed");   // close eyes

      setTimeout(() => {
          eyelid.classList.remove("closed"); // open eyes
      }, 200); // eyelid closed time
  }

  // normal blinking (every 0.5s random)
  function startNormalBlinking() {
      blinkInterval = setInterval(() => {
          if (!fastBlink && Math.random() < 0.2) blink();
      }, 500);
  }

  startNormalBlinking();

  // when hover → fast blinking
  minion.addEventListener("mouseenter", () => {
      fastBlink = true;
      clearInterval(blinkInterval);

      blinkInterval = setInterval(() => {
          blink(100); // faster blink
      }, 150);
  });

  // when mouse leaves → normal blink again
  minion.addEventListener("mouseleave", () => {
      fastBlink = false;
      clearInterval(blinkInterval);
      startNormalBlinking();
  });

















  // -----------------------------
  // CONFIGURATION
  // -----------------------------
  const MESSAGE_DISPLAY_TIME = 5000; // 5 seconds

  // -----------------------------
  // PROGRESS BAR FUNCTION
  // -----------------------------
  function startProgressBar(color) {
    const bar = document.querySelector(".progress-timer");

    bar.classList.remove("hide");
    bar.style.display = "block";
    bar.style.opacity = "1";
    bar.style.background = color || "#00ff99"; // default green
    bar.style.width = "100%";

    void bar.offsetWidth; // force repaint

    // Animate shrink over MESSAGE_DISPLAY_TIME
    bar.style.transition = `width ${MESSAGE_DISPLAY_TIME}ms linear, opacity 0.8s ease`;
    bar.style.width = "0%";

    // Fade-out after shrink
    setTimeout(() => {
      bar.classList.add("hide");
      setTimeout(() => {
        bar.style.display = "none";
        bar.style.width = "100%"; // reset for next time
      }, 800); // fade animation duration
    }, MESSAGE_DISPLAY_TIME);
  }

  // -----------------------------
  // MESSAGE FADE-OUT FUNCTION
  // -----------------------------
  function autoHideMessage(msgElement) {
    msgElement.style.transition = `opacity 0.8s ease`;
    setTimeout(() => {
      msgElement.classList.add("hide"); // trigger fade
      setTimeout(() => {
        msgElement.style.display = "none";
        msgElement.classList.remove("hide"); // reset
      }, 800);
    }, MESSAGE_DISPLAY_TIME);
  }


    let sounds = {};
    let soundEnabled = false;

  // -----------------------------
  // CONTACT FORM
  // -----------------------------
  const scriptURL =
    "https://script.google.com/macros/s/AKfycbwxTqEy8lGAvwkQJZ64scEsXKAaph-TXsW_xTFGx0-wYywE9hpCie_gA2kGyMrqemKe/exec";

  const form = document.getElementById("contact-form");
  const loadingMsg = document.querySelector(".loading");
  const errorMsg = document.querySelector(".error-message");
  const successMsg = document.querySelector(".sent-message");


  form.addEventListener("submit", async (e) => {
      e.preventDefault();

      // Show loading
      loadingMsg.style.display = "block";
      errorMsg.style.display = "none";
      successMsg.style.display = "none";

      // Play processing sound if sound enabled
      if (soundEnabled && sounds.processing) {
          sounds.processing.pause();
          sounds.processing.currentTime = 0;
          sounds.processing.play();
      }

      const data = {
          name: form.name.value,
          email: form.email.value,
          subject: form.subject.value,
          message: form.message.value,
      };

      try {
          await fetch(scriptURL, {
              method: "POST",
              body: JSON.stringify(data),
          });

          // Stop processing sound
          if (soundEnabled && sounds.processing) {
              sounds.processing.pause();
              sounds.processing.currentTime = 0;
          }

          loadingMsg.style.display = "none";
          successMsg.style.display = "block";
          form.reset();

          // Play success sound
          if (soundEnabled && sounds.success) {
              sounds.success.pause();
              sounds.success.currentTime = 0;
              sounds.success.play();
          }

          // Green progress + auto-hide
          startProgressBar("#00ff66");
          autoHideMessage(successMsg);

      } catch (err) {
          // Stop processing sound
          if (soundEnabled && sounds.processing) {
              sounds.processing.pause();
              sounds.processing.currentTime = 0;
          }

          loadingMsg.style.display = "none";
          errorMsg.innerText = "Something went wrong. Please try again!";
          errorMsg.style.display = "block";

          // Play error sound
          if (soundEnabled && sounds.error) {
              sounds.error.pause();
              sounds.error.currentTime = 0;
              sounds.error.play();
          }

          // Red progress + auto-hide
          startProgressBar("#ff4444");
          autoHideMessage(errorMsg);
      }
  });












  const arrow = document.querySelector('.arrows-body');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) { // jodi user scroll kore 50px er beshi
      arrow.classList.add('hidden'); // hide arrow
    }
  });

  window.addEventListener('load', () => {   // page fully loaded
    const arrow = document.querySelector('.arrows-body');
    arrow.classList.add('visible');         // show arrow
  });






  

  const canvas = document.querySelector("canvas");
  const ctx = canvas.getContext('2d');

  // for intro motion
  let mouseMoved = false;

  const pointer = {
      x: .5 * window.innerWidth,
      y: .5 * window.innerHeight,
  }
  const params = {
      pointsNumber: 40,
      widthFactor: .3,
      mouseThreshold: .6,
      spring: .4,
      friction: .5
  };

  const trail = new Array(params.pointsNumber);
  for (let i = 0; i < params.pointsNumber; i++) {
      trail[i] = {
          x: pointer.x,
          y: pointer.y,
          dx: 0,
          dy: 0,
      }
  }

  window.addEventListener("click", e => {
      //updateMousePosition(e.pageX, e.pageY);
      updateMousePosition(e.clientX, e.clientY);
  });
  window.addEventListener("mousemove", e => {
      mouseMoved = true;
      //updateMousePosition(e.pageX, e.pageY);
      updateMousePosition(e.clientX, e.clientY);
  });
  window.addEventListener("touchmove", e => {
      mouseMoved = true;
      //updateMousePosition(e.targetTouches[0].pageX, e.targetTouches[0].pageY);
      updateMousePosition(e.targetTouches[0].clientX, e.targetTouches[0].clientY);

  });

  function updateMousePosition(eX, eY) {
      pointer.x = eX;
      pointer.y = eY;
  }

  setupCanvas();
  update(0);
  window.addEventListener("resize", setupCanvas);


  function update(t) {

    
      // for intro motion
      if (!mouseMoved) {
          pointer.x = (.5 + .3 * Math.cos(.002 * t) * (Math.sin(.005 * t))) * window.innerWidth;
          pointer.y = (.5 + .2 * (Math.cos(.005 * t)) + .1 * Math.cos(.01 * t)) * window.innerHeight;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      trail.forEach((p, pIdx) => {
          const prev = pIdx === 0 ? pointer : trail[pIdx - 1];
          const spring = pIdx === 0 ? .4 * params.spring : params.spring;
          p.dx += (prev.x - p.x) * spring;
          p.dy += (prev.y - p.y) * spring;
          p.dx *= params.friction;
          p.dy *= params.friction;
          p.x += p.dx;
          p.y += p.dy;
      });

      ctx.lineCap = "round";
      //ctx.strokeStyle = `hsl(${t % 360}, 100%, 50%)`; // rainbow effect


      let gradient = ctx.createRadialGradient(
        canvas.width/2, canvas.height/2, 0,      // inner circle (centerX, centerY, radius)
        canvas.width/2, canvas.height/2, canvas.width/2 // outer circle
      );
      // 15 color stops
      gradient.addColorStop(0, "#ff0000");   // red
      gradient.addColorStop(0.07, "#ff4000"); // reddish-orange
      gradient.addColorStop(0.13, "#ff8000"); // orange
      gradient.addColorStop(0.2, "#ffbf00");  // yellow-orange
      gradient.addColorStop(0.27, "#ffff00"); // yellow
      gradient.addColorStop(0.33, "#bfff00"); // yellow-green
      gradient.addColorStop(0.4, "#80ff00");  // light green
      gradient.addColorStop(0.47, "#40ff00"); // green
      gradient.addColorStop(0.53, "#00ff00"); // pure green
      gradient.addColorStop(0.6, "#00ff40");  // green-cyan
      gradient.addColorStop(0.67, "#00ffff"); // cyan
      gradient.addColorStop(0.73, "#0040ff"); // blue-cyan
      gradient.addColorStop(0.8, "#0000ff");  // blue
      gradient.addColorStop(0.87, "#8000ff"); // purple
      gradient.addColorStop(1, "#ff00ff");    // magenta

      ctx.strokeStyle = gradient;


      

    ctx.beginPath();
      ctx.moveTo(trail[0].x, trail[0].y);

      for (let i = 1; i < trail.length - 1; i++) {
          const xc = .5 * (trail[i].x + trail[i + 1].x);
          const yc = .5 * (trail[i].y + trail[i + 1].y);
          ctx.quadraticCurveTo(trail[i].x, trail[i].y, xc, yc);
          ctx.lineWidth = params.widthFactor * (params.pointsNumber - i);
          ctx.stroke();
      }
      ctx.lineTo(trail[trail.length - 1].x, trail[trail.length - 1].y);
      ctx.stroke();
      
      window.requestAnimationFrame(update);
  }

  function setupCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
  }

















  // Gear icon settings

  document.addEventListener('DOMContentLoaded', () => {

    const gearBtn = document.getElementById("gearBtn");
    const settingsPanel = document.getElementById("settingsPanel");
    const tooltip = gearBtn.querySelector(".tooltip");

    gearBtn.addEventListener("click", () => {
      settingsPanel.classList.toggle("active");
      tooltip.style.display = "none";
      gearIndicator.style.display = "none";
    });

    // Accent Colors
    const colorOptions = document.querySelectorAll(".color-option");
    colorOptions.forEach(color => {
      color.addEventListener("click", () => {
        colorOptions.forEach(c => c.classList.remove("selected"));
        color.classList.add("selected");
        document.documentElement.style.setProperty('--accent-color', color.dataset.color);
      });
    });




    // Generic toggle for on/off (canvas, sound)
    function setupToggle(btnId, callback, defaultState = false) {
      const btn = document.getElementById(btnId);

      // Set default state
      if(defaultState) btn.classList.add("active");

      // Call callback immediately with default state
      if(callback) callback(defaultState);

      // Listen for user clicks
      btn.addEventListener("click", () => {
        btn.classList.toggle("active");
        if(callback) callback(btn.classList.contains("active"));
      });
    }

    // Canvas toggle: active by default
    setupToggle("canvasToggleBtn", active => {
      console.log("Canvas enabled:", active);
      // your canvas logic here
      canvas.style.display = active ? "block" : "none"; // optional visual hide
    }, true);  // defaultState = true



  
    // Sound section started.. here you can add logic to paly sound    

    // Sound toggle: inactive by default
    setupToggle("soundBtn", active => {
      console.log("Sound enabled:", active);
      soundEnabled = active;

      if (active && Object.keys(sounds).length === 0) {
        // Lazy load audio files only when activated FIRST time
        sounds = {
          enable: new Audio("assets/audio/level-up.mp3"),
          background_music: new Audio("assets/audio/background_music.mp3"),
          swoosh: new Audio("assets/audio/swoosh.mp3"),
          mouse_click: new Audio("assets/audio/mouse-click.mp3"),
          hover_on_nav: new Audio("assets/audio/water-bubble.wav"),
          gear: new Audio("assets/audio/gear.mp3"),
          minion: new Audio("assets/audio/funny-minion-message.mp3"),
          zoom_in: new Audio("assets/audio/zoom-up-2-slower-delay.mp3"),
          error: new Audio("assets/audio/error.mp3"),
          success: new Audio("assets/audio/success.mp3"),
          processing: new Audio("assets/audio/computer-processing-sound-effect.mp3") // NEW
        };
        console.log("Audio files downloaded.");

        setTimeout(() => {
            sounds.enable.play();
        }, 50);
        setTimeout(() => {
            sounds.background_music.play();
        }, 1500);

      }
    }, false);



    // This is just example of how you can use sound effects on any elements of your html

    document.querySelectorAll(".hero_button, .scroll-top, .submit_sound").forEach(btn => {
      btn.addEventListener("click", () => {
        if (soundEnabled) {
          sounds.mouse_click.pause();
          sounds.mouse_click.currentTime = 0;
          sounds.mouse_click.play();
        }
      });
    });
    document.querySelectorAll(".gear-wrapper").forEach(btn => {
      btn.addEventListener("mouseenter", () => {
        if (soundEnabled) {
          sounds.gear.pause();
          sounds.gear.currentTime = 0;
          sounds.gear.play();
        }
      });
    });
    document.querySelectorAll(".gear-wrapper").forEach(btn => {
      btn.addEventListener("mouseleave", () => {
        if (soundEnabled) {
          sounds.gear.pause();
          sounds.gear.currentTime = 0;
        }
      });
    });
    document.querySelectorAll(".minion").forEach(btn => {
      btn.addEventListener("mouseenter", () => {
        if (soundEnabled) {
          sounds.minion.pause();
          sounds.minion.currentTime = 0;
          sounds.minion.play();
        }
      });
    });
    document.querySelectorAll(".minion").forEach(btn => {
      btn.addEventListener("click", () => {
        if (soundEnabled) {
          sounds.minion.pause();
          sounds.minion.currentTime = 0;
          sounds.minion.play();
        }
      });
    });
    document.querySelectorAll(".gear-wrapper").forEach(btn => {
      btn.addEventListener("click", () => {
        if (soundEnabled) {
          sounds.gear.pause();
          sounds.swoosh.pause();
          sounds.swoosh.currentTime = 0;
          sounds.swoosh.play();
        }
      });
    });
    document.querySelectorAll(".header-toggle").forEach(btn => {
      btn.addEventListener("click", () => {
        if (soundEnabled) {
          sounds.swoosh.pause();
          sounds.swoosh.currentTime = 0;
          sounds.swoosh.play();
        }
      });
    });
    document.querySelectorAll(".bi-zoom-in").forEach(btn => {
      btn.addEventListener("click", () => {
        if (soundEnabled) {
          sounds.zoom_in.pause();
          sounds.zoom_in.currentTime = 0;
          sounds.zoom_in.play();
        }
      });
    });
    document.querySelectorAll(".social-links a, .navmenu ul li").forEach(btn => {
      btn.addEventListener("click", () => {
        if (soundEnabled) {
          sounds.hover_on_nav.pause();
          sounds.hover_on_nav.currentTime = 0;
          sounds.hover_on_nav.play();
        }
      });
    });
    document.querySelectorAll(".color-option, .two-toggle, .toggle-switch").forEach(btn => {
      btn.addEventListener("click", () => {
        if (soundEnabled) {
          sounds.hover_on_nav.pause();
          sounds.hover_on_nav.currentTime = 0;
          sounds.hover_on_nav.play();
        }
      });
    });






    





    // Two-state toggles (dark/light, EN/DE)
    function setupTwoToggle(toggleId, dataAttr, callback) {
      const toggle = document.getElementById(toggleId);
      const thumb = toggle.querySelector('.toggle-thumb');
      const optionEls = toggle.querySelectorAll('.toggle-option');

      toggle.addEventListener('click', () => {
        optionEls.forEach(o => o.classList.toggle('active'));
        const activeOption = toggle.querySelector('.toggle-option.active');
        callback(activeOption.dataset[dataAttr]);
        // Move thumb dynamically
        const toggleWidth = toggle.offsetWidth;
        thumb.style.left = activeOption.dataset[dataAttr] === optionEls[0].dataset[dataAttr] ? '2px' : (toggleWidth/2 + 2) + 'px';
      });
    }


    setupTwoToggle("translatorBtn", "lang", value => {
      console.log("Language:", value);
      // your translation logic
    });


  });





  // Thsi logic for gear icon indicator text

  const messages = [
    "Click on gear button for",
    "Appearance",
    "Translator",
    "Mouse Rainbow",
    "Sound effect"
  ];

  let current = 0;
  const gearIndicator = document.getElementById("gearIndicator");

  function showNextMessage() {
    const msgDiv = gearIndicator.querySelector(".gear-message");
    
    // update message text
    msgDiv.textContent = messages[current];
    // fade in
    msgDiv.style.opacity = 1;

    // after 2 seconds, fade out and switch
    setTimeout(() => {
      msgDiv.style.opacity = 0;
      
      // move to next message
      current = (current + 1) % messages.length;
      
      setTimeout(showNextMessage, 700); // wait for fade out transition
    }, 2000);
  }

  // Start cycling messages
  window.addEventListener("load", showNextMessage);





















  /**
   * Header toggle
   */
  const headerToggleBtn = document.querySelector('.header-toggle');

  function headerToggle() {
    document.querySelector('#header').classList.toggle('header-show');
    headerToggleBtn.classList.toggle('bi-list');
    headerToggleBtn.classList.toggle('bi-x');
  }
  headerToggleBtn.addEventListener('click', headerToggle);

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.header-show')) {
        headerToggle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Init typed.js
   */
  const selectTyped = document.querySelector('.typed');
  if (selectTyped) {
    let typed_strings = selectTyped.getAttribute('data-typed-items');
    typed_strings = typed_strings.split(',');
    new Typed('.typed', {
      strings: typed_strings,
      loop: true,
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 2000
    });
  }

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Animate the skills items on reveal
   */
  let skillsAnimation = document.querySelectorAll('.skills-animation');
  skillsAnimation.forEach((item) => {
    new Waypoint({
      element: item,
      offset: '80%',
      handler: function(direction) {
        let progress = item.querySelectorAll('.progress .progress-bar');
        progress.forEach(el => {
          el.style.width = el.getAttribute('aria-valuenow') + '%';
        });
      }
    });
  });

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

})();