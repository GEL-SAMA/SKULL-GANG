// ** -----------------------------------------
let dark = document.getElementById("dark");
let light = document.getElementById("light");
let arEn = document.getElementById("ar-en");
let sTitle = document.getElementById("s-title");
let checkLang = document.getElementById("check-lang");
let glass = document.getElementById("glass");
let glass2 = document.getElementById("glass2");
let glass3 = document.getElementById("glass3");
// TODO2--------------------------
let headerTitle = document.getElementById("header-title");
let headerText = document.getElementById("header-text");
// TODO3 card--------------------------
let img = document.getElementById("image");
let sName = document.getElementById("s-name");
let sText = document.getElementById("s-text");
let sNames = document.getElementById("s-names");
// TODO3 btns--------------------------
let btnChizo = document.getElementById("chizo");
let btnKing = document.getElementById("king");
let btn1 = document.getElementById("1");
let btn2 = document.getElementById("2");
let btn3 = document.getElementById("3");
let btn4 = document.getElementById("4");
let btn5 = document.getElementById("5");
let btn6 = document.getElementById("6");
let btn7 = document.getElementById("7");
let btn8 = document.getElementById("8");
let btn9 = document.getElementById("9");
let btn10 = document.getElementById("10");
let btn11 = document.getElementById("11");
// ** -----------------------------------------
let fText = document.getElementById("footer-text");

checkLang.addEventListener("change", () => {
  if (checkLang.checked) {
    LangAr();
  } else {
    LangEn();
  }
});

// ** onClick dark or light  -----------------------------------
dark.onclick = () => {
  glass.style.backgroundColor = "#222222c9";
  glass2.style.backgroundColor = "#222222c9";
  glass3.style.backgroundColor = "#222222c9";
};
light.onclick = () => {
  glass.style.backgroundColor = "#80808056";
  glass2.style.backgroundColor = "#80808056";
  glass3.style.backgroundColor = "#80808056";
};

function LangEn() {
  document.body.style.fontFamily = "eng";
  // ** NAV BAR ---------------------------------
  arEn.textContent = "arabic";
  sTitle.textContent = "Emper Skulls";
  dark.textContent = "dark";
  light.textContent = "light";
  // ** HEADER ---------------------------------
  headerTitle.textContent = "website emper skulls";
  headerText.textContent = "website";
  // ** btns ---------------------------------
  btnChizo.textContent = "Mr, Schizophrenias"
  btnKing.textContent = "king skulls"
  btn1.textContent = "skull fire";
  btn2.textContent = "skull general";
  btn3.textContent = "skull capitan";
  btn4.textContent = "skull evil";
  btn5.textContent = "skull boom";
  btn6.textContent = "skull dragen";
  btn7.textContent = "skull betcoin";
  btn8.textContent = "skull gost";
  btn9.textContent = "skull samoray";
  btn10.textContent = "skull boot";
  btn11.textContent = "skull programer";
  // ** footer ---------------------------------
  fText.innerHTML = `
  masder: developer => programer skull
  <small>&copy;2025</small>
  `;
}
function LangAr() {
  document.body.style.fontFamily = "ara";
  // **---------------------------------
  arEn.textContent = "عربي";
  sTitle.textContent = "عصابة الجماجم";
  dark.textContent = "الظلام";
  light.textContent = "الضوء";
  // **---------------------------------
  headerTitle.textContent = "موقع الجماجم الالكتروني";
  headerText.textContent =
    "هاذا موقع من برمجة 'الجمجمة البرمجية' بي اوامر من السيد'شيزوفرينياس هنا يسمح لك 'الملك جماجم بي اطلاع على وضائف الجماجم و مهماتهم ومن هم نخبة بيننا";
  // ** btns ---------------------------------
  btnChizo.textContent = "السيد شيزوفرينياس"
  btnKing.textContent = "ملك الجماجم"
  btn1.textContent = "جمجمة النار";
  btn2.textContent = "جمجمة الجنرال";
  btn3.textContent = "جمجمة الكابيتان";
  btn4.textContent = "جمجمة الشيطان";
  btn5.textContent = "جمجمة الملغمة";
  btn6.textContent = "جمجمة التنين";
  btn7.textContent = "جمجمة التداول";
  btn8.textContent = "جمجمة الشبح";
  btn9.textContent = "جمجمة الساموراي";
  btn10.textContent = "جمجمة البوت";
  btn11.textContent = "جمجمة البرمجية";

  // ** footer ---------------------------------
  fText.innerHTML = `
                المصدر مشفر ويمكن وصول اليه: المطور => جمجمة برمجية
                <small>&copy;2025</small>
    `;
}

