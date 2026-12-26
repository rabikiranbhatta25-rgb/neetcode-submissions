class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let output = [];
         let map= new Map();
         for(let num of nums){
              map.set(num,(map.get(num)||0)+1);
         }
         let bucket= Array.from({length:nums.length+1},()=>[]);
         for(let [num,count] of map){
            bucket[count].push(num)
         }
         for(let i=nums.length;i>0;i--){
            for(let num of bucket[i]){
                output.push(num);
                if(output.length===k){
                    return output;
                }
            }
         }
    }

}
