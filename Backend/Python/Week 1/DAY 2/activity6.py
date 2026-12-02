numbers = [10, 20, 10, 30, 20, 40, 30, 50]
A = set(numbers)
B = list(A)
print(B)

#  Shopping List
shopping = ["Milk", "Bread", "Eggs", "Rice", "Sugar"]
shopping.append("butter")
shopping.append("rusk")
print(shopping)
shopping.insert(0, "apple")
print(shopping)
shopping.sort()
print(shopping)
print(len(shopping))

# Student Marks Analysis
marks = [45, 78, 90, 56, 78, 89, 35, 90, 67]
print(max(marks))
print(min(marks))
print(sum(marks))
print(marks.count(90))
marks.sort(reverse=True)
print(marks)
print(marks[0:3])
print(list(set(marks)))


employees = [
    "John", "David", "Alex", "Peter", "Rahul",
    "Sam", "Arun", "Vijay", "Kiran", "Anil"
]
print(employees[:5])
print(employees[-3:])
employees.append("karthi")
print(employees)
employees.remove("Alex")
print(employees)
employees.reverse()
print(employees)
print(len(employees))
