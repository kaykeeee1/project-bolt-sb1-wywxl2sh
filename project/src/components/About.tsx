import React from 'react';
import { Code, Coffee, Heart, Zap } from 'lucide-react';

const About = () => {
  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Sobre Mim
            </span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Sou um desenvolvedor apaixonado por tecnologia com mais de 3 anos de experiência 
                criando aplicações web modernas e eficientes. Especializado em React, Node.js e 
                tecnologias modernas de desenvolvimento.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Adoro transformar ideias complexas em soluções simples e elegantes. Estou sempre 
                buscando aprender novas tecnologias e melhorar minhas habilidades para entregar 
                o melhor resultado possível.
              </p>

              <div className="flex flex-wrap gap-4">
                <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                  React
                </span>
                <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
                  Node.js
                </span>
                <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                  TypeScript
                </span>
                <span className="px-4 py-2 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">
                  Python
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl hover:shadow-lg transition-shadow duration-300">
                <Code className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Clean Code</h3>
                <p className="text-gray-600 text-sm">Código limpo e bem estruturado</p>
              </div>

              <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl hover:shadow-lg transition-shadow duration-300">
                <Zap className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Performance</h3>
                <p className="text-gray-600 text-sm">Aplicações rápidas e otimizadas</p>
              </div>

              <div className="text-center p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl hover:shadow-lg transition-shadow duration-300">
                <Coffee className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Dedicação</h3>
                <p className="text-gray-600 text-sm">Comprometido com excelência</p>
              </div>

              <div className="text-center p-6 bg-gradient-to-br from-red-50 to-red-100 rounded-xl hover:shadow-lg transition-shadow duration-300">
                <Heart className="w-12 h-12 text-red-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Paixão</h3>
                <p className="text-gray-600 text-sm">Amor pelo que faço</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;