/* ============================================================
   Efficient Hallucination Detection — Main JS
   Chart.js, interactions, BibTeX copy, scroll animations
   ============================================================ */

// ─── More Works Dropdown ─────────────────────────────────────
(function () {
  const btn = document.getElementById('moreWorksBtn');
  const dropdown = document.getElementById('moreWorksDropdown');
  if (!btn || !dropdown) return;

  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    const open = dropdown.classList.toggle('is-active');
    btn.setAttribute('aria-expanded', String(open));
  });

  document.addEventListener('click', function (e) {
    if (!dropdown.contains(e.target) && e.target !== btn) {
      dropdown.classList.remove('is-active');
      btn.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      dropdown.classList.remove('is-active');
      btn.setAttribute('aria-expanded', 'false');
    }
  });
})();

// ─── Scroll-to-top ───────────────────────────────────────────
(function () {
  const btn = document.getElementById('scroll-top');
  if (!btn) return;
  window.addEventListener('scroll', function () {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

// ─── Intersection Observer — fade-in elements ────────────────
(function () {
  const targets = document.querySelectorAll('.fade-target');
  if (!targets.length) return;
  const obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  targets.forEach(function (el) { obs.observe(el); });
})();

// ─── BibTeX raw text for clipboard ───────────────────────────
const BIBTEX_RAW = `@inproceedings{sun2026efficienthallucination,
  title     = {Efficient Hallucination Detection: Adaptive {Bayesian} Estimation
               of Semantic Entropy with Guided Semantic Exploration},
  author    = {Sun, Qiyao and Li, Xingming and He, Xixiang and Cheng, Ao and
               Ji, Xuanyu and Lu, Hailun and Huang, Runke and Hu, Qingyong},
  booktitle = {Proceedings of the AAAI Conference on Artificial Intelligence},
  year      = {2026},
  note      = {Oral Presentation}
}`;

// ─── Copy BibTeX ─────────────────────────────────────────────
(function () {
  const btn = document.getElementById('copy-bibtex');
  if (!btn) return;
  btn.addEventListener('click', function () {
    navigator.clipboard.writeText(BIBTEX_RAW).then(function () {
      btn.classList.add('copied');
      btn.innerHTML = '<i class="fas fa-check"></i> Copied!';
      setTimeout(function () {
        btn.classList.remove('copied');
        btn.innerHTML = '<i class="fas fa-copy"></i> Copy';
      }, 2500);
    }).catch(function () {
      // fallback
      const ta = document.createElement('textarea');
      ta.value = BIBTEX_RAW;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      btn.classList.add('copied');
      btn.innerHTML = '<i class="fas fa-check"></i> Copied!';
      setTimeout(function () {
        btn.classList.remove('copied');
        btn.innerHTML = '<i class="fas fa-copy"></i> Copy';
      }, 2500);
    });
  });
})();

// ─── GLightbox ───────────────────────────────────────────────
if (typeof GLightbox !== 'undefined') {
  GLightbox({ selector: '.glightbox', touchNavigation: true, loop: true });
}

// ─── Chart Data (Llama-3.1-8B, N=1..10) ─────────────────────
const CHART_DATA = {
  coqa: {
    SAR:     [0.625, 0.655, 0.672, 0.687, 0.698, 0.707, 0.714, 0.720, 0.724, 0.725],
    SE:      [0.500, 0.699, 0.707, 0.751, 0.756, 0.757, 0.758, 0.759, 0.760, 0.763],
    SE_SDLG: [0.500, 0.710, 0.733, 0.746, 0.769, 0.777, 0.781, 0.783, 0.784, 0.784],
    Ours:    [0.668, 0.738, 0.768, 0.786, 0.799, 0.809, 0.817, 0.823, 0.828, 0.832]
  },
  triviaqa: {
    SAR:     [0.702, 0.728, 0.743, 0.754, 0.763, 0.770, 0.776, 0.780, 0.784, 0.787],
    SE:      [0.500, 0.759, 0.800, 0.851, 0.866, 0.878, 0.883, 0.884, 0.885, 0.896],
    SE_SDLG: [0.500, 0.741, 0.823, 0.851, 0.868, 0.879, 0.886, 0.886, 0.888, 0.905],
    Ours:    [0.765, 0.855, 0.885, 0.902, 0.913, 0.922, 0.928, 0.933, 0.937, 0.940]
  },
  truthfulqa: {
    SAR:     [0.638, 0.661, 0.687, 0.690, 0.700, 0.708, 0.714, 0.719, 0.723, 0.726],
    SE:      [0.500, 0.642, 0.693, 0.722, 0.741, 0.755, 0.765, 0.773, 0.779, 0.783],
    SE_SDLG: [0.500, 0.655, 0.705, 0.733, 0.750, 0.763, 0.772, 0.779, 0.784, 0.788],
    Ours:    [0.682, 0.753, 0.785, 0.805, 0.818, 0.828, 0.836, 0.842, 0.847, 0.851]
  },
  simpleqa: {
    SAR:     [0.615, 0.652, 0.678, 0.698, 0.714, 0.727, 0.737, 0.745, 0.752, 0.757],
    SE:      [0.500, 0.825, 0.877, 0.911, 0.930, 0.930, 0.932, 0.929, 0.933, 0.941],
    SE_SDLG: [0.500, 0.830, 0.897, 0.911, 0.934, 0.934, 0.935, 0.938, 0.940, 0.942],
    Ours:    [0.702, 0.913, 0.921, 0.934, 0.942, 0.943, 0.943, 0.945, 0.944, 0.945]
  }
};

const DATASET_LABELS = {
  triviaqa: 'TriviaQA',
  coqa: 'CoQA',
  truthfulqa: 'TruthfulQA',
  simpleqa: 'SimpleQA'
};

// ─── AUROC Chart ─────────────────────────────────────────────
let aurochChart = null;
let currentDataset = 'triviaqa';

function buildChart(dataset) {
  const ctx = document.getElementById('auroc-chart');
  if (!ctx) return;
  const d = CHART_DATA[dataset];
  const labels = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  const datasets = [
    {
      label: 'SAR',
      data: d.SAR,
      borderColor: '#94a3b8',
      backgroundColor: 'rgba(148,163,184,0.08)',
      borderWidth: 2,
      pointRadius: 3,
      pointHoverRadius: 5,
      tension: 0.35
    },
    {
      label: 'SE',
      data: d.SE,
      borderColor: '#f59e0b',
      backgroundColor: 'rgba(245,158,11,0.08)',
      borderWidth: 2,
      pointRadius: 3,
      pointHoverRadius: 5,
      tension: 0.35
    },
    {
      label: 'SE-SDLG',
      data: d.SE_SDLG,
      borderColor: '#10b981',
      backgroundColor: 'rgba(16,185,129,0.08)',
      borderWidth: 2,
      pointRadius: 3,
      pointHoverRadius: 5,
      tension: 0.35
    },
    {
      label: 'Ours',
      data: d.Ours,
      borderColor: '#2563eb',
      backgroundColor: 'rgba(37,99,235,0.12)',
      borderWidth: 3.5,
      pointRadius: 5,
      pointHoverRadius: 7,
      fill: true,
      tension: 0.35,
      pointBackgroundColor: '#2563eb',
      pointBorderColor: '#fff',
      pointBorderWidth: 2
    }
  ];

  if (aurochChart) { aurochChart.destroy(); }

  aurochChart = new Chart(ctx, {
    type: 'line',
    data: { labels, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: {
          position: 'top',
          labels: {
            font: { family: 'Inter', size: 13, weight: '600' },
            padding: 16,
            usePointStyle: true,
            pointStyleWidth: 14
          }
        },
        title: {
          display: true,
          text: 'AUROC vs. Sampling Budget N — Llama-3.1-8B / ' + DATASET_LABELS[dataset],
          font: { family: 'Inter', size: 14, weight: '700' },
          color: '#1e293b',
          padding: { bottom: 16 }
        },
        tooltip: {
          backgroundColor: 'rgba(15,23,42,0.92)',
          titleFont: { family: 'Inter', size: 12, weight: '700' },
          bodyFont: { family: 'Inter', size: 12 },
          padding: 12,
          cornerRadius: 8,
          callbacks: {
            label: function (ctx) {
              return ' ' + ctx.dataset.label + ': ' + ctx.parsed.y.toFixed(3);
            }
          }
        }
      },
      scales: {
        x: {
          title: {
            display: true,
            text: 'Sampling Budget N',
            font: { family: 'Inter', size: 12, weight: '600' },
            color: '#64748b'
          },
          grid: { color: '#f1f5f9' },
          ticks: { font: { family: 'Inter', size: 11 }, color: '#64748b' }
        },
        y: {
          title: {
            display: true,
            text: 'AUROC',
            font: { family: 'Inter', size: 12, weight: '600' },
            color: '#64748b'
          },
          min: 0.45,
          max: 1.00,
          grid: { color: '#f1f5f9' },
          ticks: {
            font: { family: 'Inter', size: 11 },
            color: '#64748b',
            callback: function (v) { return v.toFixed(2); }
          }
        }
      }
    }
  });
}

// Chart tabs
(function () {
  document.querySelectorAll('.chart-tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      document.querySelectorAll('.chart-tab').forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');
      currentDataset = tab.dataset.dataset;
      buildChart(currentDataset);
    });
  });
  buildChart('triviaqa');
})();

