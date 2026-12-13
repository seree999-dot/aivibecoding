/* ==========================================================================
   AI Vibe Code — Interactive Script (Day/Night Mode + TH/EN Language Switcher)
   ========================================================================== */

const TRANSLATIONS = {
  th: {
    pageTitle: 'AI Vibe Code | รายวิชาพัฒนาซอฟต์แวร์ยุคใหม่ด้วย AI',
    themeToLight: 'กลางวัน',
    themeToDark: 'กลางคืน',
    fontDecrease: 'ลดขนาดตัวอักษร',
    fontReset: 'ขนาดตัวอักษรปกติ (100%)',
    fontIncrease: 'เพิ่มขนาดตัวอักษร',
    nav: {
      overview: 'เกี่ยวกับวิชา',
      syllabus: 'เนื้อหาการเรียน',
      promptLab: 'ตัวอย่าง Vibe',
      tools: 'เครื่องมือ',
      projects: 'ผลงาน',
      assessment: 'การประเมินผล',
      quiz: 'แบบทดสอบ',
      tutor: 'Tutor',
      register: 'ลงทะเบียน',
      faq: 'FAQ',
      cta: 'ดูแผนการสอน'
    },
    hero: {
      badge: 'รายวิชาใหม่ • ภาคการศึกษา 2569',
      title: 'เปลี่ยนไอเดียเป็นซอฟต์แวร์จริงด้วย <span class="gradient-text">AI Vibe Code</span>',
      subtitle: 'เรียนรู้ศาสตร์แห่ง <strong>Vibe Coding</strong> — การออกแบบ สั่งงาน ตรวจสอบ และพัฒนาเว็บแอปพลิเคชันร่วมกับ AI อย่างเป็นระบบ เปลี่ยนจากการท่องจำ Syntax มาสู่การสร้างสรรค์ผลงานที่ใช้งานได้จริง',
      ctaPrimary: 'เริ่มสำรวจเนื้อหา',
      ctaSecondary: 'ลองดูตัวอย่าง Prompt',
      stat1: 'โมดูลเข้มข้น',
      stat2: 'ลงมือทำจริง (Hands-on)',
      stat3: 'โปรเจกต์ออนไลน์จริง',
      promptLabel: '💬 Prompt ของผู้เรียน',
      aiStatus: 'AI กำลังสร้างโครงสร้าง HTML + CSS + JS...',
      previewLabel: '✨ ผลลัพธ์จำลอง',
      cycleBtn: 'เปลี่ยนตัวอย่าง ↻'
    },
    overview: {
      title: 'AI Vibe Code คืออะไร?',
      desc: 'แนวทางการพัฒนาซอฟต์แวร์ยุคใหม่ที่ผสาน <strong>ความคิดสร้างสรรค์และการออกแบบของมนุษย์</strong> เข้ากับ <strong>ความเร็วและความแม่นยำของ AI</strong> เพื่อให้ทุกคนสามารถสร้างเครื่องมือและเว็บไซต์ได้จริง',
      bannerCaption: 'จากไอเดีย → บริบทและคำสั่ง (Prompt) → เว็บแอปพลิเคชันที่ใช้งานได้จริง',
      c1Title: 'เน้นไอเดียและการแก้ปัญหา',
      c1Desc: 'โฟกัสที่การออกแบบประสบการณ์ผู้ใช้ (UX) และโจทย์จริง แทนการติดอยู่กับ Syntax ที่ซับซ้อน',
      c2Title: 'Prompt & Context เป็นระบบ',
      c2Desc: 'ฝึกสื่อสารกับ AI อย่างแม่นยำ แตกโจทย์ใหญ่เป็นงานย่อย และควบคุมโครงสร้างโค้ดให้อยู่หมัด',
      c3Title: 'อ่านเป็น แก้บั๊กได้',
      c3Desc: 'ไม่ปล่อยให้ AI ทำงานแบบกล่องดำ เรียนรู้วิธีตรวจสอบ ทดสอบ และแก้ไขจุดบกพร่องอย่างมืออาชีพ',
      c4Title: 'สร้างและ Deploy ขึ้นเว็บจริง',
      c4Desc: 'จบรายวิชาพร้อมผลงานจริงที่เปิดใช้งานผ่าน URL ได้ทันที ใช้ต่อยอดเป็น Portfolio ได้เลย',
      loTitle: '🎓 ผลลัพธ์การเรียนรู้ (Learning Outcomes)',
      lo1: 'เข้าใจหลักการและจริยธรรมของการพัฒนาซอฟต์แวร์ร่วมกับ AI',
      lo2: 'เขียน Prompt และจัดการบริบท (Context) เพื่อสร้างหน้าเว็บด้วย HTML, CSS, JavaScript ได้',
      lo3: 'ตรวจสอบความถูกต้อง แก้ไขข้อผิดพลาด (Debugging) และปรับปรุงคุณภาพโค้ดได้',
      lo4: 'ออกแบบและนำส่งเว็บแอปพลิเคชันจริงขึ้นระบบออนไลน์ได้ด้วยตนเอง',
      audTitle: '👥 รายวิชานี้เหมาะกับใคร?',
      aud1: '<strong>ผู้เริ่มต้น (Non-Coder):</strong> มีไอเดียอยากสร้างเว็บหรือเครื่องมือ แต่ยังไม่เคยเขียนโค้ดมาก่อน',
      aud2: '<strong>นักศึกษาและสายครีเอทีฟ:</strong> อยากสร้าง Prototype, Portfolio หรือสื่อการเรียนรู้แบบโต้ตอบได้ไวขึ้น',
      aud3: '<strong>นักพัฒนาซอฟต์แวร์:</strong> ต้องการยกระดับ Workflow ด้วย AI Coding Assistants ให้ทำงานได้เร็วและมีคุณภาพสูงขึ้น'
    },
    syllabus: {
      title: 'โครงสร้างเนื้อหารายวิชา (6 โมดูล)',
      desc: 'ออกแบบการเรียนรู้แบบไต่ระดับ จากพื้นฐานแนวคิด สู่การลงมือสร้างและนำขึ้นออนไลน์จริง',
      expandAll: 'เปิดดูทั้งหมด',
      collapseAll: 'พับเก็บทั้งหมด',
      m1Title: 'รู้จัก AI Vibe Coding & Mindset ยุคใหม่',
      m1Desc: 'ปูพื้นฐานความเข้าใจว่า Vibe Coding คืออะไร แตกต่างจากการเขียนโปรแกรมแบบเดิมอย่างไร และบทบาทของมนุษย์ในฐานะ "ผู้กำกับและสถาปนิกระบบ"',
      m1Tag3: 'โครงสร้างเว็บไซต์เบื้องต้น',
      m1Tag4: 'Workshop: สร้างหน้าเว็บแรกใน 15 นาที',
      m2Title: 'เครื่องมือ AI สำหรับการพัฒนาซอฟต์แวร์',
      m2Desc: 'ทำความรู้จักและเปรียบเทียบเครื่องมือ AI Coding ยอดนิยม พร้อมวิธีตั้งค่าสภาพแวดล้อมการทำงาน (Workspace) ให้พร้อมใช้งาน',
      m2Tag4: 'การจัดระเบียบไฟล์โปรเจกต์',
      m3Title: 'Prompting & Context Engineering สำหรับงานโค้ด',
      m3Desc: 'เทคนิคการเขียนคำสั่งแบบมีโครงสร้าง การระบุข้อกำหนด (Specification), การวางแผนก่อนสั่งสร้าง และการควบคุมบริบทไม่ให้ AI หลุดโจทย์',
      m3Tag3: 'การแตกงาน (Task Decomposition)',
      m4Title: 'สร้าง Web App แบบโต้ตอบได้ (HTML / CSS / JS)',
      m4Desc: 'ลงมือสร้างเว็บแอปที่ใช้งานได้จริง มีการจัดการข้อมูลบนเบราว์เซอร์ (LocalStorage), แสดงผลรองรับมือถือ (Responsive) และมีลูกเล่นอินเทอร์แอ็กทีฟ',
      m4Tag4: 'Workshop: แอปจัดการงาน / Quiz App',
      m5Title: 'Debugging, Testing & Code Safety',
      m5Desc: 'วิธีอ่าน Error จาก Console, การส่งบริบทบั๊กให้ AI ช่วยวิเคราะห์อย่างถูกจุด รวมถึงข้อควรระวังเรื่องความปลอดภัยและข้อมูลส่วนตัว',
      m5Tag3: 'พื้นฐานความปลอดภัยเว็บ',
      m6Title: 'Capstone Project & การ Deploy ขึ้นออนไลน์จริง',
      m6Desc: 'ออกแบบ พัฒนา และนำเสนอโปรเจกต์จบรายวิชา พร้อมนำขึ้นเผยแพร่ออนไลน์ผ่าน GitHub Pages หรือ Cloudflare Pages',
      m6Tag1: 'Git & GitHub พื้นฐาน'
    },
    lab: {
      title: 'ตัวอย่างกระบวนการ Vibe Coding',
      desc: 'เปรียบเทียบคำสั่ง (Prompt) ที่ดี กับผลลัพธ์โค้ดและการทำงานจริงที่ได้จากการสื่อสารกับ AI',
      tab1: '1. Prompt ที่สั่ง',
      tab2: '2. โค้ดที่ AI สร้าง',
      tab3: '3. เทคนิคเบื้องหลัง',
      promptLabel: 'ตัวอย่าง Prompt เชิงโครงสร้าง (Structured Prompt)',
      codeLabel: 'ตัวอย่างฟังก์ชัน JavaScript ที่ได้ (script.js)',
      copyPrompt: 'คัดลอก Prompt',
      copyCode: 'คัดลอกโค้ด',
      copied: 'คัดลอกแล้ว ✓',
      copyFailed: 'คัดลอกไม่สำเร็จ',
      promptSample: `บทบาท: ผู้เชี่ยวชาญด้าน Frontend และ UI Design
เป้าหมาย: สร้างหน้าเว็บ "AI Vibe Code" แบบแยกไฟล์ (index.html, styles.css, script.js)

ข้อกำหนดหลัก:
1. รองรับ Responsive ทั้งคอมพิวเตอร์และมือถือ
2. มีโหมดกลางวัน/กลางคืน และสลับภาษาไทย/อังกฤษได้ พร้อมบันทึกใน localStorage
3. แสดงโครงสร้างบทเรียนแบบ Accordion เปิด-ปิดได้
4. ใช้ฟอนต์ภาษาไทยและอังกฤษที่อ่านง่าย (Prompt / Noto Sans Thai)

ขั้นตอนการทำงาน:
- ร่างโครงสร้างเนื้อหาให้ตรวจสอบก่อนลงมือสร้างไฟล์จริง`,
      tip1Title: '1. ระบุบริบทและเป้าหมายให้ชัด',
      tip1Desc: 'บอก AI ว่ากำลังสร้างอะไร เพื่อใคร และต้องการโครงสร้างไฟล์แบบไหน ผลลัพธ์จะตรงใจตั้งแต่ครั้งแรก',
      tip2Title: '2. วางแผนก่อนสร้าง (Plan First)',
      tip2Desc: 'ให้ AI ร่างโครงสร้างก่อนลงมือเขียนโค้ด ช่วยลดการแก้ซ้ำและทำให้เรามองเห็นภาพรวมครบถ้วน',
      tip3Title: '3. ค่อยๆ ปรับทีละส่วน (Iterate)',
      tip3Desc: 'เมื่อได้โครงสร้างหลักแล้ว ค่อยสั่งเพิ่มฟีเจอร์หรือปรับดีไซน์ทีละจุด จะควบคุมคุณภาพได้ง่ายกว่า'
    },
    tools: {
      title: 'เครื่องมือและเทคโนโลยีที่ใช้เรียน',
      desc: 'คัดสรรเครื่องมือมาตรฐานที่ใช้งานจริงในวงการ ตั้งแต่ระดับเริ่มต้นจนถึงการนำขึ้นออนไลน์',
      t1Desc: 'พื้นฐานเว็บมาตรฐานที่เปิดได้ทุกอุปกรณ์โดยไม่ต้องติดตั้งเซิร์ฟเวอร์ซับซ้อน',
      t2Desc: 'ใช้ AI IDE และผู้ช่วยเขียนโค้ดในการออกแบบ สร้าง และปรับปรุงซอฟต์แวร์',
      t3Desc: 'จัดเก็บเวอร์ชันของโค้ดอย่างปลอดภัย ย้อนกลับได้ และทำงานร่วมกับทีมได้',
      t4Desc: 'เผยแพร่เว็บไซต์ขึ้นอินเทอร์เน็ตฟรีผ่าน GitHub Pages หรือ Cloudflare Pages'
    },
    projects: {
      title: 'ตัวอย่างผลงานที่สร้างได้หลังเรียนจบ',
      desc: 'ไอเดียโปรเจกต์ที่ผู้เรียนสามารถออกแบบและพัฒนาได้จริงภายในรายวิชา',
      p1Desc: 'เว็บไซต์แนะนำตัวพร้อมแกลเลอรีผลงาน โหมดกลางวัน/กลางคืน และฟอร์มติดต่อสำหรับยื่นสมัครงานหรือฝึกงาน',
      p2Desc: 'เว็บแอปจัดการตารางอ่านหนังสือ นับเวลา Pomodoro และบันทึกความคืบหน้าลงเบราว์เซอร์อัตโนมัติ',
      p3Desc: 'แอปทบทวนบทเรียนแบบโต้ตอบ สุ่มคำถาม สรุปคะแนนทันที พร้อมระบบสร้างชุดการ์ดคำศัพท์เองได้'
    },
    assessment: {
      title: 'การประเมินผลและข้อมูลรายวิชา',
      scoreTitle: '📋 เกณฑ์การประเมินผล (100%)',
      s1: 'การเข้าเรียนและการมีส่วนร่วมในชั้นเรียน',
      s2: 'Workshop & แบบฝึกหัดประจำโมดูล',
      s3: 'Capstone Project (โปรเจกต์จบ & นำเสนอ)',
      infoTitle: '👨‍🏫 ข้อมูลการเรียนและผู้สอน',
      k1: 'ชื่อรายวิชา',
      v1: 'AI Vibe Code (การพัฒนาซอฟต์แวร์ด้วย AI)',
      k2: 'รูปแบบการเรียน',
      v2: 'บรรยาย + ปฏิบัติการ (Workshop-Based)',
      k3: 'อาจารย์ผู้สอน',
      v3: '[ระบุชื่อผู้สอน / ทีมผู้สอน]',
      k4: 'ตารางเรียน',
      v4: '[ระบุวันและเวลาเรียน เช่น ทุกวันพุธ 13:00 – 16:00 น.]',
      k5: 'ช่องทางติดต่อ',
      v5: '[อีเมลหรือช่องทางติดต่อของรายวิชา]'
    },
    faq: {
      title: 'คำถามที่พบบ่อย',
      q1: 'ไม่มีพื้นฐานการเขียนโปรแกรมมาก่อน เรียนวิชานี้ได้ไหม?',
      a1: 'เรียนได้ครับ รายวิชานี้ออกแบบมาให้เริ่มตั้งแต่พื้นฐานแนวคิดและวิธีสื่อสารกับ AI พร้อมปูพื้นฐานโครงสร้างเว็บเท่าที่จำเป็นต่อการตรวจสอบและปรับแต่งงาน',
      q2: 'ต้องเตรียมอุปกรณ์หรือซอฟต์แวร์อะไรบ้าง?',
      a2: 'คอมพิวเตอร์โน้ตบุ๊ก (Windows หรือ macOS) ที่เชื่อมต่ออินเทอร์เน็ตได้ พร้อมเว็บเบราว์เซอร์ (Chrome/Edge) และโปรแกรมแก้ไขโค้ด โดยในโมดูลที่ 2 จะมีคู่มือติดตั้งเครื่องมือทั้งหมดทีละขั้นตอน',
      q3: 'เรียนจบแล้วจะได้อะไรติดตัวกลับไป?',
      a3: 'คุณจะได้ทักษะการออกแบบและสร้างซอฟต์แวร์ร่วมกับ AI อย่างเป็นระบบ, ชุดเทมเพลต Prompt ที่ใช้งานได้จริง และเว็บไซต์โปรเจกต์จบที่ออนไลน์พร้อมลิงก์สำหรับใส่ใน Portfolio'
    },
    footer: {
      copy: '© 2026 รายวิชา AI Vibe Code • สร้างด้วย HTML5, CSS3 และ JavaScript',
      top: 'กลับขึ้นด้านบน ↑'
    },
    quiz: {
      title: 'แบบทดสอบวัดความเข้าใจ (10 ข้อ)',
      desc: 'ทดสอบความรู้จากเนื้อหาทั้ง 6 โมดูล ระบบตรวจให้คะแนนอัตโนมัติพร้อมเฉลยและคำอธิบายครบทุกข้อ',
      metaCount: '📝 10 ข้อปรนัย',
      metaPass: '🎯 เกณฑ์ผ่าน 60% (6/10)',
      metaInstant: '⚡ ตรวจคะแนนทันที + เฉลย',
      studentIdLabel: 'รหัสนักศึกษา',
      studentNameLabel: 'ชื่อ-นามสกุล',
      startBtn: 'เริ่มทำแบบทดสอบ →',
      prevBtn: '← ข้อก่อนหน้า',
      nextBtn: 'ข้อถัดไป →',
      submitBtn: 'ส่งคำตอบและตรวจคะแนน ✓',
      retakeBtn: 'ทำแบบทดสอบใหม่ ↻',
      reviewTitle: '📋 เฉลยและคำอธิบายครบทั้ง 10 ข้อ',
      counterTpl: 'ข้อที่ {cur} / {total}',
      answeredTpl: 'ตอบแล้ว {done} / {total}',
      missingAnswers: 'กรุณาตอบให้ครบทั้ง 10 ข้อก่อนส่งคำตอบ (ยังเหลือ {left} ข้อ)',
      lastScoreTpl: 'คะแนนล่าสุด: {score}/10 ({pct}%)',
      gradeExcellent: '🏆 ยอดเยี่ยม (Vibe Master)',
      gradeGood: '⭐ ดีมาก (Ready to Build)',
      gradePass: '👍 ผ่านเกณฑ์ (Passed)',
      gradeReview: '📚 ควรทบทวนเนื้อหาเพิ่ม',
      headlinePass: 'ยินดีด้วย! คุณผ่านเกณฑ์แบบทดสอบรายวิชา AI Vibe Code',
      headlineFail: 'ยังไม่ผ่านเกณฑ์ 60% ลองทบทวนเฉลยด้านล่างแล้วทำใหม่อีกครั้งนะครับ',
      yourAnswer: 'คำตอบของคุณ:',
      correctAnswer: 'คำตอบที่ถูกต้อง:',
      explanationLabel: 'คำอธิบาย:',
      savedToSheet: 'บันทึกคะแนนลงเครื่องและส่งไปที่ Google Sheet (แท็บ QuizScores) แล้ว ✓',
      savedLocalOnly: 'บันทึกคะแนนไว้ในเครื่องเรียบร้อยแล้ว ✓',
      anonymous: 'ผู้เรียนทั่วไป'
    },
    tutor: {
      title: 'Tutor AI — ถาม-ตอบได้ทุกเรื่อง',
      desc: 'ผู้ช่วยติวเตอร์อัจฉริยะขับเคลื่อนด้วย Google Gemini รุ่นฟรีล่าสุด (Gemini 3.8 Flash) ถามได้ทุกเนื้อหา ทั้งการเขียนโค้ด แนวคิด AI วิทยาศาสตร์ ภาษา หรือการบ้าน',
      modelLabel: 'โมเดล:',
      clearBtn: '↺ เริ่มบทสนทนาใหม่',
      sendBtn: 'ถาม Tutor →',
      placeholder: 'พิมพ์คำถามเรื่องอะไรก็ได้ เช่น อธิบาย API คืออะไรแบบเข้าใจง่าย...',
      welcome: 'สวัสดีครับ! ผมคือ AI Tutor (ขับเคลื่อนด้วย Google Gemini 3.8 Flash)\nคุณสามารถถามได้ทุกเรื่อง ไม่ว่าจะเป็นการเขียนโปรแกรม HTML/CSS/JS, เทคนิค AI Vibe Coding, คณิตศาสตร์, วิทยาศาสตร์, ภาษาอังกฤษ หรือสรุปบทเรียน ถามมาได้เลยครับ!',
      thinking: 'กำลังคิดคำตอบด้วย Google Gemini...',
      configSummary: '⚙️ ตั้งค่าการเชื่อมต่อ Google Gemini API (ปลอดภัย ไม่ฝัง Key ใน GitHub)',
      configHint: 'ระบบรองรับ 2 วิธี: (1) ตั้งค่า GEMINI_API_KEY ใน Google Apps Script Properties เพื่อให้ทุกคนใช้งานได้โดยไม่เปิดเผย Key หรือ (2) วาง API Key ด้านล่างเพื่อใช้งานตรงจากเบราว์เซอร์เครื่องนี้ (เก็บไว้เฉพาะใน localStorage)',
      saveKeyBtn: 'บันทึก Key',
      clearKeyBtn: 'ล้าง Key',
      keySaved: 'บันทึก Gemini API Key ไว้ในเบราว์เซอร์เครื่องนี้แล้ว ✓ พร้อมถาม Tutor ได้ทันที',
      keyCleared: 'ล้าง API Key จากเบราว์เซอร์แล้ว',
      keyMissing: 'ยังไม่ได้ตั้งค่า GEMINI_API_KEY (กรุณาตั้งค่าใน Google Apps Script Properties หรือวาง Key ในกล่อง ⚙️ ตั้งค่าด้านล่าง)',
      errorPrefix: 'ไม่สามารถเชื่อมต่อ Gemini API ได้:',
      starters: [
        'อธิบาย HTML, CSS, JavaScript แบบเข้าใจง่าย',
        'ขอตัวอย่าง Prompt สร้างเว็บขายของสวยๆ',
        'วิธีแก้ Error ใน JavaScript สำหรับมือใหม่',
        'สรุปความแตกต่างระหว่าง AI กับ Machine Learning'
      ]
    },
    register: {
      title: 'ลงทะเบียนและเก็บข้อมูลนักศึกษา',
      desc: 'กรอกข้อมูลนักศึกษาเพื่อจัดเก็บลง Google Sheet ของรายวิชาโดยอัตโนมัติ รองรับการสำรองข้อมูลออฟไลน์และส่งออกเป็นไฟล์ CSV',
      fStudentId: 'รหัสนักศึกษา *',
      fFullName: 'ชื่อ-นามสกุล *',
      fEmail: 'อีเมล *',
      fMajor: 'คณะ / สาขาวิชา *',
      fYear: 'ชั้นปี',
      y1: 'ชั้นปีที่ 1',
      y2: 'ชั้นปีที่ 2',
      y3: 'ชั้นปีที่ 3',
      y4: 'ชั้นปีที่ 4',
      yOther: 'บุคคลทั่วไป / อื่นๆ',
      fExp: 'พื้นฐานการเขียนโค้ด',
      exp1: 'ยังไม่มีพื้นฐาน (Non-Coder)',
      exp2: 'มีพื้นฐานเบื้องต้น',
      exp3: 'เขียนโค้ดได้ปานกลาง – คล่อง',
      fIdea: 'ไอเดียเว็บหรือโปรเจกต์ที่อยากสร้าง (ไม่บังคับ)',
      submit: 'บันทึกข้อมูลลง Google Sheet',
      submitting: 'กำลังบันทึกข้อมูล...',
      exportCsv: 'ส่งออก CSV',
      sheetTitle: '📊 สถานะการจัดเก็บ Google Sheet',
      sheetDesc: 'ข้อมูลทุกชุดจะถูกจัดโครงสร้างอัตโนมัติ (วันเวลา, รหัสนักศึกษา, ชื่อ, อีเมล, สาขา, ชั้นปี, พื้นฐาน และไอเดีย) พร้อมป้องกันรหัสนักศึกษาซ้ำ',
      connLabel: 'การเชื่อมต่ออัตโนมัติ',
      connLocal: 'โหมดสำรองในเครื่อง (รอ URL)',
      connOnline: 'เชื่อมต่อ Google Sheet พร้อมใช้งาน ✓',
      savedCountLabel: 'ข้อมูลที่บันทึกไว้ในเครื่องนี้',
      openSheet: 'เปิด Google Sheet ↗',
      syncNow: 'ซิงก์รายการค้างส่ง ↻',
      setupSummary: '⚙️ ตั้งค่าลิงก์ Google Apps Script (สำหรับผู้สอน)',
      setupHint: 'นำโค้ดจากไฟล์ google-apps-script/Code.gs ไป Deploy เป็น Web App ใน Google Sheet แล้ววาง URL ด้านล่างเพื่อส่งข้อมูลเข้าชีตอัตโนมัติ:',
      saveUrl: 'บันทึก',
      msgSynced: 'บันทึกข้อมูลลง Google Sheet เรียบร้อยแล้ว ✓',
      msgLocalSaved: 'บันทึกข้อมูลลงเครื่องแล้ว ✓ (ตั้งค่า Web App URL เพื่อส่งเข้า Google Sheet อัตโนมัติ หรือกดส่งออก CSV)',
      msgUrlSaved: 'บันทึกลิงก์เชื่อมต่อ Google Apps Script เรียบร้อยแล้ว ✓',
      msgUrlInvalid: 'กรุณากรอก URL ของ Google Apps Script ที่ขึ้นต้นด้วย https://',
      msgNoCsvData: 'ยังไม่มีข้อมูลนักศึกษาที่บันทึกไว้ในเครื่องนี้',
      msgSyncDone: 'ซิงก์ข้อมูลค้างส่งขึ้น Google Sheet เรียบร้อยแล้ว ✓'
    },
    qr: {
      title: 'สแกน QR Code เพื่อเปิดเว็บไซต์บนมือถือ',
      desc: 'แชร์ให้เพื่อนหรือสแกนจากหน้าจอโปรเจกเตอร์เพื่อเข้าถึงแผนการสอนและลงทะเบียนรายวิชาได้ทันที',
      copyUrl: 'คัดลอกลิงก์',
      download: 'ดาวน์โหลด QR'
    },
    admin: {
      openBtn: '🔐 รายงาน Admin',
      modalTitle: 'ระบบรายงานผลการลงทะเบียน (Admin)',
      modalSubtitle: 'สรุปข้อมูลนักศึกษาที่ลงทะเบียนรายวิชา AI Vibe Code',
      logout: 'ออกจากระบบ',
      loginHeading: 'เข้าสู่ระบบผู้ดูแลรายวิชา',
      loginDesc: 'กรุณากรอกรหัสผ่านผู้ดูแลระบบเพื่อดูรายงานสรุปและรายชื่อนักศึกษา',
      passwordLabel: 'รหัสผ่าน Admin',
      loginBtn: 'เข้าสู่ระบบ',
      wrongPassword: 'รหัสผ่านไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง',
      kpiTotal: 'นักศึกษาทั้งหมด',
      kpiSynced: 'ซิงก์ลง Sheet แล้ว',
      kpiPending: 'ค้างส่ง / ในเครื่อง',
      kpiMajors: 'จำนวนสาขาวิชา',
      chartExp: 'สรุปตามพื้นฐานการเขียนโค้ด',
      chartYear: 'สรุปตามชั้นปี',
      searchPlaceholder: 'ค้นหารหัส, ชื่อ, อีเมล, สาขา...',
      filterAllYears: 'ทุกชั้นปี',
      filterAllExp: 'ทุกระดับพื้นฐาน',
      refreshSheet: '↻ โหลดจาก Google Sheet',
      exportReport: '📥 ส่งออก CSV',
      printReport: '🖨️ พิมพ์รายงาน',
      colTime: 'วันเวลา',
      colId: 'รหัสนักศึกษา',
      colName: 'ชื่อ-นามสกุล',
      colEmail: 'อีเมล',
      colMajor: 'สาขาวิชา',
      colYear: 'ชั้นปี',
      colExp: 'พื้นฐาน',
      colIdea: 'ไอเดียโปรเจกต์',
      colStatus: 'สถานะ',
      statusSynced: 'ลง Sheet แล้ว',
      statusPending: 'รอซิงก์',
      emptyTable: 'ยังไม่มีข้อมูลนักศึกษาที่ตรงกับเงื่อนไข',
      loadingSheet: 'กำลังดึงข้อมูลล่าสุดจาก Google Sheet...',
      loadedSheet: 'ดึงข้อมูลจาก Google Sheet เรียบร้อยแล้ว ✓',
      loadedFallback: 'แสดงข้อมูลที่บันทึกไว้ในเครื่อง (หากต้องการดึงรายชื่อจาก Sheet ให้อัปเดต Deploy Code.gs เวอร์ชันล่าสุด)',
      tabStudents: '📋 รายงานนักศึกษา',
      tabLogs: '📜 บันทึกกิจกรรม (Logfile)',
      logAllActions: 'ทุกกิจกรรม',
      logSearchPlaceholder: 'ค้นหากิจกรรม, เป้าหมาย, รายละเอียด...',
      downloadLog: '📄 ดาวน์โหลด .LOG',
      downloadLogCsv: '📥 ดาวน์โหลด .CSV',
      syncLogsSheet: '☁️ ซิงก์ลง Sheet',
      clearLogs: '🗑️ ล้าง Log',
      logColAction: 'กิจกรรม',
      logColTarget: 'เป้าหมาย',
      logColDetail: 'รายละเอียด',
      logColEnv: 'สภาพแวดล้อม',
      logEmpty: 'ยังไม่มีบันทึกกิจกรรมที่ตรงกับเงื่อนไข',
      logSummaryTpl: 'บันทึกกิจกรรมทั้งหมด {total} รายการ (รอซิงก์ {pending} รายการ)',
      logSyncSuccess: 'ซิงก์บันทึกกิจกรรมขึ้น Google Sheet (แท็บ ActivityLogs) เรียบร้อยแล้ว ✓',
      logSyncNone: 'ไม่มีรายการกิจกรรมค้างซิงก์',
      logCleared: 'ล้างบันทึกกิจกรรมในเครื่องเรียบร้อยแล้ว'
    },
    chat: {
      title: 'ผู้ช่วยรายวิชา AI Vibe Code',
      status: 'โหมดออฟไลน์ • ตอบจากข้อมูลในเว็บเท่านั้น',
      fabLabel: 'ถาม-ตอบ',
      placeholder: 'พิมพ์คำถามเกี่ยวกับรายวิชา...',
      exportTitle: 'ส่งออกประวัติถาม-ตอบ (CSV)',
      clearTitle: 'ล้างบทสนทนา',
      closeTitle: 'ปิดหน้าต่างแชท',
      noLogsYet: 'ยังไม่มีประวัติถาม-ตอบที่บันทึกไว้ครับ ลองพิมพ์คำถามก่อนนะครับ',
      welcome: 'สวัสดีครับ! ผมคือผู้ช่วยถาม-ตอบแบบออฟไลน์ของรายวิชา AI Vibe Code\nถามข้อมูลเกี่ยวกับเนื้อหา 6 โมดูล, เครื่องมือ, ตัวอย่างผลงาน, เกณฑ์การประเมินผล หรือ FAQ ในเว็บไซต์นี้ได้เลยครับ',
      fallback: 'ขออภัยครับ ผมสามารถตอบได้เฉพาะข้อมูลที่มีอยู่ในเว็บไซต์รายวิชา AI Vibe Code เท่านั้น\n\nลองถามเกี่ยวกับ:\n• AI Vibe Code คืออะไร / เหมาะกับใคร\n• โครงสร้างบทเรียนทั้ง 6 โมดูล\n• เครื่องมือที่ใช้เรียนและตัวอย่างผลงาน\n• เกณฑ์การประเมินผลและข้อมูลรายวิชา\n• คำถามที่พบบ่อย (FAQ)',
      gotoPrefix: 'ไปยังส่วนที่เกี่ยวข้อง →',
      suggestions: [
        'AI Vibe Code คืออะไร?',
        'มีกี่โมดูล เรียนอะไรบ้าง?',
        'เกณฑ์การให้คะแนน?',
        'ไม่มีพื้นฐานเรียนได้ไหม?',
        'ใช้เครื่องมืออะไรบ้าง?'
      ]
    }
  },
  en: {
    pageTitle: 'AI Vibe Code | Modern AI-Assisted Software Development Course',
    themeToLight: 'Day',
    themeToDark: 'Night',
    fontDecrease: 'Decrease font size',
    fontReset: 'Default font size (100%)',
    fontIncrease: 'Increase font size',
    nav: {
      overview: 'Overview',
      syllabus: 'Syllabus',
      promptLab: 'Vibe Demo',
      tools: 'Tools',
      projects: 'Projects',
      assessment: 'Assessment',
      quiz: 'Quiz',
      tutor: 'Tutor',
      register: 'Register',
      faq: 'FAQ',
      cta: 'View Syllabus'
    },
    hero: {
      badge: 'New Course • Academic Year 2026',
      title: 'Turn Ideas into Real Software with <span class="gradient-text">AI Vibe Code</span>',
      subtitle: 'Master the craft of <strong>Vibe Coding</strong> — systematically designing, prompting, verifying, and building real web applications with AI. Shift from memorizing syntax to shipping working products.',
      ctaPrimary: 'Explore Syllabus',
      ctaSecondary: 'See Prompt Demo',
      stat1: 'Core Modules',
      stat2: 'Hands-on Learning',
      stat3: 'Live Deployed Project',
      promptLabel: '💬 Student Prompt',
      aiStatus: 'AI is generating HTML + CSS + JS structure...',
      previewLabel: '✨ Live Preview',
      cycleBtn: 'Next Example ↻'
    },
    overview: {
      title: 'What is AI Vibe Code?',
      desc: 'A modern software development approach combining <strong>human creativity and product design</strong> with <strong>AI speed and precision</strong>, empowering anyone to build real tools and websites.',
      bannerCaption: 'From Idea → Context & Prompt → Live Interactive Web Application',
      c1Title: 'Idea & Problem First',
      c1Desc: 'Focus on user experience (UX) and real-world problem solving instead of getting stuck on complex syntax.',
      c2Title: 'Structured Prompt & Context',
      c2Desc: 'Communicate clearly with AI, break large goals into modular tasks, and keep code architecture clean.',
      c3Title: 'Read, Verify & Debug',
      c3Desc: 'Never treat AI as a black box. Learn how to inspect, test, and debug generated code like a pro.',
      c4Title: 'Build & Deploy Live',
      c4Desc: 'Finish the course with a live URL you can share immediately and showcase in your portfolio.',
      loTitle: '🎓 Learning Outcomes',
      lo1: 'Understand the principles, workflow, and ethics of AI-assisted software development.',
      lo2: 'Write structured prompts and manage context to build web pages with HTML, CSS, and JavaScript.',
      lo3: 'Verify functionality, debug errors systematically, and improve code quality and safety.',
      lo4: 'Design, build, and deploy a real web application to the internet independently.',
      audTitle: '👥 Who is This Course For?',
      aud1: '<strong>Beginners (Non-Coders):</strong> Have ideas for websites or tools with little to no prior coding experience.',
      aud2: '<strong>Students & Creators:</strong> Want to build prototypes, portfolios, or interactive learning tools much faster.',
      aud3: '<strong>Developers:</strong> Looking to supercharge their workflow using modern AI coding assistants effectively.'
    },
    syllabus: {
      title: 'Course Syllabus (6 Modules)',
      desc: 'A progressive, hands-on curriculum taking you from core mindset to deploying a live web app.',
      expandAll: 'Expand All',
      collapseAll: 'Collapse All',
      m1Title: 'Introduction to AI Vibe Coding & Modern Mindset',
      m1Desc: 'Understand what Vibe Coding is, how it differs from traditional coding, and your role as a system architect and director.',
      m1Tag3: 'Web Fundamentals',
      m1Tag4: 'Workshop: First Web Page in 15 Mins',
      m2Title: 'AI Tools & Developer Workspace Setup',
      m2Desc: 'Explore and compare popular AI coding tools, editors, and assistants while setting up a clean project workspace.',
      m2Tag4: 'Project File Organization',
      m3Title: 'Prompting & Context Engineering for Code',
      m3Desc: 'Master structured prompting, specification writing, planning before coding, and controlling context so AI stays on track.',
      m3Tag3: 'Task Decomposition',
      m4Title: 'Building Interactive Web Apps (HTML / CSS / JS)',
      m4Desc: 'Create responsive, interactive web applications with browser storage (LocalStorage), theme switching, and dynamic UI.',
      m4Tag4: 'Workshop: Task Tracker / Quiz App',
      m5Title: 'Debugging, Testing & Code Safety',
      m5Desc: 'Read Console errors, give AI precise bug reports, test edge cases, and apply essential web security best practices.',
      m5Tag3: 'Web Security Basics',
      m6Title: 'Capstone Project & Live Deployment',
      m6Desc: 'Design, build, and present your final project, then publish it live online using GitHub Pages or Cloudflare Pages.',
      m6Tag1: 'Git & GitHub Essentials'
    },
    lab: {
      title: 'Inside the Vibe Coding Workflow',
      desc: 'Compare a well-structured prompt with the generated code and the techniques that make it work.',
      tab1: '1. The Prompt',
      tab2: '2. Generated Code',
      tab3: '3. Key Techniques',
      promptLabel: 'Example of a Structured Prompt',
      codeLabel: 'Generated JavaScript Function (script.js)',
      copyPrompt: 'Copy Prompt',
      copyCode: 'Copy Code',
      copied: 'Copied ✓',
      copyFailed: 'Copy failed',
      promptSample: `Role: Frontend & UI Design Specialist
Goal: Build the "AI Vibe Code" course website using separated files (index.html, styles.css, script.js)

Requirements:
1. Fully responsive across desktop and mobile
2. Support Day/Night mode and TH/EN language switcher saved in localStorage
3. Interactive accordion for the 6-module syllabus
4. Clean typography for both Thai and English

Workflow:
- Draft the structure and plan for approval before writing code`,
      tip1Title: '1. Define Clear Role & Context',
      tip1Desc: 'Tell the AI what you are building, who it is for, and the file structure you want for accurate first results.',
      tip2Title: '2. Plan Before Building',
      tip2Desc: 'Ask the AI to outline the structure first to reduce rework and align on the big picture.',
      tip3Title: '3. Iterate Step by Step',
      tip3Desc: 'Once the core layout works, add features and refine styling incrementally for higher quality.'
    },
    tools: {
      title: 'Tools & Tech Stack',
      desc: 'Industry-standard tools selected for smooth learning from day one to live deployment.',
      t1Desc: 'Core web standards that run in any browser without complex server setup.',
      t2Desc: 'Use AI IDEs and coding agents to design, generate, and refine software.',
      t3Desc: 'Track code versions safely, roll back changes, and collaborate cleanly.',
      t4Desc: 'Publish your site live for free with GitHub Pages or Cloudflare Pages.'
    },
    projects: {
      title: 'Sample Student Projects',
      desc: 'Real-world web projects you can design, build, and deploy during this course.',
      p1Desc: 'A personal portfolio with project gallery, Day/Night mode, and contact section for job or internship applications.',
      p2Desc: 'A study planner with Pomodoro timer and automatic progress saving in browser storage.',
      p3Desc: 'An interactive study app with randomized quizzes, instant scoring, and custom flashcard decks.'
    },
    assessment: {
      title: 'Assessment & Course Information',
      scoreTitle: '📋 Grading Breakdown (100%)',
      s1: 'Attendance & Class Participation',
      s2: 'Weekly Workshops & Module Exercises',
      s3: 'Capstone Project & Final Demo',
      infoTitle: '👨‍🏫 Course & Instructor Details',
      k1: 'Course Name',
      v1: 'AI Vibe Code (AI-Assisted Software Development)',
      k2: 'Format',
      v2: 'Lecture + Hands-on Workshop',
      k3: 'Instructor',
      v3: '[Instructor Name / Teaching Team]',
      k4: 'Schedule',
      v4: '[Day & Time, e.g., Wednesdays 13:00 – 16:00]',
      k5: 'Contact',
      v5: '[Course Email or Contact Channel]'
    },
    faq: {
      title: 'Frequently Asked Questions',
      q1: 'Can I join if I have no prior programming experience?',
      a1: 'Yes! The course starts from the foundational mindset and AI communication techniques, teaching just the essential web concepts needed to inspect and refine your work.',
      q2: 'What equipment or software do I need?',
      a2: 'A laptop (Windows or macOS) with internet access, a modern browser (Chrome/Edge), and a code editor. Module 2 walks through all tool setups step by step.',
      q3: 'What will I walk away with after finishing?',
      a3: 'You will gain a repeatable AI software development workflow, reusable prompt templates, and a live deployed capstone website ready for your portfolio.'
    },
    footer: {
      copy: '© 2026 AI Vibe Code Course • Built with HTML5, CSS3 & JavaScript',
      top: 'Back to top ↑'
    },
    quiz: {
      title: 'Knowledge Check Quiz (10 Questions)',
      desc: 'Test your understanding across all 6 modules with instant automatic scoring and detailed explanations.',
      metaCount: '📝 10 Multiple Choice',
      metaPass: '🎯 Pass Score: 60% (6/10)',
      metaInstant: '⚡ Instant Grading + Key',
      studentIdLabel: 'Student ID',
      studentNameLabel: 'Full Name',
      startBtn: 'Start Quiz →',
      prevBtn: '← Previous',
      nextBtn: 'Next →',
      submitBtn: 'Submit & Grade ✓',
      retakeBtn: 'Retake Quiz ↻',
      reviewTitle: '📋 Answer Key & Explanations (All 10 Questions)',
      counterTpl: 'Question {cur} / {total}',
      answeredTpl: 'Answered {done} / {total}',
      missingAnswers: 'Please answer all 10 questions before submitting ({left} remaining).',
      lastScoreTpl: 'Last Score: {score}/10 ({pct}%)',
      gradeExcellent: '🏆 Excellent (Vibe Master)',
      gradeGood: '⭐ Very Good (Ready to Build)',
      gradePass: '👍 Passed',
      gradeReview: '📚 Needs Review',
      headlinePass: 'Congratulations! You passed the AI Vibe Code quiz.',
      headlineFail: 'Below 60% pass mark — review the explanations below and try again!',
      yourAnswer: 'Your answer:',
      correctAnswer: 'Correct answer:',
      explanationLabel: 'Explanation:',
      savedToSheet: 'Score saved locally and sent to Google Sheet (QuizScores tab) ✓',
      savedLocalOnly: 'Score saved locally on this device ✓',
      anonymous: 'Guest Learner'
    },
    tutor: {
      title: 'AI Tutor — Ask Anything',
      desc: 'Your smart study tutor powered by Google’s latest free-tier Gemini model (Gemini 3.8 Flash). Ask anything: coding, AI concepts, science, languages, or homework help.',
      modelLabel: 'Model:',
      clearBtn: '↺ New Chat',
      sendBtn: 'Ask Tutor →',
      placeholder: 'Ask anything, e.g. Explain REST APIs in simple terms...',
      welcome: 'Hi! I am your AI Tutor powered by Google Gemini 3.8 Flash.\nAsk me anything—coding (HTML/CSS/JS), AI Vibe Coding, math, science, English, or study summaries!',
      thinking: 'Thinking with Google Gemini...',
      configSummary: '⚙️ Google Gemini API Connection (Secure — Key never committed to GitHub)',
      configHint: 'Two secure options: (1) Store GEMINI_API_KEY in Google Apps Script Properties so all students can use Tutor safely, or (2) Paste your API Key below for direct use on this browser only (localStorage).',
      saveKeyBtn: 'Save Key',
      clearKeyBtn: 'Clear Key',
      keySaved: 'Gemini API Key saved locally in this browser ✓ Ready to chat!',
      keyCleared: 'Local API Key cleared.',
      keyMissing: 'GEMINI_API_KEY is not configured yet (set it in Google Apps Script Properties or paste it in ⚙️ settings below).',
      errorPrefix: 'Could not reach Gemini API:',
      starters: [
        'Explain HTML, CSS, and JavaScript simply',
        'Give me a structured prompt to build a web app',
        'How do beginners debug JavaScript errors?',
        'Difference between AI and Machine Learning'
      ]
    },
    register: {
      title: 'Student Registration & Data Collection',
      desc: 'Submit your student profile to store automatically in the course Google Sheet, with built-in offline backup and CSV export.',
      fStudentId: 'Student ID *',
      fFullName: 'Full Name *',
      fEmail: 'Email *',
      fMajor: 'Faculty / Major *',
      fYear: 'Year',
      y1: 'Year 1',
      y2: 'Year 2',
      y3: 'Year 3',
      y4: 'Year 4',
      yOther: 'General Public / Other',
      fExp: 'Coding Experience',
      exp1: 'No prior coding (Non-Coder)',
      exp2: 'Basic fundamentals',
      exp3: 'Intermediate – Proficient',
      fIdea: 'Website or Project Idea (Optional)',
      submit: 'Save to Google Sheet',
      submitting: 'Saving...',
      exportCsv: 'Export CSV',
      sheetTitle: '📊 Google Sheet Auto-Storage Status',
      sheetDesc: 'Every submission is automatically structured (Timestamp, Student ID, Name, Email, Major, Year, Experience, Idea) with duplicate ID protection.',
      connLabel: 'Auto-Sync Status',
      connLocal: 'Local Backup Mode (Awaiting URL)',
      connOnline: 'Connected to Google Sheet ✓',
      savedCountLabel: 'Saved Records on This Device',
      openSheet: 'Open Google Sheet ↗',
      syncNow: 'Sync Pending Records ↻',
      setupSummary: '⚙️ Configure Google Apps Script URL (Instructor)',
      setupHint: 'Deploy google-apps-script/Code.gs as a Web App in your Google Sheet and paste the Web App URL below for automatic saving:',
      saveUrl: 'Save',
      msgSynced: 'Saved directly to Google Sheet ✓',
      msgLocalSaved: 'Saved locally ✓ (Configure the Web App URL for automatic Google Sheet sync, or export CSV anytime)',
      msgUrlSaved: 'Google Apps Script URL saved ✓',
      msgUrlInvalid: 'Please enter a valid https:// Google Apps Script Web App URL.',
      msgNoCsvData: 'No local student records available to export yet.',
      msgSyncDone: 'Pending records synced to Google Sheet ✓'
    },
    qr: {
      title: 'Scan QR Code to Open on Mobile',
      desc: 'Share with classmates or scan from the classroom screen to open the syllabus and registration form instantly.',
      copyUrl: 'Copy URL',
      download: 'Download QR'
    },
    admin: {
      openBtn: '🔐 Admin Report',
      modalTitle: 'Registration Report Dashboard (Admin)',
      modalSubtitle: 'Summary and roster of students registered for AI Vibe Code',
      logout: 'Logout',
      loginHeading: 'Course Administrator Login',
      loginDesc: 'Enter the administrator password to view registration analytics and student records.',
      passwordLabel: 'Admin Password',
      loginBtn: 'Sign In',
      wrongPassword: 'Incorrect password. Please try again.',
      kpiTotal: 'Total Students',
      kpiSynced: 'Synced to Sheet',
      kpiPending: 'Pending / Local',
      kpiMajors: 'Unique Majors',
      chartExp: 'By Coding Experience',
      chartYear: 'By Study Year',
      searchPlaceholder: 'Search ID, name, email, major...',
      filterAllYears: 'All Years',
      filterAllExp: 'All Experience Levels',
      refreshSheet: '↻ Refresh from Sheet',
      exportReport: '📥 Export CSV',
      printReport: '🖨️ Print Report',
      colTime: 'Timestamp',
      colId: 'Student ID',
      colName: 'Full Name',
      colEmail: 'Email',
      colMajor: 'Major',
      colYear: 'Year',
      colExp: 'Experience',
      colIdea: 'Project Idea',
      colStatus: 'Status',
      statusSynced: 'Synced',
      statusPending: 'Pending',
      emptyTable: 'No student records match the current filter.',
      loadingSheet: 'Fetching latest records from Google Sheet...',
      loadedSheet: 'Loaded latest records from Google Sheet ✓',
      loadedFallback: 'Showing local device records (re-deploy latest Code.gs to fetch full Sheet roster).',
      tabStudents: '📋 Student Report',
      tabLogs: '📜 Activity Logfile',
      logAllActions: 'All Actions',
      logSearchPlaceholder: 'Search action, target, detail...',
      downloadLog: '📄 Download .LOG',
      downloadLogCsv: '📥 Download .CSV',
      syncLogsSheet: '☁️ Sync to Sheet',
      clearLogs: '🗑️ Clear Logs',
      logColAction: 'Action',
      logColTarget: 'Target',
      logColDetail: 'Detail',
      logColEnv: 'Context',
      logEmpty: 'No activity logs match the current filter.',
      logSummaryTpl: 'Total {total} logged events ({pending} pending sync)',
      logSyncSuccess: 'Activity logs synced to Google Sheet (ActivityLogs tab) ✓',
      logSyncNone: 'No pending activity logs to sync.',
      logCleared: 'Local activity logs cleared.'
    },
    chat: {
      title: 'AI Vibe Code Assistant',
      status: 'Offline • Website content only',
      fabLabel: 'Q&A Bot',
      placeholder: 'Ask about this course...',
      exportTitle: 'Export Q&A History (CSV)',
      clearTitle: 'Clear chat',
      closeTitle: 'Close chat',
      noLogsYet: 'No Q&A history saved yet. Ask a question first!',
      welcome: 'Hi! I am the offline Q&A assistant for the AI Vibe Code course.\nAsk me anything covered on this website: the 6 modules, tools, sample projects, grading, or FAQ!',
      fallback: 'Sorry, I can only answer questions based strictly on the information in the AI Vibe Code course website.\n\nTry asking about:\n• What AI Vibe Code is & who it is for\n• The 6 course modules (Syllabus)\n• Tools, Tech Stack & Sample Projects\n• Grading breakdown & course details\n• Frequently Asked Questions (FAQ)',
      gotoPrefix: 'Jump to section →',
      suggestions: [
        'What is AI Vibe Code?',
        'What are the 6 modules?',
        'How is grading split?',
        'Can beginners join?',
        'What tools are used?'
      ]
    }
  }
};

