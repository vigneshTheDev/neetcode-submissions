class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height: number[]): number {
        let l = 0
        let r = height.length - 1

        let lMax = 0
        let rMax = 0

        let res = 0

        while (l < r) {
            if (height[l] < height[r]) {
                lMax = Math.max(lMax, height[l])
                res += lMax - height[l]
                l++
            } else {
                rMax = Math.max(rMax, height[r])
                res += rMax - height[r]
                r--
            }
        }
        return res
    }
}
