number = [1, 2, 3, 4]
new = []
for n in number:
    num = n + 2
    new.append(num)

print(new)


# with comprehension
square = [num ** 2 for num in number]
print(square)


# with condition
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9]
result = [n for n in numbers if n % 2 == 0]
print(result)

oddOreven = ["even" if n % 2 == 0 else "odd" for n in numbers]
print(oddOreven)


a = 10
b = 5

temp = a
a = b
b = temp
print(a)
print(b)
