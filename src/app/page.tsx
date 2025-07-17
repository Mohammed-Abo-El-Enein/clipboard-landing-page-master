import H from "./components/H";
import P from "./components/p";
import Img from "./components/img";
import Button from "./components/button";
import A from "./components/a";

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-white text-[var(--Dark-Grayish-Blue)]">
      <div className="w-full flex flex-col items-center text-center justify-around mb-[15px]">
        <div className="relative h-[219px] w-full bg-cover bg-center bg-no-repeat bg-[url('/bg-header-mobile.png')] 
        lg:h-[376px] lg:bg-[url('/bg-header-desktop.png')]">
          <Img src="/logo.svg" alt="" cn="absolute top-[35%] left-1/2 transform -translate-x-1/2 z-[1]"  />
        </div>

        <div className="head px-[15px] py-[10px] text-[var(--Dark-Grayish-Blue)]">
          <H h1="A history of everything you copy" />
          <P
            txt="Clipboard allows you to track and organize everything you 
            copy. Instantly access your clipboard on all your devices."
          />
          
          <Button btn_ios="Download for iOS" btn_Mac="Download for Mac" />

          
        </div>

        <div className="contentt">
          <H h2="Keep track of your snippets" />
          <P txt="Clipboard instantly stores any item you copy in the cloud, 
            meaning you can access your snippets immediately on all your 
            devices. Our Mac and iOS apps will help you organize everything." />
        </div>

        <div className="content flex flex-col lg:flex-row items-center justify-center gap-8">
          <div>
            <Img src="/image-computer.png" alt="" cn="md:ml-[20px]"/>
          </div>

          <div className="content-word max-w-md text-left">
            <H h2="Quickly search" />
            <P txt="Easily search your snippets by content, category, web address, application, and more." />
            <H h2="iCloud Sync" />
            <P txt="Instantly saves and syncs snippets across all your devices." />
            <H h2="Complete History" />
            <P txt="Retrieve any snippets from the first moment you started using the app." />
          </div>
        </div>

        <div className="content1">
          <H h2="Access Clipboard anywhere" />
          <P txt="Whether you’re on the go, or at your computer, you can access all your Clipboard 
            snippets in a few simple clicks." />
        </div>

        <div className="content2">
          <img src="/image-devices.png" alt="" />
        </div>

        <div className="container">
          <H h2="Supercharge your workflow" />
          <P txt="We’ve got the tools to boost your productivity." />
        </div>
        <br /> <br />

        <div className="flex flex-col lg:flex-row items-center justify-center gap-8">
          <div className="flex flex-col items-center justify-center ">
            <Img src="/icon-blacklist.svg" alt="" cn="h-[35px]"/>
            <H h3="Create blacklists" />
            <P txt="Ensure sensitive information never makes its way to your clipboard by excluding certain sources." cn="w-80  " />
          </div>
          <div className="flex flex-col items-center">
            <Img src="/icon-text.svg" alt="" cn="h-[35px]" />
            <H h3="Plain text snippets" />
            <P txt="Remove unwanted formatting from copied text for a consistent look." cn="w-85  "/>
          </div>
          <div className="flex flex-col items-center">
            <Img src="icon-preview.svg" alt="" cn="h-[35px]" />
            <H h3="Sneak preview" />
            <P txt="Quick preview of all snippets on your Clipboard for easy access."cn="w-85 " />
          </div>
        </div>
<br />
        <div className="image flex flex-wrap justify-center gap-30 py-8">
          <img src="/logo-google.png" alt="" />
          <img src="/logo-ibm.png" alt="" />
          <img src="/logo-microsoft.png" alt="" />
          <img src="/logo-hp.png" alt="" />
          <img src="/logo-vector-graphics.png" alt="" />
        </div>
        <br />

        <div className="dowenload text-center px-4">
          <H h2="Clipboard for iOS and Mac OS" />
          <P txt="Available for free on the App Store. Download for Mac or iOS, sync with iCloud 
              and you’re ready to start adding to your clipboard." />
              <br />
         <Button btn_ios="Download for iOS" btn_Mac="Download for Mac" />

        </div>
<br />
        <div className="   flex flex-col gap-3  items-center md:flex-row md:text-left justify-evenly w-full md:h-[150px] 

         bg-[var(--Grayish-Blue)] text-[var(--Dark-Grayish-Blue)] ">
          <div>
          <Img src="/logo.svg" alt="" cn="w-[40px] mt-[10px] mr-[30px]"  />
          </div>
          

            <div className="  flex flex-col gap-3" >
            <A href="faqs.html" text="FAQs" ccn=" hover:text-[var(--Strong-Cyan)]" />
            <A href="contact.html" text="Contact Us" ccn="hover:text-[var(--Strong-Cyan)]" />
            </div>

            <div  className="flex flex-col gap-3">
            <A href="privacy.html" text="Privacy Policy" ccn="hover:text-[var(--Strong-Cyan)]" />
            <A href="press-kit.html" text="Press Kit" ccn="hover:text-[var(--Strong-Cyan)]" />
            </div>

            <div className=" mb-[35px] md:mr-[300px]">
            <A href="install-guide.html" text="Install Guide" ccn="hover:text-[var(--Strong-Cyan)]" />
            </div>


          <div className="flex gap-6 md:ml-[50px] mb-[10px]">
            <A href="https://facebook.com" text="" src="icon-facebook.svg" alt="Facebook" cn="hover:bg-[var(--Strong-Cyan)]" />
            <A href="https://x.com" text="" src="/icon-twitter.svg" alt="Twitter" cn="w-6 h-6 hover:color-[var(--Strong-Cyan)]" />
            <A href="https://instagram.com" text="" src="/icon-instagram.svg" alt="Instagram" cn="w-6 h-6 hover:brightness-125" />
          </div>
        </div>
      </div>
    </div>
  );
}