btnChizo.onclick = () => {
  img.src = "imgs/img/.jpg";
  if (checkLang.checked) {
    sName.textContent = "السيد شيزوفرينياس";
    sText.textContent = `
    
    `;
    sNames.textContent = "العقل المدبر, المراوغ, استاذ كلمات, المخطط, المصمم, المستقل, الزعيم, السيد مطلق للامبراطوريات اجمعين";
  } else {
    sName.textContent = "Mr, Schizophrenias";
    sText.textContent = `
    
    `;
    sNames.textContent = "en";
  }
};
btnKing.onclick = () => {
  img.src = "imgs/img/king.jpg";
  if (checkLang.checked) {
    sName.textContent = "ملك الجماجم";
    sText.textContent = `
      ملك الجماجم هوا اقوى من جميع الجماجم المبعثرة,
      هوا من يتحكم في عصابة و يدير اوامرها,
      وجود هاذا شخص في مجموعتك يعني هلاك لي حساباتك اجمعين,
      فهاذا شخص لا يامن الا بي اختراق
    `;
    sNames.textContent = "المخترق ,قيادي, مدبر, مفكر, الاصعب, اقوى, غامض, بارد";
  } else {
    sName.textContent = "king skulls";
    sText.textContent = "2";
    sNames.textContent = "2";
  }
};
btn1.onclick = () => {
  img.src = "imgs/img/1.jpg";
  if (checkLang.checked) {
    sName.textContent = "جمجمة النار";
    sText.textContent = "يعد من بين جنرالات سبعة";
    sNames.textContent = "المهاجم , المدافع, المسلح, المحرق";
  } else {
    sName.textContent = "fire skull";
    sText.textContent = "يعد من بين جنرالات سبعة";
    sNames.textContent = "المهاجم , المدافع, المسلح, المحرق";
  }
};
btn2.onclick = () => {
  img.src = "imgs/img/2.jpg";
  if (checkLang.checked) {
    sName.textContent = "جمجمة الجنرال";
    sText.textContent = "2";
    sNames.textContent = "2";
  } else {
    sName.textContent = "general skull";
    sText.textContent = "2";
    sNames.textContent = "2";
  }
};
btn3.onclick = () => {
  img.src = "imgs/img/3.jpg";
  if (checkLang.checked) {
    sName.textContent = "جمجمة الكابيتان";
    sText.textContent = "2";
    sNames.textContent = "2";
  } else {
    sName.textContent = "capitan skull";
    sText.textContent = "2";
    sNames.textContent = "2";
  }
};
btn4.onclick = () => {
  img.src = "imgs/img/4.jpg";
  if (checkLang.checked) {
    sName.textContent = "جمجمة الشيطان";
    sText.textContent = "2";
    sNames.textContent = "2";
  } else {
    sName.textContent = "evil skull";
    sText.textContent = "2";
    sNames.textContent = "2";
  }
};
btn5.onclick = () => {
  img.src = "imgs/img/5.jpg";
  if (checkLang.checked) {
    sName.textContent = "جمجمة الملغمة";
    sText.textContent = "2";
    sNames.textContent = "2";
  } else {
    sName.textContent = "boom skull";
    sText.textContent = "2";
    sNames.textContent = "2";
  }
};
btn6.onclick = () => {
  img.src = "imgs/img/6.jpg";
  if (checkLang.checked) {
    sName.textContent = "جمجمة التنين";
    sText.textContent = "2";
    sNames.textContent = "2";
  } else {
    sName.textContent = "dragen skull";
    sText.textContent = "2";
    sNames.textContent = "2";
  }
};
btn7.onclick = () => {
  img.src = "imgs/img/7.jpg";
  if (checkLang.checked) {
    sName.textContent = "جمجمة التداول";
    sText.textContent = "2";
    sNames.textContent = "2";
  } else {
    sName.textContent = "betcoin skull";
    sText.textContent = "2";
    sNames.textContent = "2";
  }
};
btn8.onclick = () => {
  img.src = "imgs/img/8.jpg";
  if (checkLang.checked) {
    sName.textContent = "جمجمة الشبح";
    sText.textContent = "2";
    sNames.textContent = "2";
  } else {
    sName.textContent = "gost skull";
    sText.textContent = "2";
    sNames.textContent = "2";
  }
};
btn9.onclick = () => {
  img.src = "imgs/img/9.jpg";
  if (checkLang.checked) {
    sName.textContent = "جمجمة الساموراي";
    sText.textContent = "2";
    sNames.textContent = "2";
  } else {
    sName.textContent = "samoray skull";
    sText.textContent = "2";
    sNames.textContent = "2";
  }
};
btn10.onclick = () => {
  img.src = "imgs/img/10.jpg";
  if (checkLang.checked) {
    sName.textContent = "جمجمة البوت";
    sText.textContent = "2";
    sNames.textContent = "2";
  } else {
    sName.textContent = "boot skull";
    sText.textContent = "2";
    sNames.textContent = "2";
  }
};
btn11.onclick = () => {
  img.src = "imgs/img/11.jpg";
  if (checkLang.checked) {
    sName.textContent = "جمجمة البرمجية";
    sText.textContent = "2";
    sNames.textContent = "2";
  } else {
    sName.textContent = "progmaer skull";
    sText.textContent = "2";
    sNames.textContent = "2";
  }
};

