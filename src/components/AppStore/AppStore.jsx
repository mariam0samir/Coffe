import AppStoreImg from "../../assets/app_store-aoAyJ2T_.png"
import PlayStoreImg from "../../assets/play_store-25MAnoNl.png"
import Bgpng from "../../assets/coffee-beans-bg-Mg2HxwYr.png"
const backfroundstyle={
    backgroundImage:`url(${Bgpng})`,
    backgroundColor:"#270c03",
    backgroundPosition:"center",
    backgroundRepeat:"no-repeat",
    backgroundSize:"cover",
    height:"100%",
    width:"100%"
}
const AppStore = () => {

  return (
    <>
    <div className="py-14" style={backfroundstyle}>
        <div className="container">
            <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-4 ">
                 <div className="space-y-6 max-w-xl mz-auto" data-aos="fade-up" >
                 <h1 className="text-white/90 font-semibold pl-3 text-2xl text-center sm:text-left sm:text-4xl">
                    Coffee Cafe is available for Android and IOS
                 </h1>
                 <div className="flex flex-wrap justify-center sm:justify-start items-center" data-aos="fade-up"  >
                    <a href="">
                    <img src={AppStoreImg} alt="" className="max-w-[150px] sm:max-w-[120px] md-max-w-[200px]" />
                    </a>
                     <a href="">
                    <img src={PlayStoreImg} alt="" className="max-w-[150px] sm:max-w-[120px] md-max-w-[200px]" />
                    </a>
                    
                </div>
                 </div>
                 <div></div>
            </div>
        </div>
    </div>
    </>
  )
}

export default AppStore
