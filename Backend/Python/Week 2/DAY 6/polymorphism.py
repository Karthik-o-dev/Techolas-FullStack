# method overriding

class Animal():
    def sound(self):
        print("animal makes sounds")


class Dog(Animal):
    def sound(self):
        print("Dog barks")


d = Dog()
d.sound()


# operator overloading

class Book:
    def __init__(self, pages):
        self.pages = pages

    def __sub__(self, other):
        return self.pages - other.pages

c1 = Book(200)
c2 = Book(300)

print(c1 - c2)

class Book:
    def __init__(self, pages):
        self.pages = pages

    def __add__(self, other):
        return self.pages + other.pages

c1 = Book(200)
c2 = Book(300)

print(c1 + c2)

