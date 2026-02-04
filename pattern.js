let num=5;
let ele="*"
for(let i=0;i<num;i++){

    console.log(ele)
    ele=ele+ele[i]
}


//method 2


for(let i=1;i<=num;i++){
    ele=""
    for(let j=1;j<=i;j++){
        ele=ele+"*"
    }
    console.log(ele)
}