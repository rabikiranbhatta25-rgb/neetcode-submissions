class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens) {
        let stack = []
        let num1, num2;
        for (let num of tokens) {
            if (num === "+") {
                let addValue = stack.pop() + stack.pop();
                stack.push(addValue)
            } else if (num === "-") {
                num1 = stack.pop();
                num2 = stack.pop();



                stack.push(num2 - num1)
            } else if (num === "*") {


                stack.push(stack.pop() * stack.pop())
            }
            else if (num === "/") {
                num1 = stack.pop();

                num2 = stack.pop()

                stack.push(Math.trunc(num2 / num1)
                )

            }
            else {
                stack.push(Number(num));
            }
        }
        return stack.pop();
    }
}
