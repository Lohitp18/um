import React from 'react';
import ImageSlider from '../components/ImageSlider';
import Header from '../components/Header';

const pastEventsImages = [
  'https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/2608517/pexels-photo-2608517.jpeg?auto=compress&cs=tinysrgb&w=800'
];

function App() {
  return (
    <div className="min-h-screen bg-white">
    

     

      {/* About G. Shankar Sir */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
             <img
  src="https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=800"
  alt="G. Shankar Sir"
  className="rounded-lg shadow-lg w-full h-80 md:h-160 object-cover"
/>

            </div>
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                G. Shankar Sir
              </h2>
              <div className="space-y-4 text-lg text-gray-600">
                <p>
                  A visionary leader with over two decades of experience in bridging the gap 
                  between education and employment, G. Shankar Sir founded Udyoga Mela with 
                  the mission to create meaningful career opportunities for students across Karnataka.
                </p>
                <p>
                  His dedication to empowering young minds has led to the successful placement 
                  of thousands of students in leading companies. Under his guidance, Udyoga Mela 
                  has become the most trusted job fair platform in the region.
                </p>
                <p>
                  G. Shankar Sir believes that every student deserves the opportunity to showcase 
                  their talent and find their dream career. His commitment to excellence and 
                  student welfare continues to drive the success of Udyoga Mela.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Udyoga Mela */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              About Udyoga Mela
            </h2>
            <div className="max-w-4xl mx-auto text-lg text-gray-600 space-y-6">
              <p>
                Udyoga Mela is Karnataka's premier job fair platform that brings together 
                talented students and leading companies under one roof. Established with 
                the vision of creating a seamless bridge between education and employment, 
                we have facilitated thousands of successful career placements.
              </p>
              <p>
                Our comprehensive platform not only connects job seekers with employers 
                but also provides valuable career guidance, skill development resources, 
                and industry insights to help students make informed career decisions.
              </p>
              <p>
                With participation from over 500 companies and registration of more than 
                50,000 students, Udyoga Mela has become the most trusted name in career 
                development across Karnataka.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-3xl font-bold text-primary-600 mb-2">2018</div>
              <div className="text-gray-600">Year Founded</div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-3xl font-bold text-success-600 mb-2">500+</div>
              <div className="text-gray-600">Partner Companies</div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-3xl font-bold text-warning-600 mb-2">25K+</div>
              <div className="text-gray-600">Successful Placements</div>
            </div>
          </div>
        </div>
      </section>

      {/* Past Events */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Past Events
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Take a look at our successful past events that have shaped countless careers
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <ImageSlider 
              images={pastEventsImages} 
              autoPlay={true}
              interval={3000}
              className="h-80 lg:h-96"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
