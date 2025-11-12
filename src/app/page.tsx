import Header from "./components/Header";
import HerbalTeasBanner from "./components/HerbalTeasBanner";

import HerbalTeaCollection from "./components/HerbalTeaCollection";

import ScrollingTextBanner from "./components/ScrollingTextBanner";
import FooterWithDesign from "./components/FooterWithDesign";








export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen">
      <Header />
      <HerbalTeasBanner />
      <HerbalTeaCollection />
       
       <ScrollingTextBanner/>

       <FooterWithDesign />
       
       
       


      {children}
      
    </main>
  );
}
