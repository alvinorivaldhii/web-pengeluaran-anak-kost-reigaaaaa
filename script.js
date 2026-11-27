let semuaCatatan = JSON.parse(localStorage.getItem("catatan")) || [];

function tambahCatatan() {
  const tanggal = document.getElementById("tanggal").value;
  const jenis = document.getElementById("jenis").value;
  const jumlah = parseInt(document.getElementById("jumlah").value);
  const keterangan = document.getElementById("keterangan").value;

  if (!tanggal || !jumlah || !keterangan) {
    alert("Mohon lengkapi semua data!");
    return;
  }

  const catatanBaru = { tanggal, jenis, jumlah, keterangan };
  semuaCatatan.push(catatanBaru);
  localStorage.setItem("catatan", JSON.stringify(semuaCatatan));

  tampilkanCatatan();
  resetForm();
}

function tampilkanCatatan(filterTanggal = "") {
  const ul = document.getElementById("catatan");
  ul.innerHTML = "";

  let totalMasuk = 0, totalKeluar = 0;

  semuaCatatan.forEach(data => {
    if (filterTanggal && data.tanggal !== filterTanggal) return;

    const li = document.createElement("li");
    li.textContent = `${data.tanggal} - [${data.jenis}] Rp${data.jumlah} - ${data.keterangan}`;
    ul.appendChild(li);

    if (data.jenis === "pemasukan") totalMasuk += data.jumlah;
    else if (data.jenis === "pengeluaran") totalKeluar += data.jumlah;
  });

  document.getElementById("summary").textContent = 
    `Total Pemasukan: Rp${totalMasuk} | Total Pengeluaran: Rp${totalKeluar}`;
}

function resetForm() {
  document.getElementById("tanggal").value = '';
  document.getElementById("jumlah").value = '';
  document.getElementById("keterangan").value = '';
}

function filterTanggal() {
  const tanggalFilter = document.getElementById("filter").value;
  tampilkanCatatan(tanggalFilter);
}

window.onload = () => tampilkanCatatan();