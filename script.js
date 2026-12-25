let box=document.querySelector("#output");
let arr=[1,2,3,4];

function filter(){
	return new Promise((resolve,reject)=>{
			resolve(arr);
	});
}
filter()
.then((data)=>{
	let filterarr=data.filter((num)=> num%2===0);
	return new Promise((resolve) => {
        setTimeout(() => {
            box.textContent = filterarr;
            resolve(filterarr);
        }, 1000);
    });
})
.then((even)=>{
	let mularr=even.map((num)=> num*2);
	setTimeout(()=>{
		box.textContent=mularr;
	},2000);
})
