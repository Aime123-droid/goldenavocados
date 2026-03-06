import { useLanguage } from '../context/LanguageContext'
import { X, Globe } from 'lucide-react'

const languages = [
  { code: 'rw', name: 'Kinyarwanda', flag: '🇷🇼' },
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'sw', name: 'Kiswahili', flag: '🇹🇿' },
]

function LanguagePopup() {
  const { showPopup, setShowPopup, changeLanguage, t } = useLanguage()

  if (!showPopup) return null

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)' }}
    >
      <div 
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 overflow-hidden animate-fade-in"
        style={{ animation: 'fadeIn 0.5s ease-out' }}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-green-700 p-6 text-center">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Globe className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">
            {t('selectLanguage')}
          </h2>
          <p className="text-green-100">
            {t('chooseLanguage')}
          </p>
        </div>

        {/* Language Options */}
        <div className="p-6">
          <div className="space-y-3">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => changeLanguage(lang.code)}
                className="w-full flex items-center gap-4 p-4 rounded-xl border-2 border-green-100 hover:border-green-600 hover:bg-green-50 transition-all duration-200 group"
              >
                <span className="text-2xl">{lang.flag}</span>
                <span className="text-lg font-semibold text-green-800 group-hover:text-green-700">
                  {lang.name}
                </span>
                <svg 
                  className="w-5 h-5 text-green-400 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ))}
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={() => setShowPopup(false)}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-colors"
        >
          <X className="w-5 h-5 text-white" />
        </button>
      </div>
    </div>
  )
}

export default LanguagePopup
