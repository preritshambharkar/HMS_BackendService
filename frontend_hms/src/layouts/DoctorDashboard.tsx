
import Slidebar from '../components/Doctor/Slidebar/Slidebar';
import { Outlet } from 'react-router-dom';
import Header from '../components/Header/Header';


const DoctorDashboard = () => {
  return (
    <div className=' bg-gray-950 min-h-screen'>
        <div className='flex'>
            <Slidebar />
            <div className='w-full flex flex-col'>
                <Header/>
                <Outlet />
            </div>
        </div>
    </div>
  );
}

export default DoctorDashboard;