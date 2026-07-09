// Mengatur event listener ketika tombol "Proses Pesanan" diklik
document.getElementById('btnProses').addEventListener('click', function () {
    // 1. Mengambil data (value) dari elemen input form
    const nama = document.getElementById('nama').value.trim();
    const produk = document.getElementById('produk').value;
    const jumlah = parseInt(document.getElementById('jumlah').value);
    const containerStruk = document.getElementById('hasilStruk');

    // Validasi sederhana jika input belum lengkap
    if (nama === "" || produk === "" || isNaN(jumlah) || jumlah <= 0) {
        containerStruk.innerHTML = `
            <div class="alert alert-danger alert-dismissible fade show" role="alert">
                <strong>Peringatan!</strong> Mohon lengkapi seluruh formulir dengan data yang benar.
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
        `;
        return;
    }

    // 2. Logika Percabangan untuk menentukan Harga Satuan
    let hargaSatuan = 0;

    switch (produk) {
        case "E-Book":
            hargaSatuan = 100000;
            break;
        case "Kursus Online":
            hargaSatuan = 300000;
            break;
        case "Software":
            hargaSatuan = 500000;
            break;
        default:
            hargaSatuan = 0;
    }

    // 3. Perhitungan Subtotal
    const subtotal = hargaSatuan * jumlah;

    // Format harga ke rupiah
    const formatRupiah = (angka) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(angka);
    };

    // 4. Manipulasi DOM: Menampilkan struk ke div kosong
    containerStruk.innerHTML = `
        <div class="card border-success shadow-sm">
            <div class="card-header bg-success text-white fw-bold">
                Struk Bukti Pemesanan
            </div>
            <div class="card-body">
                <table class="table table-borderless mb-0">
                    <tr>
                        <td width="35%"><strong>Nama Pemesan</strong></td>
                        <td width="5%">:</td>
                        <td>${nama}</td>
                    </tr>
                    <tr>
                        <td><strong>Produk Dipilih</strong></td>
                        <td>:</td>
                        <td>${produk}</td>
                    </tr>
                    <tr>
                        <td><strong>Harga Satuan</strong></td>
                        <td>:</td>
                        <td>${formatRupiah(hargaSatuan)}</td>
                    </tr>
                    <tr>
                        <td><strong>Jumlah Pesanan</strong></td>
                        <td>:</td>
                        <td>${jumlah} item</td>
                    </tr>
                    <tr class="border-top">
                        <td><strong class="fs-5 text-success">Total Bayar</strong></td>
                        <td><strong class="fs-5 text-success">:</strong></td>
                        <td><strong class="fs-5 text-success">${formatRupiah(subtotal)}</strong></td>
                    </tr>
                </table>
            </div>
        </div>
    `;
});