def greet():
    print("welcome")


greet()


def student_details():
    print("Name: Karthik")
    print("Age: 22")
    print("Course: Python Full Stack")


student_details()


def addition(a, b):
    print(a+b)


addition(10, 20)


def addition(a, b):
    return a + b


def subtraction(a, b):
    return a - b


def multiplication(a, b):
    return a * b


def division(a, b):
    return a / b


print("Addition:", addition(20, 10))
print("Subtraction:", subtraction(20, 10))
print("Multiplication:", multiplication(20, 10))
print("Division:", division(20, 10))


def rectangle_area(length, width):
    return length * width


area = rectangle_area(10, 30)
print(area)


def student(name, course="Python"):
    print(name, course)


student("karthi")
student("karthi", "java")


def employee(name, age, salary):
    print(name, age, salary)


employee(name="karthi", age=22, salary=1000)


def calculate_total(*numbers):
    return sum(numbers)


total = calculate_total(10, 20, 30, 40)
print(total)


def employee_details(**details):
    for key, value in details.items():
        print(key, ":", value)


employee_details(
    name="Karthik",
    department="IT",
    salary=30000,
    location="Kerala"
)


def cal(a, b):
    add = a + b
    sub = a - b
    mul = a * b
    div = a / b
    return add, sub, mul, div


add, sub, mul, div = cal(10, 20)
print(add)
print(sub)
print(mul)
print(div)


def process_name(name):
    uppercase = name.upper()
    lowercase = name.lower()
    length = len(name)
    reversed_name = name[::-1]

    return uppercase, lowercase, length, reversed_name


upper, lower, length, reverse = process_name("Karthik")

print("Uppercase:", upper)
print("Lowercase:", lower)
print("Length:", length)
print("Reversed:", reverse)


def square(x): return x ** 2


def cube(x): return x ** 3


def addition(a, b): return a + b


def multiplication(a, b): return a * b


print("Square:", square(5))
print("Cube:", cube(3))
print("Addition:", addition(10, 20))
print("Multiplication:", multiplication(5, 4))

num1 = int(input("enter the number:"))
num2 = int(input("enter the number:"))


def addi(num1, num2):
    sum = num1 + num2
    print(sum)


addi(num1, num2)


def student_marks(python, django, react):
    total = python + django + react

    average = total / 3

    return total, average


total, average = student_marks(90, 85, 95)

print("Total Marks:", total)
print("Average Marks:", average)