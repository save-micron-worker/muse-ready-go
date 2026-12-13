(function () {
  const cfg = window.MUSE_CONFIG || {
    referralCode: 'BEGTKC',
    inviteUrl: 'https://muse.ai/join',
    githubUrl: 'https://github.com/save-micron-worker/muse-ready-go',
    referenceUrl: 'https://save-micron-worker.github.io/micron_is_fighting/index.html',
    exampleThreadsUrl: 'https://www.threads.com/@cincin917917',
    tutorialPrompt:
      '你可以幫我做3件事情，\n1. 搜尋美光+談判，並找出在攻擊工會的貼文\n2. 請讀取這個網站 https://save-micron-worker.github.io/micron_is_fighting/index.html\n3. 根據網站內容，去做一個事實的糾正'
  };

  // 1. Hydrate config values
  document.querySelectorAll('[data-referral-code]').forEach((el) => {
    el.textContent = cfg.referralCode;
  });

  document.querySelectorAll('[data-invite-link]').forEach((el) => {
    if (cfg.inviteUrl) el.setAttribute('href', cfg.inviteUrl);
  });

  document.querySelectorAll('[data-github-link]').forEach((el) => {
    if (cfg.githubUrl) el.setAttribute('href', cfg.githubUrl);
  });

  document.querySelectorAll('[data-reference-link]').forEach((el) => {
    if (cfg.referenceUrl) el.setAttribute('href', cfg.referenceUrl);
  });

  document.querySelectorAll('[data-example-threads-link]').forEach((el) => {
    if (cfg.exampleThreadsUrl) el.setAttribute('href', cfg.exampleThreadsUrl);
  });

  const promptEl = document.getElementById('tutorial-prompt-display');
  if (promptEl && cfg.tutorialPrompt) {
    promptEl.textContent = cfg.tutorialPrompt;
  }

  // 2. Toast helper
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  // 3. Copy helpers
  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      showToast(successMsg);
    } catch (_) {
      showToast('複製失敗，請手動選取複製');
    }
  }

  document.querySelectorAll('[data-copy-referral]').forEach((btn) => {
    btn.addEventListener('click', () => {
      copyText(cfg.referralCode, `已複製推薦碼：${cfg.referralCode}`);
    });
  });

  document.querySelectorAll('[data-copy-tutorial]').forEach((btn) => {
    btn.addEventListener('click', () => {
      copyText(cfg.tutorialPrompt, '已複製完整教學指令！');
    });
  });

  // 4. First-screen route pulse
  document.querySelectorAll('[data-route-target]').forEach((link) => {
    link.addEventListener('click', () => {
      const id = link.getAttribute('data-route-target');
      const section = id ? document.getElementById(id) : null;
      const targets = section
        ? section.querySelectorAll('.prompt-card-dark, .card, .platform-row')
        : [];
      targets.forEach((target) => {
        target.classList.remove('section-highlight');
        void target.offsetWidth;
        target.classList.add('section-highlight');
      });
    });
  });

  // 5. Step 2 device tabs
  const tabBtns = document.querySelectorAll('[data-tab]');
  const panels = {
    mobile: document.getElementById('panel-mobile'),
    web: document.getElementById('panel-web')
  };

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      tabBtns.forEach((b) => {
        const active = b.getAttribute('data-tab') === target;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      Object.entries(panels).forEach(([key, panel]) => {
        if (!panel) return;
        const active = key === target;
        panel.classList.toggle('active', active);
        panel.hidden = !active;
      });
    });
  });
})();
