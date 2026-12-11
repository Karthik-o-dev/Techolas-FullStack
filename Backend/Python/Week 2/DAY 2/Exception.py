# try:
#     number = int(input("Enter the number:"))
#     result = 100/number
#     print(result)
# except ZeroDivisionError:
#     print("Number's can't be zero")
# except ValueError:
#     print("Enter valid number")
# else:
#     print(f"there is no error and the result is {result}")
# finally:
#     print("i'am running.........")
#     print("execution completed")


# try:
#     age = int(input("Enter your age:"))
#     print(age)
# except ValueError:
#     print("Enter valid age")


# age = int(input("Enter your age:"))
# if age < 18:
#     raise ValueError("You must be 18 or above")

# print(age)



# amt = int(input("Enter the amount:"))


# def withdraw(amount):
#     if amount <= 0:
#         raise ValueError("amount must be greater than zero")

#     print("withdrawal sucessfull")


# withdraw(amt)


try:
    age = 19
    if age <18:
        raise ValueError('You must be 18 or above')
except ValueError as error:
    print("Error:", error)
