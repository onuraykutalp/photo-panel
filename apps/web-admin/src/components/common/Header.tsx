import { useState, useEffect } from 'react';
import { useAuthStore, setNavigate } from '../../store/authStore';
import { useNavigate } from 'react-router-dom';
import { RiLogoutCircleLine } from "react-icons/ri";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);

  // Navigate fonksiyonunu store'a set et
  useEffect(() => {
    setNavigate(navigate);
  }, [navigate]);

  const menuItems = {
    dashboard: 'Dashboard',
    users: 'Kullanıcılar',
    tables: 'Masalar',
    photos: {
      title: 'Fotoğraflar',
      subItems: {
        photos: 'Fotoğraflar',
        'printed-photos': 'Basılan Fotoğraflar',
      },
    },
    'cash-registers': 'Kasa Kayıtları',
  };

  const handleLogout = async () => {
    await logout();
    // Logout fonksiyonu içinde navigate yapılıyor, ama burada da güvenlik için
    navigate('/login');
  };


  return (
    <header className="bg-gradient-to-r from-[#434E78] to-[#607B8F] shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        <img src="/logo.png" alt="Logo" className="w-auto h-20 mt-3" />

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-4 items-center">
          {Object.entries(menuItems).map(([key, value]) => (
            <div key={key} className="relative group">
              {typeof value === 'string' ? (
                <a
                  href={`/${key}`}
                  className="px-4 py-2 text-white font-medium rounded-md hover:bg-white/20 transition"
                >
                  {value}
                </a>
              ) : (
                <>
                  <button className="px-4 py-2 text-white font-medium rounded-md hover:bg-white/20 transition flex items-center space-x-1">
                    <span>{value.title}</span>
                    <svg
                      className="w-4 h-4 mt-0.5 transform group-hover:rotate-180 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                  {/* Dropdown */}
                  <div className="absolute left-0 mt-2 w-48 bg-white border rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    {Object.entries(value.subItems).map(([subKey, subValue]) => (
                      <a
                        key={subKey}
                        href={`/${subKey}`}
                        className="block px-4 py-2 text-gray-700 hover:bg-blue-100 hover:text-gray-900 transition"
                      >
                        {subValue}
                      </a>
                    ))}
                  </div>
                </>
              )}
            </div>

          ))}
          <button
            onClick={handleLogout}
            className="mt-4 md:mt-0 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
          >
            <RiLogoutCircleLine />
          </button>
        </nav>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white focus:outline-none"
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2"
                viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2"
                viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-white border-t shadow-md transition-transform duration-300 ${mobileMenuOpen ? 'translate-y-0' : '-translate-y-full'
          }`}
      >
        <ul className="flex flex-col">
          {Object.entries(menuItems).map(([key, value]) => (
            <li key={key} className="border-b">
              {typeof value === 'string' ? (
                <a
                  href={`/${key}`}
                  className="block px-4 py-3 text-gray-700 hover:bg-gray-100 transition"
                >
                  {value}
                </a>
              ) : (
                <details className="group">
                  <summary className="px-4 py-3 cursor-pointer flex justify-between items-center text-gray-700 hover:bg-gray-100 transition">
                    <span>{value.title}</span>
                    <span className="ml-2">&#9662;</span>
                  </summary>
                  <ul className="pl-6 bg-gray-50">
                    {Object.entries(value.subItems).map(([subKey, subValue]) => (
                      <li key={subKey}>
                        <a
                          href={`/${subKey}`}
                          className="block px-4 py-2 text-gray-600 hover:bg-gray-100 transition"
                        >
                          {subValue}
                        </a>
                      </li>
                    ))}
                  </ul>
                </details>
              )}
            </li>
          ))}

        </ul>
      </div>
    </header>
  );
};

export default Header;
