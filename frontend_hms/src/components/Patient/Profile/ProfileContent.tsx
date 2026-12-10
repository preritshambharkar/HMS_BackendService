import { Divider } from '@mantine/core';
import React from 'react'
import { useSelector } from 'react-redux';

const ProfileContent = () => {
    const user = useSelector((state:any) => state.user);
    return (
        <div>Profile Content for {user?.username}</div>
    )
}

export default ProfileContent;