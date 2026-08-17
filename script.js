// =====================================================
// PIHUCREATORS - CLIENT MANAGEMENT DASHBOARD
// =====================================================


// =============================
// DOM ELEMENTS
// =============================

const modal = document.getElementById("studentModal");
const form = document.getElementById("studentForm");

const nameInput = document.getElementById("studentName");
const classInput = document.getElementById("studentClass");
const rollInput = document.getElementById("rollNo");
const genderInput = document.getElementById("gender");
const emailInput = document.getElementById("email");

const table = document.getElementById("studentTable");
const emptyState = document.getElementById("emptyState");

const searchInput = document.getElementById("searchInput");
const classFilter = document.getElementById("classFilter");

const totalStudents = document.getElementById("totalStudents");
const totalClasses = document.getElementById("totalClasses");
const totalRecords = document.getElementById("totalRecords");
const sideCount = document.getElementById("sideCount");
const resultText = document.getElementById("resultText");

const modalTitle = document.getElementById("modalTitle");
const saveBtn = document.getElementById("saveBtn");


// =============================
// WHATSAPP NUMBER
// =============================

const whatsappNumber = "918882374164";


// =============================
// LOCAL STORAGE
// =============================

let students =
    JSON.parse(localStorage.getItem("students")) || [];

let editIndex = null;


// =============================
// SAVE DATA
// =============================

function saveData() {

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

}


// =============================
// OPEN ADD CLIENT FORM
// =============================

function openAddForm() {

    editIndex = null;

    form.reset();

    modalTitle.textContent = "Add Client";

    saveBtn.textContent = "Add Client";

    modal.classList.add("show");

    setTimeout(() => {

        nameInput.focus();

    }, 200);

}


// =============================
// CLOSE MODAL
// =============================

function closeModal() {

    modal.classList.remove("show");

    form.reset();

    editIndex = null;

}


// =============================
// SEND CLIENT DETAILS TO WHATSAPP
// =============================

function sendToWhatsApp(client) {

    const message = `
New Client Details - PihuCreators

Client / Company: ${client.name}

Service: ${client.className}

Project: ${client.rollNo}

Status: ${client.gender}

Email: ${client.email}

PihuCreators
Building Brands. Creating Impact.
`;

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(
        whatsappURL,
        "_blank"
    );
}

// =============================
// ADD / UPDATE CLIENT
// =============================

form.addEventListener("submit", function(e) {

    e.preventDefault();


    // =============================
    // GET FORM DATA
    // =============================

    const client = {

        name: nameInput.value.trim(),

        className: classInput.value,

        rollNo: rollInput.value.trim(),

        gender: genderInput.value,

        email: emailInput.value.trim()

    };


    // =============================
    // UPDATE CLIENT
    // =============================

    if (editIndex !== null) {

        students[editIndex] = client;

        saveData();

        closeModal();

        renderStudents();

        return;

    }


    // =============================
    // ADD NEW CLIENT
    // =============================

    students.push(client);

    saveData();

    closeModal();

    renderStudents();


    // =============================
    // OPEN WHATSAPP
    // =============================

    sendToWhatsApp(client);

});


// =============================
// EDIT CLIENT
// =============================

function editStudent(index) {

    const client = students[index];

    if (!client) return;

    editIndex = index;


    nameInput.value =
        client.name || "";

    classInput.value =
        client.className || "";

    rollInput.value =
        client.rollNo || "";

    genderInput.value =
        client.gender || "";

    emailInput.value =
        client.email || "";


    modalTitle.textContent =
        "Edit Client";

    saveBtn.textContent =
        "Update Client";


    modal.classList.add("show");


    setTimeout(() => {

        nameInput.focus();

    }, 200);

}


// =============================
// DELETE CLIENT
// =============================

function deleteStudent(index) {

    const client = students[index];

    if (!client) return;


    const confirmDelete = confirm(
        `Delete ${client.name}?`
    );


    if (!confirmDelete) return;


    students.splice(
        index,
        1
    );


    saveData();

    renderStudents();

}


// =============================
// SEARCH
// =============================

searchInput.addEventListener(
    "input",
    renderStudents
);


// =============================
// SERVICE FILTER
// =============================

classFilter.addEventListener(
    "change",
    renderStudents
);


// =============================
// RENDER CLIENTS
// =============================

function renderStudents() {

    const search =
        searchInput.value
            .toLowerCase()
            .trim();


    const selectedService =
        classFilter.value;


    // =============================
    // FILTER CLIENTS
    // =============================

    const filtered =
        students.filter(client => {

            const matchesSearch =

                client.name
                    .toLowerCase()
                    .includes(search)

                ||

                client.className
                    .toLowerCase()
                    .includes(search)

                ||

                client.rollNo
                    .toLowerCase()
                    .includes(search)

                ||

                client.email
                    .toLowerCase()
                    .includes(search);


            const matchesService =

                selectedService === ""

                ||

                client.className ===
                selectedService;


            return (
                matchesSearch &&
                matchesService
            );

        });


    // =============================
    // CLEAR TABLE
    // =============================

    table.innerHTML = "";


    // =============================
    // DISPLAY CLIENTS
    // =============================

    filtered.forEach((client) => {

        const originalIndex =
            students.indexOf(client);


        const row =
            document.createElement("tr");


        row.innerHTML = `

            <td>
                ${originalIndex + 1}
            </td>


            <td>

                <div class="student-name">
                    ${client.name}
                </div>

            </td>


            <td>

                <span class="class-badge">
                    ${client.className}
                </span>

            </td>


            <td>
                ${client.rollNo}
            </td>


            <td>
                ${client.gender}
            </td>


            <td>

                <span class="email">
                    ${client.email}
                </span>

            </td>


            <td>

                <div class="action">


                    <button
                        class="edit"
                        onclick="editStudent(${originalIndex})"
                        title="Edit Client"
                    >
                        ✎
                    </button>


                    <button
                        class="delete"
                        onclick="deleteStudent(${originalIndex})"
                        title="Delete Client"
                    >
                        🗑
                    </button>


                </div>

            </td>

        `;


        table.appendChild(row);

    });


    // =============================
    // EMPTY STATE
    // =============================

    if (filtered.length === 0) {

        emptyState.style.display =
            "block";

    } else {

        emptyState.style.display =
            "none";

    }


    // =============================
    // COUNTERS
    // =============================

    const uniqueServices =
        new Set(
            students.map(
                client =>
                    client.className
            )
        ).size;


    totalStudents.textContent =
        students.length;


    totalClasses.textContent =
        uniqueServices;


    totalRecords.textContent =
        students.length;


    sideCount.textContent =
        students.length;


    resultText.textContent =
        `${filtered.length} clients`;

}


// =============================
// CLOSE MODAL OUTSIDE
// =============================

modal.addEventListener(
    "click",
    function(e) {

        if (e.target === modal) {

            closeModal();

        }

    }
);


// =============================
// ESCAPE KEY
// =============================

document.addEventListener(
    "keydown",
    function(e) {

        if (e.key === "Escape") {

            closeModal();

        }

    }
);


// =============================
// INITIAL LOAD
// =============================

renderStudents();