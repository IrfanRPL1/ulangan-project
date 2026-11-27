import Link from "next/link";
import { layanan, informasiToko } from "../../data/data";

export default function Layanan() {
  return (
    <div className="website">

      
      <div className="navbar">
        <div className="container nav-content">

          <div className="logo">
            <div className="logo-icon">P</div>
            <div>PrintQ<span>.</span></div>
          </div>

          <div className="nav-menu">
            <Link href="/">Beranda</Link>
            <Link href="/Layanan" className="active">Layanan</Link>
            <Link href="/Dashboard">Dashboard</Link>
          </div>

          <Link href="/Dashboard" className="btn-nav">
            Pesan Sekarang
          </Link>

        </div>
      </div>

      
      <div className="page-header">
        <div className="container">

          <p className="subtitle">LAYANAN PRINTKU</p>

          <h1>
            Solusi Semua Kebutuhan
            <span> Percetakan Anda</span>
          </h1>

          <p>
            Kami menyediakan berbagai layanan percetakan
            dengan harga terjangkau dan kualitas terbaik.
          </p>

        </div>
      </div>

      
      <div className="section">
        <div className="container">

          <div className="section-heading">
            <p className="subtitle">DAFTAR LAYANAN</p>
            <h2>Pilih Layanan Yang Kamu Butuhkan</h2>
          </div>

          <div className="service-grid">

            {layanan.map((item) => (
              <div className="service-card" key={item.id}>

                <div className="service-icon">
                  {item.icon}
                </div>

                <h3>{item.nama}</h3>

                <p>{item.deskripsi}</p>

                <div className="service-price">
                  {item.harga}
                  <span>{item.satuan}</span>
                </div>

                <Link
                  href="/Dashboard"
                  className="service-button"
                >
                  Pesan Layanan →
                </Link>

              </div>
            ))}

          </div>
        </div>
      </div>

      
      <div className="cta">
        <div className="container cta-content">

          <div>
            <h2>Sudah Menentukan Pilihan?</h2>
            <p>Hubungi kami untuk melakukan pemesanan.</p>
          </div>

          <Link href="/Dashboard" className="btn-white">
            Pesan Sekarang →
          </Link>

        </div>
      </div>

      
      <div className="footer">
        <div className="container footer-content">

          <div>
            <h2>PrintKu.</h2>
            <p>Solusi print dan fotocopy terpercaya.</p>
          </div>

          <div>
            <p>📍 {informasiToko.alamat}</p>
            <p>🕒 {informasiToko.jamBuka}</p>
          </div>

        </div>

        <div className="copyright">
          © 2026 PrintKu. All Rights Reserved.
        </div>
      </div>

    </div>
  );
}