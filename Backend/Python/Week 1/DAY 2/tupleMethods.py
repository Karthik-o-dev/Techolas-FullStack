my_tuple = (1,2,3,4)
print(type(my_tuple))

mixed = (1,'hello', True)
print(type(mixed))

nested = (1, (2,3),4)
print(type(nested))

single =(1,) #coma required
print(type(single))

# indexing

print(my_tuple[0])
print(my_tuple[-1])

# tuple methods
# count(item) -count occurence i=of item
number = (1,2,3,2,4,2)
print(number.count(2))

# index(item) -find firdt index of item
print(number.index(2))