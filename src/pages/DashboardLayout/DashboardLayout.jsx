import './DashboardLayout.css'
import { Link, Outlet } from 'react-router-dom';

export default function DashboardLayout (props){
    return (
        <div className="dashboard-container">
            <aside id="dashboard-aside">
                {props.user.photoUrl && <img 
                    src={props.user.photoUrl} 
                    alt="user's photo" 
                    id='users-account-picture'
                    />}
                <ul id="dashboard-options-list">
                    <li><Link to="/dashboard">Dashboard</Link></li>
                    <li><Link to="/dashboard/behaviorform">Behaviors</Link></li>
                </ul>
            </aside>
            <main id="dashboard-main">
                <Outlet />
            </main>
        </div>
    )
}