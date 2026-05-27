// module pattern make immediate invoke function expression
let m = 0 
let bank = (function () {
     let balance = 89998;

     function checkBalance(){
        console.log(balance)
     }

     function withdraw(val){
        if(val <= balance){
            balance-=val
            console.log(balance);
        }else{
            console.log("Insufficient")
        }
     }
        return {
         bal : checkBalance,  // for reveling module pattern 
        withdraw
    };

  
    
     })();  