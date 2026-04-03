import { motion } from 'framer-motion';
import { Bed, Bath, Square } from 'lucide-react';

const properties = [
  { id: 1, title: "Modern Glass Villa", price: "$2,450,000", beds: 4, baths: 3, sqft: "3,200", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
  { id: 2, title: "Suburban Family Home", price: "$850,000", beds: 3, baths: 2, sqft: "2,100", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
  { id: 3, title: "Luxury Downtown Penthouse", price: "$3,100,000", beds: 3, baths: 4, sqft: "4,500", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
];

export default function Properties() {
  return (
    <section id="properties" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-primary mb-4">Featured Properties</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Explore our hand-picked selection of premium real estate properties designed for modern living.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((prop, index) => (
            <motion.div 
              key={prop.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden group cursor-pointer"
            >
              {/* Image Container for 3D scale effect */}
              <div className="overflow-hidden relative h-64">
                <img src={prop.img} alt={prop.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-primary font-bold shadow-sm">
                  {prop.price}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-primary mb-4 group-hover:text-accent transition-colors">{prop.title}</h3>
                
                <div className="flex justify-between text-gray-500 border-t border-gray-100 pt-4">
                  <div className="flex items-center gap-1"><Bed size={18} /> {prop.beds} Beds</div>
                  <div className="flex items-center gap-1"><Bath size={18} /> {prop.baths} Baths</div>
                  <div className="flex items-center gap-1"><Square size={18} /> {prop.sqft} sqft</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}