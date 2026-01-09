const quizData = {
    history: [
        { q: "บิดาแห่งปัญญาประดิษฐ์ (AI) คือใคร?", a: ["Alan Turing", "Elon Musk", "Steve Jobs", "Bill Gates"], correct: 0 },
        { q: "การทดสอบ Turing Test มีวัตถุประสงค์เพื่ออะไร?", a: ["วัดความเร็วคอมพิวเตอร์", "วัดความสามารถในการคิดเหมือนมนุษย์", "วัดความจุข้อมูล", "วัดการใช้พลังงาน"], correct: 1 },
        { q: "คำว่า 'Artificial Intelligence' ถูกบัญญัติขึ้นครั้งแรกในปีใด?", a: ["1950", "1956", "1980", "2000"], correct: 1 },
        { q: "โปรแกรม AI ใดที่เอาชนะแชมป์โลกหมากรุกในปี 1997?", a: ["DeepMind", "AlphaGo", "Deep Blue", "Watson"], correct: 2 },
        { q: "AI ยุคแรกเน้นการแก้ปัญหาแบบใด?", a: ["Neural Networks", "Logic & Rules (กฎตรรกะ)", "Deep Learning", "Generative AI"], correct: 1 },
        { q: "Generative AI เริ่มมีบทบาทสำคัญในช่วงปีใด?", a: ["1990s", "2000s", "2010s", "2020s"], correct: 3 },
        { q: "ELIZA คือชื่อของอะไรในประวัติศาสตร์ AI?", a: ["หุ่นยนต์ตัวแรก", "Chatbot ยุคแรก", "รถยนต์ไร้คนขับ", "เกม AI"], correct: 1 },
        { q: "AlphaGo มีชื่อเสียงจากกีฬาประเภทใด?", a: ["หมากรุก", "โกะ (Go)", "โป๊กเกอร์", "บาสเกตบอล"], correct: 1 },
        { q: "Paper 'Attention Is All You Need' นำเสนอสถาปัตยกรรมใด?", a: ["RNN", "Transformer", "CNN", "LSTM"], correct: 1 },
        { q: "ChatGPT เปิดตัวครั้งแรกในปีใด?", a: ["2020", "2021", "2022", "2023"], correct: 2 }
    ],
    teaching: [
        { q: "AI สามารถช่วยครูเขียนแผนการสอนได้อย่างไร?", a: ["พิมพ์เอกสารให้", "ช่วยร่างโครงสร้างและกิจกรรม", "สอนแทนครูทั้งหมด", "ซื้ออุปกรณ์การเรียน"], correct: 1 },
        { q: "Personalized Learning หมายถึงอะไร?", a: ["การเรียนแบบกลุ่มใหญ่", "การเรียนที่ปรับตามผู้เรียนรายบุคคล", "การเรียนออนไลน์เท่านั้น", "การเรียนในห้องสมุด"], correct: 1 },
        { q: "เครื่องมือใดเหมาะสำหรับช่วยตรวจข้อสอบอัตโนมัติ?", a: ["Canva", "ChatGPT / AI Grading Tools", "YouTube", "Facebook"], correct: 1 },
        { q: "AI Tutor มีข้อดีอย่างไร?", a: ["ตอบคำถามได้ 24 ชม.", "ดุได้เหมือนครู", "ราคาแพงมาก", "ทดแทนเพื่อนร่วมชั้น"], correct: 0 },
        { q: "การใช้ AI ในห้องเรียนควรระวังเรื่องใด?", a: ["ความถูกต้องของข้อมูล", "ความเร็วอินเทอร์เน็ต", "ยี่ห้อคอมพิวเตอร์", "ขนาดตัวอักษร"], correct: 0 },
        { q: "Prompt Engineering มีประโยชน์อย่างไรสำหรับครู?", a: ["ซ่อมคอมพิวเตอร์", "สั่งงาน AI ให้ได้ผลลัพธ์ที่ต้องการ", "สร้างหุ่นยนต์", "เขียนโปรแกรม Python"], correct: 1 },
        { q: "AI ช่วยลดภาระงาน Admin ของครูได้อย่างไร?", a: ["ทำงานบ้านให้", "ช่วยสรุปรายงานและจัดตาราง", "สอนนักเรียนเต้น", "ขับรถรับส่ง"], correct: 1 },
        { q: "Gamification ในการสอนคืออะไร?", a: ["การห้ามเล่นเกม", "การนำกลไกเกมมาใช้ในการเรียนรู้", "การแข่งกีฬา", "การซื้อเกมแจก"], correct: 1 },
        { q: "Adaptive Learning Platform ทำหน้าที่อะไร?", a: ["ปรับเนื้อหาตามระดับความรู้ผู้เรียน", "เปิดวิดีโอวนซ้ำ", "บันทึกเสียงครู", "แปลภาษาเท่านั้น"], correct: 0 },
        { q: "ข้อใดไม่ใช่ประโยชน์ของ AI ในการศึกษา?", a: ["ลดงานซ้ำซ้อน", "เพิ่มการเข้าถึงความรู้", "ลดความคิดสร้างสรรค์ของมนุษย์", "ช่วยวิเคราะห์ข้อมูลผู้เรียน"], correct: 2 }
    ],
    media: [
        { q: "เครื่องมือใดเน้นการสร้างภาพสวยงามด้วย AI?", a: ["ChatGPT", "Midjourney", "Excel", "Word"], correct: 1 },
        { q: "การทำ Infographic ด้วย AI ช่วยประหยัดเวลาในเรื่องใด?", a: ["การหาข้อมูลและการจัดวาง", "การเดินไปโรงพิมพ์", "การซื้อกระดาษ", "การคุยกับเพื่อน"], correct: 0 },
        { q: "Canva มีฟีเจอร์ AI ชื่อว่าอะไร?", a: ["Magic Studio", "Genius Bar", "Auto Paint", "Super Draw"], correct: 0 },
        { q: "Generative Fill ใน Photoshop ใช้ทำอะไร?", a: ["ลบพื้นหลัง", "เติมส่วนที่ขาดด้วย AI", "ปรับสีภาพ", "ย่อขนาดไฟล์"], correct: 1 },
        { q: "ข้อดีของการใช้ AI สร้างสื่อการสอนคือ?", a: ["ได้งานที่ไม่ซ้ำใครและรวดเร็ว", "ราคาแพง", "ต้องใช้คอมแรงๆ เท่านั้น", "ไม่มีข้อดี"], correct: 0 },
        { q: "Text-to-Image หมายถึงอะไร?", a: ["แปลงภาพเป็นข้อความ", "พิมพ์ข้อความเพื่อสร้างภาพ", "อ่านข้อความจากภาพ", "สแกนภาพ"], correct: 1 },
        { q: "DALL-E เป็นผลงานของบริษัทใด?", a: ["Google", "Meta", "OpenAI", "Adobe"], correct: 2 },
        { q: "หากต้องการภาพการ์ตูนสำหรับสื่อการสอน ควรใช้ Prompt แบบใด?", a: ["Realistic photo", "Cartoon style / Vector illustration", "Black and white", "Abstract code"], correct: 1 },
        { q: "ข้อควรระวังเรื่องลิขสิทธิ์ภาพ AI คือ?", a: ["ไม่มีลิขสิทธิ์เลย", "กฎหมายยังไม่ชัดเจนในบางประเทศ", "เป็นของ AI", "ห้ามใช้เชิงพาณิชย์เลย"], correct: 1 },
        { q: "AI Video Generator สามารถทำอะไรได้?", a: ["สร้างวิดีโอจากข้อความ", "ถ่ายวิดีโอให้เรา", "ตัดต่อหนังโรง", "ซ่อมกล้อง"], correct: 0 }
    ],
    genai: [
        { q: "Generative AI แตกต่างจาก AI ทั่วไปอย่างไร?", a: ["วิเคราะห์ข้อมูลได้ดีกว่า", "สามารถสร้างเนื้อหาใหม่ได้", "ทำงานเร็วกว่า", "ใช้ไฟน้อยกว่า"], correct: 1 },
        { q: "LLM ย่อมาจากอะไร?", a: ["Large Language Model", "Long Learning Machine", "Little Logic Mode", "Live Learning Map"], correct: 0 },
        { q: "Hallucination ใน AI หมายถึงอะไร?", a: ["AI ฝัน", "AI ตอบข้อมูลมั่วหรือไม่จริง", "AI ติดไวรัส", "AI พัง"], correct: 1 },
        { q: "Token ใน LLM เปรียบได้กับอะไร?", a: ["เหรียญกษาปณ์", "หน่วยของคำหรือตัวอักษร", "รหัสผ่าน", "ชื่อผู้ใช้"], correct: 1 },
        { q: "Fine-tuning คืออะไร?", a: ["การซ่อมคอม", "การปรับแต่งโมเดลด้วยข้อมูลเฉพาะ", "การปิดเครื่อง", "การเพิ่มแรม"], correct: 1 },
        { q: "Prompt คืออะไร?", a: ["คำสั่งที่ป้อนให้ AI", "คำตอบจาก AI", "โปรแกรมป้องกันไวรัส", "หน้าจอคอมพิวเตอร์"], correct: 0 },
        { q: "GPT ย่อมาจากอะไร?", a: ["Generative Pre-trained Transformer", "General Public Tools", "Google Processing Tech", "Game Play Time"], correct: 0 },
        { q: "ข้อจำกัดของ ChatGPT คือ?", a: ["คิดเลขไม่ได้เลย", "ข้อมูลอาจไม่อัปเดตทันที", "พิมพ์ไทยไม่ได้", "ใช้งานยาก"], correct: 1 },
        { q: "Sentiment Analysis คือการทำงานแบบใด?", a: ["วิเคราะห์อารมณ์ความรู้สึก", "วิเคราะห์หุ้น", "วิเคราะห์อากาศ", "วิเคราะห์ภาพ"], correct: 0 },
        { q: "Future of AI น่าจะเป็นไปในทิศทางใด?", a: ["ทำงานแทนมนุษย์ทุกอย่าง", "ทำงานร่วมกับมนุษย์ (Co-pilot)", "ยึดครองโลก", "หายไป"], correct: 1 }
    ]
};

