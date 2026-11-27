function simpanData(jenis) {
  const tanggal = document.getElementById("tanggal").value;
  const jumlah = parseFloat(document.getElementById("jumlah").value);
  const keterangan = document.getElementById("keterangan").value;

  if (!tanggal || isNaN(jumlah) || !keterangan) return;

  const data = { tanggal, jumlah, keterangan, jenis };
  const semua = JSON.parse(localStorage.getItem("catatan")) || [];
  semua.push(data);
  localStorage.setItem("catatan", JSON.stringify(semua));

  document.getElementById("tanggal").value = '';
  document.getElementById("jumlah").value = '';
  document.getElementById("keterangan").value = '';
}

function tampilkanRiwayat() {
  const semua = JSON.parse(localStorage.getItem("catatan")) || [];
  const tanggal = document.getElementById("tanggalFilter").value;
  if (!tanggal) return;

  const pemasukanBody = document.getElementById("tabelPemasukan");
  const pengeluaranBody = document.getElementById("tabelPengeluaran");

  pemasukanBody.innerHTML = '';
  pengeluaranBody.innerHTML = '';

  semua.forEach(item => {
    if (item.tanggal === tanggal) {
      const row = document.createElement("tr");
      row.innerHTML = `<td>Rp${item.jumlah.toLocaleString()}</td><td>${item.keterangan}</td>`;
      if (item.jenis === "pemasukan") {
        pemasukanBody.appendChild(row);
      } else if (item.jenis === "pengeluaran") {
        pengeluaranBody.appendChild(row);
      }
    }
  });
}

function tampilkanRekapBulanan() {
  const semua = JSON.parse(localStorage.getItem("catatan")) || [];
  const bulan = document.getElementById("bulanRekap").value;
  if (!bulan) return;

  let totalMasuk = 0;
  let totalKeluar = 0;

  semua.forEach(item => {
    if (item.tanggal && item.tanggal.startsWith(bulan)) {
      if (item.jenis === "pemasukan") {
        totalMasuk += item.jumlah;
      } else if (item.jenis === "pengeluaran") {
        totalKeluar += item.jumlah;
      }
    }
  });

  const selisih = totalMasuk - totalKeluar;

  document.getElementById("rekapMasuk").textContent = `Rp${totalMasuk.toLocaleString()}`;
  document.getElementById("rekapKeluar").textContent = `Rp${totalKeluar.toLocaleString()}`;
  document.getElementById("rekapSelisih").textContent = `Rp${selisih.toLocaleString()}`;
}