<template>
  <div
    class="container scroll-bar"
    style="padding: 0 16px; text-align: left; width: calc(100% - 32px)"
  >
    <h2>ElectricS01's Calculator</h2>
    <p>
      A simple calculator capable of order of operations and factorials using
      JavaScript
    </p>
    <label for="equation">Enter your equation:</label>
    <input id="equation" v-model="equation" autocomplete="off" />
    <p id="result" class="text-main">
      {{ resultant }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from "vue"

type Token = string | number

const equation = ref("")
const resultant = ref<string | number | null>(null)

const calculate = (operator: string, operand1: number, operand2: number) => {
  switch (operator) {
    case "+":
      return operand1 + operand2
    case "-":
      return operand1 - operand2
    case "*":
      return operand1 * operand2
    case "/":
      return operand1 / operand2
    case "^":
      return operand1 ** operand2
    default:
      throw new Error("Invalid operator")
  }
}
const factorial = (n: number) => {
  if (n === 0 || n === 1) {
    return 1
  }
  let result = 1
  for (let i = 2; i <= n; i++) {
    result *= i
  }
  return result
}
const evaluateExpression = (tokens: Token[]) => {
  const precedence = new Map<string, number>([
    ["+", 1],
    ["-", 1],
    ["*", 2],
    ["/", 2],
    ["^", 3],
    ["!", 4]
  ])

  const values: number[] = []
  const operators: string[] = []

  const applyOperator = () => {
    const operator = operators.pop()
    const operand2 = values.pop()
    const operand1 = values.pop()
    if (operator === undefined || operand1 === undefined || operand2 === undefined) {
      throw new Error("Invalid expression")
    }
    values.push(calculate(operator, operand1, operand2))
  }

  for (const token of tokens) {
    if (!Number.isNaN(Number(token))) {
      values.push(parseFloat(String(token)))
      continue
    }
    if (typeof token !== "string") {
      throw new Error(`Invalid token: ${token}`)
    }

    const tokenPrecedence = precedence.get(token)
    if (tokenPrecedence !== undefined) {
      while (operators.length > 0) {
        const topPrecedence = precedence.get(operators[operators.length - 1])
        if (topPrecedence === undefined || topPrecedence < tokenPrecedence) {
          break
        }
        applyOperator()
      }
      operators.push(token)
    } else if (token === "(") {
      operators.push(token)
    } else if (token === ")") {
      while (operators.length > 0 && operators[operators.length - 1] !== "(") {
        applyOperator()
      }
      if (operators.length === 0 || operators[operators.length - 1] !== "(") {
        throw new Error("Mismatched parentheses")
      }
      operators.pop()
    } else {
      throw new Error(`Invalid token: ${token}`)
    }
  }
  while (operators.length > 0) {
    applyOperator()
  }

  if (values.length !== 1) {
    throw new Error("Invalid expression")
  }

  return values[0]
}
const calculateResult = () => {
  try {
    const regex = /(\d*\.?\d+)|([+\-*/()]|\^|!)/g
    const tokens = equation.value.match(regex)

    if (tokens === null) {
      resultant.value = "0"
      return
    }
    const result: Token[] = []
    for (let i = 0; i < tokens.length; i++) {
      if (tokens[i] === "-" && i > 0 && tokens[i - 1] === "^") {
        const merged = tokens[i] + tokens[i + 1]
        result.pop()
        result.push("^", merged)
        i++
      } else if (tokens[i] === "(" && i > 0) {
        if (!Number.isNaN(Number(tokens[i - 1])) || tokens[i - 1] === ")") {
          if (result[result.length - 1] !== "*") {
            result.push("*", tokens[i])
          } else {
            result.push(tokens[i])
          }
        } else {
          result.push(tokens[i])
        }
      } else if (tokens[i] === ")" && i < tokens.length - 1) {
        if (!Number.isNaN(Number(tokens[i + 1])) || tokens[i + 1] === "(") {
          if (result[result.length - 1] !== "*") {
            result.push(tokens[i], "*")
          } else {
            result.push(tokens[i])
          }
        } else {
          result.push(tokens[i])
        }
      } else if (tokens[i] === "!") {
        const prevToken = result[result.length - 1]
        if (!Number.isNaN(Number(prevToken))) {
          result.pop()
          const num = parseFloat(String(prevToken))
          result.push(factorial(num))
        } else {
          result.push(tokens[i])
        }
      } else {
        result.push(tokens[i])
      }
    }
    resultant.value = evaluateExpression(result)
  } catch (e) {
    if (!(e instanceof Error)) throw e
    resultant.value = e.message
  }
}
watch(equation, calculateResult)
</script>
