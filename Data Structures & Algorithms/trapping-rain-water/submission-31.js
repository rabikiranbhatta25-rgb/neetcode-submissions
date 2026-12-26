class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {
        let left=0,right=height.length-1;
        let leftMax=0,rightMax=0,maxWater=0,water=0;
        while(left<right){
              if(height[left]<height[right]){
                leftMax=Math.max(height[left],leftMax)
            
                 water=leftMax-height[left];
                 maxWater=maxWater+water
                 left++
              }
              
              else {
             rightMax=Math.max(height[right],rightMax)

                  water=rightMax-height[right];
                 maxWater=maxWater+water
                 right--
              }
        }
        return maxWater
    }
    }