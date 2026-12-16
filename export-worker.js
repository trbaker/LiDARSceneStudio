importScripts('slpk.js');
self.onmessage=async({data})=>{try{const blob=await SLPK.build(data,data.name,data.vertical,value=>self.postMessage({type:'progress',value}));self.postMessage({type:'done',blob});}catch(e){self.postMessage({type:'error',message:e.message||String(e)});}};
