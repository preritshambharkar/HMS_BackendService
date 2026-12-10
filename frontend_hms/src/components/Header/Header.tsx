import ProfileMenu from './ProfileMenu';
import { ActionIcon } from '@mantine/core';
import { IconBell } from '@tabler/icons-react';
import { IconLayoutSidebarLeftCollapse } from '@tabler/icons-react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { removeUser } from '../../slices/UserSlice';
import { removeJwt } from '../../slices/JwtSlice';



const Header = () => {
  const dispatch = useDispatch();

  const jwtDetails = useSelector((state: any) => state.jwt);
  const handleLogout = () => {
    dispatch(removeUser(jwtDetails));
    dispatch(removeJwt(jwtDetails));
  }
  return (
    <div className='w-full h-18 flex justify-between items-center bg-green-950 text-white px-5'>
      <ActionIcon variant="transparent" size={'xl'} aria-label="Settings">
        <IconLayoutSidebarLeftCollapse stroke={2} />
      </ActionIcon>
      <div className='flex items-center gap-5 justify-between'>
        {!jwtDetails ? <Link to="/login" className='bg-fuchsia-800 hover:bg-fuchsia-900 text-white py-2 px-4 rounded-xl'> <button>Login</button> </Link> 
          : <Link to="/#" className='bg-fuchsia-800 hover:bg-fuchsia-900 text-white py-2 px-4 rounded-xl'>
          <button onClick={handleLogout}>Logout</button></Link>}
        {jwtDetails ? <><ActionIcon variant="transparent" size={'xl'} aria-label="Settings">
          <IconBell stroke={2} />
        </ActionIcon><ProfileMenu /></> : <></>}
      </div>
    </div>
  );
}

export default Header;