document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile navbar burger toggle
  document.querySelectorAll('.navbar-burger').forEach((burger) => {
    burger.addEventListener('click', () => {
      const target = document.getElementById(burger.dataset.target);
      burger.classList.toggle('is-active');
      if (target) target.classList.toggle('is-active');
    });
  });

  // Close mobile navbar menu when clicking an anchor link
  document.querySelectorAll('#mainNav .navbar-item').forEach((item) => {
    item.addEventListener('click', () => {
      const menu = document.getElementById('mainNav');
      const burger = document.querySelector('.navbar-burger');
      if (menu && menu.classList.contains('is-active')) {
        menu.classList.remove('is-active');
        if (burger) burger.classList.remove('is-active');
      }
    });
  });

  // 2. Interactive S2Bench Leaderboard (data, filtering, sorting)
  const LEADERBOARD_DATA = [
    // VISTA (Ours)
    { model: 'VISTA-RL-27B (Ours)', logo: 'logo', group: 'ours', groupLabel: 'VISTA (Ours)', sgmr: 75.5, vc: 66.0, drot: 37.0, fgvgr: 75.5, nfmc: 7.5, ptvr: 18.0, psr: 44.5, omvr: 64.0, vsrr: 50.0, vstr: 71.0, overall: 50.9, tokens: 10940 },
    { model: 'VISTA-SFT-27B (Ours)', logo: 'logo', group: 'ours', groupLabel: 'VISTA (Ours)', sgmr: 61.0, vc: 58.5, drot: 21.0, fgvgr: 61.0, nfmc: 5.5, ptvr: 24.0, psr: 32.5, omvr: 61.0, vsrr: 48.0, vstr: 64.0, overall: 43.7, tokens: 11556 },
    { model: 'VISTA-RL-9B (Ours)', logo: 'logo', group: 'ours', groupLabel: 'VISTA (Ours)', sgmr: 66.5, vc: 48.5, drot: 26.5, fgvgr: 59.5, nfmc: 3.5, ptvr: 15.5, psr: 38.0, omvr: 57.5, vsrr: 40.5, vstr: 67.5, overall: 42.4, tokens: 11276 },
    { model: 'VISTA-SFT-9B (Ours)', logo: 'logo', group: 'ours', groupLabel: 'VISTA (Ours)', sgmr: 62.5, vc: 38.0, drot: 12.0, fgvgr: 51.5, nfmc: 4.0, ptvr: 15.5, psr: 35.5, omvr: 55.0, vsrr: 37.5, vstr: 64.0, overall: 37.6, tokens: 11415 },
    { model: 'VISTA-OPD-27B (Ours)', logo: 'logo', group: 'ours', groupLabel: 'VISTA (Ours)', sgmr: 63.5, vc: 61.0, drot: 10.5, fgvgr: 24.5, nfmc: 1.0, ptvr: 9.0, psr: 44.0, omvr: 59.0, vsrr: 38.5, vstr: 40.5, overall: 35.2, tokens: 10420 },
    { model: 'VISTA-OPD-9B (Ours)', logo: 'logo', group: 'ours', groupLabel: 'VISTA (Ours)', sgmr: 51.0, vc: 53.5, drot: 3.5, fgvgr: 19.5, nfmc: 0.0, ptvr: 5.5, psr: 24.0, omvr: 49.0, vsrr: 35.0, vstr: 46.0, overall: 28.7, tokens: 10934 },

    // Frontier Proprietary MLLMs
    { model: 'GPT-5.6-Sol', logo: 'openai', group: 'proprietary', groupLabel: 'Proprietary', sgmr: 96.0, vc: 52.5, drot: 63.5, fgvgr: 78.0, nfmc: 64.0, ptvr: 58.0, psr: 76.0, omvr: 65.5, vsrr: 74.0, vstr: 44.5, overall: 67.2, tokens: 4023 },
    { model: 'GPT-6-Sol', logo: 'openai', group: 'proprietary', groupLabel: 'Proprietary', sgmr: 96.0, vc: 57.0, drot: 71.0, fgvgr: 81.5, nfmc: 35.0, ptvr: 58.0, psr: 77.0, omvr: 66.5, vsrr: 69.5, vstr: 54.0, overall: 66.5, tokens: 3497 },
    { model: 'GPT-5.5', logo: 'openai', group: 'proprietary', groupLabel: 'Proprietary', sgmr: 97.0, vc: 43.5, drot: 61.0, fgvgr: 65.0, nfmc: 80.0, ptvr: 53.0, psr: 70.0, omvr: 74.5, vsrr: 13.5, vstr: 13.0, overall: 57.0, tokens: 7013 },
    { model: 'Gemini-3.7-Flash', logo: 'gemini', group: 'proprietary', groupLabel: 'Proprietary', sgmr: 94.0, vc: 54.0, drot: 33.0, fgvgr: 18.0, nfmc: 73.5, ptvr: 54.5, psr: 57.5, omvr: 60.0, vsrr: 15.0, vstr: 14.5, overall: 47.4, tokens: 8979 },
    { model: 'Gemini-3.5-Flash', logo: 'gemini', group: 'proprietary', groupLabel: 'Proprietary', sgmr: 96.0, vc: 43.5, drot: 19.0, fgvgr: 18.5, nfmc: 53.5, ptvr: 51.0, psr: 49.0, omvr: 59.0, vsrr: 16.5, vstr: 8.0, overall: 41.4, tokens: 23652 },
    { model: 'GPT-5.6-Terra', logo: 'openai', group: 'proprietary', groupLabel: 'Proprietary', sgmr: 79.5, vc: 49.0, drot: 32.0, fgvgr: 44.0, nfmc: 23.0, ptvr: 34.5, psr: 55.5, omvr: 52.5, vsrr: 29.0, vstr: 11.0, overall: 41.0, tokens: 4663 },
    { model: 'Claude-Sonnet-5', logo: 'anthropic', group: 'proprietary', groupLabel: 'Proprietary', sgmr: 97.0, vc: 30.0, drot: 29.0, fgvgr: 91.5, nfmc: 5.0, ptvr: 43.5, psr: 45.0, omvr: 47.0, vsrr: 7.0, vstr: 3.0, overall: 39.8, tokens: 16644 },
    { model: 'Claude-Opus-4.8', logo: 'anthropic', group: 'proprietary', groupLabel: 'Proprietary', sgmr: 99.0, vc: 25.0, drot: 17.0, fgvgr: 52.0, nfmc: 34.5, ptvr: 19.5, psr: 40.0, omvr: 44.0, vsrr: 10.0, vstr: 9.0, overall: 35.0, tokens: 9297 },

    // Open-source MLLMs
    { model: 'Kimi-K2.6', logo: 'kimi', group: 'opensource', groupLabel: 'Open-Source', sgmr: 98.5, vc: 34.5, drot: 10.5, fgvgr: 1.0, nfmc: 4.5, ptvr: 16.5, psr: 54.5, omvr: 53.5, vsrr: 6.0, vstr: 4.5, overall: 28.4, tokens: 48105 },
    { model: 'Qwen3.8-27B', logo: 'qwen', group: 'opensource', groupLabel: 'Open-Source', sgmr: 67.5, vc: 49.5, drot: 13.5, fgvgr: 25.5, nfmc: 5.0, ptvr: 21.5, psr: 38.0, omvr: 49.5, vsrr: 9.0, vstr: 5.0, overall: 28.4, tokens: 8343 },
    { model: 'Minimax M3', logo: 'minimax', group: 'opensource', groupLabel: 'Open-Source', sgmr: 96.0, vc: 23.0, drot: 4.0, fgvgr: 0.0, nfmc: 0.5, ptvr: 13.0, psr: 32.5, omvr: 34.0, vsrr: 5.5, vstr: 4.0, overall: 21.3, tokens: 75286 },
    { model: 'Qwen3.5-397B-A17B', logo: 'qwen', group: 'opensource', groupLabel: 'Open-Source', sgmr: 66.0, vc: 45.0, drot: 1.5, fgvgr: 0.0, nfmc: 0.0, ptvr: 7.5, psr: 32.5, omvr: 34.0, vsrr: 5.0, vstr: 3.5, overall: 19.5, tokens: 16646 },
    { model: 'Qwen3.5-27B', logo: 'qwen', group: 'opensource', groupLabel: 'Open-Source', sgmr: 59.5, vc: 31.5, drot: 5.5, fgvgr: 0.0, nfmc: 0.0, ptvr: 9.0, psr: 41.5, omvr: 32.0, vsrr: 5.0, vstr: 10.5, overall: 19.4, tokens: 11826 },
    { model: 'Gemma4-31B', logo: 'gemma_gpt-2', group: 'opensource', groupLabel: 'Open-Source', sgmr: 29.0, vc: 36.0, drot: 3.5, fgvgr: 1.0, nfmc: 1.5, ptvr: 4.0, psr: 23.5, omvr: 34.5, vsrr: 6.5, vstr: 3.5, overall: 14.3, tokens: 2127 },
    { model: 'Qwen3.5-9B', logo: 'qwen', group: 'opensource', groupLabel: 'Open-Source', sgmr: 48.5, vc: 28.5, drot: 0.5, fgvgr: 0.0, nfmc: 0.0, ptvr: 6.0, psr: 22.0, omvr: 25.0, vsrr: 3.5, vstr: 6.0, overall: 14.0, tokens: 12313 },
    { model: 'Gemma4-26B-A4B', logo: 'gemma_gpt-2', group: 'opensource', groupLabel: 'Open-Source', sgmr: 42.0, vc: 36.5, drot: 1.0, fgvgr: 0.0, nfmc: 0.5, ptvr: 3.0, psr: 20.5, omvr: 23.5, vsrr: 2.5, vstr: 1.0, overall: 13.1, tokens: 4664 },
    { model: 'Qwen3-VL-32B', logo: 'qwen', group: 'opensource', groupLabel: 'Open-Source', sgmr: 29.0, vc: 31.5, drot: 2.0, fgvgr: 0.0, nfmc: 0.0, ptvr: 3.5, psr: 18.5, omvr: 29.0, vsrr: 4.5, vstr: 1.5, overall: 11.9, tokens: 8198 },
    { model: 'InternVL3.5-38B', logo: 'internvl', group: 'opensource', groupLabel: 'Open-Source', sgmr: 2.0, vc: 31.0, drot: 0.0, fgvgr: 0.0, nfmc: 0.0, ptvr: 1.0, psr: 12.5, omvr: 10.5, vsrr: 1.5, vstr: 0.0, overall: 5.8, tokens: 7338 },
    { model: 'Qwen2.5-VL-72B', logo: 'qwen', group: 'opensource', groupLabel: 'Open-Source', sgmr: 3.5, vc: 9.0, drot: 0.0, fgvgr: 0.0, nfmc: 0.0, ptvr: 0.0, psr: 14.0, omvr: 23.5, vsrr: 3.0, vstr: 0.0, overall: 5.3, tokens: 1688 },

    // Text-only LLMs
    { model: 'GLM-5.2', logo: 'glm', group: 'textonly', groupLabel: 'Text-only', sgmr: 27.5, vc: 0.5, drot: 0.5, fgvgr: 0.0, nfmc: 0.0, ptvr: 0.0, psr: 25.5, omvr: 19.0, vsrr: 0.5, vstr: 1.5, overall: 7.5, tokens: 13152 },
    { model: 'DeepSeek-V4-Flash', logo: 'deepseek', group: 'textonly', groupLabel: 'Text-only', sgmr: 19.5, vc: 0.0, drot: 0.0, fgvgr: 0.0, nfmc: 0.0, ptvr: 0.5, psr: 28.0, omvr: 17.5, vsrr: 0.0, vstr: 2.0, overall: 6.8, tokens: 27482 }
  ];

  const METRIC_KEYS = ['sgmr', 'vc', 'drot', 'fgvgr', 'nfmc', 'ptvr', 'psr', 'omvr', 'vsrr', 'vstr', 'overall'];

  const lbTable = document.getElementById('s2bench-leaderboard');
  if (lbTable) {
    const tbody = lbTable.querySelector('tbody');
    const headers = Array.from(lbTable.querySelectorAll('th.sortable'));
    const filterButtons = Array.from(document.querySelectorAll('[data-lb-filter]'));

    let activeFilter = 'all';
    let sortKey = 'overall';
    let sortDir = 'desc';

    const badgeClassMap = {
      ours: 'badge-ours',
      proprietary: 'badge-prop',
      opensource: 'badge-open',
      textonly: 'badge-text'
    };

    const getTopTwo = (rows, key) => {
      const vals = Array.from(new Set(rows.map((r) => r[key]))).sort((a, b) => b - a);
      return { best: vals[0], second: vals.length > 1 ? vals[1] : null };
    };

    const renderLeaderboard = () => {
      let rows = activeFilter === 'all'
        ? LEADERBOARD_DATA.slice()
        : LEADERBOARD_DATA.filter((r) => r.group === activeFilter);

      rows.sort((a, b) => {
        const va = a[sortKey];
        const vb = b[sortKey];
        if (typeof va === 'string') {
          return sortDir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va);
        }
        if (va === vb) return b.overall - a.overall;
        return sortDir === 'asc' ? va - vb : vb - va;
      });

      const topMap = {};
      METRIC_KEYS.forEach((k) => {
        topMap[k] = getTopTwo(rows, k);
      });

      tbody.innerHTML = rows.map((r, idx) => {
        const rank = idx + 1;
        const rowClass = r.group === 'ours' ? 'ours-row' : '';
        const badgeCls = badgeClassMap[r.group] || 'badge-open';

        const metricCells = METRIC_KEYS.map((k) => {
          const val = r[k];
          const isSorted = sortKey === k ? 'is-sorted-col' : '';
          let cls = '';
          if (rows.length >= 2) {
            if (val === topMap[k].best) cls = 'score-best';
            else if (val === topMap[k].second) cls = 'score-second';
          }
          const formatted = val.toFixed(1);
          const inner = k === 'overall' ? `<strong>${formatted}</strong>` : formatted;
          return `<td class="${isSorted}"><span class="${cls}">${inner}</span></td>`;
        }).join('');

        const tokSorted = sortKey === 'tokens' ? 'is-sorted-col' : '';

        return `
          <tr class="${rowClass}">
            <td>${rank}</td>
            <td class="text-left">
              <span class="model-cell">
                <img src="static/images/model_logos/${r.logo}.png" alt="${r.model}" class="model-logo">
                <span>${r.model}</span>
              </span>
            </td>
            <td><span class="type-badge ${badgeCls}">${r.groupLabel}</span></td>
            ${metricCells}
            <td class="${tokSorted}">${r.tokens.toLocaleString()}</td>
          </tr>
        `;
      }).join('');

      headers.forEach((th) => {
        const key = th.dataset.sortKey;
        const ind = th.querySelector('.sort-indicator');
        if (key === sortKey) {
          th.classList.add('is-sorted');
          if (ind) ind.textContent = sortDir === 'desc' ? '▼' : '▲';
        } else {
          th.classList.remove('is-sorted');
          if (ind) ind.textContent = '⇅';
        }
      });
    };

    headers.forEach((th) => {
      th.addEventListener('click', () => {
        const key = th.dataset.sortKey;
        if (sortKey === key) {
          sortDir = sortDir === 'desc' ? 'asc' : 'desc';
        } else {
          sortKey = key;
          sortDir = key === 'model' || key === 'tokens' ? 'asc' : 'desc';
        }
        renderLeaderboard();
      });
    });

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.lbFilter;
        filterButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
        renderLeaderboard();
      });
    });

    renderLeaderboard();
  }

  // 3. Generic Carousels (supports synced external tabs / task cards)
  document.querySelectorAll('[data-carousel]').forEach((carousel) => {
    const id = carousel.dataset.carousel;
    const track = carousel.querySelector('.case-carousel-track');
    const slides = Array.from(carousel.querySelectorAll('.case-slide'));
    const dots = Array.from(carousel.querySelectorAll('.case-dot'));
    const prev = carousel.querySelector('.case-nav-prev');
    const next = carousel.querySelector('.case-nav-next');
    const externalTriggers = Array.from(document.querySelectorAll(`[data-carousel-target="${id}"]`));
    let index = 0;

    const render = () => {
      track.style.transform = `translateX(-${index * 100}%)`;
      slides.forEach((slide, i) => slide.classList.toggle('is-active', i === index));
      dots.forEach((dot, i) => dot.classList.toggle('is-active', i === index));
      externalTriggers.forEach((el) => {
        el.classList.toggle('is-active', Number(el.dataset.slideIndex) === index);
      });
    };

    const goTo = (i) => {
      index = (i + slides.length) % slides.length;
      render();
    };

    if (prev) prev.addEventListener('click', () => goTo(index - 1));
    if (next) next.addEventListener('click', () => goTo(index + 1));
    dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));
    externalTriggers.forEach((el) => {
      el.addEventListener('click', () => goTo(Number(el.dataset.slideIndex)));
    });

    render();
  });

  // 4. Deep-Dive Analysis Tabs
  const analysisButtons = Array.from(document.querySelectorAll('[data-analysis-tab]'));
  const analysisPanels = Array.from(document.querySelectorAll('[data-analysis-panel]'));
  analysisButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.analysisTab;
      analysisButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
      analysisPanels.forEach((p) => p.classList.toggle('is-active', p.dataset.analysisPanel === target));
    });
  });

  // 5. Image Lightbox Modal (click any .zoomable-img to inspect full resolution)
  const lightbox = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  const closeLightbox = () => {
    if (lightbox) lightbox.classList.remove('is-open');
  };

  if (lightbox && lightboxImg) {
    document.querySelectorAll('.zoomable-img').forEach((img) => {
      img.addEventListener('click', () => {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt || '';
        if (lightboxCaption) {
          lightboxCaption.textContent = img.dataset.caption || img.alt || '';
        }
        lightbox.classList.add('is-open');
      });
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });
  }

  // 6. BibTeX Copy Button
  const copyBtn = document.getElementById('copy-bibtex-btn');
  const bibtexCode = document.getElementById('bibtex-code');
  if (copyBtn && bibtexCode) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(bibtexCode.innerText.trim());
        const oldText = copyBtn.innerHTML;
        copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied';
        setTimeout(() => {
          copyBtn.innerHTML = oldText;
        }, 1800);
      } catch (_) {
        // Fallback selection
        const range = document.createRange();
        range.selectNodeContents(bibtexCode);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
    });
  }
});
