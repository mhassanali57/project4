// rafce
const About = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold text-center">About Us</h1>
      <p className="text-center text-gray-700 max-w-3xl mx-auto">
        We are passionate about building modern websites using cutting-edge tools like Next.js and Tailwind.
      </p>
      <div className="grid md:grid-cols-2 gap-6 mt-10">
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-semibold mb-2">Our Mission</h2>
          <p className="text-gray-600">To create fast and beautiful web applications with simplicity and performance in mind.</p>
        </div>
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-semibold mb-2">Our Vision</h2>
          <p className="text-gray-600">Empowering developers and businesses with great UI/UX and speed.</p>
        </div>
      </div>
    </div>
  )
}

export default About
