import React from 'react';
import { Trophy, Medal, Award, Star } from 'lucide-react';

const AchievementsSection = ({ t, lang }) => {
  const olympiadData = [
    {
      year: '2022-2023',
      district: 21,
      city: 6,
      republican: 1
    },
    {
      year: '2023-2024',
      district: 26,
      city: 4,
      republican: 1
    },
    {
      year: '2024-2025',
      district: 20,
      city: 1,
      republican: 0
    }
  ];

  const ortData = [
    {
      year: '2022-2023',
      golden: 1,
      highScore: 5
    },
    {
      year: '2023-2024',
      golden: 0,
      highScore: 7
    },
    {
      year: '2024-2025',
      golden: 1,
      highScore: 6
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-16 border-2 border-blue-100">
        <h2 className="text-5xl font-black mb-12 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent text-center">
          {t.achievements.title}
        </h2>

        {/* Олимпиадалар */}
        <div className="mb-16">
          <div className="flex items-center justify-center space-x-3 mb-8">
            <Trophy className="w-12 h-12 text-yellow-500" />
            <h3 className="text-4xl font-bold text-gray-800">{t.achievements.olympiad}</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
                  <th className="p-4 text-left rounded-tl-xl">
                    {lang === 'kgz' && 'Окуу жылы'}
                    {lang === 'eng' && 'Academic Year'}
                    {lang === 'ru' && 'Учебный год'}
                  </th>
                  <th className="p-4 text-center">{t.achievements.district}</th>
                  <th className="p-4 text-center">{t.achievements.city}</th>
                  <th className="p-4 text-center rounded-tr-xl">{t.achievements.republican}</th>
                </tr>
              </thead>
              <tbody>
                {olympiadData.map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-blue-50' : 'bg-white'}>
                    <td className="p-4 font-bold text-gray-800 border-b border-blue-100">{row.year}</td>
                    <td className="p-4 text-center font-semibold text-blue-600 border-b border-blue-100">
                      {row.district}
                      {lang === 'kgz' && ' окуучу'}
                      {lang === 'eng' && ' students'}
                      {lang === 'ru' && ' учеников'}
                    </td>
                    <td className="p-4 text-center font-semibold text-purple-600 border-b border-blue-100">
                      {row.city}
                      {lang === 'kgz' && ' окуучу'}
                      {lang === 'eng' && ' students'}
                      {lang === 'ru' && ' учеников'}
                    </td>
                    <td className="p-4 text-center font-semibold text-green-600 border-b border-blue-100">
                      {row.republican}
                      {lang === 'kgz' && ' окуучу'}
                      {lang === 'eng' && ' student'}
                      {lang === 'ru' && ' ученик'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ОРТ жыйынтыктары */}
        <div>
          <div className="flex items-center justify-center space-x-3 mb-8">
            <Award className="w-12 h-12 text-blue-500" />
            <h3 className="text-4xl font-bold text-gray-800">{t.achievements.ort}</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                  <th className="p-4 text-left rounded-tl-xl">
                    {lang === 'kgz' && 'Окуу жылы'}
                    {lang === 'eng' && 'Academic Year'}
                    {lang === 'ru' && 'Учебный год'}
                  </th>
                  <th className="p-4 text-center">{t.achievements.golden}</th>
                  <th className="p-4 text-center rounded-tr-xl">{t.achievements.highScore}</th>
                </tr>
              </thead>
              <tbody>
                {ortData.map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-purple-50' : 'bg-white'}>
                    <td className="p-4 font-bold text-gray-800 border-b border-purple-100">{row.year}</td>
                    <td className="p-4 text-center border-b border-purple-100">
                      <div className="flex items-center justify-center space-x-2">
                        <Medal className="w-6 h-6 text-yellow-500" />
                        <span className="font-bold text-2xl text-yellow-600">{row.golden}</span>
                      </div>
                    </td>
                    <td className="p-4 text-center border-b border-purple-100">
                      <div className="flex items-center justify-center space-x-2">
                        <Star className="w-6 h-6 text-blue-500" />
                        <span className="font-bold text-2xl text-blue-600">{row.highScore}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Жалпы статистика */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-2xl p-8 border-2 border-yellow-100 text-center">
            <Medal className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
            <div className="text-4xl font-black text-yellow-600 mb-2">2</div>
            <div className="text-gray-700 font-semibold">
              {lang === 'kgz' && 'Алтын сертификат'}
              {lang === 'eng' && 'Golden Certificates'}
              {lang === 'ru' && 'Золотых сертификатов'}
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 border-2 border-blue-100 text-center">
            <Star className="w-16 h-16 text-blue-500 mx-auto mb-4" />
            <div className="text-4xl font-black text-blue-600 mb-2">18</div>
            <div className="text-gray-700 font-semibold">
              {lang === 'kgz' && 'Жогорку балл'}
              {lang === 'eng' && 'High Scores'}
              {lang === 'ru' && 'Высоких баллов'}
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border-2 border-green-100 text-center">
            <Trophy className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <div className="text-4xl font-black text-green-600 mb-2">78</div>
            <div className="text-gray-700 font-semibold">
              {lang === 'kgz' && 'Олимпиада жеңүүчүлөрү'}
              {lang === 'eng' && 'Olympiad Winners'}
              {lang === 'ru' && 'Победителей олимпиад'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;