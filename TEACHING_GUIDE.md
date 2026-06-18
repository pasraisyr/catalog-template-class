# Panduan Pengajaran: Bina Virtual Catalog Bersama React (Clean Code)

Panduan ini disediakan khas untuk anda gunakan sebagai nota rujukan semasa mengajar *beginners* membina **Virtual Catalog dengan WhatsApp Checkout**. Pembelajaran ini memberi tumpuan kepada konsep **Clean Code**, pengurusan *state*, dan pemisahan komponen.

---

## 📅 Ringkasan Silibus & Langkah Pembelajaran

Panduan ini dibahagikan kepada **8 Langkah Utama**:
1. **Langkah 1**: Pengenalan Folder & Struktur Projek (Kenapa susunan itu penting).
2. **Langkah 2**: Kontrak Struktur Data menggunakan TypeScript (Types).
3. **Langkah 3**: Memisahkan Data Produk (*De-coupling Mock Data*).
4. **Langkah 4**: Membina Komponen Asas (*Dumb Components* - Navbar & ProductCard).
5. **Langkah 5**: Membina Bahagian Halaman (*Sections* - Hero & Catalog).
6. **Langkah 6**: Pengurusan State Pusat (*Smart Container* - CatalogPage & WA Checkout).
7. **Langkah 7**: Kemasan Gaya Premium (Vanilla CSS).
8. **Langkah 8**: Sambungan Akhir & Ujian.

---

## 🎯 LANGKAH 1: Struktur Projek & Clean Code (10 Minit)

### Apa yang perlu diajar:
Terangkan bahawa *spaghetti code* (semua kod diletak dalam satu fail `App.tsx`) amat menyukarkan projek untuk berkembang. Tunjukkan struktur folder yang bersih:

*   **`src/types/`**: Tempat meletakkan jenis data (TypeScript interfaces) untuk rujukan keselamatan jenis data.
*   **`src/data/`**: Tempat menyimpan data statik secara berasingan (contoh: senarai produk).
*   **`src/components/`**: Komponen kecil yang boleh diguna semula (Presentational/Dumb Components).
*   **`src/sections/`**: Blok susun atur yang lebih besar (Hero, Footer).
*   **`src/pages/`**: Komponen utama yang memegang data/state aplikasi (Smart Containers).

---

## 🎯 LANGKAH 2: Membuat Jenis Data (Types) (15 Minit)

### Apa yang perlu diajar:
Terangkan tentang TypeScript. Mengapa kita perlu isytiharkan jenis data? Ia mengelakkan pepijat ejaan (contoh: tersilap tulis `product.prisce` berbanding `product.price`).

### Fail: `src/types/index.ts`
Minta pelajar mencipta fail ini dan tulis kod berikut:

```typescript
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
```

> [!TIP]
> **Poin Pengajaran**: Tekankan beza antara `Product` (maklumat produk tunggal) dan `CartItem` (produk + kuantiti yang ditambah oleh pengguna ke dalam troli).

---

## 🎯 LANGKAH 3: Memisahkan Data Produk (Mock Data) (15 Minit)

### Apa yang perlu diajar:
Tanya pelajar: *"Kalau kita nak tukar senarai produk, adakah kita perlu ubah kod paparan UI?"*. Jawapannya tidak. Data perlu diasingkan.

### Fail: `src/data/products.ts`
Buat fail ini untuk memuatkan senarai barangan contoh berserta gambar berkualiti dari Unsplash:

```typescript
import type { Product } from '../types';

export const products: Product[] = [
  {
    id: 'prod-1',
    name: 'Minimalist Leather Wallet',
    description: 'Ultra-slim wallet made from premium full-grain vegetable-tanned leather. Holds up to 8 cards and folded cash.',
    price: 129.00,
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80',
    category: 'Fashion'
  },
  {
    id: 'prod-2',
    name: 'Wireless Ergonomic Keyboard',
    description: 'Split mechanical keyboard designed for maximum typing comfort. Features silent brown switches and backlighting.',
    price: 349.00,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80',
    category: 'Gadgets'
  },
  {
    id: 'prod-3',
    name: 'Insulated Stainless Steel Flask',
    description: 'Double-wall vacuum insulated bottle. Keeps cold brew icy for 24 hours.',
    price: 89.00,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80',
    category: 'Lifestyle'
  },
  {
    id: 'prod-4',
    name: 'Premium Single-Origin Coffee Beans',
    description: 'Ethiopian Yirgacheffe medium roast. Notes of bergamot and floral jasmine. 250g bag.',
    price: 55.00,
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=600&q=80',
    category: 'Food & Drinks'
  }
];

export const categories = ['All', ...new Set(products.map(p => p.category))];
```

