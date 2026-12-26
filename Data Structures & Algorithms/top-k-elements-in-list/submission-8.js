class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let output= [];
        let i=0;
      const map= new Map();
      for(let num of nums){
        if(map.has(num)){
            map.set(num,map.get(num)+1)
        }
        else{
            map.set(num,1)
        }

      }
    let sortedMap=new Map([...map.entries()].sort((a,b)=>b[1]-a[1]))
    let array= [...sortedMap.keys()];
    for(let i=0;i<k;i++){
        output.push(array[i])
    }
      return output
    }

}
