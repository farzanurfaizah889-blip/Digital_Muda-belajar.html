/* =========================================================
   DIGITAL MUDA
   BELAJAR SYSTEM
========================================================= */


/* =========================================================
   DATA KELAS
========================================================= */

const classes = [

    {
        id: 1,
        subject: "BIOLOGI XI",
        title: "Biologi XI",
        teacher: "Ibu Siti",
        students: 32,
        progress: 80,
        emoji: "🧬",
        color: "blue",
        code: "BIO-XI-2026"
    },

    {
        id: 2,
        subject: "MATEMATIKA XI",
        title: "Matematika XI",
        teacher: "Pak Andi",
        students: 28,
        progress: 70,
        emoji: "📐",
        color: "purple",
        code: "MTK-XI-2026"
    },

    {
        id: 3,
        subject: "INFORMATIKA XI",
        title: "Informatika XI",
        teacher: "Bu Rina",
        students: 30,
        progress: 90,
        emoji: "💻",
        color: "green",
        code: "IF-XI-2026"
    }

];


/* =========================================================
   DOM
========================================================= */

const menuItems =
    document.querySelectorAll(".menu-item");

const pages =
    document.querySelectorAll(".page");

const classGrid =
    document.getElementById("classGrid");

const allClassGrid =
    document.getElementById("allClassGrid");

const classSearch =
    document.getElementById("classSearch");

const sidebar =
    document.getElementById("sidebar");

const mobileMenu =
    document.getElementById("mobileMenu");


/* =========================================================
   RENDER CLASS
========================================================= */

function createClassCard(classData) {

    return `
        <div class="class-card">

            <div class="class-cover ${classData.color}">

                <span class="class-emoji">
                    ${classData.emoji}
                </span>

            </div>

            <div class="class-body">

                <span class="class-subject">
                    ${classData.subject}
                </span>

                <h3>
                    ${classData.title}
                </h3>

                <div class="class-teacher">
                    <i class="fa-solid fa-user-tie"></i>
                    ${classData.teacher}
                </div>

                <div class="class-meta">

                    <span>
                        ${classData.students} siswa
                    </span>

                    <strong>
                        ${classData.progress}%
                    </strong>

                </div>

                <div class="progress-bar">

                    <span
                        style="width:${classData.progress}%"
                    ></span>

                </div>

                <button
                    class="class-action"
                    onclick="openClass(${classData.id})"
                >
                    Masuk Kelas
                    <i class="fa-solid fa-arrow-right"></i>
                </button>

            </div>

        </div>
    `;
}


/* =========================================================
   RENDER ALL CLASSES
========================================================= */

function renderClasses(data = classes) {

    if (classGrid) {

        classGrid.innerHTML =
            data.slice(0, 3)
                .map(createClassCard)
                .join("");

    }

    if (allClassGrid) {

        allClassGrid.innerHTML =
            data.map(createClassCard).join("");

    }

}

renderClasses();


/* =========================================================
   NAVIGATION
========================================================= */

menuItems.forEach(item => {

    item.addEventListener("click", () => {

        const page =
            item.dataset.page;

        changePage(page);

        menuItems.forEach(menu => {
            menu.classList.remove("active");
        });

        item.classList.add("active");

        sidebar.classList.remove("open");

    });

});


document
    .querySelectorAll("[data-page]")
    .forEach(button => {

        button.addEventListener("click", () => {

            const page =
                button.dataset.page;

            if (!page) return;

            changePage(page);

            menuItems.forEach(menu => {

                menu.classList.toggle(
                    "active",
                    menu.dataset.page === page
                );

            });

        });

    });


