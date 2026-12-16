
//for(let i=0;i<=4;i++){
  //  let row=""
    
    
 //for(let j=0;j<=4;j++)
 //  {

  //  if((i==0||i==4||j==4||j==0)) {
        
    
   // row=row+'*';

   //   }
    //  else{
    //    row=row+" ";
     // }
     
    
   // }
   // console.log(row)
   
    
   // }


for (let i=0;i<=3;i++)
{
    let row=" "
for(let j=0;j<=3;j++)
{
    if((i==j)||(i+j==3))
    {
        row=row+""
    }
    else{
        row=row+"*"
    }
}
console.log(row)
}