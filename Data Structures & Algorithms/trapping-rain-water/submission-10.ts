class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height: number[]): number {
        const stack: number[] = [];
        let res = 0;
        for (let i = 0; i < height.length; i++) {
            while (stack.length > 0 && height[i] >= height[stack.at(-1)]) {
                const mid = height[stack.pop()];

                if (stack.length > 0) {
                    const left = height[stack.at(-1)];
                    const right = height[i];
                    const w = i - stack.at(-1) - 1;
                    const h = Math.min(left, right) - mid;
                    res += w * h;
                }
            }
            stack.push(i);
        }
        return res;
    }
}
