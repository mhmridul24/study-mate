import axios from "axios";
import { useContext } from "react";
import { AuthContext } from "../providers/AuthProvider";
// The 'logOut' function is provided by your AuthContext, so importing it directly 
// from "firebase/auth" is incorrect and must be removed.

const axiosSecure = axios.create({
    // Replace with your server's base URL
    baseURL: 'http://localhost:5000',
});

const useAxiosSecure = () => {
    // 1. Correctly retrieve the logOut function from your custom context
    const { logOut } = useContext(AuthContext); 

    // Add a request interceptor to attach JWT
    axiosSecure.interceptors.request.use(function (config) {
        // NOTE: Using 'localStorage' for token storage.
        const token = localStorage.getItem('access-token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    }, function (error) {
        return Promise.reject(error);
    });

    // Add a response interceptor to handle 401/403 errors (unauthorized)
    axiosSecure.interceptors.response.use(function (response) {
        return response;
    }, async (error) => {
        const status = error.response?.status;
        if (status === 401 || status === 403) {
            // Log out the user and navigate to login if token is invalid/expired
            await logOut();
            // IMPORTANT: You will need to add a way to navigate the user to the login page here.
            // e.g., using useNavigate hook from react-router-dom, which requires this custom hook 
            // to be used within a component or another hook that has access to router context.
            console.error('Unauthorized request. Logging out user.');
        }
        return Promise.reject(error);
    });

    return axiosSecure;
};

export default useAxiosSecure;