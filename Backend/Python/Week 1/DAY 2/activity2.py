numbers = [10, 20, 30, 40, 50, 60, 70, 80]

print(numbers[:3])
print(numbers[2: 5])
print(numbers[:5])
print(numbers[4:])
print(numbers[:])

# Slicing with Step
print(numbers[::2])
print(numbers[::3])
numbers.reverse()
print(numbers)
print(numbers[1::2])

# Negative Indexing
names = ["John", "David", "Alex", "Peter", "Rahul", "Sam"]
print(names[-1:])
print(names[-3:])
print(names[:-1])
print(names[-2:-5:-1])