const HERO_DEMOS = {
  th: [
    {
      prompt: '"สร้างการ์ดนับถอยหลังส่งงาน (Deadline Tracker) โทนสีมืด มีปุ่มเพิ่มงานใหม่และแสดงสถานะความคืบหน้า"',
      title: 'ส่งโปรเจกต์ AI Vibe Code',
      tag: 'เหลือ 3 วัน',
      percent: 78,
      meta: 'ความคืบหน้า 78% • พร้อม Deploy'
    },
    {
      prompt: '"สร้างตัวจับเวลาอ่านหนังสือ Pomodoro 25 นาที พร้อมแถบแสดงความคืบหน้าและสรุปรอบที่ทำสำเร็จ"',
      title: 'Focus Session — Module 04',
      tag: '25:00 นาที',
      percent: 60,
      meta: 'ทำสำเร็จแล้ว 3 / 5 รอบวันนี้'
    },
    {
      prompt: '"สร้างการ์ดสรุปคะแนน Quiz รายวิชา AI Vibe Code แสดงเปอร์เซ็นต์ความแม่นยำและคำแนะนำเพิ่มเติม"',
      title: 'ผลทดสอบ Prompt Engineering',
      tag: 'ผ่านเกณฑ์',
      percent: 92,
      meta: 'คะแนน 92% • ยอดเยี่ยม พร้อมลุยโปรเจกต์!'
    }
  ],
  en: [
    {
      prompt: '"Build a dark-mode Deadline Tracker card with a progress bar and remaining days badge"',
      title: 'AI Vibe Code Final Project',
      tag: '3 days left',
      percent: 78,
      meta: 'Progress 78% • Ready to Deploy'
    },
    {
      prompt: '"Create a 25-minute Pomodoro study timer card showing completed focus rounds and progress"',
      title: 'Focus Session — Module 04',
      tag: '25:00 min',
      percent: 60,
      meta: 'Completed 3 / 5 rounds today'
    },
    {
      prompt: '"Design a Quiz Summary card for AI Vibe Code showing accuracy percentage and feedback"',
      title: 'Prompt Engineering Quiz',
      tag: 'Passed',
      percent: 92,
      meta: 'Score 92% • Great job, ready to build!'
    }
  ]
};

