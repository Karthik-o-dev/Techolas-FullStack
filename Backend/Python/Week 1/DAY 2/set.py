my_set = {1, 2, 3, 4, 5, 1}
mixed = {1, 'hello', 3.14}
empty = {}
print(type(my_set))
print(type(mixed))
print(type(empty))
print(my_set)

# set methods

# add(item) - add single Value
number = {10, 20, 30}
number.add(40)
print(number)

# update
number.update([50, 60])
print(number)

# remove
number.remove(10)
# number.remove(100) #keyerror
print(number)

# discard
number.discard(200)
print(number)

# clear
number.clear()
print(number)

# union
num1 = {10, 20, 30}
num2 = {40, 50, 60}
x = num1.union(num2)
print("union:", x)

# intersection
a ={10,20,30}
b = {10,50,30}
y = a.intersection(b)
print("intersection:", y)