document.getElementById('whatsappForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const nama = document.getElementById('nama').value;
    const layanan = document.getElementById('layanan').value;
    const tanggal = document.getElementById('tanggal').value;
    const alamat = document.getElementById('alamat').value;

    // GANTI DENGAN NOMOR ANDA (Gunakan kode 62)
    const nomorWA = "+62 858-8139-0834"; 

    const teksPesan = `Halo Neng Decorasi, saya ingin order:%0A%0A` +
                      `*Nama:* ${nama}%0A` +
                      `*Layanan:* ${layanan}%0A` +
                      `*Tanggal:* ${tanggal}%0A` +
                      `*Lokasi:* ${alamat}%0A%0A` +
                      `Mohon info ketersediaan dan konfirmasinya.`;

    const linkWA = `https://wa.me/${nomorWA}?text=${teksPesan}`;
    
    window.open(linkWA, '_blank');
});
