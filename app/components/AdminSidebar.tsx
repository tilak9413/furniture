'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Nav, OverlayTrigger, Tooltip } from 'react-bootstrap';
import {
  FiHome, FiFileText, FiChevronRight, FiChevronLeft, FiBox, FiPhone
} from 'react-icons/fi';
import { RiGalleryFill } from "react-icons/ri";
import { BiCategory } from "react-icons/bi";

// Define props interface
interface SidebarProps {
  isCollapsed: boolean;
  toggleSidebar: () => void;
}

const AdminSidebar = ({ isCollapsed, toggleSidebar }: SidebarProps) => {
  const pathname = usePathname();

  const SidebarLink = ({ icon, label, href }: any) => {
    const isActive = pathname === href;

    const LinkContent = (
      <div
        className={`sidebar-link d-flex align-items-center px-3 py-2 my-1 rounded-2 cursor-pointer ${isActive ? 'active' : ''}`}
        style={{
          backgroundColor: isActive ? '#e3f2fd' : 'transparent',
          color: isActive ? '#0d6efd' : '#333',
          whiteSpace: 'nowrap', // Prevents text wrapping during transition
          overflow: 'hidden'
        }}
      >
        <span className="icon-wrapper d-flex align-items-center justify-content-center" style={{ minWidth: '24px' }}>
          {icon}
        </span>

        {/* We use CSS opacity/width transition instead of conditional rendering for smoother effect */}
        <span
          className={`link-text ms-3 fw-medium ${isCollapsed ? 'opacity-0' : 'opacity-100'}`}
          style={{ transition: 'opacity 0.2s', display: isCollapsed ? 'none' : 'block' }}
        >
          {label}
        </span>
      </div>
    );

    const Content = isCollapsed ? (
      <OverlayTrigger
        placement="right"
        delay={{ show: 100, hide: 100 }}
        overlay={<Tooltip id={`tooltip-${label}`}>{label}</Tooltip>}
      >
        <div>{LinkContent}</div>
      </OverlayTrigger>
    ) : (
      LinkContent
    );

    return (
      <Link href={href} className="text-decoration-none text-dark">
        {Content}
      </Link>
    );
  };

  return (
    <div
      className={`admin-sidebar d-flex flex-column border-end bg-white shadow-sm ${isCollapsed ? 'collapsed' : ''}`}
      style={{ minHeight: '100vh' }} // Ensure sidebar is full height
    >
      {/* 1. HEADER */}
      <div className="sidebar-header d-flex align-items-center justify-content-between px-3 py-4 mb-3" style={{ height: '70px' }}>


        {/* If collapsed, center the logo icon alone if you want, or just the toggle button */}
        {isCollapsed && (
          <div className="mx-auto text-primary"><RiGalleryFill className="fs-4" /></div>
        )}

        <button
          className={`btn btn-link text-muted p-0 text-decoration-none toggle-btn d-flex justify-content-center ${!isCollapsed ? 'ms-auto' : 'mt-2 mx-auto'}`}
          onClick={toggleSidebar}
          style={{ width: '24px' }}
        >
          {isCollapsed ? <FiChevronRight size={20} /> : <FiChevronLeft size={20} />}
        </button>
      </div>

      {/* 2. NAVIGATION */}
      <Nav className="flex-column px-2 flex-grow-1">
        <SidebarLink icon={<FiHome size={20} />} label="Home" href="/admin" />
        <SidebarLink icon={<FiBox size={20} />} label="Products" href="/admin/Product" />
        <SidebarLink icon={<FiFileText size={20} />} label="Add Product" href="/admin/addNewProduct" />
        <SidebarLink icon={<BiCategory size={20} />} label="Categories" href="/admin/Category" />
        <SidebarLink icon={<FiPhone size={20} />} label="Leads" href="/admin/leads" />

        <div className="mt-auto mb-4 border-top pt-2">
          <button
            onClick={() => {
              if (window.confirm('Are you sure you want to logout?')) {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
                window.location.href = '/login';
              }
            }}
            className="btn btn-link text-decoration-none text-danger d-flex align-items-center px-3 py-2 w-100"
            style={{ width: '100%' }}
          >
            <span className="icon-wrapper d-flex align-items-center justify-content-center" style={{ minWidth: '24px' }}>
              <FiChevronLeft className="rotate-180" size={20} style={{ transform: 'rotate(180deg)' }} />
              {/* Using a placeholder icon or import a logout icon if available. 
                    I'll use existing imports or just text if icon is missing. 
                    Actually I see FiChevronLeft. I can't import new icons easily without checking installed icons. 
                    I'll check imports. FiHome, FiFileText, FiChevronRight, FiChevronLeft are imported. 
                    I will use FiChevronLeft as a 'Logout' icon (back arrow). */}
            </span>
            <span
              className={`link-text ms-3 fw-medium ${isCollapsed ? 'opacity-0' : 'opacity-100'}`}
              style={{ transition: 'opacity 0.2s', display: isCollapsed ? 'none' : 'block' }}
            >
              Logout
            </span>
          </button>
        </div>
      </Nav>
    </div >
  );
};

export default AdminSidebar;