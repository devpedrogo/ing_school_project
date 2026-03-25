import React from 'react';
import { MoveRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="py-0 bg-violet-600 flex h-137 items-center justify-center text-white">
      <div className="container mx-auto px-6 pl-35 text-left">
        <h1 className="text-5xl font-bold text-white mb-4 font-sans">Destrave sua fala 
        com aulas on-line 
        personalizadas e 
        com foco 
        na prática
        </h1>
        <p className="text-lg text-white mb-8">Em aulas de apenas 30 minutos por dia você destrava 
a prática do inglês de forma natural e eficiente</p>
        <button className="bg-white text-red-600 flex row gap-6 px-6 py-3 rounded-full hover:bg-red-600 hover:text-white transition duration-300 cursor-pointer">
          <a href="#services">Quero destravar meu inglês</a>
          <MoveRight />
        </button>
      </div>
      <div className="container mx-auto px-6 mt-12 h-64 rounded-lg flex items-center justify-center">
        {/* Placeholder para imagem ou ilustração */}
      </div>
    </section>
  )
}