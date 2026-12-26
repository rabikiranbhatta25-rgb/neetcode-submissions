class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let nextRequired,index;
       for(let i=0;i<nums.length;i++){
         nextRequired=target-nums[i];
         if(nums.includes(nextRequired)){
            index= nums.indexOf(nextRequired);
            if(index!==i){
                return[i,index]
            }
         }
       
            
        }
       }
        
    }