let currentCategory = '';
let currentQuestionIndex = 0;
let score = 0;

function startQuiz(category) {
    currentCategory = category;
    currentQuestionIndex = 0;
    score = 0;

    document.getElementById('result-area').classList.add('hide');
    document.querySelector('.category-selector').style.display = 'none';
    document.getElementById('quiz-area').style.display = 'block';

    showQuestion();
}

function showQuestion() {
    const questionData = quizData[currentCategory][currentQuestionIndex];
    document.getElementById('current-q').innerText = currentQuestionIndex + 1;
    document.getElementById('question-text').innerText = questionData.q;

    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';

    questionData.a.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = option;
        btn.onclick = () => checkAnswer(index, btn);
        optionsContainer.appendChild(btn);
    });
}

function checkAnswer(selectedIndex, btnElement) {
    const correctIndex = quizData[currentCategory][currentQuestionIndex].correct;
    const options = document.querySelectorAll('.option-btn');

    options.forEach(opt => opt.onclick = null); // Disable clicks

    if (selectedIndex === correctIndex) {
        btnElement.classList.add('correct');
        score++;
    } else {
        btnElement.classList.add('wrong');
        options[correctIndex].classList.add('correct'); // Show correct answer
    }

    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < 10) {
            showQuestion();
        } else {
            showResult();
        }
    }, 1500);
}

function showResult() {
    document.getElementById('quiz-area').style.display = 'none';
    document.getElementById('result-area').classList.remove('hide');
    document.getElementById('score').innerText = score;
    document.querySelector('.category-selector').style.display = 'flex';
}
