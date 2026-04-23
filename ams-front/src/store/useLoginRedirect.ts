import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const useLoginRedirect = (accessToken: string | null) => {
  const nav = useNavigate();

  useEffect(() => {
    if (accessToken) {
      nav('/');
    } else {
      nav('/login');
    }
  }, [accessToken, nav]);
};

export default useLoginRedirect;
