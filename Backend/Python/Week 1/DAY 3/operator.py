# Arithmetic Operator

a = 20
b = 10

print(a + b)
print(a - b)
print(a / b)
print(a * b)
print(a // b)
print(a % b)
print(a ** b)

# assignment operator
x = 10
x += 20
x -= 5
x *= 2
x /= 2
print(x)

# comparison operator
print(10 == 10)
print(10 == "10")
# print('sfga'+10)
print(10 != 10)
print(10 <= 10)
print(10 >= 10)

print(10 > 5 < 10)

# logical operator

# and
print(10 > 4 and 30 > 20)
print(10 > 4 and 30 < 20)
print(10 < 4 and 30 < 20)

# or
print(10 > 4 or 30 > 20)
print(10 > 4 or 30 < 20)
print(10 < 4 or 30 < 20)

# not
print(not 10 > 4)
print(not 10 < 4)

# identity operator
# a = [1, 2,3]
# b = [1,2,3]
# print(a == b)
# print(a is b)

a = [1, 2, 3]
b = a
print(a == b)
print(a is b)

a = [1, 2, 3]
b = a
b.append(4)
print(a == b) #true
print(a is b) #true

# Membership operator
fruits = ['orange', 'apple', 'kiwi']
print('mango' in fruits)
print('kiwi' in fruits)
print('mango' not in fruits)
print('kiwi' not in fruits)

# f-string 
name = 'john'
age = 30
print(f"hello {name} and my age is {age}")

user = {
    "name": "riya",
    "city": "calicut"
}

print(f"my name is {user['name']} and i'm from {user['city']}")