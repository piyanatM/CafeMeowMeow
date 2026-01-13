import React from 'react';

const About: React.FC = () => (
    <div className="p-6 rounded-md transition-colors
               bg-[url('https://i.pinimg.com/originals/75/21/18/7521185098d195ccff0a2d4d15363668.gif')] shadow-lg bg-cover bg-center bg-no-repeat">
                
        <h1 className="p-4 rounded-md transition-colors
               text-orange-800 bg-white shadow-lg bg-cover bg-center bg-no-repeat border border-white border-6 text-3xl font-bold font-mono mb-4 text-orange-900 flex items-center whitespace-nowrap">
                About
                <img 
            src="https://i.pinimg.com/originals/7b/52/2f/7b522f38a050baa36b37bdb227b5b3cd.gif"
            className="h-10 w-10 object-contain ml-4"
        /></h1>
        <p className="p-2 rounded-md transition-colors
               text-orange-800 bg-white shadow-lg bg-cover bg-center bg-no-repeat border border-white border-6 mb-4 font-mono text-orange-900 " >This is a simple Cafe Management application built with React, TypeScript, Redux Toolkit, and Tailwind CSS. It allows you to manage menu items (add, list, edit, and delete).
            </p>
    </div>
);
export default About;