import React from 'react';
import { Users, BookOpen, Globe, Heart } from 'lucide-react';

const LeadershipSection = ({ t, lang }) => {
  const leadership = {
    academic: [
      'Элетенова Э. К.',
      'Турсункулова З. М.',
      'Такенбаева Ж. Э.'
    ],
    educational: [
      'Тюлебаева С. К.',
      'Чыналиева Г. К.',
      'Курманалиева М. Б.',
      'Акоева Т. А.'
    ],
    language: [
      'Шайыкова М. Б.',
      'Бегимкулова А. Б.'
    ],
    social: ['Досматова А. Ж.']
  };

  const teachers = [
    { icon: Users, label: t.teachers.total, value: '200', color: 'from-blue-500 to-cyan-500' },
    { icon: BookOpen, label: t.teachers.methodical, value: '8', color: 'from-purple-500 to-pink-500' },
    { icon: Heart, label: t.teachers.honored, value: '1', color: 'from-red-500 to-rose-500' },
    { icon: Users, label: t.teachers.excellent, value: '26', color: 'from-green-500 to-emerald-500' },
    { icon: Globe, label: t.teachers.certificates, value: '50', color: 'from-orange-500 to-amber-500' },
    { icon: BookOpen, label: t.teachers.aspirant, value: '1', color: 'from-indigo-500 to-purple-500' },
    { icon: Users, label: t.teachers.master, value: '10', color: 'from-pink-500 to-rose-500' },
    { icon: BookOpen, label: t.teachers.higher, value: '175', color: 'from-blue-600 to-cyan-600' }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      {/* Жетекчилик */}
      <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border-2 border-blue-100 mb-12">
        <h2 className="text-5xl font-black mb-10 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
          {t.leadership.title}
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Окуу иштери */}
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border-2 border-blue-100">
            <div className="flex items-center space-x-3 mb-4">
              <BookOpen className="w-8 h-8 text-blue-600" />
              <h3 className="text-xl font-bold text-gray-800">{t.leadership.academic}</h3>
            </div>
            <ul className="space-y-2">
              {leadership.academic.map((name, idx) => (
                <li key={idx} className="text-gray-700 font-medium">• {name}</li>
              ))}
            </ul>
          </div>

          {/* Тарбия иштери */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-100">
            <div className="flex items-center space-x-3 mb-4">
              <Heart className="w-8 h-8 text-purple-600" />
              <h3 className="text-xl font-bold text-gray-800">{t.leadership.educational}</h3>
            </div>
            <ul className="space-y-2">
              {leadership.educational.map((name, idx) => (
                <li key={idx} className="text-gray-700 font-medium">• {name}</li>
              ))}
            </ul>
          </div>

          {/* Мамлекеттик тил */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-100">
            <div className="flex items-center space-x-3 mb-4">
              <Globe className="w-8 h-8 text-green-600" />
              <h3 className="text-xl font-bold text-gray-800">{t.leadership.language}</h3>
            </div>
            <ul className="space-y-2">
              {leadership.language.map((name, idx) => (
                <li key={idx} className="text-gray-700 font-medium">• {name}</li>
              ))}
            </ul>
          </div>

          {/* Соц.педагог */}
          <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-6 border-2 border-orange-100">
            <div className="flex items-center space-x-3 mb-4">
              <Users className="w-8 h-8 text-orange-600" />
              <h3 className="text-xl font-bold text-gray-800">{t.leadership.socialPed}</h3>
            </div>
            <ul className="space-y-2">
              {leadership.social.map((name, idx) => (
                <li key={idx} className="text-gray-700 font-medium">• {name}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Мугалимдер статистикасы */}
      <div className="bg-gradient-to-br from-white to-blue-50 rounded-3xl shadow-2xl p-8 md:p-12 border-2 border-blue-100">
        <h2 className="text-4xl font-black mb-8 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
          {lang === 'kgz' && 'Мугалимдер жамааты'}
          {lang === 'eng' && 'Teaching Staff'}
          {lang === 'ru' && 'Педагогический коллектив'}
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {teachers.map((item, idx) => (
            <div key={idx} className="group relative">
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} rounded-2xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity`} />
              <div className="relative bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2">
                <item.icon className={`w-10 h-10 mb-3 mx-auto bg-gradient-to-br ${item.color} bg-clip-text text-transparent`} />
                <div className={`text-3xl font-black bg-gradient-to-br ${item.color} bg-clip-text text-transparent mb-2`}>
                  {item.value}
                </div>
                <div className="text-gray-600 text-sm font-semibold">{item.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LeadershipSection;