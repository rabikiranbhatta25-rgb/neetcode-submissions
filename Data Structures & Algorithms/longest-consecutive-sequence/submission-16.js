class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        const set = new Set([...nums]);
        let maxLength=1;
        for(let num of set){
            if(set.has(num+1)&&!set.has(num-1)){
                let current=num+1
                let count=2
                while(set.has(current+1)){
                    ++count
                    ++current;
                }
                maxLength=Math.max(count,maxLength)
            }
        }
        if(set.size===1){
         maxLength=1
        }
        if(set.size===0){
         maxLength=0
        }
        return maxLength
    }
}
