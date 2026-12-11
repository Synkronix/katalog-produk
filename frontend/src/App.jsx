import { useState, useEffect, useCallback } from 'react';
import { api } from './lib/api';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  const fetchProducts = useCallback(async (signalObj = { cancelled: false }) => {
    try {
      setLoading(true);
      setError(null);
      const data = await api('/products');
      if (!signalObj.cancelled) {
        setProducts(Array.isArray(data) ? data : []);
      }
    } catch (err) {
      if (!signalObj.cancelled) {
        setError(err.message || 'Gagal terhubung ke server backend.');
      }
    } finally {
      if (!signalObj.cancelled) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const signalObj = { cancelled: false };
    fetchProducts(signalObj);

    return () => {
      signalObj.cancelled = true;
    };
  }, [fetchProducts]);

  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <header className="catalog-header">
        <div className="header-title">
          <h1>Katalog Produk</h1>
          <p>Daftar perangkat dan aksesoris tersedia</p>
        </div>

        <div className="header-actions">
          <input
            type="text"
            className="search-input"
            placeholder="Cari nama produk..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <span className="badge-count">{filteredProducts.length} Item</span>
        </div>
      </header>

      {loading && (
        <div className="state-box">
          <div className="spinner" />
          <p>Memuat daftar produk dari server...</p>
        </div>
      )}

      {!loading && error && (
        <div className="error-box" role="alert">
          <div>
            <h3>Gagal Memuat Data</h3>
            <p>{error}</p>
          </div>
          <button className="btn-retry" onClick={() => fetchProducts()}>
            Coba Lagi
          </button>
        </div>
      )}

      {!loading && !error && filteredProducts.length === 0 && (
        <div className="state-box">
          <p>Produk tidak ditemukan.</p>
        </div>
      )}

      {!loading && !error && filteredProducts.length > 0 && (
        <section className="product-grid">
          {filteredProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div>
                <div className="card-top">
                  <div className="product-icon">
                    {product.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="product-id">#{product.id}</span>
                </div>
                <h2 className="product-name">{product.name}</h2>
              </div>

              <div className="card-footer">
                <span className="price-label">Harga</span>
                <span className="product-price">
                  Rp {Number(product.price).toLocaleString('id-ID')}
                </span>
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}

export default App;