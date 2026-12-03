user = {
    'name': 'karthi',
    'age': 22,
    'place': 'melattur'
}
# print(user['name'])
# user['name'] = 'bijith'
# print(user)
# print(type(user))

# dict methods

# key()
result = user.keys()
print(result)

# values()
a = user.values()
print(a)

# items()
b = user.items()
print(b)

# get()
c = user.get('city', 'this key is not found')
print(c)

# pop() - remove and return the value 
x = user.pop('name')
print(x)

# update() 
marks = {
    'python': 20,
    'react':23,
    'javacript':30
}

user.update(marks)
print(user)

# copy() 
d = user.copy()
print(d)

# clear()
user.clear()
print(user)