function changePage(page) {

    pages.forEach(section => {

        section.classList.remove("active");

    });

    const target =
        document.getElementById(
            `${page}Page`
        );

    if (target) {

        target.classList.add("active");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

}


/* =========================================================
   MOBILE MENU
========================================================= */

if (mobileMenu) {

    mobileMenu.addEventListener(
        "click",
        () => {

            sidebar.classList.toggle("open");

        }
    );

}


/* =========================================================
   SEARCH CLASS
========================================================= */

if (classSearch) {

    classSearch.addEventListener(
        "input",
        event => {

            const keyword =
                event.target.value
                    .toLowerCase()
                    .trim();

            const filtered =
                classes.filter(item =>

                    item.title
                        .toLowerCase()
                        .includes(keyword)

                    ||

                    item.subject
                        .toLowerCase()
                        .includes(keyword)

                    ||

                    item.teacher
                        .toLowerCase()
                        .includes(keyword)

                );

            renderClasses(filtered);

        }
    );

}


/* =========================================================
   JOIN CLASS
========================================================= */

const joinModal =
    document.getElementById("joinModal");

const joinButtons = [

    document.getElementById(
        "joinClassButton"
    ),

    document.getElementById(
        "joinClassButton2"
    )

];

joinButtons.forEach(button => {

    if (!button) return;

    button.addEventListener(
        "click",
        () => {

            openModal(joinModal);

        }
    );

});


const confirmJoin =
    document.getElementById("confirmJoin");

if (confirmJoin) {

    confirmJoin.addEventListener(
        "click",
        () => {

            const input =
                document.getElementById(
                    "classCode"
                );

            const code =
                input.value
                    .trim()
                    .toUpperCase();

            if (!code) {

                showToast(
                    "Masukkan kode kelas terlebih dahulu."
                );

                return;

            }

            const found =
                classes.find(
                    item => item.code === code
                );

            if (found) {

                closeModal(joinModal);

                input.value = "";

                showToast(
                    `Berhasil bergabung ke ${found.title}!`
                );

            } else {

                showToast(
                    "Kode kelas tidak ditemukan."
                );

            }

        }
    );

}


/* =========================================================
   OPEN CLASS
========================================================= */

function openClass(id) {

    const selected =
        classes.find(
            item => item.id === id
        );

    if (!selected) return;

    showToast(
        `Membuka kelas ${selected.title}...`
    );

    setTimeout(() => {

        showClassRoom(selected);

    }, 500);

}


/* =========================================================
   CLASS ROOM
========================================================= */

function showClassRoom(classData) {

    const modal =
        document.createElement("div");

    modal.className = "modal active";

    modal.innerHTML = `

        <div class="modal-box large-modal">

            <button
                class="modal-close"
                onclick="this.closest('.modal').remove()"
            >
                ×
            </button>

            <span class="subject-tag">
                ${classData.subject}
            </span>

            <h2>
                ${classData.emoji}
                ${classData.title}
            </h2>

            <p>
                Guru: ${classData.teacher}
                · ${classData.students} siswa
            </p>

            <div
                style="
                    display:grid;
                    grid-template-columns:
                    repeat(4,1fr);
                    gap:8px;
                    margin:20px 0;
                "
            >

                <button
                    class="class-action"
                    onclick="showToast('Materi dibuka')"
                >
                    📚<br>
                    Materi
                </button>

                <button
                    class="class-action"
                    onclick="openTask('Tugas ${classData.title}')"
                >
                    📝<br>
                    Tugas
                </button>

                <button
                    class="class-action"
                    onclick="startQuiz()"
                >
                    🧠<br>
                    Kuis
                </button>

                <button
                    class="class-action"
                    onclick="changePage('diskusi'); this.closest('.modal').remove()"
                >
                    💬<br>
                    Diskusi
                </button>

            </div>

            <div
                style="
                    background:#f8fafc;
                    border:1px solid #e2e8f0;
                    border-radius:15px;
                    padding:20px;
                "
            >

                <span class="panel-label">
                    MATERI TERBARU
                </span>

                <h3
                    style="
                        font-family:Poppins;
                        margin:6px 0;
                    "
                >
                    Ekosistem dan Interaksi Makhluk Hidup
                </h3>

                <p
                    style="
                        font-size:12px;
                        color:#64748b;
                    "
                >
                    Pelajari materi sebelum mengerjakan
                    tugas dan kuis.
                </p>

            </div>

            <button
                class="primary-button full"
                style="margin-top:15px"
                onclick="startStudySession()"
            >
                <i class="fa-solid fa-video"></i>
                Belajar Bersama Guru
            </button>

        </div>

    `;

    document.body.appendChild(modal);

}


/* =========================================================
   TASK
========================================================= */

const taskModal =
    document.getElementById("taskModal");

const taskTitle =
    document.getElementById("taskTitle");

function openTask(title) {

    if (taskTitle) {

        taskTitle.textContent =
            title;

    }

    openModal(taskModal);

}


const submitTask =
    document.getElementById("submitTask");

if (submitTask) {

    submitTask.addEventListener(
        "click",
        () => {

            const answer =
                document.getElementById(
                    "taskAnswer"
                ).value.trim();

            if (!answer) {

                showToast(
                    "Tuliskan jawaban terlebih dahulu."
                );

                return;

            }

            localStorage.setItem(
                "digitalMudaTaskSubmitted",
                "true"
            );

            closeModal(taskModal);

            showToast(
                "Tugas berhasil dikumpulkan! 🎉"
            );

            updateTaskProgress();

        }
    );

}


function updateTaskProgress() {

    const submitted =
        localStorage.getItem(
            "digitalMudaTaskSubmitted"
        );

    if (submitted) {

        const element =
            document.getElementById(
                "taskComplete"
            );

        if (element) {

            element.textContent =
                "13";

        }

    }

}


/* =========================================================
   QUIZ
========================================================= */

const quizModal =
    document.getElementById("quizModal");

const questionText =
    document.getElementById("questionText");

const answerOptions =
    document.getElementById("answerOptions");

const nextQuestion =
    document.getElementById("nextQuestion");

const questionNumber =
    document.getElementById("questionNumber");

const quizProgress =
    document.getElementById("quizProgress");

const quizSubject =
    document.getElementById("quizSubject");


const biologyQuiz = [

    {
        question:
            "Apa yang dimaksud dengan ekosistem?",

        options: [
            "Kumpulan makhluk hidup saja",
            "Interaksi makhluk hidup dengan lingkungannya",
            "Kumpulan tumbuhan dalam suatu wilayah",
            "Tempat hidup satu jenis organisme"
        ],

        answer: 1
    },

    {
        question:
            "Manakah yang termasuk komponen abiotik?",

        options: [
            "Rumput",
            "Ikan",
            "Air",
            "Burung"
        ],

        answer: 2
    },

    {
        question:
            "Organisme yang membuat makanan sendiri disebut?",

        options: [
            "Konsumen",
            "Produsen",
            "Pengurai",
            "Predator"
        ],

        answer: 1
    },

    {
        question:
            "Contoh konsumen tingkat pertama adalah?",

        options: [
            "Rumput",
            "Elang",
            "Belalang",
            "Jamur"
        ],

        answer: 2
    },

    {
        question:
            "Organisme yang menguraikan sisa makhluk hidup disebut?",

        options: [
            "Produsen",
            "Konsumen",
            "Dekomposer",
            "Predator"
        ],

        answer: 2
    }

];


let currentQuestion = 0;
let quizScore = 0;
let selectedAnswer = null;


function startQuiz() {

    currentQuestion = 0;
    quizScore = 0;

    quizSubject.textContent =
        "BIOLOGI XI";

    loadQuestion();

    openModal(quizModal);

}


function startMathQuiz() {

    showToast(
        "Quiz Matematika akan segera tersedia! 📐"
    );

}


function loadQuestion() {

    const question =
        biologyQuiz[currentQuestion];

    selectedAnswer = null;

    questionNumber.textContent =
        currentQuestion + 1;

    questionText.textContent =
        question.question;

    quizProgress.style.width =
        `${((currentQuestion + 1) / biologyQuiz.length) * 100}%`;

    answerOptions.innerHTML =
        question.options
            .map(
                (option, index) => `

                    <button
                        class="answer-option"
                        onclick="selectAnswer(
                            ${index},
                            this
                        )"
                    >
                        ${String.fromCharCode(65 + index)}.
                        ${option}
                    </button>

                `
            )
            .join("");

    nextQuestion.disabled = true;

    if (
        currentQuestion ===
        biologyQuiz.length - 1
    ) {

        nextQuestion.innerHTML =
            `
                Selesai
                <i class="fa-solid fa-check"></i>
            `;

    } else {

        nextQuestion.innerHTML =
            `
                Jawaban Berikutnya
                <i class="fa-solid fa-arrow-right"></i>
            `;

    }

}


function selectAnswer(index, button) {

    selectedAnswer = index;

    document
        .querySelectorAll(
            ".answer-option"
        )
        .forEach(
            item =>
                item.classList.remove(
                    "selected"
                )
        );

    button.classList.add(
        "selected"
    );

    nextQuestion.disabled = false;

}


if (nextQuestion) {

    nextQuestion.addEventListener(
        "click",
        () => {

            if (selectedAnswer === null) {

                return;

            }

            const correct =
                biologyQuiz[currentQuestion]
                    .answer;

            if (
                selectedAnswer === correct
            ) {

                quizScore++;

            }

            if (
                currentQuestion <
                biologyQuiz.length - 1
            ) {

                currentQuestion++;

                loadQuestion();

            } else {

                finishQuiz();

            }

        }
    );

}


function finishQuiz() {

    const score =
        Math.round(
            (quizScore / biologyQuiz.length)
            * 100
        );

    localStorage.setItem(
        "digitalMudaLastQuizScore",
        score
    );

    quizModal.querySelector(
        ".modal-box"
    ).innerHTML = `

        <button
            class="modal-close"
            data-close
        >
            ×
        </button>

        <div
            style="
                text-align:center;
                padding:20px;
            "
        >

            <div
                style="
                    width:80px;
                    height:80px;
                    margin:0 auto 20px;
                    border-radius:50%;
                    display:grid;
                    place-items:center;
                    background:#dbeafe;
                    color:#2563eb;
                    font-size:35px;
                "
            >
                🏆
            </div>

            <span class="panel-label">
                QUIZ SELESAI
            </span>

            <h2>
                Hasil Belajarmu
            </h2>

            <p>
                Kamu mendapatkan
            </p>

            <div
                style="
                    font-family:Poppins;
                    color:#2563eb;
                    font-size:48px;
                    margin:10px;
                "
            >
                ${score}
            </div>

            <p>
                ${quizScore} dari
                ${biologyQuiz.length}
                jawaban benar.
            </p>

            <button
                class="primary-button full"
                style="margin-top:20px"
                onclick="closeModal(quizModal)"
            >
                Selesai
            </button>

        </div>

    `;

    quizModal
        .querySelector("[data-close]")
        .addEventListener(
            "click",
            () => closeModal(quizModal)
        );

}


/* =========================================================
   DISCUSSION
========================================================= */

const messageForm =
    document.getElementById(
        "messageForm"
    );

if (messageForm) {

    messageForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();

            const input =
                document.getElementById(
                    "messageInput"
                );

            const text =
                input.value.trim();

            if (!text) return;

            const messages =
                document.getElementById(
                    "messages"
                );

            const message =
                document.createElement(
                    "div"
                );

            message.className =
                "message";

            message.innerHTML = `

                <div class="message-avatar student">
                    A
                </div>

                <div>

                    <div class="message-name">
                        Aisyah
                    </div>

                    <div class="message-bubble">
                        ${escapeHTML(text)}
                    </div>

                    <small>
                        Baru saja
                    </small>

                </div>

            `;

            messages.appendChild(
                message
            );

            input.value = "";

            messages.scrollTop =
                messages.scrollHeight;

        }
    );

}


