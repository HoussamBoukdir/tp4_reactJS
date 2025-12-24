let t1=["Ahmed", "Ali", "Nabil", "Said"];

for(let i in t1){
    console.log(t1[i]);
}

console.log();

for(let x of t1){
    console.log(x);
}

console.log();

t1.forEach(x=>console.log(x));

console.log();

for(let i=0; i<t1.length; i++){
    console.log(`t1[${i}]=${t1[i]}`)
}
