# Lists: Day 2

## Python Reading

- Read the chapter entitled [Lists](https://runestone.academy/ns/books/published/thinkcspy/index.html) from section "Repetitions and References" through section "List Comprehensions". (You may skip the section entitled "The Return of L-Systems".)

## Key Ideas

- List Methods
  - append(item)
  - insert(position, item)
  - pop() or pop(position)
  - sort()
  - reverse()
  - index(item)
  - count(item)
  - remove(item)
- List Append vs. List Concatenation
- for loop list traversal
  - by element
  - by position
- A function parameter can be a list
- A **pure** function does not modify its parameters. In general, modifying a parameter can produce an undesirable **side effect** and should be avoided.
- A function can return a list
- List Comprehensions (this is a shortcut and is optional to understand)
  - `[<expression> for <item> in <sequence>]`
  - `[<expression> for <item> in <sequence> if <condition>]`

## Active Learning

- Read [Hallie Chen's Feb 1, 2019 Article in the Seattle Times](https://www.seattletimes.com/education-lab/student-voices-why-all-kids-need-to-learn-computer-science/)
- She mentions the problem of reversing a list. Try it.
- Here are a few ways to approach the problem:
  - use Python's build in .reverse() method
  - iterate through the list... how many ways can you come up with?
  - use recursion