const FONT_SIZES = ['sm', 'md', 'lg', 'xl'];

let currentLang = localStorage.getItem('ai-vibe-lang') || 'th';
let currentTheme = localStorage.getItem('ai-vibe-theme') || 'dark';
let currentFontSize = localStorage.getItem('ai-vibe-font-size') || 'md';
if (!FONT_SIZES.includes(currentFontSize)) currentFontSize = 'md';
let heroDemoIndex = 0;

document.addEventListener('DOMContentLoaded', () => {
  initFontSizeControls();
  initThemeToggle();
  initLanguageSwitcher();
  initMobileMenu();
  initAccordions();
  initHeroDemoCycler();
  initPromptLabTabs();
  initCopyButtons();
  initScrollReveal();
  initActiveNavHighlight();
  initOfflineChatbot();
  initStudentRegistration();
  initAdminReport();
  initCourseQuiz();
  initAiTutor();
  initActivityLogger();

  applyFontSize(currentFontSize);
  applyLanguage(currentLang);
  applyTheme(currentTheme);
});

/* 0. Font Size Controls (A- / A / A+) */
function initFontSizeControls() {
  const decBtn = document.getElementById('fontDecrease');
  const resetBtn = document.getElementById('fontReset');
  const incBtn = document.getElementById('fontIncrease');

  decBtn?.addEventListener('click', () => {
    const idx = FONT_SIZES.indexOf(currentFontSize);
    if (idx > 0) {
      currentFontSize = FONT_SIZES[idx - 1];
      localStorage.setItem('ai-vibe-font-size', currentFontSize);
      applyFontSize(currentFontSize);
    }
  });

  resetBtn?.addEventListener('click', () => {
    currentFontSize = 'md';
    localStorage.setItem('ai-vibe-font-size', currentFontSize);
    applyFontSize(currentFontSize);
  });

  incBtn?.addEventListener('click', () => {
    const idx = FONT_SIZES.indexOf(currentFontSize);
    if (idx < FONT_SIZES.length - 1) {
      currentFontSize = FONT_SIZES[idx + 1];
      localStorage.setItem('ai-vibe-font-size', currentFontSize);
      applyFontSize(currentFontSize);
    }
  });
}

function applyFontSize(size) {
  document.documentElement.setAttribute('data-font-size', size);
  const idx = FONT_SIZES.indexOf(size);
  const decBtn = document.getElementById('fontDecrease');
  const resetBtn = document.getElementById('fontReset');
  const incBtn = document.getElementById('fontIncrease');

  if (decBtn) decBtn.disabled = idx <= 0;
  if (incBtn) incBtn.disabled = idx >= FONT_SIZES.length - 1;
  if (resetBtn) resetBtn.classList.toggle('is-active', size === 'md');
}

function updateFontSizeTooltips(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.th;
  const decBtn = document.getElementById('fontDecrease');
  const resetBtn = document.getElementById('fontReset');
  const incBtn = document.getElementById('fontIncrease');

  if (decBtn) {
    decBtn.title = dict.fontDecrease;
    decBtn.setAttribute('aria-label', dict.fontDecrease);
  }
  if (resetBtn) {
    resetBtn.title = dict.fontReset;
    resetBtn.setAttribute('aria-label', dict.fontReset);
  }
  if (incBtn) {
    incBtn.title = dict.fontIncrease;
    incBtn.setAttribute('aria-label', dict.fontIncrease);
  }
}

