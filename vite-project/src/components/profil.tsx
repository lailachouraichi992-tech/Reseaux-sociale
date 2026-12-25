import "../styles/profil.css";
import { Link } from "react-router";


export default function Profil() {
  return (

    <>


    <body>
      
<div id="right-section">
    <i id="First-icon"  className="ri-threads-fill"></i> 
    
    <i id="Last-icon" className="ri-notification-line"></i>
     <input className="First-input" type="text" placeholder="text" />
        </div>


<div className="section-Z">
 
<<<<<<< HEAD
    <Link to="/accueil"> <i id="icone-C" className="ri-home-line"></i> </Link> <br /> <br />
    <Link to="/communaute"> <i id="icone-C" className="ri-group-line"></i> </Link> <br /> <br />
    <Link to="/message"> <i id="icone-C" className="ri-chat-2-line"></i> </Link> <br /> <br />
    <Link to="/notifications">  <i id="icone-C" className="ri-notification-line"></i> </Link> <br /> <br />
    <Link to="/profil"> <i id="icone-C" className="ri-user-line"></i> </Link> <br /> <br />
  
=======
        <Link to="/accueil"> <i id="icone-C" className="ri-home-line"></i> </Link> <br />
        <Link to="/communautes"> <i id="icone-C" className="ri-group-line"></i> </Link> <br />
        <Link to="/message"> <i id="icone-C" className="ri-chat-2-line"></i> </Link> <br />
        <Link to="/notifications">  <i id="icone-C" className="ri-notification-line"></i> </Link> <br />
        <Link to="/profil"> <i id="icone-C"  className="ri-user-line"></i> </Link> <br />
     
>>>>>>> origin/master
  </div>


  
    <div id="BOX">
      <img className="img-A"
        src="/img/amie/homme-gai-tenant-icone-facebook_53876-71093.avif"
        alt="bright image1"
        />
  
    <h3 id="first-title"> <b>CHOURAICHI LAILA</b></h3>

  <button> <Link className="link-A" to="/Profil"> Profil </Link>   </button> 
       
   
  <Link className="Link-B" to="/Publication"> Publication</Link> 
        
  <Link className="Link-Y" to="/contenumultimédia"> Contenu multimédia </Link>  

  <Link className="Link-E" to="/republications"> Republications</Link> 

          
 
  
    

   
 
 
  <div>
      <img className="img-B"
        src="/img/amie/homme-gai-tenant-icone-facebook_53876-71093.avif"
        alt="bright image1"
        />
    </div>
    
    <div>
      
       <h3 id="Last-title"> <b>CHOURAICHI LAILA</b></h3>
        <p className="First-p"> laila chouraichi</p>

        </div>



        
          <img className="img-C"

          src="/img/photos/photos/adorable-chaton-dans-pull-motif-coeur-roses-roses-bougies_1298956-2102.avif"
          alt="bright image1"
        />
        
          <img className="img-D"

          src="/img/photos/photos/fc80a57ef506039be839fff2ac9ee773.jpg"
          alt="bright image1"
        />
          <img className="img-E"

          src="/img/photos/photos/mignon-chaton-moelleux-regardant-au-dessus-boite-cadeaux-forme-coeur-rose-entouree-roses-coeurs-flottants-rubans-creant-scene-romantique-charmante_759447-9859.avif"
          alt="bright image1"
        />
    
        
   <div className="icone">
        <i id="i-6" className="ri-heart-line"></i>
        <i id="i-7" className="ri-chat-ai-line"></i>
        <i id="i-8" className="ri-exchange-funds-line"></i>
        <i id="i-9" className="ri-send-ins-line"> </i>
      </div>

  

      </div >
</body>


    </>
  );
}
