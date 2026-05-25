import BannerImg from "../../assets/coffee-white-SjY7b5HH.png";
import BgTexture from "../../assets/coffee-texture-vhsRo6rJ.jpg";
import {GrSecure} from "react-icons/gr"
import {IoFastFood} from "react-icons/io5"
import {GiFoodTruck} from "react-icons/gi"

const Banner = () => {

const bgImage={
    backgroundImage:`url(${BgTexture})`,
    backgroundColor:"#270c03",
    backgroundPosition:"center",
    backgroundRepeat:"no-repeat",
    backgroundSize:"cover",
    height:"100%",
    width:"100%"
}
  return (
    <>
    <div style={bgImage}>
      <div className="container min-h-[580px] flex justify-center items-center py-12 sm:py-0">
        <div className="grid grid-cols-1 sm:grid-cols-2  place-items-center">
            {/* image section */}
            <div data-aos="zoom-in"  >
                <img src={BannerImg} alt=""  className=" max-w-[430px] w-full mx-auto spin drop-shadow-xl" />
            </div>
            {/* text content */}
            <div className=" flex flex-col justify-center gap-6 sm:pt-0" data-aos="fade-up">
                <h1 className="font-cursive font-bold text-3xl sm:text-4xl"  >Premium Blen Coffee</h1>
                <p className="text-gray-500 leading-5 tracking-wide">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio</p>
                <div className="grid grid-cols-2 gap-6">
                    {/* icon part */}
                    <div className="space-y-5">
                        <div className="flex items-center gap-3" data-aos="fade-up" data-aos-onse="true" data-aos-delay="300">
                            <GrSecure className="text-xl h-12 w-12 rounded-full shadow-sm p-3 bg-red-100"/>
                             <span>Premium Coffee</span>
                        </div>
                        <div className="flex items-center gap-3" data-aos="fade-up" data-aos-onse="true" data-aos-delay="400">
                            <IoFastFood className="text-xl h-12 w-12 rounded-full shadow-sm p-3 bg-red-100"/>
                             <span>Hot Coffee</span>
                        </div>
                        <div className="flex items-center gap-3" data-aos="fade-up" data-aos-onse="true" data-aos-delay="500"  data-aos-offset="0">
                            <GiFoodTruck className="text-xl h-12 w-12 rounded-full shadow-sm p-3 bg-red-100"/>
                             <span>Cold Coffee</span>
                        </div>
                    </div>
                    {/* paragragh part */}
                    <div className="border-l-4  border-primary/50 pl-6 space-y-3" data-aos="fade-left"  data-aos-delay="600">
                        <h1 className="font-cursive text-2xl font-semibold">Tea Lover</h1>
                        <p className="text-gray-500 text-sm">Much like writing code, brewing the perfect cup of tea requires patience, precision, and a dash of passion to create a comforting blend of flavors.</p>
                    </div>
                </div>
            </div>

        </div>

      </div>
    </div>

    </>
  )
}

export default Banner