function getTranslation(lang, keyPath) {
  return keyPath.split('.').reduce((obj, key) => (obj && obj[key] !== undefined ? obj[key] : null), TRANSLATIONS[lang]);
}

/* 1. Day / Night Theme Toggle */
function initThemeToggle() {
  const toggleBtn = document.getElementById('themeToggle');
  toggleBtn?.addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('ai-vibe-theme', currentTheme);
    applyTheme(currentTheme);
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const themeIcon = document.getElementById('themeIcon');
  const themeLabel = document.getElementById('themeLabel');
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.th;

  if (themeIcon) {
    themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
  }
  if (themeLabel) {
    // Label shows the mode user can switch to (Day when currently Night, Night when currently Day)
    themeLabel.textContent = theme === 'dark' ? dict.themeToLight : dict.themeToDark;
  }
}

/* 2. Thai / English Language Switcher */
function initLanguageSwitcher() {
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      if (!lang || !TRANSLATIONS[lang] || lang === currentLang) return;
      currentLang = lang;
      localStorage.setItem('ai-vibe-lang', currentLang);
      applyLanguage(currentLang);
    });
  });
}

function applyLanguage(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.th;
  document.documentElement.setAttribute('lang', lang);
  document.title = dict.pageTitle;

  // Update active state on TH/EN buttons
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const active = btn.getAttribute('data-lang') === lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  // Update plain text elements
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const value = getTranslation(lang, key);
    if (value !== null) {
      el.textContent = value;
    }
  });

  // Update HTML-rich elements
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    const value = getTranslation(lang, key);
    if (value !== null) {
      el.innerHTML = value;
    }
  });

  // Sync dynamic UI text (theme label, font tooltips, syllabus toggle-all button, hero demo card, chatbot, sheet status)
  applyTheme(currentTheme);
  updateFontSizeTooltips(lang);
  updateSyllabusToggleLabel();
  renderHeroDemo();
  syncChatbotLanguage();
  updateSheetStatusUI();
  syncAdminLanguage();
  syncQuizLanguage();
  syncTutorLanguage();
}

/* 3. Mobile Navigation Drawer */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  if (!menuBtn || !navLinks) return;

  menuBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* 4. Syllabus & FAQ Accordions + Expand/Collapse All */
function initAccordions() {
  document.querySelectorAll('.accordion').forEach((accordion) => {
    accordion.querySelectorAll('.accordion-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.accordion-item');
        if (!item) return;
        const isOpen = item.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', String(isOpen));
        updateSyllabusToggleLabel();
      });
    });
  });

  const toggleAllBtn = document.getElementById('toggleAllSyllabus');
  const syllabus = document.getElementById('syllabusAccordion');
  if (toggleAllBtn && syllabus) {
    toggleAllBtn.addEventListener('click', () => {
      const items = Array.from(syllabus.querySelectorAll('.accordion-item'));
      const allOpen = items.every((item) => item.classList.contains('is-open'));

      items.forEach((item) => {
        item.classList.toggle('is-open', !allOpen);
        const btn = item.querySelector('.accordion-trigger');
        btn?.setAttribute('aria-expanded', String(!allOpen));
      });

      updateSyllabusToggleLabel();
    });
  }
}

function updateSyllabusToggleLabel() {
  const toggleAllBtn = document.getElementById('toggleAllSyllabus');
  const syllabus = document.getElementById('syllabusAccordion');
  if (!toggleAllBtn || !syllabus) return;

  const items = Array.from(syllabus.querySelectorAll('.accordion-item'));
  const allOpen = items.length > 0 && items.every((item) => item.classList.contains('is-open'));
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.th;
  toggleAllBtn.textContent = allOpen ? dict.syllabus.collapseAll : dict.syllabus.expandAll;
}

/* 5. Hero Interactive Prompt Demo Cycler */
function initHeroDemoCycler() {
  const cycleBtn = document.getElementById('cycleDemoBtn');
  cycleBtn?.addEventListener('click', () => {
    const list = HERO_DEMOS[currentLang] || HERO_DEMOS.th;
    heroDemoIndex = (heroDemoIndex + 1) % list.length;
    renderHeroDemo();
  });
}

function renderHeroDemo() {
  const promptEl = document.getElementById('heroPromptText');
  const widgetEl = document.getElementById('heroMiniWidget');
  if (!promptEl || !widgetEl) return;

  const list = HERO_DEMOS[currentLang] || HERO_DEMOS.th;
  const d = list[heroDemoIndex % list.length];
  promptEl.textContent = d.prompt;
  widgetEl.innerHTML = `
    <div class="mini-widget-top">
      <strong>${d.title}</strong>
      <span class="mini-tag">${d.tag}</span>
    </div>
    <div class="mini-progress">
      <div class="mini-progress-fill" style="width: ${d.percent}%"></div>
    </div>
    <div class="mini-widget-meta">${d.meta}</div>
  `;
}

/* 6. Prompt Lab Tabs */
function initPromptLabTabs() {
  const tabs = document.querySelectorAll('.lab-tab');
  const panels = document.querySelectorAll('.lab-panel');
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tab');

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      panels.forEach((panel) => {
        panel.classList.toggle('is-active', panel.getAttribute('data-panel') === target);
      });
    });
  });
}

/* 7. Copy to Clipboard Buttons */
function initCopyButtons() {
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const targetId = btn.getAttribute('data-copy-target');
      const targetEl = targetId ? document.getElementById(targetId) : null;
      if (!targetEl) return;

      const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.th;
      const key = btn.getAttribute('data-i18n');

      try {
        await navigator.clipboard.writeText(targetEl.textContent.trim());
        btn.textContent = dict.lab.copied;
      } catch {
        btn.textContent = dict.lab.copyFailed;
      }

      setTimeout(() => {
        const latest = key ? getTranslation(currentLang, key) : null;
        if (latest) btn.textContent = latest;
      }, 1800);
    });
  });
}

/* 8. Scroll Reveal Animation */
function initScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((el) => observer.observe(el));
}

/* 9. Active Nav Link Highlight on Scroll */
function initActiveNavHighlight() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* ==========================================================================
   10. Offline Website-Only Q&A Chatbot
   ========================================================================== */
const CHAT_KNOWLEDGE = [
  {
    id: 'greeting',
    keywords: ['สวัสดี', 'หวัดดี', 'ดีครับ', 'ดีค่ะ', 'hello', 'hi', 'hey'],
    th: 'สวัสดีครับ! ยินดีต้อนรับสู่รายวิชา AI Vibe Code มีคำถามเกี่ยวกับเนื้อหา โมดูล เครื่องมือ หรือการประเมินผล ถามได้เลยครับ',
    en: 'Hello! Welcome to the AI Vibe Code course. Feel free to ask about the syllabus, tools, projects, grading, or FAQ!'
  },
  {
    id: 'thanks',
    keywords: ['ขอบคุณ', 'ขอบใจ', 'thanks', 'thank you', 'thx'],
    th: 'ยินดีครับ! หากมีคำถามเพิ่มเติมเกี่ยวกับรายวิชา AI Vibe Code ถามได้ตลอดเลยครับ',
    en: 'You are welcome! Ask anytime if you have more questions about the AI Vibe Code course.'
  },
  {
    id: 'overview',
    section: '#overview',
    keywords: ['คืออะไร', 'เกี่ยวกับวิชา', 'vibe coding', 'vibe code', 'ภาพรวม', 'จุดเด่น', 'what is', 'about', 'overview'],
    th: 'AI Vibe Code คือรายวิชาพัฒนาซอฟต์แวร์ยุคใหม่ที่ผสานความคิดสร้างสรรค์ของมนุษย์เข้ากับพลัง AI เน้นลงมือทำจริง 100% ตั้งแต่การออกแบบ Prompt & Context, การอ่านและแก้บั๊กโค้ด จนถึงการ Deploy เว็บขึ้นออนไลน์จริง',
    en: 'AI Vibe Code is a modern AI-assisted software development course combining human creativity with AI speed. It is 100% hands-on—covering structured prompting, reading and debugging code, and deploying a live web project.'
  },
  {
    id: 'outcomes',
    section: '#overview',
    keywords: ['ผลลัพธ์', 'เรียนจบแล้วได้อะไร', 'ได้อะไร', 'learning outcome', 'outcome', 'walk away', 'benefit'],
    th: 'หลังเรียนจบคุณจะได้รับ:\n1. ความเข้าใจหลักการและจริยธรรมการพัฒนาซอฟต์แวร์ร่วมกับ AI\n2. ทักษะเขียน Prompt & จัดการ Context สร้างเว็บด้วย HTML/CSS/JS\n3. ทักษะตรวจสอบ แก้บั๊ก (Debugging) และดูแลความปลอดภัยโค้ด\n4. เว็บไซต์โปรเจกต์จบที่ Deploy ออนไลน์จริงสำหรับใส่ Portfolio',
    en: 'Upon completion, you will gain:\n1. Principles and ethics of AI-assisted software development\n2. Prompt & Context Engineering skills for HTML/CSS/JS\n3. Debugging, testing, and code safety practices\n4. A live deployed capstone web app ready for your portfolio'
  },
  {
    id: 'audience',
    section: '#overview',
    keywords: ['เหมาะกับใคร', 'ใครเรียนได้', 'กลุ่มเป้าหมาย', 'ไม่มีพื้นฐาน', 'พื้นฐาน', 'non-coder', 'beginner', 'who is'],
    th: 'รายวิชานี้เหมาะกับ 3 กลุ่มหลัก และผู้ที่ไม่มีพื้นฐานเขียนโค้ดก็เรียนได้ครับ:\n• ผู้เริ่มต้น (Non-Coder) ที่มีไอเดียอยากสร้างเว็บ\n• นักศึกษาและสายครีเอทีฟที่อยากทำ Prototype/Portfolio ไวขึ้น\n• นักพัฒนาที่ต้องการอัปสปีดด้วย AI Coding Assistants',
    en: 'Yes, beginners with no prior coding experience can join! This course is designed for:\n• Non-coders with ideas to build\n• Students & creators building prototypes or portfolios\n• Developers leveling up their workflow with AI coding assistants'
  },
  {
    id: 'module1',
    section: '#syllabus',
    keywords: ['module 1', 'module 01', 'โมดูล 1', 'โมดูลที่ 1', 'บทที่ 1', 'mindset'],
    th: 'Module 01: รู้จัก AI Vibe Coding & Mindset ยุคใหม่ — ปูพื้นฐานแนวคิด Vibe Coding, Human-in-the-Loop, โครงสร้างเว็บไซต์เบื้องต้น และ Workshop สร้างหน้าเว็บแรกใน 15 นาที',
    en: 'Module 01: Introduction to AI Vibe Coding & Modern Mindset — Covers Vibe Coding fundamentals, Human-in-the-Loop, web basics, and a 15-minute first webpage workshop.'
  },
  {
    id: 'module2',
    section: '#syllabus',
    keywords: ['module 2', 'module 02', 'โมดูล 2', 'โมดูลที่ 2', 'บทที่ 2', 'workspace', 'ติดตั้ง'],
    th: 'Module 02: เครื่องมือ AI สำหรับการพัฒนาซอฟต์แวร์ — เปรียบเทียบ AI Code Editors, Agents, LLM Assistants, Browser DevTools และการจัดระเบียบไฟล์โปรเจกต์',
    en: 'Module 02: AI Tools & Developer Workspace Setup — Compares AI code editors, agents, LLM assistants, Browser DevTools, and project file organization.'
  },
  {
    id: 'module3',
    section: '#syllabus',
    keywords: ['module 3', 'module 03', 'โมดูล 3', 'โมดูลที่ 3', 'บทที่ 3', 'context engineering', 'spec-driven'],
    th: 'Module 03: Prompting & Context Engineering สำหรับงานโค้ด — สอน Spec-Driven Prompting, Iterative Refinement, การแตกงาน (Task Decomposition) และการอธิบาย UI/UX ให้ AI',
    en: 'Module 03: Prompting & Context Engineering for Code — Covers Spec-Driven Prompting, iterative refinement, task decomposition, and clear UI/UX descriptions.'
  },
  {
    id: 'module4',
    section: '#syllabus',
    keywords: ['module 4', 'module 04', 'โมดูล 4', 'โมดูลที่ 4', 'บทที่ 4', 'localstorage', 'responsive'],
    th: 'Module 04: สร้าง Web App แบบโต้ตอบได้ (HTML / CSS / JS) — ลงมือทำ Responsive Layout, DOM & Events, LocalStorage และ Workshop สร้างแอปจัดการงาน / Quiz App',
    en: 'Module 04: Building Interactive Web Apps (HTML / CSS / JS) — Covers responsive layouts, DOM & events, LocalStorage state, and building a Task Tracker or Quiz App.'
  },
  {
    id: 'module5',
    section: '#syllabus',
    keywords: ['module 5', 'module 05', 'โมดูล 5', 'โมดูลที่ 5', 'บทที่ 5', 'debug', 'ดีบัก', 'แก้บั๊ก', 'ปลอดภัย', 'safety', 'security'],
    th: 'Module 05: Debugging, Testing & Code Safety — วิธีอ่าน Error จาก Console, การจัดการ Edge Cases, พื้นฐานความปลอดภัยเว็บ และ Code Review Checklist',
    en: 'Module 05: Debugging, Testing & Code Safety — Teaches Console debugging, handling edge cases, web security basics, and a code review checklist.'
  },
  {
    id: 'module6',
    section: '#syllabus',
    keywords: ['module 6', 'module 06', 'โมดูล 6', 'โมดูลที่ 6', 'บทที่ 6', 'capstone', 'deploy', 'ขึ้นออนไลน์'],
    th: 'Module 06: Capstone Project & การ Deploy ขึ้นออนไลน์จริง — สอน Git & GitHub พื้นฐาน, การเผยแพร่เว็บผ่าน GitHub Pages / Cloudflare Pages และ Demo Day นำเสนอผลงาน',
    en: 'Module 06: Capstone Project & Live Deployment — Covers Git & GitHub essentials, static site deployment (GitHub Pages / Cloudflare Pages), and final Demo Day pitching.'
  },
  {
    id: 'syllabus',
    section: '#syllabus',
    keywords: ['กี่โมดูล', 'เนื้อหา', 'แผนการสอน', 'บทเรียน', 'เรียนอะไร', 'syllabus', 'module', 'curriculum'],
    th: 'รายวิชาแบ่งออกเป็น 6 โมดูลหลักครับ:\n1. รู้จัก AI Vibe Coding & Mindset ยุคใหม่\n2. เครื่องมือ AI สำหรับการพัฒนาซอฟต์แวร์\n3. Prompting & Context Engineering สำหรับงานโค้ด\n4. สร้าง Web App แบบโต้ตอบได้ (HTML/CSS/JS)\n5. Debugging, Testing & Code Safety\n6. Capstone Project & การ Deploy ขึ้นออนไลน์จริง',
    en: 'The course has 6 core modules:\n1. AI Vibe Coding & Modern Mindset\n2. AI Tools & Developer Workspace Setup\n3. Prompting & Context Engineering for Code\n4. Building Interactive Web Apps (HTML/CSS/JS)\n5. Debugging, Testing & Code Safety\n6. Capstone Project & Live Deployment'
  },
  {
    id: 'promptLab',
    section: '#prompt-lab',
    keywords: ['prompt', 'พร้อมท์', 'เทคนิค', 'สั่งงาน', 'plan first', 'iterate', 'ตัวอย่างโค้ด'],
    th: 'หลักการเขียน Prompt ที่ดีในรายวิชานี้มี 3 ข้อหลัก:\n1. ระบุบริบท บทบาท และเป้าหมายให้ชัด\n2. วางแผนก่อนสร้าง (Plan First)\n3. ค่อยๆ ปรับปรุงทีละส่วน (Iterate)\nคุณสามารถดูตัวอย่าง Structured Prompt และกดคัดลอกได้ในส่วน "ตัวอย่าง Vibe" บนหน้าเว็บครับ',
    en: 'Three core prompting techniques taught in this course:\n1. Define clear role, goal & context\n2. Plan before building (Plan First)\n3. Iterate step by step\nCheck out the Interactive Demo section on this page to copy a sample structured prompt.'
  },
  {
    id: 'tools',
    section: '#tools',
    keywords: ['เครื่องมือ', 'ซอฟต์แวร์', 'อุปกรณ์', 'โน้ตบุ๊ก', 'tech stack', 'tool', 'equipment', 'laptop', 'github', 'cloudflare'],
    th: 'เครื่องมือและอุปกรณ์ที่ใช้ในรายวิชา:\n• อุปกรณ์: โน้ตบุ๊ก Windows/macOS ที่ต่ออินเทอร์เน็ตได้ พร้อมเบราว์เซอร์ (Chrome/Edge)\n• เทคโนโลยี: HTML5 / CSS3 / JavaScript\n• ผู้ช่วย AI: AI Coding Agents & AI IDE\n• จัดเก็บและเผยแพร่: Git, GitHub Pages และ Cloudflare Pages',
    en: 'Tools & equipment used in this course:\n• Equipment: Windows or macOS laptop with internet and Chrome/Edge browser\n• Core Web: HTML5 / CSS3 / JavaScript\n• AI Partner: AI Coding Agents & AI IDEs\n• Hosting: Git, GitHub Pages & Cloudflare Pages'
  },
  {
    id: 'projects',
    section: '#projects',
    keywords: ['ผลงาน', 'โปรเจกต์', 'ตัวอย่างงาน', 'portfolio', 'pomodoro', 'quiz', 'flashcard', 'project', 'showcase'],
    th: 'ตัวอย่างผลงานที่ผู้เรียนสามารถสร้างได้ในรายวิชานี้ เช่น:\n1. Interactive Personal Portfolio (เว็บแนะนำตัวพร้อมโหมดกลางวัน/กลางคืน)\n2. Smart Study & Task Tracker (ตารางอ่านหนังสือ + จับเวลา Pomodoro)\n3. Interactive Quiz & Flashcards (แอปทบทวนบทเรียนแบบโต้ตอบ)',
    en: 'Sample student projects you can build in this course:\n1. Interactive Personal Portfolio\n2. Smart Study & Task Tracker (with Pomodoro timer & LocalStorage)\n3. Interactive Quiz & Flashcards learning app'
  },
  {
    id: 'assessment',
    section: '#assessment',
    keywords: ['คะแนน', 'ประเมินผล', 'เกรด', 'สอบ', 'สัดส่วน', 'ผู้สอน', 'อาจารย์', 'ตารางเรียน', 'ติดต่อ', 'assessment', 'grade', 'grading', 'instructor', 'schedule', 'contact'],
    th: 'เกณฑ์การประเมินผล (รวม 100%):\n• การเข้าเรียนและการมีส่วนร่วม: 10%\n• Workshop & แบบฝึกหัดประจำโมดูล: 40%\n• Capstone Project (โปรเจกต์จบ & นำเสนอ): 50%\n\nรูปแบบการเรียนเป็นบรรยาย + ปฏิบัติการ (Workshop-Based) ส่วนชื่อผู้สอน ตารางเรียน และช่องทางติดต่อสามารถดูได้ที่ส่วน "การประเมินผลและข้อมูลรายวิชา" ครับ',
    en: 'Grading Breakdown (100% total):\n• Attendance & Participation: 10%\n• Weekly Workshops & Module Exercises: 40%\n• Capstone Project & Final Demo: 50%\n\nFormat: Lecture + Hands-on Workshop. Instructor, schedule, and contact details are listed in the Assessment & Info section.'
  },
  {
    id: 'quizSection',
    section: '#quiz',
    keywords: ['แบบทดสอบ', 'ข้อสอบ', 'ควิซ', '10 ข้อ', 'ให้คะแนน', 'ตรวจคะแนน', 'quiz', 'test', 'score'],
    th: 'เว็บไซต์มีระบบแบบทดสอบวัดความเข้าใจจำนวน 10 ข้อ (#quiz) ครอบคลุมเนื้อหาทั้ง 6 โมดูล ตรวจให้คะแนนอัตโนมัติ (เกณฑ์ผ่าน 60% หรือ 6/10) พร้อมเฉลยและคำอธิบายครบทุกข้อครับ',
    en: 'The website includes a 10-question Knowledge Check Quiz (#quiz) covering all 6 modules with instant automatic scoring (60% / 6 out of 10 to pass) and full explanations.'
  },
  {
    id: 'register',
    section: '#register',
    keywords: ['ลงทะเบียน', 'สมัครเรียน', 'เก็บข้อมูล', 'นักศึกษา', 'google sheet', 'ชีต', 'csv', 'register', 'registration', 'student', 'sheet'],
    th: 'คุณสามารถกรอกข้อมูลนักศึกษาได้ที่ส่วน "ลงทะเบียนและเก็บข้อมูลนักศึกษา" (#register) เพื่อจัดเก็บลง Google Sheet ของรายวิชา (ID: 1NE5G79bSHJFuCZyMWb7FExFyHM8wU9kUtjermYmSnuI) โดยอัตโนมัติ พร้อมระบบสำรองออฟไลน์และส่งออกเป็นไฟล์ CSV ครับ',
    en: 'You can submit your student profile in the Student Registration section (#register). Data is automatically structured for the course Google Sheet (ID: 1NE5G79bSHJFuCZyMWb7FExFyHM8wU9kUtjermYmSnuI) with offline backup and CSV export.'
  },
  {
    id: 'qr',
    keywords: ['qr', 'คิวอาร์', 'สแกน', 'scan', 'ลิงก์เว็บ', 'แชร์'],
    th: 'คุณสามารถสแกน QR Code เพื่อเปิดเว็บไซต์บนมือถือ คัดลอกลิงก์ หรือดาวน์โหลดไฟล์ภาพ QR Code ได้ที่ส่วนท้ายของหน้าเว็บ (Footer) ครับ',
    en: 'You can scan the QR Code to open this website on mobile, copy the live URL, or download the QR image in the Footer section at the bottom of the page.'
  },
  {
    id: 'siteFeatures',
    keywords: ['กลางวัน', 'กลางคืน', 'ภาษา', 'ตัวอักษร', 'ขนาด', 'โหมด', 'dark', 'light', 'font', 'language'],
    th: 'เว็บไซต์นี้รองรับการปรับแต่งบนแถบเมนูด้านบนครบ 3 อย่าง:\n• ปรับขนาดตัวอักษร (A- / A / A+ ได้ 4 ระดับ)\n• สลับภาษาไทย / อังกฤษ (TH | EN)\n• สลับโหมดกลางวัน / กลางคืน (Day / Night)\nโดยทุกการตั้งค่าจะถูกบันทึกไว้อัตโนมัติในเบราว์เซอร์ครับ',
    en: 'This website includes 3 quick controls in the top navbar:\n• Font size adjustment (A- / A / A+ across 4 levels)\n• Language switcher (TH | EN)\n• Day / Night theme toggle\nAll preferences are saved automatically in your browser.'
  }
];

