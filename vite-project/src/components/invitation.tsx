import "../styles/invitation.css";
import { Link } from "react-router";

export default function invitation() {
  return (

    <>

    <body>
      
    

// <div className="Left-section">
    <i id="First-icon"  className="ri-threads-fill"></i> 
    
    <i id="Last-icon" className="ri-notification-line"></i>
     <input className="First-input" type="text" placeholder="text" />

        </div>


<div className="Box">
  
   
   
  <Link className="icone-B" to="/accueil"> <i className="ri-home-line"></i> </Link> <br />
<<<<<<< HEAD
  <Link className="icone-B" to="/communaute"> <i className="ri-group-line"></i> </Link> <br />
=======
  <Link className="icone-B" to="/communautes"> <i className="ri-group-line"></i> </Link> <br />
>>>>>>> origin/master
  <Link className="icone-B" to="/message"> <i className="ri-chat-2-line"></i> </Link> <br />
  <Link className="icone-B" to="/notifications">  <i className="ri-notification-line"></i> </Link> <br />
  <Link className="icone-B" to="/profil"> <i className="ri-user-line"></i> </Link> <br />
      
</div>


  <div className="Box-2">
      <img className="img-B"
        src="/img/amie/homme-gai-tenant-icone-facebook_53876-71093.avif"
        alt="bright image1"
        />
      
       <h1 className="Last-title"> Soumia_Loutfi </h1>
        <p className="First-p"> Voici mon message </p>
 

<button className="Button-1"> Confirmer  </button>

<button className="Button-2"> Supprimer </button>

   <hr />
      
      <img className="img-B"
        src="/img/amie/homme-gai-tenant-icone-facebook_53876-71093.avif"
        alt="bright image1"
        />
      
       <h1 className="Last-title"> Hajar_Andam</h1>
        <p className="First-p"> Voici mon message </p>


        

<button className="Button-1"> Confirmer  </button>

<button className="Button-2"> Supprimer </button>


        <hr />
      

 

      <img className="img-B"
        src="/img/amie/homme-gai-tenant-icone-facebook_53876-71093.avif"
        alt="bright image1"
        />
   

         <h1 className="Last-title"> Loubouna_goumri</h1>
        <p className="First-p"> Voici mon message </p>


        

<button className="Button-1"> Confirmer  </button>

<button className="Button-2"> Supprimer </button>


   <hr />

 
</div>
      
      
</body>


    </>
  );
}
