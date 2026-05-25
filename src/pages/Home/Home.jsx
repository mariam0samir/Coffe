import HeroImg from "../../assets/coffee2-nBtrVATQ.png"
const Home = () => {
  return (
    <div className="min-h-[58opx] sm:min-h-[630px] bg-brandDark flex justify-center text-white items-center">
      <div className="container pb-8 ">
        <div className="grid grid-cols-1 sm:grid-cols-2 items-center">
          {/* text contentsection */}
          <div className="order-2 sm:order-1 ">
            <h1 data-aos="fade-up" data-aos-onse="true"  className=" text-5xl text-white sm:text-6xl lg:text-7xl font-bold">
              We serve the richest {<span className="font-cursive text-primary" data-aos="zoom-out" data-aos-delay="300">Coffee</span>}  in the city
            </h1>
            <div data-aos="fade-up"  data-aos-delay="400">
              <button  className="mt-6 bg-gradient-to-r  from-primary to-secondary border-2 border-primary rounded-full px-4 py-2 text-white hover:scale-105 duration-200">Coffee And Code</button>
            </div>

          </div>
          {/* imag */}
          <div className="relative min-h-[540px] flex justif-center items-center order-1 sm:order-2" data-aos="zoom-in" data-aos-onse="true" data-aos-duration="300">
            <img src={HeroImg} alt=""  className="w-[300px] sm:w-[450px] sm:scale-110 mx-auto spin "/>
                        <div data-aos="fade-left"  className=" absolute bottom-10  right-10 p-3 bg-gradient-to-r from-primary to-secondary rounded-xl"><h1>Best Coffe</h1></div>
            <div data-aos="fade-right" className=" absolute top-10 left-10 p-3 bg-gradient-to-r from-primary to-secondary rounded-xl"><h1>Hey Coder</h1></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