const CHAT_LOGS_STORAGE_KEY = 'ai-vibe-chat-logs';

function loadChatLogs() {
  try {
    const raw = localStorage.getItem(CHAT_LOGS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveChatLogs(logs) {
  try {
    localStorage.setItem(CHAT_LOGS_STORAGE_KEY, JSON.stringify(logs));
  } catch {
    // ignore storage quota errors
  }
}

function initOfflineChatbot() {
  const fab = document.getElementById('chatbotFab');
  const panel = document.getElementById('chatbotPanel');
  const closeBtn = document.getElementById('chatCloseBtn');
  const clearBtn = document.getElementById('chatClearBtn');
  const exportBtn = document.getElementById('chatExportBtn');
  const form = document.getElementById('chatForm');
  const input = document.getElementById('chatInput');

  if (!fab || !panel || !form || !input) return;

  const setOpen = (open) => {
    panel.classList.toggle('is-open', open);
    panel.setAttribute('aria-hidden', String(!open));
    fab.setAttribute('aria-expanded', String(open));
    if (open) {
      setTimeout(() => input.focus(), 180);
    }
  };

  fab.addEventListener('click', () => {
    const isOpen = panel.classList.contains('is-open');
    setOpen(!isOpen);
  });

  closeBtn?.addEventListener('click', () => setOpen(false));

  clearBtn?.addEventListener('click', () => {
    resetChatMessages();
  });

  exportBtn?.addEventListener('click', () => {
    exportChatLogsCsv();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel.classList.contains('is-open')) {
      setOpen(false);
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = input.value.trim();
    if (!query) return;
    handleUserQuestion(query);
    input.value = '';
  });

  restoreChatHistory();
}

function restoreChatHistory() {
  resetChatMessages();
  const logs = loadChatLogs();
  // แสดงประวัติล่าสุด 20 คู่ถาม-ตอบ เพื่อให้เปิดกลับมาอ่านต่อได้ทันที
  logs.slice(-20).forEach((entry) => {
    appendChatMessage('user', entry.question);
    appendChatMessage('bot', entry.answer, entry.section || null);
  });
}

function exportChatLogsCsv() {
  const logs = loadChatLogs();
  const dict = (TRANSLATIONS[currentLang] || TRANSLATIONS.th).chat;
  if (!logs.length) {
    appendChatMessage('bot', dict.noLogsYet);
    return;
  }

  const headers = ['Timestamp', 'Question', 'Answer', 'Matched Topic', 'Language'];
  const escapeCsv = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
  const rows = [
    headers.join(','),
    ...logs.map((r) => [
      r.timestamp, r.question, r.answer, r.matchedTopic || 'fallback', r.language || 'th'
    ].map(escapeCsv).join(','))
  ];

  const blob = new Blob(['\uFEFF' + rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'ai-vibe-code-chat-logs.csv';
  a.click();
  URL.revokeObjectURL(url);
}

function syncChatbotLanguage() {
  const dict = (TRANSLATIONS[currentLang] || TRANSLATIONS.th).chat;
  const input = document.getElementById('chatInput');
  const exportBtn = document.getElementById('chatExportBtn');
  const clearBtn = document.getElementById('chatClearBtn');
  const closeBtn = document.getElementById('chatCloseBtn');
  const messagesEl = document.getElementById('chatMessages');

  if (input) {
    input.placeholder = dict.placeholder;
    input.setAttribute('aria-label', dict.placeholder);
  }
  if (exportBtn) {
    exportBtn.title = dict.exportTitle;
    exportBtn.setAttribute('aria-label', dict.exportTitle);
  }
  if (clearBtn) {
    clearBtn.title = dict.clearTitle;
    clearBtn.setAttribute('aria-label', dict.clearTitle);
  }
  if (closeBtn) {
    closeBtn.title = dict.closeTitle;
    closeBtn.setAttribute('aria-label', dict.closeTitle);
  }

  renderChatSuggestions();

  // If only the welcome message is currently shown, update it to match the selected language
  if (messagesEl && messagesEl.children.length === 1 && messagesEl.firstElementChild?.dataset.welcome === 'true') {
    messagesEl.firstElementChild.textContent = dict.welcome;
  }
}

function resetChatMessages() {
  const messagesEl = document.getElementById('chatMessages');
  if (!messagesEl) return;
  const dict = (TRANSLATIONS[currentLang] || TRANSLATIONS.th).chat;
  messagesEl.innerHTML = '';

  const welcomeEl = document.createElement('div');
  welcomeEl.className = 'chat-msg bot';
  welcomeEl.dataset.welcome = 'true';
  welcomeEl.textContent = dict.welcome;
  messagesEl.appendChild(welcomeEl);
}

function renderChatSuggestions() {
  const container = document.getElementById('chatSuggestions');
  if (!container) return;
  const dict = (TRANSLATIONS[currentLang] || TRANSLATIONS.th).chat;

  container.innerHTML = '';
  dict.suggestions.forEach((question) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chat-chip';
    chip.textContent = question;
    chip.addEventListener('click', () => handleUserQuestion(question));
    container.appendChild(chip);
  });
}

function handleUserQuestion(query) {
  appendChatMessage('user', query);
  const answer = findOfflineAnswer(query, currentLang);
  appendChatMessage('bot', answer.text, answer.section);

  // เก็บประวัติทั้งคำถามและคำตอบลงเครื่อง (localStorage) และส่งไปเก็บที่ Google Sheet (แท็บ ChatLogs) อัตโนมัติ
  const logEntry = {
    type: 'chat',
    timestamp: new Date().toISOString(),
    question: query,
    answer: answer.text,
    matchedTopic: answer.topicId || 'fallback',
    section: answer.section || null,
    language: currentLang
  };

  const logs = loadChatLogs();
  logs.push(logEntry);
  saveChatLogs(logs);

  const endpoint = getAppsScriptUrl();
  if (endpoint) {
    sendRecordToGoogleSheet(endpoint, logEntry).catch(() => {
      // ยังคงใช้งานแบบออฟไลน์ได้ปกติหากไม่มีอินเทอร์เน็ต
    });
  }
}

function appendChatMessage(role, text, sectionHref) {
  const messagesEl = document.getElementById('chatMessages');
  if (!messagesEl) return;

  const msgEl = document.createElement('div');
  msgEl.className = `chat-msg ${role}`;
  msgEl.textContent = text;

  if (role === 'bot' && sectionHref) {
    const dict = (TRANSLATIONS[currentLang] || TRANSLATIONS.th).chat;
    const br = document.createElement('br');
    const link = document.createElement('a');
    link.href = sectionHref;
    link.className = 'chat-section-link';
    link.textContent = dict.gotoPrefix;
    msgEl.appendChild(br);
    msgEl.appendChild(link);
  }

  messagesEl.appendChild(msgEl);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function findOfflineAnswer(rawQuery, lang) {
  const query = rawQuery.toLowerCase().trim();
  let bestEntry = null;
  let bestScore = 0;

  for (const entry of CHAT_KNOWLEDGE) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (query.includes(kw.toLowerCase())) {
        // Longer, more specific keyword matches get higher weight
        score += kw.length >= 6 ? 3 : 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry && bestScore > 0) {
    return {
      text: bestEntry[lang] || bestEntry.th,
      section: bestEntry.section || null,
      topicId: bestEntry.id
    };
  }

  const dict = (TRANSLATIONS[lang] || TRANSLATIONS.th).chat;
  return { text: dict.fallback, section: null, topicId: 'fallback' };
}

/* ==========================================================================
   11. Student Data Collection System (Google Sheet Auto-Storage + Offline Sync)
   ========================================================================== */
const GOOGLE_SHEET_CONFIG = {
  spreadsheetId: '1NE5G79bSHJFuCZyMWb7FExFyHM8wU9kUtjermYmSnuI',
  // Web App URL ที่ได้จากการ Deploy google-apps-script/Code.gs
  defaultWebAppUrl: 'https://script.google.com/macros/s/AKfycbxQneyAzUROe4ZqhhQJpBKhvTdnDpowNs40eZGFbApcmh7SCzxyBr2ttD5pq_6Kl14DxA/exec'
};

const STUDENTS_STORAGE_KEY = 'ai-vibe-students';
const ENDPOINT_STORAGE_KEY = 'ai-vibe-apps-script-url';

function getAppsScriptUrl() {
  return (localStorage.getItem(ENDPOINT_STORAGE_KEY) || GOOGLE_SHEET_CONFIG.defaultWebAppUrl || '').trim();
}

function loadLocalStudents() {
  try {
    const raw = localStorage.getItem(STUDENTS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocalStudents(list) {
  localStorage.setItem(STUDENTS_STORAGE_KEY, JSON.stringify(list));
}

function initStudentRegistration() {
  const form = document.getElementById('studentForm');
  const exportBtn = document.getElementById('exportCsvBtn');
  const syncBtn = document.getElementById('syncPendingBtn');
  const saveEndpointBtn = document.getElementById('saveEndpointBtn');
  const endpointInput = document.getElementById('appsScriptUrlInput');

  if (endpointInput) {
    endpointInput.value = getAppsScriptUrl();
  }

  saveEndpointBtn?.addEventListener('click', () => {
    const dict = (TRANSLATIONS[currentLang] || TRANSLATIONS.th).register;
    const url = (endpointInput?.value || '').trim();
    if (url && !url.startsWith('https://')) {
      setFormStatus(dict.msgUrlInvalid, 'is-error');
      return;
    }
    localStorage.setItem(ENDPOINT_STORAGE_KEY, url);
    updateSheetStatusUI();
    setFormStatus(dict.msgUrlSaved, 'is-success');
  });

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const dict = (TRANSLATIONS[currentLang] || TRANSLATIONS.th).register;
    const submitBtn = document.getElementById('studentSubmitBtn');

    const record = {
      timestamp: new Date().toISOString(),
      studentId: form.studentId.value.trim(),
      fullName: form.fullName.value.trim(),
      email: form.email.value.trim(),
      major: form.major.value.trim(),
      year: form.year.value,
      experience: form.experience.value,
      projectIdea: form.projectIdea.value.trim(),
      language: currentLang,
      synced: false
    };

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = dict.submitting;
    }

    const endpoint = getAppsScriptUrl();
    if (endpoint) {
      try {
        await sendRecordToGoogleSheet(endpoint, record);
        record.synced = true;
      } catch {
        record.synced = false;
      }
    }

    // Upsert in local storage by studentId
    const list = loadLocalStudents();
    const existingIdx = list.findIndex((item) => item.studentId === record.studentId);
    if (existingIdx >= 0) {
      list[existingIdx] = record;
    } else {
      list.push(record);
    }
    saveLocalStudents(list);

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = dict.submit;
    }

    form.reset();
    updateSheetStatusUI();
    setFormStatus(record.synced ? dict.msgSynced : dict.msgLocalSaved, record.synced ? 'is-success' : 'is-warn');
  });

  syncBtn?.addEventListener('click', async () => {
    const dict = (TRANSLATIONS[currentLang] || TRANSLATIONS.th).register;
    const endpoint = getAppsScriptUrl();
    if (!endpoint) return;

    const list = loadLocalStudents();
    let changed = false;
    for (const item of list) {
      if (!item.synced) {
        try {
          await sendRecordToGoogleSheet(endpoint, item);
          item.synced = true;
          changed = true;
        } catch {
          // Keep pending
        }
      }
    }
    if (changed) {
      saveLocalStudents(list);
      updateSheetStatusUI();
      setFormStatus(dict.msgSyncDone, 'is-success');
    }
  });

  exportBtn?.addEventListener('click', () => {
    const dict = (TRANSLATIONS[currentLang] || TRANSLATIONS.th).register;
    const list = loadLocalStudents();
    if (!list.length) {
      setFormStatus(dict.msgNoCsvData, 'is-warn');
      return;
    }

    const headers = ['Timestamp', 'Student ID', 'Full Name', 'Email', 'Faculty / Major', 'Year', 'Coding Experience', 'Project Idea', 'Language', 'Synced'];
    const escapeCsv = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const rows = [
      headers.join(','),
      ...list.map((r) => [
        r.timestamp, r.studentId, r.fullName, r.email, r.major,
        r.year, r.experience, r.projectIdea, r.language, r.synced ? 'Yes' : 'Pending'
      ].map(escapeCsv).join(','))
    ];

    const blob = new Blob(['\uFEFF' + rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ai-vibe-code-students.csv';
    a.click();
    URL.revokeObjectURL(url);
  });

  updateSheetStatusUI();
  // ซิงก์รายการค้างส่งอัตโนมัติทันทีเมื่อเปิดหน้าเว็บและเชื่อมต่อ Apps Script แล้ว
  autoSyncPendingOnLoad();
}

async function autoSyncPendingOnLoad() {
  const endpoint = getAppsScriptUrl();
  if (!endpoint) return;

  const list = loadLocalStudents();
  const hasPending = list.some((item) => !item.synced);
  if (hasPending) {
    let syncedAny = false;
    for (const item of list) {
      if (!item.synced) {
        try {
          await sendRecordToGoogleSheet(endpoint, item);
          item.synced = true;
          syncedAny = true;
        } catch {
          // keep pending
        }
      }
    }
    if (syncedAny) {
      saveLocalStudents(list);
      updateSheetStatusUI();
      const dict = (TRANSLATIONS[currentLang] || TRANSLATIONS.th).register;
      setFormStatus(dict.msgSyncDone, 'is-success');
    }
  }

  // ดึงจำนวนข้อมูลล่าสุดจาก Google Sheet จริงมาแสดง
  try {
    const res = await fetch(endpoint, { method: 'GET', redirect: 'follow' });
    if (res.ok) {
      const data = await res.json();
      if (data && data.ok && typeof data.totalStudents === 'number') {
        const countEl = document.getElementById('localRecordCount');
        if (countEl) {
          const localCount = loadLocalStudents().length;
          countEl.textContent = `${data.totalStudents} (Sheet) / ${localCount} (Local)`;
        }
      }
    }
  } catch {
    // ignore if offline
  }
}

async function sendRecordToGoogleSheet(endpoint, record) {
  const payload = JSON.stringify(record);
  try {
    // ใช้ text/plain เพื่อหลีกเลี่ยง CORS preflight และอ่านผลลัพธ์ JSON จาก Apps Script ได้จริง
    const res = await fetch(endpoint, {
      method: 'POST',
      redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: payload
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const data = await res.json();
    if (!data || data.ok !== true) {
      throw new Error(data?.error || 'Apps Script returned error');
    }
    return data;
  } catch (err) {
    // Fallback กรณีเปิดจาก file:// หรือเบราว์เซอร์บล็อกการอ่าน CORS response
    if (err instanceof TypeError) {
      await fetch(endpoint, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: payload
      });
      return { ok: true, fallback: true };
    }
    throw err;
  }
}

function setFormStatus(message, className) {
  const el = document.getElementById('studentFormStatus');
  if (!el) return;
  el.textContent = message;
  el.className = `form-status ${className || ''}`.trim();
}

function updateSheetStatusUI() {
  const dict = (TRANSLATIONS[currentLang] || TRANSLATIONS.th).register;
  const badge = document.getElementById('sheetConnBadge');
  const countEl = document.getElementById('localRecordCount');
  const syncBtn = document.getElementById('syncPendingBtn');

  const endpoint = getAppsScriptUrl();
  const list = loadLocalStudents();
  const pendingCount = list.filter((item) => !item.synced).length;

  if (badge) {
    badge.textContent = endpoint ? dict.connOnline : dict.connLocal;
    badge.classList.toggle('is-connected', Boolean(endpoint));
  }
  if (countEl) {
    countEl.textContent = String(list.length);
  }
  if (syncBtn) {
    syncBtn.hidden = !(endpoint && pendingCount > 0);
  }
}

/* ==========================================================================
   12. Admin Registration Report System (Password: admin1234)
   ========================================================================== */
const ADMIN_PASSCODE = 'admin1234';
const ADMIN_SESSION_KEY = 'ai-vibe-admin-auth';
let adminRecords = [];

function initAdminReport() {
  const overlay = document.getElementById('adminModalOverlay');
  const openBtn1 = document.getElementById('openAdminFromSheetBtn');
  const openBtn2 = document.getElementById('openAdminFooterBtn');
  const closeBtn = document.getElementById('adminCloseBtn');
  const logoutBtn = document.getElementById('adminLogoutBtn');
  const loginForm = document.getElementById('adminLoginForm');
  const passwordInput = document.getElementById('adminPasswordInput');
  const loginError = document.getElementById('adminLoginError');

  const searchInput = document.getElementById('adminSearchInput');
  const yearFilter = document.getElementById('adminYearFilter');
  const expFilter = document.getElementById('adminExpFilter');
  const refreshBtn = document.getElementById('adminRefreshBtn');
  const exportBtn = document.getElementById('adminExportBtn');
  const printBtn = document.getElementById('adminPrintBtn');

  if (!overlay) return;

  const openModal = () => {
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    if (sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true') {
      showAdminDashboard();
    } else {
      showAdminLogin();
      setTimeout(() => passwordInput?.focus(), 160);
    }
  };

  const closeModal = () => {
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
  };

  openBtn1?.addEventListener('click', openModal);
  openBtn2?.addEventListener('click', openModal);
  closeBtn?.addEventListener('click', closeModal);

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
      closeModal();
    }
  });

  loginForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const dict = (TRANSLATIONS[currentLang] || TRANSLATIONS.th).admin;
    const entered = (passwordInput?.value || '').trim();

    if (entered === ADMIN_PASSCODE) {
      sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
      if (passwordInput) passwordInput.value = '';
      if (loginError) loginError.textContent = '';
      showAdminDashboard();
    } else {
      if (loginError) {
        loginError.textContent = dict.wrongPassword;
        loginError.className = 'form-status is-error';
      }
      passwordInput?.select();
    }
  });

  logoutBtn?.addEventListener('click', () => {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    showAdminLogin();
  });

  searchInput?.addEventListener('input', renderAdminReport);
  yearFilter?.addEventListener('change', renderAdminReport);
  expFilter?.addEventListener('change', renderAdminReport);

  refreshBtn?.addEventListener('click', () => loadAdminDataFromSheet());

  exportBtn?.addEventListener('click', () => {
    const filtered = getFilteredAdminRecords();
    if (!filtered.length) return;
    const headers = ['Timestamp', 'Student ID', 'Full Name', 'Email', 'Faculty / Major', 'Year', 'Coding Experience', 'Project Idea', 'Status'];
    const escapeCsv = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const rows = [
      headers.join(','),
      ...filtered.map((r) => [
        r.timestamp, r.studentId, r.fullName, r.email, r.major,
        r.year, r.experience, r.projectIdea, r.synced ? 'Synced' : 'Pending'
      ].map(escapeCsv).join(','))
    ];
    const blob = new Blob(['\uFEFF' + rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ai-vibe-code-admin-report.csv';
    a.click();
    URL.revokeObjectURL(url);
  });

  printBtn?.addEventListener('click', () => window.print());
}

function showAdminLogin() {
  const loginView = document.getElementById('adminLoginView');
  const dashView = document.getElementById('adminDashboardView');
  const logoutBtn = document.getElementById('adminLogoutBtn');
  if (loginView) loginView.hidden = false;
  if (dashView) dashView.hidden = true;
  if (logoutBtn) logoutBtn.hidden = true;
}

function showAdminDashboard() {
  const loginView = document.getElementById('adminLoginView');
  const dashView = document.getElementById('adminDashboardView');
  const logoutBtn = document.getElementById('adminLogoutBtn');
  if (loginView) loginView.hidden = true;
  if (dashView) dashView.hidden = false;
  if (logoutBtn) logoutBtn.hidden = false;

  adminRecords = loadLocalStudents();
  renderAdminReport();
  loadAdminDataFromSheet();
}

async function loadAdminDataFromSheet() {
  const statusEl = document.getElementById('adminReportStatus');
  const dict = (TRANSLATIONS[currentLang] || TRANSLATIONS.th).admin;
  const endpoint = getAppsScriptUrl();

  const localList = loadLocalStudents();
  if (!endpoint) {
    adminRecords = localList;
    renderAdminReport();
    return;
  }

  if (statusEl) {
    statusEl.textContent = dict.loadingSheet;
    statusEl.className = 'form-status';
  }

  try {
    const sep = endpoint.includes('?') ? '&' : '?';
    const res = await fetch(`${endpoint}${sep}action=list`, { method: 'GET', redirect: 'follow' });
    const data = await res.json();

    if (data && data.ok && Array.isArray(data.students)) {
      // รวมข้อมูลจาก Google Sheet และรายการที่ยังค้างอยู่ในเครื่อง (กันซ้ำด้วย studentId)
      const mergedMap = new Map();
      data.students.forEach((s) => mergedMap.set(s.studentId || s.email || s.timestamp, { ...s, synced: true }));
      localList.forEach((s) => {
        const key = s.studentId || s.email || s.timestamp;
        if (!mergedMap.has(key)) {
          mergedMap.set(key, s);
        }
      });
      adminRecords = Array.from(mergedMap.values());
      renderAdminReport();
      if (statusEl) {
        statusEl.textContent = dict.loadedSheet;
        statusEl.className = 'form-status is-success';
      }
      return;
    }
  } catch {
    // Fallback to local records
  }

  adminRecords = localList;
  renderAdminReport();
  if (statusEl) {
    statusEl.textContent = dict.loadedFallback;
    statusEl.className = 'form-status is-warn';
  }
}

function getFilteredAdminRecords() {
  const q = (document.getElementById('adminSearchInput')?.value || '').trim().toLowerCase();
  const year = document.getElementById('adminYearFilter')?.value || 'all';
  const exp = document.getElementById('adminExpFilter')?.value || 'all';

  return adminRecords.filter((r) => {
    if (year !== 'all' && r.year !== year) return false;
    if (exp !== 'all' && r.experience !== exp) return false;
    if (!q) return true;
    const hay = [r.studentId, r.fullName, r.email, r.major, r.projectIdea].join(' ').toLowerCase();
    return hay.includes(q);
  });
}

function renderAdminReport() {
  const dict = (TRANSLATIONS[currentLang] || TRANSLATIONS.th).admin;
  const filtered = getFilteredAdminRecords();

  // KPI cards (based on all loaded records)
  const total = adminRecords.length;
  const synced = adminRecords.filter((r) => r.synced).length;
  const pending = total - synced;
  const majors = new Set(adminRecords.map((r) => (r.major || '').trim().toLowerCase()).filter(Boolean)).size;

  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(val);
  };
  setTxt('kpiTotal', total);
  setTxt('kpiSynced', synced);
  setTxt('kpiPending', pending);
  setTxt('kpiMajors', majors);

  // Breakdown bars
  renderAdminBars('adminExpChart', ['Beginner', 'Basic', 'Intermediate'], 'experience');
  renderAdminBars('adminYearChart', ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Other'], 'year');

  // Table rows
  const tbody = document.getElementById('adminTableBody');
  if (!tbody) return;
  tbody.innerHTML = '';

  if (!filtered.length) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 10;
    td.className = 'admin-empty-cell';
    td.textContent = dict.emptyTable;
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }

  filtered.forEach((r, idx) => {
    const tr = document.createElement('tr');
    const cells = [
      String(idx + 1),
      formatShortTime(r.timestamp),
      r.studentId || '-',
      r.fullName || '-',
      r.email || '-',
      r.major || '-',
      r.year || '-',
      r.experience || '-',
      r.projectIdea || '-'
    ];
    cells.forEach((text) => {
      const td = document.createElement('td');
      td.textContent = text;
      tr.appendChild(td);
    });

    const statusTd = document.createElement('td');
    const pill = document.createElement('span');
    pill.className = `status-pill ${r.synced ? 'synced' : 'pending'}`;
    pill.textContent = r.synced ? dict.statusSynced : dict.statusPending;
    statusTd.appendChild(pill);
    tr.appendChild(statusTd);

    tbody.appendChild(tr);
  });
}

function renderAdminBars(containerId, categories, field) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const total = adminRecords.length || 1;

  container.innerHTML = '';
  categories.forEach((cat) => {
    const count = adminRecords.filter((r) => r[field] === cat).length;
    const pct = Math.round((count / total) * 100);

    const item = document.createElement('div');
    item.className = 'admin-bar-item';
    item.innerHTML = `
      <div class="admin-bar-head">
        <span>${cat}</span>
        <strong>${count} (${adminRecords.length ? pct : 0}%)</strong>
      </div>
      <div class="admin-bar-track">
        <div class="admin-bar-fill" style="width: ${adminRecords.length ? pct : 0}%"></div>
      </div>
    `;
    container.appendChild(item);
  });
}

function formatShortTime(ts) {
  if (!ts) return '-';
  if (ts.includes('T')) {
    return ts.replace('T', ' ').slice(0, 16);
  }
  return ts;
}

function syncAdminLanguage() {
  const dict = (TRANSLATIONS[currentLang] || TRANSLATIONS.th).admin;
  const searchInput = document.getElementById('adminSearchInput');
  if (searchInput) {
    searchInput.placeholder = dict.searchPlaceholder;
  }
  if (sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true') {
    renderAdminReport();
    renderAdminLogs();
  }
}

/* ==========================================================================
   13. 10-Question Interactive Quiz & Automatic Scoring System
   ========================================================================== */
const QUIZ_STORAGE_KEY = 'ai-vibe-quiz-scores';

const QUIZ_QUESTIONS = [
  {
    module: 'Module 01',
    correct: 1,
    th: {
      q: 'หัวใจสำคัญของแนวคิด "AI Vibe Coding" คือข้อใด?',
      options: [
        'ปล่อยให้ AI เขียนโค้ดทั้งหมดโดยมนุษย์ไม่ต้องตรวจสอบ',
        'ผสานความคิดสร้างสรรค์และการออกแบบของมนุษย์เข้ากับความเร็วของ AI อย่างเป็นระบบ',
        'ท่องจำ Syntax ของทุกภาษาโปรแกรมให้ได้ก่อนเริ่มทำเว็บ',
        'ใช้ AI สร้างเฉพาะภาพประกอบโดยไม่เขียนโค้ดเลย'
      ],
      exp: 'Vibe Coding เน้นการทำงานร่วมกันระหว่างมนุษย์ (Human-in-the-Loop) ในฐานะผู้ออกแบบและตรวจสอบ กับ AI ในฐานะผู้ช่วยสร้างโค้ด'
    },
    en: {
      q: 'What is the core idea of "AI Vibe Coding"?',
      options: [
        'Letting AI write everything with zero human review',
        'Combining human creativity and product design with AI speed systematically',
        'Memorizing every programming language syntax before building anything',
        'Using AI only for images without touching code'
      ],
      exp: 'Vibe Coding pairs Human-in-the-Loop design and verification with AI code generation.'
    }
  },
  {
    module: 'Module 01',
    correct: 2,
    th: {
      q: 'ในกระบวนการ Human-in-the-Loop บทบาทของมนุษย์เปรียบเสมือนข้อใดมากที่สุด?',
      options: [
        'ผู้คัดลอกโค้ดโดยไม่อ่านผลลัพธ์',
        'เครื่องจักรที่รันโค้ดแทนเบราว์เซอร์',
        'ผู้กำกับ สถาปนิก และผู้ตรวจสอบคุณภาพของระบบ',
        'ผู้ชมที่รอผลลัพธ์ตอนจบเท่านั้น'
      ],
      exp: 'มนุษย์มีหน้าที่กำหนดเป้าหมาย วางสถาปัตยกรรม ตรวจรับงาน และตัดสินใจด้าน UX และความปลอดภัย'
    },
    en: {
      q: 'In Human-in-the-Loop AI coding, what is the human’s primary role?',
      options: [
        'Copy-pasting code without checking output',
        'Acting as a browser runtime',
        'System director, architect, and quality reviewer',
        'Passive observer waiting until the end'
      ],
      exp: 'Humans set the goals, architecture, UX decisions, and verify code quality and safety.'
    }
  },
  {
    module: 'Module 02',
    correct: 0,
    th: {
      q: 'เครื่องมือใดบนเว็บเบราว์เซอร์ที่ใช้อ่าน Error ของ JavaScript และตรวจสอบโครงสร้าง HTML/CSS ได้ทันที?',
      options: [
        'Browser DevTools (Console & Elements)',
        'Microsoft Word',
        'File Explorer',
        'Calculator'
      ],
      exp: 'Browser DevTools (กด F12) มีแท็บ Console สำหรับดู Error และแท็บ Elements สำหรับตรวจโครงสร้างและสไตล์ของหน้าเว็บ'
    },
    en: {
      q: 'Which built-in browser tool lets you inspect HTML/CSS and read JavaScript errors?',
      options: [
        'Browser DevTools (Console & Elements)',
        'Microsoft Word',
        'File Explorer',
        'Calculator'
      ],
      exp: 'Browser DevTools (F12) provides Console for JS errors and Elements for inspecting DOM and styles.'
    }
  },
  {
    module: 'Module 03',
    correct: 3,
    th: {
      q: 'เทคนิค "Plan First" ในการเขียน Prompt เพื่อสร้างซอฟต์แวร์มีประโยชน์อย่างไร?',
      options: [
        'ทำให้ AI ใช้เวลานานขึ้นโดยไม่จำเป็น',
        'ทำให้ไม่ต้องทดสอบโค้ดหลังสร้างเสร็จ',
        'บังคับให้เขียนทุกอย่างในไฟล์เดียวเสมอ',
        'ช่วยให้เห็นโครงสร้างภาพรวมตรงกันก่อนลงมือเขียนโค้ด ลดการแก้ซ้ำ'
      ],
      exp: 'การให้ AI ร่างโครงสร้างและแผนก่อนลงมือสร้างจริงช่วยลดความคลาดเคลื่อนและลดการรื้อแก้หลายรอบ'
    },
    en: {
      q: 'Why is the "Plan First" technique valuable when prompting AI for software?',
      options: [
        'It makes AI respond slower on purpose',
        'It eliminates the need for testing',
        'It forces everything into a single file',
        'It aligns on structure and requirements before coding, reducing rework'
      ],
      exp: 'Drafting a plan before generating code prevents misunderstandings and minimizes rework.'
    }
  },
  {
    module: 'Module 03',
    correct: 1,
    th: {
      q: 'เมื่อต้องการสร้างโปรเจกต์ขนาดใหญ่ วิธีใดช่วยให้ AI สร้างโค้ดได้แม่นยำและควบคุมง่ายที่สุด?',
      options: [
        'สั่งทั้งหมดในประโยคสั้นๆ ประโยคเดียวโดยไม่ระบุรายละเอียด',
        'แตกงานใหญ่เป็นงานย่อย (Task Decomposition) แล้วค่อยๆ ปรับทีละส่วน',
        'ไม่บอกเป้าหมายหรือกลุ่มผู้ใช้งานให้ AI ทราบ',
        'คัดลอกโค้ดที่ไม่เกี่ยวข้องใส่เข้าไปเยอะๆ'
      ],
      exp: 'Task Decomposition + Iterative Refinement ทำให้ AI โฟกัสได้ดีและเราตรวจสอบความถูกต้องได้ทีละส่วน'
    },
    en: {
      q: 'What is the most effective way to guide AI when building a larger project?',
      options: [
        'Use one vague sentence with no specifications',
        'Break the project into smaller tasks (Task Decomposition) and iterate step by step',
        'Hide the target audience and goals from the AI',
        'Paste unrelated code into the prompt'
      ],
      exp: 'Task Decomposition and iterative refinement keep AI accurate and easy to verify.'
    }
  },
  {
    module: 'Module 04',
    correct: 0,
    th: {
      q: 'ในโครงสร้างเว็บมาตรฐานแบบแยกไฟล์ (index.html, styles.css, script.js) ไฟล์ใดทำหน้าที่ควบคุมลูกเล่นโต้ตอบ (Interactive Logic)?',
      options: [
        'script.js (JavaScript)',
        'styles.css (CSS)',
        'index.html (HTML)',
        'website-qr.png'
      ],
      exp: 'HTML กำหนดโครงสร้างเนื้อหา, CSS กำหนดการตกแต่งและเลย์เอาต์ และ JavaScript (script.js) ควบคุมการทำงานโต้ตอบ'
    },
    en: {
      q: 'In a separated web structure (index.html, styles.css, script.js), which file handles interactive logic?',
      options: [
        'script.js (JavaScript)',
        'styles.css (CSS)',
        'index.html (HTML)',
        'website-qr.png'
      ],
      exp: 'HTML defines structure, CSS defines visual styling, and JavaScript controls interactive behavior.'
    }
  },
  {
    module: 'Module 04',
    correct: 2,
    th: {
      q: 'ฟีเจอร์ใดของเบราว์เซอร์ที่ใช้บันทึกค่าโหมดกลางวัน/กลางคืน หรือข้อมูลชั่วคราวไว้ในเครื่องผู้ใช้แม้รีเฟรชหน้าเว็บ?',
      options: [
        'alert()',
        'console.log()',
        'localStorage',
        'window.print()'
      ],
      exp: 'localStorage ช่วยเก็บข้อมูลแบบ Key-Value ไว้บนเบราว์เซอร์ของผู้ใช้ ทำให้จำค่าการตั้งค่าได้แม้ปิดและเปิดใหม่'
    },
    en: {
      q: 'Which browser feature persists user settings (like Day/Night theme) across page reloads?',
      options: [
        'alert()',
        'console.log()',
        'localStorage',
        'window.print()'
      ],
      exp: 'localStorage stores key-value pairs in the browser so preferences persist across reloads.'
    }
  },
  {
    module: 'Module 04',
    correct: 1,
    th: {
      q: 'แนวคิด "Responsive Web Design" หมายถึงข้อใด?',
      options: [
        'เว็บไซต์ที่เปิดได้เฉพาะบนคอมพิวเตอร์หน้าจอใหญ่',
        'เว็บไซต์ที่ปรับขนาดและจัดวางเลย์เอาต์ให้สวยงามอัตโนมัติทั้งคอมพิวเตอร์ แท็บเล็ต และมือถือ',
        'เว็บไซต์ที่มีแต่ข้อความไม่มีรูปภาพ',
        'เว็บไซต์ที่ต้องติดตั้งแอปก่อนใช้งาน'
      ],
      exp: 'Responsive Design ใช้ CSS Grid/Flexbox และ Media Queries เพื่อให้ใช้งานได้ดีบนทุกขนาดหน้าจอ'
    },
    en: {
      q: 'What does "Responsive Web Design" mean?',
      options: [
        'A website that only works on large desktop monitors',
        'A website that adapts its layout cleanly across desktop, tablet, and mobile screens',
        'A text-only website without images',
        'A website requiring native app installation'
      ],
      exp: 'Responsive Design uses flexible grids and media queries to look great on any screen size.'
    }
  },
  {
    module: 'Module 05',
    correct: 3,
    th: {
      q: 'ข้อใดเป็นหลักความปลอดภัยสำคัญ (Code Safety) เมื่อพัฒนาเว็บไซต์ Frontend แบบสาธารณะ?',
      options: [
        'ใส่รหัสผ่านส่วนตัวไว้ในโค้ด HTML เพื่อให้จำง่าย',
        'ไม่จำเป็นต้องตรวจโค้ดที่ AI สร้างเลย',
        'ปิดการใช้งาน HTTPS เพื่อให้เว็บโหลดเร็วขึ้น',
        'ไม่เก็บ API Key ลับหรือข้อมูลรหัสผ่านสำคัญไว้ในโค้ดฝั่ง Frontend ที่ทุกคนเปิดดูได้'
      ],
      exp: 'โค้ด Frontend (HTML/CSS/JS) ทุกคนสามารถเปิดดู Source Code ได้ จึงห้ามฝัง Secret/API Key ที่มีความลับไว้โดยเด็ดขาด'
    },
    en: {
      q: 'Which is an essential Code Safety rule for public Frontend websites?',
      options: [
        'Put personal passwords directly in HTML for convenience',
        'Never review AI-generated code',
        'Disable HTTPS to make pages load faster',
        'Never expose secret API keys or private credentials in public Frontend code'
      ],
      exp: 'Anyone can inspect public Frontend source code, so secrets and private keys must never be hardcoded there.'
    }
  },
  {
    module: 'Module 06',
    correct: 0,
    th: {
      q: 'บริการใดที่ใช้เผยแพร่ (Deploy) เว็บไซต์ Static HTML/CSS/JS จาก GitHub Repository ขึ้นออนไลน์ฟรีพร้อม HTTPS?',
      options: [
        'GitHub Pages หรือ Cloudflare Pages',
        'Microsoft Paint',
        'Notepad',
        'Localhost Offline Mode'
      ],
      exp: 'GitHub Pages และ Cloudflare Pages สามารถเชื่อมกับ Git Repository เพื่อ Deploy เว็บไซต์ออนไลน์ได้ฟรีพร้อม HTTPS'
    },
    en: {
      q: 'Which service lets you deploy a static HTML/CSS/JS site from a GitHub repo live online with free HTTPS?',
      options: [
        'GitHub Pages or Cloudflare Pages',
        'Microsoft Paint',
        'Notepad',
        'Localhost Offline Mode'
      ],
      exp: 'GitHub Pages and Cloudflare Pages connect directly to Git repos for free static hosting with HTTPS.'
    }
  }
];

const quizState = {
  mode: 'start',
  currentIndex: 0,
  answers: Array(QUIZ_QUESTIONS.length).fill(null),
  lastResult: null
};

function initCourseQuiz() {
  const startBtn = document.getElementById('startQuizBtn');
  const prevBtn = document.getElementById('quizPrevBtn');
  const nextBtn = document.getElementById('quizNextBtn');
  const submitBtn = document.getElementById('quizSubmitBtn');
  const retakeBtn = document.getElementById('quizRetakeBtn');

  if (!startBtn) return;

  const savedStudents = loadLocalStudents();
  if (savedStudents.length) {
    const latest = savedStudents[savedStudents.length - 1];
    const idInput = document.getElementById('quizStudentId');
    const nameInput = document.getElementById('quizStudentName');
    if (idInput && !idInput.value) idInput.value = latest.studentId || '';
    if (nameInput && !nameInput.value) nameInput.value = latest.fullName || '';
  }

  startBtn.addEventListener('click', () => {
    quizState.mode = 'active';
    quizState.currentIndex = 0;
    quizState.answers = Array(QUIZ_QUESTIONS.length).fill(null);
    showQuizView('active');
    renderQuizQuestion();
  });

  prevBtn?.addEventListener('click', () => {
    if (quizState.currentIndex > 0) {
      quizState.currentIndex--;
      renderQuizQuestion();
    }
  });

  nextBtn?.addEventListener('click', () => {
    if (quizState.currentIndex < QUIZ_QUESTIONS.length - 1) {
      quizState.currentIndex++;
      renderQuizQuestion();
    }
  });

  submitBtn?.addEventListener('click', () => submitCourseQuiz());

  retakeBtn?.addEventListener('click', () => {
    quizState.mode = 'active';
    quizState.currentIndex = 0;
    quizState.answers = Array(QUIZ_QUESTIONS.length).fill(null);
    quizState.lastResult = null;
    showQuizView('active');
    renderQuizQuestion();
  });

  renderQuizLastScoreBadge();
}

function showQuizView(view) {
  const startV = document.getElementById('quizStartView');
  const activeV = document.getElementById('quizActiveView');
  const resultV = document.getElementById('quizResultView');
  if (startV) startV.hidden = view !== 'start';
  if (activeV) activeV.hidden = view !== 'active';
  if (resultV) resultV.hidden = view !== 'result';
}

function renderQuizLastScoreBadge() {
  const badge = document.getElementById('quizLastScoreBadge');
  if (!badge) return;
  try {
    const list = JSON.parse(localStorage.getItem(QUIZ_STORAGE_KEY) || '[]');
    if (!list.length) {
      badge.hidden = true;
      return;
    }
    const last = list[list.length - 1];
    const dict = (TRANSLATIONS[currentLang] || TRANSLATIONS.th).quiz;
    badge.textContent = dict.lastScoreTpl
      .replace('{score}', String(last.score))
      .replace('{pct}', String(last.percent));
    badge.hidden = false;
  } catch {
    badge.hidden = true;
  }
}

function renderQuizQuestion() {
  const dict = (TRANSLATIONS[currentLang] || TRANSLATIONS.th).quiz;
  const idx = quizState.currentIndex;
  const total = QUIZ_QUESTIONS.length;
  const qObj = QUIZ_QUESTIONS[idx];
  const content = qObj[currentLang] || qObj.th;
  const answeredCount = quizState.answers.filter((a) => a !== null).length;

  const counterEl = document.getElementById('quizCounter');
  const answeredEl = document.getElementById('quizAnsweredCount');
  const fillEl = document.getElementById('quizProgressFill');
  const modEl = document.getElementById('quizModuleTag');
  const qTextEl = document.getElementById('quizQuestionText');
  const optionsEl = document.getElementById('quizOptions');
  const dotsEl = document.getElementById('quizDots');
  const prevBtn = document.getElementById('quizPrevBtn');
  const nextBtn = document.getElementById('quizNextBtn');
  const submitBtn = document.getElementById('quizSubmitBtn');
  const valMsg = document.getElementById('quizValidationMsg');

  if (counterEl) {
    counterEl.textContent = dict.counterTpl.replace('{cur}', String(idx + 1)).replace('{total}', String(total));
  }
  if (answeredEl) {
    answeredEl.textContent = dict.answeredTpl.replace('{done}', String(answeredCount)).replace('{total}', String(total));
  }
  if (fillEl) {
    fillEl.style.width = `${Math.round(((idx + 1) / total) * 100)}%`;
  }
  if (modEl) modEl.textContent = qObj.module;
  if (qTextEl) qTextEl.textContent = `${idx + 1}. ${content.q}`;
  if (valMsg) valMsg.textContent = '';

  if (dotsEl) {
    dotsEl.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'quiz-dot-btn';
      if (quizState.answers[i] !== null) dot.classList.add('is-answered');
      if (i === idx) dot.classList.add('is-current');
      dot.textContent = String(i + 1);
      dot.addEventListener('click', () => {
        quizState.currentIndex = i;
        renderQuizQuestion();
      });
      dotsEl.appendChild(dot);
    }
  }

  if (optionsEl) {
    optionsEl.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    content.options.forEach((optText, optIdx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-option-btn';
      if (quizState.answers[idx] === optIdx) btn.classList.add('is-selected');
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(quizState.answers[idx] === optIdx));

      const letterSpan = document.createElement('span');
      letterSpan.className = 'option-letter';
      letterSpan.textContent = letters[optIdx];

      const textSpan = document.createElement('span');
      textSpan.textContent = optText;

      btn.appendChild(letterSpan);
      btn.appendChild(textSpan);
      btn.addEventListener('click', () => {
        quizState.answers[idx] = optIdx;
        renderQuizQuestion();
      });
      optionsEl.appendChild(btn);
    });
  }

  if (prevBtn) prevBtn.disabled = idx === 0;
  if (nextBtn) nextBtn.hidden = idx === total - 1;
  if (submitBtn) submitBtn.hidden = !(idx === total - 1 || answeredCount === total);
}

