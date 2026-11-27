import Link from "next/link";
import { layanan, informasiToko } from "../data/data";

export default function Home() {
  return (
    <div className="website">

      
      <div className="navbar">
        <div className="container nav-content">

          <div className="logo">
            
            <div className="logo-icon">P</div>
            <div>PrintQ<span>.</span></div>
          </div>

          <div className="nav-menu">
            <Link href="/" className="active">Beranda</Link>
            <Link href="/Layanan">Layanan</Link>
            <Link href="/Dashboard">Dashboard</Link>
          </div>

          <Link href="/Dashboard" className="btn-nav">
            Pesan Sekarang
          </Link>

        </div>
      </div>

      
      <div className="hero">
        <div className="container hero-content">

          <div className="hero-text">
            <div className="hero-label">
              ✨ Solusi Cetak Terpercaya
            </div>

            <h1>
              Cetak Dokumen Jadi
              <span> Lebih Mudah!</span>
            </h1>

            <p>
              PrintKu menyediakan layanan print, fotocopy,
              scan, laminating, dan jilid dengan hasil
              berkualitas serta harga terjangkau.
            </p>

            <div className="hero-buttons">
              <Link href="/Layanan" className="btn-primary">
                Lihat Layanan →
              </Link>

              <Link href="/Dashboard" className="btn-secondary">
                Pesan Sekarang
              </Link>
            </div>

            <div className="hero-info">
              <div>
                <h3>6+</h3>
                <p>Jenis Layanan</p>
              </div>

              <div>
                <h3>100%</h3>
                <p>Kualitas Terbaik</p>
              </div>

              <div>
                <h3>Fast</h3>
                <p>Pelayanan Cepat</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      
      <div className="features section">
        <div className="container">

          <div className="section-heading">
            <p className="subtitle">KENAPA PRINTKU?</p>
            <h2>Pelayanan Terbaik Untuk Anda</h2>
            <p>Kami mengutamakan kualitas dan kepuasan pelanggan.</p>
          </div>

          <div className="feature-grid">

            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Proses Cepat</h3>
              <p>Pengerjaan pesanan dengan waktu yang efisien.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Harga Terjangkau</h3>
              <p>Harga bersahabat dengan kualitas terbaik.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">⭐</div>
              <h3>Kualitas Terbaik</h3>
              <p>Hasil cetakan rapi, jelas, dan berkualitas.</p>
            </div>

          </div>
        </div>
      </div>

      
      <div className="section">
        <div className="container">

          <div className="section-heading">
            <p className="subtitle">LAYANAN KAMI</p>
            <h2>Apa Yang Kami Tawarkan?</h2>
            <p>Berbagai kebutuhan cetak tersedia di PrintKu.</p>
          </div>

          <div className="service-grid">
            {layanan.slice(0, 3).map((item: (typeof layanan)[number]) => (
              <div className="service-card" key={item.id}>
                <div className="service-icon">{item.icon}</div>

                <h3>{item.nama}</h3>

                <p>{item.deskripsi}</p>

                <div className="service-price">
                  {item.harga}
                  <span>{item.satuan}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="center-button">
            <Link href="/Layanan" className="btn-primary">
              Lihat Semua Layanan →
            </Link>
          </div>

        </div>
      </div>

      
      <div className="cta">
        <div className="container cta-content">
          <div>
            <h2>Butuh Cetak Dokumen?</h2>
            <p>Percayakan kebutuhan cetakmu kepada PrintKu.</p>
          </div>

          <Link href="/Dashboard" className="btn-white">
            Mulai Pesan →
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
      </div>

    </div>
  );
}