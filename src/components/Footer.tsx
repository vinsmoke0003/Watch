export default function Footer() {
  return (
    <footer className="w-full bg-[#050505] text-white pt-32 pb-10 px-10 md:px-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-20 md:gap-10">
        
        {/* Brand */}
        <div className="flex flex-col gap-6 md:w-1/3">
           <h2 className="text-4xl font-monument tracking-widest">VINSMOKE</h2>
           <p className="font-jetbrains text-sm text-white/40 leading-loose max-w-sm uppercase tracking-wider">
             Pioneering zero-gravity horology and stealth technology. The intersection of secret research and haute couture.
           </p>
           <div className="flex gap-4 mt-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-vinsmoke-gold hover:text-vinsmoke-gold transition-colors">
                {/* Instagram Icon Placeholder */}
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.036 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334"/>
                </svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-vinsmoke-gold hover:text-vinsmoke-gold transition-colors">
                 <span className="font-monument text-xs pt-1">X</span>
              </a>
           </div>
        </div>

        {/* Links */}
        <div className="flex flex-wrap gap-20">
           
           <div className="flex flex-col gap-6">
              <h3 className="font-jetbrains text-vinsmoke-gold text-sm tracking-[0.3em] uppercase bold">Customer Care</h3>
              <ul className="flex flex-col gap-4 font-jetbrains text-sm text-white/60 lowercase tracking-wider">
                <li><a href="#" className="hover:text-electric-cyan transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-electric-cyan transition-colors">Shipping & Returns</a></li>
                <li><a href="#" className="hover:text-electric-cyan transition-colors">Warranty Info</a></li>
                <li><a href="#" className="hover:text-electric-cyan transition-colors">Service Centers</a></li>
                <li><a href="#" className="hover:text-electric-cyan transition-colors">FAQ</a></li>
              </ul>
           </div>

           <div className="flex flex-col gap-6">
              <h3 className="font-jetbrains text-vinsmoke-gold text-sm tracking-[0.3em] uppercase bold">Collections</h3>
              <ul className="flex flex-col gap-4 font-jetbrains text-sm text-white/60 lowercase tracking-wider">
                <li><a href="#" className="hover:text-electric-cyan transition-colors">Antigravity Core</a></li>
                <li><a href="#" className="hover:text-electric-cyan transition-colors">Obsidian Prime</a></li>
                <li><a href="#" className="hover:text-electric-cyan transition-colors">Ionized Limited</a></li>
                <li><a href="#" className="hover:text-electric-cyan transition-colors">Vault Archives</a></li>
              </ul>
           </div>

        </div>

      </div>

      <div className="max-w-7xl mx-auto mt-32 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-white/30 font-jetbrains text-xs tracking-widest uppercase">
         <p>© 2026 Vinsmoke Laboratories. All rights reserved.</p>
         <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
         </div>
      </div>
      
    </footer>
  );
}