/* =========================================================
   STUDY TOGETHER
========================================================= */

const studyModal =
    document.getElementById(
        "studyModal"
    );


function startStudySession() {

    openModal(studyModal);

}


/* =========================================================
   MODAL SYSTEM
========================================================= */

function openModal(modal) {

    if (!modal) return;

    modal.classList.add(
        "active"
    );

}


function closeModal(modal) {

    if (!modal) return;

    modal.classList.remove(
        "active"
    );

}


/* CLOSE MODALS */

document
    .querySelectorAll("[data-close]")
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const modal =
                    button.closest(
                        ".modal"
                    );

                closeModal(modal);

            }
        );

    });


document
    .querySelectorAll(".modal")
    .forEach(modal => {

        modal.addEventListener(
            "click",
            event => {

                if (
                    event.target === modal
                ) {

                    closeModal(modal);

                }

            }
        );

    });


/* ESC */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape"
        ) {

            document
                .querySelectorAll(
                    ".modal.active"
                )
                .forEach(
                    modal =>
                        closeModal(modal)
                );

        }

    }
);


/* =========================================================
   ROLE SWITCH
========================================================= */

const roleButton =
    document.getElementById(
        "roleButton"
    );

const roleText =
    document.getElementById(
        "roleText"
    );

const sidebarRole =
    document.getElementById(
        "sidebarRole"
    );

