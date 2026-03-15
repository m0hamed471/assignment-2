/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
var findKthPositive = function(arr, k) {
    var miss = []
    for (let i = 1; miss.length < k; i++) {
        if (!arr.includes(i)) {
            miss.push(i)
        }
    }

    return miss.at(k - 1)
};
findKthPositive([5, 7, 8, 10], 3)