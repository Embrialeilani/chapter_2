
import Link from 'next/link';


const Header = () => {
 return (
   <header className="z-9 bg-red-900 text-soft-white py-6 sticky top-0">
     <nav className="container mx-auto flex justify-between items-center">
       <Link href="/" className="text-2xl text-bold">
        𝐁𝐥𝐢𝐛𝐥𝐢𝐬𝐬𝐬 ⋆˚꩜｡
       </Link>
       <ul className="flex space-x-4">
         <li>
           <Link href="/" className="hover:text-red-950 font-bold">
             Home
           </Link>
         </li>
         <li>
           <Link href="/portofolio" className="hover:text-red-950 font-bold">
             Portfolio
           </Link>
         </li>
         <li>
           <Link href="/blog" className="hover:text-red-950 font-bold">
             Blog
           </Link>
         </li>
       </ul>
     </nav>
   </header>
 );
};


export default Header;

