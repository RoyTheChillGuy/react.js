import './bootstrap';
import '../css/app.css';

import { createInertiaApp } from '@inertiajs/react';
import { createRoot } from 'react-dom/client';
import Layout from './layouts/layout'; // ⬅️ tambahkan ini

createInertiaApp({
  resolve: name => {
    const pages = import.meta.glob('./Pages/**/*.jsx', { eager: true });
    let page = pages[`./Pages/${name}.jsx`]; // ⬅️ simpan ke variabel dulu

    // 🔥 tambahkan baris ini di sini
    page.default.layout = 
    page.default.layout || ((page)  => <Layout children={page} />);

    return page; // ⬅️ baru return page di akhir
  },
  setup({ el, App, props }) {
    createRoot(el).render(<App {...props} />);
  },
});
