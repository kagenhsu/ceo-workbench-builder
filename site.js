(() => {
  const promptSets = {
    'index.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>開始建立 CEO 駕駛艙</em>',
      intro: '先釐清公司要看見什麼，再開始設計與開發',
      commands: '/ceo-workbench-builder\n/pm-workbench-planner\n/grill-me',
      prompt: '我要建立一個可長期使用的 CEO／老闆工作台，請先用 /grill-me 一次問一個問題，確認誰在用、每天反覆處理什麼、事情從紀錄到完成怎麼運作、最後要看到進度、風險、成效或復盤什麼\n再用 /pm-workbench-planner 整理產品 brief，包含目標用戶、核心場景、工作單位、角色責任、資料來源、權限、頁面範圍與驗收條件\n請依照 /ceo-workbench-builder 的規範，把靈感／紀錄 → 腳本／任務 → 發布／通知 → 數據 → 復盤，對應到推、看、決、令的工作流程\n四個問題與 brief 未確認前，不要生成畫面、程式碼或正式資料，缺少資料請標示待確認'
    },
    'pipeline.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>開始開發管線</em>',
      intro: '先啟用規劃、需求釐清與設計檢查能力',
      commands: '/ceo-workbench-builder\n/pm-workbench-planner\n/grill-me\n/emil-design-eng',
      prompt: '請依照 PM Skill、設計源文件、MCP、Agent 與開發落地的順序檢查這個專案\n先列出目標用戶、核心場景、頁面結構、大圖比例、卡片層級、顏色變量、字體層級與組件狀態\n再列出設計交接資料、MCP 讀寫權限、Agent 任務、依賴、驗證方式與尚未確認的風險\n缺少資料請標示待確認，未經確認不要修改程式'
    },
    'install.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>開始使用 CEO 駕駛艙</em>',
      intro: '確認 Skill 已安裝，再用正確指令啟用',
      commands: '/ceo-workbench-builder',
      prompt: '你是 Codex，請先檢查是否能使用 ceo-workbench-builder\n如果尚未安裝，請從 GitHub Repository https://github.com/kagenhsu/ceo-workbench-builder 說明安裝位置與缺少的步驟，不要修改其他 Skill\n確認可用後請啟用 /ceo-workbench-builder，先問我四個問題：誰在用、每天處理什麼、流程怎麼運作、最後看到什麼\n回答完成後整理產品簡報，等我確認後才進入設計與開發\n缺少資料請標示待確認，不要自行猜測或直接產生畫面'
    },
    'questions.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>先把四個問題問清楚</em>',
      intro: '先釐清使用者、工作單位、流程與完成結果',
      commands: '/ceo-workbench-builder\n/pm-workbench-planner\n/grill-me',
      prompt: '請啟用 /ceo-workbench-builder、/pm-workbench-planner 與 /grill-me，先不要生成畫面、卡片、API 或程式碼\n請用 /grill-me 一次問一個問題，依序確認：誰在用、每天反覆處理什麼、事情從紀錄到完成怎麼運作、最後要看到進度、風險、成效或復盤什麼\n每個問題都要追問實際角色、工作單位、輸入資料、負責人、期限、狀態、完成條件與資料來源，答案不完整時標示待確認，不要自行補猜\n四個問題回答完成後，請用 /pm-workbench-planner 整理產品簡報，包含目標用戶、核心場景、工作流程、角色責任、資料來源、權限、頁面範圍、驗收條件與第一版不做的事情\n請將事實、推論、建議與待確認分開，先讓我確認產品簡報與範圍，確認前不要進入設計、MCP、Agent 規劃或開發'
    },
    'details.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>設計 CEO 四個操作區</em>',
      intro: '把推、看、決、令轉成可操作的 CEO 介面',
      commands: '/ceo-workbench-builder\n/pm-workbench-planner\n/emil-design-eng',
      prompt: '請啟用 /ceo-workbench-builder、/pm-workbench-planner 與 /emil-design-eng，檢查 CEO／老闆使用工作台時的推、看、決、令四個操作區\n請分別定義：推送今日簡報與風險提醒、查看全局進度與目標差距、根據事實與方案做決策、把決策拆成任務並追蹤執行回報\n每個操作區都要列出使用者要看的資料、資料來源、更新時間、負責人、可執行動作、完成條件與下一步，不能只做數字卡片\n請檢查 CEO 是否能在一頁內先看到最重要的事，再進入全局、決策與任務；AI 只能整理事實與提出建議，正式決策與通知必須由 CEO 確認\n請用 /emil-design-eng 檢查四個操作區的資訊層級、狀態、可讀性、空白狀態、錯誤狀態、逾期狀態與手機適配\n請將事實、推論、建議與待確認分開，先提出介面修正方案，等我確認後再修改程式或建立正式資料'
    },
    'use.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>照流程開始工作</em>',
      intro: '先啟用規範，再從需求釐清走到 Web 驗收',
      commands: '/ceo-workbench-builder\n/pm-workbench-planner\n/grill-me',
      prompt: '請啟用 /ceo-workbench-builder、/pm-workbench-planner 與 /grill-me，協助我把想法推進成可長期使用的工作台或駕駛艙\n請先用 /grill-me 一次問一個問題，確認誰在用、每天反覆處理什麼、事情從紀錄到完成怎麼運作、最後要看到進度、風險、成效或復盤什麼\n再用 /pm-workbench-planner 整理產品簡報，包含目標用戶、核心場景、工作對象、角色責任、頁面結構、資料來源、權限、流程狀態與驗收條件\n請依序執行：需求釐清 → 產品簡報 → 可編輯設計稿 → MCP 與 Agent 規劃 → Web 開發 → 實際驗收 → 持續優化\n先完成 Web 與穩定網址，再規劃手機 App；每一階段都要列出事實、推論、建議與待確認事項，缺少資料不得猜測，不要跳過 brief 或直接產生畫面\n未經我確認產品簡報與範圍，不要修改程式、建立正式資料或對外發布'
    },
    'safety.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>守住工作台邊界</em>',
      intro: '讓 AI 提供建議，但由負責人確認正式動作',
      commands: '/ceo-workbench-builder\n/emil-design-eng',
      prompt: '請啟用 /ceo-workbench-builder 與 /emil-design-eng，檢查這個工作台或駕駛艙的安全邊界\n所有內容請分成事實、推論、建議與待確認，先引用資料來源、觀測時間、負責人與證據，再提出建議\n請逐項檢查 AI 建議、正式資料、決策、任務、通知、發布、外部承諾、付款、刪除與其他高風險操作是否有清楚的權限、確認人、審計紀錄、取消方式與失敗回復\nAI 只能提供建議，不能代替 CEO 或授權負責人做正式決策，也不能自行修改正式資料、發送通知、對外發布或執行高風險操作\n請輸出已通過、未通過、待確認三種狀態，附上風險、修正建議與驗收步驟；缺少資料不得猜測，未經我確認不要修改程式或執行正式動作'
    },
    'templates.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>套用模板與案例</em>',
      intro: '先釐清工作對象，再選擇最接近的流程模板',
      commands: '/ceo-workbench-builder\n/pm-workbench-planner\n/grill-me\n/emil-design-eng',
      prompt: '我要建立一套 CEO 駕駛艙系統，請先用 /grill-me 一次問一個問題，確認目標用戶、每天反覆處理的工作、從紀錄到完成的流程，以及最後要看到的進度、風險或復盤\n再用 /pm-workbench-planner 整理產品 brief、資料欄位、角色權限、狀態與驗收條件\n請用本頁三個角色模板設計同一套系統的三種工作台介面：CEO／老闆看全局、判斷風險、確認決策；主管／負責人補資料、拆任務、安排期限；執行者／員工收通知、做任務、回報結果\n三個角色共用同一套資料模型、流程、權限與驗收規則，但首頁資訊層級、可做動作與回報方式必須不同，請用 /emil-design-eng 檢查桌面與手機介面、空白、逾期、阻塞與無權限狀態\n請從本頁三個角色案例選出最接近的模板，列出可沿用與必須改寫的部分，缺少資料請標示待確認，不要直接產生不適用的畫面或程式'
    },
    'definition.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>完成驗收工作台</em>',
      intro: '把流程、資料、任務與結果逐項驗收',
      commands: '/ceo-workbench-builder\n/emil-design-eng',
      prompt: '請依照完成驗收條件檢查這個工作台或駕駛艙\n逐項確認資料可追溯、流程可執行、任務可驗收、結果可復盤、權限有邊界與失敗可恢復\n請用已通過、未通過、待確認三種狀態回報，附上證據來源、影響、修正建議與驗證案例\n驗收完成後提出下一輪優化清單，未經確認不要修改程式或宣告正式完成'
    },
    'optimization.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>持續優化工作台</em>',
      intro: '把每次使用留下的證據帶回下一輪改善',
      commands: '/ceo-workbench-builder\n/emil-design-eng',
      prompt: '請同時使用 /ceo-workbench-builder 與 /emil-design-eng 協同檢查這個工作台最近的使用紀錄、錯誤、逾期、卡點、回饋與實際結果\n先分開整理事實、影響、推論、建議與待確認事項\n由 /ceo-workbench-builder 檢查流程、資料、權限、狀態、可追溯性與驗收條件，再由 /emil-design-eng 檢查資訊層級、操作步驟、可讀性、響應式與互動細節\n整合兩個 Skill 的結果，列出改善優先級、改動範圍、風險與驗收方式\n請先提出一份共同優化方案，等我確認後再修改，完成後用真實案例重新驗證並留下學習紀錄'
    },
    'solo-ceo.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>建立一人公司駕駛艙</em>',
      intro: '讓同一個人完成判斷、執行、回收與復盤',
      commands: '/ceo-workbench-builder\n/pm-workbench-planner\n/grill-me\n/emil-design-eng',
      prompt: '我要建立一個一人公司的 CEO 駕駛艙，請先用 grill-me 一次問一個問題，確認我每天反覆處理的工作、從靈感到完成的流程，以及最後要看到的進度、風險或復盤\n再用 pm-workbench-planner 整理最小產品簡報、資料欄位、工作狀態、提醒與驗收條件\n請把介面設計成一個人可以快速判斷、安排、執行、回收數據與復盤，不要套用多人公司的主管分派與員工管理介面\n請用 /emil-design-eng 檢查資訊層級、操作步驟、空白狀態與手機使用情境\n缺少資料請標示待確認，未經確認不要產生畫面或修改程式'
    },
    'workflow.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>建立可追蹤工作流程</em>',
      intro: '讓每個工作對象從紀錄走到結果，再回到下一輪復盤',
      commands: '/ceo-workbench-builder\n/pm-workbench-planner\n/grill-me',
      prompt: '請啟用 /ceo-workbench-builder、/pm-workbench-planner 與 /grill-me，檢查這個工作台的完整工作流程\n請依序整理靈感／紀錄、腳本／任務、安排期限、發布／通知、數據記錄與復盤六個階段，為每一階段列出輸入資料、負責人、狀態、完成條件、資料來源、更新時間與下一步\n請確認每個工作對象都能從結果追溯到數據、從數據追溯到發布、從發布追溯到任務、從任務追溯到原始紀錄\n請找出缺少的欄位、可能卡點、逾期條件與需要 CEO 決定的節點，缺少資料標示待確認，不要先生成不適用的畫面或程式'
    },
    'roles.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>設計三種工作台角色</em>',
      intro: '共用同一套資料，但讓 CEO、主管與執行者看到不同重點',
      commands: '/ceo-workbench-builder\n/pm-workbench-planner\n/emil-design-eng',
      prompt: '請啟用 /ceo-workbench-builder、/pm-workbench-planner 與 /emil-design-eng，為同一套工作台設計 CEO／老闆、主管／負責人、執行者／員工三種工作台介面\n請分別定義每個角色要看到的資訊、可以做的動作、需要提交的資料、可以查看的範圍、提醒方式與完成條件：CEO 聚焦全局、風險、決策與執行回報；主管聚焦資料、任務拆解、負責人與期限；執行者聚焦自己的任務、交付物、驗收條件與阻塞回報\n三個角色共用同一套資料模型與流程，但不要共用同一個首頁布局，請檢查權限、空白、逾期、阻塞與無權限狀態\n請先提出資訊層級與介面差異的設計方案，缺少資料標示待確認，未經確認不要修改程式'
    },
    'references.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>把靈感轉成設計決策</em>',
      intro: '研究互動、版面、元件與品牌，不直接複製別人的畫面',
      commands: '/ceo-workbench-builder\n/emil-design-eng',
      prompt: '請啟用 /ceo-workbench-builder 與 /emil-design-eng，依照本頁的 Cuelume、Paper Shaders、Deck Gallery、21st、Brand Archive 研究來源，檢查這個產品 brief 最適合參考哪些互動、版面、元件、色彩與品牌原則\n每次最多選一至兩個來源，請分別列出來源、觀察到的原則、授權或技術風險、沒有採用的原因，以及最後要轉成哪些設計 Token、元件、狀態或響應式規則\n請把研究結果套回 CEO 駕駛艙的目標用戶、核心場景與工作流程，不要直接複製網站圖像、文案、品牌識別或不適用的視覺效果\n缺少產品資料或來源資訊請標示待確認，先提出設計決策再等待確認'
    },
    'skill.html': {
      eyebrow: 'COPY TO START',
      title: '啟用 Skill<br /><em>把規範交給開發流程</em>',
      intro: '從需求釐清、設計交接到 MCP、Agent 與驗收都使用同一套規則',
      commands: '/ceo-workbench-builder\n/pm-workbench-planner',
      prompt: '請啟用 /ceo-workbench-builder 與 /pm-workbench-planner，依照本 Skill 的規範整理一份可開發的產品 brief\n先確認四個問題：誰在用、每天反覆處理什麼、事情從紀錄到完成怎麼運作、最後要看到什麼結果，再整理目標用戶、核心場景、工作單位、角色責任、資料來源、權限、流程狀態、頁面範圍與驗收條件\n接著規劃 PM Skill → 可編輯設計源文件 → MCP → Agent 規劃 → Web 開發 → 完成驗收與持續優化的交接資料\n請把事實、推論、建議與待確認分開，沒有 brief 或負責人確認前不要生成畫面、程式碼、資料庫或正式通知'
    },
  }

  const pageName = window.location.pathname.split('/').pop() || 'index.html'
  const developmentNav = [...document.querySelectorAll('.docs-sidebar-nav')].find((nav) => nav.getAttribute('aria-label') === '開發')

  document.querySelectorAll('.docs-sidebar-link[href="./SKILL.md"]').forEach((link) => link.remove())

  if (developmentNav && !developmentNav.querySelector('[href="./solo-ceo.html"]')) {
    const soloLink = document.createElement('a')
    soloLink.className = 'docs-sidebar-link'
    soloLink.href = './solo-ceo.html'
    soloLink.innerHTML = '<span class="nav-icon" aria-hidden="true">◉</span><span>一人 CEO</span>'
    if (pageName === 'solo-ceo.html') soloLink.setAttribute('aria-current', 'page')
    const optimizationLink = developmentNav.querySelector('[href="./optimization.html"]')
    developmentNav.insertBefore(soloLink, optimizationLink || null)
  }

  const promptSet = promptSets[pageName]
  const article = document.querySelector('.docs-article')

  if (promptSet && article) {
    if (pageName === 'install.html') article.querySelector('.prompt-pair')?.closest('.docs-article-section')?.remove()
    const section = document.createElement('section')
    section.className = 'docs-article-section developer-prompt-section'
    section.dataset.combinedPrompt = `${promptSet.commands}\n\n${promptSet.prompt}`
    section.innerHTML = `
      <p class="eyebrow">${promptSet.eyebrow}</p>
      <h2>${promptSet.title}</h2>
      <article class="developer-prompt-unified">
        <header class="developer-prompt-unified-head"><div><strong>啟用 Skill＋詳細提示詞</strong><p>${promptSet.intro}</p></div><span>ONE PROMPT</span></header>
        <div class="developer-prompt-unified-grid">
          <div class="developer-prompt-block developer-prompt-enable"><header><strong>啟用 Skill</strong><span>ENABLE</span></header><pre><code>${promptSet.commands}</code></pre></div>
          <div class="developer-prompt-block developer-prompt-detail"><header><strong>詳細提示詞</strong><span>DETAILED PROMPT</span></header><pre><code>${promptSet.prompt}</code></pre></div>
        </div>
        <footer class="developer-prompt-unified-actions"><span>一次複製 Skill 指令與完整工作要求</span><button class="prompt-copy" type="button" data-copy-combined>複製完整提示詞</button></footer>
      </article>
      <div class="developer-prompt-note"><span>使用時先讀取現有文件，再讓負責人確認範圍與下一步</span></div>`
    article.appendChild(section)
  }

  document.querySelectorAll('[data-copy-combined]').forEach((button) => {
    button.addEventListener('click', async () => {
      const code = button.closest('.developer-prompt-section')?.dataset.combinedPrompt || ''
      const original = button.textContent
      button.textContent = '已複製'
      window.setTimeout(() => { button.textContent = original }, 1400)
      try {
        await navigator.clipboard.writeText(code)
      } catch {
        const textarea = document.createElement('textarea')
        textarea.value = code
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        textarea.remove()
      }
    })
  })

  const button = document.createElement('button')

  button.type = 'button'
  button.className = 'back-to-top'
  button.setAttribute('aria-label', '回到頂端')
  button.setAttribute('title', '回到頂端')
  button.innerHTML = '<span aria-hidden="true">↑</span>'

  const updateVisibility = () => {
    button.classList.toggle('is-visible', window.scrollY > 320)
  }

  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  })

  document.body.appendChild(button)
  window.addEventListener('scroll', updateVisibility, { passive: true })
  updateVisibility()
})()
