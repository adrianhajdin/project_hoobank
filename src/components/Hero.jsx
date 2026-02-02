import styles from "../style";
import { discount, robot } from "../assets";
import GetStarted from "./GetStarted";

const Hero = () => {
  return (
    <section id="home" className={`flex md:flex-row flex-col ${styles.paddingY}`}>
      <div className={`flex-1 ${styles.flexStart} flex-col xl:px-0 sm:px-16 px-6`}>
        
        <div className="flex flex-row items-center py-[6px] px-4 bg-discount-gradient rounded-[10px] mb-2 animate-fadeInDown animate-float">
          <img src={discount} alt="discount" className="w-[32px] h-[32px]" />
          <p className={`${styles.paragraph} ml-2`}>
            <span className="text-white">20%</span> Discount For{" "}
            <span className="text-white">1 Month</span> Account
          </p>
        </div>

        
        <div className="flex flex-row justify-between items-center w-full">
          <h1 className="flex-1 font-poppins font-semibold ss:text-[72px] text-[52px] text-white ss:leading-[100.8px] leading-[75px] animate-fadeInLeft">
            The Next <br className="sm:block hidden" />{" "}
            <span className="text-gradient animate-gradient-x">Generation</span>{" "}
          </h1>
          <div className="ss:flex hidden md:mr-4 mr-0 animate-fadeInRight">
            <GetStarted />
          </div>
        </div>

      
        <h1 className="font-poppins font-semibold ss:text-[68px] text-[52px] text-white ss:leading-[100.8px] leading-[75px] w-full animate-fadeInLeft animation-delay-200">
          Payment Method.
        </h1>
        
      
        <p className={`${styles.paragraph} max-w-[470px] mt-5 animate-fadeIn animation-delay-400`}>
          Our team of experts uses a methodology to identify the credit cards
          most likely to fit your needs. We examine annual percentage rates,
          annual fees.
        </p>
      </div>

      
      <div className={`flex-1 flex ${styles.flexCenter} md:my-0 my-10 relative`}>
        <img 
          src={robot} 
          alt="billing" 
          className="w-[100%] h-[100%] relative z-[5] animate-fadeInScale animation-delay-300 animate-float-slow hover:scale-105 transition-transform duration-500" 
        />

        
        <div className="absolute z-[0] w-[40%] h-[35%] top-0 pink__gradient animate-move-1" />
        <div className="absolute z-[1] w-[80%] h-[80%] rounded-full white__gradient bottom-40 animate-move-2" />
        <div className="absolute z-[0] w-[50%] h-[50%] right-20 bottom-20 blue__gradient animate-move-3" />
      
      </div>

    
      <div className={`ss:hidden ${styles.flexCenter} animate-fadeIn animation-delay-500`}>
        <GetStarted />
      </div>
    </section>
  );
};

export default Hero;