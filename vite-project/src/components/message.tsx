import "../styles/message.css";
import { Link } from "react-router";

export default function Message() {
  return (

    <>

    <body>
      
    

<<<<<<< HEAD
<div id="right-section">
=======
<div className="right-section">
>>>>>>> origin/master
    <i id="First-icon"  className="ri-threads-fill"></i> 
    
    <i id="Last-icon" className="ri-notification-line"></i>
     <input className="First-input" type="text" placeholder="text" />

        </div>
<div className="Section-Y">
   
  <Link className="icone-C" to="/accueil"> <i className="ri-home-line"></i> </Link> <br />
<<<<<<< HEAD
  <Link className="icone-C" to="/communaute"> <i className="ri-group-line"></i> </Link> <br />
=======
  <Link className="icone-C" to="/communautes"> <i className="ri-group-line"></i> </Link> <br />
>>>>>>> origin/master
  <Link className="icone-C" to="/message"> <i className="ri-chat-2-line"></i> </Link> <br />
  <Link className="icone-C" to="/notifications">  <i className="ri-notification-line"></i> </Link> <br />
  <Link className="icone-C" to="/profil"> <i className="ri-user-line"></i> </Link> <br />
      
</div>




  


<<<<<<< HEAD
=======
<button className="first-button"><Link className="link-B" to="/message"> Message </Link> </button>

<button className="Second-button"><Link className="link-B" to="/invitation"> invitation  </Link></button>


>>>>>>> origin/master
      
  <div className="Section-A">
      <img className="img-B"
        src="/img/amie/homme-gai-tenant-icone-facebook_53876-71093.avif"
        alt="bright image1"
        />
      
       <h1 className="Last-title"> Soumia_Loutfi </h1>
        <p className="First-p"> Voici mon message </p>
 



        <hr />
      

      <img className="img-B"
        src="/img/amie/homme-gai-tenant-icone-facebook_53876-71093.avif"
        alt="bright image1"
        />
      
       <h1 className="Last-title"> Hajar_Andam</h1>
        <p className="First-p"> Voici mon message </p>

        <hr />
      
      
      <img className="img-B"
        src="/img/amie/homme-gai-tenant-icone-facebook_53876-71093.avif"
        alt="bright image1"
        />
   

         <h1 className="Last-title"> Loubouna_goumri</h1>
        <p className="First-p"> Voici mon message </p>

   <hr />

<<<<<<< HEAD

<button className="first-button"><Link className="link-B" to="/message"> Message </Link> </button>

<button className="Second-button"><Link className="link-B" to="/invitation"> invitation  </Link></button>

=======
>>>>>>> origin/master
 
</div>
      
      
</body>


    </>
  );
}
