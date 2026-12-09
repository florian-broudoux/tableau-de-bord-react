import { Outlet } from 'react-router';
import Navbar from './Navbar';

function Layout() {
    return (
        <div className="app-layout">
            <Navbar />
            <main className="app-content">
                <Outlet />
            </main>
            <footer className="app-footer">
                <p>Mon tableau de bord React</p>
            </footer>
        </div>
    );
}

export default Layout;
