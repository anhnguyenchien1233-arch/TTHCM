// Logic game ôn tập & bộ chấm điểm tự luận tự động thang 10
const SECTIONS = DATA.sections;
    const QUESTIONS = DATA.questions;
    const Q_BY_ID = Object.fromEntries(QUESTIONS.map(q => [q.id, q]));

    const TYPE_META = {
      mcq:       { label: 'Trắc nghiệm',       icon: '📝', badge: 'bg-[#EFF6FF] text-[#1D4ED8]' },
      quote:     { label: 'Liên kết câu nói',  icon: '💬', badge: 'bg-[#FEF3C7] text-[#92400E]' },
      truefalse: { label: 'Đúng / Sai',        icon: '⚖️', badge: 'bg-[#F3E8FF] text-[#6B21A8]' },
      fill:      { label: 'Điền từ khóa',      icon: '🔑', badge: 'bg-[#ECFDF5] text-[#065F46]' },
      match:     { label: 'Ghép cặp',          icon: '🧩', badge: 'bg-[#FFEDD5] text-[#9A3412]' },
      essay:     { label: 'Tự luận nhanh',     icon: '✍️', badge: 'bg-[#FEE2E2] text-[#991B1B]' }
    };

    const STORE_KEY = 'tthcm_100_quiz_state_v1';
    const defaultState = {
      answers: {}, // { [id]: { correct: bool, userChoice: any, revealed: bool } }
      starred: [],
      xp: 0,
      streak: 0,
      bestStreak: 0,
      sound: true
    };

    function loadState() {
      try {
        const raw = localStorage.getItem(STORE_KEY);
        if (!raw) return structuredClone(defaultState);
        const parsed = JSON.parse(raw);
        return { ...structuredClone(defaultState), ...parsed };
      } catch (e) {
        return structuredClone(defaultState);
      }
    }
    function saveState() {
      try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
    }

    let state = loadState();
    let currentTab = 'home';
    let sessionQueue = QUESTIONS.map(q => q.id);
    let sessionTitle = 'Hành trình 100 câu';
    let sessionIndex = 0;
    let sessionSection = 0;
    let sessionTypeFilter = 'all';
    let matchState = null; // per-question ephemeral matching state
    let essayDrafts = {};

    // Web Audio API subtle synth
    let audioCtx = null;
    function playTone(kind) {
      if (!state.sound) return;
      try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        if (kind === 'correct') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(523.25, now);
          osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.12);
          gain.gain.setValueAtTime(0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
          osc.start(now); osc.stop(now + 0.26);
        } else if (kind === 'wrong') {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(240, now);
          osc.frequency.exponentialRampToValueAtTime(170, now + 0.18);
          gain.gain.setValueAtTime(0.07, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
          osc.start(now); osc.stop(now + 0.25);
        } else if (kind === 'click') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(420, now);
          gain.gain.setValueAtTime(0.03, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
          osc.start(now); osc.stop(now + 0.07);
        }
      } catch (e) {}
    }

    function showToast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.classList.remove('hidden');
      clearTimeout(showToast._t);
      showToast._t = setTimeout(() => el.classList.add('hidden'), 2400);
    }

    function normalizeVN(str) {
      return (str || '')
        .toLowerCase()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/[.,;:!?'"“”‘’()–—-]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    }

    function escapeHTML(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function getLevelInfo(xp) {
      if (xp < 150) return 'Cấp 1 • Tân binh';
      if (xp < 350) return 'Cấp 2 • Nắm cốt lõi';
      if (xp < 650) return 'Cấp 3 • Hiểu bản chất';
      if (xp < 950) return 'Cấp 4 • Chắc tự luận';
      return 'Cấp 5 • Cao thủ TTHCM';
    }

    function setTab(tab) {
      currentTab = tab;
      ['home', 'play', 'bank', 'quotes'].forEach(t => {
        document.getElementById('view-' + t).classList.toggle('hidden', t !== tab);
      });
      document.querySelectorAll('.nav-tab').forEach(btn => {
        const active = btn.dataset.tab === tab;
        btn.className = 'nav-tab px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition ' +
          (active ? 'bg-white text-[#9B1C1C] shadow-sm' : 'text-[#57534E] hover:text-[#1F2937]');
      });
      if (tab === 'home') renderHome();
      if (tab === 'play') renderQuestion();
      if (tab === 'bank') renderBank();
      if (tab === 'quotes') renderQuotes();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function renderHome() {
      const doneIds = Object.keys(state.answers);
      const doneCount = doneIds.length;
      const correctCount = doneIds.filter(id => state.answers[id].correct).length;
      const acc = doneCount ? Math.round((correctCount / doneCount) * 100) : 0;
      const pct = Math.round((doneCount / QUESTIONS.length) * 100);

      document.getElementById('statDone').textContent = `${doneCount}/${QUESTIONS.length}`;
      document.getElementById('statAcc').textContent = `${acc}%`;
      document.getElementById('statXP').textContent = `${state.xp} XP`;
      document.getElementById('statLevel').textContent = getLevelInfo(state.xp);
      document.getElementById('statStreak').textContent = `${state.streak} 🔥`;
      document.getElementById('statPctText').textContent = `${pct}%`;
      document.getElementById('overallBar').style.width = `${pct}%`;

      document.getElementById('modeQuoteCount').textContent = `${QUESTIONS.filter(q => q.type === 'quote').length} câu`;
      document.getElementById('modeEssayCount').textContent = `${QUESTIONS.filter(q => q.type === 'essay').length} câu`;
      const reviewIds = new Set([...state.starred, ...doneIds.filter(id => !state.answers[id].correct).map(Number)]);
      document.getElementById('modeReviewCount').textContent = `${reviewIds.size} câu`;

      const grid = document.getElementById('sectionsGrid');
      grid.innerHTML = SECTIONS.map(sec => {
        const qs = QUESTIONS.filter(q => q.sec === sec.id);
        const done = qs.filter(q => state.answers[q.id]).length;
        const ok = qs.filter(q => state.answers[q.id]?.correct).length;
        const p = Math.round((done / qs.length) * 100);
        return `
          <button data-sec="${sec.id}" class="sec-card card p-4 text-left hover:border-[#9B1C1C] hover:-translate-y-0.5 transition flex flex-col gap-2">
            <div class="flex items-start justify-between gap-2">
              <div class="font-bold text-sm sm:text-base text-[#1F2937]">${escapeHTML(sec.title)}</div>
              <span class="shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#F3ECE2] text-[#57534E]">${done}/${qs.length}</span>
            </div>
            <div class="text-[11px] font-semibold text-[#B45309]">${escapeHTML(sec.note)}</div>
            <p class="text-xs text-[#57534E] leading-relaxed">${escapeHTML(sec.desc)}</p>
            <div class="mt-auto pt-1 space-y-1">
              <div class="w-full h-1.5 bg-[#EFE6D8] rounded-full overflow-hidden">
                <div class="h-full bg-gradient-to-r from-[#B91C1C] to-[#D97706] rounded-full transition-all" style="width:${p}%"></div>
              </div>
              <div class="flex justify-between text-[11px] text-[#78716C]">
                <span>Đã làm ${p}%</span>
                <span>Đúng: ${ok}</span>
              </div>
            </div>
          </button>
        `;
      }).join('');

      grid.querySelectorAll('.sec-card').forEach(btn => {
        btn.addEventListener('click', () => startSection(Number(btn.dataset.sec)));
      });
    }

    function startMode(mode) {
      playTone('click');
      sessionSection = 0;
      sessionTypeFilter = 'all';
      if (mode === 'all') {
        sessionQueue = QUESTIONS.map(q => q.id);
        sessionTitle = 'Hành trình 100 câu';
        const firstTodo = sessionQueue.findIndex(id => !state.answers[id]);
        sessionIndex = firstTodo >= 0 ? firstTodo : 0;
      } else if (mode === 'shuffle15') {
        const pool = [...QUESTIONS].sort(() => Math.random() - 0.5).slice(0, 15);
        sessionQueue = pool.map(q => q.id);
        sessionTitle = 'Thi thử nhanh (15 câu ngẫu nhiên)';
        sessionIndex = 0;
      } else if (mode === 'quote') {
        sessionQueue = QUESTIONS.filter(q => q.type === 'quote').map(q => q.id);
        sessionTitle = 'Đấu trường Trích dẫn của Bác';
        sessionIndex = 0;
      } else if (mode === 'essay') {
        sessionQueue = QUESTIONS.filter(q => q.type === 'essay').map(q => q.id);
        sessionTitle = 'Luyện Tự luận & Dàn ý chuẩn (8 phần)';
        sessionIndex = 0;
      } else if (mode === 'match_fill') {
        sessionQueue = QUESTIONS.filter(q => q.type === 'match' || q.type === 'fill').map(q => q.id);
        sessionTitle = 'Ghép cặp & Từ khóa vàng';
        sessionIndex = 0;
      } else if (mode === 'review') {
        const wrongIds = Object.keys(state.answers).filter(id => !state.answers[id].correct).map(Number);
        const ids = Array.from(new Set([...state.starred, ...wrongIds])).sort((a, b) => a - b);
        if (!ids.length) {
          showToast('Bạn chưa có câu sai hay câu gắn sao nào — tuyệt vời!');
          return;
        }
        sessionQueue = ids;
        sessionTitle = `Sửa câu sai & Đã gắn sao (${ids.length} câu)`;
        sessionIndex = 0;
      }
      matchState = null;
      setTab('play');
    }

    function startSection(secId) {
      playTone('click');
      const sec = SECTIONS.find(s => s.id === secId);
      sessionSection = secId;
      sessionTypeFilter = 'all';
      sessionQueue = QUESTIONS.filter(q => q.sec === secId).map(q => q.id);
      sessionTitle = sec ? sec.title : `Phần ${secId}`;
      sessionIndex = 0;
      matchState = null;
      setTab('play');
    }

    function startSingleQuestion(id) {
      sessionSection = 0;
      sessionQueue = QUESTIONS.map(q => q.id);
      sessionTitle = 'Hành trình 100 câu';
      sessionIndex = Math.max(0, sessionQueue.indexOf(id));
      matchState = null;
      setTab('play');
    }

    function recordAnswer(id, isCorrect, userChoice = null) {
      const prev = state.answers[id];
      state.answers[id] = { correct: isCorrect, userChoice, revealed: true };
      if (!prev) {
        if (isCorrect) {
          state.streak += 1;
          state.bestStreak = Math.max(state.bestStreak, state.streak);
          state.xp += 10 + Math.min(state.streak, 5) * 2;
        } else {
          state.streak = 0;
          state.xp += 2;
        }
      } else {
        if (isCorrect && !prev.correct) {
          state.streak += 1;
          state.xp += 8;
        } else if (!isCorrect) {
          state.streak = 0;
        }
      }
      saveState();
      playTone(isCorrect ? 'correct' : 'wrong');
      updateHUD();
    }

    function updateHUD() {
      const qId = sessionQueue[sessionIndex];
      document.getElementById('sessionTitle').textContent = sessionTitle;
      document.getElementById('hudProgress').textContent = `Câu ${sessionIndex + 1} / ${sessionQueue.length}`;
      document.getElementById('hudStreak').textContent = `${state.streak} 🔥`;
      const pct = Math.round(((sessionIndex + 1) / Math.max(sessionQueue.length, 1)) * 100);
      document.getElementById('sessionBar').style.width = `${pct}%`;

      const starred = state.starred.includes(qId);
      const starBtn = document.getElementById('starBtn');
      starBtn.textContent = starred ? '★ Đã lưu sao' : '☆ Lưu sao';
      starBtn.className = starred
        ? 'px-2.5 py-1 rounded-full border border-[#F59E0B] bg-[#FEF3C7] text-[#92400E] font-semibold'
        : 'px-2.5 py-1 rounded-full border border-[#E7DED2] hover:bg-[#FFFBEB] text-[#78716C]';

      document.getElementById('prevBtn').disabled = sessionIndex <= 0;
      document.getElementById('nextBtn').textContent = sessionIndex >= sessionQueue.length - 1 ? 'Hoàn thành ✓' : 'Câu tiếp →';
    }

    function renderFilterRow() {
      const row = document.getElementById('playFilterRow');
      if (sessionSection === 0 && !sessionTitle.startsWith('Hành trình')) {
        row.innerHTML = '';
        return;
      }
      const types = ['all', 'mcq', 'quote', 'truefalse', 'fill', 'match', 'essay'];
      row.innerHTML = types.map(t => {
        const label = t === 'all' ? 'Tất cả dạng' : `${TYPE_META[t].icon} ${TYPE_META[t].label}`;
        const active = sessionTypeFilter === t;
        return `<button data-ftype="${t}" class="px-2.5 py-1 rounded-full border transition font-medium ${active ? 'bg-[#9B1C1C] text-white border-[#9B1C1C]' : 'bg-white text-[#57534E] border-[#E7DED2] hover:border-[#B45309]'}">${label}</button>`;
      }).join('');
      row.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
          sessionTypeFilter = btn.dataset.ftype;
          const base = sessionSection ? QUESTIONS.filter(q => q.sec === sessionSection) : QUESTIONS;
          const filtered = sessionTypeFilter === 'all' ? base : base.filter(q => q.type === sessionTypeFilter);
          if (!filtered.length) {
            showToast('Phần này không có dạng câu hỏi đó.');
            return;
          }
          sessionQueue = filtered.map(q => q.id);
          sessionIndex = 0;
          matchState = null;
          renderQuestion();
        });
      });
    }

    function gradeEssay(q, text) {
      const norm = normalizeVN(text);
      const wordCount = norm ? norm.split(/\s+/).length : 0;
      const results = (q.rubric || []).map(crit => {
        const hitGroups = [];
        const missedGroups = [];
        crit.groups.forEach(group => {
          const found = group.find(kw => norm.includes(normalizeVN(kw)));
          if (found) hitGroups.push(found);
          else missedGroups.push(group[0]);
        });
        const need = crit.minHits || 1;
        const ratio = Math.min(1, hitGroups.length / need);
        const earned = Math.round(crit.points * ratio * 10) / 10;
        const status = ratio >= 1 ? 'full' : (ratio > 0 ? 'partial' : 'miss');
        return { label: crit.label, points: crit.points, earned, status, hitGroups, missedGroups, feedback: crit.feedback };
      });
      const totalRaw = results.reduce((s, r) => s + r.earned, 0);
      const maxPts = results.reduce((s, r) => s + r.points, 0) || 10;
      const score = Math.round((totalRaw / maxPts) * 100) / 10;
      let rank = 'Cần bổ sung thêm ý chính';
      if (score >= 8.5) rank = 'Xuất sắc! Đủ ý tự luận';
      else if (score >= 7.0) rank = 'Khá tốt! Nắm chắc khung bài';
      else if (score >= 5.0) rank = 'Đạt mức cơ bản — nên bổ sung ý thiếu';
      return { score, rank, wordCount, results, text };
    }

    function renderEssayGradeCard(grade) {
      if (!grade) return '';
      const pct = Math.min(100, Math.round(grade.score * 10));
      const color = grade.score >= 8.5 ? 'emerald' : (grade.score >= 7.0 ? 'blue' : (grade.score >= 5.0 ? 'amber' : 'rose'));
      const barMap = {
        emerald: 'from-[#059669] to-[#10B981]',
        blue: 'from-[#2563EB] to-[#3B82F6]',
        amber: 'from-[#D97706] to-[#F59E0B]',
        rose: 'from-[#DC2626] to-[#F43F5E]'
      };
      const badgeMap = {
        emerald: 'bg-[#D1FAE5] text-[#065F46]',
        blue: 'bg-[#DBEAFE] text-[#1E40AF]',
        amber: 'bg-[#FEF3C7] text-[#92400E]',
        rose: 'bg-[#FEE2E2] text-[#991B1B]'
      };
      return `
        <div class="rounded-2xl border border-[#D6C7B2] bg-white p-4 sm:p-5 space-y-4 fade-in">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="text-xs font-semibold text-[#78716C] uppercase tracking-wide">Kết quả chấm tự động (${grade.wordCount} từ)</div>
              <div class="text-2xl sm:text-3xl font-extrabold text-[#1F2937] mt-0.5">${grade.score.toFixed(1)} <span class="text-base font-semibold text-[#78716C]">/ 10 điểm</span></div>
            </div>
            <span class="px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold ${badgeMap[color]}">${escapeHTML(grade.rank)}</span>
          </div>
          <div class="w-full h-2.5 bg-[#EFE6D8] rounded-full overflow-hidden">
            <div class="h-full bg-gradient-to-r ${barMap[color]} rounded-full transition-all duration-500" style="width:${pct}%"></div>
          </div>
          <div class="space-y-2.5">
            ${grade.results.map(r => {
              const icon = r.status === 'full' ? '✅' : (r.status === 'partial' ? '🟡' : '❌');
              const boxCls = r.status === 'full' ? 'bg-[#ECFDF5] border-[#A7F3D0]' : (r.status === 'partial' ? 'bg-[#FFFBEB] border-[#FCD34D]' : 'bg-[#FEF2F2] border-[#FECACA]');
              return `
                <div class="rounded-xl border ${boxCls} p-3 text-xs sm:text-sm space-y-1">
                  <div class="flex items-start justify-between gap-2">
                    <span class="font-bold text-[#1F2937]">${icon} ${escapeHTML(r.label)}</span>
                    <span class="shrink-0 font-extrabold text-[#44403C]">${r.earned.toFixed(1)}/${r.points.toFixed(1)}đ</span>
                  </div>
                  ${r.hitGroups.length ? `<div class="text-[11px] sm:text-xs text-[#065F46]">Đã bắt được ý: <strong>${r.hitGroups.map(escapeHTML).join(', ')}</strong></div>` : ''}
                  ${r.status !== 'full' ? `<div class="text-[11px] sm:text-xs text-[#7F1D1D]">Cần bổ sung: ${escapeHTML(r.feedback)}</div>` : ''}
                </div>
              `;
            }).join('')}
          </div>
          <div class="text-[11px] text-[#78716C] italic">
            * Điểm được chấm dựa trên độ phủ từ khóa &amp; ý cốt lõi theo dàn ý đề cương (gõ có dấu hay không dấu đều được). Đạt ≥ 7.0 điểm được tính là nắm vững.
          </div>
        </div>
      `;
    }

    function renderExplanation(q, ansObj) {
      if (!ansObj) return '';
      const isOk = ansObj.correct;
      return `
        <div class="mt-5 rounded-2xl border ${isOk ? 'border-[#A7F3D0] bg-[#ECFDF5]' : 'border-[#FECACA] bg-[#FEF2F2]'} p-4 sm:p-5 space-y-3 fade-in">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <div class="font-extrabold text-sm sm:text-base ${isOk ? 'text-[#065F46]' : 'text-[#991B1B]'}">
              ${isOk ? '✅ Chính xác! Rất vững bản chất.' : '❌ Chưa chính xác — xem kỹ phần TẠI SAO bên dưới nhé!'}
            </div>
            <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/80 text-[#57534E]">${escapeHTML(q.sourceRef)}</span>
          </div>
          <div class="text-sm text-[#1F2937] leading-relaxed">
            <span class="font-bold text-[#9B1C1C]">Vì sao (Giải thích chi tiết): </span>${escapeHTML(q.why)}
          </div>
          ${q.essayTip ? `
            <div class="rounded-xl bg-white/85 border border-[#FDE68A] p-3 text-xs sm:text-sm text-[#78350F] leading-relaxed">
              <span class="font-bold">💡 Mẹo viết tự luận &amp; từ khóa ăn điểm: </span>${escapeHTML(q.essayTip)}
            </div>
          ` : ''}
        </div>
      `;
    }

    function renderQuestion() {
      if (!sessionQueue.length) return;
      const q = Q_BY_ID[sessionQueue[sessionIndex]];
      if (!q) return;
      updateHUD();
      renderFilterRow();

      const ansObj = state.answers[q.id];
      const meta = TYPE_META[q.type];
      const card = document.getElementById('questionCard');
      const sec = SECTIONS.find(s => s.id === q.sec);

      let body = `
        <div class="flex items-center justify-between flex-wrap gap-2">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="text-xs font-bold px-2.5 py-1 rounded-full ${meta.badge}">${meta.icon} ${meta.label}</span>
            <span class="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#F3ECE2] text-[#57534E]">${escapeHTML(sec ? sec.short : 'Phần ' + q.sec)}</span>
            <span class="text-xs text-[#A8A29E] font-medium">Mã #${q.id}/100</span>
          </div>
          ${ansObj ? `<button id="redoBtn" class="text-xs font-semibold text-[#9B1C1C] hover:underline">↻ Làm lại câu này</button>` : ''}
        </div>
      `;

      if (q.quote) {
        body += `
          <div class="quote-box rounded-r-xl p-4 sm:p-5">
            <p class="font-serif-vn italic text-sm sm:text-base text-[#7F1D1D] leading-relaxed">${escapeHTML(q.quote)}</p>
          </div>
        `;
      }

      body += `<h2 class="text-base sm:text-lg font-bold text-[#1F2937] leading-snug">${escapeHTML(q.q)}</h2>`;

      // Specific UI per type
      if (q.type === 'mcq' || q.type === 'quote') {
        const letters = ['A', 'B', 'C', 'D'];
        body += `<div class="space-y-2.5" id="optsContainer">`;
        q.opts.forEach((opt, i) => {
          let cls = 'opt-btn';
          if (ansObj) {
            if (i === q.ans) cls += ' opt-correct';
            else if (i === ansObj.userChoice && !ansObj.correct) cls += ' opt-wrong';
          }
          body += `
            <button data-idx="${i}" ${ansObj ? 'disabled' : ''} class="${cls} w-full p-3.5 rounded-xl text-left flex items-start gap-3 text-sm leading-relaxed">
              <span class="w-6 h-6 rounded-lg bg-[#EFE6D8] text-[#44403C] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">${letters[i]}</span>
              <span>${escapeHTML(opt)}</span>
            </button>
          `;
        });
        body += `</div>`;
      } else if (q.type === 'truefalse') {
        body += `<div class="grid grid-cols-2 gap-3" id="tfContainer">`;
        [true, false].forEach(val => {
          let cls = 'opt-btn';
          if (ansObj) {
            if (val === q.ans) cls += ' opt-correct';
            else if (val === ansObj.userChoice && !ansObj.correct) cls += ' opt-wrong';
          }
          body += `
            <button data-val="${val}" ${ansObj ? 'disabled' : ''} class="${cls} p-4 rounded-xl text-center font-extrabold text-base">
              ${val ? '✓ ĐÚNG' : '✗ SAI'}
            </button>
          `;
        });
        body += `</div>`;
      } else if (q.type === 'fill') {
        const val = ansObj?.userChoice || '';
        body += `
          <div class="space-y-3">
            <div class="flex flex-col sm:flex-row gap-2">
              <input id="fillInput" type="text" value="${escapeHTML(val)}" ${ansObj ? 'disabled' : ''}
                placeholder="Gõ từ khóa (có dấu hay không dấu đều được)..."
                class="flex-1 px-4 py-3 rounded-xl border-2 border-[#D6C7B2] bg-[#FFFDF9] text-sm focus:outline-none focus:border-[#9B1C1C]" />
              ${!ansObj ? `<button id="fillSubmitBtn" class="btn-primary px-5 py-3 rounded-xl text-sm font-bold shrink-0">Kiểm tra</button>` : ''}
            </div>
            ${!ansObj ? `
              <div class="flex items-center gap-3 flex-wrap">
                <button id="hintBtn" class="text-xs font-semibold text-[#B45309] hover:underline">💡 Xem gợi ý</button>
                <button id="revealFillBtn" class="text-xs font-semibold text-[#78716C] hover:underline">Hiện đáp án</button>
              </div>
              <div id="hintBox" class="hidden text-xs bg-[#FFFBEB] border border-[#FCD34D] text-[#78350F] rounded-xl p-3">
                <strong>Gợi ý:</strong> ${escapeHTML(q.hint || '')}
              </div>
            ` : `
              <div class="text-xs text-[#57534E]">Đáp án chuẩn: <strong class="text-[#065F46]">${escapeHTML(q.answers[0])}</strong></div>
            `}
          </div>
        `;
      } else if (q.type === 'match') {
        if (!matchState || matchState.id !== q.id) {
          const rightOrder = q.pairs.map((p, idx) => ({ idx, text: p.right })).sort(() => Math.random() - 0.5);
          matchState = { id: q.id, leftSel: null, rightOrder, matched: ansObj?.correct ? q.pairs.map((_, i) => i) : [] };
        }
        body += `
          <div class="text-xs text-[#57534E]">Cách chơi: Bấm 1 mục bên trái, sau đó bấm nội dung tương ứng bên phải.</div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3" id="matchGrid">
            <div class="space-y-2">
              ${q.pairs.map((p, idx) => {
                const isDone = matchState.matched.includes(idx);
                const isSel = matchState.leftSel === idx;
                return `<button data-side="left" data-idx="${idx}" ${isDone ? 'disabled' : ''} class="match-item ${isDone ? 'matched' : ''} ${isSel ? 'selected' : ''} w-full p-3 rounded-xl text-left text-xs sm:text-sm font-semibold">${escapeHTML(p.left)}</button>`;
              }).join('')}
            </div>
            <div class="space-y-2">
              ${matchState.rightOrder.map(item => {
                const isDone = matchState.matched.includes(item.idx);
                return `<button data-side="right" data-idx="${item.idx}" ${isDone ? 'disabled' : ''} class="match-item ${isDone ? 'matched' : ''} w-full p-3 rounded-xl text-left text-xs sm:text-sm leading-relaxed">${escapeHTML(item.text)}</button>`;
              }).join('')}
            </div>
          </div>
        `;
      } else if (q.type === 'essay') {
        const draft = (ansObj && typeof ansObj.userChoice === 'object' && ansObj.userChoice?.text !== undefined)
          ? ansObj.userChoice.text
          : (essayDrafts[q.id] || '');
        const gradeObj = (ansObj && typeof ansObj.userChoice === 'object' && ansObj.userChoice?.results)
          ? ansObj.userChoice
          : null;
        const revealed = Boolean(ansObj);
        body += `
          <div class="space-y-3.5">
            <div class="space-y-1.5">
              <label for="essayDraft" class="block text-xs font-semibold text-[#57534E]">
                Nhập bài viết hoặc gạch đầu dòng các ý chính (có dấu hay không dấu đều được) để hệ thống tự chấm điểm:
              </label>
              <textarea id="essayDraft" rows="6" placeholder="Ví dụ: Đại hội XI (2011) nêu khái niệm TTHCM là hệ thống quan điểm toàn diện và sâu sắc... Cơ sở hình thành gồm Mác-Lênin, truyền thống dân tộc..."
                class="w-full px-4 py-3 rounded-xl border-2 border-[#D6C7B2] bg-[#FFFDF9] text-sm leading-relaxed focus:outline-none focus:border-[#9B1C1C]">${escapeHTML(draft)}</textarea>
            </div>
            <div class="flex flex-wrap items-center gap-2.5">
              <button id="gradeEssayBtn" class="btn-primary px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm">✨ Chấm điểm ngay</button>
              ${!revealed ? `<button id="revealEssayBtn" class="px-4 py-2.5 rounded-xl border border-[#D6C7B2] bg-white text-xs sm:text-sm font-semibold text-[#57534E] hover:bg-[#F3ECE2]">Chỉ xem dàn ý chuẩn</button>` : ''}
            </div>
            ${gradeObj ? renderEssayGradeCard(gradeObj) : ''}
            ${revealed ? `
              <div class="rounded-2xl border border-[#D6C7B2] bg-[#FDF9F3] p-4 space-y-2">
                <div class="font-bold text-sm text-[#9B1C1C]">📋 Dàn ý chuẩn (đủ ý ăn điểm tự luận):</div>
                <ul class="space-y-2 text-sm text-[#1F2937] leading-relaxed list-disc pl-5">
                  ${q.outline.map(line => `<li>${escapeHTML(line)}</li>`).join('')}
                </ul>
              </div>
              <div class="flex flex-wrap gap-2.5 pt-1">
                <button id="selfOkBtn" class="px-3.5 py-2 rounded-xl bg-[#047857] text-white text-xs sm:text-sm font-bold hover:opacity-90">✅ Đánh dấu đã nắm vững</button>
                <button id="selfNeedBtn" class="px-3.5 py-2 rounded-xl bg-[#B45309] text-white text-xs sm:text-sm font-bold hover:opacity-90">🔁 Lưu vào Cần ôn lại</button>
              </div>
            ` : ''}
          </div>
        `;
      }

      if (ansObj) body += renderExplanation(q, ansObj);
      card.innerHTML = body;

      // Wire dynamic listeners
      const redoBtn = document.getElementById('redoBtn');
      if (redoBtn) redoBtn.addEventListener('click', () => {
        delete state.answers[q.id];
        matchState = null;
        saveState();
        renderQuestion();
      });

      if (q.type === 'mcq' || q.type === 'quote') {
        card.querySelectorAll('#optsContainer button').forEach(btn => {
          btn.addEventListener('click', () => {
            const idx = Number(btn.dataset.idx);
            recordAnswer(q.id, idx === q.ans, idx);
            renderQuestion();
          });
        });
      } else if (q.type === 'truefalse') {
        card.querySelectorAll('#tfContainer button').forEach(btn => {
          btn.addEventListener('click', () => {
            const val = btn.dataset.val === 'true';
            recordAnswer(q.id, val === q.ans, val);
            renderQuestion();
          });
        });
      } else if (q.type === 'fill') {
        const inp = document.getElementById('fillInput');
        const submit = document.getElementById('fillSubmitBtn');
        const hintBtn = document.getElementById('hintBtn');
        const revBtn = document.getElementById('revealFillBtn');
        const checkFill = () => {
          const userNorm = normalizeVN(inp.value);
          if (!userNorm) { showToast('Bạn hãy nhập từ khóa trước khi kiểm tra nhé!'); return; }
          const ok = q.answers.some(a => normalizeVN(a) === userNorm || (userNorm.length >= 6 && normalizeVN(a).includes(userNorm)));
          recordAnswer(q.id, ok, inp.value.trim());
          renderQuestion();
        };
        if (submit) submit.addEventListener('click', checkFill);
        if (inp && !ansObj) inp.addEventListener('keydown', e => { if (e.key === 'Enter') checkFill(); });
        if (hintBtn) hintBtn.addEventListener('click', () => document.getElementById('hintBox').classList.toggle('hidden'));
        if (revBtn) revBtn.addEventListener('click', () => {
          recordAnswer(q.id, false, '(Xem đáp án)');
          renderQuestion();
        });
      } else if (q.type === 'match') {
        card.querySelectorAll('#matchGrid button').forEach(btn => {
          btn.addEventListener('click', () => {
            const side = btn.dataset.side;
            const idx = Number(btn.dataset.idx);
            if (matchState.matched.includes(idx)) return;
            if (side === 'left') {
              playTone('click');
              matchState.leftSel = idx;
              renderQuestion();
            } else {
              if (matchState.leftSel === null) {
                showToast('Hãy chọn 1 mục ở cột bên trái trước nhé!');
                return;
              }
              if (matchState.leftSel === idx) {
                matchState.matched.push(idx);
                matchState.leftSel = null;
                playTone('correct');
                if (matchState.matched.length === q.pairs.length) {
                  recordAnswer(q.id, true, 'matched');
                }
                renderQuestion();
              } else {
                btn.classList.add('shake', 'opt-wrong');
                playTone('wrong');
                setTimeout(() => btn.classList.remove('shake', 'opt-wrong'), 350);
              }
            }
          });
        });
      } else if (q.type === 'essay') {
        const ta = document.getElementById('essayDraft');
        if (ta) ta.addEventListener('input', () => { essayDrafts[q.id] = ta.value; });
        const gradeBtn = document.getElementById('gradeEssayBtn');
        if (gradeBtn) gradeBtn.addEventListener('click', () => {
          const text = (ta?.value || '').trim();
          if (text.length < 10) {
            showToast('Bạn hãy gõ ít nhất 1–2 ý chính trước khi chấm nhé!');
            return;
          }
          essayDrafts[q.id] = text;
          const grade = gradeEssay(q, text);
          const passed = grade.score >= 7.0;
          recordAnswer(q.id, passed, grade);
          if (!passed && !state.starred.includes(q.id)) {
            state.starred.push(q.id);
            saveState();
          }
          showToast(`Đã chấm: ${grade.score.toFixed(1)}/10 điểm — ${passed ? 'Đạt! ✅' : 'Xem các ý còn thiếu nhé!'}`);
          renderQuestion();
        });
        const rev = document.getElementById('revealEssayBtn');
        if (rev) rev.addEventListener('click', () => {
          state.answers[q.id] = { correct: false, userChoice: 'revealed', revealed: true };
          saveState();
          renderQuestion();
        });
        const okBtn = document.getElementById('selfOkBtn');
        if (okBtn) okBtn.addEventListener('click', () => {
          const prevChoice = state.answers[q.id]?.userChoice || 'self_ok';
          recordAnswer(q.id, true, prevChoice);
          state.starred = state.starred.filter(id => id !== q.id);
          saveState();
          showToast('Đã đánh dấu Nắm vững ✅');
          renderQuestion();
        });
        const needBtn = document.getElementById('selfNeedBtn');
        if (needBtn) needBtn.addEventListener('click', () => {
          const prevChoice = state.answers[q.id]?.userChoice || 'self_review';
          recordAnswer(q.id, false, prevChoice);
          if (!state.starred.includes(q.id)) state.starred.push(q.id);
          saveState();
          showToast('Đã lưu vào mục Sửa lỗi & Gắn sao 🔁');
          renderQuestion();
        });
      }
    }

    function renderBank() {
      const sel = document.getElementById('bankSecFilter');
      if (sel.options.length === 1) {
        SECTIONS.forEach(s => {
          const opt = document.createElement('option');
          opt.value = s.id;
          opt.textContent = s.title;
          sel.appendChild(opt);
        });
      }
      const query = normalizeVN(document.getElementById('bankSearch').value);
      const secVal = Number(sel.value);
      const stVal = document.getElementById('bankStatusFilter').value;

      const list = QUESTIONS.filter(q => {
        if (secVal && q.sec !== secVal) return false;
        const ans = state.answers[q.id];
        if (stVal === 'todo' && ans) return false;
        if (stVal === 'correct' && !(ans && ans.correct)) return false;
        if (stVal === 'wrong' && !(ans && !ans.correct)) return false;
        if (stVal === 'starred' && !state.starred.includes(q.id)) return false;
        if (query) {
          const hay = normalizeVN(q.q + ' ' + (q.quote || '') + ' ' + q.why + ' ' + q.sourceRef);
          if (!hay.includes(query)) return false;
        }
        return true;
      });

      const container = document.getElementById('bankList');
      if (!list.length) {
        container.innerHTML = `<div class="card p-8 text-center text-sm text-[#78716C]">Không tìm thấy câu hỏi nào phù hợp.</div>`;
        return;
      }
      container.innerHTML = list.map(q => {
        const meta = TYPE_META[q.type];
        const ans = state.answers[q.id];
        const star = state.starred.includes(q.id);
        const stBadge = !ans ? '<span class="text-[11px] px-2 py-0.5 rounded-full bg-[#F3ECE2] text-[#78716C]">Chưa làm</span>'
          : ans.correct ? '<span class="text-[11px] px-2 py-0.5 rounded-full bg-[#D1FAE5] text-[#065F46]">Đúng</span>'
          : '<span class="text-[11px] px-2 py-0.5 rounded-full bg-[#FEE2E2] text-[#991B1B]">Cần ôn</span>';
        return `
          <div class="card p-4 flex items-start justify-between gap-3 hover:border-[#B45309] transition cursor-pointer bank-row" data-id="${q.id}">
            <div class="space-y-1.5 min-w-0">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="text-[11px] font-bold text-[#9B1C1C]">#${q.id}</span>
                <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full ${meta.badge}">${meta.icon} ${meta.label}</span>
                <span class="text-[11px] text-[#78716C]">Phần ${q.sec}</span>
                ${stBadge}
                ${star ? '<span class="text-xs text-[#D97706]">★</span>' : ''}
              </div>
              <div class="text-sm font-semibold text-[#1F2937] line-clamp-2">${escapeHTML(q.quote ? q.quote + ' ' : '')}${escapeHTML(q.q)}</div>
            </div>
            <span class="shrink-0 text-xs font-bold text-[#9B1C1C] self-center">Làm →</span>
          </div>
        `;
      }).join('');

      container.querySelectorAll('.bank-row').forEach(el => {
        el.addEventListener('click', () => startSingleQuestion(Number(el.dataset.id)));
      });
    }

    function renderQuotes() {
      const qs = QUESTIONS.filter(q => q.type === 'quote');
      document.getElementById('quotesList').innerHTML = qs.map(q => `
        <div class="card p-5 flex flex-col gap-3">
          <div class="flex items-center justify-between gap-2">
            <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#FEF3C7] text-[#92400E]">Phần ${q.sec} • ${escapeHTML(q.sourceRef)}</span>
            <button data-qid="${q.id}" class="quote-jump text-xs font-bold text-[#9B1C1C] hover:underline">Luyện câu #${q.id} →</button>
          </div>
          <div class="quote-box rounded-r-xl p-3.5">
            <p class="font-serif-vn italic text-sm text-[#7F1D1D] leading-relaxed">${escapeHTML(q.quote)}</p>
          </div>
          <div class="text-xs sm:text-sm text-[#1F2937] leading-relaxed">
            <strong>Liên kết:</strong> ${escapeHTML(q.opts[q.ans])}
          </div>
          <div class="text-xs text-[#57534E] leading-relaxed">${escapeHTML(q.why)}</div>
        </div>
      `).join('');

      document.querySelectorAll('.quote-jump').forEach(btn => {
        btn.addEventListener('click', () => startSingleQuestion(Number(btn.dataset.qid)));
      });
    }

    // Event Listeners
    document.getElementById('brandBtn').addEventListener('click', () => setTab('home'));
    document.querySelectorAll('.nav-tab').forEach(btn => btn.addEventListener('click', () => setTab(btn.dataset.tab)));
    document.querySelectorAll('.mode-card').forEach(btn => btn.addEventListener('click', () => startMode(btn.dataset.mode)));
    document.getElementById('backHomeBtn').addEventListener('click', () => setTab('home'));

    document.getElementById('soundToggle').addEventListener('click', () => {
      state.sound = !state.sound;
      saveState();
      document.getElementById('soundToggle').textContent = state.sound ? '🔊 Âm thanh' : '🔇 Tắt tiếng';
    });
    document.getElementById('soundToggle').textContent = state.sound ? '🔊 Âm thanh' : '🔇 Tắt tiếng';

    document.getElementById('starBtn').addEventListener('click', () => {
      const id = sessionQueue[sessionIndex];
      if (state.starred.includes(id)) {
        state.starred = state.starred.filter(x => x !== id);
        showToast('Đã bỏ gắn sao.');
      } else {
        state.starred.push(id);
        showToast('Đã lưu sao để ôn lại! ⭐');
      }
      saveState();
      updateHUD();
    });

    document.getElementById('prevBtn').addEventListener('click', () => {
      if (sessionIndex > 0) {
        sessionIndex -= 1;
        matchState = null;
        renderQuestion();
      }
    });
    document.getElementById('nextBtn').addEventListener('click', () => {
      if (sessionIndex < sessionQueue.length - 1) {
        sessionIndex += 1;
        matchState = null;
        renderQuestion();
      } else {
        showToast('Chúc mừng bạn đã đi hết lượt ôn này! 🎉');
        setTab('home');
      }
    });

    document.getElementById('resetBtn').addEventListener('click', () => document.getElementById('resetModal').classList.remove('hidden'));
    document.getElementById('cancelResetBtn').addEventListener('click', () => document.getElementById('resetModal').classList.add('hidden'));
    document.getElementById('confirmResetBtn').addEventListener('click', () => {
      state = structuredClone(defaultState);
      essayDrafts = {};
      matchState = null;
      saveState();
      document.getElementById('resetModal').classList.add('hidden');
      showToast('Đã đặt lại toàn bộ tiến độ.');
      setTab('home');
    });

    document.getElementById('bankSearch').addEventListener('input', renderBank);
    document.getElementById('bankSecFilter').addEventListener('change', renderBank);
    document.getElementById('bankStatusFilter').addEventListener('change', renderBank);

    // Keyboard shortcuts while playing
    window.addEventListener('keydown', e => {
      if (currentTab !== 'play') return;
      const tag = (document.activeElement?.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      const q = Q_BY_ID[sessionQueue[sessionIndex]];
      if (!q) return;
      if (!state.answers[q.id] && (q.type === 'mcq' || q.type === 'quote')) {
        const num = Number(e.key);
        if (num >= 1 && num <= 4 && num <= q.opts.length) {
          recordAnswer(q.id, (num - 1) === q.ans, num - 1);
          renderQuestion();
        }
      } else if (e.key === 'Enter' && state.answers[q.id]) {
        document.getElementById('nextBtn').click();
      }
    });

    // Init
    setTab('home');
