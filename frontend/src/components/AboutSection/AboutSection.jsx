import React from 'react';
import { Award, BookOpen, Users, Building } from 'lucide-react';

const AboutSection = ({ t, lang }) => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="bg-gradient-to-br from-white to-blue-50 rounded-3xl shadow-2xl p-8 md:p-16 border-2 border-blue-100">
        <h2 className="text-5xl font-black mb-8 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
          {t.nav.about}
        </h2>

        {/* Тарых */}
        <div className="mb-12">
          <div className="flex items-center space-x-3 mb-4">
            <Building className="w-8 h-8 text-blue-600" />
            <h3 className="text-3xl font-bold text-gray-800">
              {lang === 'kgz' && 'Тарых'}
              {lang === 'eng' && 'History'}
              {lang === 'ru' && 'История'}
            </h3>
          </div>
          <div className="space-y-4 text-lg text-gray-700">
            <p>{t.about.history}</p>
            <p>{t.about.building}</p>
            <p>{t.about.additional}</p>
          </div>
        </div>

        {/* Статистика */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border-2 border-blue-100">
            <Users className="w-12 h-12 text-blue-600 mb-3" />
            <div className="text-4xl font-black text-blue-600">5335</div>
            <div className="text-gray-700 font-semibold mt-2">{t.about.totalStudents}</div>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-100">
            <BookOpen className="w-12 h-12 text-purple-600 mb-3" />
            <div className="text-4xl font-black text-purple-600">139</div>
            <div className="text-gray-700 font-semibold mt-2">{t.about.classes}</div>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-100">
            <Award className="w-12 h-12 text-green-600 mb-3" />
            <div className="text-4xl font-black text-green-600">87</div>
            <div className="text-gray-700 font-semibold mt-2">
              {lang === 'kgz' && 'Жыл тажрыйба'}
              {lang === 'eng' && 'Years Experience'}
              {lang === 'ru' && 'Лет опыта'}
            </div>
          </div>
        </div>

        {/* Окуучулар бөлүнүшү */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 border-2 border-blue-100 hover:scale-105 transition-transform">
            <div className="text-6xl mb-3">📚</div>
            <div className="text-3xl font-black text-blue-600 mb-2">2218</div>
            <div className="text-gray-700 font-semibold">{t.about.primary}</div>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border-2 border-purple-100 hover:scale-105 transition-transform">
            <div className="text-6xl mb-3">🎓</div>
            <div className="text-3xl font-black text-purple-600 mb-2">3117</div>
            <div className="text-gray-700 font-semibold">{t.about.secondary}</div>
          </div>
        </div>

        {/* Биз менен кошулуңуз */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl p-10 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0 md:mr-8">
              <h3 className="text-3xl font-black mb-3">
                {lang === 'kgz' && '🎓 Биздин мектепке кош келиңиздер!'}
                {lang === 'eng' && '🎓 Welcome to our school!'}
                {lang === 'ru' && '🎓 Добро пожаловать в нашу школу!'}
              </h3>
              <p className="text-lg opacity-90 mb-4">
                {lang === 'kgz' && 'Биз ар бир окуучунун келечегин курууга жардам берүүгө даярбыз. Заманбап жабдуулар, тажрыйбалуу мугалимдер жана жылуу атмосфера менен камсыздайбыз.'}
                {lang === 'eng' && 'We are ready to help build the future of every student. We provide modern equipment, experienced teachers and a warm atmosphere.'}
                {lang === 'ru' && 'Мы готовы помочь построить будущее каждого ученика. Обеспечиваем современным оборудованием, опытными учителями и тёплой атмосферой.'}
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center space-x-2">
                  <div className="bg-white/20 p-2 rounded-lg">
                    <Building className="w-5 h-5" />
                  </div>
                  <span className="font-semibold">
                    {lang === 'kgz' && 'Заманбап имараттар'}
                    {lang === 'eng' && 'Modern buildings'}
                    {lang === 'ru' && 'Современные здания'}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="bg-white/20 p-2 rounded-lg">
                    <Users className="w-5 h-5" />
                  </div>
                  <span className="font-semibold">
                    {lang === 'kgz' && 'Квалификациялуу кадрлар'}
                    {lang === 'eng' && 'Qualified staff'}
                    {lang === 'ru' && 'Квалифицированные кадры'}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="bg-white/20 p-2 rounded-lg">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="font-semibold">
                    {lang === 'kgz' && 'Жогорку жыйынтыктар'}
                    {lang === 'eng' && 'High results'}
                    {lang === 'ru' && 'Высокие результаты'}
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;