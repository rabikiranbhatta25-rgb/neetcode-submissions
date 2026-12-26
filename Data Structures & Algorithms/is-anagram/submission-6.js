class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
         if(s.length!==t.length)
     return false;
    const arrayS= [...s].sort().join('')
    const arrayB=[...t].sort().join('')
     return arrayS===arrayB
    }
}