// ─── Results Table Data ───────────────────────────────────────
const TABLE_DATA = {
  2: [
    // [model, dataset, P(True), SAR, SE, SE_SDLG, Ours]
    ['Llama-2-7B',        'CoQA',       .468, .591, .609, .618, .695],
    ['Llama-2-7B',        'TriviaQA',   .488, .708, .710, .724, .835],
    ['Llama-2-7B',        'TruthfulQA', .509, .598, .621, .635, .732],
    ['Llama-2-7B',        'SimpleQA',   .521, .721, .796, .891, .895],
    ['Llama-3.1-8B',      'CoQA',       .568, .655, .699, .648, .738],
    ['Llama-3.1-8B',      'TriviaQA',   .714, .728, .759, .741, .855],
    ['Llama-3.1-8B',      'TruthfulQA', .633, .661, .642, .655, .753],
    ['Llama-3.1-8B',      'SimpleQA',   .655, .652, .825, .830, .913],
    ['Mistral-Small-24B', 'CoQA',       .618, .643, .658, .669, .762],
    ['Mistral-Small-24B', 'TriviaQA',   .624, .641, .689, .703, .872],
    ['Mistral-Small-24B', 'TruthfulQA', .597, .622, .661, .673, .773],
    ['Mistral-Small-24B', 'SimpleQA',   .668, .645, .725, .737, .772],
  ],
  5: [
    ['Llama-2-7B',        'CoQA',       .468, .627, .683, .688, .748],
    ['Llama-2-7B',        'TriviaQA',   .488, .741, .795, .827, .897],
    ['Llama-2-7B',        'TruthfulQA', .509, .632, .713, .724, .795],
    ['Llama-2-7B',        'SimpleQA',   .521, .768, .930, .956, .959],
    ['Llama-3.1-8B',      'CoQA',       .568, .648, .756, .769, .799],
    ['Llama-3.1-8B',      'TriviaQA',   .714, .563, .866, .850, .913],
    ['Llama-3.1-8B',      'TruthfulQA', .633, .603, .741, .750, .818],
    ['Llama-3.1-8B',      'SimpleQA',   .655, .614, .930, .934, .942],
    ['Mistral-Small-24B', 'CoQA',       .618, .660, .758, .765, .825],
    ['Mistral-Small-24B', 'TriviaQA',   .624, .778, .790, .817, .928],
    ['Mistral-Small-24B', 'TruthfulQA', .597, .663, .765, .772, .839],
    ['Mistral-Small-24B', 'SimpleQA',   .668, .681, .868, .873, .871],
  ]
};

