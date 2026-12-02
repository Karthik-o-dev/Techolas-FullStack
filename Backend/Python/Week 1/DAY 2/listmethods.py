# List Method

# append(item)
number = [1, 2, 3]
number.append(4)
number.append('hello')
number.append([5, 6])
print(number)

# insert(index, element)
number.insert(0, 100)
print(number)

# extend(iterable) -add multiple element

num = [1, 2, 3]
num.extend([4, 5, 6])
print(num)

# remove(item) - remove first occurence

num1 = [1, 2, 3, 2]
num1.remove(2)
print(num1)

# pop(index) - remove and return element

num2 = [1, 2, 3, 4]
num2.pop(0)
print(num2)
x = num2.pop(0)
print(x)

# clear() - remove all element

num3 = [1, 2, 3, 4]
num3.clear()
print(num3)

# sort() - sort in place(ascending)

num4 = [20, 10, 45, 23]
num4.sort()
print(num4)
num4.sort(reverse=True)  # descending
print(num4)

# reverse
num5 = [10, 20, 30, 40, 50]
num5.reverse()
print(num5)

# count

num6 = [10,20,10,30,10]
x = num6.count(10)
print(x)


