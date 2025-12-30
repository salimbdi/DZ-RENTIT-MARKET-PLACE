import { GoogleLogin } from '@react-oauth/google';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function GoogleAuthButton({ onSuccess, onError }) {
  const { googleLogin } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSuccess = async (credentialResponse) => {
    try {
      setLoading(true);
      const result = await googleLogin(credentialResponse.credential);
      setLoading(false);

      if (result.success) {
        if (onSuccess) {
          onSuccess();
        } else {
          navigate('/dashboard');
        }
      } else {
        if (onError) {
          onError(result.message);
        } else {
          alert('Google login failed: ' + result.message);
        }
      }
    } catch (error) {
      setLoading(false);
      const errorMsg = error.message || 'Google login failed';
      if (onError) {
        onError(errorMsg);
      } else {
        alert(errorMsg);
      }
    }
  };

  const handleError = () => {
    const errorMsg = 'Google login failed. Please try again.';
    if (onError) {
      onError(errorMsg);
    } else {
      alert(errorMsg);
    }
  };

  return (
    <GoogleLogin
      onSuccess={handleSuccess}
      onError={handleError}
      useOneTap
      theme="outline"
      size="large"
      text="signin_with"
      shape="rectangular"
      logo_alignment="left"
    />
  );
}