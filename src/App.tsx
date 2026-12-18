import { BrowserRouter, Navigate, Route, Routes, useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { BIO_TEMPLATES } from './templates/registry';
import { Catalog } from './pages/Catalog';

function TemplateViewer() {
  const { slug } = useParams<{ slug: string }>();
  const template = BIO_TEMPLATES.find((item) => item.slug === slug);

  if (!template) {
    return <Navigate to="/" replace />;
  }

  const SelectedTemplate = template.Component;

  return (
    <div style={{ position: 'relative' }}>
      <Link
        to="/"
        style={{
          position: 'fixed',
          top: '14px',
          left: '14px',
          zIndex: 50,
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          padding: '8px 12px',
          borderRadius: '999px',
          background: 'rgba(15, 23, 42, 0.78)',
          color: '#ffffff',
          textDecoration: 'none',
          fontSize: '0.78rem',
          fontWeight: 600,
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(255, 255, 255, 0.16)',
        }}
      >
        <ArrowLeft size={14} />
        Catálogo
      </Link>
      <SelectedTemplate />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Catalog />} />
        <Route path="/modelo/:slug" element={<TemplateViewer />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
