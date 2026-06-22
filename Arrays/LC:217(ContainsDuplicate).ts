// Given an integer array nums, return true if any value appears at least twice in the array, 
// and return false if every element is distinct.

// Example 1:

//     Input: nums = [1,2,3,1]
//     Output: true
//     Explanation:
//     The element 1 occurs at the indices 0 and 3.

// Example 2:

//     Input: nums = [1,2,3,4]
//     Output: false
//     Explanation:
//     All elements are distinct.


function containsDuplicate(nums: number[]): boolean {

// This is the brute force approach which is not optimal and will take O(n^2) time complexity

    // nums.sort((a,b)=> a -b);
    // for(let i = 0 ; i<nums.length;i++){
    //     if(nums[i]==nums[i+1])
    //     return true;
    // }
    // return false;

// This is the optimal approach which will take O(n) time complexity and O(n) space complexity

    let set = new Set();
    for(let i = 0 ; i<nums.length;i++){
        if(set.has(nums[i])){
            return true;
        }
        set.add(nums[i]);
    }
    return false;
};
    

