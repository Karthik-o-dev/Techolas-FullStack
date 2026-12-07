# 1. Personal Information
# name = input("Enter your name:")
# age = int(input("Enter your age:"))
# city= input("Enter your city:")
# print(f"Hello {name}!")
# print(f"you are {age} year old.")
# print(f"you are from {city}")


# 2. Simple Calculator
# A = int(input("Enter first number:"))
# B = int(input("Enter second number:"))
# print(A + B)
# print(A - B)
# print(A * B)
# print(A / B)
# print(A % B)


# Even or Odd
# num = int(input("Enter the number:"))
# if num%2==0:
#     print(f"{num} is even")
# else:
#     print(f"{num} is odd")


# 4. Positive, Negative or Zero
# num = int(input("Enter the number:"))
# if num > 0:
#     print(f"{num} is positive")
# elif num < 0:
#     print(f"{num} is negative")
# else:
#     print("num is zero")

# 5. Voting Eligibility
# num = int(input("Enter your age:"))
# if num >= 18:
#     print(f"{num} is eligible")
# else:
#     print("not eligible")


# 6. Find the Largest of Two Numbers
# A = int(input("Enter first number:"))
# B = int(input("Enter second number:"))
# if A > B:
#     print("A is greater")
# elif A < B:
#     print("B is greater")
# else:
#     print("both are equal")


# 7. Pass or Fail
# name = input('enter the name:')
# mark = int(input('Enter your mark:'))

# if mark > 90:
#     print('A+')
# elif mark > 80:
#     print('B+')
# elif mark > 70:
#     print('C')
# elif mark > 40:
#     print('D')
# else:
#     print('failed')


# 8. Find the Largest of Three Numbers
# num1 = int(input("Enter first number:"))
# num2 = int(input("Enter second number:"))
# num3 = int(input("Enter third number:"))

# if num1> num2 and num1 > num3:
#     print(f"{num1} is greater")
# elif num2> num1 and num2 > num3:
#     print(f"{num2} is greater")
# else:
#     print(f"{num3} is greater")

# 9. Grade Calculator
# mark = int(input('Enter your mark:'))

# if mark > 90:
#     print('A+')
# elif mark > 80:
#     print('B+')
# elif mark > 70:
#     print('C')
# elif mark > 60:
#     print('D')
# elif mark < 0:
#     print('enter valid mark')
# else:
#     print('failed')


# 10. Electricity Bill Calculator
# name = input("Enter customer name: ")
# units = int(input("Enter electricity units consumed: "))

# if units <= 100:
#     bill = units * 2

# elif units <= 200:
#     bill = (100 * 2) + ((units - 100) * 3)

# elif units <= 300:
#     bill = (100 * 2) + (100 * 3) + ((units - 200) * 5)

# else:
#     bill = (100 * 2) + (100 * 3) + (100 * 5) + ((units - 300) * 7)


# print("Customer Name:", name)
# print("Units Consumed:", units)
# print("Total Bill: ₹", bill)


# 11. Login Authentication
# username = input("Enter your username:")
# password = input('Enter your password:')

# if username == 'admin' and password == 'python123':
#     print("Login Successful")
# else:
#     print('Invalid Username or Password')


# 12. Divisibility Checker
# num = int(input("Enter a number: "))

# if num % 3 == 0 and num % 5 == 0:
#     print("Divisible by both 3 and 5")

# elif num % 3 == 0:
#     print("Divisible only by 3")

# elif num % 5 == 0:
#     print("Divisible only by 5")

# else:
#     print("Not divisible by either 3 or 5")


# 13. Simple ATM System
# balance = float(input("Enter current account balance: "))
# amount = float(input("Enter withdrawal amount: "))

# if amount <= 0:
#     print("Invalid Amount")

# elif amount > balance:
#     print("Insufficient Balance")

# else:
#     balance = balance - amount
#     print("Withdrawal Successful!")
#     print("Remaining Balance:", balance)


# 14. Triangle Type Checker
a = int(input("Enter first angle: "))
b = int(input("Enter second angle: "))
c = int(input("Enter third angle: "))

if a <= 0 or b <= 0 or c <= 0 or (a + b + c) != 180:
    print("Invalid Triangle")

elif a == b and b == c:
    print("Equilateral Triangle")

elif a == b or b == c or a == c:
    print("Isosceles Triangle")

else:
    print("Scalene Triangle")
