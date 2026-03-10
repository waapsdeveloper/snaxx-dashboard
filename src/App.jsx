import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import DashboardPage from './pages/DashboardPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Layout
              title="Business Intelligence"
              subtitle="Real-time overview of your platform."
            >
              <DashboardPage />
            </Layout>
          }
        />
        <Route
          path="/users"
          element={
            <Layout title="Users" subtitle="Manage platform users.">
              <div className="page-placeholder">Users page</div>
            </Layout>
          }
        />
        <Route
          path="/ads"
          element={
            <Layout title="Ads Setting" subtitle="Configure advertisements.">
              <div className="page-placeholder">Ads Setting page</div>
            </Layout>
          }
        />
        <Route
          path="/pages"
          element={
            <Layout title="Pages" subtitle="Manage static pages.">
              <div className="page-placeholder">Pages</div>
            </Layout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