---

## 🎯 LANGKAH 4: Membina Komponen UI Asas (30 Minit)

### Apa yang perlu diajar:
Komponen ini dipanggil **Presentational Components**. Ia tidak mengawal state global, sebaliknya hanya menerima data melalui `props` dan memaklumkan aksi pengguna melalui fungsi callback.

### Fail 1: `src/components/Navbar.tsx`
Menunjukkan pengepala dan butang troli dengan penunjuk bilangan barang:

```tsx
import React from 'react';
import { ShoppingBag } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onCartOpen: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onCartOpen }) => {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="brand-logo">
          <span className="logo-icon">🌿</span>
          <span className="logo-text">AuraCatalog</span>
        </div>

        <button className="cart-trigger-btn" onClick={onCartOpen}>
          <div className="icon-wrapper">
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="cart-badge animate-scale">
                {cartCount}
              </span>
            )}
          </div>
          <span className="cart-text">Cart</span>
        </button>
      </div>
    </header>
  );
};
```

### Fail 2: `src/components/ProductCard.tsx`
Memaparkan maklumat satu kad produk:

```tsx
import React from 'react';
import { Plus } from 'lucide-react';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const { name, description, price, image, category } = product;

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={image} alt={name} className="product-image" loading="lazy" />
        <span className="product-category-badge">{category}</span>
      </div>

      <div className="product-details">
        <h3 className="product-title">{name}</h3>
        <p className="product-description">{description}</p>
        
        <div className="product-footer">
          <div className="product-price">
            <span className="currency">RM</span>
            <span className="price-amount">{price.toFixed(2)}</span>
          </div>
          
          <button onClick={() => onAddToCart(product)} className="add-to-cart-btn">
            <Plus size={16} />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
};
```

---

## 🎯 LANGKAH 5: Membina Sections Halaman (25 Minit)

### Apa yang perlu diajar:
Terangkan tentang pengasingan blok besar. `HeroSection` memaparkan banner pengenalan secara statik manakala `CatalogSection` mempunyai state tempatan bagi penapisan kategori.

### Fail 1: `src/sections/HeroSection.tsx`
```tsx
import React from 'react';
import { ShoppingBag, ArrowRight, MessageSquareCode } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <h1 className="hero-title animate-fade-in">
          Curated Goods, <br />
          <span className="gradient-text">Direct Checkout to WhatsApp</span>
        </h1>
        <p className="hero-subtitle">
          Browse through our premium catalog, add items to your cart, and checkout instantly.
        </p>

        <div className="steps-container">
          <div className="step-card">
            <div className="step-number-badge">1</div>
            <div className="step-icon-wrapper"><ShoppingBag size={24} /></div>
            <h4>Explore & Choose</h4>
            <p>Browse our catalog and pick your favorite items.</p>
          </div>
          <div className="step-arrow"><ArrowRight size={20} /></div>
          <div className="step-card">
            <div className="step-number-badge">2</div>
            <div className="step-icon-wrapper"><ShoppingBag size={24} /></div>
            <h4>Add to Cart</h4>
            <p>Build your order list and adjust item quantities.</p>
          </div>
          <div className="step-arrow"><ArrowRight size={20} /></div>
          <div className="step-card">
            <div className="step-number-badge">3</div>
            <div className="step-icon-wrapper"><MessageSquareCode size={24} /></div>
            <h4>Direct WhatsApp</h4>
            <p>Send your cart list directly to our team via WhatsApp.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
```

### Fail 2: `src/sections/CatalogSection.tsx`
Komponen ini menggunakan `useState` tempatan untuk menapis kategori produk secara berkesan:

```tsx
import React, { useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import { products, categories } from '../data/products';
import type { Product } from '../types';

interface CatalogSectionProps {
  onAddToCart: (product: Product) => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({ onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <section className="catalog-section" id="catalog">
      <div className="section-header">
        <h2 className="section-title">Explore Our Catalog</h2>
        <p className="section-subtitle">Choose from our selected premium items</p>
      </div>

      <div className="categories-tabs">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`tab-btn ${selectedCategory === category ? 'active' : ''}`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="products-grid">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
        ))}
      </div>
    </section>
  );
};
```

