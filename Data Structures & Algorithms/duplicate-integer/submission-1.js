class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(num) {
        num.sort();
        for(let i=0;i<num.length;i++){
            if(num[i]==num[i+1]) return true;
        }
        return false;
    }
}
