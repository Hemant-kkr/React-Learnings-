function Header() {
   return(
      <header className="bg-blue-600 text-white p-6">
      <h1 className="text-3xl font-bold mb-4">Welcome to React Learning</h1>
      <nav>
        <ul className="flex space-x-6">
          <li className="hover:text-gray-200 cursor-pointer">Home</li>
          <li className="hover:text-gray-200 cursor-pointer">Blog</li>
          <li className="hover:text-gray-200 cursor-pointer">About Us</li>
          <li className="hover:text-gray-200 cursor-pointer">Contact Us</li>
          <li className="hover:text-gray-200 cursor-pointer">Gallery</li>
        </ul>
      </nav>
    </header>
   )
}

export default Header;