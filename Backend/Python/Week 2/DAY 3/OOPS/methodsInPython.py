# instance method

class Student:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    def greet(self):
        print(f"hello {self.name}")

s1 = Student("john", 22)
s1.greet()


# class method

class School:
    school_name = "ABC School"

    @classmethod
    def change_name(cls):
        cls.school_name = "XYZ school"
        print(f"school name {cls.school_name}")

s1 = School()
s1.change_name()


# static method

class Calculator:
    @staticmethod
    def add(a, b):
        print(a+b)

c = Calculator()
c.add(40, 30)