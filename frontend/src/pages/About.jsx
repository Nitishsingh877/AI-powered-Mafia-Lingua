import { Languages, Target, Zap, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-gradient-to-br from-red-600 to-red-800 text-white py-20"
      >
        <div className="max-w-4xl mx-auto text-center px-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Languages className="w-16 h-16 mx-auto mb-6" />
          </motion.div>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-5xl font-bold mb-6"
          >
            About MafiaLingua
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-red-100"
          >
            Breaking down language barriers with AI-powered translation technology
          </motion.p>
        </div>
      </motion.div>

      {/* Mission Section */}
      <div className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              To make communication effortless across languages by providing instant, 
              accurate translations powered by cutting-edge AI technology.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center p-8 bg-white rounded-xl shadow-sm border border-gray-200"
            >
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Accessibility</h3>
              <p className="text-gray-600">
                Making translation services available to everyone, anywhere, anytime.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center p-8 bg-white rounded-xl shadow-sm border border-gray-200"
            >
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Speed</h3>
              <p className="text-gray-600">
                Lightning-fast translations that keep up with the pace of conversation.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-center p-8 bg-white rounded-xl shadow-sm border border-gray-200"
            >
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Community</h3>
              <p className="text-gray-600">
                Connecting people across cultures and languages through seamless communication.
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Technology Section */}
      <div className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Powered by AI</h2>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="prose prose-lg mx-auto text-gray-600"
          >
            <p className="text-xl leading-relaxed mb-6">
              MafiaLingua leverages Google's cutting-edge Gemini 2.0 Flash model to deliver 
              accurate, context-aware translations between English and Spanish.
            </p>
            
            <p className="leading-relaxed mb-6">
              Our platform is built on a robust Spring Boot backend with a modern React frontend, 
              ensuring fast, reliable performance and a smooth user experience. The AI model 
              understands nuances, context, and cultural expressions to provide translations 
              that feel natural and authentic.
            </p>
            
            <p className="leading-relaxed">
              Whether you're traveling, learning a new language, or communicating with 
              international colleagues, MafiaLingua makes language barriers a thing of the past.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Key Features</h2>
            <p className="text-xl text-gray-600">Everything you need for seamless translation</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-xl shadow-sm border border-gray-200"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Real-Time Translation</h3>
              <p className="text-gray-600 mb-4">
                Get instant translations as you type, powered by Google's Gemini 2.0 Flash AI model 
                for maximum accuracy and speed.
              </p>
              <ul className="text-gray-600 space-y-2">
                <li>• Instant text translation</li>
                <li>• Context-aware results</li>
                <li>• Natural language processing</li>
              </ul>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-xl shadow-sm border border-gray-200"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Smart Language Detection</h3>
              <p className="text-gray-600 mb-4">
                Automatically detect the source language and suggest the best translation direction 
                for optimal results.
              </p>
              <ul className="text-gray-600 space-y-2">
                <li>• Automatic language detection</li>
                <li>• Bidirectional translation</li>
                <li>• Language swap functionality</li>
              </ul>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-xl shadow-sm border border-gray-200"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-4">User-Friendly Interface</h3>
              <p className="text-gray-600 mb-4">
                Clean, intuitive design with smooth animations and responsive layout that works 
                perfectly on all devices.
              </p>
              <ul className="text-gray-600 space-y-2">
                <li>• Responsive design</li>
                <li>• Smooth animations</li>
                <li>• Copy and share functionality</li>
              </ul>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-xl shadow-sm border border-gray-200"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Free & Accessible</h3>
              <p className="text-gray-600 mb-4">
                No registration required, no limits, no hidden fees. Start translating immediately 
                with full access to all features.
              </p>
              <ul className="text-gray-600 space-y-2">
                <li>• No account required</li>
                <li>• Unlimited translations</li>
                <li>• Open access for everyone</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-20 bg-red-600 text-white"
      >
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold mb-4">Get in Touch</h2>
          <p className="text-xl text-red-100 mb-8">
            Have questions about MafiaLingua? We're here to help you communicate better.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-lg font-semibold mb-2">Email Support</h3>
              <p className="text-red-100">support@mafialingua.com</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Community</h3>
              <p className="text-red-100">Join our Discord server</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Open Source</h3>
              <p className="text-red-100">Contribute on GitHub</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default About;