import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-primary rounded-3xl p-8 md:p-12 shadow-2xl text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to find your dream home?</h2>
          <p className="text-gray-300 mb-8">Drop us a message and our top agents will get back to you immediately.</p>
          
          <form className="max-w-2xl mx-auto space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="text" placeholder="Your Name" className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent transition-all" />
              <input type="email" placeholder="Your Email" className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent transition-all" />
            </div>
            <textarea placeholder="Your Message" rows="4" className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent transition-all"></textarea>
            <button className="w-full bg-accent hover:bg-blue-600 text-white font-bold py-4 rounded-lg transition-all shadow-lg hover:shadow-accent/50 transform hover:-translate-y-1">
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}