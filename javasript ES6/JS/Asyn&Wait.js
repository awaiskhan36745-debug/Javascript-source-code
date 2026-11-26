 async function show(){
    let p1 = new Promise ((resolve,reject) => {
        console.log("pending");
        setTimeout(() => {
            resolve("complete")
        }, 3000);
        
    })
let a = await p1;
    console.log(a);
}
show();