const sidebarName =
    document.getElementById(
        "sidebarName"
    );

const welcomeName =
    document.getElementById(
        "welcomeName"
    );

const sidebarAvatar =
    document.getElementById(
        "sidebarAvatar"
    );

const profileAvatar =
    document.querySelector(
        ".profile-avatar"
    );


let currentRole =
    localStorage.getItem(
        "digitalMudaRole"
    ) || "student";


if (roleButton) {

    roleButton.addEventListener(
        "click",
        toggleRole
    );

}


function toggleRole() {

    if (
        currentRole === "student"
    ) {

        currentRole = "teacher";

        roleText.textContent =
            "Mode Guru";

        sidebarRole.textContent =
            "Guru";

        sidebarName.textContent =
            "Ibu Siti";

        welcomeName.textContent =
            "Ibu Siti";

        sidebarAvatar.textContent =
            "S";

        if (profileAvatar) {

            profileAvatar.textContent =
                "S";

        }

        showToast(
            "Sekarang menggunakan Mode Guru 👩‍🏫"
        );

    } else {

        currentRole = "student";

        roleText.textContent =
            "Mode Murid";

        sidebarRole.textContent =
            "Murid";

        sidebarName.textContent =
            "Aisyah";

        welcomeName.textContent =
            "Aisyah";

        sidebarAvatar.textContent =
            "A";

        if (profileAvatar) {

            profileAvatar.textContent =
                "A";

        }

        showToast(
            "Sekarang menggunakan Mode Murid 👨‍🎓"
        );

    }

    localStorage.setItem(
        "digitalMudaRole",
        currentRole
    );

}


