function App() {
  return (
    <div className='bg-yellow-400 w-screen h-screen flex justify-center items-center '>
      <div className=' font-semibold h-3/4 p-4 w-1/4 shadow-[12px_12px_28px_rgba(0,0,0,0.8)]  bg-white rounded-lg'>
        <img src='./picture.png' alt='Blog Preview' className='rounded-lg' />
        <button className='bg-yellow-400 p-2 rounded-lg mt-5'>Learning</button>
        <p className='mt-3 '>Publishd 16 Dec 2025</p>
        <h1 className='font-bold text-2xl mt-3'>HTML & CSS , JS</h1>
        <h1 className='mt-3'>HTML (HyperText Markup Language) <br /> CSS (Cascading Style Sheets) <br /> JS (JavaScript)</h1>
        <div className="mt-9 flex items-center gap-3">
          <img src='./Harshil Profesnol photo.jpg' alt='Blog Preview' className='rounded-full h-9 aspect-square' />
          <h1 className="text-xl font-bold">Harshil Bhavsar</h1>
        </div>
      </div>
    </div>
  );
}

export default App;
