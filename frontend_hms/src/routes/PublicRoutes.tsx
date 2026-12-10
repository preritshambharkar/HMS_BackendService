import { useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import type { JSX } from "react/jsx-runtime";
import { jwtDecode } from 'jwt-decode';

interface PublicRouteProps {
    children: JSX.Element;
}

const PublicRoutes:React.FC<PublicRouteProps> = ({children}) => {
    const navigate = useNavigate();
    const token = useSelector((state: any)  => state.jwt);
    if(token) {
        const userDetails: any = jwtDecode(token);
        if(userDetails?.roles?.includes("PATIENT_ROLES")) {
            return navigate('/patient/dashboard') //<Navigate to="/patient/dashboard" />
        } else if(userDetails?.roles?.includes("DOCTOR_ROLES")) {
            return navigate('/doctor/dashboard') //<Navigate to="/doctor/dashboard" />
        }

    }
    return children;
}

export default PublicRoutes;
