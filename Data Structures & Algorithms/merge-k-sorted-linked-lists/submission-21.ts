/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode[]} lists
     * @return {ListNode}
     */
    mergeKLists(lists: ListNode[]): ListNode {
        while (lists.length > 1) {
            const mergedLists = [];

            for (let i = 0; i < lists.length; i += 2) {
                const merged = this.merge2Lists(lists[i], lists[i + 1]);
                if (merged) mergedLists.push(merged);
            }
            lists = mergedLists;
        }
        return lists[0] || null;
    }
    merge2Lists(l1: ListNode | null, l2: ListNode | null) {
        if (!l1) return l2;
        if (!l2) return l1;

        const out = new ListNode();
        let curr = out;

        while (l1 && l2) {
            if (l1.val < l2.val) {
                curr.next = l1;
                curr = curr.next;
                l1 = l1.next;
            } else {
                curr.next = l2;
                curr = curr.next;
                l2 = l2.next;
            }
        }
        if (l1) curr.next = l1;
        if (l2) curr.next = l2;
        return out.next;
    }
}
