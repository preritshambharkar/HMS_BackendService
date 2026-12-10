import { notifications } from "@mantine/notifications";
import { IconCheck, IconX } from "@tabler/icons-react";

export const successNotification = (message: string) => {
    notifications.show({
        title: 'Success',
        message: message,
        color: 'green',
        icon: <IconCheck/>,
        withBorder: true,
        className: '!border-green-500',
    });
};

export const errorNotification = (message: string) => {
    notifications.show({
        title: 'Error',
        message: message,
        color: 'red',
        icon: <IconX/>,
        withBorder: true,
        className: '!border-red-500',
    });
};
