//promise

let p1= new Promise(function executor(resolve,reject){

  console.log("hi");
  console.log("byee");

  setTimeout(()=>{
    reject("gaming");
  },5000) 

});

console.log(p1)

p1.then(function(data){
  console.log(".then executed",data)
})

p1.then(function(){
  console.log("test done")
});

console.log("Ans",ans)


p1.catch((data)=>{
  console.log("Catch executed",data)
})


