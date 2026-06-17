  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
//   import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-analytics.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyDYPQdPV0BD3c5C1MwJTDhlGKzKL5hYePg",
    authDomain: "authenticating-c76ff.firebaseapp.com",
    projectId: "authenticating-c76ff",
    storageBucket: "authenticating-c76ff.firebasestorage.app",
    messagingSenderId: "966955661775",
    appId: "1:966955661775:web:97b38da7b76f58b0ce3aba",
    measurementId: "G-5HG64TPWKX"
  };

 const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

let getSbtn = document.querySelector('#sbtn')

if (getSbtn) {

    getSbtn.addEventListener('click', () => {
        let email = document.querySelector("#semail").value.trim()
        let password = document.querySelector("#spass").value.trim()
        createUserWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                const user = userCredential.user;
                console.log(user.email)

         
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                console.log(errorCode, errorMessage)
            });
    })

}




let lbtn = document.querySelector("#lbtn")

if (lbtn) {

    lbtn.addEventListener('click', () => {
        let email = document.querySelector("#lemail").value.trim()
        let password = document.querySelector("#lpass").value.trim()

        signInWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                const user = userCredential.user;
                console.log(`${user.email} login success`)
                
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                console.log(errorCode, errorMessage)
            });


           

    })

}



function signup(){
    console.log('check')
}
window.signup = signup