async function submitCourseQuiz() {
  const dict = (TRANSLATIONS[currentLang] || TRANSLATIONS.th).quiz;
  const valMsg = document.getElementById('quizValidationMsg');
  const unanswered = quizState.answers.filter((a) => a === null).length;

  if (unanswered > 0) {
    const firstMissing = quizState.answers.findIndex((a) => a === null);
    if (firstMissing >= 0) {
      quizState.currentIndex = firstMissing;
      renderQuizQuestion();
    }
    if (valMsg) {
      valMsg.textContent = dict.missingAnswers.replace('{left}', String(unanswered));
      valMsg.className = 'form-status is-warn';
    }
    return;
  }

  const total = QUIZ_QUESTIONS.length;
  let score = 0;
  QUIZ_QUESTIONS.forEach((q, i) => {
    if (quizState.answers[i] === q.correct) score++;
  });

  const percent = Math.round((score / total) * 100);
  const studentId = (document.getElementById('quizStudentId')?.value || '').trim();
  const fullName = (document.getElementById('quizStudentName')?.value || '').trim();
  const grade = getQuizGradeLabel(score, dict);

  const attempt = {
    type: 'quiz',
    timestamp: new Date().toISOString(),
    studentId,
    fullName: fullName || dict.anonymous,
    score,
    total,
    percent,
    grade,
    language: currentLang
  };

  quizState.lastResult = attempt;
  quizState.mode = 'result';

  try {
    const existing = JSON.parse(localStorage.getItem(QUIZ_STORAGE_KEY) || '[]');
    existing.push(attempt);
    localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(existing));
  } catch {
    // ignore storage errors
  }

  showQuizView('result');
  renderQuizResult();
  renderQuizLastScoreBadge();

  const saveStatusEl = document.getElementById('quizSaveStatus');
  const endpoint = getAppsScriptUrl();
  if (endpoint) {
    try {
      await sendRecordToGoogleSheet(endpoint, attempt);
      if (saveStatusEl) {
        saveStatusEl.textContent = dict.savedToSheet;
        saveStatusEl.className = 'form-status is-success';
      }
    } catch {
      if (saveStatusEl) {
        saveStatusEl.textContent = dict.savedLocalOnly;
        saveStatusEl.className = 'form-status is-warn';
      }
    }
  } else if (saveStatusEl) {
    saveStatusEl.textContent = dict.savedLocalOnly;
    saveStatusEl.className = 'form-status is-success';
  }
}

