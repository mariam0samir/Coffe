import Slider from "react-slick";

const SlickSlider = Slider.default || Slider;
const TestmonialData = [
  {
    id: 1,
    name: "Dilshad",
    teaxt:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
    img: "https://picsum.photos/101/101",
  },
  {
    id: 2,
    name: "Sabir ail",
    teaxt:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
    img: "https://picsum.photos/102/102",
  },
  {
    id: 3,
    name: "Mario Ehap",
    teaxt:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
    img: "https://picsum.photos/103/103",
  },
  {
    id: 4,
    name: "Dilshad",
    teaxt:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
    img: "https://picsum.photos/104/104",
  },
  {
    id: 5,
    name: "Dilshad",
    teaxt:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
    img: "https://picsum.photos/105/105",
  },
  {
    id: 6,
    name: "Dilshad",
    teaxt:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
    img: "https://picsum.photos/106/106",
  },
];
const Testimonials = () => {
 const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToScroll: 1,
    slidesToShow: 3,
    autoplay: true,
    cssEase: "linear",
    pauseOnHover: true,
    pauseOnFocus: true,
     responsive: [
    {
      breakpoint: 10000,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
        infinite: true,
      },
    },

    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        initialSlide: 2,
      },
    },

    {
      breakpoint: 640,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};
  

  return (
    <div className="relative pb-12 bt-1">
 {/* title */}
        <div data-aos="fade-up"  className="font-cursive text-center mt-20">
          <h1 className="font-bold text-5xl text-gray-800">
            Testimonials
          </h1>
       </div>

      <SlickSlider {...settings} >
       {
        TestmonialData.map((data)=>{
         return (
          <div key={data.id} className="py-9 " data-aos="zoom-in">
           <div className="flex flex-col gap-4  shadow-lg py-8 px-6 mx-4 rounded-xl bg-primary/10 relative my-9"  >
                      <div className="mb-4">
                        <img
                          src={data.img}
                          alt={data.name}
                          className="rounded-full w-20 h-20"
                        />
                      </div>

                      <div className="flex flex-col gap-4">
                        <div className="space-y-3">
                          <p className="text-xs text-gray-500">
                            {data.teaxt}
                          </p>

                          <h1 className="text-xl font-bold text-black/60 font-cursive">
                            {data.name}
                          </h1>
                        </div>
                      </div>

                      <p className="text-black/20 text-9xl font-serif absolute top-0 right-0">
                        ,,
                      </p>
                    </div>

         </div>
         )

        })

       }
      </SlickSlider>
    </div>
  );
};

export default Testimonials;