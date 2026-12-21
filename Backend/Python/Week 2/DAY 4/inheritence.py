# Single Inheritance

class Parent:  # super class, base class
    def speak(self):
        print("parent can speak")


class Child(Parent):  # sub class, derived class
    def walk(self):
        print("Child can walk")


child1 = Child()
child1.speak()
child1.walk()


# Multiple Inheritance
class Father:
    def skill1(self):
        print("driving")


class Mother:
    def skill2(self):
        print("Cooking")


class Child(Father, Mother):
    pass


child1 = Child()
child1.skill1()
child1.skill2()


# Multilevel Inheritance

class Grandparent():
    def house(self):
        print("grandparent house")


class Parent(Grandparent):
    def Car(self):
        print("father car")


class Child(Parent):
    def cycle(self):
        print("child cycle")


child = Child()
child.house()
child.Car()
child.cycle()


# Hierarchical Inheritance

class Animal:
    def eat(self):
        print("animal eat meats")


class Dog(Animal):
    def bark(self):
        print("dog barks")


class cat(Animal):
    def meow(self):
        print("cat meow")


c1 = Dog()
c2 = cat()

c1.eat()
c1.bark()

c2.eat()
c2.meow()


# Hybrid Inheritance

class A:
    def display_a(self):
        print("Class A")


class B(A):
    def display_b(self):
        print("Class B")


class C(A):
    def display_c(self):
        print("Class C")


class D(B, C):
    def display_d(self):
        print("Class D")


obj = D()

obj.display_a()
obj.display_b()
obj.display_c()
obj.display_d()


class Parent:
    def __init__(self, name):
        self.name = name
        print("parent class")

    def greet(self, count):
        print(f"hello dmaaaa {self.name}")
        print(f"total count {count}")


class Child(Parent):
    def __init__(self, name):
        super().__init__(name)
        super().greet(100)
        print("Good morning")


c = Child("john")
