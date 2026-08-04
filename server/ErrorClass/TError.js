export class TError extends Error{
    constructor(statusCode,message){
        super(message)
        this.statusCode=statusCode;
    }
}