import React from 'react';
import { Mail, Lock, Check } from 'lucide-react'; // Using Lucide icons for form inputs and checkmark

// Import the background image and logo (placeholders)
// NOTE: You must have these files in your assets folder for the paths to work!
import loginBg from '../assets/loginbackground.jpg'; // Assuming you named your background image file
import logo from '../assets/logoo.png'; // Assuming you have your logo file

 


const Login = () => {
    // State to manage form input values and remember me status (for functionality)
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [rememberMe, setRememberMe] = React.useState(false);

    const handleLogin = (e) => {
        e.preventDefault();
        // Add your actual login logic here (API call, authentication, etc.)
        console.log('Attempting login with:', { email, password, rememberMe });
        alert('Login attempted! Check console for details.');
    };

    return (
        // Main Container: Full screen with background image
        <div 
            className="min-h-screen flex items-center justify-center p-4 bg-gray-100"
            style={{ 
                backgroundImage: `url(${loginBg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
            }}
        >
            {/* Overlay to darken the background image slightly for contrast */}
            <div className="absolute inset-0 bg-black opacity-30"></div>

            {/* Login Card (Relative Z-index to sit above the overlay) */}
            {/* *** MODIFIED CLASSES BELOW: Removed bg-white, bg-opacity-80, and backdrop-blur-sm *** */}
            <div className="relative p-8 md:p-10 rounded-xl w-full max-w-md">
                
                {/* Logo and Greeting */}
                <div className="flex flex-col items-center mb-10">
                    <img src={logo} alt="Dz-RentIT Logo" className="w-16 h-16 mb-4" />
                    <h1 className="text-xl font-bold text-white">
                       
                    </h1>
                    {/* Changed text color to white for better contrast against the background image */}
                    <h2 className="text-2xl font-semibold text-white mt-4">
                        Nice to see you again !!
                    </h2>
                </div>

                {/* Login Form */}
                <form onSubmit={handleLogin} className="space-y-6">
                    
                    {/* Email or Phone Input */}
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-purple-500" />
                        <input
                            type="text"
                            placeholder="Email or phone number"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            // Input fields are kept white for readability
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-full focus:ring-purple-500 focus:border-purple-500 transition-all outline-none"
                            required
                        />
                    </div>

                    {/* Password Input */}
                    <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-purple-500" />
                        <input
                            type="password"
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            // Input fields are kept white for readability
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-full focus:ring-purple-500 focus:border-purple-500 transition-all outline-none"
                            required
                        />
                    </div>

                    {/* Remember Me Checkbox */}
                    <div className="flex items-center justify-center text-sm">
                        <div 
                            className="flex items-center cursor-pointer"
                            onClick={() => setRememberMe(!rememberMe)}
                        >
                            <div className={`w-4 h-4 rounded border-2 transition-all mr-2 flex items-center justify-center ${
                                rememberMe ? 'bg-purple-600 border-purple-600' : 'bg-white border-gray-400'
                            }`}>
                                {rememberMe && <Check className="w-3 h-3 text-white" />}
                            </div>
                            {/* Changed text color to white for better contrast */}
                            <span className="text-white">Remember me!</span>
                        </div>
                    </div>

                    {/* Login Button */}
                    <button
                        type="submit"
                        className="w-full bg-purple-700 text-white font-semibold py-3 rounded-full shadow-lg hover:bg-purple-800 transition-colors duration-300 transform hover:scale-[1.01]"
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;