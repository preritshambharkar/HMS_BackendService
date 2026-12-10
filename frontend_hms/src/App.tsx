import { MantineProvider, createTheme } from "@mantine/core";
import { Notifications } from '@mantine/notifications';
import AppRoutes from "./routes/AppRoutes";

const theme = createTheme({
  focusRing: 'never',
  colors: {
    primary: ['#F5F5F5', '#E0E0E0', '#BDBDBD', '#9E9E9E', '#757575', '#616161', '#424242', '#212121', '#1B1B1B', '#121212'],
    secondary: ['#FFCDD2', '#EF9A9A', '#E57373', '#EF5350', '#F44336', '#E53935', '#D32F2F', '#C62828', '#1B1B1B', '#121212'],
    neutral: ['#FFFFFF', '#F5F5F5', '#E0E0E0', '#BDBDBD', '#9E9E9E', '#757575', '#616161', '#424242', '#212121', '#1B1B1B'],
  },
  primaryColor: "primary",
  primaryShade: 5,
  defaultGradient: { from: 'primary', to: 'secondary', deg: 45 },
});

const App = () => {
  return (
    <div className='text-white bg-gray-800 min-h-screen'>
      <MantineProvider theme={theme}>
        <Notifications position='top-center' />
        <AppRoutes/>
      </MantineProvider>
    </div>
  );
}

export default App;
