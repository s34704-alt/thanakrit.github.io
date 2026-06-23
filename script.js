document.addEventListener('DOMContentLoaded', () => {
    // === 1. เอฟเฟกต์พิมพ์ข้อความอัตโนมัติ (Typewriter Effect) ===
    const words = ["นักเรียนสายพัฒนาโปรแกรม", "ผู้ชื่นชอบการเขียนโค้ด", "กำลังเรียนรู้การทำเว็บ"];
    let i = 0;
    let timer;

    function typingEffect() {
        let word = words[i].split("");
        var loopTyping = function() {
            if (word.length > 0) {
                document.getElementById('typing-text').innerHTML += word.shift();
            } else {
                setTimeout(deletingEffect, 2000); // พิมพ์เสร็จแล้วค้างไว้ 2 วินาที
                return false;
            }
            timer = setTimeout(loopTyping, 100); // ความเร็วในการพิมพ์ (มิลลิวินาที)
        };
        loopTyping();
    }

    function deletingEffect() {
        let word = words[i].split("");
        var loopDeleting = function() {
            if (word.length > 0) {
                word.pop();
                document.getElementById('typing-text').innerHTML = word.join("");
            } else {
                if (words.length > (i + 1)) {
                    i++;
                } else {
                    i = 0;
                }
                setTimeout(typingEffect, 500); // ลบเสร็จแล้วเว้น 0.5 วินาทีก่อนพิมพ์คำใหม่
                return false;
            }
            timer = setTimeout(loopDeleting, 50); // ความเร็วในการลบ
        };
        loopDeleting();
    }

    // เริ่มทำงานเอฟเฟกต์พิมพ์ข้อความ
    if(document.getElementById('typing-text')) {
        typingEffect();
    }

    // === 2. ระบบสลับโหมดมืด/สว่าง (Dark/Light Mode) ===
    const themeToggleBtn = document.getElementById('theme-toggle');
    
    // ตรวจสอบค่าเก่าที่ผู้ใช้เคยเลือกไว้ (ถ้ามี)
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        document.body.classList.add(currentTheme);
        if (currentTheme === 'dark-mode') {
            themeToggleBtn.textContent = '☀️ โหมดสว่าง';
        }
    }

    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        
        let theme = 'light-mode';
        if (document.body.classList.contains('dark-mode')) {
            theme = 'dark-mode';
            themeToggleBtn.textContent = '☀️ โหมดสว่าง';
        } else {
            themeToggleBtn.textContent = '🌙 โหมดมืด';
        }
        
        // บันทึกค่าลงใน Browser ของผู้เข้าชม
        localStorage.setItem('theme', theme);
    });
});
