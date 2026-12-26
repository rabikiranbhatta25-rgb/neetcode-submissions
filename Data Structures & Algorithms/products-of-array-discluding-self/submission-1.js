class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        const prefix=[];
        const suffix=[];
        const output=[];
        let product=1
        for(let i=0;i<nums.length;i++){
           prefix.push(product);
           product*=nums[i]
        }
        product=1;
        for(let i=nums.length-1;i>=0;i--){
          suffix[i]=product
          product*=nums[i]
        }
        for(let i=0;i<nums.length;i++){
            output.push(prefix[i]*suffix[i])
        }
        return output
    }
}
