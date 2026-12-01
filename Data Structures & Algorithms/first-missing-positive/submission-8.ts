class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    firstMissingPositive(nums: number[]): number {
        let i = 0;
        const n = nums.length
        while (i < n) {
            const idx = nums[i] - 1;
            if (nums[i] <= 0 || nums[i] > n || nums[i] === nums[idx]) {
                i++;
                continue;
            }

            [nums[i], nums[idx]] = [nums[idx], nums[i]];
        }
        for (let i = 0; i < n; i++) {
            if (nums[i] !== i + 1) return i + 1;
        }
        return n + 1;
    }
}
