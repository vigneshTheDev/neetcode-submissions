class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    firstMissingPositive(nums: number[]): number {
        for (let i = 0; i < nums.length; i++) {
            if (nums[i] < 0) nums[i] = 0;
        }

        for (let i = 0; i < nums.length; i++) {
            const idx = Math.abs(nums[i]) - 1;
            if (nums[idx] > 0) nums[idx] *= -1;
            if (nums[idx] === 0) nums[idx] = - (nums.length + 1)
        }

        for (let i = 0; i <= nums.length; i++) {
            if (nums[i] >= 0) return i + 1;
        }
        return nums.length + 1;
    }
}
