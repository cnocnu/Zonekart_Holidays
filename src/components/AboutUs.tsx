
import React from 'react';

const AboutUs = () => {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="section-title">
            About <span className="gradient-text">Zonekart Holidays</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Your trusted travel partner for unforgettable holiday experiences in Asia and beyond
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h3 className="text-2xl font-bold mb-4 text-zonekart-blue">Our Story</h3>
            <p className="text-gray-600 mb-4">
              Based in Vizianagaram, Andhra Pradesh, near the beautiful city of Visakhapatnam, 
              Zonekart Holidays has been providing exceptional travel experiences to our customers.
            </p>
            <p className="text-gray-600 mb-4">
              We specialize in crafting custom holiday packages to destinations across Asia, including 
              Bali, Singapore, Thailand, Vietnam, and Armenia, as well as domestic destinations like Araku Valley.
            </p>
            <p className="text-gray-600 mb-6">
              Our team of experienced travel experts ensures that every journey is meticulously planned, 
              allowing you to enjoy a seamless and memorable vacation experience.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-zonekart-light-blue/10 p-4 rounded-lg">
                <div className="text-3xl font-bold text-zonekart-blue mb-1">500+</div>
                <div className="text-gray-600">Happy Travelers</div>
              </div>
              <div className="bg-zonekart-light-blue/10 p-4 rounded-lg">
                <div className="text-3xl font-bold text-zonekart-blue mb-1">50+</div>
                <div className="text-gray-600">Tour Packages</div>
              </div>
              <div className="bg-zonekart-light-blue/10 p-4 rounded-lg">
                <div className="text-3xl font-bold text-zonekart-blue mb-1">15+</div>
                <div className="text-gray-600">Destinations</div>
              </div>
              <div className="bg-zonekart-light-blue/10 p-4 rounded-lg">
                <div className="text-3xl font-bold text-zonekart-blue mb-1">5+</div>
                <div className="text-gray-600">Years Experience</div>
              </div>
            </div>
          </div>
          
          <div className="order-1 md:order-2">
            <div className="relative h-[400px] md:h-[500px] rounded-lg overflow-hidden shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1506461883276-594a12b11cf3" 
                alt="Araku Valley" 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                <div className="text-white">
                  <h3 className="font-bold text-xl mb-1">Explore Local Wonders</h3>
                  <p>Araku Valley, just hours from our Vizianagaram base</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
