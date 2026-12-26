class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
       nums.sort((a,b)=>a-b);
       let left,arr=[];
       let right,sum,target;
       for(let i=0;i<nums.length-2;i++){
       
        right=nums.length-1;
          if(i>0&&nums[i]===nums[i-1]){
         continue;
          }
           left=i+1;
           target=-(nums[i]);
         
           while(left<right){
         
          sum=nums[left]+nums[right];
            if(sum>target){
            right--
            }  
            else if(sum<target){
                left++
            } else{
                 while(left<right &&nums[left]===nums[left+1]){
              left++  
          }
          while(left<right && nums[right]===nums[right-1])
          {
           right--
          }
           arr.push([-(target),nums[left],nums[right]])
                left++;
                right--;
            } 

           }
       }
                  return arr

    }
}
