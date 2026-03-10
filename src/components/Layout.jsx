import Sidebar from './Sidebar';
import Header from './Header';
import '../styles/layout.css';

export default function Layout({ children, title, subtitle }) {
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="app-layout__main">
        <Header title={title} subtitle={subtitle} />
        <main className="app-layout__content">
          {children}
        </main>
      </div>
    </div>
  );
}
