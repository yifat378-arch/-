const truthQuestions = [
    "מי החבר הכי טוב שלך?",
    "מה הפחד הכי גדול שלך?",
    "מה הדבר הכי מביך שקרה לך בבית ספר?",
    "אם היית יכול להיות רואה ואינו נראה, מה היית עושה?",
    "מה השקר הכי גדול שסיפרת להורים שלך?",
    "מה החלום הכי מוזר שהיה לך?",
    "אם היית יכול להחליף חיים עם מישהו ליום אחד, במי היית בוחר?",
    "מה הדבר שאתה הכי מתחרט עליו?",
    "מה המאכל הכי מוזר שאכלת אי פעם?",
    "מה הדבר הכי יקר ששברת ולא סיפרת לאף אחד?",
    "אם היית חיה, איזו חיה היית?",
    "מה הכישרון הכי מיותר שלך?",
    "מתי בפעם האחרונה בכית ולמה?",
    "איזה עזרים עוזרים לך ביום יום?",
    "מה הדבר שהכי היית רוצה שאנשים ידעו על לקות ראייה?",
    "מה הכי מגניב בכך שאתה משתמש בעזרים מיוחדים?",
    "מה העזרים שעוזרים לך ביום יום ?",
    "איזה טיפ היית נותן לתלמידים שרוצים לעזור לך?",
    "מה הכי מעצבן אותך כשמישהו אומר או עושה לגבי לקות הראייה שלך?",
    "מה הדבר הכי מצחיק שקרה לך בגלל שלא ראית משהו טוב?",
    "מה הדבר הכי מפתיע שאנשים לא יודעים על איך ש",
];

const dares = [
    "קפוץ על רגל אחת 5 פעמים.",
    "עשה פרצוף מצחיק וצלם סלפי.",
    "תשיר שיר בקול רםת.",
    "תעשה חיקוי של מורה או חבר.",
    "תעשה 10 שכיבות סמיכה.",
    "תדבר במבטא מצחיק עד התור הבא שלך.",
    "תרקוד ריקוד מצחיק בלי מוזיקה.",
    "תספר בדיחה, אם אף אחד לא צוחק - תעשה עוד חובה.",
    "תלך אחורה סביב החדר.",
    "תעשה קולות של חיה שמישהו אחר בוחר.",
    "תעשה הצגה של איך אתה מתעורר בבוקר.",
    "ספר סיפור מצחיק על פדיחה שהייתה לך בגלל הלקות ראייה.",
    "זהה חפץ שהמורה התומכת נותנת לך לחוש עם חוש המישוש בלבד.",
    "תעשה חיקוי של המורה התומכת שלך.",
    "לנסות לשמור על פרצוף רציני בזמן ששאר המשתתפים מנסים להצחיק אותך.",
    "לחזור אחרי כל מה שהשחקן השני אומר למשך תור אחד.",
    "לצחוק את הצחוק הכי מרושע שאתה יכול.",
    "להתנהג כמו כלב או חתול הבית למשך תור שלם.",
    "לרקוד למשך דקה את הריקוד הכי מטופש שעולה לך לראש.",
    "להגיד את הא-ב מהסוף להתחלה תוך 30 שניות.",
    "לעמוד למשך שני תורות על רגל אחת.",
    "לספר לנו על הרגל הכי מעצבן של אחיך או אחותך.",
    "נסה להקליד משפט שלם בהקלדה עיוורת."
];

const truthBtn = document.getElementById('truth-btn');
const dareBtn = document.getElementById('dare-btn');
const resultCard = document.getElementById('result-card');
const resultType = document.getElementById('result-type');
const resultText = document.getElementById('result-text');

function showResult(type, text) {
    // Hide current result if visible
    resultCard.classList.add('hidden');

    setTimeout(() => {
        // Update content
        resultType.textContent = type;
        resultText.textContent = text;

        // Style based on type
        if (type === 'אמת') {
            resultType.style.color = '#667eea';
        } else {
            resultType.style.color = '#ff0844';
        }

        // Show new result
        resultCard.classList.remove('hidden');
        resultCard.classList.add('pop-in');

        // Remove animation class after it plays so it can be replayed
        setTimeout(() => {
            resultCard.classList.remove('pop-in');
        }, 500);
    }, 300);
}

let availableTruths = [...truthQuestions];
let availableDares = [...dares];

function getUniqueRandomItem(type) {
    let available;

    if (type === 'truth') {
        if (availableTruths.length === 0) {
            availableTruths = [...truthQuestions];
        }
        available = availableTruths;
    } else {
        if (availableDares.length === 0) {
            availableDares = [...dares];
        }
        available = availableDares;
    }

    const randomIndex = Math.floor(Math.random() * available.length);
    const item = available[randomIndex];
    available.splice(randomIndex, 1);
    return item;
}

truthBtn.addEventListener('click', () => {
    const question = getUniqueRandomItem('truth');
    showResult('אמת', question);
});

dareBtn.addEventListener('click', () => {
    const dare = getUniqueRandomItem('dare');
    showResult('חובה', dare);
});
