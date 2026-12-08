import {png8} from './core.mjs';
self.onmessage=({data})=>{try{const result=png8(data.w,data.h,data.rgba);self.postMessage(result,[result.data.buffer]);}catch(e){self.postMessage({error:e.message});}};
