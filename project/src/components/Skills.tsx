import React from 'react';

const Skills = () => {
  const skills = [
    { name: 'React/Next.js', level: 90, color: 'bg-blue-500' },
    { name: 'TypeScript', level: 85, color: 'bg-blue-600' },
    { name: 'Node.js/Express', level: 88, color: 'bg-green-500' },
    { name: 'Python/Django', level: 80, color: 'bg-yellow-500' },
    { name: 'PostgreSQL/MongoDB', level: 75, color: 'bg-purple-500' },
    { name: 'Docker/DevOps', level: 72, color: 'bg-indigo-500' }
  ];

  return (
    <section id="habilidades" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Minhas Habilidades
            </span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-lg font-semibold text-gray-800">{skill.name}</h3>
                  <span className="text-sm font-medium text-gray-600">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full ${skill.color} transition-all duration-1000 ease-out`}
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Estou sempre aprendendo e me atualizando com as últimas tecnologias do mercado. 
              Acredito no aprendizado contínuo e na importância de se manter atualizado em um 
              setor que evolui tão rapidamente.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;