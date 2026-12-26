class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
    const arrayS= [...s].sort()
    const arrayB=[...t].sort();
      if(arrayS.length>arrayB.length){
    for(let i=0;i<arrayS.length;i++){
         if(arrayS[i]===arrayB[i]);
         else{
           return false
         }
    }
    return true;
    }else{
          for(let i=0;i<arrayB.length;i++){
         if(arrayS[i]===arrayB[i]);
         else{
           return false
         }
    }
    return true;
    }
    }
}
