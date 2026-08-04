export const asyncWrap=(fn)=>{

    return function demo(req,res,next){

        fn(req,res,next).catch(next);

    }
    
}