fruits = ['apple', 'orange', 'kiwi', "mango"]
for item in fruits:
    print(item)

course = 'python'
for item in course:
    print(item)

# range() function
for i in range(5):
    print(i)

for i in range(2, 10, 2):
    print(i)

for i in range(10, 1, -1):
    print(i)

# convert range() to list
number = range(0, 11)
print(list(number))

for i in range(len(fruits)):
    print(fruits[i])

for i in range(len(fruits)-1, -1, -1):
    print(fruits[i])

word = 'python'
for i in range(len(word)-1, -1, -1):
    print(word[i])


# while loop
i = 0
while i <= 5:
    print(i)
    i += 1


# break
for i in range(5):
    print(i)
    if i == 3:
        break

# continue
for i in range(5):
    if i == 3:
        continue
    print(i)


# pass 
if True:
    pass

# nested loop 
for i in range(1,6):
    for j in range(6,11):
        print(i,j)


for i in range(5):
    for j in range(5):
        print(" * ", end='')
    print('')