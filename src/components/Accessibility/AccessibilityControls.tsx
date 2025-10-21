import React, { useState } from 'react';
import { Settings, Volume2, Eye, Type, Palette, Languages } from 'lucide-react';
import type { User } from '../../types';

interface AccessibilityControlsProps {
  user: User;
  onUpdatePreferences: (preferences: Partial<User['preferences']>) => void;
}

const AccessibilityControls: React.FC<AccessibilityControlsProps> = ({
  user,
  onUpdatePreferences
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'sw', name: 'Kiswahili', flag: '🇰🇪' },
    { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
  ];

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      setSpeaking(true);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = user.preferences.language === 'en' ? 'en-US' : 
                     user.preferences.language === 'es' ? 'es-ES' :
                     user.preferences.language === 'fr' ? 'fr-FR' :
                     user.preferences.language === 'sw' ? 'sw-KE' :
                     user.preferences.language === 'hi' ? 'hi-IN' : 'en-US';
      
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = () => setSpeaking(false);
      
      speechSynthesis.speak(utterance);
    }
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
      setSpeaking(false);
    }
  };

  const applyTheme = (theme: User['preferences']['theme']) => {
    const root = document.documentElement;
    
    switch (theme) {
      case 'dark':
        root.classList.add('dark');
        root.classList.remove('high-contrast');
        break;
      case 'high-contrast':
        root.classList.add('high-contrast');
        root.classList.remove('dark');
        break;
      default:
        root.classList.remove('dark', 'high-contrast');
    }
    
    onUpdatePreferences({ theme });
  };

  const applyFontSize = (fontSize: User['preferences']['fontSize']) => {
    const root = document.documentElement;
    
    switch (fontSize) {
      case 'small':
        root.style.fontSize = '14px';
        break;
      case 'large':
        root.style.fontSize = '18px';
        break;
      default:
        root.style.fontSize = '16px';
    }
    
    onUpdatePreferences({ fontSize });
  };

  return (
    <>
      {/* Accessibility Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 left-4 z-50 w-12 h-12 bg-teal-600 text-white rounded-full shadow-lg hover:bg-teal-700 transition-colors flex items-center justify-center"
        aria-label="Accessibility Settings"
      >
        <Settings className="w-6 h-6" />
      </button>

      {/* Voice Control Button */}
      {user.preferences.voiceAssist && (
        <button
          onClick={() => speaking ? stopSpeaking() : speakText('Voice assistance activated. Navigate using voice commands or screen reader.')}
          className={`fixed bottom-20 left-4 z-50 w-12 h-12 ${
            speaking ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'
          } text-white rounded-full shadow-lg transition-colors flex items-center justify-center`}
          aria-label={speaking ? 'Stop Speaking' : 'Start Voice Assistance'}
        >
          <Volume2 className={`w-6 h-6 ${speaking ? 'animate-pulse' : ''}`} />
        </button>
      )}

      {/* Accessibility Panel */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Accessibility Settings</h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-gray-600"
                  aria-label="Close"
                >
                  ×
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Language Selection */}
              <div>
                <div className="flex items-center space-x-2 mb-3">
                  <Languages className="w-5 h-5 text-gray-600" />
                  <h3 className="font-medium text-gray-900">Language</h3>
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => onUpdatePreferences({ language: lang.code as any })}
                      className={`flex items-center space-x-3 p-3 rounded-lg border transition-colors ${
                        user.preferences.language === lang.code
                          ? 'border-teal-500 bg-teal-50 text-teal-700'
                          : 'border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      <span className="text-xl">{lang.flag}</span>
                      <span className="font-medium">{lang.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Theme Selection */}
              <div>
                <div className="flex items-center space-x-2 mb-3">
                  <Palette className="w-5 h-5 text-gray-600" />
                  <h3 className="font-medium text-gray-900">Display Theme</h3>
                </div>
                <div className="space-y-2">
                  {[
                    { value: 'light', label: 'Light Theme', description: 'Standard light interface' },
                    { value: 'dark', label: 'Dark Theme', description: 'Easier on the eyes in low light' },
                    { value: 'high-contrast', label: 'High Contrast', description: 'Maximum contrast for better visibility' },
                  ].map((theme) => (
                    <button
                      key={theme.value}
                      onClick={() => applyTheme(theme.value as any)}
                      className={`w-full text-left p-3 rounded-lg border transition-colors ${
                        user.preferences.theme === theme.value
                          ? 'border-teal-500 bg-teal-50'
                          : 'border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      <div className="font-medium text-gray-900">{theme.label}</div>
                      <div className="text-sm text-gray-600">{theme.description}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Font Size */}
              <div>
                <div className="flex items-center space-x-2 mb-3">
                  <Type className="w-5 h-5 text-gray-600" />
                  <h3 className="font-medium text-gray-900">Text Size</h3>
                </div>
                <div className="space-y-2">
                  {[
                    { value: 'small', label: 'Small', sample: 'Sample text' },
                    { value: 'medium', label: 'Medium', sample: 'Sample text' },
                    { value: 'large', label: 'Large', sample: 'Sample text' },
                  ].map((size) => (
                    <button
                      key={size.value}
                      onClick={() => applyFontSize(size.value as any)}
                      className={`w-full text-left p-3 rounded-lg border transition-colors ${
                        user.preferences.fontSize === size.value
                          ? 'border-teal-500 bg-teal-50'
                          : 'border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      <div className="font-medium text-gray-900">{size.label}</div>
                      <div 
                        className="text-gray-600"
                        style={{ 
                          fontSize: size.value === 'small' ? '14px' : 
                                   size.value === 'large' ? '18px' : '16px' 
                        }}
                      >
                        {size.sample}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Voice Assistance */}
              <div>
                <div className="flex items-center space-x-2 mb-3">
                  <Volume2 className="w-5 h-5 text-gray-600" />
                  <h3 className="font-medium text-gray-900">Voice Assistance</h3>
                </div>
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={user.preferences.voiceAssist}
                    onChange={(e) => onUpdatePreferences({ voiceAssist: e.target.checked })}
                    className="w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500"
                  />
                  <div>
                    <div className="font-medium text-gray-900">Enable Voice Assistance</div>
                    <div className="text-sm text-gray-600">
                      Text-to-speech for navigation and content
                    </div>
                  </div>
                </label>
              </div>

              {/* Screen Reader Instructions */}
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Eye className="w-5 h-5 text-blue-600" />
                  <h4 className="font-medium text-blue-900">Screen Reader Support</h4>
                </div>
                <p className="text-sm text-blue-800">
                  This application is optimized for screen readers. All interactive elements 
                  include proper ARIA labels and keyboard navigation support.
                </p>
              </div>

              {/* Keyboard Shortcuts */}
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">Keyboard Shortcuts</h4>
                <div className="space-y-1 text-sm text-gray-600">
                  <div><kbd className="px-2 py-1 bg-white rounded border">Tab</kbd> Navigate forward</div>
                  <div><kbd className="px-2 py-1 bg-white rounded border">Shift+Tab</kbd> Navigate backward</div>
                  <div><kbd className="px-2 py-1 bg-white rounded border">Enter</kbd> Activate button/link</div>
                  <div><kbd className="px-2 py-1 bg-white rounded border">Esc</kbd> Close modal/menu</div>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-gray-200">
              <button
                onClick={() => setIsOpen(false)}
                className="w-full px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
              >
                Apply Settings
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AccessibilityControls;