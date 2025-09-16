// rafce
const Home = () => {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center">
        <h1 className="text-5xl font-bold mb-4">Welcome to Our Website</h1>
        <p className="text-gray-600 mb-6">Built by Hassan in TypeScript & Tailwind CSS</p>
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
          <img src="/img 1.jpeg" alt="Image 1" className="rounded-lg shadow-md w-full md:w-1/2" />
          <img src="/img 2.jpg" alt="Image 2" className="rounded-lg w-200 h-90" />
        </div>
      </section>

      {/* Features */}
      <section>
        <h2 className="text-3xl font-semibold mb-6 text-center">Our Features</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {['Fast Performance', 'Clean Design', 'Fully Responsive'].map((title, idx) => (
            <div key={idx} className="bg-white p-6 rounded shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">{title}</h3>
              <p className="text-gray-600">Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-blue-600 text-white p-8 rounded-lg text-center">
        <h2 className="text-2xl font-semibold mb-2">Ready to Get Started?</h2>
        <p>Check out the About or Contact page to learn more!</p>
      </section>
    </div>
  )
}

export default Home
