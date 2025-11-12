// components/FooterWithDesign.tsx
const FooterWithDesign = () => {
  return (
    <div className="relative bg-white border-t border-gray-200 py-12">
      {/* Background Pattern - You can replace with your actual pattern image */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'url(/images/tea-pattern.png)', // Replace with your pattern image
          backgroundSize: '150px 150px',
          backgroundRepeat: 'repeat'
        }}
      ></div>
      
      {/* Footer Content */}
      <div className="container mx-auto px-4 relative z-10">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-8">
          
          {/* Learn Column */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-4 text-lg">Learn</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-green-800 transition-colors">Our Story</a></li>
              <li><a href="#" className="text-gray-600 hover:text-green-800 transition-colors">Our Team</a></li>
              <li><a href="#" className="text-gray-600 hover:text-green-800 transition-colors">Social Impact</a></li>
            </ul>
          </div>

          {/* Shop Column */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-4 text-lg">Shop</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-green-800 transition-colors">Teas</a></li>
              <li><a href="#" className="text-gray-600 hover:text-green-800 transition-colors">Gifts</a></li>
              <li><a href="#" className="text-gray-600 hover:text-green-800 transition-colors">Accessories</a></li>
              <li><a href="#" className="text-gray-600 hover:text-green-800 transition-colors">Sampler</a></li>
              <li><a href="#" className="text-gray-600 hover:text-green-800 transition-colors">Bulk Orders</a></li>
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-4 text-lg">Support</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-green-800 transition-colors">Inner Circle</a></li>
              <li><a href="#" className="text-gray-600 hover:text-green-800 transition-colors">Shipping</a></li>
              <li><a href="#" className="text-gray-600 hover:text-green-800 transition-colors">FAQs</a></li>
              <li><a href="#" className="text-gray-600 hover:text-green-800 transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-gray-600 hover:text-green-800 transition-colors">Returns & Exchanges</a></li>
            </ul>
          </div>

          {/* My Account Column */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-4 text-lg">My Account</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-green-800 transition-colors">Account</a></li>
              <li><a href="#" className="text-gray-600 hover:text-green-800 transition-colors">Orders</a></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-4 text-lg">Sign-Up For Newsletter</h4>
            <div className="space-y-4">
              <div>
                <h5 className="text-gray-700 mb-2">E-mail</h5>
                <div className="flex">
                  <input 
                    type="email" 
                    placeholder="Enter your email"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                  <button className="bg-green-800 text-white px-4 py-2 rounded-r-lg hover:bg-green-700 transition-colors font-medium">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-300 pt-8">
          {/* Legal Links */}
          <div className="flex flex-wrap justify-center gap-6 mb-4">
            <a href="#" className="text-gray-600 hover:text-green-800 transition-colors text-sm">
              Privacy Policy
            </a>
            <span className="text-gray-400">|</span>
            <a href="#" className="text-gray-600 hover:text-green-800 transition-colors text-sm">
              Terms & Conditions
            </a>
          </div>
          
          {/* Copyright */}
          <div className="text-center">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Vahdam India. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FooterWithDesign;