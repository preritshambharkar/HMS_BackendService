
import Slidebar from '../components/Patient/Slidebar/Slidebar';
import { Outlet } from 'react-router-dom';
import Header from '../components/Header/Header';


const PatientDashboard = () => {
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

export default PatientDashboard;