class MinStack {
    constructor() {
        this.stack=[];
        this.min;
        this.minStack=[];
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        if(this.stack.length===0){
      this.min=Infinity;
        }
        this.stack.push(val)
        this.min=Math.min(val,this.min);
        this.minStack.push(this.min)
         
    
    }


    /**
     * @return {void}
     */
    pop() {
        this.stack.pop()
        this.minStack.pop()
        this.min=this.minStack[this.minStack.length-1]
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
