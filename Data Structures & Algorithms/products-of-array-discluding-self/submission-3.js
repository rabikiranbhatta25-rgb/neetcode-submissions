class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let product=1;
        let output=[];
        for(let i=0; i<nums.length;i++){
            output.push(product);
            product*=nums[i]
        }
        product=1
        for(let i=nums.length-1;i>=0;i--){
           output[i]*=product
            product*=nums[i]
        }
        return output;
    }
}
