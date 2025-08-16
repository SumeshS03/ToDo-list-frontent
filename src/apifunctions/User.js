import axios from 'axios';

const baseurl = import.meta.env.VITE_BASE_URL;

export const userRegister = async (user) => {
    try {
        const response = await axios.post(`${baseurl}/register`, user);
        return response.data; // important!
    } catch (error) {
        console.error('Registration error:', error.response?.data || error.message);
        throw error;
    }
};


export const loginuser = async (user) => {
    try {
        const response = await axios.post(`${baseurl}/login`, user);
        return response.data; // important!
    } catch (error) {
        console.error('Login error:', error.response?.data || error.message);
        throw error;
    }
}