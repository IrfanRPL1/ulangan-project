import Link from "next/link";
import { layanan, informasiToko } from "../../data/data";

export default function Dashboard() {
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
            <Link href="/Layanan">Layanan</Link>
            <Link href="/Dashboard" className="active">
              Dashboard
            </Link>
          </div>

          <Link href="/Layanan" className="btn-nav">
            Lihat Layanan
          </Link>

        </div>
      </div>

      
      <div className="page-header">
        <div className="container">

          <p className="subtitle">DASHBOARD PRINTKU</p>

          <h1>
            Selamat Datang di
            <span> Dashboard PrintKu</span>
          </h1>

          <p>
            Temukan informasi layanan dan lakukan
            pemesanan dengan mudah.
          </p>

        </div>
      </div>

      
      <div className="section">
        <div className="container">

          <div className="dashboard-grid">

            <div className="dashboard-card">
              <div className="dashboard-icon">📄</div>
              <h2>{layanan.length}</h2>
              <p>Total Jenis Layanan</p>
            </div>

            <div className="dashboard-card">
              <div className="dashboard-icon">🕒</div>
              <h2>08.00 - 21.00</h2>
              <p>Jam Operasional</p>
            </div>

            <div className="dashboard-card">
              <div className="dashboard-icon">📍</div>
              <h2>Malang</h2>
              <p>Lokasi Toko</p>
            </div>

          </div>

          
          <div className="dashboard-information">

            <div>
              <p className="subtitle">INFORMASI TOKO</p>
              <h2>Informasi PrintKu</h2>

              <div className="information-list">
                <div>
                  <span>Nama Toko</span>
                  <strong>{informasiToko.nama}</strong>
                </div>

                <div>
                  <span>Alamat</span>
                  <strong>{informasiToko.alamat}</strong>
                </div>

                <div>
                  <span>Jam Operasional</span>
                  <strong>{informasiToko.jamBuka}</strong>
                </div>

                <div>
                  <span>Jenis Layanan</span>
                  <strong>{layanan.length} Layanan</strong>
                </div>
              </div>
            </div>

          </div>

          
            <div className="price-list">

              {layanan.map((item) => (
                <div className="price-item" key={item.id}>

                  <div>
                    <span>{item.icon}</span>
                    <strong>{item.nama}</strong>
                  </div>

                  <p>
                    {item.harga} {item.satuan}
                  </p>

                </div>
              ))}

            </div>
          </div>

        </div>
      </div>

  );
}