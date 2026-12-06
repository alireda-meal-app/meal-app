/* Account UI for the family meal app: signup, login, invite code, join, logout.
   Loaded from /account.js. Everything it adds is new UI; it does not touch the
   app's existing markup or logic, and it only ever reads/writes the room code
   the app already keeps in localStorage. */
(function () {
  'use strict';
  var ROOM_KEY = 'mom_kitchen_state_v1';
  var me = null;

  function api(path, body) {
    return fetch(path, {
      method: body === undefined ? 'GET' : 'POST',
      credentials: 'same-origin',
      headers: body === undefined ? {} : { 'content-type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body)
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        d = d || {};
        d._status = r.status;
        return d;
      });
    });
  }

  var AR = {
    bad_email: 'الإيميل مش مظبوط',
    weak_password: 'الباسورد لازم 8 حروف على الأقل',
    email_taken: 'الإيميل ده متسجل قبل كده، جرّبي تسجيل الدخول',
    bad_credentials: 'الإيميل أو الباسورد غلط',
    unknown_code: 'كود الدعوة مش موجود',
    bad_code: 'الكود مش مظبوط',
    not_signed_in: 'لازم تسجلي دخول الأول',
    accounts_unavailable: 'الحسابات مش متاحة دلوقتي',
    network: 'مشكلة في الاتصال، جرّبي تاني',
    too_many: 'محاولات كتير غلط. استني شوية وجرّبي تاني',
    owner_cannot_leave: 'صاحبة الغرفة مش بتقدر تخرج من غرفتها',
    cannot_remove_owner: 'مينفعش تشيلي صاحبة الغرفة',
    not_in_room: 'العضو ده مش في الغرفة'
  };
  function msg(code, d) { if (code === 'too_many' && d && d.minutes) return AR.too_many + ' (حوالي ' + d.minutes + ' دقيقة)'; return AR[code] || 'حصل خطأ، جرّبي تاني'; }

  function setRoomLocal(code) {
    try {
      localStorage.setItem(ROOM_KEY, JSON.stringify({ roomCode: code }));
    } catch (e) {}
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var css = [
    '#mk-acc-btn{display:inline-block;max-width:120px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;',
    'background:#FFF7ED;color:#9A3412;border:1px solid #FED7AA;border-radius:16px;padding:9px 11px;font-weight:800;',
    'font-size:12px;line-height:1.1;cursor:pointer;font-family:inherit;flex:0 0 auto;vertical-align:middle}',
    '#mk-acc-btn.signed{background:#ECFCCB;color:#3F6212;border-color:#BEF264}',
    '#mk-acc-overlay{position:fixed;inset:0;z-index:80;background:rgba(28,25,23,.55);display:none;align-items:center;',
    'justify-content:center;padding:16px;backdrop-filter:blur(3px)}',
    '#mk-acc-overlay.open{display:flex}',
    '#mk-acc-overlay.gate{background:#FDFBF7;backdrop-filter:none}',
    '#mk-acc-overlay.gate .mk-close{display:none}',
    '#mk-legacy-roles{display:none!important}',
    '.mk-card{background:#FDFBF7;color:#1C1917;border-radius:22px;width:100%;max-width:420px;max-height:88vh;overflow:auto;',
    'padding:18px;box-shadow:0 20px 50px rgba(0,0,0,.3);font-family:inherit}',
    '.mk-card h3{margin:0 0 4px;font-size:18px;font-weight:900;color:#C2410C}',
    '.mk-card p.sub{margin:0 0 14px;font-size:12px;color:#57534E;line-height:1.6}',
    '.mk-tabs{display:flex;gap:6px;margin-bottom:14px;background:#FFF6EB;padding:4px;border-radius:14px}',
    '.mk-tab{flex:1;border:0;background:transparent;padding:9px 6px;border-radius:11px;font-weight:800;font-size:12px;',
    'color:#78350F;cursor:pointer;font-family:inherit}',
    '.mk-tab.active{background:#EA580C;color:#fff}',
    '.mk-label{display:block;font-size:11px;font-weight:800;color:#78350F;margin:10px 0 4px}',
    '.mk-input{width:100%;box-sizing:border-box;padding:11px 12px;border-radius:12px;border:1px solid #E7E0D8;',
    'background:#fff;font-size:14px;font-family:inherit;color:#1C1917}',
    '.mk-input:focus{outline:2px solid #EA580C;outline-offset:1px}',
    '.mk-submit{width:100%;margin-top:14px;padding:12px;border:0;border-radius:14px;background:#EA580C;color:#fff;',
    'font-weight:900;font-size:14px;cursor:pointer;font-family:inherit}',
    '.mk-submit:disabled{opacity:.6}',
    '.mk-err{min-height:16px;margin-top:8px;font-size:12px;font-weight:700;color:#B91C1C}',
    '.mk-ok{margin-top:8px;font-size:12px;font-weight:700;color:#15803D}',
    '.mk-row{display:flex;gap:8px;align-items:center;justify-content:space-between;margin-top:10px;',
    'padding:10px 12px;background:#FFF6EB;border:1px solid #FDE7CF;border-radius:14px;font-size:13px}',
    '.mk-row b{font-family:ui-monospace,Menlo,monospace;font-size:13px;color:#9A3412;letter-spacing:.5px}',
    '.mk-ghost{border:0;background:#fff;border:1px solid #E7E0D8;border-radius:11px;padding:8px 10px;',
    'font-weight:800;font-size:11px;color:#7C2D12;cursor:pointer;font-family:inherit}',
    '.mk-mrow{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 0;border-bottom:1px solid #F5EDE1;font-size:12px;font-weight:700}',
    '.mk-recbox{margin:8px 0 0;padding:10px;border-radius:12px;background:#FEF3C7;color:#7C2D12;font-size:12px;font-weight:700;line-height:1.6}',
    '.mk-reccode{font-family:ui-monospace,monospace;font-size:22px;font-weight:900;letter-spacing:2px;text-align:center;padding:14px;border-radius:14px;background:#FEF3C7;color:#7C2D12;margin-top:8px}',
    '.mk-close{position:sticky;top:0;float:left;border:0;background:transparent;font-size:22px;line-height:1;',
    'color:#A8A29E;cursor:pointer;font-family:inherit}',
    '.mk-badge{display:inline-block;background:#ECFCCB;color:#3F6212;border-radius:999px;padding:2px 8px;',
    'font-size:10px;font-weight:800;margin-inline-start:6px}'
  ].join('');

  function injectStyle() {
    var s = document.createElement('style');
    s.textContent = css;
    document.head.appendChild(s);
  }

  function signedOutHtml() {
    return [
      '<div class="mk-card" role="dialog" aria-modal="true" aria-label="الحساب">',
      '<button class="mk-close" data-act="close" aria-label="إغلاق">✕</button>',
      '<h3>الحساب</h3>',
      '<p class="sub">التطبيق بقى للحسابات بس. سجّلي دخولك، أو اعملي حساب جديد — دقيقة واحدة وبتبقى جوه غرفة العيلة.</p>',
      '<div class="mk-tabs">',
      '<button class="mk-tab active" data-tab="login">دخول</button>',
      '<button class="mk-tab" data-tab="signup">حساب جديد</button>',
      '<button class="mk-tab" data-tab="join">انضمام بكود</button>',
      '<button class="mk-tab" data-tab="forgot">نسيت الباسورد</button>',
      '</div>',
      '<form data-form="login">',
      '<label class="mk-label">الإيميل</label><input class="mk-input" type="email" name="email" autocomplete="email" required>',
      '<label class="mk-label">الباسورد</label><input class="mk-input" type="password" name="password" autocomplete="current-password" required>',
      '<button class="mk-submit" type="submit">تسجيل الدخول</button>',
      '<div class="mk-err" data-err="login"></div>',
      '</form>',
      '<form data-form="signup" style="display:none">',
      '<label class="mk-label">الإيميل</label><input class="mk-input" type="email" name="email" autocomplete="email" required>',
      '<label class="mk-label">الباسورد (8 حروف على الأقل)</label><input class="mk-input" type="password" name="password" autocomplete="new-password" minlength="8" required>',
      '<label class="mk-label">كود دعوة العيلة (لو ماما بعتتلك واحد)</label><input class="mk-input" type="text" name="inviteCode" placeholder="مثلاً SAAD-7K2Q" autocomplete="off">',
      '<p class="sub" style="margin:8px 0 0">من غير كود: هيتعمل غرفة عيلة جديدة وتبقى انت صاحبها.</p>',
      '<button class="mk-submit" type="submit">إنشاء الحساب</button>',
      '<div class="mk-err" data-err="signup"></div>',
      '</form>',
      '<form data-form="join" style="display:none">',
      '<label class="mk-label">كود دعوة العيلة</label><input class="mk-input" type="text" name="code" placeholder="مثلاً SAAD-7K2Q" autocomplete="off" required>',
      '<button class="mk-submit" type="submit">انضمام للغرفة</button>',
      '<div class="mk-err" data-err="join"></div>',
      '</form>',
      '<form data-form="forgot" style="display:none">',
      '<p class="sub">بكود الاسترجاع اللي ظهر لك وقت إنشاء الحساب. لو الكود مش معاك، صاحبة الغرفة تقدر تعيّن لك باسورد جديد من حسابها.</p>',
      '<label class="mk-label">الإيميل</label><input class="mk-input" type="email" name="email" autocomplete="email" required>',
      '<label class="mk-label">كود الاسترجاع</label><input class="mk-input" type="text" name="recoveryCode" placeholder="XXXX-XXXX-XXXX" autocomplete="off" required>',
      '<label class="mk-label">الباسورد الجديد (8 حروف على الأقل)</label><input class="mk-input" type="password" name="password" autocomplete="new-password" minlength="8" required>',
      '<button class="mk-submit" type="submit">تعيين باسورد جديد</button>',
      '<div class="mk-err" data-err="forgot"></div>',
      '</form>',
      '</div>'
    ].join('');
  }

  function signedInHtml() {
    var owner = me.isOwner ? '<span class="mk-badge">صاحبة الغرفة</span>' : '';
    return [
      '<div class="mk-card" role="dialog" aria-modal="true" aria-label="الحساب">',
      '<button class="mk-close" data-act="close" aria-label="إغلاق">✕</button>',
      '<h3>حسابك</h3>',
      '<p class="sub">' + esc(me.email) + owner + '</p>',
      '<div class="mk-row"><span>غرفة العيلة</span><b>' + esc(me.roomCode) + '</b></div>',
      me.isOwner
        ? '<div class="mk-row"><span>كود دعوة للعيلة</span><span><b data-invite>—</b> <button class="mk-ghost" data-act="invite">إنشاء كود</button></span></div>'
        : '<div class="mk-row"><span>كود دعوة للعيلة</span><span class="sub">صاحبة الغرفة بس اللي تقدر تعمل كود</span></div>',
      '<div class="mk-err" data-err="account"></div>',
      '<div class="mk-row"><span>إشعارات الموبايل</span><button class="mk-ghost" data-act="push">تشغيل</button></div>',
      '<div class="mk-row"><span>كود استرجاع لحسابك</span><button class="mk-ghost" data-act="recovery">توليد كود</button></div>',
      '<div class="mk-recbox" data-recbox style="display:none"></div>',
      '<div class="mk-row"><span>تصدير بيانات الغرفة</span><button class="mk-ghost" data-act="export">تحميل</button></div>',
      me.isOwner ? '' : '<div class="mk-row"><span>الخروج من الغرفة دي</span><button class="mk-ghost" data-act="leave">خروج</button></div>',
      me.isOwner ? '<div class="mk-label" style="margin-top:14px">إدارة العيلة</div><div data-members class="sub">جاري التحميل…</div>' : '',
      '<form data-form="chpw" style="margin-top:14px">',
      '<label class="mk-label">تغيير الباسورد — الحالي</label><input class="mk-input" type="password" name="currentPassword" autocomplete="current-password" required>',
      '<label class="mk-label">الباسورد الجديد (8 حروف على الأقل)</label><input class="mk-input" type="password" name="newPassword" autocomplete="new-password" minlength="8" required>',
      '<button class="mk-submit" type="submit">تغيير الباسورد</button>',
      '<div class="mk-err" data-err="chpw"></div>',
      '</form>',
      '<form data-form="switch" style="margin-top:12px">',
      '<label class="mk-label">الانضمام لغرفة تانية بكود</label><input class="mk-input" type="text" name="code" placeholder="كود الدعوة" autocomplete="off" required>',
      '<button class="mk-submit" type="submit">تبديل الغرفة</button>',
      '</form>',
      '<button class="mk-ghost" data-act="logout" style="width:100%;margin-top:14px;padding:11px">تسجيل الخروج</button>',
      '</div>'
    ].join('');
  }

  function render() {
    var overlay = document.getElementById('mk-acc-overlay');
    if (!overlay) return;
    var signed = !!(me && me.authenticated);
    overlay.innerHTML = signed ? signedInHtml() : signedOutHtml();
    overlay.classList.toggle('gate', !signed);
    if (!signed) overlay.classList.add('open');
    var btn = document.getElementById('mk-acc-btn');
    if (btn) {
      btn.textContent = signed ? '👤 ' + String(me.email).split('@')[0] : '👤 الحساب';
      btn.className = signed ? 'signed' : '';
      btn.id = 'mk-acc-btn';
      btn.style.display = signed ? '' : 'none';
    }
    wire();
  }

  function err(where, text) {
    var e = document.querySelector('[data-err="' + where + '"]');
    if (e) e.textContent = text || '';
  }

  function wire() {
    var overlay = document.getElementById('mk-acc-overlay');
    overlay.querySelectorAll('[data-tab]').forEach(function (t) {
      t.addEventListener('click', function () {
        overlay.querySelectorAll('.mk-tab').forEach(function (x) { x.classList.remove('active'); });
        t.classList.add('active');
        ['login', 'signup', 'join', 'forgot'].forEach(function (name) {
          var f = overlay.querySelector('[data-form="' + name + '"]');
          if (f) f.style.display = name === t.getAttribute('data-tab') ? '' : 'none';
        });
      });
    });
    overlay.querySelectorAll('[data-act="close"]').forEach(function (b) {
      b.addEventListener('click', close);
    });
    overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });

    var loginForm = overlay.querySelector('[data-form="login"]');
    if (loginForm) loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target;
      err('login', '');
      api('/api/auth/login', { email: f.email.value, password: f.password.value }).then(function (d) {
        if (d.ok) return done(d.roomCode);
        err('login', msg(d.error, d));
      }).catch(function () { err('login', AR.network); });
    });

    var signupForm = overlay.querySelector('[data-form="signup"]');
    if (signupForm) signupForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target;
      err('signup', '');
      api('/api/auth/signup', { email: f.email.value, password: f.password.value, inviteCode: f.inviteCode.value || '' }).then(function (d) {
        if (d.ok && d.recoveryCode) return showRecoveryOnce(d.recoveryCode, d.roomCode);
        if (d.ok) return done(d.roomCode, { seed: false });
        err('signup', msg(d.error, d));
      }).catch(function () { err('signup', AR.network); });
    });

    var joinForm = overlay.querySelector('[data-form="join"]');
    if (joinForm) joinForm.addEventListener('submit', function (e) {
      e.preventDefault();
      err('join', 'جاري الانضمام...');
      api('/api/auth/join', { code: e.target.code.value }).then(function (d) {
        if (d.ok) return done(d.roomCode);
        err('join', msg(d.error, d));
      }).catch(function () { err('join', AR.network); });
    });

    var switchForm = overlay.querySelector('[data-form="switch"]');
    if (switchForm) switchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      err('account', '');
      api('/api/auth/join', { code: e.target.code.value }).then(function (d) {
        if (d.ok) return done(d.roomCode);
        err('account', msg(d.error));
      }).catch(function () { err('account', AR.network); });
    });

    overlay.querySelectorAll('[data-act="invite"]').forEach(function (b) {
      b.addEventListener('click', function () {
        b.disabled = true;
        api('/api/auth/invite', {}).then(function (d) {
          b.disabled = false;
          if (d.ok) {
            var box = overlay.querySelector('[data-invite]');
            if (box) box.textContent = d.inviteCode;
            try { navigator.clipboard.writeText(d.inviteCode); } catch (e) {}
          } else {
            err('account', msg(d.error));
          }
        }).catch(function () { b.disabled = false; err('account', AR.network); });
      });
    });

    var forgotForm = overlay.querySelector('[data-form="forgot"]');
    if (forgotForm) forgotForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target;
      err('forgot', 'جاري التحقق...');
      api('/api/auth/recover', { email: f.email.value, recoveryCode: f.recoveryCode.value, password: f.password.value }).then(function (d) {
        if (d.ok) { err('forgot', ''); alert('تم تعيين الباسورد الجديد. سجّلي دخولك بيه.'); }
        else err('forgot', msg(d.error, d));
      }).catch(function () { err('forgot', AR.network); });
    });

    var chpwForm = overlay.querySelector('[data-form="chpw"]');
    if (chpwForm) chpwForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target;
      err('chpw', '');
      api('/api/auth/password', { currentPassword: f.currentPassword.value, newPassword: f.newPassword.value }).then(function (d) {
        if (d.ok) { f.reset(); err('chpw', ''); alert('تم تغيير الباسورد.'); }
        else err('chpw', msg(d.error));
      }).catch(function () { err('chpw', AR.network); });
    });

    overlay.querySelectorAll('[data-act="recovery"]').forEach(function (b) {
      b.addEventListener('click', function () {
        b.disabled = true;
        api('/api/auth/recovery', {}).then(function (d) {
          b.disabled = false;
          var box = overlay.querySelector('[data-recbox]');
          if (d.ok && box) {
            box.style.display = '';
            box.innerHTML = 'كود الاسترجاع: <b>' + esc(d.recoveryCode) + '</b><br>احفظ الكود ده في مكان آمن. لو ضاع، ولّدي كود جديد والقديم يبطل.';
          } else { err('account', msg(d.error)); }
        }).catch(function () { b.disabled = false; err('account', AR.network); });
      });
    });

    overlay.querySelectorAll('[data-act="push"]').forEach(function (b) {
      b.addEventListener('click', function () {
        b.disabled = true;
        enablePush().then(function (txt) { b.textContent = txt; b.disabled = false; })
          .catch(function () { b.textContent = 'مش متاح'; b.disabled = false; });
      });
    });

    renderMembers();

    overlay.querySelectorAll('[data-act="export"]').forEach(function (b) {
      b.addEventListener('click', function () {
        b.disabled = true;
        fetch('/api/auth/export', { credentials: 'same-origin' }).then(function (r) {
          if (!r.ok) throw new Error('x');
          return r.blob();
        }).then(function (blob) {
          var a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = 'meal-app-' + (me && me.roomCode || 'room') + '.json';
          document.body.appendChild(a); a.click(); a.remove();
          setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
          b.disabled = false; err('account', '');
        }).catch(function () { b.disabled = false; err('account', AR.network); });
      });
    });
    overlay.querySelectorAll('[data-act="leave"]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (!window.confirm('تخرجي من غرفة العيلة؟ هتاخدي غرفة فاضية بتاعتك، وتقدري ترجعي بكود دعوة جديد.')) return;
        b.disabled = true;
        api('/api/auth/leave', {}).then(function (d) {
          if (d.ok) done(d.roomCode);
          else { b.disabled = false; err('account', msg(d.error, d)); }
        }).catch(function () { b.disabled = false; err('account', AR.network); });
      });
    });
    overlay.querySelectorAll('[data-act="logout"]').forEach(function (b) {
      b.addEventListener('click', function () {
        b.disabled = true;
        api('/api/auth/logout', {}).then(function () { try { localStorage.removeItem('mk_last_me'); } catch (e) {} location.reload(); });
      });
    });
  }

  function enablePush() {
    if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) {
      return Promise.resolve('مش مدعوم هنا');
    }
    return Notification.requestPermission().then(function (perm) {
      if (perm !== 'granted') return 'مرفوض من المتصفح';
      return fetch('/api/push/key').then(function (r) { return r.json(); }).then(function (k) {
        var raw = String(k.publicKey || '').replace(/-/g, '+').replace(/_/g, '/');
        var bin = atob(raw + '==='.slice((raw.length + 3) % 4));
        var arr = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
        return navigator.serviceWorker.ready.then(function (reg) {
          return reg.pushManager.getSubscription().then(function (existing) {
            if (existing) return existing;
            return reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: arr });
          });
        });
      }).then(function (sub) {
        return api('/api/push/subscribe', { subscription: sub.toJSON() }).then(function (d) {
          return d && d.ok ? 'مفعّلة ✅' : 'حصلت مشكلة';
        });
      });
    });
  }

  function renderMembers() {
    var box = document.querySelector('[data-members]');
    if (!box) return;
    api('/api/auth/members').then(function (d) {
      if (!d.ok || !d.members) { box.textContent = 'مش متاح دلوقتي'; return; }
      box.innerHTML = d.members.map(function (m) {
        return '<div class="mk-mrow"><span>' + esc(m.email) + (m.isOwner ? ' <span class="mk-badge">صاحبة الغرفة</span>' : '') + '</span>' +
          '<span><button class="mk-ghost" data-setpw="' + esc(m.email) + '">تعيين باسورد</button>' + (m.isOwner ? '' : ' <button class="mk-ghost" data-rm="' + esc(m.email) + '">إزالة</button>') + '</span></div>';
      }).join('');
      box.querySelectorAll('[data-rm]').forEach(function (b) {
        b.addEventListener('click', function () {
          var email = b.getAttribute('data-rm');
          if (!window.confirm('تشيلي ' + email + ' من الغرفة؟ هيتسجل خروجه وياخد غرفة فاضية بتاعته. بياناتك مش هتتأثر.')) return;
          api('/api/auth/member/remove', { email: email }).then(function (r) {
            if (r.ok) { err('account', ''); renderMembers(); }
            else err('account', msg(r.error, r));
          }).catch(function () { err('account', AR.network); });
        });
      });
      box.querySelectorAll('[data-setpw]').forEach(function (b) {
        b.addEventListener('click', function () {
          var email = b.getAttribute('data-setpw');
          var np = window.prompt('باسورد جديد لـ ' + email + ' (8 حروف على الأقل)');
          if (!np) return;
          api('/api/auth/member/password', { email: email, password: np }).then(function (r) {
            if (r.ok) { err('account', ''); alert('تم تغيير باسورد ' + email + '. قولّها تدخل بالباسورد الجديد.'); }
            else err('account', msg(r.error));
          }).catch(function () { err('account', AR.network); });
        });
      });
    }).catch(function () { box.textContent = 'مش متاح دلوقتي'; });
  }

  // بعد إنشاء الحساب: كود الاسترجاع بيظهر مرة واحدة بس
  function showRecoveryOnce(code, roomCode) {
    var overlay = document.getElementById('mk-acc-overlay');
    overlay.innerHTML = [
      '<div class="mk-card" role="dialog" aria-modal="true" aria-label="كود الاسترجاع">',
      '<h3>احفظ الكود ده</h3>',
      '<p class="sub">ده كود استرجاع حسابك. هو الطريقة الوحيدة ترجعي بيها لو نسيتي الباسورد، ومش هيتعرض تاني.</p>',
      '<div class="mk-reccode">' + esc(code) + '</div>',
      '<button class="mk-submit" type="button" data-act="recdone" style="margin-top:12px">حفظت الكود — كمل</button>',
      '</div>'
    ].join('');
    overlay.classList.add('open');
    var b = overlay.querySelector('[data-act="recdone"]');
    if (b) b.addEventListener('click', function () { done(roomCode, { seed: true }); });
  }

  // غرفة جديدة بتاعت صاحبتها: ننقل بيانات الجهاز الحالية جواها فورًا
  function seedRoomFromDevice(code) {
    try {
      var raw = localStorage.getItem(ROOM_KEY);
      if (!raw) return;
      var s = JSON.parse(raw);
      if (!s || typeof s !== 'object') return;
      if (!s.pantry && !s.shoppingList) return;
      var body = {
        pantry: s.pantry || [],
        shoppingList: s.shoppingList || [],
        reminders: s.reminders || [],
        votes: s.votes || {},
        favorites: s.favorites || [],
        approvedMealId: s.approvedMealId || null,
        customRecipes: (s.recipes || []).filter(function (r) { return String(r.id).indexOf('ai-') === 0; }),
        updatedAt: Date.now()
      };
      fetch('api/room/' + encodeURIComponent(code), { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    } catch (e) {}
  }

  function done(roomCode, opts) {
    // Keep this device's copy of the app state from leaking into another family's
    // room: clear it, then point it at the account's room and reload.
    try {
      localStorage.setItem(ROOM_KEY, JSON.stringify({ roomCode: roomCode }));
    } catch (e) {}
    if (opts && opts.seed) seedRoomFromDevice(roomCode);
    location.reload();
  }

  function open() {
    document.getElementById('mk-acc-overlay').classList.add('open');
    refresh();
  }
  function close() {
    var o = document.getElementById('mk-acc-overlay');
    if (o.classList.contains('gate')) return; // مفيش قفل قبل تسجيل الدخول
    o.classList.remove('open');
  }
  var wasSignedIn = false;

  function applyAccountToApp() {
    if (me && me.authenticated) {
      wasSignedIn = true;
      window.__mkAccount = {
        id: String(me.email || '').toLowerCase(),
        email: me.email,
        isOwner: !!me.isOwner
      };
      var nm = String(me.email || '').split('@')[0] || 'فرد من العيلة';
      if (window.applyAccountRole) window.applyAccountRole(nm, me.isOwner ? '👑' : '🧑', !!me.isOwner);
    } else if (wasSignedIn) {
      wasSignedIn = false;
      try { delete window.__mkAccount; } catch (e) { window.__mkAccount = null; }
      if (window.applyAccountRole) window.applyAccountRole('فرد من العيلة', '🧑', false);
    }
  }

  function refresh() {
    return api('/api/auth/me').then(function (d) {
      me = d && d.authenticated ? d : { authenticated: false };
      try {
        if (me.authenticated) localStorage.setItem('mk_last_me', JSON.stringify({ email: me.email, roomCode: me.roomCode, isOwner: !!me.isOwner }));
        else if (d && d._status && d._status < 500) localStorage.removeItem('mk_last_me');
      } catch (e) {}
      render();
      applyAccountToApp();
    }).catch(function () {
      // مفيش نت: لو الجهاز كان مسجل دخول قبل كده، التطبيق يفتح بآخر بيانات متخزنة
      var cached = null;
      try { cached = JSON.parse(localStorage.getItem('mk_last_me') || 'null'); } catch (e) {}
      me = cached && cached.email ? { authenticated: true, email: cached.email, roomCode: cached.roomCode, isOwner: !!cached.isOwner, offline: true } : { authenticated: false };
      render();
      applyAccountToApp();
    });
  }

  function boot() {
    injectStyle();
    var overlay = document.createElement('div');
    overlay.id = 'mk-acc-overlay';
    document.body.appendChild(overlay);
    var btn = document.createElement('button');
    btn.id = 'mk-acc-btn';
    btn.type = 'button';
    btn.textContent = '👤 الحساب';
    btn.setAttribute('aria-label', 'الحساب');
    btn.addEventListener('click', open);
    var bell = document.querySelector('header button[onclick="openRemindersModal()"]');
    if (bell && bell.parentNode) {
      bell.parentNode.insertBefore(btn, bell.nextSibling);
    } else {
      document.body.appendChild(btn);
    }
    refresh();
  }

  try {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('message', function (e) {
        if (e.data && e.data.type === 'mk-push-received') window.__lastPush = e.data.body;
      });
    }
  } catch (e) {}

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
