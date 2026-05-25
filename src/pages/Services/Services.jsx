import Img2 from "../../assets/coffee2-nBtrVATQ.png";

const ServicesData = [
  {
    id: 1,
    img: Img2,
    name: "Espresso",
    description:
      "Lorem sit Lorem ipsum dolor sit amet ipsum dolor sit amet ipsum dolor sit",
    aosDelay: 100,
  },
  {
    id: 2,
    img: Img2,
    name: "Americano",
    description:
      "Lorem Lorem sit amet ipsum dolor sit amet ipsum dolor sit",
    aosDelay: 300,
  },
  {
    id: 3,
    img: Img2,
    name: "Cappuccino",
    description:
      "Lorem ipsum amet ipsum dolor sit amet ipsum dolor sit",
    aosDelay: 500,
  },
];

const Services = () => {

  return (
    <>
      <span id="Services" ></span>
    
    <div className="py-10 overflow-hidden pb-16">
      <div className="container mb-3">

        {/* title */}
        <div data-aos="fade-up"  className="font-cursive text-center mb-20">
          <h1 className="font-bold text-4xl text-gray-800">
            Best Coffee For You
          </h1>
        </div>

        {/* services card */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-14 md:gap-3 place-items-center">

          {ServicesData.map((data) => (
            <div
              data-aos={"fade-up"}
              data-aos-delay={data.aosDelay}
              key={data.id}
              className="rounded-2xl bg-white hover:bg-primary hover:text-white shadow-xl duration-300 max-w-[300px] group relative pt-16"
            >

              {/* image */}
              <div className="h-[110px]">
                <img
                  src={data.img}
                  alt={data.name}
                  className="group-hover:scale-110 group-hover:rotate-6 duration-300 max-w-[200px] block mx-auto transform -translate-y-24"
                />
              </div>

              {/* text content */}
              <div className=" pb-4 px-4 pt-0 text-center">
                <h1 className="text-2xl pb-2 font-bold">
                  {data.name}
                </h1>

                <p className="text-gray-500 group-hover:text-white duration-300 text-sm line-clamp-2">
                  {data.description}
                </p>
              </div>

            </div>
          ))}

        </div>
      </div>
    </div>
    </>
  );
  
};

export default Services;