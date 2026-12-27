class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        
        let stack=[];
         let pair={
            "}":"{",
            ")":"(",
            "]":"["
         }
        for(let value of s){
        if(value==="{"||value==="["||value==="("){
            stack.push(value)
        }else{
            if(stack.pop()!==pair[value]){
                return false
            }
        }
        }
        return stack.length===0
    }
     
}
