import { useNavigate, useLocation } from 'react-router-dom';
import HeaderBar from './HeaderBar';

export default function AboutNavbar() {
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

  // Desktop shows only "Contact Us"; the mobile menu keeps the full list.
  return (
    <HeaderBar
      onLogoClick={scrollToTop}
      links={[
        { label: 'Features', onClick: () => scrollToSection('features') },
        { label: 'How It Works', onClick: () => scrollToSection('how') },
        { label: 'Contact Us', onClick: () => scrollToSection('cta') },
      ]}
      cta={{ label: 'Get Early Access', onClick: () => scrollToSection('cta') }}
      desktopLinks={[{ label: 'Contact Us', onClick: () => scrollToSection('cta') }]}
      desktopCta={null}
    />
  );
}
