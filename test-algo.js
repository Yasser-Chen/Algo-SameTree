function TreeNode(val, left, right) {
    this.val = (val === undefined ? 0 : val)
    this.left = (left === undefined ? null : left)
    this.right = (right === undefined ? null : right)
}

/**
 * @param {TreeNode} p
 * @param {TreeNode} q
 * @return {boolean}
 */
var isSameTree = function (p, q) {

    if (!p && !q) return true;
    if (!p || !q) return false;
    if (p.val != q.val) return false;

    return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
};


var isSameTree = function (p, q) {
    const stack = [[p, q]];

    while (stack.length) {
        const [P, Q] = stack.pop();

        if (!P && !Q) continue;
        if (!P || !Q) return false;
        if (P.val !== Q.val) return false;

        stack.push([P.left, Q.left]);
        stack.push([P.right, Q.right]);
    }

    return true;
};
