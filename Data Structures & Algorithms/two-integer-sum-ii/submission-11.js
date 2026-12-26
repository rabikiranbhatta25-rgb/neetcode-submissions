class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let k=0,r=numbers.length-1;
        let sum;
        for(let i=0;i<=numbers.length-1;i++){
            sum =numbers[k]+numbers[r];

           if(sum===target){
            return [k+1,r+1]
           }
           else if(sum>target){
            r--
           }else if(sum<target){
            k++
           }
            
        }  
    }
}
