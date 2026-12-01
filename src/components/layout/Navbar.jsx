import { useNavigate, useLocation } from 'react-router-dom';
import HeaderBar from './HeaderBar';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToSection = (id) => {
    const go = () =>
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (location.pathname === '/') {
      go();
    } else {
      navigate('/');
      setTimeout(go, 300);
    }
  };

  const scrollToTop = () => {
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
    }
  };

  return (
    <HeaderBar
      onLogoClick={scrollToTop}
      links={[
        { label: 'Features', onClick: () => scrollToSection('features') },
        { label: 'How it works', onClick: () => scrollToSection('how') },
        { label: 'Contact us', onClick: () => scrollToSection('cta') },
      ]}
      cta={{ label: 'Get Early Access', onClick: () => scrollToSection('cta') }}
    />
  );
}
