class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        
        let arr=[],index=0,output=true;
        function push(value){
          arr[index]=value;
          index++
        
        }
        function pop(){
            if(arr.length===0){
                return "false"
            }else{
              index--;
              let removed= arr[index];
              arr.length=index;
              return removed
                
            }

        }
        let pair={
            ")":"(",
            "}":"{",
            "]":"["
        }
        for(let value of s){
            if(value==="{"||value==="["||value==="("){
                push(value)
            }else{
            let values=pop();
            if(values!==pair[value]){
                output=false
                break
            }
            }
        }
        if(index!==0){
      return output=false
        }
           
       return output 
    }
     
}
