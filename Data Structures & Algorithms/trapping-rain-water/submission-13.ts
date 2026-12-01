class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height: number[]): number {
        let stack: number[] = []
        let res = 0
        for (let i = 0; i < height.length; i++) {
            while(stack.length && height[i] >= height[stack.at(-1)]) {
                const mid = height[stack.pop()]
                if (!stack.length) continue

                const left = height[stack.at(-1)]
                const right = height[i]
                const h = Math.min(left, right) - mid
                const w = i - stack.at(-1) - 1
                res += h * w
            }
            stack.push(i)
        }
        return res
    }
}
