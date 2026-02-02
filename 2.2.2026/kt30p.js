let n = prompt("Nhập một số nguyên N bất kỳ:");

if(n % 2 === 0){
    console.log(`Số ${n} là số chẵn\n`);
}else{
    console.log(`số ${n} là số lẻ\n`);
}

if(n>0){
    console.log(`Số ${n} là số dương\n`);

    for(let i=1; i=n; i++){
        consolole.log(`các số từ 1 đến n là :${i}\n`)
    }
}else if (n=0){
    console.log(`Số ${n} là số bằng 0\n`);
    console.log(" Giá trị n không hợp lệ để tạo dãy số.\n");
}else{
    console.log(`Số ${n} là số âm\n`);
    console.log(" Giá trị n không hợp lệ để tạo dãy số.\n");
}