function getQuizGradeLabel(score, dict) {
  if (score >= 9) return dict.gradeExcellent;
  if (score >= 7) return dict.gradeGood;
  if (score >= 6) return dict.gradePass;
  return dict.gradeReview;
}

function renderQuizResult() {
  const res = quizState.lastResult;
  if (!res) return;
  const dict = (TRANSLATIONS[currentLang] || TRANSLATIONS.th).quiz;

  const ringEl = document.getElementById('quizScoreRing');
  const numEl = document.getElementById('quizScoreNum');
  const pctEl = document.getElementById('quizScorePct');
  const badgeEl = document.getElementById('quizGradeBadge');
  const headEl = document.getElementById('quizResultHeadline');
  const metaEl = document.getElementById('quizResultStudentMeta');
  const listEl = document.getElementById('quizReviewList');

  const passed = res.percent >= 60;
  if (ringEl) {
    ringEl.classList.toggle('is-pass', passed);
    ringEl.classList.toggle('is-fail', !passed);
  }
  if (numEl) numEl.textContent = `${res.score}/${res.total}`;
  if (pctEl) pctEl.textContent = `${res.percent}%`;
  if (badgeEl) badgeEl.textContent = getQuizGradeLabel(res.score, dict);
  if (headEl) headEl.textContent = passed ? dict.headlinePass : dict.headlineFail;
  if (metaEl) {
    metaEl.textContent = res.studentId
      ? `${res.fullName} (${res.studentId})`
      : res.fullName;
  }

  if (listEl) {
    listEl.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    QUIZ_QUESTIONS.forEach((qObj, i) => {
      const content = qObj[currentLang] || qObj.th;
      const userAns = quizState.answers[i];
      const isCorrect = userAns === qObj.correct;

      const item = document.createElement('div');
      item.className = `review-item ${isCorrect ? 'is-correct' : 'is-wrong'}`;

      const qEl = document.createElement('div');
      qEl.className = 'review-q';
      qEl.textContent = `${isCorrect ? '✓' : '✕'} ${i + 1}. ${content.q}`;

      const yourEl = document.createElement('div');
      yourEl.className = 'review-ans';
      yourEl.textContent = `${dict.yourAnswer} ${letters[userAns]}. ${content.options[userAns]}`;

      item.appendChild(qEl);
      item.appendChild(yourEl);

      if (!isCorrect) {
        const corrEl = document.createElement('div');
        corrEl.className = 'review-ans';
        corrEl.textContent = `${dict.correctAnswer} ${letters[qObj.correct]}. ${content.options[qObj.correct]}`;
        item.appendChild(corrEl);
      }

      const expEl = document.createElement('div');
      expEl.className = 'review-exp';
      expEl.textContent = `${dict.explanationLabel} ${content.exp}`;
      item.appendChild(expEl);

      listEl.appendChild(item);
    });
  }
}

function syncQuizLanguage() {
  renderQuizLastScoreBadge();
  if (quizState.mode === 'active') {
    renderQuizQuestion();
  } else if (quizState.mode === 'result') {
    renderQuizResult();
  }
}

/* ==========================================================================
   14. Comprehensive Website Activity Logger (Logfile + Google Sheet Batch Sync)
   ========================================================================== */
const ACTIVITY_STORAGE_KEY = 'ai-vibe-activity-logs';
const ACTIVITY_MAX_ENTRIES = 500;
const ACTIVITY_SESSION_ID = 'SES-' + Math.random().toString(36).slice(2, 8).toUpperCase();
let activitySyncTimer = null;
let isSyncingActivityLogs = false;

