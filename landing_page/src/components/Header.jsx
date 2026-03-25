import React, { useState } from 'react'
import { Menu, X } from "lucide-react";
import Logo from '../assets/logo.png'

export default function Header() {
    const [open, setOpen] = useState(false)

    return (
        <header className="w-full flex items-center justify-around p-4 bg-violet-600 shadow-md relative">
            <div className="logo-area">
                <img src={Logo} alt="Logo" style={{width: '40px', height: '40px'}}/>
            </div>
            
            <ul className="hidden md:flex gap-8 text-sm font-medium tracking-wide uppercase text-white">
                <li><a href="#home">Início</a></li>
                <li><a href="#about">Sobre</a></li>
                <li><a href="#services">Serviços</a></li>
                <li><a href="#whoweare">Quem Somos</a></li>
            </ul>
            
            <button className="btn-talk">Fale Conosco</button>

            <button
                onClick={() => setOpen(!open)}
                className="md:hidden p-2 hover:opacity-80 transition-opacity"
                aria-label="Menu"
                >
                {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Mobile menu */}
            <div className={`absolute top-full left-0 bg-violet-600 w-full md:hidden overflow-hidden transition-all duration-300 ease-in-out ${open ? "max-h-80 opacity-100" : "max-h-0 opacity-0"}`}>
                <div className="flex flex-col gap-4 px-6 pb-6 text-sm font-medium tracking-wide">
                    <a href="#" className="hover:opacity-80 transition-opacity py-1">HOME</a>
                    <a href="#" className="hover:opacity-80 transition-opacity py-1">SOBRE</a>
                    <a href="#" className="hover:opacity-80 transition-opacity py-1">SERVIÇOS</a>
                    <a href="#" className="hover:opacity-80 transition-opacity py-1">QUEM SOMOS</a>
                </div>
            </div>
        </header>
    )

}