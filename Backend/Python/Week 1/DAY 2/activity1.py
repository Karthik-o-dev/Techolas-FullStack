#  Add Elements
A = [10, 20, 30]
A.append(40)
A.append('python')
print(A)

# Insert Elements
B = [10, 20, 30, 40]
B.insert(0, 100)
B.insert(2, 500)
print(B)

#  Extend a List
C1 = [1, 2, 3]
C2 = [4, 5, 6]
C1.extend(C2)
print(C1)

#  Remove Elements
D = [10, 20, 30, 20, 40, 20]
D.remove(20)
print(D)
# D.remove(50)

# Pop Elements
E = [100, 200, 300, 400, 500]
E.pop()
print(E)
E.pop(1)
print(E)

# Clear a List
F = [100, 200, 300, 400, 500]
F.clear()
print(F)

# Sort a List
G = [45, 12, 89, 23, 67, 5]
G.sort()
print(G)
G.sort(reverse=True)
print(G)

#  Reverse a List
H = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
H.reverse()
print(H)

# Count Occurrences 
I = [10, 20, 10, 30, 10, 40, 20]
X = I.count(10)
print(X)
Y = I.count(20)
print(Y)
