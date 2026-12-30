// Main Vue 3 + GSAP ScrollTrigger + Apache ECharts + Web Audio Application
// Replicates CGTN "Unforgotten Front" dark-mode archival scrollytelling experience

(function () {
  const DATA = window.CHRONICLE_DATA;

  // Lightweight Web Audio Synthesizer (Ambient BGM + 1996 8-Bit Telemetry Motif)
  const SoundEngine = {
    ctx: null,
    bgmTimer: null,
    isBgmPlaying: false,

    ensureCtx() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      return this.ctx;
    },

    playNote(freq, startOffset, duration, type = "sine", peakGain = 0.045) {
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime + startOffset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.05);
    },

    startBgm() {
      if (this.isBgmPlaying) return;
      const ctx = this.ensureCtx();
      if (!ctx) return;
      this.isBgmPlaying = true;

      // Ambient archival chord progression loop
      const chords = [
        [220.0, 261.63, 329.63, 392.0], // Am7
        [174.61, 220.0, 261.63, 349.23], // Fmaj7
        [196.0, 246.94, 293.66, 392.0], // G6
        [164.81, 220.0, 246.94, 329.63]  // Esus4
      ];
      let step = 0;
      const triggerBar = () => {
        if (!this.isBgmPlaying) return;
        const notes = chords[step % chords.length];
        notes.forEach((f, idx) => {
          this.playNote(f, idx * 0.45, 2.6, "sine", 0.022);
        });
        step++;
      };
      triggerBar();
      this.bgmTimer = setInterval(triggerBar, 2800);
    },

    stopBgm() {
      this.isBgmPlaying = false;
      if (this.bgmTimer) {
        clearInterval(this.bgmTimer);
        this.bgmTimer = null;
      }
    },

    play8BitMotif(onDone) {
      const ctx = this.ensureCtx();
      if (!ctx) {
        if (onDone) setTimeout(onDone, 1200);
        return;
      }
      // Nostalgic 8-bit square-wave console chime sequence
      const seq = [
        [523.25, 0.0, 0.16],
        [659.25, 0.18, 0.16],
        [783.99, 0.36, 0.22],
        [1046.5, 0.60, 0.38],
        [987.77, 1.02, 0.18],
        [783.99, 1.22, 0.28],
        [880.0, 1.54, 0.22],
        [1046.5, 1.80, 0.55]
      ];
      seq.forEach(([freq, offset, dur]) => {
        this.playNote(freq, offset, dur, "square", 0.032);
      });
      setTimeout(() => {
        if (onDone) onDone();
      }, 2450);
    }
  };

  const { createApp, ref, computed, onMounted, watch, nextTick } = Vue;

  createApp({
    setup() {
      const lang = ref(window.__initialLang || "zh");
      const introDismissed = ref(false);
      const bgmOn = ref(false);
      const isPlayingSample = ref(false);
      const timelineVisible = ref(false);
      const macroBarsTriggered = ref(false);
      const activeSectionId = ref(DATA.sections[0].id);
      const activeBackdrop = ref("");
      const quoteIndex = ref(0);
      const showCredits = ref(false);

      let hero3DCtrl = null;
      let chartRpg = null;
      let chartTcg = null;
      let gsapInitialized = false;

      const t = (obj) => {
        if (!obj) return "";
        if (typeof obj === "string") return obj;
        return obj[lang.value] || obj.zh || "";
      };

      // Group timeline years in chronological order without duplicates
      const yearGroups = computed(() => {
        const map = new Map();
        DATA.sections.forEach((sec) => {
          if (!map.has(sec.year)) {
            map.set(sec.year, { year: sec.year, items: [] });
          }
          map.get(sec.year).items.push(sec);
        });
        return Array.from(map.values());
      });

      const activeSection = computed(() => {
        return DATA.sections.find((s) => s.id === activeSectionId.value) || DATA.sections[0];
      });

      const activeYear = computed(() => activeSection.value.year);

      const activeCategory = computed(() => {
        return DATA.categories[activeSection.value.cat] || DATA.categories.bg0;
      });

      // Distinct backdrop images for smooth crossfade
      const uniqueBackdrops = computed(() => {
        const set = new Set();
        DATA.sections.forEach((s) => {
          if (s.bg) set.add(s.bg);
        });
        return Array.from(set);
      });

      function enterArchive(enableAudio = false) {
        introDismissed.value = true;
        const bootEl = document.getElementById("boot-intro");
        if (bootEl) bootEl.classList.add("is-dismissed");
        if (enableAudio && !bgmOn.value) {
          bgmOn.value = true;
          SoundEngine.startBgm();
        }
      }

      function reopenIntro() {
        window.scrollTo(0, 0);
        timelineVisible.value = false;
        introDismissed.value = false;
        const bootEl = document.getElementById("boot-intro");
        if (bootEl) {
          bootEl.classList.remove("is-dismissed");
          if (window.__bootSetLang) window.__bootSetLang(lang.value);
        }
      }

      function toggleLang() {
        const next = lang.value === "zh" ? "en" : "zh";
        lang.value = next;
        if (window.__bootSetLang) window.__bootSetLang(next);
      }

      function setLang(l) {
        lang.value = l;
      }

      function toggleBgm() {
        bgmOn.value = !bgmOn.value;
        if (bgmOn.value) {
          SoundEngine.startBgm();
        } else {
          SoundEngine.stopBgm();
        }
      }

      function triggerSampleAudio() {
        if (isPlayingSample.value) return;
        isPlayingSample.value = true;
        SoundEngine.play8BitMotif(() => {
          isPlayingSample.value = false;
        });
      }

      function scrollToId(id) {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }

      function scrollToYear(yearStr) {
        const firstSec = DATA.sections.find((s) => s.year === yearStr);
        if (firstSec) scrollToId(firstSec.id);
      }

      function scrollToMacro() {
        const el = document.getElementById("macro-section");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      function stepQuote(delta, total) {
        quoteIndex.value = (quoteIndex.value + delta + total) % total;
      }

      // Build / Update Apache ECharts in 2022 Section
      function renderECharts() {
        if (typeof echarts === "undefined") return;
        const sec2022 = DATA.sections.find((s) => s.template === "echarts-card");
        if (!sec2022 || !sec2022.charts) return;

        const el1 = document.getElementById("echart-rpg");
        const el2 = document.getElementById("echart-tcg");
        if (!el1 || !el2) return;

        if (!chartRpg) chartRpg = echarts.init(el1);
        if (!chartTcg) chartTcg = echarts.init(el2);

        const labels1 = lang.value === "en" ? sec2022.charts.chart1LabelsEn : sec2022.charts.chart1Labels;

        chartRpg.setOption({
          backgroundColor: "transparent",
          tooltip: {
            trigger: "axis",
            backgroundColor: "rgba(10,14,22,0.92)",
            borderColor: "#f59e0b",
            textStyle: { color: "#f8fafc", fontSize: 12 }
          },
          grid: { top: 24, right: 14, bottom: 42, left: 40 },
          xAxis: {
            type: "category",
            data: labels1,
            axisLabel: { color: "#94a3b8", fontSize: 10, interval: 0, lineHeight: 13 },
            axisLine: { lineStyle: { color: "rgba(148,163,184,0.22)" } }
          },
          yAxis: {
            type: "value",
            splitLine: { lineStyle: { color: "rgba(148,163,184,0.1)" } },
            axisLabel: { color: "#94a3b8", fontSize: 11 }
          },
          series: [
            {
              type: "bar",
              barWidth: "52%",
              data: sec2022.charts.chart1Values.map((v, idx) => ({
                value: v,
                itemStyle: {
                  borderRadius: [5, 5, 0, 0],
                  color: idx === 0 || idx >= 7
                    ? new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        { offset: 0, color: "#fbbf24" },
                        { offset: 1, color: "#d97706" }
                      ])
                    : "rgba(148, 163, 184, 0.42)"
                }
              }))
            }
          ]
        });

        chartTcg.setOption({
          backgroundColor: "transparent",
          tooltip: {
            trigger: "axis",
            backgroundColor: "rgba(10,14,22,0.92)",
            borderColor: "#ef4444",
            textStyle: { color: "#f8fafc", fontSize: 12 }
          },
          grid: { top: 24, right: 16, bottom: 34, left: 44 },
          xAxis: {
            type: "category",
            data: sec2022.charts.chart2Years,
            axisLabel: { color: "#94a3b8", fontSize: 11 },
            axisLine: { lineStyle: { color: "rgba(148,163,184,0.22)" } }
          },
          yAxis: {
            type: "value",
            splitLine: { lineStyle: { color: "rgba(148,163,184,0.1)" } },
            axisLabel: { color: "#94a3b8", fontSize: 11 }
          },
          series: [
            {
              type: "line",
              smooth: true,
              symbol: "circle",
              symbolSize: 8,
              data: sec2022.charts.chart2Values,
              lineStyle: { width: 3, color: "#ef4444" },
              itemStyle: { color: "#f87171", borderColor: "#fff", borderWidth: 1.5 },
              areaStyle: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  { offset: 0, color: "rgba(239, 68, 68, 0.48)" },
                  { offset: 1, color: "rgba(239, 68, 68, 0.02)" }
                ])
              }
            }
          ]
        });
      }

      function setupScrollAnimations() {
        if (gsapInitialized) return;
        if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
          return;
        }
        gsapInitialized = true;
        gsap.registerPlugin(ScrollTrigger);

        // Trigger macro comparison horizontal bars
        ScrollTrigger.create({
          trigger: "#macro-section",
          start: "top 72%",
          onEnter: () => {
            macroBarsTriggered.value = true;
          }
        });

        // Show/hide sticky left timeline & top-left info panel across timeline stream
        ScrollTrigger.create({
          trigger: "#timeline-stream",
          start: "top 62%",
          end: "bottom 25%",
          onToggle: (self) => {
            timelineVisible.value = self.isActive;
          },
          onLeave: () => {
            activeBackdrop.value = "";
          },
          onLeaveBack: () => {
            activeBackdrop.value = "";
          }
        });

        // Track active section + reveal cards cleanly
        DATA.sections.forEach((sec) => {
          const el = document.getElementById(sec.id);
          if (!el) return;

          const cardInner = el.querySelector(".event-card, .chapter-divider-card");
          if (cardInner) {
            gsap.fromTo(
              cardInner,
              { y: 44, opacity: 0.12 },
              {
                y: 0,
                opacity: 1,
                duration: 0.75,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: el,
                  start: "top 78%",
                  toggleActions: "play none none reverse"
                }
              }
            );
          }

          ScrollTrigger.create({
            trigger: el,
            start: "top 55%",
            end: "bottom 45%",
            onEnter: () => {
              activeSectionId.value = sec.id;
              activeBackdrop.value = sec.bg || activeBackdrop.value;
            },
            onEnterBack: () => {
              activeSectionId.value = sec.id;
              activeBackdrop.value = sec.bg || "";
            }
          });

          // Stagger animate unit-matrix dots on 2016 Pokémon GO section
          if (sec.template === "unit-matrix-card") {
            const dots = el.querySelectorAll(".um-dot, .um-diamond");
            if (dots.length) {
              gsap.fromTo(
                dots,
                { scale: 0.15, opacity: 0.1 },
                {
                  scale: 1,
                  opacity: 1,
                  duration: 0.35,
                  stagger: 0.008,
                  ease: "back.out(1.7)",
                  scrollTrigger: {
                    trigger: el,
                    start: "top 68%"
                  }
                }
              );
            }
          }
        });
      }

      watch(lang, () => {
        if (hero3DCtrl) hero3DCtrl.refreshLabelText();
        nextTick(() => {
          renderECharts();
        });
      });

      // Auto-center active year pill inside mobile horizontal timeline bar
      watch(activeYear, () => {
        nextTick(() => {
          const rail = document.getElementById("timeline-rail");
          if (!rail || window.innerWidth > 820) return;
          const activeEl = rail.querySelector(".tl-year-group.is-active");
          if (activeEl) {
            const targetLeft = activeEl.offsetLeft - rail.clientWidth / 2 + activeEl.clientWidth / 2;
            rail.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
          }
        });
      });

      function tryInitThree() {
        if (!hero3DCtrl && typeof THREE !== "undefined" && typeof window.initHero3D === "function") {
          hero3DCtrl = window.initHero3D("hero-canvas", "hero-labels", () => lang.value);
        }
      }

      onMounted(() => {
        window.__vueSetLang = (l) => {
          lang.value = l;
        };
        window.__vueEnter = () => {
          enterArchive(true);
        };
        if (window.__pendingEnter) {
          window.__pendingEnter = false;
          enterArchive(true);
        }
        // WeChat built-in browser (WKWebView / XWeb) audio unlock hook
        document.addEventListener(
          "WeixinJSBridgeReady",
          () => {
            SoundEngine.ensureCtx();
          },
          false
        );

        // Hook progressive background script loaders so Vue mounts immediately on slow 5G
        window.__onThreeLoaded = () => tryInitThree();
        window.__onEchartsLoaded = () => nextTick(() => renderECharts());
        window.__onGsapLoaded = () => nextTick(() => setupScrollAnimations());

        tryInitThree();
        nextTick(() => {
          renderECharts();
          setupScrollAnimations();

          // Fallback scroll listener in case GSAP is still downloading on slow mobile network
          window.addEventListener(
            "scroll",
            () => {
              if (!gsapInitialized) {
                if (window.scrollY > window.innerHeight * 0.45) macroBarsTriggered.value = true;
                if (window.scrollY > window.innerHeight * 1.35) timelineVisible.value = true;
              }
            },
            { passive: true }
          );

          window.addEventListener("resize", () => {
            if (chartRpg) chartRpg.resize();
            if (chartTcg) chartTcg.resize();
          });
        });
      });

      return {
        DATA,
        lang,
        introDismissed,
        bgmOn,
        isPlayingSample,
        timelineVisible,
        macroBarsTriggered,
        activeSectionId,
        activeSection,
        activeYear,
        activeCategory,
        activeBackdrop,
        uniqueBackdrops,
        yearGroups,
        quoteIndex,
        showCredits,
        t,
        enterArchive,
        reopenIntro,
        toggleLang,
        setLang,
        toggleBgm,
        triggerSampleAudio,
        scrollToId,
        scrollToYear,
        scrollToMacro,
        stepQuote
      };
    }
  }).mount("#app");
})();
