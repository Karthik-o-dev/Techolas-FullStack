# marks = []
# for i in range(0, 5):
#     mark = int(input(f"Enter the mark{i}:"))
#     marks.append(mark)

# total = sum(marks)
# avg = total/len(marks)
# high = max(marks)
# low= min(marks)

# print(total)
# print(avg)
# print(high)
# print(low)


# employee = []
# for i in range(0, 5):
#     emp = input(f"Enter the name{i}:")
#     employee.append(emp)

# print(employee)
# print(len(employee))
# print(sorted(employee))


prices = list(map(int, input("Enter the price:").split(",")))
total = sum(prices)
print(total)
