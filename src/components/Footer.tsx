export default function Footer() {
  return (
    <footer className="bg-accent text-white py-16 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="text-2xl font-bold tracking-tight mb-4 text-lime-400">TERMINAL</div>
            <p className="text-sm text-gray-400">
              The new industry standard in yard operations.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-white">Product</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-lime-400">SmartYard™</a></li>
              <li><a href="#" className="hover:text-lime-400">YMS</a></li>
              <li><a href="#" className="hover:text-lime-400">Hardware</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-white">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-lime-400">About Us</a></li>
              <li><a href="#" className="hover:text-lime-400">Careers</a></li>
              <li><a href="#" className="hover:text-lime-400">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-white">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-lime-400">Blog</a></li>
              <li><a href="#" className="hover:text-lime-400">Case Studies</a></li>
              <li><a href="#" className="hover:text-lime-400">ROI Calculator</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Terminal Industries. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