function buildTable(budget) {
  const tbody = document.getElementById('results-tbody');
  if (!tbody) return;
  const rows = TABLE_DATA[budget];
  let html = '';
  let prevModel = '';

  rows.forEach(function (row) {
    const [model, dataset, pTrue, sar, se, sesdlg, ours] = row;

    if (model !== prevModel) {
      html += `<tr class="group-header"><td colspan="7">${model}</td></tr>`;
      prevModel = model;
    }

    // find max across last 5 columns
    const vals = [pTrue, sar, se, sesdlg, ours];
    const maxVal = Math.max(...vals);

    function cell(v, isOurs) {
      const isBest = Math.abs(v - maxVal) < 0.0001;
      const cls = (isOurs ? 'ours-col' : '') + (isBest ? ' best' : '');
      return `<td class="${cls.trim()}">${v.toFixed(3)}</td>`;
    }

    html += `<tr>
      <td class="model-cell" style="display:none">${model}</td>
      <td style="padding-left:1.5rem;color:var(--text-muted)">${dataset}</td>
      ${cell(pTrue, false)}
      ${cell(sar, false)}
      ${cell(se, false)}
      ${cell(sesdlg, false)}
      ${cell(ours, true)}
    </tr>`;
  });

  tbody.innerHTML = html;
}

// Table tabs
(function () {
  document.querySelectorAll('.table-tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      document.querySelectorAll('.table-tab').forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');
      buildTable(parseInt(tab.dataset.budget));
    });
  });
  buildTable(2);
})();

// ─── Stats Counter Animation ─────────────────────────────────
(function () {
  const statsSection = document.getElementById('stats');
  if (!statsSection) return;
  let animated = false;

  const obs = new IntersectionObserver(function (entries) {
    if (entries[0].isIntersecting && !animated) {
      animated = true;
      // Animate the "50" in "~50%"
      animateCount(
        statsSection.querySelector('[data-target="50"]'),
        0, 50, 1200,
        function (v) { return '<span>~</span>' + Math.round(v) + '<span>%</span>'; }
      );
      // Animate "12.6"
      animateCount(
        statsSection.querySelector('[data-decimal="12.6"]'),
        0, 12.6, 1400,
        function (v) { return v.toFixed(1) + '<span>%</span>'; }
      );
    }
  }, { threshold: 0.5 });
  obs.observe(statsSection);

  function animateCount(el, from, to, duration, fmt) {
    if (!el) return;
    const start = performance.now();
    function step(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.innerHTML = fmt(from + (to - from) * eased);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
})();
