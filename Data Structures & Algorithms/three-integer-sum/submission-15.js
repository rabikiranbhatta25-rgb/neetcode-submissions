class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
       nums.sort((a,b)=>a-b);
       let sum,result=[];
         for(let i=0;i<nums.length-2;i++){
             if(i>0&&nums[i]===nums[i-1]) continue;
            let target=nums[i];
             let left= i+1;
              let right= nums.length-1;
              while(left<right){
                sum=nums[left]+nums[right]+target;
                if(sum<0){
                    left++
                }else if(sum>0){
                    right--
                }else{
                      result.push([target,nums[left],nums[right]]);
                    while(left<right&&nums[left]===nums[left+1]) left++;
                    while(left<right &&nums[right]===nums[right-1]) right--
                  
                     left++;
                     right--;
                }
              }

         }
         return result
    }
}