/* =========================================================
   TOAST
========================================================= */

let toastTimer;

function showToast(message) {

    const toast =
        document.getElementById(
            "toast"
        );

    const toastText =
        document.getElementById(
            "toastText"
        );

    if (!toast || !toastText) return;

    toastText.textContent =
        message;

    toast.classList.add(
        "show"
    );

    clearTimeout(
        toastTimer
    );

    toastTimer =
        setTimeout(
            () => {

                toast.classList.remove(
                    "show"
                );

            },
            3000
        );

}


/* =========================================================
   SECURITY
========================================================= */

function escapeHTML(text) {

    const div =
        document.createElement(
            "div"
        );

    div.textContent =
        text;

    return div.innerHTML;

}


/* =========================================================
   INITIALIZATION
========================================================= */

updateTaskProgress();


if (
    currentRole === "teacher"
) {

    roleText.textContent =
        "Mode Guru";

    sidebarRole.textContent =
        "Guru";

    sidebarName.textContent =
        "Ibu Siti";

    welcomeName.textContent =
        "Ibu Siti";

    sidebarAvatar.textContent =
        "S";

    if (profileAvatar) {

        profileAvatar.textContent =
            "S";

    }

}


/* =========================================================
   DEMO CONSOLE
========================================================= */

console.log(
    "%cDIGITAL MUDA",
    "font-size:25px;font-weight:bold;color:#2563eb;"
);

console.log(
    "Ruang belajar berhasil dimuat."
);