import { motion } from 'motion/react';
import { BookOpen, Users, MapPin, Coffee, Star } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Hero Section */}
      <header className="bg-gradient-to-r from-orange-500 via-white to-green-600 text-gray-900 py-20 px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <h1 className="text-5xl font-extrabold mb-4">Unity in Diversity 🇮🇳</h1>
          <p className="text-2xl font-semibold">Pairing States: Telangana & Jharkhand</p>
        </motion.div>
      </header>

      <main className="max-w-6xl mx-auto py-12 px-4 space-y-16">
        {/* About Section */}
        <section id="about">
          <h2 className="text-3xl font-bold mb-8 text-center">About the States</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <StateCard
              title="Telangana"
              icon={<MapPin className="text-orange-500" />}
              details={["Capital: Hyderabad", "Languages: Telugu & Urdu", "Known for: IT industry, Charminar, Bathukamma"]}
            />
            <StateCard
              title="Jharkhand"
              icon={<MapPin className="text-green-600" />}
              details={["Capital: Ranchi", "Languages: Hindi & Santali", "Known for: Forests, minerals, tribal culture"]}
            />
          </div>
        </section>

        {/* Culture Section */}
        <section id="culture" className="bg-white p-8 rounded-2xl shadow-lg">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-2"><Users /> Culture</h2>
          <p>Both states feature vibrant traditional dances, festivals, and folk arts that reflect their unique heritage.</p>
        </section>

        {/* Food Section */}
        <section id="food">
          <h2 className="text-3xl font-bold mb-8 text-center text-orange-600">Delicious Delicacies</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-md border-b-4 border-orange-500">
              <h3 className="text-xl font-bold mb-2">Telangana</h3>
              <p>Hyderabadi Biryani, Haleem, Sarva Pindi</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md border-b-4 border-green-600">
              <h3 className="text-xl font-bold mb-2">Jharkhand</h3>
              <p>Dhuska, Litti Chokha, Thekua</p>
            </div>
          </div>
        </section>

        {/* Similarities & Conclusion */}
        <section id="conclusion" className="bg-orange-50 p-8 rounded-2xl border border-orange-200">
          <h2 className="text-3xl font-bold mb-6 text-orange-900">Unity in Spirit</h2>
          <p className="text-lg leading-relaxed">
            While geographically separate and culturally distinct, both Telangana and Jharkhand exemplify the essence of India.
            Through their shared values, respect for traditions, and commitment to progress, they together represent the strength of India's unity in diversity.
          </p>
        </section>
      </main>

      <footer className="bg-gray-900 text-white py-8 text-center">
        <p className="text-lg font-bold">Proud to be Indian 🇮🇳</p>
        <p className="text-sm text-gray-400 mt-2">Presented by Sowjith Anumola</p>
      </footer>
    </div>
  );
}

function StateCard({ title, icon, details }: { title: string; icon: React.ReactNode; details: string[] }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100"
    >
      <div className="flex items-center gap-3 mb-4">
        {icon}
        <h3 className="text-2xl font-bold">{title}</h3>
      </div>
      <ul className="space-y-2">
        {details.map((detail, i) => <li key={i}>{detail}</li>)}
      </ul>
    </motion.div>
  );
}
