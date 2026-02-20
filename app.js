function pickcomputerMove(){
    const randomNumber = Math.random();
            let computerMove;
            if(randomNumber >=0 && randomNumber<1/3){
                computerMove = 'tas';
                
            }else if(randomNumber >=1/3 && randomNumber<2/3){
               computerMove = 'kagıt';
               
            }else if(randomNumber >=2/3){
                computerMove = 'makas';
            }
               
               
            
            console.log('bilgisayar: ' + computerMove)
            return computerMove;
}