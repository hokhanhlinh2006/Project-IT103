import React, { useState } from "react";

const Navbar: React.FC = () => {
  const [openDropdown, setOpenDropdown] = useState(false);

  return (
    <nav>
      <ul className="flex gap-6">
        <li><a href="/" className="hover:text-blue-500">Trang chủ</a></li>
        <li><a href="/about" className="hover:text-blue-500">Giới thiệu</a></li>

        {/* menu đa cấp */}
        <li className="relative">
          <button
            onClick={() => setOpenDropdown(!openDropdown)}
            className="hover:text-blue-500"
          >
            Danh mục ⬇
          </button>
          {openDropdown && (
            <ul className="absolute left-0 mt-2 bg-white shadow-md border rounded">
              <li><a href="/category/tech" className="block px-4 py-2 hover:bg-gray-100">Công nghệ</a></li>
              <li><a href="/category/life" className="block px-4 py-2 hover:bg-gray-100">Đời sống</a></li>
              <li><a href="/category/sport" className="block px-4 py-2 hover:bg-gray-100">Thể thao</a></li>
            </ul>
          )}
        </li>
        <li><a href="/contact" className="hover:text-blue-500">Liên hệ</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
