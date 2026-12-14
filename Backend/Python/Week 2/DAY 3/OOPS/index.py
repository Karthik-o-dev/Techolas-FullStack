class Details:
    # attributes
    name = "karthik"
    age = 22

    # methods
    def greet(self):
        print("hello world")


std = Details()
print(std.name)
print(std.age)

std.greet()


class Student:
    def greet(self, name):
        print(f"hello {name}")


stu1 = Student()
stu1.greet('karthi')

stu2 = Student()
stu2.greet('rahul')


class Car:
    def car_fun(self, make, model):
        print(f"my car model is {model} and make {make}")


car1 = Car()
car1.car_fun('ford', 'mustang')


 