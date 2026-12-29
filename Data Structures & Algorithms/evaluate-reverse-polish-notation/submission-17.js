class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens) {
        let stack=[]
        let num1,num2;
         for(let num of tokens){
            if(num==="+"){
                let addValue=Number(stack.pop())+Number(stack.pop());
                console.log(addValue)
                stack.push(addValue)
            }else if(num==="-"){
             num1=Number(stack.pop());
             num2=Number(stack.pop())
             
                let subValue=num2-num1;
        console.log(subValue)
                stack.push(subValue)
            }else if(num==="*"){
                let mulValue=Number(stack.pop())*Number(stack.pop())
                console.log(mulValue)
                stack.push(mulValue)
            }
            else if(num==="/"){
                num1=stack.pop();

             num2=stack.pop()
             
              stack.push(              Math.trunc(num2/num1)
)

            }
            else{
                stack.push(Number(num));
            }
         }
         return stack.pop();
    }
}
