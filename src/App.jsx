import { useState } from "react";

export default function App(){
//Q1. Urlify a given string by inserting space between words in a string.
const Urlify = ({myStr}) => {
    let arr =[];
	for(let i=0; i < myStr.length ; i++ ){
        if(myStr[i] === " "){
            arr.push("%20");
        }else{
            arr.push(myStr[i]);
        }
    }
    const newArr=arr.join("");
    console.log(newArr);
    return newArr;
}

// console.log(urlify("neog camp is back"));
// Expected Output: neog%20%camp%20%is%20%back

// Q2.Write a function ‘compressString’ to compress the given string.
const CompressString = ({str}) => {
    let result="";
    let count = 1;
	for(let i = 0 ; i < str.length ; i++){
        if(str[i] === str[i+1]){
            count = count + 1;
        }else{
            //Add Character count + result
            result += str[i]+count;
            //reset count to 1
            count =1;
        }
    }
    console.log(result);
    return result;
}

// console.log(compressString("aaaabbccc"));

// Expected Output: a4b2c3

// Q3.1. Create a ‘Hello Kitty Images’ app using React JS. Take input as “limit” (a number) from user and get that many number of cat data on click of a “Get Cat Images” button. Render images of cats from the fetched data. Also add the alt value dynamically.
    
    // API to get data: [https://api.thecatapi.com/v1/images/search?limit=](https://api.thecatapi.com/v1/images/search?limit=10)<limit>
    
    // Here <limit> should be your user input. It can be any number.

//   function HelloKittyImages(){
//     const [userInput, setuserInput] = useState("");
//     const [showImages,setShowImages] = useState([]);
//     const handleInput =(event)=>{
//         setuserInput(Number(event.target.value));
//     }
//     const handleGetData =async ()=>{

    
//         try{
//              const response = await fetch(`https://api.thecatapi.com/v1/images/search?limit=${Number(userInput)}`);
//             let data = await response.json();
//             console.log(data);
// return setShowImages(data);
//         }catch(err){
//             console.log(err);
//         }

//     }
function HelloKittyImages() {

    const [userInput, setuserInput] = useState("");
    const [showImages, setShowImages] = useState([]);

    const handleInput = (event) => {
        setuserInput(event.target.value);
    }

    const handleGetData = async () => {
console.log("Input Value:", userInput);
        try {

            console.log(userInput);

            const response = await fetch(
                `https://api.thecatapi.com/v1/images/search?limit=${Number(userInput)}`
            );

            const data = await response.json();

            console.log(data);

            setShowImages(data.slice(0,userInput));

        } catch (err) {
            console.log(err);
        }
    }

    return (
        <div>

            <input
                type="number"
                value={userInput}
                placeholder="Enter a number"
                onChange={handleInput}
            />

            <button onClick={handleGetData}>
                Get Data
            </button>

            <div>
                {showImages.map((cat) => {
                    return (
                        <img
                            key={cat.id}
                            src={cat.url}
                            alt={cat.id}
                            width="200"
                            height="200" style={{margin:"5px"}}
                        />
                    )
                })}
            </div>

        </div>
    )
}
    //     return(
    //         <div>
    //             <input type="number" placeholder="Enter a number" onChange={handleInput} />
    //             <button onClick={handleGetData}>Get Data</button>
    //             <div>
    //                 {showImages.map((cat) => {
    //                     return(
    //                     <img key={cat.id} src={cat.url} alt={cat.id} width="200"/>
    //                     )
    //                 })}
    //             </div>
    //         </div>
    //     )
    // }

return(
    <>
    <Urlify myStr="neog camp is back" />
    <br />
    <CompressString str="aaaabbbcc" />
    <br />
    <HelloKittyImages />
    </>
)
}

