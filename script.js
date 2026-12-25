let box=document.querySelector("#output");

const promise=()=>{
	let filterarr=[1,2,3,4].filter((num)=> num%2===0);
	return new Promise((resolve) => {
        setTimeout(() => {
            box.textContent = filterarr;
            resolve(filterarr);
        }, 1000);
    });
}
promise()
.then((even)=>{
	let mularr=even.map((num)=> num*2);
	setTimeout(()=>{
		box.textContent=mularr;
	},2000);
})
