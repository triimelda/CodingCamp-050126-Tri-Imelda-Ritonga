// Ambil tombol dan tabel
const addBtn = document.getElementById('add-btn');
const taskInput = document.getElementById('task-input');
const dateInput = document.getElementById('date-input');
const tableBody = document.getElementById('todo-table-body');

// Fungsi tambah
addBtn.addEventListener('click', function() {
    // Validasi input [cite: 32]
    if (taskInput.value === "" || dateInput.value === "") {
        alert("Imelda, harap isi tugas dan tanggal!");
        return;
    }

    // Buat baris baru
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${taskInput.value}</td>
        <td>${dateInput.value}</td>
        <td>In Progress</td>
        <td><button onclick="this.parentElement.parentElement.remove()">Delete</button></td>
    `;

    tableBody.appendChild(row);

    // Kosongkan input
    taskInput.value = "";
    dateInput.value = "";
});