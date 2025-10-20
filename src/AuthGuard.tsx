import { useEffect, useState } from "react";
import { Navigate } from "react-router";

const AuthGuard = ({ children }: { children: React.ReactNode }) => {
   const [token, setToken] = useState<string | undefined>(undefined);

    useEffect(() => {
        cookieStore.get("token")
        .then(cookie => {
            setToken(cookie?.value);
        })
        .catch(error => {
            console.error(error);
        })
    }, []);

    
    if (token) return children;
    return <Navigate to="/login" />
}

export default AuthGuard