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

  // Sync dynamic UI text (theme label, font tooltips, syllabus toggle-all button, hero demo card)
  applyTheme(currentTheme);
  updateFontSizeTooltips(lang);
  updateSyllabusToggleLabel();
  renderHeroDemo();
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