function loadActivityLogs() {
  try {
    const raw = localStorage.getItem(ACTIVITY_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveActivityLogs(logs) {
  try {
    const trimmed = logs.slice(-ACTIVITY_MAX_ENTRIES);
    localStorage.setItem(ACTIVITY_STORAGE_KEY, JSON.stringify(trimmed));
  } catch {
    // ignore quota errors
  }
}

function logActivity(action, target, detail = '') {
  const entry = {
    timestamp: new Date().toISOString(),
    sessionId: ACTIVITY_SESSION_ID,
    action: String(action || 'event'),
    target: String(target || ''),
    detail: String(detail || '').slice(0, 180),
    language: currentLang,
    theme: currentTheme,
    fontSize: currentFontSize,
    synced: false
  };

  const logs = loadActivityLogs();
  logs.push(entry);
  saveActivityLogs(logs);

  // ตั้งเวลาซิงก์ขึ้น Google Sheet (แท็บ ActivityLogs) อัตโนมัติแบบ Batch ทุก 4 วินาทีหลังมีกิจกรรม
  scheduleActivityAutoSync();

  // อัปเดตตาราง Log แบบเรียลไทม์หากเปิดหน้าต่าง Admin อยู่
  const logsPanel = document.getElementById('adminLogsPanel');
  if (logsPanel && logsPanel.classList.contains('is-active')) {
    renderAdminLogs();
  }
}

function scheduleActivityAutoSync(delayMs = 4000) {
  if (activitySyncTimer) clearTimeout(activitySyncTimer);
  activitySyncTimer = setTimeout(() => {
    flushPendingActivityLogs(false);
  }, delayMs);
}

async function flushPendingActivityLogs(showUiFeedback = false) {
  if (isSyncingActivityLogs) return;
  const endpoint = getAppsScriptUrl();
  const dict = (TRANSLATIONS[currentLang] || TRANSLATIONS.th).admin;
  const statusEl = document.getElementById('adminLogStatus');

  const logs = loadActivityLogs();
  const pendingIndices = [];
  const pendingLogs = [];
  logs.forEach((item, idx) => {
    if (!item.synced) {
      pendingIndices.push(idx);
      pendingLogs.push(item);
    }
  });

  if (!endpoint || !pendingLogs.length) {
    if (showUiFeedback && statusEl) {
      statusEl.textContent = dict.logSyncNone;
      statusEl.className = 'form-status is-warn';
    }
    return;
  }

  isSyncingActivityLogs = true;
  try {
    await sendRecordToGoogleSheet(endpoint, { type: 'activity_batch', logs: pendingLogs });
    const latestLogs = loadActivityLogs();
    const sentTimestamps = new Set(pendingLogs.map((l) => `${l.timestamp}|${l.action}|${l.target}`));
    latestLogs.forEach((l) => {
      if (sentTimestamps.has(`${l.timestamp}|${l.action}|${l.target}`)) {
        l.synced = true;
      }
    });
    saveActivityLogs(latestLogs);

    const logsPanel = document.getElementById('adminLogsPanel');
    if (logsPanel && logsPanel.classList.contains('is-active')) {
      renderAdminLogs();
    }
    if (showUiFeedback && statusEl) {
      statusEl.textContent = dict.logSyncSuccess;
      statusEl.className = 'form-status is-success';
    }
  } catch {
    if (showUiFeedback && statusEl) {
      statusEl.textContent = dict.loadedFallback;
      statusEl.className = 'form-status is-warn';
    }
  } finally {
    isSyncingActivityLogs = false;
  }
}

function initActivityLogger() {
  // บันทึกการเปิดหน้าเว็บ
  logActivity('page_view', window.location.pathname || 'index.html', window.location.hash || '#hero');

  // ดักจับทุกการคลิกเลือกบนเว็บไซต์แบบรวมศูนย์ (Event Delegation)
  document.addEventListener('click', (e) => {
    const el = e.target.closest('button, a');
    if (!el) return;

    if (el.id === 'themeToggle') {
      logActivity('theme_change', 'themeToggle', `switched to ${currentTheme}`);
    } else if (el.classList.contains('lang-btn')) {
      logActivity('lang_change', 'langSwitch', `selected ${el.dataset.lang || currentLang}`);
    } else if (el.id === 'fontDecrease' || el.id === 'fontReset' || el.id === 'fontIncrease') {
      logActivity('font_size_change', el.id, `size=${currentFontSize}`);
    } else if (el.classList.contains('nav-link') || el.classList.contains('back-to-top') || el.classList.contains('nav-cta')) {
      logActivity('nav_click', el.getAttribute('href') || el.textContent.trim(), el.textContent.trim());
    } else if (el.id === 'cycleDemoBtn') {
      logActivity('hero_demo_cycle', 'cycleDemoBtn', `demoIndex=${heroDemoIndex}`);
    } else if (el.classList.contains('accordion-trigger')) {
      const parentId = el.closest('.accordion')?.id || 'accordion';
      const label = el.textContent.replace(/\s+/g, ' ').trim();
      logActivity(parentId === 'faqAccordion' ? 'faq_toggle' : 'syllabus_toggle', parentId, label);
    } else if (el.id === 'toggleAllSyllabus') {
      logActivity('syllabus_toggle_all', 'syllabusAccordion', el.textContent.trim());
    } else if (el.classList.contains('lab-tab') && el.dataset.tab) {
      logActivity('prompt_lab_tab', el.dataset.tab, el.textContent.trim());
    } else if (el.classList.contains('copy-btn') && el.dataset.copyTarget) {
      logActivity('copy_click', el.dataset.copyTarget, el.textContent.trim());
    } else if (el.hasAttribute('download')) {
      logActivity('qr_download', el.getAttribute('download') || 'file', el.getAttribute('href') || '');
    } else if (el.id === 'startQuizBtn') {
      logActivity('quiz_start', 'quiz', 'started 10-question quiz');
    } else if (el.classList.contains('quiz-option-btn')) {
      logActivity('quiz_answer', `Q${quizState.currentIndex + 1}`, el.textContent.replace(/\s+/g, ' ').trim());
    } else if (el.id === 'quizSubmitBtn') {
      logActivity('quiz_submit', 'quiz', `answered=${quizState.answers.filter((a) => a !== null).length}/10`);
    } else if (el.id === 'quizRetakeBtn') {
      logActivity('quiz_retake', 'quiz', 'retake quiz');
    } else if (el.id === 'exportCsvBtn') {
      logActivity('student_csv_export', 'register', 'exported students CSV');
    } else if (el.id === 'syncPendingBtn') {
      logActivity('student_sync', 'register', 'manual sync clicked');
    } else if (el.id === 'chatbotFab') {
      logActivity('chatbot_toggle', 'chatbotFab', el.getAttribute('aria-expanded') === 'true' ? 'open' : 'close');
    } else if (el.classList.contains('chat-chip')) {
      logActivity('chatbot_chip_click', 'chatbot', el.textContent.trim());
    } else if (el.id === 'chatExportBtn') {
      logActivity('chatbot_export', 'chatbot', 'exported chat CSV');
    } else if (el.id === 'chatClearBtn') {
      logActivity('chatbot_clear', 'chatbot', 'cleared chat view');
    } else if (el.id === 'openAdminFromSheetBtn' || el.id === 'openAdminFooterBtn') {
      logActivity('admin_open', el.id, 'opened admin modal');
    } else if (el.id === 'adminLogoutBtn') {
      logActivity('admin_logout', 'admin', 'logged out');
    } else if (el.id === 'adminRefreshBtn') {
      logActivity('admin_refresh', 'admin', 'refreshed students from Sheet');
    } else if (el.id === 'adminExportBtn') {
      logActivity('admin_export', 'admin', 'exported admin CSV');
    } else if (el.id === 'adminPrintBtn') {
      logActivity('admin_print', 'admin', 'printed admin report');
    }
  });

  // บันทึกการส่งฟอร์มลงทะเบียนและฟอร์มแชท
  document.getElementById('studentForm')?.addEventListener('submit', () => {
    const sid = document.getElementById('studentId')?.value?.trim() || '';
    logActivity('student_register', 'studentForm', `studentId=${sid}`);
  });

  document.getElementById('chatForm')?.addEventListener('submit', () => {
    const q = document.getElementById('chatInput')?.value?.trim() || '';
    if (q) logActivity('chatbot_ask', 'chatForm', q);
  });

  // ซิงก์ Log อัตโนมัติเมื่อผู้ใช้สลับแท็บหรือปิดหน้าเว็บ
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      flushPendingActivityLogs(false);
    }
  });

  // ผูกแท็บและปุ่มจัดการ Logfile ในหน้า Admin
  initAdminLogsUI();
  scheduleActivityAutoSync(2500);
}

function initAdminLogsUI() {
  const adminTabs = document.querySelectorAll('[data-admin-tab]');
  const adminPanels = document.querySelectorAll('[data-admin-panel]');

  adminTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-admin-tab');
      adminTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      adminPanels.forEach((panel) => {
        panel.classList.toggle('is-active', panel.getAttribute('data-admin-panel') === target);
      });
      if (target === 'logs') {
        renderAdminLogs();
      }
    });
  });

  document.getElementById('logSearchInput')?.addEventListener('input', renderAdminLogs);
  document.getElementById('logActionFilter')?.addEventListener('change', renderAdminLogs);

  document.getElementById('downloadLogTxtBtn')?.addEventListener('click', () => {
    const logs = getFilteredActivityLogs();
    if (!logs.length) return;
    const lines = logs.map((l) =>
      `[${formatShortTime(l.timestamp)}] [${l.sessionId}] ${l.action.toUpperCase()} | target=${l.target} | detail=${l.detail} | env=${l.language}/${l.theme}/${l.fontSize}`
    );
    downloadTextFile(lines.join('\n'), 'ai-vibe-code-activity.log', 'text/plain;charset=utf-8;');
  });

  document.getElementById('downloadLogCsvBtn')?.addEventListener('click', () => {
    const logs = getFilteredActivityLogs();
    if (!logs.length) return;
    const headers = ['Timestamp', 'Session ID', 'Action', 'Target', 'Detail', 'Language', 'Theme', 'Font Size', 'Synced'];
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = [
      headers.join(','),
      ...logs.map((l) => [
        l.timestamp, l.sessionId, l.action, l.target, l.detail,
        l.language, l.theme, l.fontSize, l.synced ? 'Yes' : 'Pending'
      ].map(esc).join(','))
    ];
    downloadTextFile('\uFEFF' + rows.join('\n'), 'ai-vibe-code-activity-logs.csv', 'text/csv;charset=utf-8;');
  });

  document.getElementById('syncLogsSheetBtn')?.addEventListener('click', () => {
    flushPendingActivityLogs(true);
  });

  document.getElementById('clearLogsBtn')?.addEventListener('click', () => {
    const dict = (TRANSLATIONS[currentLang] || TRANSLATIONS.th).admin;
    saveActivityLogs([]);
    renderAdminLogs();
    const statusEl = document.getElementById('adminLogStatus');
    if (statusEl) {
      statusEl.textContent = dict.logCleared;
      statusEl.className = 'form-status';
    }
  });
}

function getFilteredActivityLogs() {
  const logs = loadActivityLogs();
  const q = (document.getElementById('logSearchInput')?.value || '').trim().toLowerCase();
  const action = document.getElementById('logActionFilter')?.value || 'all';

  return logs.filter((l) => {
    if (action !== 'all' && l.action !== action) return false;
    if (!q) return true;
    return [l.action, l.target, l.detail, l.sessionId].join(' ').toLowerCase().includes(q);
  }).reverse(); // ล่าสุดอยู่บนสุด
}

function renderAdminLogs() {
  const dict = (TRANSLATIONS[currentLang] || TRANSLATIONS.th).admin;
  const allLogs = loadActivityLogs();
  const filterSelect = document.getElementById('logActionFilter');
  const searchInput = document.getElementById('logSearchInput');
  const statusEl = document.getElementById('adminLogStatus');
  const tbody = document.getElementById('adminLogsTableBody');

  if (searchInput) searchInput.placeholder = dict.logSearchPlaceholder;

  // เติมตัวเลือกประเภทกิจกรรมอัตโนมัติ
  if (filterSelect) {
    const currentVal = filterSelect.value || 'all';
    const actions = Array.from(new Set(allLogs.map((l) => l.action))).sort();
    filterSelect.innerHTML = `<option value="all">${dict.logAllActions}</option>`;
    actions.forEach((act) => {
      const opt = document.createElement('option');
      opt.value = act;
      opt.textContent = act;
      filterSelect.appendChild(opt);
    });
    if (actions.includes(currentVal)) filterSelect.value = currentVal;
  }

  const pendingCount = allLogs.filter((l) => !l.synced).length;
  if (statusEl && !statusEl.classList.contains('is-success')) {
    statusEl.textContent = dict.logSummaryTpl
      .replace('{total}', String(allLogs.length))
      .replace('{pending}', String(pendingCount));
  }

  if (!tbody) return;
  const filtered = getFilteredActivityLogs();
  tbody.innerHTML = '';

  if (!filtered.length) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 6;
    td.className = 'admin-empty-cell';
    td.textContent = dict.logEmpty;
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }

  filtered.forEach((l, idx) => {
    const tr = document.createElement('tr');
    const cells = [
      String(idx + 1),
      formatShortTime(l.timestamp),
      l.action,
      l.target || '-',
      l.detail || '-',
      `${l.language}/${l.theme}/${l.fontSize}`
    ];
    cells.forEach((text) => {
      const td = document.createElement('td');
      td.textContent = text;
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
}

function downloadTextFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

/* ==========================================================================
   15. AI Tutor Studio (Google Gemini 3.8 Flash — Ask Anything)
   ========================================================================== */
const TUTOR_KEY_STORAGE = 'ai-vibe-gemini-api-key';
const tutorHistory = [];

function initAiTutor() {
  const form = document.getElementById('tutorForm');
  const input = document.getElementById('tutorInput');
  const clearBtn = document.getElementById('tutorClearBtn');
  const keyInput = document.getElementById('tutorApiKeyInput');
  const saveKeyBtn = document.getElementById('tutorSaveKeyBtn');
  const clearKeyBtn = document.getElementById('tutorClearKeyBtn');
  const configStatus = document.getElementById('tutorConfigStatus');

  if (!form || !input) return;

  if (keyInput) {
    keyInput.value = localStorage.getItem(TUTOR_KEY_STORAGE) || '';
  }

  saveKeyBtn?.addEventListener('click', () => {
    const dict = (TRANSLATIONS[currentLang] || TRANSLATIONS.th).tutor;
    const key = (keyInput?.value || '').trim();
    if (!key) return;
    localStorage.setItem(TUTOR_KEY_STORAGE, key);
    if (configStatus) {
      configStatus.textContent = dict.keySaved;
      configStatus.className = 'form-status is-success';
    }
  });

  clearKeyBtn?.addEventListener('click', () => {
    const dict = (TRANSLATIONS[currentLang] || TRANSLATIONS.th).tutor;
    localStorage.removeItem(TUTOR_KEY_STORAGE);
    if (keyInput) keyInput.value = '';
    if (configStatus) {
      configStatus.textContent = dict.keyCleared;
      configStatus.className = 'form-status';
    }
  });

  clearBtn?.addEventListener('click', () => {
    tutorHistory.length = 0;
    resetTutorMessages();
    logActivity('tutor_clear', 'tutor', 'reset tutor conversation');
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const question = input.value.trim();
    if (!question) return;
    input.value = '';
    await sendTutorQuestion(question);
  });

  resetTutorMessages();
  renderTutorStarters();
}

function resetTutorMessages() {
  const box = document.getElementById('tutorMessages');
  if (!box) return;
  const dict = (TRANSLATIONS[currentLang] || TRANSLATIONS.th).tutor;
  box.innerHTML = '';
  const el = document.createElement('div');
  el.className = 'tutor-msg bot';
  el.dataset.welcome = 'true';
  el.innerHTML = formatTutorText(dict.welcome);
  box.appendChild(el);
}

function renderTutorStarters() {
  const container = document.getElementById('tutorStarters');
  if (!container) return;
  const dict = (TRANSLATIONS[currentLang] || TRANSLATIONS.th).tutor;
  container.innerHTML = '';
  dict.starters.forEach((promptText) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chat-chip';
    btn.textContent = promptText;
    btn.addEventListener('click', () => sendTutorQuestion(promptText));
    container.appendChild(btn);
  });
}

function syncTutorLanguage() {
  const dict = (TRANSLATIONS[currentLang] || TRANSLATIONS.th).tutor;
  const input = document.getElementById('tutorInput');
  const box = document.getElementById('tutorMessages');
  if (input) input.placeholder = dict.placeholder;
  renderTutorStarters();
  if (box && box.children.length === 1 && box.firstElementChild?.dataset.welcome === 'true') {
    box.firstElementChild.innerHTML = formatTutorText(dict.welcome);
  }
}

async function sendTutorQuestion(question) {
  const dict = (TRANSLATIONS[currentLang] || TRANSLATIONS.th).tutor;
  const box = document.getElementById('tutorMessages');
  const sendBtn = document.getElementById('tutorSendBtn');
  const model = document.getElementById('tutorModelSelect')?.value || 'gemini-3.8-flash';
  if (!box) return;

  appendTutorBubble('user', question);
  const thinkingEl = appendTutorBubble('bot', dict.thinking, true);
  if (sendBtn) sendBtn.disabled = true;

  logActivity('tutor_ask', model, question);

  try {
    const answer = await callGeminiTutor(question, model);
    thinkingEl.classList.remove('is-thinking');
    thinkingEl.innerHTML = formatTutorText(answer);
    tutorHistory.push({ role: 'user', text: question });
    tutorHistory.push({ role: 'model', text: answer });
  } catch (err) {
    thinkingEl.classList.remove('is-thinking');
    const msg = err && err.message === 'GEMINI_API_KEY_NOT_SET'
      ? dict.keyMissing
      : `${dict.errorPrefix} ${err?.message || 'Unknown error'}`;
    thinkingEl.textContent = msg;
  } finally {
    if (sendBtn) sendBtn.disabled = false;
    box.scrollTop = box.scrollHeight;
  }
}

async function callGeminiTutor(question, model) {
  const localKey = (localStorage.getItem(TUTOR_KEY_STORAGE) || '').trim();

  // โหมด 1: หากผู้ใช้ตั้งค่า API Key ไว้ในเบราว์เซอร์เครื่องนี้ ให้เรียก Google Gemini API โดยตรง
  if (localKey) {
    const systemText = currentLang === 'en'
      ? 'You are a friendly, knowledgeable AI Tutor on the AI Vibe Code course website. Answer questions on any topic clearly, accurately, and concisely with helpful examples.'
      : 'คุณคือ AI Tutor ผู้ช่วยสอนที่เป็นมิตรและเชี่ยวชาญบนเว็บไซต์รายวิชา AI Vibe Code สามารถตอบคำถามได้ทุกเรื่องอย่างชัดเจน ถูกต้อง กระชับ เข้าใจง่าย และยกตัวอย่างประกอบเมื่อเหมาะสม';

    const contents = [
      ...tutorHistory.slice(-10).map((m) => ({
        role: m.role === 'model' ? 'model' : 'user',
        parts: [{ text: m.text }]
      })),
      { role: 'user', parts: [{ text: question }] }
    ];

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(localKey)}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemText }] },
        contents
      })
    });
    const data = await res.json();
    if (!res.ok || !data?.candidates?.length) {
      throw new Error(data?.error?.message || `HTTP ${res.status}`);
    }
    return data.candidates[0].content.parts.map((p) => p.text || '').join('');
  }

  // โหมด 2 (แนะนำสำหรับห้องเรียน): เรียกผ่าน Google Apps Script Proxy (API Key เก็บอย่างปลอดภัยฝั่ง Server)
  const endpoint = getAppsScriptUrl();
  if (!endpoint) throw new Error('GEMINI_API_KEY_NOT_SET');

  const res = await fetch(endpoint, {
    method: 'POST',
    redirect: 'follow',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({
      type: 'tutor',
      model,
      question,
      history: tutorHistory.slice(-10),
      language: currentLang
    })
  });
  const data = await res.json();
  if (!res.ok || !data || data.ok !== true) {
    throw new Error(data?.error || `HTTP ${res.status}`);
  }
  return data.answer;
}

function appendTutorBubble(role, text, isThinking = false) {
  const box = document.getElementById('tutorMessages');
  const el = document.createElement('div');
  el.className = `tutor-msg ${role}${isThinking ? ' is-thinking' : ''}`;
  if (role === 'user' || isThinking) {
    el.textContent = text;
  } else {
    el.innerHTML = formatTutorText(text);
  }
  box.appendChild(el);
  box.scrollTop = box.scrollHeight;
  return el;
}

function formatTutorText(raw) {
  const esc = String(raw || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return esc
    .replace(/```[\w-]*\n?([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br />');
}
