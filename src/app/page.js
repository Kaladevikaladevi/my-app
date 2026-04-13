
export const metadata = {
  title: "PromptLab",
  description: "Landing page built with Next.js",
  icons: {
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQC26C9ytOGrCOkmX1bsFGYi869C4qmO8Pa4Q&s",
  },
};

export default function Home() {
  return (
    <main>

      {/* HERO SECTION */}
      <section className="h-screen flex flex-col justify-center items-center text-center bg-black text-white px-6">
        

        
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
         Create Stunning AI Content in Seconds
        </h1>

        <p className="text-lg md:text-xl text-gray-300 mb-8">
          Generate images, text, and ideas instantly with our powerful AI tool. No skills required.
        </p>

        <button className="bg-blue-200 hover:bg-gray-600 transition duration-300 px-9 py-4 rounded-sm text-lg shadow-lg text-gray-900 hover:scale-105">
          Get Started Free
        </button> <br /> <br />


      
      </section>

      {/* INFO SECTION */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Trusted by 10,000+ creators worldwide</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* CARD 1 */}
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300 hover:-translate-y-2">
            <h2 className="text-xl font-semibold mb-3">AI Image Generator 👾</h2>
            <p className="text-gray-600">
             Turn your imagination into high-quality visuals instantly.  </p>
          </div>

          {/* CARD 2 */}
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300 hover:-translate-y-2">
            <h2 className="text-xl font-semibold mb-3">Smart Chat Assistant 👾</h2>
            <p className="text-gray-600">
              Get instant answers to your questions with our intelligent chatbot.
            </p>
          </div>

          {/* CARD 3 */}
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300 hover:-translate-y-2">
            <h2 className="text-xl font-semibold mb-3">Easy to Use 👾 </h2>
            <p className="text-gray-600">
             Simple interface designed for everyone.
            </p>
          </div>

        </div>
        <br /> <br />
<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
  
  <img 
    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQC26C9ytOGrCOkmX1bsFGYi869C4qmO8Pa4Q&s" 
    alt="AI Background 1" 
    className="w-full h-60 object-cover rounded-xl shadow-lg hover:scale-105 transition"
  />

  <img 
    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhA9PMK7pHTSHRie_z7bT6WL5kf2o7q-1LnA&s" 
    alt="AI Background 2" 
    className="w-full h-60 object-cover rounded-xl shadow-lg hover:scale-105 transition"
  />

  <img 
    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTd-y3jYuGXp_Nl3MvRvaSUcGSMuRT_dZplVw&s" 
    alt="AI Background 3" 
    className="w-full h-60 object-cover rounded-xl shadow-lg hover:scale-105 transition"
  />

</div>

      </section>

    </main>
  );
}