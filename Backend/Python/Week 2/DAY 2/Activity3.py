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


# prices = list(map(int, input("Enter the price:").split(",")))
# total = sum(prices)
# print(total)


# neg = int(input("Enter the num:"))
# print(abs(neg))


# def electricity_bill(units):

#     if units <= 100:
#         bill = units * 2

#     elif units <= 200:
#         bill = (100 * 2) + ((units - 100) * 3)

#     else:
#         bill = (100 * 2) + (100 * 3) + ((units - 200) * 5)

#     return bill


# units = int(input("Enter consumed units: "))

# bill = electricity_bill(units)

# print("Electricity Bill: ₹", bill)


# def palindrome(word):

#     if word == word[::-1]:
#         print(word, "is a palindrome.")
#     else:
#         print(word, "is not a palindrome.")


# word = input("Enter a word: ")

# palindrome(word)


# def balance(bal, amount):
#     if amount<=0:
#         print("enter valid num")
#     elif amount <= bal:
#         bal = bal -amount
#         print(bal)
#     else:
#         print('insufficient')

# bal = int(input("bal:"))
# amount = int(input("amont:"))

# balance(bal, amount)

# def calculate_grade(marks):

#     if marks >= 90 and marks <= 100:
#         return "A+"

#     elif marks >= 80:
#         return "A"

#     elif marks >= 70:
#         return "B"

#     elif marks >= 60:
#         return "C"

#     elif marks >= 0:
#         return "Fail"

#     else:
#         return "Invalid Marks"


# marks = int(input("Enter marks: "))

# grade = calculate_grade(marks)

# print("Grade:", grade)


# def check_password(password):

#     uppercase = False
#     digit = False
#     special = False

#     for char in password:

#         if char.isupper():
#             uppercase = True

#         elif char.isdigit():
#             digit = True

#         elif not char.isalnum():
#             special = True

#     if len(password) >= 8 and uppercase and digit and special:
#         print("Password Strength: Strong")
#     else:
#         print("Password Strength: Weak")


# password = input("Enter password: ")

# check_password(password)


# def calculate_discount(amount):

#     if amount > 5000:
#         discount = amount * 0.20

#     elif amount > 3000:
#         discount = amount * 0.10

#     else:
#         discount = 0

#     final_amount = amount - discount

#     print("Discount:", discount)
#     print("Final Amount:", final_amount)


# amount = int(input("Purchase Amount: "))

# calculate_discount(amount)


# salaries = [20000, 25000, 30000, 40000]

# updated_salaries = list(map(lambda salary: salary * 1.10, salaries))

# print("Updated Salaries:", updated_salaries)


# Marks = [35, 78, 45, 90, 60, 25]
# eligible = list(filter(lambda x: x >= 50, Marks))
# print(eligible)


# products = [('Laptop', 50000), ('Mouse', 500), ('Keyboard', 1500)]
# sorted = sorted(products, key=lambda product: product[1])
# print(sorted)


# Names = ['Anu', 'Rahul', 'Jonathan', 'David', 'Alexander']
# more = list(filter(lambda x: len(x) > 5, Names))
# print(more)


# def invoice_generator():

#     number = 1001

#     while True:
#         yield number
#         number += 1


# count = int(input("Enter number of invoices: "))

# generator = invoice_generator()

# for i in range(count):
#     print(next(generator))


# def even(limit):
#     for number in range(2,limit + 1,2):
#         yield number

# limit = int(input("Enter the number:"))

# for number in even(limit):
#     print(number, end=" ")


# def table(num):
#     for i in range(1, 11):
#         yield f"{num} x {i} = {num * i}"


# num = int(input("ENter the number:"))

# for result in table(num):
#     print(result)


# def transaction_generator(transactions):

#     for amount in transactions:
#         yield amount


# transactions = [500, -200, 1000, -300]

# for amount in transaction_generator(transactions):
#     print("Transaction:", amount)


# def decortor(func):
#     def wrapper():
#         print("Checking login details...")

#         func()

#     return wrapper


# @decortor
# def login():

#     print("User logged in successfully!")
# login()



