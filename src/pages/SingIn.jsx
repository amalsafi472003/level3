import Header from "../component/Header";
import Footer from "../component/Footer";
import { Helmet } from "react-helmet-async";
import {Link} from "react-router";
import {auth} from "../firebase/Config"
import { signInWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import { useNavigate } from "react-router";


export default function SingIn() {
    let navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error2, setError2] = useState(false);
  const [massegeError, setMassegeError] = useState("false");
  return (
    <div>
        <Helmet>
          <title>SignIn</title>
        </Helmet>
        <Header/>
        <main>
          <form>
            {true }
            <input onChange={(eo) => {
              setEmail(eo.target.value)
            }} required placeholder="enter emial" type="email"/>
            <input onChange={(eo) => {
              setPassword(eo.target.value)
            }} required placeholder="enter password" type="password"/>
<button onClick={(eo) => {
  eo.preventDefault()
signInWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // Signed in 
    const user = userCredential.user;
    //console.log("user");
    navigate("/")
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    setError2(true)
     switch (errorCode) {
case "auth/invalid-email":
    setMassegeError("Wrong Email")
    break;
    case "auth/invalid-credential":
    setMassegeError("Wrong Paasword")
    break;
      case "auth/too-many-requests":
    setMassegeError("try later..........")
    break;
    default:
    setMassegeError("Wrong")
    }
    console.log("Fail");
  });
}}>Sign in</button>
<p className="account"><Link to="/Signup">Dont have an account?Sign up</Link></p>
         {error2 && <p>{massegeError}</p>}
          </form>
        </main>
        <Footer/>
      </div>
  )
}
