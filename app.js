(function () {
  'use strict';

  // ---------- เนื้อหาและกิจกรรม (อ้างอิงจาก Mindmap AI กลางภาค ฉบับครู) ----------
  const STAGES = [
    {
      id: 'u1', short: 'ด่าน 1 · AI คืออะไร', title: 'ด่าน 1: ความรู้เบื้องต้นเกี่ยวกับ AI',
      week: 'สัปดาห์ 1–2 · หน่วยที่ 1',
      goal: 'แยกให้ได้ว่าอะไรคือ AI อะไรคืออัตโนมัติ และรู้จักความสามารถกับประเภทของ AI',
      key: [
        'AI (Artificial Intelligence) คือระบบคอมพิวเตอร์ที่เลียนแบบการคิด การเรียนรู้ และการตัดสินใจของมนุษย์',
        'ถามตัวเอง: มันเรียนรู้หรือปรับตามข้อมูลไหม? ถ้าใช่ = AI · ทำตามกฎตายตัว = อัตโนมัติ (ไม่ใช่ AI)',
        'ความสามารถหลัก: NLP · Computer Vision · Speech Recognition · Robotics',
        'ประเภท: Weak AI (ทำได้เฉพาะงานที่ออกแบบไว้) · Strong AI (คิดได้หลากหลายเท่ามนุษย์ ยังไม่มีจริง) · Super AI (ฉลาดเหนือมนุษย์ ยังเป็นแนวคิด)',
        'องค์ประกอบของระบบ AI: ข้อมูล (Data) · อัลกอริทึม/โมเดล · ฮาร์ดแวร์ · อุปกรณ์รับ–ส่ง'
      ],
      activities: [
        {
          type: 'sort', prompt: 'จัดกลุ่ม: อันไหนคือ AI และอันไหนเป็นแค่ระบบอัตโนมัติ (ทำตามกฎ)',
          categories: ['AI', 'ไม่ใช่ AI (อัตโนมัติ)'],
          items: [
            { text: 'กาต้มน้ำตัดไฟเองเมื่อน้ำเดือด', answer: 1, explain: 'ทำตามกฎตายตัว ไม่ได้เรียนรู้จากข้อมูล' },
            { text: 'YouTube แนะนำคลิปจากประวัติการดูของเรา', answer: 0, explain: 'เรียนรู้จากประวัติการดูเพื่อปรับคำแนะนำ' },
            { text: 'ไฟถนนเปิดเมื่อเซนเซอร์แสงน้อย (ตั้งเงื่อนไขไว้ตายตัว)', answer: 1, explain: 'ทำตามเงื่อนไขที่ตั้งไว้ ไม่ได้ปรับตามข้อมูล' },
            { text: 'Google Translate แปลภาษาให้ทันที', answer: 0, explain: 'ใช้โมเดลที่เรียนรู้จากข้อมูลภาษาจำนวนมาก' },
            { text: 'Grab คำนวณราคาและเวลาเดินทาง', answer: 0, explain: 'ใช้ข้อมูลการเดินทางจริงเพื่อคาดการณ์' }
          ]
        },
        {
          type: 'sort', prompt: 'ความสามารถของ AI: เลือกให้ตรงกับตัวอย่าง',
          categories: ['NLP', 'Computer Vision', 'Speech Recognition', 'Robotics'],
          items: [
            { text: 'แชทบอทร้านค้าเข้าใจและตอบคำถามลูกค้า', answer: 0, explain: 'NLP = การประมวลผลภาษาธรรมชาติ' },
            { text: 'Google Lens บอกชื่อต้นไม้จากรูปถ่าย', answer: 1, explain: 'Computer Vision = การมองเห็นของคอมพิวเตอร์' },
            { text: 'พูดแล้วระบบพิมพ์เป็นข้อความ', answer: 2, explain: 'Speech Recognition = แปลงเสียงพูดเป็นข้อความ' },
            { text: 'หุ่นยนต์ดูดฝุ่นที่เคลื่อนที่และเลี้ยวหลบสิ่งกีดขวาง', answer: 3, explain: 'Robotics = AI ที่ลงมือทำทางกายภาพ' }
          ]
        },
        {
          type: 'sort', prompt: 'ประเภทของ AI: Weak · Strong · Super',
          categories: ['Weak AI', 'Strong AI', 'Super AI'],
          items: [
            { text: 'Spotify แนะนำเพลงให้ตามรสนิยม', answer: 0, explain: 'ทำได้เฉพาะงานที่ออกแบบไว้ = Weak AI (AI ที่ใช้กันทุกวันนี้ทั้งหมด)' },
            { text: 'AI ที่คิดและเข้าใจได้หลากหลายเท่ามนุษย์ ยังไม่มีจริง', answer: 1, explain: 'Strong AI (General AI)' },
            { text: 'AI ที่ฉลาดเหนือมนุษย์ พบเฉพาะในภาพยนตร์', answer: 2, explain: 'Super AI ยังเป็นแค่แนวคิด' },
            { text: 'ระบบแปลภาษาจากกล้อง ที่ทำได้แค่งานแปลเท่านั้น', answer: 0, explain: 'วิธีแยก: ถ้าทำงานอื่นนอกหน้าที่ไม่ได้ = Weak AI' }
          ]
        },
        {
          type: 'mcq', prompt: 'ข้อใดคือ "ข้อมูล (Data)" ขององค์ประกอบระบบ AI?',
          options: ['กล้องวงจรปิดที่ติดอยู่หน้าบ้าน', 'ภาพใบหน้าหลายพันภาพที่ใช้สอนระบบ', 'จอแสดงผลของเครื่อง', 'ลำโพงที่ใช้พูดตอบ'],
          answer: 1, explain: 'ข้อมูลคือวัตถุดิบที่ AI ใช้เรียนรู้ ยิ่งเห็นมากยิ่งเก่ง ส่วนกล้องเป็นอุปกรณ์รับเข้า'
        }
      ]
    },
    {
      id: 'u2', short: 'ด่าน 2 · หลักการ IPO', title: 'ด่าน 2: แนวคิดและหลักการของ AI',
      week: 'สัปดาห์ 3–4 · หน่วยที่ 2',
      goal: 'อธิบายขั้นตอนการทำงานของระบบอัจฉริยะ และแยก Input · Process · Output ได้',
      key: [
        'โปรแกรมทั่วไป: คนเขียนกฎไว้ทุกข้อ · AI: เรียนรู้รูปแบบ (Pattern) จากตัวอย่าง แล้วนำไปใช้กับข้อมูลใหม่',
        'ขั้นตอนระบบอัจฉริยะ: รับข้อมูล → วิเคราะห์ → ตัดสินใจ → แสดงผล / ลงมือทำ',
        'Input = ข้อมูลที่นำเข้า (ภาพ เสียง ข้อความ ตำแหน่ง ตัวเลข) ไม่ใช่ตัวอุปกรณ์',
        'Process = การประมวลผลที่มองไม่เห็น · Output = ผลลัพธ์ที่แสดง หรือการกระทำของระบบ (เช่น ประตูเปิดเอง)',
        'AI ช่วยแนะนำ แต่มนุษย์ต้องตรวจสอบและตัดสินใจขั้นสุดท้าย'
      ],
      activities: [
        {
          type: 'mcq', prompt: 'โปรแกรมทั่วไปกับ AI ต่างกันอย่างไร?',
          options: ['โปรแกรมทั่วไปเรียนรู้เอง ส่วน AI ต้องมีคนเขียนกฎทุกข้อ',
            'โปรแกรมทั่วไปทำตามกฎที่คนเขียนไว้ ส่วน AI เรียนรู้รูปแบบจากตัวอย่างแล้วนำไปใช้กับข้อมูลใหม่',
            'ทั้งสองทำงานเหมือนกันทุกประการ',
            'AI ต้องมีรูปร่างเป็นหุ่นยนต์เสมอ'],
          answer: 1, explain: 'ตัวอย่าง: แอปธนาคารจำรูปแบบการใช้จ่ายปกติ เมื่อมีรายการผิดรูปแบบจึงแจ้งเตือน'
        },
        {
          type: 'sort', prompt: 'แยก Input · Process · Output',
          categories: ['Input', 'Process', 'Output'],
          items: [
            { text: 'ภาพจากกล้องหน้าประตู', answer: 0, explain: 'ข้อมูลที่รับเข้าระบบ' },
            { text: 'วิเคราะห์ว่าสิ่งที่เห็นคือคนที่กำลังเดินเข้ามาหรือไม่', answer: 1, explain: 'การประมวลผลภายในระบบ มองไม่เห็นจากภายนอก' },
            { text: 'ประตูเปิดอัตโนมัติ', answer: 2, explain: 'Output อาจเป็นการกระทำ ไม่ใช่แค่ข้อความ' },
            { text: 'เสียงที่ไมค์รับเข้ามา', answer: 0, explain: 'Input คือ "ข้อมูล" ไม่ใช่ไมค์ (ไมค์คืออุปกรณ์รับ)' },
            { text: 'คำแปลภาษาไทยที่ขึ้นบนหน้าจอ', answer: 2, explain: 'ผลลัพธ์ที่แสดงออกมา' }
          ]
        },
        {
          type: 'mcq', prompt: 'หุ่นยนต์ดูดฝุ่นเลี้ยวหลบผนัง ขั้นตอนไหนคือ "ตัดสินใจ"?',
          options: ['เซนเซอร์เจอผนัง', 'คำนวณระยะถึงผนัง', 'เลือกเลี้ยวซ้าย', 'เลี้ยวหลบจริงบนพื้น'],
          answer: 2, explain: 'รับข้อมูล (เซนเซอร์) → วิเคราะห์ (คำนวณระยะ) → ตัดสินใจ (เลือกเลี้ยวซ้าย) → ลงมือทำ (เลี้ยวหลบ)'
        },
        {
          type: 'order', prompt: 'เรียงขั้นตอนการทำงานของระบบอัจฉริยะ (แตะตามลำดับที่ถูกต้อง)',
          steps: ['รับข้อมูล', 'วิเคราะห์', 'ตัดสินใจ', 'แสดงผล / ลงมือทำ']
        }
      ]
    },
    {
      id: 'u3', short: 'ด่าน 3 · Machine Learning', title: 'ด่าน 3: การเรียนรู้ของเครื่อง (ML)',
      week: 'สัปดาห์ 5–8 · หน่วยที่ 3',
      goal: 'อธิบาย ML และการเรียนรู้ 3 แบบ เข้าใจข้อมูลฝึกสอน และทำขั้นตอน Teachable Machine ได้',
      key: [
        'Machine Learning: ให้คอมพิวเตอร์เรียนรู้จากข้อมูลเพื่อทำนายหรือตัดสินใจเอง โดยไม่ต้องเขียนกฎทุกข้อ',
        'AI ⊃ ML ⊃ Deep Learning: DL เป็นส่วนหนึ่งของ ML และ ML เป็นส่วนหนึ่งของ AI (DL ใช้โครงข่ายประสาทเทียมหลายชั้น)',
        'Supervised (มีผู้สอน มีป้ายกำกับ) · Unsupervised (ไม่มีป้าย AI จัดกลุ่มเอง) · Reinforcement (เรียนจากลองผิดลองถูก ได้รางวัลหรือถูกลงโทษ)',
        'ข้อมูลฝึกสอนต้อง จำนวนใกล้เคียงกันทุกกลุ่ม · หลากหลาย · ภาพชัด ไม่ซ้ำ · "ขยะเข้า ขยะออก"',
        'Teachable Machine: Gather เก็บข้อมูล → Train ฝึก → Test ทดสอบ → Export นำไปใช้ · ประเภท: Image · Audio · Pose'
      ],
      activities: [
        {
          type: 'mcq', prompt: 'ความสัมพันธ์ของ AI, ML และ Deep Learning ข้อใดถูกต้อง?',
          options: ['ML ⊃ AI ⊃ DL', 'AI ⊃ ML ⊃ DL', 'DL ⊃ AI ⊃ ML', 'AI ⊃ DL ⊃ ML'],
          answer: 1, explain: 'AI คือเซตใหญ่สุด ML อยู่ในนั้น และ DL อยู่ในอีกที'
        },
        {
          type: 'sort', prompt: 'เลือกแบบการเรียนรู้ 3 แบบให้ตรงกับสถานการณ์',
          categories: ['Supervised', 'Unsupervised', 'Reinforcement'],
          items: [
            { text: 'ดูรูปผลไม้ที่ติดป้าย "มะม่วง / ส้ม" แล้วทายรูปใหม่', answer: 0, explain: 'มีป้ายกำกับบอกคำตอบ = Supervised' },
            { text: 'จัดกลุ่มเพลงที่มีลักษณะคล้ายกันโดยไม่มีป้ายใดเลย', answer: 1, explain: 'ไม่มีป้าย AI จัดกลุ่มเอง (Clustering)' },
            { text: 'หุ่นยนต์ฝึกเดินจนไม่ล้ม ได้รางวัลเมื่อทำได้ดี', answer: 2, explain: 'เรียนจากการลองผิดลองถูก ได้รางวัลหรือถูกลงโทษ' },
            { text: 'ให้โมเดลทายว่าอีเมลเป็นสแปมหรือไม่ จากอีเมลตัวอย่างที่ติดป้ายไว้แล้ว', answer: 0, explain: 'มีข้อมูลติดป้ายคำตอบ = Supervised' },
            { text: 'ระบบแบ่งลูกค้าเป็นกลุ่มเองจากพฤติกรรมการซื้อ โดยไม่มีใครบอกกลุ่ม', answer: 1, explain: 'ไม่มีป้ายกำกับ = Unsupervised' }
          ]
        },
        {
          type: 'mcq', prompt: 'ข้อมูลฝึกสอนแบบใดดีที่สุดสำหรับสอนโมเดลแยกภาพใบไม้สด/ใบไม้แห้ง?',
          options: ['รูปเดิมซ้ำ 100 รูป', 'รูปกลุ่มละ 2 รูปเท่านั้น', 'หลากหลายมุม หลายสภาพแสง หลายพื้นหลัง', 'รูปมืดและเบลอทั้งหมด'],
          answer: 2, explain: 'ข้อมูลหลากหลายและสมดุลช่วยให้โมเดลทายได้ในสถานการณ์ใหม่'
        },
        {
          type: 'mcq', prompt: 'โมเดลทายผิดเมื่อถ่ายรูปในที่แสงน้อย ควรทำอย่างไร?',
          options: ['เลิกใช้โมเดลนี้ไปเลย', 'เพิ่มข้อมูลภาพในที่แสงน้อยของกลุ่มนั้นแล้วฝึกใหม่', 'เปลี่ยนชื่อ Class', 'ลดจำนวนรูปทั้งหมดลง'],
          answer: 1, explain: 'ทายผิดในสถานการณ์ไหน ให้เพิ่มข้อมูลของสถานการณ์นั้นแล้วฝึกใหม่'
        },
        {
          type: 'order', prompt: 'เรียงขั้นตอนการใช้ Teachable Machine (แตะตามลำดับที่ถูกต้อง)',
          steps: ['Gather เก็บข้อมูล', 'Train ฝึกโมเดล', 'Test ทดสอบ', 'Export นำไปใช้']
        },
        {
          type: 'sort', prompt: 'Teachable Machine: เลือกประเภทโปรเจกต์ให้ตรงกับงาน',
          categories: ['Image Project', 'Audio Project', 'Pose Project'],
          items: [
            { text: 'แยกรูปใบไม้สดกับใบไม้แห้ง', answer: 0, explain: 'แยกจากรูปภาพ' },
            { text: 'แยกเสียงปรบมือกับเสียงเคาะโต๊ะ', answer: 1, explain: 'แยกจากเสียง' },
            { text: 'แยกท่ายืนกับท่านั่งของร่างกาย', answer: 2, explain: 'แยกจากท่าทางร่างกาย' }
          ]
        }
      ]
    },
    {
      id: 'ethics', short: 'ด่าน 4 · ใช้ AI อย่างรับผิดชอบ', title: 'ด่าน 4: ใช้ AI อย่างรับผิดชอบ',
      week: 'สัปดาห์ 7–8 · พลเมืองดิจิทัล (ทำควบคู่ทุกหน่วย)',
      goal: 'คิดตามหลัก 5 ขั้นเมื่อเจอสถานการณ์การใช้ AI และบอกผลกระทบต่อตนเอง ผู้อื่น และสังคมได้',
      key: [
        'หลัก 5 ขั้น: 1) หลักจริยธรรมคืออะไร 2) พฤติกรรมไหนไม่เหมาะสม ผิดข้อใด 3) ผลกระทบต่อตนเองและผู้อื่น 4) ควรใช้ AI อย่างไรให้ถูกต้อง 5) ข้อปฏิบัติเมื่อใช้ข้อมูลหรือภาพของผู้อื่น',
        'ตรวจสอบก่อนเชื่อ: AI ตอบผิดได้ และอาจแต่งข้อมูลขึ้นเอง (Hallucination) → ตรวจกับแหล่งที่น่าเชื่อถืออย่างน้อย 2 แหล่ง',
        'ซื่อสัตย์ในงานเรียน: ใช้ AI หาไอเดียและอธิบายเรื่องที่ไม่เข้าใจได้ · เรียบเรียงด้วยตนเองและบอกครูว่าใช้ AI ส่วนไหน',
        'ห้ามใส่ข้อมูลส่วนบุคคล (เลขบัตรประชาชน ที่อยู่ เบอร์โทร) ลงใน AI · ขออนุญาตเจ้าของก่อนใช้รูปหรือเสียง · ไม่สร้างภาพตัดต่อ Deepfake หรือข่าวปลอม',
        'กฎหมายที่เกี่ยวข้อง: พ.ร.บ.คอมพิวเตอร์ (ห้ามเผยแพร่ข้อมูลเท็จหรือภาพตัดต่อที่ทำให้ผู้อื่นเสียหาย) · PDPA (ใช้ข้อมูลส่วนบุคคลของผู้อื่นต้องได้รับความยินยอม)'
      ],
      activities: [
        {
          type: 'mcq', prompt: 'เพื่อนขอให้ใช้ AI ทำการบ้านทั้งชุดแล้วส่งเป็นผลงานของตัวเอง ควรทำอย่างไร?',
          options: ['ทำตามเพื่อน เพราะ AI เขียนได้เร็วกว่า', 'ใช้ AI หาไอเดียและอธิบายเนื้อหา แล้วเรียบเรียงเองและบอกครูว่าใช้ AI ส่วนไหน', 'คัดลอกคำตอบ AI มาส่งโดยไม่บอกใคร', 'ซื้อการบ้านจากเว็บแล้วส่งเป็นของตัวเอง'],
          answer: 1, explain: 'ซื่อสัตย์ในงานเรียน: AI ช่วยคิด แต่ผลงานต้องเรียบเรียงด้วยตนเองและบอกครูตามจริง'
        },
        {
          type: 'mcq', prompt: 'AI ตอบว่า "ยาตัวนี้รักษาได้ 100%" และอ้างแหล่งข้อมูลที่ตรวจไม่พบจริง ควรทำอย่างไร?',
          options: ['เชื่อเลยเพราะ AI ตอบมั่นใจ', 'แชร์ต่อให้เพื่อนทันที', 'ตรวจกับแหล่งที่น่าเชื่อถืออย่างน้อย 2 แหล่งก่อนเชื่อหรือแชร์', 'ถามซ้ำจนได้คำตอบที่ชอบ'],
          answer: 2, explain: 'AI อาจแต่งข้อมูลขึ้นเอง (Hallucination) จึงต้องตรวจสอบเสมอ'
        },
        {
          type: 'sort', prompt: 'ข้อมูลส่วนบุคคล: อะไรควรใส่ใน AI และอะไรไม่ควร?',
          categories: ['ควรใส่ได้', 'ไม่ควรใส่'],
          items: [
            { text: 'เลขบัตรประชาชนของตัวเอง', answer: 1, explain: 'ข้อมูลส่วนบุคคลที่ระบุตัวตนได้ ห้ามใส่' },
            { text: 'เบอร์โทรของเพื่อน', answer: 1, explain: 'เป็นข้อมูลส่วนบุคคลของผู้อื่น ต้องไม่เผยแพร่ลง AI' },
            { text: 'ถามว่าสูตรคูณ 7 คืออะไร', answer: 0, explain: 'คำถามทั่วไปที่ไม่มีข้อมูลส่วนตัว' },
            { text: 'ที่อยู่บ้านของตัวเอง', answer: 1, explain: 'ข้อมูลส่วนบุคคลที่ไม่ควรใส่ลง AI' },
            { text: 'โจทย์คณิตที่ไม่มีชื่อหรือข้อมูลของใคร', answer: 0, explain: 'ไม่มีข้อมูลส่วนบุคคลเกี่ยวข้อง' }
          ]
        },
        {
          type: 'mcq', prompt: 'เพื่อนขออนุญาตใช้รูปของเพื่อนอีกคนมาทำภาพตัดต่อให้ดูตลกแล้วแชร์ในกลุ่ม ควรทำอย่างไร?',
          options: ['ทำได้ เพราะเป็นเรื่องขำ', 'ไม่ควร เพราะต้องขออนุญาตเจ้าของรูป และอาจทำให้ผู้อื่นเสียหาย ผิดกฎหมายได้', 'ทำได้ถ้าเปลี่ยนชื่อในภาพ', 'ทำได้ถ้าแชร์ในกลุ่มที่มีแค่เพื่อนสนิท'],
          answer: 1, explain: 'ต้องขออนุญาตเจ้าของก่อนใช้รูปหรือเสียง และห้ามสร้างภาพตัดต่อที่ทำให้ผู้อื่นเสียหาย (พ.ร.บ.คอมพิวเตอร์)'
        },
        {
          type: 'sort', prompt: 'ผลกระทบจากการใช้ AI ผิดทาง: ใครได้รับผลกระทบ?',
          categories: ['ตนเอง', 'ผู้อื่น', 'สังคม'],
          items: [
            { text: 'ไม่เกิดการเรียนรู้ และเสียความน่าเชื่อถือ', answer: 0, explain: 'ผลกระทบต่อตัวผู้ใช้เอง' },
            { text: 'ถูกกลั่นแกล้ง อับอาย หรือเสียชื่อเสียงจากภาพตัดต่อ', answer: 1, explain: 'ผลกระทบต่อบุคคลอื่น' },
            { text: 'ข่าวปลอมที่ AI สร้างแพร่กระจายไปในวงกว้าง', answer: 2, explain: 'ผลกระทบต่อสังคมโดยรวม' }
          ]
        }
      ]
    },
    {
      id: 'final', short: 'ด่านสุดท้าย · สอบรวม', title: 'ด่านสุดท้าย: แบบทดสอบรวมก่อนสอบกลางภาค',
      week: 'ทบทวนรวมทุกหน่วย',
      goal: 'ทำแบบทดสอบ 10 ข้อ ให้ได้อย่างน้อย 8 ข้อ เพื่อรับตราพลเมืองดิจิทัล',
      key: ['ทบทวนด่าน 1–4 ก่อนทำแบบทดสอบ', 'ต้องตอบให้ครบทุกข้อก่อนส่ง'],
      activities: [
        {
          type: 'exam', pass: 8, prompt: 'แบบทดสอบรวม (ผ่านเกณฑ์ 8/10)',
          questions: [
            { q: 'AI ตามคำนิยามคืออะไร?', options: ['ระบบที่ทำงานตามกฎตายตัวทุกข้อ', 'ระบบคอมพิวเตอร์ที่เลียนแบบการคิด การเรียนรู้ และการตัดสินใจของมนุษย์', 'เครื่องที่ต้องมีรูปร่างเป็นหุ่นยนต์', 'โปรแกรมคำนวณเลข'], answer: 1 },
            { q: 'Weak AI คืออะไร?', options: ['AI ที่ฉลาดกว่ามนุษย์ทุกด้าน', 'AI ที่คิดได้เท่ามนุษย์ทุกเรื่อง', 'AI ที่ทำได้เฉพาะงานที่ออกแบบไว้', 'AI ที่ยังไม่มีในความเป็นจริง'], answer: 2 },
            { q: 'ระบบที่แปลงเสียงพูดเป็นข้อความ เรียกว่าอะไร?', options: ['NLP', 'Computer Vision', 'Speech Recognition', 'Robotics'], answer: 2 },
            { q: '"ประตูเปิดเองเมื่อเซนเซอร์เห็นคน" ส่วนนี้คืออะไรในหลัก Input – Process – Output?', options: ['Input', 'Process', 'Output', 'Data'], answer: 2 },
            { q: 'การเรียนรู้แบบใดที่ AI จัดกลุ่มข้อมูลเองโดยไม่มีป้ายกำกับ?', options: ['Supervised', 'Unsupervised', 'Reinforcement', 'Deep Learning'], answer: 1 },
            { q: 'ความสัมพันธ์ที่ถูกต้องของ AI, ML และ DL คือข้อใด?', options: ['DL ⊃ AI ⊃ ML', 'AI ⊃ ML ⊃ DL', 'ML ⊃ AI ⊃ DL', 'AI ⊃ DL ⊃ ML'], answer: 1 },
            { q: 'ขั้นแรกของการใช้ Teachable Machine คืออะไร?', options: ['Train ฝึกโมเดล', 'Test ทดสอบ', 'Gather เก็บข้อมูล', 'Export นำไปใช้'], answer: 2 },
            { q: 'Hallucination ของ AI หมายถึงอะไร?', options: ['AI ตอบถูก 100% เสมอ', 'AI แต่งข้อมูลขึ้นเองและตอบผิดได้', 'AI ที่ไม่มี Input', 'AI ที่ฝึกด้วยข้อมูลมาก'], answer: 1 },
            { q: 'การใช้ AI อย่างซื่อสัตย์ในงานเรียนคือข้อใด?', options: ['ให้ AI ทำงานทั้งหมดแล้วส่งเป็นผลงานตัวเอง', 'ใช้ AI หาไอเดีย เรียบเรียงเอง และบอกครูว่าใช้ AI ส่วนไหน', 'ไม่บอกครูว่าใช้ AI', 'คัดลอกคำตอบ AI มาส่ง'], answer: 1 },
            { q: 'ก่อนนำรูปหรือเสียงของผู้อื่นไปใช้ ต้องทำอย่างไร?', options: ['ขออนุญาตเจ้าของก่อน', 'ใช้ได้เลยถ้าเป็นรูปในอินเทอร์เน็ต', 'ตัดต่อให้ไม่เหมือนเดิมก็พอ', 'แชร์ก่อนแล้วค่อยถามทีหลัง'], answer: 0 }
          ]
        }
      ]
    }
  ];

  // ---------- สถานะความคืบหน้า ----------
  const KEY = 'ai-citizen-progress-v1';
  let progress = load();
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(progress)); } catch (e) { /* ไม่มี localStorage ก็ยังเล่นได้ */ } }

  const nav = document.getElementById('nav');
  const main = document.getElementById('main');

  function el(tag, cls) { const e = document.createElement(tag); if (cls) e.className = cls; return e; }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function isDone(key) { return !!progress[key]; }
  function stageDone(stage) { return stage.activities.every((_, i) => isDone(stage.id + '-' + i)); }
  function stageCount(stage) { return stage.activities.filter((_, i) => isDone(stage.id + '-' + i)).length; }
  function allTotal() { return STAGES.reduce((n, s) => n + s.activities.length, 0); }
  function allDone() { return STAGES.reduce((n, s) => n + stageCount(s), 0); }

  function markDone(key, wrap) {
    progress[key] = true;
    save();
    if (wrap) wrap.classList.add('done');
    renderNav();
    updateStageBar();
  }

  // ---------- ตัวแสดงกิจกรรมแต่ละแบบ ----------
  function renderSort(a, key) {
    const wrap = el('div', 'activity');
    wrap.innerHTML = '<h3>' + a.prompt + '</h3>';
    a.items.forEach(function (it) {
      const row = el('div', 'item');
      const txt = el('div', 'item-text'); txt.textContent = it.text;
      const cats = el('div', 'cats');
      const fb = el('div', 'fb');
      row.append(txt, cats, fb);
      a.categories.forEach(function (c, k) {
        const b = el('button', 'cat'); b.textContent = c;
        b.onclick = function () {
          if (row.classList.contains('ok')) return;
          if (k === it.answer) {
            row.classList.remove('bad'); row.classList.add('ok');
            fb.className = 'fb ok-text'; fb.textContent = '✔ ' + it.explain;
            cats.querySelectorAll('button').forEach(function (x) { x.disabled = true; });
            if (wrap.querySelectorAll('.item.ok').length === a.items.length) markDone(key, wrap);
          } else {
            row.classList.add('bad');
            fb.className = 'fb bad-text'; fb.textContent = '✘ ยังไม่ใช่ ลองคิดอีกครั้ง';
          }
        };
        cats.appendChild(b);
      });
      wrap.appendChild(row);
    });
    return wrap;
  }

  function renderMcq(a, key) {
    const wrap = el('div', 'activity');
    wrap.innerHTML = '<h3>' + a.prompt + '</h3>';
    const opts = el('div', 'opts');
    const fb = el('div', 'fb');
    a.options.forEach(function (o, k) {
      const b = el('button', 'opt'); b.textContent = o;
      b.onclick = function () {
        if (k === a.answer) {
          opts.querySelectorAll('button').forEach(function (x) { x.disabled = true; });
          b.classList.add('right');
          fb.className = 'fb ok-text'; fb.textContent = '✔ ' + a.explain;
          markDone(key, wrap);
        } else {
          b.classList.add('wrong'); b.disabled = true;
          fb.className = 'fb bad-text'; fb.textContent = '✘ ยังไม่ถูก ลองคิดอีกครั้ง';
        }
      };
      opts.appendChild(b);
    });
    wrap.append(opts, fb);
    return wrap;
  }

  function renderOrder(a, key) {
    const wrap = el('div', 'activity');
    wrap.innerHTML = '<h3>' + a.prompt + '</h3>';
    const seq = el('div', 'seq');
    const chips = el('div', 'chips');
    const fb = el('div', 'fb');
    const reset = el('button', 'reset'); reset.textContent = 'เริ่มใหม่';
    let picked = [];
    let pool = [];
    function start() {
      picked = [];
      pool = shuffle(a.steps.map(function (_, i) { return i; }));
      if (pool.every(function (v, i) { return v === i; })) pool.reverse();
      fb.textContent = '';
      draw();
    }
    function draw() {
      seq.innerHTML = ''; chips.innerHTML = '';
      picked.forEach(function (i, n) {
        const c = el('span', 'chip'); c.textContent = (n + 1) + '. ' + a.steps[i];
        seq.appendChild(c);
      });
      pool.forEach(function (i) {
        const b = el('button', 'chip'); b.textContent = a.steps[i];
        b.onclick = function () {
          picked.push(i);
          pool = pool.filter(function (v) { return v !== i; });
          draw();
          if (picked.length === a.steps.length) {
            const ok = picked.every(function (v, n) { return v === n; });
            if (ok) {
              fb.className = 'fb ok-text'; fb.textContent = '✔ ถูกต้องแล้ว';
              markDone(key, wrap);
            } else {
              fb.className = 'fb bad-text'; fb.textContent = '✘ ลำดับยังไม่ถูก กดเริ่มใหม่แล้วลองอีกครั้ง';
            }
          }
        };
        chips.appendChild(b);
      });
    }
    reset.onclick = start;
    wrap.append(seq, chips, fb, reset);
    start();
    return wrap;
  }

  function renderExam(a, key) {
    const wrap = el('div', 'activity');
    wrap.innerHTML = '<h3>' + a.prompt + '</h3>';
    const sel = {};
    a.questions.forEach(function (q, qi) {
      const box = el('div', 'qbox');
      const p = el('p'); p.innerHTML = '<b>' + (qi + 1) + '.</b> ' + q.q;
      const opts = el('div', 'opts');
      q.options.forEach(function (o, k) {
        const b = el('button', 'opt'); b.textContent = o;
        b.onclick = function () {
          sel[qi] = k;
          opts.querySelectorAll('button').forEach(function (x) { x.classList.remove('picked'); });
          b.classList.add('picked');
        };
        opts.appendChild(b);
      });
      box.append(p, opts);
      wrap.appendChild(box);
    });
    const res = el('div', 'fb');
    const btn = el('button', 'primary'); btn.textContent = 'ส่งคำตอบ';
    btn.onclick = function () {
      if (Object.keys(sel).length < a.questions.length) {
        res.className = 'fb bad-text'; res.textContent = 'กรุณาตอบให้ครบทุกข้อก่อนส่ง';
        return;
      }
      let score = 0;
      a.questions.forEach(function (q, qi) { if (sel[qi] === q.answer) score++; });
      const pass = score >= a.pass;
      const ex = progress.exam || { best: 0, tries: 0 };
      ex.tries = (ex.tries || 0) + 1;
      if (score >= (ex.best || 0)) { ex.best = score; ex.at = Date.now(); }
      progress.exam = ex;
      save();
      if (!wrap.querySelector('.to-score')) {
        const sc = el('button', 'next to-score'); sc.textContent = 'ดูใบสรุปคะแนน (สำหรับแคปส่งครู) →';
        sc.onclick = function () { go('score'); };
        wrap.appendChild(sc);
      }
      res.className = 'fb ' + (pass ? 'ok-text' : 'bad-text');
      res.textContent = 'คะแนน ' + score + '/' + a.questions.length + ' — ' +
        (pass ? 'ผ่านเกณฑ์! ได้รับตราพลเมืองดิจิทัล' : 'ยังไม่ผ่าน (ต้องได้อย่างน้อย ' + a.pass + ' ข้อ) ทบทวนด่าน 1–4 แล้วลองใหม่');
      if (pass) markDone(key, wrap);
    };
    wrap.append(btn, res);
    return wrap;
  }

  // ---------- หน้าจอ ----------
  function renderNav(active) {
    if (active !== undefined) current = active;
    nav.innerHTML = '';
    const home = el('button', current === 'home' ? 'active' : ''); home.textContent = 'หน้าแรก';
    home.onclick = function () { go('home'); };
    nav.appendChild(home);
    STAGES.forEach(function (s) {
      const b = el('button', (current === s.id ? 'active ' : '') + (stageDone(s) ? 'complete' : ''));
      b.innerHTML = s.short + ' <small>' + stageCount(s) + '/' + s.activities.length + '</small>';
      b.onclick = function () { go(s.id); };
      nav.appendChild(b);
    });
    const sc = el('button', 'score-btn' + (current === 'score' ? ' active' : ''));
    sc.textContent = '📋 สรุปคะแนน';
    sc.onclick = function () { go('score'); };
    nav.appendChild(sc);
  }

  // ---------- ใบสรุปคะแนน (ให้นักเรียนแคปส่ง Google Classroom) ----------
  function practiceStages() { return STAGES.filter(function (s) { return s.id !== 'final'; }); }
  function practiceTotal() { return practiceStages().reduce(function (n, s) { return n + s.activities.length; }, 0); }
  function practiceDone() { return practiceStages().reduce(function (n, s) { return n + stageCount(s); }, 0); }
  function examInfo() {
    const f = STAGES.find(function (s) { return s.id === 'final'; }).activities[0];
    const ex = progress.exam || {};
    return { best: ex.best || 0, tries: ex.tries || 0, at: ex.at, total: f.questions.length, pass: f.pass };
  }
  function fmtDate(t) {
    try { return new Date(t).toLocaleString('th-TH', { dateStyle: 'medium', timeStyle: 'short' }); }
    catch (e) { return new Date(t).toString(); }
  }

  function renderScore() {
    main.innerHTML = '';
    const prof = progress.profile || {};

    const form = el('section', 'card no-print');
    form.innerHTML = '<h2>ใบสรุปคะแนน</h2><p class="goal">กรอกชื่อ ชั้น และเลขที่ แล้วแคปหน้าจอ<b>กรอบด้านล่าง</b>ส่งใน Google Classroom</p>';
    const fields = el('div', 'fields');
    [['name', 'ชื่อ–นามสกุล'], ['room', 'ชั้น/ห้อง (เช่น ปวช.1/2)'], ['no', 'เลขที่']].forEach(function (f) {
      const lab = el('label'); lab.textContent = f[1];
      const inp = el('input'); inp.value = prof[f[0]] || ''; inp.placeholder = f[1];
      if (f[0] === 'no') inp.inputMode = 'numeric';
      inp.oninput = function () {
        progress.profile = progress.profile || {};
        progress.profile[f[0]] = inp.value.trim();
        save();
        drawCard();
      };
      lab.appendChild(inp);
      fields.appendChild(lab);
    });
    form.appendChild(fields);
    const jump = el('button', 'next'); jump.textContent = 'กรอกเสร็จแล้ว ไปที่ใบสรุปเพื่อแคป ↓';
    form.appendChild(jump);
    main.appendChild(form);

    const card = el('section', 'scorecard');
    main.appendChild(card);
    jump.onclick = function () { card.scrollIntoView({ behavior: 'smooth', block: 'start' }); };

    function row(label, value, cls) {
      const r = el('div', 'sc-row' + (cls ? ' ' + cls : ''));
      const l = el('span'); l.textContent = label;
      const v = el('b'); v.textContent = value;
      r.append(l, v);
      return r;
    }

    function drawCard() {
      const p = progress.profile || {};
      const ex = examInfo();
      const pd = practiceDone(), pt = practiceTotal();
      const total = pd + ex.best, totalMax = pt + ex.total;
      const passed = ex.best >= ex.pass;
      const allClear = pd === pt && passed;

      card.innerHTML = '';
      const head = el('div', 'sc-head');
      head.innerHTML = '<div class="sc-title">🤖 AI สำหรับพลเมืองดิจิทัล</div><div class="sc-sub">ใบสรุปผลการทบทวนก่อนสอบกลางภาค · 21906-2018</div>';
      card.appendChild(head);

      const who = el('div', 'sc-who');
      const nm = el('div', 'sc-name'); nm.textContent = p.name || '(ยังไม่ได้กรอกชื่อ)';
      if (!p.name) nm.classList.add('missing');
      const meta = el('div', 'sc-meta');
      meta.textContent = 'ชั้น ' + (p.room || '—') + ' · เลขที่ ' + (p.no || '—');
      who.append(nm, meta);
      card.appendChild(who);

      const big = el('div', 'sc-big');
      big.innerHTML = '<div class="sc-total">' + total + '<small>/' + totalMax + '</small></div>' +
        '<div class="sc-pct">คะแนนรวม ' + Math.round(total / totalMax * 100) + '%</div>';
      card.appendChild(big);

      const list = el('div', 'sc-list');
      practiceStages().forEach(function (s) {
        list.appendChild(row(s.short, stageCount(s) + '/' + s.activities.length + (stageDone(s) ? ' ✔' : ''), stageDone(s) ? 'ok' : ''));
      });
      list.appendChild(row('แบบทดสอบรวม (คะแนนสูงสุด)', ex.tries ? ex.best + '/' + ex.total + (passed ? ' ✔ ผ่าน' : ' ✘ ยังไม่ผ่าน') : 'ยังไม่ได้ทำ', passed ? 'ok' : 'bad'));
      list.appendChild(row('จำนวนครั้งที่ทำแบบทดสอบ', ex.tries + ' ครั้ง'));
      card.appendChild(list);

      const status = el('div', 'sc-status ' + (allClear ? 'ok' : 'pending'));
      status.textContent = allClear ? '🏅 ผ่านครบทุกด่าน ได้รับตราพลเมืองดิจิทัล' : 'ยังทำไม่ครบ: ทำทุกกิจกรรมให้ครบและสอบผ่าน ' + ex.pass + '/' + ex.total;
      card.appendChild(status);

      const foot = el('div', 'sc-foot');
      foot.textContent = 'แคปเมื่อ ' + fmtDate(Date.now()) + (ex.at ? ' · สอบได้คะแนนสูงสุดเมื่อ ' + fmtDate(ex.at) : '');
      card.appendChild(foot);
    }
    drawCard();
  }

  function updateStageBar() {
    const bar = document.getElementById('stagebar');
    if (!bar || current === 'home') return;
    const s = STAGES.find(function (x) { return x.id === current; });
    if (!s) return;
    const pct = Math.round(stageCount(s) / s.activities.length * 100);
    bar.querySelector('.stagebar-text').textContent = 'ทำแล้ว ' + stageCount(s) + ' จาก ' + s.activities.length + ' กิจกรรม';
    bar.querySelector('.progress > div').style.width = pct + '%';
    const next = bar.parentNode.querySelector('.next');
    if (next) next.style.display = stageDone(s) ? '' : 'none';
  }

  function renderHome() {
    main.innerHTML = '';
    const pct = Math.round(allDone() / allTotal() * 100);
    const intro = el('section', 'card');
    intro.innerHTML = '<h2>ภารกิจ: เป็นพลเมืองดิจิทัลที่รู้จัก AI</h2>' +
      '<p class="goal">ทำทีละด่านตามลำดับ ตอบให้ถูกทุกกิจกรรมเพื่อปลดด่านถัดไป ' +
      'แล้วทำแบบทดสอบรวม 10 ข้อ (ผ่าน 8 ข้อ) เพื่อรับตรา</p>' +
      '<div class="progress"><div style="width:' + pct + '%"></div></div>' +
      '<div class="stagebar">ความคืบหน้ารวม ' + allDone() + ' จาก ' + allTotal() + ' กิจกรรม</div>';
    main.appendChild(intro);
    if (allDone() === allTotal()) {
      const badge = el('div', 'badge'); badge.textContent = '🏅 ได้รับตราพลเมืองดิจิทัล ผ่านการทบทวนครบทุกด่าน';
      main.appendChild(badge);
    }
    const grid = el('div', 'home-grid');
    STAGES.forEach(function (s) {
      const t = el('button', 'tile' + (stageDone(s) ? ' complete' : ''));
      t.innerHTML = '<b>' + s.title + '</b><div class="status">' + s.week + '</div>' +
        '<div class="status">' + (stageDone(s) ? '✔ ผ่านแล้ว' : 'ทำแล้ว ' + stageCount(s) + '/' + s.activities.length) + '</div>';
      t.onclick = function () { go(s.id); };
      grid.appendChild(t);
    });
    main.appendChild(grid);
    const toScore = el('button', 'next'); toScore.textContent = '📋 ดูใบสรุปคะแนน (แคปส่งใน Google Classroom)';
    toScore.onclick = function () { go('score'); };
    main.appendChild(toScore);
    const reset = el('button', 'reset'); reset.textContent = 'เริ่มความคืบหน้าใหม่ (ลบของเดิมในเครื่อง)';
    reset.onclick = function () {
      if (confirm('ลบความคืบหน้าทั้งหมดในเครื่องนี้ใช่หรือไม่?')) { progress = { profile: progress.profile }; save(); renderNav(); renderHome(); }
    };
    main.appendChild(reset);
  }

  function renderStage(s) {
    main.innerHTML = '';
    const head = el('section', 'card');
    head.innerHTML = '<div class="week">' + s.week + '</div><h2>' + s.title + '</h2><p class="goal">' + s.goal + '</p>';
    const key = el('section', 'key');
    key.innerHTML = '<h3>★ เรื่องสำคัญ ควรจำให้ได้</h3><ul>' + s.key.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
    main.append(head, key);

    const bar = el('section', 'card'); bar.id = 'stagebar';
    bar.innerHTML = '<div class="progress"><div></div></div><div class="stagebar stagebar-text"></div>';
    const nextBtn = el('button', 'next'); nextBtn.textContent = 'ไปด่านถัดไป →';
    nextBtn.onclick = function () {
      const i = STAGES.findIndex(function (x) { return x.id === s.id; });
      go(i + 1 < STAGES.length ? STAGES[i + 1].id : 'home');
    };
    nextBtn.style.display = 'none';
    bar.appendChild(nextBtn);
    main.appendChild(bar);

    s.activities.forEach(function (a, i) {
      const k = s.id + '-' + i;
      let node;
      if (a.type === 'sort') node = renderSort(a, k);
      else if (a.type === 'mcq') node = renderMcq(a, k);
      else if (a.type === 'order') node = renderOrder(a, k);
      else node = renderExam(a, k);
      if (isDone(k)) node.classList.add('done');
      main.appendChild(node);
    });
    updateStageBar();
  }

  let current = 'home';
  function go(id) {
    current = id;
    if (location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
    window.scrollTo(0, 0);
    renderNav();
    if (id === 'home') renderHome();
    else if (id === 'score') renderScore();
    else renderStage(STAGES.find(function (s) { return s.id === id; }));
  }
  function validId(id) { return id === 'home' || id === 'score' || STAGES.some(function (s) { return s.id === id; }); }

  window.addEventListener('hashchange', function () {
    const id = location.hash.replace('#', '') || 'home';
    if (id === current) return;
    if (validId(id)) go(id);
  });

  const start = location.hash.replace('#', '');
  current = start && validId(start) ? start : 'home';
  go(current);
})();
