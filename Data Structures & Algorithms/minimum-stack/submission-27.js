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
       
        let min=this.minStack.length?Math.min(val,this.minStack[this.minStack.length-1]):val
        this.stack.push(val)       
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
