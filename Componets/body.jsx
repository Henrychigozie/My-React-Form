import { useState } from "react";

function Practice({value,value2}) {
  let [name,setName]=useState("Henry");
   const [age,setAge]=useState(0);

  const changeName = () => {
   setName("Chigozie");
  }

   const changeAge = () => {
    setAge(age + 2);
  };

    return(
        <>
          <p>{value}:{name}</p>
         < button onClick={changeName}>Change Name</button>

          <p>{value2}:{age}</p>
         < button onClick={changeAge}>Change Age</button>
        </>
    )
    
}

export default Practice;