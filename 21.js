function first(){
    third()
    console.log('hello ');
    
}
function second(){
    first()
    console.log('hello ');
    
}
function third(){
   second()
    console.log('hello' );
    
}
first()