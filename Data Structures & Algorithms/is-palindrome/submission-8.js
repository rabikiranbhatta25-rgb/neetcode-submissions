class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        const uppercase= s.toUpperCase();
       let l=0,r=s.length-1;
       let array= new Array(26).fill(0);
       let front,back;
      while(l<r){
         front=uppercase.charAt(l);
         back=uppercase.charAt(r);
         while(front==='!'||front==='.'||front==='?'||front===" "||front==="'"||front===","||front===':'||front==='['){
           ++l;
           front=uppercase.charAt(l)
         }
         while(back==='!'||back==='.'||back==='?'||back===" "||back==="'"||back===","||back===':'||back===']'){
           --r;
           back=uppercase.charAt(r)
         }
        
         console.log(back);
         if(front!==back) return false
         ++l;
         --r;
      } 
      return true

    }

}
