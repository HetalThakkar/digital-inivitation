// src/components/layout/NavDropdown.tsx
'use client';

import Link from 'next/link';
import { Upload } from 'lucide-react';

interface NavDropdownProps {
  columns: {
    heading: string;
    headingPath?: string;
    links: { name: string; path: string }[];
  }[];
  uploadSection?: boolean;
}

export default function NavDropdown({ columns, uploadSection }: NavDropdownProps) {
  return (
    <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-white rounded-lg shadow-2xl p-6 z-50">
      <div className="grid grid-cols-5 gap-6 min-w-[600px] max-w-[800px]">
        {columns.map((column, index) => (
         <div key={index}>
           {column.headingPath ? (
             <Link 
               href={column.headingPath}
               className="font-semibold text-sm mb-3 text-gray-900 hover:text-purple-600 block"
             >
               {column.heading}
             </Link>
           ) : (
             <h3 className="font-semibold text-sm mb-3 text-gray-900">
               {column.heading}
             </h3>
           )}
           <ul className="space-y-1.5">
             {column.links.map((link) => (
               <li key={link.path}>
                 <Link
                   href={link.path}
                   className="text-sm text-gray-600 hover:text-purple-600 block py-0.5"
                 >
                   {link.name}
                 </Link>
               </li>
             ))}
           </ul>
         </div>
       ))}
      </div>
      
      {uploadSection && (
        <div className="mt-6 pt-6 flex items-center justify-center">
          <Link
            href="/upload"
            className="flex items-center gap-2 text-sm text-purple-600 hover:text-purple-700 font-medium"
          >
            <Upload className="w-4 h-4" />
            <span>Upload your own</span>
          </Link>
        </div>
      )}
    </div>
  );
}