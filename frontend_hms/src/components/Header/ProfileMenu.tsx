import { Menu, Text } from '@mantine/core';
import {
  IconSettings,
  IconSearch,
  IconPhoto,
  IconMessageCircle,
  IconTrash,
  IconArrowsLeftRight,
} from '@tabler/icons-react';
import { useSelector } from 'react-redux';

const ProfileMenu = () => {
  const user = useSelector((state: any) => state.user);
  return (
    <Menu
      shadow="md"
      width={200}
      position="bottom-end"
      trigger="hover"
      openDelay={100}
      closeDelay={100}
    >
      <Menu.Target>
        <div className='flex items-center gap-6 justify-between cursor-pointer'>
          <span>{user?.username}</span>
          <img src="https://img.magnific.com/premium-photo/photorealistic-eye-catching-hyper-realistic-best-quality-image-white-background-generated-by-pikaso_643360-507118.jpg?semt=ais_hybrid&w=740&q=80" className="mx-auto block h-10 rounded-full sm:mx-0 sm:shrink-0" />
        </div>
      </Menu.Target>

      <Menu.Dropdown>
        <Menu.Label>Application</Menu.Label>
        <Menu.Item leftSection={<IconSettings size={14} />}>
          Settings
        </Menu.Item>
        <Menu.Item leftSection={<IconMessageCircle size={14} />}>
          Messages
        </Menu.Item>
        <Menu.Item leftSection={<IconPhoto size={14} />}>
          Gallery
        </Menu.Item>
        <Menu.Item
          leftSection={<IconSearch size={14} />}
          rightSection={
            <Text size="xs" c="dimmed">
              ⌘K
            </Text>
          }
        >
          Search
        </Menu.Item>
        <Menu.Divider />
        <Menu.Label>Danger zone</Menu.Label>
        <Menu.Item leftSection={<IconArrowsLeftRight size={14} />}>
          Transfer my data
        </Menu.Item>
        <Menu.Item
          color="red"
          leftSection={<IconTrash size={14} />}
        >
          Delete my account
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}



export default ProfileMenu;