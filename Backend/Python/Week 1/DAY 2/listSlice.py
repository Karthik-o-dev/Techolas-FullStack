# List slice
# lsit[start:stop:step]
num1 = [20,30,15,20,65,5]
print(num1[0: 3])
print(num1[:4])
print(num1[3:])
print(num1[::2])

# negative indexing

print(num1[-4: -1])
print(num1[-4: ])
print(num1[: -1])

# build in function 
# -----------------------
# length() - build in fun()

print(len(num1))
print(min(num1))
print(max(num1))
print(sum(num1))
print(sorted(num1))
