import React from 'react';

const Skills = () => {
  const technicalSkills = [
    { name: 'Hardware Troubleshooting', color: '#6B7280', level: 90 },
    { name: 'HTML', color: '#E34F26', level: 80 },
    { name: 'CSS', color: '#1572B6', level: 85 },
    { name: 'JavaScript', color: '#F7DF1E', level: 80 },
    { name: 'CSS Tailwind', color: '#3776AB', level: 85 },
    { name: 'React', color: '#61DAFB', level: 80 },
    { name: 'Manual Testing', color: '#EF4444', level: 85 },
  ];

  const professionalSkills = [
    { name: 'Creativity', level: 90 },
    { name: 'Communication', level: 80 },
    { name: 'Problem Solving', level: 80 },
    { name: 'Teamwork', level: 85 },
  ];

  return (
    <section className="my-16" id="skills">
      <h2 className="text-4xl font-bold text-center mb-12">
        My <span className="text-blue-500">Skills</span>
      </h2>

      <div className="px-4 md:px-16">
        <h3 className="text-2xl font-semibold mb-6">Technical Skills</h3>
        <div className="space-y-4">
          {technicalSkills.map((skill, index) => (
            <div key={index}>
              <div className="flex justify-between mb-1">
                <span>{skill.name}</span>
                <span>{skill.level}%</span>
              </div>
              <div className="w-full bg-gray-300 rounded-full h-4">
                <div className="h-4 rounded-full" style={{ width: `${skill.level}%`, backgroundColor: skill.color }}></div>
              </div>
            </div>
          ))}
        </div>

        <h3 className="text-2xl font-semibold mt-12 mb-6">Professional Skills</h3>
        <div className="grid md:grid-cols-4 gap-4">
          {professionalSkills.map((skill, index) => (
            <div key={index} className="text-center p-4 border rounded-lg shadow hover:shadow-lg transition">
              <div className="text-2xl font-bold mb-2">{skill.level}%</div>
              <div className="font-semibold">{skill.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
