import React , {useEffect , useState}from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios';
import { toast } from 'react-toastify';
import { useDispatch } from 'react-redux';
import { login, loginSuccess } from '../slices/authSlice/userSilce';

/* eslint-disable */
const Login = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const [ipAddress, setIP] = useState('');
    const [userName, setUserName] = useState('');
    const [userPassword, setUserPassword] = useState('');
    const [values, setValues] = React.useState({
        userPassword: '',
        showPassword: false,
    });
    const [lat, setLat] = useState('');
    const [lng, setLng] = useState('');
    const [data, setData] = useState();
    const [status, setStatus] = useState(null);

    const getData = async () => {
        setLoading(true);
        const res = await axios.get('https://geolocation-db.com/json/');
        setLoading(false);
        setIP(res.data.IPv4);
        setData(res.data);
    };
    useEffect(() => {
        getData();
    }, []);
    const getBrowserName = (userAgent) => {
        if (userAgent.includes('Firefox')) {
            return 'Mozilla Firefox';
        } else if (userAgent.includes('SamsungBrowser')) {
            return 'Samsung Internet';
        } else if (userAgent.includes('Opera') || userAgent.includes('OPR')) {
            return 'Opera';
        } else if (userAgent.includes('Edge')) {
            return 'Microsoft Edge (Legacy)';
        } else if (userAgent.includes('Edg')) {
            return 'Microsoft Edge (Chromium)';
        } else if (userAgent.includes('Chrome')) {
            return 'Google Chrome';
        } else if (userAgent.includes('Safari')) {
            return 'Apple Safari';
        } else {
            return 'unknown';
        }
    };
    const browserName = getBrowserName(navigator.userAgent);
    const handleLogin = () => {
         navigate('/Dashboard');
        setLoading(true);
        dispatch(
            login({
                userName,
                status,
                userPassword,
                lat,
                lng,
                ipAddress,
                data,
                browserName,
            }),
        )
            .unwrap()
            .then((res) => {
                dispatch(loginSuccess(res));
                if (res.isSuccess) {
                    toast.success('You are successfully logged in');
                    if (res.result.roleName === 'Agent') {
                        navigate('/Dashboards/RetailerDashboard');
                    } else if (res.result.roleName === 'Distributor') {
                        navigate('/Dashboards/DistributorDashboard');
                    } else if (res.result.roleName === 'Super Distributor') {
                        navigate('/Dashboards/SuperDistributorDashboard');
                    } else if (res.result.roleName === 'SuperAdmin') {
                        navigate('/Dashboard');
                    } else if (!res.isSuccess) {
                        toast.error(res.Message);
                        setLoading(false);
                    }
                    setLoading(false);
                } else {
                    toast.error(res.Message);
                    setLoading(false);
                }
            })
            .catch(() => {
                setLoading(false);
            });
        // }
    };

    return (
        <div className="account-content">
            <div className="login-wrapper">
                <div className="login-content">
                    <div className="login-userset">
                        <div className="login-logo">
                            <img src="assets/img/logo.png" alt="img" />
                        </div>
                        <div className="login-userheading">
                            <h3>Sign In</h3>
                            <h4>Please login to your account</h4>
                        </div>
                        <div className="form-login">
                            <label>User Name</label>
                            <div className="form-addons">
                                <input type="text" placeholder="Enter your user name" onChange={(e) => setUserName(e.target.value)}
                                />
                                <img src="assets/img/icons/mail.svg" alt="img" />
                            </div>
                        </div>
                        <div className="form-login">
                            <label htmlFor='password'>Password</label>
                            <div className="pass-group">
                                <input
                                    type="password"
                                    className="pass-input"
                                    id='password'
                                    placeholder="Enter your password"
                                    // value={userPassword}
                                    onChange={(e) => setUserPassword(e.target.value)}
                                />
                                <span className="fas toggle-password fa-eye-slash" />
                            </div>
                        </div>
                        <div className="form-login">
                            <div className="alreadyuser">
                                <h4>
                                    <Link to="/forgetPassword" className="hover-a">
                                        Forgot Password?
                                    </Link>
                                </h4>
                            </div>
                        </div>
                        <div className="form-login">
                            <a className="btn btn-login" href="" onClick={(e)=>{
                                e.preventDefault()
                                handleLogin()
                            }}>
                                Sign In
                            </a>
                        </div>
                        <div className="signinform text-center">
                            <h4>
                                Don’t have an account?{" "}
                                <Link to="/signUp" className="hover-a">
                                    Sign Up
                                </Link>
                            </h4>
                        </div>
                        <div className="form-setlogin">
                            <h4>Or sign up with</h4>
                        </div>
                        <div className="form-sociallink">
                            <ul>
                                <li>
                                    <a href="#">
                                        <img
                                            src="assets/img/icons/google.png"
                                            className="me-2"
                                            alt="google"
                                        />
                                        Sign Up using Google
                                    </a>
                                </li>
                                <li>
                                    <a href="#">
                                        <img
                                            src="assets/img/icons/facebook.png"
                                            className="me-2"
                                            alt="google"
                                        />
                                        Sign Up using Facebook
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="login-img">
                    <img src="assets/img/login.jpg" alt="img" />
                </div>
            </div>
        </div>
    )
}

export default Login