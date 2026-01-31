import React from "react";
import ReactDOM from "react-dom/client"

// const newElement=<h1>hello dear</h1>

// const Reactroot = ReactDOM.createRoot(document.getElementById('root')); 
// Reactroot.render(div1);
// Reactroot.render(newElement);

//JSX: code like html we can write in js it is not part of react 

/* BABEL:  <h1>hello dear</h1> this convert into react by babel
   
         babel:                                                       render:
     jsx=> react.creareelement()=> react element=>html element(js obj) => html element  */

//jsx : js ka expression

const name="mohit";
const obj={
    name:"dost",
    age:23,
    salary:60,
};
const obj2={
    backgroundColor:"black",
    color:"pink"
};
                        //REACT ELEMENT
const newElement= 
     <>
            <h1 id="first" className="second">hello dear {name}</h1>
            <h2 style={obj2}>mja aaya {obj.age}</h2>
            <p>hi {obj.name}</p>
     </>

const Reactroot = ReactDOM.createRoot(document.getElementById('root')); 

Reactroot.render(newElement);     

//{} aise krne pe strig me nhi jayega

//style me 2 {} isiliye aaate hai kyuki style atttribute ko chahiye object



//REACT COMPONENT

/* 1.CLASS BASED COMPNENT  old
   2.FUNCTION BASED COMPONENT  =function kaise likhte hai whi hai 
*/
function greet(){
    return <h1 style={obj2}>aur bhai kya haal chal</h1>
}
const meet=()=>{
    return <h2>Mst bhai</h2>
}
const newElement2=greet();
const newElement3=meet();
const newElement4=<>{newElement2}{newElement3}</>

Reactroot.render(newElement4);

//    Reactroot.render(greet());
//     Reactroot.render(meet());

//to show both

//    Reactroot.render(<>{greet()} {meet()}</>);




/*   npm init :to install package json
     npm install react : 
     npm install react-dom
     npm install parcel or -D parcel
     npx parcel index.html
*/



//{} iske andar sirf array string and number ko show krte hai na ki statement