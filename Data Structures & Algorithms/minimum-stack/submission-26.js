class MinStack {
    constructor() {
        this.stack=[];
        this.minStack=[];
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
       let min=val
        this.stack.push(val)
        if(this.minStack.length>0){
         min=Math.min(min,this.minStack[this.minStack.length-1]);
        }
       
        this.minStack.push(min)
         
    
    }


    /**
     * @return {void}
     */
    pop() {
        this.stack.pop()
        this.minStack.pop()
      
    }

    /**
     * @return {number}
     */
    top() {
       return this.stack[this.stack.length-1]
    }

    /**
     * @return {number}
     */
    getMin() {
        if(this.minStack.length>0){
    return this.minStack[this.minStack.length-1] 
        }
    }
}
