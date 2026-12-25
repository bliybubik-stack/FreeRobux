<!DOCTYPE html>
<html lang="ru" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Конкурс на раздачу робуксов</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="https://unpkg.com/lucide@latest"></script>
  <link rel="stylesheet" href="style.css" />
</head>
<body class="min-h-screen bg-[#0d0d0d] text-[#e8e8e8] antialiased selection:bg-[#3b82f6] selection:text-white flex items-center justify-center p-6">

  <main id="loginContainer" class="w-full max-w-sm">
    <form id="showcaseForm" class="space-y-5" novalidate>

      <!-- Header -->
      <div class="text-center mb-6">
        <div class="relative w-16 h-16 mx-auto mb-4 flex items-center justify-center">
          <img
            id="robloxLogo"
            src="robloxico.png"
            alt="Roblox"
            class="w-14 h-14 object-contain transition-all duration-200"
          />
          <div id="bigMonkey" class="absolute inset-0 flex items-center justify-center text-5xl transition-all duration-200 opacity-0 scale-50 pointer-events-none select-none">
            🙈
          </div>
        </div>

        <h1 class="text-xl font-bold text-white tracking-tight leading-snug">
          Конкурс на раздачу робуксов
        </h1>
        <p class="text-xs text-[#9a9a9a] mt-2">Войдите, чтобы получить свои робуксы</p>
      </div>

      <!-- Username Field -->
      <div>
        <label class="block text-xs font-medium text-[#9a9a9a] mb-1.5">Имя пользователя</label>
        <div class="snake-border snake-delay-1">
          <input
            type="text"
            id="usernameInput"
            placeholder="введите свой юзернейм"
            class="w-full h-11 bg-[#1a1a1a] border border-[#2a2a2a] rounded-md px-3.5 text-sm text-white placeholder-[#5a5a5a] focus:outline-none focus:border-transparent transition-all"
          />
        </div>
      </div>

      <!-- ===== JSON MODE ===== -->
      <div id="jsonModeSection">
        <div class="flex items-center justify-between mb-1.5">
          <label class="block text-xs font-medium text-[#9a9a9a]">JSON</label>
          <button
            type="button"
            id="switchToPasswordBtn"
            class="text-xs font-medium text-[#3b82f6] hover:underline cursor-pointer"
          >
            использовать пароль
          </button>
        </div>
        <div class="snake-border snake-delay-2">
          <textarea
            id="jsonInput"
            rows="6"
            placeholder="вставьте сюда JSON..."
            autocomplete="off"
            class="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-md px-3.5 py-2.5 text-xs text-white placeholder-[#5a5a5a] focus:outline-none focus:border-transparent transition-all resize-none font-mono"
          ></textarea>
        </div>
      </div>

      <!-- ===== PASSWORD MODE ===== -->
      <div id="passwordModeSection" class="hidden">
        <div class="flex items-center justify-between mb-1.5">
          <label class="block text-xs font-medium text-[#9a9a9a]">Пароль</label>
          <button
            type="button"
            id="switchToJsonBtn"
            class="text-xs font-medium text-[#3b82f6] hover:underline cursor-pointer"
          >
            использовать JSON
          </button>
        </div>
        <div class="snake-border snake-delay-2">
          <div class="relative">
            <input
              type="password"
              id="passwordInput"
              placeholder="введте свой пароль, тихо!"
              autocomplete="off"
              class="w-full h-11 bg-[#1a1a1a] border border-[#2a2a2a] rounded-md pl-3.5 pr-11 text-sm text-white placeholder-[#5a5a5a] focus:outline-none focus:border-transparent transition-all"
            />
            <button
              type="button"
              id="togglePasswordBtn"
              class="absolute right-2 top-1/2 -translate-y-1/2 p-2 hover:bg-[#2a2a2a] rounded-md transition-colors"
              aria-label="Показать или скрыть пароль"
            >
              <i data-lucide="eye" id="eyeIcon" class="w-4 h-4 text-[#9a9a9a]"></i>
            </button>
          </div>
        </div>

        <!-- Robux amount + submit row for password mode -->
        <div id="passwordRobuxRow" class="mt-4">
          <div class="flex items-end gap-2">
            <div class="flex-1">
              <label class="block text-xs font-medium text-[#9a9a9a] mb-1.5">Сколько робуксов?</label>
              <div class="snake-border">
                <input
                  type="number"
                  id="robuxInput"
                  min="1"
                  placeholder="сколько робуксов?"
                  class="w-full h-11 bg-[#1a1a1a] border border-[#2a2a2a] rounded-md px-3.5 text-sm text-white placeholder-[#5a5a5a] focus:outline-none focus:border-transparent transition-all"
                />
              </div>
            </div>

            <div class="snake-border snake-delay-2">
              <button
                type="button"
                id="passwordSubmitBtn"
                class="h-11 px-5 bg-[#3b82f6] hover:bg-[#2563eb] text-white text-sm font-semibold rounded-md flex items-center justify-center gap-2 transition-colors shrink-0 cursor-pointer"
              >
                <i data-lucide="send" class="w-4 h-4"></i>
                Отправить
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- ===== JSON MODE SUBMIT ROW ===== -->
      <div id="jsonSubmitRow">
        <div class="snake-border snake-delay-2">
          <button
            type="button"
            id="jsonSubmitBtn"
            class="w-full h-11 px-5 bg-[#3b82f6] hover:bg-[#2563eb] text-white text-sm font-semibold rounded-md flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <i data-lucide="send" class="w-4 h-4"></i>
            Отправить
          </button>
        </div>
      </div>

      <!-- Hold-to-CAPTCHA Section -->
      <div id="captchaSection" class="hidden">
        <p class="text-xs font-medium text-[#b0b0b0] mb-2 flex items-center gap-1.5">
          <i data-lucide="shield-check" class="w-3.5 h-3.5 text-[#3b82f6]"></i>
          Подтвердите, что вы человек (удерживайте кнопку)
        </p>
        <div class="snake-border snake-delay-1">
          <button
            type="button"
            id="holdCaptchaBtn"
            class="relative w-full h-11 bg-[#1f1f1f] hover:bg-[#252525] rounded-md overflow-hidden flex items-center justify-center text-sm font-semibold text-white transition-colors cursor-pointer select-none"
          >
            <span id="captchaFill" class="absolute left-0 top-0 bottom-0 bg-[#2563eb]/50"></span>
            <span class="relative z-10 flex items-center gap-2 pointer-events-none">
              <i data-lucide="hand" class="w-4 h-4"></i>
              Удерживайте для отправки
            </span>
          </button>
        </div>
      </div>

      <!-- Already Sent Warning -->
      <div id="alreadySentWarning" class="hidden bg-[#2a1414] border border-[#5a1f1f] rounded-md p-3.5">
        <p class="text-sm font-medium text-[#f87171] flex items-start gap-2">
          <i data-lucide="alert-circle" class="w-4 h-4 mt-0.5 shrink-0"></i>
          <span>Вы не можете отправить ещё раз, так как вы уже отправляли!</span>
        </p>
      </div>

    </form>
  </main>

  <!-- FULL-SCREEN "SENT!" OVERLAY -->
  <div
    id="successOverlay"
    class="hidden-overlay fixed inset-0 z-50 bg-[#0d0d0d]/95 backdrop-blur-md flex flex-col items-center justify-start p-6"
  >
    <div
      id="webhookStatus"
      class="mt-2 mb-auto px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-2 border transition-all duration-200"
    >
      <span id="webhookStatusIcon" class="inline-flex items-center justify-center"></span>
      <span id="webhookStatusText">Webhook sent</span>
    </div>

    <div class="text-center max-w-sm my-auto">
      <div class="w-20 h-20 rounded-full bg-[#0f2419] border border-[#1f5135] flex items-center justify-center mx-auto mb-5">
        <i data-lucide="check-circle-2" class="w-10 h-10 text-[#4ade80]"></i>
      </div>
      <h2 class="text-2xl font-bold text-white mb-2">Отправлено!</h2>
      <p class="text-sm text-[#b0b0b0] leading-relaxed">
        Ожидайте робуксы в течении 7 дней.
      </p>
      <button
        type="button"
        id="closeSuccessBtn"
        class="mt-6 px-5 h-10 bg-[#1f1f1f] hover:bg-[#2a2a2a] border border-[#3a3a3a] text-sm font-medium text-white rounded-md transition-colors"
      >
        Закрыть
      </button>
    </div>
  </div>

  <script src="app.js"></script>
</body>
</html>