// ** ================================================================================

(function () {
  const STATUS_URL =
    "https://raw.githubusercontent.com/devispeed/this1is1end/refs/heads/main/status.json";
  const overlay = document.getElementById("maintenance-overlay");
  const msgEl = document.getElementById("maintenance-message");
  const btn = document.getElementById("try-again");

  let lastWasMaintenance = false;

  async function fetchStatus() {
    try {
      const res = await fetch(STATUS_URL + "?ts=" + Date.now(), {
        cache: "no-store",
      });
      if (!res.ok) throw new Error("status fetch failed " + res.status);
      const data = await res.json();

      if (data.maintenance) {
        msgEl.textContent =
          data.message || "نقوم حالياً بأعمال صيانة. يرجى المحاولة لاحقاً.";
        overlay.style.display = "block";
        lastWasMaintenance = true;
      } else {
        overlay.style.display = "none";
        if (lastWasMaintenance && data.reloadOnResume) {
          // “إعادة تشغيل” واجهة المستخدم = إعادة تحميل الصفحة
          location.reload();
        }
        lastWasMaintenance = false;
      }
    } catch (e) {
      // لو فشل الجلب، لا تُغلق الموقع تلقائياً حتى لا توقفه بسبب عطل مؤقت
      console.warn("Failed to read status.json", e);
    }
  }

  // زر "تحديث الصفحة"
  btn.addEventListener("click", () => location.reload());

  // فحص عند التحميل، ثم كل 60 ثانية
  fetchStatus();
  setInterval(fetchStatus, 60 * 1000);

  // عندما يعود المستخدم للنافذة، افحص فورًا
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) fetchStatus();
  });
})();

// ** ================================================================================
