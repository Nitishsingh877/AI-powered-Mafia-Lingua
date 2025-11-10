import { useState, useEffect } from 'react';
import { ArrowRightLeft, Copy, Volume2, Loader, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios';

const Translator = () => {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [fromLanguage, setFromLanguage] = useState('English');
  const [toLanguage, setToLanguage] = useState('Spanish');
  const [loading, setLoading] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);

  const languages = [
    'English', 'Spanish', 'French', 'German', 'Italian', 'Portuguese', 'Russian',
    'Chinese', 'Japanese', 'Korean', 'Arabic', 'Hindi', 'Dutch', 'Swedish',
    'Norwegian', 'Danish', 'Finnish', 'Polish', 'Czech', 'Hungarian', 'Romanian',
    'Bulgarian', 'Croatian', 'Serbian', 'Slovak', 'Slovenian', 'Estonian',
    'Latvian', 'Lithuanian', 'Greek', 'Turkish', 'Hebrew', 'Thai', 'Vietnamese',
    'Indonesian', 'Malay', 'Filipino', 'Swahili', 'Afrikaans', 'Zulu'
  ];

  useEffect(() => {
    const savedFavorites = localStorage.getItem('mafialingua-favorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  const handleTranslate = async () => {
    if (!inputText.trim()) return;
    
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:8080/api/translate', {
        text: inputText,
        fromLanguage,
        toLanguage
      });
      setOutputText(response.data.translatedText);
    } catch (error) {
      console.error('Translation error:', error);
      setOutputText('Translation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSwapLanguages = () => {
    setFromLanguage(toLanguage);
    setToLanguage(fromLanguage);
    setInputText(outputText);
    setOutputText(inputText);
  };

  const handleDetectLanguage = async () => {
    if (!inputText.trim()) return;
    
    try {
      const response = await axios.post('http://localhost:8080/api/translate/detect', {
        text: inputText
      });
      setFromLanguage(response.data.detectedLanguage);
      setToLanguage(response.data.detectedLanguage === 'English' ? 'Spanish' : 'English');
    } catch (error) {
      console.error('Language detection error:', error);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  const addToFavorites = () => {
    if (!inputText.trim() || !outputText.trim()) return;
    
    const favorite = {
      id: Date.now(),
      inputText,
      outputText,
      fromLanguage,
      toLanguage,
      timestamp: new Date().toISOString()
    };
    
    const newFavorites = [favorite, ...favorites.slice(0, 9)]; // Keep only 10 favorites
    setFavorites(newFavorites);
    localStorage.setItem('mafialingua-favorites', JSON.stringify(newFavorites));
  };

  const loadFavorite = (favorite) => {
    setInputText(favorite.inputText);
    setOutputText(favorite.outputText);
    setFromLanguage(favorite.fromLanguage);
    setToLanguage(favorite.toLanguage);
    setShowFavorites(false);
  };

  const removeFavorite = (id) => {
    const newFavorites = favorites.filter(fav => fav.id !== id);
    setFavorites(newFavorites);
    localStorage.setItem('mafialingua-favorites', JSON.stringify(newFavorites));
  };

  const playAudio = async (text, language) => {
    if (!text.trim()) return;
    
    try {
      const response = await axios.post('http://localhost:8080/api/speech/tts', {
        text,
        language
      }, {
        responseType: 'blob'
      });
      
      const audioBlob = new Blob([response.data], { type: 'audio/mpeg' });
      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);
      audio.play();
    } catch (error) {
      console.error('TTS error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">AI Language Translator</h1>
          <p className="text-xl text-gray-600">Instant translation between English and Spanish</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-xl p-8"
        >
          {/* Language Selection */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <select
                value={fromLanguage}
                onChange={(e) => setFromLanguage(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                {languages.map(lang => (
                  <option key={lang} value={lang}>{lang}</option>
                ))}
              </select>
              <button
                onClick={handleDetectLanguage}
                className="px-4 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Auto-detect
              </button>
              <button
                onClick={() => setShowFavorites(!showFavorites)}
                className="px-4 py-2 text-sm bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
              >
                Favorites ({favorites.length})
              </button>
            </div>

            <motion.button
              whileHover={{ rotate: 180 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSwapLanguages}
              className="p-3 bg-red-100 text-red-600 rounded-full hover:bg-red-200 transition-colors"
            >
              <ArrowRightLeft className="w-5 h-5" />
            </motion.button>

            <select
              value={toLanguage}
              onChange={(e) => setToLanguage(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            >
              {languages.map(lang => (
                <option key={lang} value={lang}>{lang}</option>
              ))}
            </select>
          </div>

          {/* Translation Interface */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Input Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">{fromLanguage}</h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => copyToClipboard(inputText)}
                    className="p-2 text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => playAudio(inputText, fromLanguage)}
                    className="p-2 text-gray-500 hover:text-blue-600 transition-colors"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Enter text to translate..."
                className="w-full h-40 p-4 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>

            {/* Output Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">{toLanguage}</h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => copyToClipboard(outputText)}
                    className="p-2 text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                  <button
                    onClick={addToFavorites}
                    disabled={!inputText.trim() || !outputText.trim()}
                    className="p-2 text-gray-500 hover:text-red-600 transition-colors disabled:opacity-50"
                  >
                    <Heart className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => playAudio(outputText, toLanguage)}
                    className="p-2 text-gray-500 hover:text-blue-600 transition-colors"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="w-full h-40 p-4 bg-gray-50 border border-gray-300 rounded-lg overflow-y-auto">
                {loading ? (
                  <div className="flex items-center justify-center h-full">
                    <Loader className="w-6 h-6 animate-spin text-red-600" />
                  </div>
                ) : (
                  <p className="text-gray-900">{outputText || 'Translation will appear here...'}</p>
                )}
              </div>
            </div>
          </div>

          {/* Translate Button */}
          <div className="mt-6 text-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleTranslate}
              disabled={loading || !inputText.trim()}
              className="px-8 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? 'Translating...' : 'Translate'}
            </motion.button>
          </div>

          {/* Favorites Panel */}
          {showFavorites && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 bg-gray-50 rounded-lg p-6"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Favorite Translations</h3>
              {favorites.length === 0 ? (
                <p className="text-gray-500 text-center py-4">No favorites yet. Add some translations to your favorites!</p>
              ) : (
                <div className="space-y-3 max-h-60 overflow-y-auto">
                  {favorites.map((favorite) => (
                    <div key={favorite.id} className="bg-white p-4 rounded-lg border border-gray-200">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex-1">
                          <div className="text-sm text-gray-500 mb-1">
                            {favorite.fromLanguage} → {favorite.toLanguage}
                          </div>
                          <div className="font-medium text-gray-900 mb-1">{favorite.inputText}</div>
                          <div className="text-gray-700">{favorite.outputText}</div>
                        </div>
                        <div className="flex gap-2 ml-4">
                          <button
                            onClick={() => loadFavorite(favorite)}
                            className="px-3 py-1 text-xs bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors"
                          >
                            Load
                          </button>
                          <button
                            onClick={() => removeFavorite(favorite.id)}
                            className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                      <div className="text-xs text-gray-400">
                        {new Date(favorite.timestamp).toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Translator;