---

## 🎯 LANGKAH 6: State Pusat & WhatsApp Checkout (40 Minit)

### Apa yang perlu diajar:
Langkah ini adalah paling kritikal.
1.  **State Lifting**: Menyimpan state troli di satu tempat utama (`CatalogPage`) supaya Navbar dan CartDrawer boleh membaca data yang sama.
2.  **Immutability**: Bagaimana untuk kemas kini state secara selamat (menggunakan `map` dan `filter` dan bukannya menukar array secara langsung).
3.  **WhatsApp URL Generation**: Membina pautan mesej WhatsApp tersusun menggunakan `encodeURIComponent`.

### Fail 1: `src/components/CartDrawer.tsx`
Cipta komponen ini dahulu sebelum membina halaman utama:

```tsx
import React from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import type { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  cartItems: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

const WHATSAPP_PHONE_NUMBER = '60123456789'; // Masukkan kod negara + nombor telefon (tiada simbol +)

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  cartItems,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const subtotal = cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0);

  const handleWhatsAppCheckout = () => {
    if (cartItems.length === 0) return;

    // Bina teks mesej WhatsApp berstruktur
    let messageText = `*🛍️ NEW ORDER FROM CATALOG*\n`;
    messageText += `=========================\n\n`;

    cartItems.forEach((item, index) => {
      const itemTotal = item.product.price * item.quantity;
      messageText += `${index + 1}. *${item.product.name}*\n`;
      messageText += `   Quantity: ${item.quantity} x RM ${item.product.price.toFixed(2)}\n`;
      messageText += `   Subtotal: *RM ${itemTotal.toFixed(2)}*\n\n`;
    });

    messageText += `=========================\n`;
    messageText += `*Total Order Amount: RM ${subtotal.toFixed(2)}*\n\n`;
    messageText += `Sila sahkan pesanan saya ini. Terima kasih! 🙏`;

    const encodedMessage = encodeURIComponent(messageText);
    const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
  };

  if (!isOpen) return null;

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <div className="cart-header-title">
            <h2>Your Cart</h2>
            <span className="items-count-tag">{cartItems.length} items</span>
          </div>
          <button className="close-btn" onClick={onClose}><X size={20} /></button>
        </div>

        <div className="cart-body">
          {cartItems.length === 0 ? (
            <div className="cart-empty-state">
              <ShoppingBag size={48} className="empty-icon" />
              <h3>Your cart is empty</h3>
              <p>Add some products from our catalog to get started.</p>
              <button className="start-shopping-btn" onClick={onClose}>Start Shopping</button>
            </div>
          ) : (
            <div className="cart-items-list">
              {cartItems.map((item) => (
                <div className="cart-item-card" key={item.product.id}>
                  <img src={item.product.image} alt={item.product.name} className="cart-item-image" />
                  <div className="cart-item-details">
                    <h4 className="cart-item-title">{item.product.name}</h4>
                    <p className="cart-item-price">RM {item.product.price.toFixed(2)}</p>
                    
                    <div className="cart-item-actions">
                      <div className="quantity-controller">
                        <button 
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          className="quantity-btn"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="quantity-value">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                          className="quantity-btn"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <button onClick={() => onRemoveItem(item.product.id)} className="delete-item-btn">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-summary">
              <div className="summary-row"><span>Subtotal</span><span>RM {subtotal.toFixed(2)}</span></div>
              <div className="summary-row shipping"><span>Delivery</span><span className="free-badge">FREE</span></div>
              <div className="summary-row total"><span>Total</span><span>RM {subtotal.toFixed(2)}</span></div>
            </div>

            <div className="cart-checkout-actions">
              <button onClick={handleWhatsAppCheckout} className="checkout-btn whatsapp-btn">
                <span>Checkout to WhatsApp</span>
                <span className="checkout-total">RM {subtotal.toFixed(2)}</span>
              </button>
              <button onClick={onClearCart} className="clear-cart-btn">Clear Cart</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
```

### Fail 2: `src/pages/CatalogPage.tsx`
Cipta halaman utama yang memegang data troli secara keseluruhan:

```tsx
import React, { useState, useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../sections/HeroSection';
import { CatalogSection } from '../sections/CatalogSection';
import { CartDrawer } from '../components/CartDrawer';
import type { Product, CartItem } from '../types';

export const CatalogPage: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // Load data cart daripada localStorage jika ada
  useEffect(() => {
    const savedCart = localStorage.getItem('catalog_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Simpan data cart ke localStorage secara automatik apabila berubah
  useEffect(() => {
    localStorage.setItem('catalog_cart', JSON.stringify(cart));
  }, [cart]);

  // Fungsi menambah barang ke troli
  const handleAddToCart = (product: Product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.product.id === product.id);

      if (existingItem) {
        return prevCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { product, quantity: 1 }];
    });
    setIsCartOpen(true); // Auto-buka troli selepas barang ditambah
  };

  // Fungsi menukar bilangan kuantiti barang
  const handleUpdateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // Fungsi membuang barang daripada troli
  const handleRemoveItem = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  // Fungsi mengosongkan troli
  const handleClearCart = () => {
    if (window.confirm('Adakah anda pasti mahu mengosongkan troli?')) {
      setCart([]);
    }
  };

  const totalCartCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <div className="page-wrapper">
      <Navbar cartCount={totalCartCount} onCartOpen={() => setIsCartOpen(true)} />
      
      <main className="main-content">
        <HeroSection />
        <CatalogSection onAddToCart={handleAddToCart} />
      </main>

      <footer className="footer">
        <div className="footer-container">
          <p>© {new Date().getFullYear()} AuraCatalog. Built with React.</p>
        </div>
      </footer>

      <CartDrawer
        isOpen={isCartOpen}
        cartItems={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
};
```

---

## 🎯 LANGKAH 7: Kemasan Gaya Rupa (Styling) (15 Minit)

### Apa yang perlu diajar:
Terangkan tentang CSS Variables untuk mod malam/siang serta penyusunan grid responsif bagi grid produk.

### Fail: `src/index.css`
Minta pelajar menyalin kod hiasan dalam fail CSS sedia ada mereka. CSS ini telah direka khas dengan animasi transisi yang licin:

> [!NOTE]
> Fail hiasan lengkap berada di [src/index.css](file:///home/aisya/codes/catalog-template-class/src/index.css). Minta pelajar menyalin keseluruhan fail tersebut bagi mendapatkan reka bentuk moden, efek kabur panel (backdrop blur), serta transisi slaid yang menarik.

---

## 🎯 LANGKAH 8: Sambungan & Jalankan Ujian (10 Minit)

### Apa yang perlu diajar:
Ubah suai root pemasangan fail `src/App.tsx` supaya ia memanggil Halaman Utama yang baharu:

### Fail: `src/App.tsx`
```tsx
import { CatalogPage } from './pages/CatalogPage';

function App() {
  return <CatalogPage />;
}

export default App;
```

### Jalankan Ujian Tempatan
Minta pelajar jalankan arahan di terminal:
```bash
npm run dev
```

Buka pelayar internet pada pautan `http://localhost:5173`. Uji penapisan kategori, tambah barangan ke dalam troli, kurangkan kuantiti, dan tekan checkout untuk melihat janaan WhatsApp mesej yang dihantar.

---

## ⚠️ Ralat & Kesilapan Lazim Pelajar Baru

Semasa mengajar, awasi kesilapan-kesilapan lazim berikut yang sering dilakukan oleh pelajar bertaraf pemula (*beginner*):

1.  **Lupa letak `type` pada import jenis data TypeScript**:
    *   *Salah*: `import { Product } from '../types';`
    *   *Betul*: `import type { Product } from '../types';`
    *   *Kenapa*: Jika `verbatimModuleSyntax` aktif di dalam konfigurasi TypeScript, pengkompil memerlukan pengisytiharan jenis data diasingkan secara jelas bagi tujuan pengoptimuman kelajuan kompilasi.
2.  **Menukar nilai State secara langsung (*Mutating State*)**:
    *   *Salah*: `cart.push(item); setCart(cart);`
    *   *Betul*: `setCart([...cart, item]);`
    *   *Kenapa*: React tidak akan mengesan pertukaran atau mengemaskini paparan skrin (re-render) sekiranya rujukan alamat memori bagi pembolehubah array/objek state tidak berubah.
3.  **Masalah Nombor Telefon WhatsApp**:
    *   Lupa meletakkan kod negara (contohnya menulis `0123456789` dan bukannya `60123456789`). WhatsApp memerlukan kod antarabangsa yang betul tanpa simbol `+` atau sempang `-`.
