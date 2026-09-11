import { Facebook, Instagram } from 'lucide-react';

function About() {
  return (
    <div className="min-h-screen bg-[#0f1118] text-white pt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-8">DoorStep</h1>
          <p className="text-xl leading-relaxed max-w-4xl mx-auto">
            DoorStep is a technology platform offering a variety of services at home. Customers
            use our platform to book services such as beauty treatments, haircuts, massage
            therapy, cleaning, plumbing, carpentry, appliance repair, painting etc. These services
            are delivered in the comfort of their home and at a time of their choosing. We
            promise our customers a high quality, standardised and reliable service experience.
          </p>
          <p className="text-xl leading-relaxed max-w-4xl mx-auto mt-6">
            To fulfill this promise, we work closely with our hand-picked service partners,
            enabling them with technology, training, products, tools, financing, insurance and
            brand, helping them succeed and deliver on this promise.
          </p>
        </div>

        <div className="flex justify-center space-x-6 mt-12">
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-white rounded-full p-3 hover:bg-gray-200 transition-colors"
          >
            <Instagram className="w-6 h-6 text-[#0f1118]" />
          </a>
          <a 
            href="https://facebook.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-white rounded-full p-3 hover:bg-gray-200 transition-colors"
          >
            <Facebook className="w-6 h-6 text-[#0f1118]" />
          </a>
        </div>
      </div>
    </div>
  );
}

export default About;